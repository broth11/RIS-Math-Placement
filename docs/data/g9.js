window.UNITS=window.UNITS||{};
window.UNITS.g9={
 "id": "g9",
 "no": 9,
 "title": "Surface Area and Volume",
 "pages": [
  {
   "n": 1,
   "title": "Volume of prisms",
   "skills": "Volume of rectangular and triangular prisms",
   "topic": "Surface area and volume",
   "uses": [],
   "goal": "A prism holds its base area, stacked through its length.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g9-p1-m1",
     "type": "mcq",
     "kind": "Box volume",
     "stem": "A box measures $8$ cm by $3$ cm by $5$ cm. What is its volume?\n\n[[solid box 8 3 5 | w 8 cm | d 3 cm | h 5 cm]]",
     "opts": [
      {
       "t": "$158$ cm³",
       "fb": "That counts the faces, not the space.",
       "ok": false,
       "y": "Found the surface area."
      },
      {
       "t": "$24$ cm³",
       "fb": "The height matters too.",
       "ok": false,
       "y": "Stopped at the base area."
      },
      {
       "t": "$16$ cm³",
       "fb": "Volume multiplies the three lengths.",
       "ok": false,
       "y": "Added the edges."
      },
      {
       "t": "$120$ cm³",
       "fb": "$8 \\times 3 \\times 5 = 120$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Multiply the three lengths."
      },
      {
       "w": "$8 \\times 3 \\times 5 = 120$ cm³",
       "r": "Multiply.",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "$8$, $3$, $5$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "k": "One layer is $24$ unit cubes and there are $5$ layers."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p1-m2",
     "type": "mcq",
     "kind": "Triangular prism",
     "stem": "The end of a prism is a right triangle with legs $6$ m and $4$ m. The prism is $10$ m long. What is its volume?\n\n[[geo auto | poly 0,0 6,0 0,4 | plain 6,0 10,2 4,6 0,4 | dash 0,0 4,2 | dash 4,2 10,2 | dash 4,2 4,6 | rt 0,0 6,0 0,4 | side 6,0 0,0 6 m | side 0,0 0,4 4 m | side 10,2 6,0 10 m]]",
     "opts": [
      {
       "t": "$120$ m³",
       "fb": "The end area is $12$ and $12 \\times 10 = 120$.",
       "ok": true
      },
      {
       "t": "$20$ m³",
       "fb": "Volume multiplies, it does not add.",
       "ok": false,
       "y": "Added the lengths."
      },
      {
       "t": "$60$ m³",
       "fb": "Halve only once.",
       "ok": false,
       "y": "Halved twice."
      },
      {
       "t": "$240$ m³",
       "fb": "A triangle is half of a rectangle.",
       "ok": false,
       "y": "Forgot the half."
      }
     ],
     "sol": [
      {
       "p": "Find the area of the triangle first, then multiply by the length."
      },
      {
       "f": "[[geo auto 200 150 | poly 0,0 6,0 0,4 | side 6,0 0,0 6 m | rt 0,0 6,0 0,4 | side 0,0 0,4 4 m]]",
       "c": "Look at the end first. It is a right triangle, and the volume is its area times the length."
      },
      {
       "w": "$\\dfrac12 \\times 6 \\times 4 \\times 10 = 120$ m³",
       "r": "Multiply the end area by the length.",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "$B = 12$, $h = 10$"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "A box with the same edges holds $240$, and this is half."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p1-m3",
     "type": "mcq",
     "kind": "Find the height",
     "stem": "A prism has volume $150$ cm³ and base area $25$ cm². How tall is it?",
     "opts": [
      {
       "t": "$175$ cm",
       "fb": "The height is found by dividing.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$6$ cm",
       "fb": "$150 \\div 25 = 6$.",
       "ok": true
      },
      {
       "t": "$3750$ cm",
       "fb": "Undo the multiplication.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$125$ cm",
       "fb": "Volume is not base plus height.",
       "ok": false,
       "y": "Subtracted."
      }
     ],
     "sol": [
      {
       "p": "Volume is base area times height, so divide."
      },
      {
       "f": "[[solid box 5 5 6 | h h | cap base area 25 cm²]]",
       "c": "The volume is the base area times the height $h$."
      },
      {
       "w": "$150 \\div 25 = 6$ cm",
       "r": "Divide by the base area.",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "$V = 150$, $B = 25$"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "Stacking the $25$ cm² base six times rebuilds $150$ cm³."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A fish tank",
     "stem": "A tank is $60$ cm long, $30$ cm wide and $40$ cm tall.\n\n[[solid box 6 3 4 | w 60 cm | d 30 cm | h 40 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume.",
       "sol": [
        {
         "p": "Multiply length, width and height."
        },
        {
         "w": "$60 \\times 30 \\times 40$",
         "r": "Set up the product.",
         "m": "M1"
        },
        {
         "w": "$72\\,000$ cm³",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "$60$, $30$, $40$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "k": "$18$ tens of hundreds, times $40$, is $72\\,000$."
        }
       ],
       "ans": "$72\\,000$ cm³"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "One liter is $1000$ cm³. How many liters of water fill the tank?",
       "sol": [
        {
         "p": "Divide by $1000$."
        },
        {
         "w": "$72$ liters",
         "r": "Change units.",
         "m": "A1"
        },
        {
         "k": "$72$ lots of $1000$ cm³ rebuild the volume."
        }
       ],
       "ans": "$72$ liters"
      }
     ],
     "marks": 3
    },
    {
     "id": "g9-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A tent",
     "stem": "A tent is a triangular prism. Its front is a triangle with base $2$ m and height $1.5$ m, and the tent is $3$ m long.\n\n[[geo auto | poly 0,0 2,0 0,1.5 | plain 2,0 4.4,1.2 2.4,2.7 0,1.5 | dash 0,0 2.4,1.2 | dash 2.4,1.2 4.4,1.2 | dash 2.4,1.2 2.4,2.7 | rt 0,0 2,0 0,1.5 | side 2,0 0,0 2 m | side 0,0 0,1.5 1.5 m | side 4.4,1.2 2,0 3 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the volume of the tent.",
       "sol": [
        {
         "p": "The front triangle is the base of the prism."
        },
        {
         "f": "[[geo auto 170 140 | poly 0,0 2,0 0,1.5 | side 2,0 0,0 2 m | side 0,0 0,1.5 1.5 m | rt 0,0 2,0 0,1.5]]",
         "c": "The front of the tent is the base of the prism."
        },
        {
         "w": "$\\dfrac12 \\times 2 \\times 1.5 \\times 3$",
         "r": "Area of the triangle times the length.",
         "m": "M1"
        },
        {
         "w": "$4.5$ m³",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Prism volume",
           "$V = Bh$, where $B$ is the area of the base",
           "$B = 1.5$, $h = 3$"
          ]
         ],
         "y": "A prism is the same slice repeated up through its height."
        },
        {
         "k": "The box around the tent holds $9$ m³ and the tent is half."
        }
       ],
       "ans": "$4.5$ m³"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Each person needs $2$ m³ of air. How many people can sleep in it?",
       "sol": [
        {
         "p": "Divide the volume by the space per person and round down."
        },
        {
         "w": "$4.5 \\div 2 = 2.25$",
         "r": "Divide by the space each.",
         "m": "M1"
        },
        {
         "w": "$2$ people",
         "r": "Round down, since a third person does not fit.",
         "m": "A1"
        },
        {
         "k": "Three people would need $6$ m³."
        }
       ],
       "ans": "$2$ people"
      }
     ],
     "marks": 4
    },
    {
     "id": "g9-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Small cubes in a box",
     "stem": "A box is $12$ cm by $9$ cm by $8$ cm. Cubes of side $2$ cm are packed flat inside.\n\n[[solid box 12 9 8 | w 12 cm | d 9 cm | h 8 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What is the greatest number of cubes that fit?",
       "sol": [
        {
         "p": "Count how many cubes fit along each edge, using whole cubes only."
        },
        {
         "f": "[[geo auto 230 180 | plain 0,0 12,0 12,9 0,9 | poly 0,0 2,0 2,2 0,2 | poly 0,2 2,2 2,4 0,4 | poly 0,4 2,4 2,6 0,6 | poly 0,6 2,6 2,8 0,8 | poly 2,0 4,0 4,2 2,2 | poly 2,2 4,2 4,4 2,4 | poly 2,4 4,4 4,6 2,6 | poly 2,6 4,6 4,8 2,8 | poly 4,0 6,0 6,2 4,2 | poly 4,2 6,2 6,4 4,4 | poly 4,4 6,4 6,6 4,6 | poly 4,6 6,6 6,8 4,8 | poly 6,0 8,0 8,2 6,2 | poly 6,2 8,2 8,4 6,4 | poly 6,4 8,4 8,6 6,6 | poly 6,6 8,6 8,8 6,8 | poly 8,0 10,0 10,2 8,2 | poly 8,2 10,2 10,4 8,4 | poly 8,4 10,4 10,6 8,6 | poly 8,6 10,6 10,8 8,8 | poly 10,0 12,0 12,2 10,2 | poly 10,2 12,2 12,4 10,4 | poly 10,4 12,4 12,6 10,6 | poly 10,6 12,6 12,8 10,8 | side 12,0 0,0 12 cm | side 12,9 12,0 9 cm]]",
         "c": "The box from above. A strip $1$ cm wide is left over."
        },
        {
         "w": "$12 \\div 2 = 6$ and $8 \\div 2 = 4$",
         "r": "Cubes along two edges.",
         "m": "M1"
        },
        {
         "w": "$9 \\div 2 = 4.5$, so only $4$",
         "r": "Round down along the third edge.",
         "m": "M1"
        },
        {
         "w": "$6 \\times 4 \\times 4 = 96$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "Along $9$ cm, four cubes use $8$ cm and leave $1$ cm spare."
        }
       ],
       "ans": "$96$ cubes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What fraction of the box is filled by the cubes?",
       "sol": [
        {
         "p": "Compare the volume of the cubes with the box."
        },
        {
         "w": "$96 \\times 8 = 768$ cm³",
         "r": "Volume of all the cubes.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{768}{864} = \\dfrac89$",
         "r": "Divide by the box volume.",
         "m": "A1"
        },
        {
         "k": "The empty strip is $1$ cm of $9$ cm, which is one ninth."
        }
       ],
       "ans": "$\\dfrac89$"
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
   "title": "Surface area of prisms",
   "skills": "Surface area of rectangular and triangular prisms",
   "topic": "Surface area and volume",
   "uses": [
    1
   ],
   "goal": "Add the area of every face once.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g9-p2-m1",
     "type": "mcq",
     "kind": "Box surface",
     "stem": "Find the surface area of a box $4$ cm by $3$ cm by $2$ cm.\n\n[[solid box 4 3 2 | w 4 cm | d 3 cm | h 2 cm]]",
     "opts": [
      {
       "t": "$28$ cm²",
       "fb": "The top and bottom count.",
       "ok": false,
       "y": "Found the side faces only."
      },
      {
       "t": "$24$ cm²",
       "fb": "That is the volume.",
       "ok": false,
       "y": "Multiplied the edges."
      },
      {
       "t": "$52$ cm²",
       "fb": "$2 \\times (12 + 8 + 6) = 52$.",
       "ok": true
      },
      {
       "t": "$26$ cm²",
       "fb": "Each face has a partner opposite.",
       "ok": false,
       "y": "Counted three faces."
      }
     ],
     "sol": [
      {
       "p": "There are three pairs of equal faces."
      },
      {
       "f": "[[geo auto 280 230 | part 0,0 4,0 4,3 0,3 | name 2,1.5 12 | poly 0,3 4,3 4,5 0,5 | name 2,4 8 | poly 0,-2 4,-2 4,0 0,0 | name 2,-1 8 | poly -2,0 0,0 0,3 -2,3 | name -1,1.5 6 | poly 4,0 6,0 6,3 4,3 | name 5,1.5 6 | poly 0,5 4,5 4,8 0,8 | name 2,6.5 12 | side 4,-2 0,-2 4 cm | side 4,0 4,-2 2 cm | side -2,0 -2,3 3 cm]]",
       "c": "Unfold the box. Opposite faces are equal."
      },
      {
       "w": "$2 \\times (4 \\times 3 + 4 \\times 2 + 3 \\times 2) = 52$ cm²",
       "r": "Double the three different faces.",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "three pairs of faces"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "The six faces are $12, 12, 8, 8, 6, 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p2-m2",
     "type": "mcq",
     "kind": "Cube",
     "stem": "A cube has edges of $7$ cm. What is its surface area?\n\n[[solid box 7 7 7 | w 7 cm | d 7 cm | h 7 cm]]",
     "opts": [
      {
       "t": "$49$ cm²",
       "fb": "A cube has more than one face.",
       "ok": false,
       "y": "Found one face."
      },
      {
       "t": "$196$ cm²",
       "fb": "A cube has six faces.",
       "ok": false,
       "y": "Counted four faces."
      },
      {
       "t": "$343$ cm²",
       "fb": "That is the volume.",
       "ok": false,
       "y": "Cubed the edge."
      },
      {
       "t": "$294$ cm²",
       "fb": "Six faces of $49$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "All six faces are squares of the same size."
      },
      {
       "f": "[[geo auto 230 260 | part 0,0 7,0 7,7 0,7 | name 3.5,3.5 49 | poly 0,7 7,7 7,14 0,14 | name 3.5,10.5 49 | poly 0,-7 7,-7 7,0 0,0 | name 3.5,-3.5 49 | poly -7,0 0,0 0,7 -7,7 | name -3.5,3.5 49 | poly 7,0 14,0 14,7 7,7 | name 10.5,3.5 49 | poly 0,14 7,14 7,21 0,21 | name 3.5,17.5 49 | side 7,-7 0,-7 7 cm | side 7,0 7,-7 7 cm | side -7,0 -7,7 7 cm]]",
       "c": "Unfold the cube into six equal squares."
      },
      {
       "w": "$6 \\times 7^2 = 294$ cm²",
       "r": "Multiply one face by $6$.",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "six equal faces"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "Each face holds $49$ unit squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p2-m3",
     "type": "mcq",
     "kind": "Three-sided prism",
     "stem": "A prism has right-triangle ends with sides $3$, $4$ and $5$ cm. It is $10$ cm long. What is its surface area?\n\n[[geo auto | poly 0,0 4,0 0,3 | plain 4,0 8,2 4,5 0,3 | dash 0,0 4,2 | dash 4,2 8,2 | dash 4,2 4,5 | rt 0,0 4,0 0,3 | side 4,0 0,0 4 cm | side 0,0 0,3 3 cm | side 0,3 4,0 5 cm | side 8,2 4,0 10 cm]]",
     "opts": [
      {
       "t": "$126$ cm²",
       "fb": "There is an end at each side.",
       "ok": false,
       "y": "Counted one triangle."
      },
      {
       "t": "$60$ cm²",
       "fb": "That is the volume.",
       "ok": false,
       "y": "Found the volume."
      },
      {
       "t": "$120$ cm²",
       "fb": "The two ends count too.",
       "ok": false,
       "y": "Added only the rectangles."
      },
      {
       "t": "$132$ cm²",
       "fb": "Two ends of $6$ and three rectangles totalling $120$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Add two triangles and three rectangles."
      },
      {
       "f": "[[geo auto 240 250 | poly 0,0 4,0 4,10 0,10 | part 4,0 7,0 7,10 4,10 | poly 7,0 12,0 12,10 7,10 | poly 4,10 7,10 4,14 | poly 4,0 7,0 4,-4 | rt 4,10 7,10 4,14 | rt 4,0 7,0 4,-4 | side 4,0 0,0 4 cm | side 12,0 7,0 5 cm | side 0,0 0,10 10 cm | side 4,14 7,10 5 cm | name 2,5 4 × 10 | name 5.5,5 3 × 10 | name 9.5,5 5 × 10]]",
       "c": "Unfold the prism into two triangles and three rectangles."
      },
      {
       "w": "$2 \\times 6 + (3 + 4 + 5) \\times 10 = 132$ cm²",
       "r": "Add ends and sides.",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "two triangles and three rectangles"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "The rectangles are $30$, $40$ and $50$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A gift box",
     "stem": "A gift box is $10$ cm by $6$ cm by $5$ cm.\n\n[[solid box 10 6 5 | w 10 cm | d 6 cm | h 5 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the area of paper needed to cover it with no overlap.",
       "sol": [
        {
         "p": "Find one face of each kind, then double."
        },
        {
         "f": "[[geo auto 280 230 | part 0,0 10,0 10,6 0,6 | name 5,3 60 | poly 0,6 10,6 10,11 0,11 | name 5,8.5 50 | poly 0,-5 10,-5 10,0 0,0 | name 5,-2.5 50 | poly -5,0 0,0 0,6 -5,6 | name -2.5,3 30 | poly 10,0 15,0 15,6 10,6 | name 12.5,3 30 | poly 0,11 10,11 10,17 0,17 | name 5,14 60 | side 10,-5 0,-5 10 cm | side 10,0 10,-5 5 cm | side -5,0 -5,6 6 cm]]",
         "c": "Unfold the box. Opposite faces are equal."
        },
        {
         "w": "$10 \\times 6 + 10 \\times 5 + 6 \\times 5 = 140$",
         "r": "Add one of each face.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 140$",
         "r": "Double it.",
         "m": "M1"
        },
        {
         "w": "$280$ cm²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a prism",
           "$S =$ the sum of the areas of all the faces",
           "three pairs of faces"
          ]
         ],
         "y": "A net lays every face out flat, each one once."
        },
        {
         "k": "Listing all six, $60+60+50+50+30+30$, gives $280$."
        }
       ],
       "ans": "$280$ cm²"
      }
     ],
     "marks": 3
    },
    {
     "id": "g9-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Painting a room",
     "stem": "A room is $5$ m long, $4$ m wide and $3$ m tall. The walls and ceiling are painted, but not the floor or a $2$ m² door.\n\n[[solid box 5 4 3 | w 5 m | d 4 m | h 3 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the painted area.",
       "sol": [
        {
         "p": "Add four walls and a ceiling, then take away the door."
        },
        {
         "f": "[[geo auto 280 230 | part 0,0 5,0 5,4 0,4 | name 2.5,2 ceiling 5 × 4 | poly 0,4 5,4 5,7 0,7 | name 2.5,5.5 5 × 3 | poly 0,-3 5,-3 5,0 0,0 | name 2.5,-1.5 5 × 3 | poly -3,0 0,0 0,4 -3,4 | name -1.5,2 4 × 3 | poly 5,0 8,0 8,4 5,4 | name 6.5,2 4 × 3 | side 5,-3 0,-3 5 m | side 5,0 5,-3 3 m | side -3,0 -3,4 4 m]]",
         "c": "The ceiling and the four walls. The floor is left out."
        },
        {
         "w": "$2 \\times (5 + 4) \\times 3 = 54$",
         "r": "Area of the four walls.",
         "m": "M1"
        },
        {
         "w": "$54 + 5 \\times 4 = 74$",
         "r": "Add the ceiling.",
         "m": "M1"
        },
        {
         "w": "$72$ m²",
         "r": "Take away the door.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "walls and ceiling less a door"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "Walls $15+15+12+12$ plus $20$ less $2$ is $72$."
        }
       ],
       "ans": "$72$ m²"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "One liter of paint covers $8$ m². How many liters are needed?",
       "sol": [
        {
         "p": "Divide the area by the cover."
        },
        {
         "w": "$9$ liters",
         "r": "Divide $72$ by $8$.",
         "m": "A1"
        },
        {
         "k": "Nine liters cover $72$ m²."
        }
       ],
       "ans": "$9$ liters"
      }
     ],
     "marks": 4
    },
    {
     "id": "g9-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A wooden wedge",
     "stem": "A prism has right-triangle ends with sides $9$, $12$ and $15$ cm. It is $7$ cm long.\n\n[[geo auto | poly 0,0 12,0 0,9 | plain 12,0 17,2.5 5,11.5 0,9 | dash 0,0 5,2.5 | dash 5,2.5 17,2.5 | dash 5,2.5 5,11.5 | rt 0,0 12,0 0,9 | side 12,0 0,0 12 cm | side 0,0 0,9 9 cm | side 0,9 12,0 15 cm | side 17,2.5 12,0 7 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its surface area.",
       "sol": [
        {
         "p": "Two triangles and three rectangles make the faces."
        },
        {
         "f": "[[geo auto 300 220 | poly 0,0 12,0 12,7 0,7 | part 12,0 21,0 21,7 12,7 | poly 21,0 36,0 36,7 21,7 | poly 12,7 21,7 12,19 | poly 12,0 21,0 12,-12 | rt 12,7 21,7 12,19 | rt 12,0 21,0 12,-12 | side 12,0 0,0 12 cm | side 36,0 21,0 15 cm | side 0,0 0,7 7 cm | side 12,19 21,7 15 cm | name 6,3.5 12 × 7 | name 16.5,3.5 9 × 7 | name 28.5,3.5 15 × 7]]",
         "c": "Unfold the prism into two triangles and three rectangles."
        },
        {
         "w": "$2 \\times \\dfrac12 \\times 9 \\times 12 = 108$",
         "r": "Area of the two ends.",
         "m": "M1"
        },
        {
         "w": "$(9 + 12 + 15) \\times 7 = 252$",
         "r": "Area of the three rectangles.",
         "m": "M1"
        },
        {
         "w": "$360$ cm²",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a prism",
           "$S =$ the sum of the areas of all the faces",
           "ends plus perimeter times length"
          ]
         ],
         "y": "A net lays every face out flat, each one once."
        },
        {
         "k": "The rectangles are $63$, $84$ and $105$, total $252$."
        }
       ],
       "ans": "$360$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Varnish costs $2$ cents per cm². Find the cost in dollars.",
       "sol": [
        {
         "p": "Multiply, then change cents to dollars."
        },
        {
         "w": "$360 \\times 2 = 720$ cents",
         "r": "Price for every square centimeter.",
         "m": "M1"
        },
        {
         "w": "$7.20$ dollars",
         "r": "Divide by $100$.",
         "m": "A1"
        },
        {
         "k": "About $7$ dollars for $350$ cm²."
        }
       ],
       "ans": "$7.20$ dollars"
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
   "title": "Surface area of pyramids",
   "skills": "Surface area of a pyramid",
   "topic": "Surface area and volume",
   "uses": [
    2
   ],
   "goal": "A pyramid has one base and triangles that meet at the top.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g9-p3-m1",
     "type": "mcq",
     "kind": "Square pyramid",
     "stem": "A square pyramid has base side $6$ cm and slant height $5$ cm. What is its surface area?\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 6 cm | name 4.6,3 5 cm]]",
     "opts": [
      {
       "t": "$156$ cm²",
       "fb": "Each side face is a triangle.",
       "ok": false,
       "y": "Did not halve."
      },
      {
       "t": "$51$ cm²",
       "fb": "There are four side faces.",
       "ok": false,
       "y": "Counted one triangle."
      },
      {
       "t": "$60$ cm²",
       "fb": "The base is a face too.",
       "ok": false,
       "y": "Left out the base."
      },
      {
       "t": "$96$ cm²",
       "fb": "$36 + 4 \\times 15 = 96$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Add the square base and four triangles."
      },
      {
       "f": "[[geo auto 220 220 | part 0,0 6,0 6,6 0,6 | poly 0,0 6,0 3,-5 | poly 6,0 6,6 11,3 | poly 6,6 0,6 3,11 | poly 0,6 0,0 -5,3 | dash 6,3 11,3 | rt 6,3 6,6 11,3 | side 11,3 6,3 5 cm | side 6,6 0,6 6 cm]]",
       "c": "Unfold the pyramid into one square and four equal triangles."
      },
      {
       "w": "$6^2 + 4 \\times \\dfrac12 \\times 6 \\times 5 = 96$ cm²",
       "r": "Add the faces.",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "$6$ side, $5$ slant"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "The four triangles total $60$, which plus $36$ is $96$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p3-m2",
     "type": "mcq",
     "kind": "Sides only",
     "stem": "The base of a square pyramid has side $10$ m and the slant height is $8$ m. What is the lateral area?\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 10 m | name 4.6,3 8 m]]",
     "opts": [
      {
       "t": "$260$ m²",
       "fb": "Lateral area leaves out the base.",
       "ok": false,
       "y": "Added the base."
      },
      {
       "t": "$320$ m²",
       "fb": "A triangle is half of base times height.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$80$ m²",
       "fb": "There are four faces.",
       "ok": false,
       "y": "Counted two."
      },
      {
       "t": "$160$ m²",
       "fb": "Four triangles of $40$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Lateral means the sides only."
      },
      {
       "f": "[[geo auto 220 220 | plain 0,0 10,0 10,10 0,10 | poly 0,0 10,0 5,-8 | poly 10,0 10,10 18,5 | poly 10,10 0,10 5,18 | poly 0,10 0,0 -8,5 | dash 10,5 18,5 | rt 10,5 10,10 18,5 | side 18,5 10,5 8 m | side 10,10 0,10 10 m]]",
       "c": "Only the four shaded triangles count."
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 10 \\times 8 = 160$ m²",
       "r": "Add the four triangles.",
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
       "k": "Half of the perimeter $40$ times $8$ is $160$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p3-m3",
     "type": "mcq",
     "kind": "Counting faces",
     "stem": "A pyramid has a hexagon for its base. How many triangular faces does it have?",
     "opts": [
      {
       "t": "$5$",
       "fb": "A hexagon has six sides.",
       "ok": false,
       "y": "Miscounted the sides."
      },
      {
       "t": "$7$",
       "fb": "The base is not a triangle.",
       "ok": false,
       "y": "Counted the base."
      },
      {
       "t": "$6$",
       "fb": "One triangle stands on each side of the base.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "There are only six edges on the base.",
       "ok": false,
       "y": "Added two faces."
      }
     ],
     "sol": [
      {
       "p": "One triangle stands on each side of the base."
      },
      {
       "f": "[[geo auto 190 170 | dash 4,0 2,1.212 | seg 4,0 0,5.5 | dash 2,1.212 -2,1.212 | dash 2,1.212 0,5.5 | dash -2,1.212 -4,0 | dash -2,1.212 0,5.5 | seg -4,0 -2,-1.212 | seg -4,0 0,5.5 | seg -2,-1.212 2,-1.212 | seg -2,-1.212 0,5.5 | seg 2,-1.212 4,0 | seg 2,-1.212 0,5.5]]",
       "c": "Each side of the hexagon is the base of one triangle."
      },
      {
       "w": "A hexagon has $6$ sides, so $6$ triangles",
       "r": "Count the sides.",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "one triangle per base side"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "A square pyramid has $4$ for its $4$ sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A paper pyramid",
     "stem": "A square pyramid has base side $8$ cm and slant height $9$ cm.\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 8 cm | name 4.6,3 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its surface area.",
       "sol": [
        {
         "p": "Find the base, then the four triangles."
        },
        {
         "f": "[[geo auto 220 220 | part 0,0 8,0 8,8 0,8 | poly 0,0 8,0 4,-9 | poly 8,0 8,8 17,4 | poly 8,8 0,8 4,17 | poly 0,8 0,0 -9,4 | dash 8,4 17,4 | rt 8,4 8,8 17,4 | tag 17,4 e 9 cm | side 8,8 0,8 8 cm]]",
         "c": "Unfold the pyramid into one square and four equal triangles."
        },
        {
         "w": "$8^2 = 64$",
         "r": "Area of the base.",
         "m": "M1"
        },
        {
         "w": "$4 \\times \\dfrac12 \\times 8 \\times 9 = 144$",
         "r": "Area of the sides.",
         "m": "M1"
        },
        {
         "w": "$208$ cm²",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a pyramid",
           "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
           "$8$ side, $9$ slant"
          ]
         ],
         "y": "The faces of a pyramid are its base and one triangle on every side."
        },
        {
         "k": "Each side face is $36$, and $64 + 4 \\times 36 = 208$."
        }
       ],
       "ans": "$208$ cm²"
      }
     ],
     "marks": 3
    },
    {
     "id": "g9-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A roof",
     "stem": "A roof is a square pyramid with base side $4$ m and slant height $3.5$ m. There is no floor to cover.\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 4 m | name 4.6,3 3.5 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the area of the roof.",
       "sol": [
        {
         "p": "Only the four triangles are covered."
        },
        {
         "f": "[[geo auto 220 220 | plain 0,0 4,0 4,4 0,4 | poly 0,0 4,0 2,-3.5 | poly 4,0 4,4 7.5,2 | poly 4,4 0,4 2,7.5 | poly 0,4 0,0 -3.5,2 | dash 4,2 7.5,2 | rt 4,2 4,4 7.5,2 | tag 7.5,2 e 3.5 m | side 4,4 0,4 4 m]]",
         "c": "The roof is the four shaded triangles only."
        },
        {
         "w": "$4 \\times \\dfrac12 \\times 4 \\times 3.5$",
         "r": "Set up the four triangles.",
         "m": "M1"
        },
        {
         "w": "$28$ m²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a pyramid",
           "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
           "lateral faces only"
          ]
         ],
         "y": "The faces of a pyramid are its base and one triangle on every side."
        },
        {
         "k": "Each triangle is $7$ m²."
        }
       ],
       "ans": "$28$ m²"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "There are $12$ tiles on each square meter. How many tiles are needed?",
       "sol": [
        {
         "p": "Multiply the area by the tiles per meter."
        },
        {
         "w": "$336$ tiles",
         "r": "Multiply $28$ by $12$.",
         "m": "A1"
        },
        {
         "k": "$28 \\times 12$ is $280 + 56$."
        }
       ],
       "ans": "$336$ tiles"
      }
     ],
     "marks": 3
    },
    {
     "id": "g9-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Working backwards",
     "stem": "A square pyramid has base side $6$ cm and total surface area $144$ cm².\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 6 cm | name 4.6,3 ?]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the total area of the four triangles.",
       "sol": [
        {
         "p": "Take the base away from the total."
        },
        {
         "f": "[[geo auto 220 220 | part 0,0 6,0 6,6 0,6 | poly 0,0 6,0 3,-9 | poly 6,0 6,6 15,3 | poly 6,6 0,6 3,15 | poly 0,6 0,0 -9,3 | dash 6,3 15,3 | rt 6,3 6,6 15,3 | tag 15,3 e ? | side 6,6 0,6 6 cm]]",
         "c": "The total area is the square and the four triangles."
        },
        {
         "w": "$144 - 36$",
         "r": "Subtract the base area.",
         "m": "M1"
        },
        {
         "w": "$108$ cm²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Surface area of a pyramid",
           "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
           "total less base"
          ]
         ],
         "y": "The faces of a pyramid are its base and one triangle on every side."
        },
        {
         "k": "Base $36$ plus sides $108$ restores the $144$ total."
        }
       ],
       "ans": "$108$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the slant height.",
       "sol": [
        {
         "p": "Each triangle has the same area, with base $6$."
        },
        {
         "w": "$108 \\div 4 = 27$",
         "r": "Area of one triangle.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 170 200 | poly 0,0 6,0 3,9 | side 6,0 0,0 6 cm | dash 3,0 3,9 | rt 3,0 6,0 3,9 | side 3,9 3,0 ? | name 3.9,2 27 cm²]]",
         "c": "One of the four triangles. Its height is the slant height."
        },
        {
         "w": "$27 \\div 3 = 9$ cm",
         "r": "Undo half of $6$ times the height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$27 = \\dfrac12 \\times 6 \\times$ height"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Half of $6$ times $9$ is $27$."
        }
       ],
       "ans": "$9$ cm"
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
   "title": "Volume of pyramids",
   "skills": "Volume of a pyramid",
   "topic": "Surface area and volume",
   "uses": [
    1
   ],
   "goal": "A pyramid holds a third of the prism around it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g9-p4-m1",
     "type": "mcq",
     "kind": "Square base",
     "stem": "A pyramid has a square base of side $6$ cm and height $10$ cm. What is its volume?\n\n[[solid pyr 9 9 | w 6 cm | h 10 cm]]",
     "opts": [
      {
       "t": "$360$ cm³",
       "fb": "That is the prism.",
       "ok": false,
       "y": "Forgot the third."
      },
      {
       "t": "$120$ cm³",
       "fb": "$\\dfrac13 \\times 36 \\times 10 = 120$.",
       "ok": true
      },
      {
       "t": "$20$ cm³",
       "fb": "Square the side of the base.",
       "ok": false,
       "y": "Used one side."
      },
      {
       "t": "$180$ cm³",
       "fb": "A pyramid takes a third, not a half.",
       "ok": false,
       "y": "Halved."
      }
     ],
     "sol": [
      {
       "p": "Base area times height, then a third."
      },
      {
       "w": "$\\dfrac13 \\times 36 \\times 10 = 120$ cm³",
       "r": "Multiply and take a third.",
       "rules": [
        [
         "Pyramid volume",
         "$V = \\dfrac13 \\times \\text{base area} \\times h$",
         "$36$, $10$"
        ]
       ],
       "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
      },
      {
       "k": "Three of these fill a prism of $360$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p4-m2",
     "type": "mcq",
     "kind": "Rectangle base",
     "stem": "A pyramid has a $9$ m by $4$ m rectangular base and height $5$ m. Find the volume.\n\n[[geo auto | poly 0,0 9,0 5.7,6.9 | plain 9,0 11.4,1.8 5.7,6.9 | dash 0,0 2.4,1.8 | dash 2.4,1.8 11.4,1.8 | dash 2.4,1.8 5.7,6.9 | seg 5.7,6.9 5.7,0.9 | dot 5.7,0.9 | side 9,0 0,0 9 m | side 11.4,1.8 9,0 4 m | name 4.9,3 5 m]]",
     "opts": [
      {
       "t": "$60$ m³",
       "fb": "$\\dfrac13 \\times 36 \\times 5 = 60$.",
       "ok": true
      },
      {
       "t": "$18$ m³",
       "fb": "Multiply the edges, do not add.",
       "ok": false,
       "y": "Added the lengths."
      },
      {
       "t": "$90$ m³",
       "fb": "Divide by three.",
       "ok": false,
       "y": "Divided by two."
      },
      {
       "t": "$180$ m³",
       "fb": "Take a third of the prism.",
       "ok": false,
       "y": "Gave the prism volume."
      }
     ],
     "sol": [
      {
       "p": "Find the base rectangle first."
      },
      {
       "w": "$\\dfrac13 \\times 9 \\times 4 \\times 5 = 60$ m³",
       "r": "Multiply and divide by $3$.",
       "rules": [
        [
         "Pyramid volume",
         "$V = \\dfrac13 \\times \\text{base area} \\times h$",
         "$36$, $5$"
        ]
       ],
       "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
      },
      {
       "k": "The matching prism holds $180$, three times as much."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p4-m3",
     "type": "mcq",
     "kind": "Same base",
     "stem": "A prism and a pyramid have the same base and height. The prism holds $240$ cm³. What does the pyramid hold?",
     "opts": [
      {
       "t": "$240$ cm³",
       "fb": "The pointed shape holds less.",
       "ok": false,
       "y": "Thought they match."
      },
      {
       "t": "$720$ cm³",
       "fb": "The pyramid is smaller.",
       "ok": false,
       "y": "Multiplied by $3$."
      },
      {
       "t": "$120$ cm³",
       "fb": "It is a third, not a half.",
       "ok": false,
       "y": "Halved."
      },
      {
       "t": "$80$ cm³",
       "fb": "A third of $240$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A pyramid is a third of its prism."
      },
      {
       "f": "[[solid box 5 5 6 | cap 240 cm³ | pyr 5 6 | cap ?]]",
       "c": "The pyramid fits inside the prism and fills one third of it."
      },
      {
       "w": "$240 \\div 3 = 80$ cm³",
       "r": "Divide by $3$.",
       "rules": [
        [
         "Pyramid volume",
         "$V = \\dfrac13 \\times \\text{base area} \\times h$",
         "a third of the prism"
        ]
       ],
       "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
      },
      {
       "k": "Three pyramids of $80$ fill the prism."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A paperweight",
     "stem": "A paperweight is a pyramid with a $9$ cm square base and height $8$ cm.\n\n[[solid pyr 9 8 | w 9 cm | h 8 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its volume.",
       "sol": [
        {
         "p": "Use a third of base area times height."
        },
        {
         "w": "$\\dfrac13 \\times 81 \\times 8$",
         "r": "Set up the volume.",
         "m": "M1"
        },
        {
         "w": "$216$ cm³",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Pyramid volume",
           "$V = \\dfrac13 \\times \\text{base area} \\times h$",
           "$81$, $8$"
          ]
         ],
         "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
        },
        {
         "k": "One third of $81 \\times 8 = 648$ is $216$."
        }
       ],
       "ans": "$216$ cm³"
      }
     ],
     "marks": 2
    },
    {
     "id": "g9-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Sand into a box",
     "stem": "A sand pyramid has a $30$ cm square base and height $20$ cm.\n\n[[solid pyr 6 4 | w 30 cm | h 20 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the volume of sand.",
       "sol": [
        {
         "p": "Use the pyramid formula."
        },
        {
         "w": "$\\dfrac13 \\times 900 \\times 20$",
         "r": "Set up the volume.",
         "m": "M1"
        },
        {
         "w": "$6000$ cm³",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Pyramid volume",
           "$V = \\dfrac13 \\times \\text{base area} \\times h$",
           "$900$, $20$"
          ]
         ],
         "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
        },
        {
         "k": "Three sand pyramids would fill an $18\\,000$ cm³ box of the same base."
        }
       ],
       "ans": "$6000$ cm³"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The sand is poured flat into a box with a $40$ cm by $25$ cm base. How deep is it?",
       "sol": [
        {
         "p": "The sand keeps its volume, now as a box."
        },
        {
         "f": "[[solid box 8 5 1.5 | w 40 cm | d 25 cm | h ?]]",
         "c": "The sand keeps its volume. Only the shape changes."
        },
        {
         "w": "$40 \\times 25 = 1000$",
         "r": "Find the base of the box.",
         "m": "M1"
        },
        {
         "w": "$6000 \\div 1000 = 6$ cm",
         "r": "Divide the volume by the base.",
         "m": "A1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "depth $=$ volume $\\div$ base"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "k": "A layer $6$ cm deep on that base holds all $6000$ cm³ of sand."
        }
       ],
       "ans": "$6$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "g9-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing height",
     "stem": "A square pyramid has volume $400$ cm³ and base side $10$ cm.\n\n[[solid pyr 6 7 | w 10 cm | h ?]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its height.",
       "sol": [
        {
         "p": "Undo the third and the base area."
        },
        {
         "w": "$400 \\times 3 = 1200$",
         "r": "Undo the division by $3$.",
         "m": "M1"
        },
        {
         "w": "$1200 \\div 100$",
         "r": "Divide by the base area.",
         "m": "M1"
        },
        {
         "w": "$12$ cm",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Pyramid volume",
           "$V = \\dfrac13 \\times \\text{base area} \\times h$",
           "$V = 400$, base $100$"
          ]
         ],
         "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
        },
        {
         "k": "With height $12$ the matching prism holds $1200$, triple the pyramid."
        }
       ],
       "ans": "$12$ cm"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "The height is doubled and the base is unchanged. What is the new volume?",
       "sol": [
        {
         "p": "Volume grows in step with height."
        },
        {
         "w": "$800$ cm³",
         "r": "Double the volume.",
         "m": "A1"
        },
        {
         "k": "Twice the old $400$ cm³ agrees with the formula."
        }
       ],
       "ans": "$800$ cm³"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Surface area of cylinders",
   "skills": "Surface area of a cylinder",
   "topic": "Surface area and volume",
   "uses": [],
   "goal": "Two circles and one curved side that unrolls into a rectangle. Use $3.14$ for $\\pi$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "g9-p5-m1",
     "type": "mcq",
     "kind": "Closed cylinder",
     "stem": "A cylinder has radius $3$ cm and height $5$ cm. What is its surface area? Use $\\pi \\approx 3.14$.\n\n[[solid cyl 3 5 | r 3 cm | h 5 cm]]",
     "opts": [
      {
       "t": "$141.3$ cm²",
       "fb": "That is the volume.",
       "ok": false,
       "y": "Found the volume."
      },
      {
       "t": "$122.46$ cm²",
       "fb": "There is a circle at each end.",
       "ok": false,
       "y": "Added one circle."
      },
      {
       "t": "$94.2$ cm²",
       "fb": "That is the curved side.",
       "ok": false,
       "y": "Left out both circles."
      },
      {
       "t": "$150.72$ cm²",
       "fb": "Two ends of $28.26$ and a side of $94.2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Add two circles and the curved side."
      },
      {
       "f": "[[geo auto 300 220 | part 0,0 18.85,0 18.85,5 0,5 | circ 5.655,-3 3 | circ 5.655,8 3 | side 0,0 0,5 5 cm | side 18.85,0 10.367,0 2π × 3 | dot 5.655,-3 | seg 5.655,-3 8.655,-3 | tag 8.655,-3 e 3 cm]]",
       "c": "Unfold the cylinder. The width of the rectangle is the circumference."
      },
      {
       "w": "$2 \\times 3.14 \\times 9 + 2 \\times 3.14 \\times 3 \\times 5 = 150.72$ cm²",
       "r": "Add the parts.",
       "rules": [
        [
         "Cylinder surface area",
         "$S = 2\\pi r^2 + 2\\pi r h$",
         "$r = 3$, $h = 5$"
        ]
       ],
       "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
      },
      {
       "k": "It is also $2 \\times 3.14 \\times 3 \\times (3 + 5)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p5-m2",
     "type": "mcq",
     "kind": "The label",
     "stem": "A can has radius $4$ cm and height $10$ cm. A label covers only the curved side. What is the area of the label?\n\n[[solid cyl 4 10 | r 4 cm | h 10 cm]]",
     "opts": [
      {
       "t": "$251.2$ cm²",
       "fb": "$2 \\times 3.14 \\times 4 \\times 10 = 251.2$.",
       "ok": true
      },
      {
       "t": "$351.68$ cm²",
       "fb": "The ends are not labelled.",
       "ok": false,
       "y": "Added the circles."
      },
      {
       "t": "$502.4$ cm²",
       "fb": "That is the volume.",
       "ok": false,
       "y": "Found the volume."
      },
      {
       "t": "$125.6$ cm²",
       "fb": "Go all the way round with $2\\pi$.",
       "ok": false,
       "y": "Used $\\pi r h$."
      }
     ],
     "sol": [
      {
       "p": "The label unrolls into a rectangle."
      },
      {
       "f": "[[geo auto 260 130 | part 0,0 25.1,0 25.1,10 0,10 | side 25.1,0 0,0 2π × 4 | side 0,0 0,10 10 cm]]",
       "c": "Unroll the label. Its width is the circumference of the can."
      },
      {
       "w": "$2 \\times 3.14 \\times 4 \\times 10 = 251.2$ cm²",
       "r": "Circumference times height.",
       "rules": [
        [
         "Circumference",
         "$C = \\pi d = 2\\pi r$",
         "times the height"
        ]
       ],
       "y": "$\\pi$ is the number of diameters that fit once round any circle."
      },
      {
       "k": "The circumference is $25.12$ cm and the height is $10$ cm."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p5-m3",
     "type": "mcq",
     "kind": "From the diameter",
     "stem": "A cylinder has diameter $10$ m and height $4$ m. Find its surface area.\n\n[[solid cyl 5 4 | d 10 m | h 4 m]]",
     "opts": [
      {
       "t": "$204.1$ m²",
       "fb": "Both ends are circles.",
       "ok": false,
       "y": "Added one end."
      },
      {
       "t": "$879.2$ m²",
       "fb": "Use the radius, not the diameter.",
       "ok": false,
       "y": "Put $10$ in as the radius."
      },
      {
       "t": "$125.6$ m²",
       "fb": "The ends count too.",
       "ok": false,
       "y": "Found the side only."
      },
      {
       "t": "$282.6$ m²",
       "fb": "Radius $5$: $157 + 125.6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Halve the diameter first."
      },
      {
       "f": "[[geo auto 300 220 | part 0,0 31.416,0 31.416,4 0,4 | circ 9.425,-5 5 | circ 9.425,9 5 | side 0,0 0,4 4 m | side 31.416,0 17.279,0 π × 10 | dot 9.425,-5 | seg 9.425,-5 14.425,-5 | tag 14.425,-5 e 5 m]]",
       "c": "Unfold the cylinder. The radius is half of $10$ m."
      },
      {
       "w": "$2 \\times 3.14 \\times 25 + 3.14 \\times 10 \\times 4 = 282.6$ m²",
       "r": "Ends plus side.",
       "rules": [
        [
         "Cylinder surface area",
         "$S = 2\\pi r^2 + 2\\pi r h$",
         "$r = 5$, $h = 4$"
        ]
       ],
       "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
      },
      {
       "k": "Factoring as $2 \\times 3.14 \\times 5 \\times 9$ gives the same area."
      }
     ],
     "marks": 1
    },
    {
     "id": "g9-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A water tank",
     "stem": "A closed cylinder has radius $2$ m and height $7$ m.\n\n[[solid cyl 2 7 | r 2 m | h 7 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its surface area.",
       "sol": [
        {
         "p": "Find the ends and the side separately."
        },
        {
         "f": "[[geo auto 300 220 | part 0,0 12.566,0 12.566,7 0,7 | circ 3.77,-2 2 | circ 3.77,9 2 | side 0,0 0,7 7 m | side 12.566,0 6.912,0 2π × 2 | dot 3.77,-2 | seg 3.77,-2 5.77,-2 | tag 5.77,-2 e 2 m]]",
         "c": "Unfold the cylinder. The width of the rectangle is the circumference."
        },
        {
         "w": "$2 \\times 3.14 \\times 4 = 25.12$",
         "r": "Area of the two ends.",
         "m": "M1"
        },
        {
         "w": "$2 \\times 3.14 \\times 2 \\times 7 = 87.92$",
         "r": "Area of the side.",
         "m": "M1"
        },
        {
         "w": "$113.04$ m²",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Cylinder surface area",
           "$S = 2\\pi r^2 + 2\\pi r h$",
           "$r = 2$, $h = 7$"
          ]
         ],
         "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
        },
        {
         "k": "The single product $12.56 \\times 9$ reaches $113.04$ too."
        }
       ],
       "ans": "$113.04$ m²"
      }
     ],
     "marks": 3
    },
    {
     "id": "g9-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "An open drum",
     "stem": "A drum is open at the top. Its diameter is $40$ cm and its height is $50$ cm.\n\n[[solid cyl 2 5 | d 40 cm | h 50 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the area of metal in the drum.",
       "sol": [
        {
         "p": "There is only one circle, the bottom."
        },
        {
         "f": "[[geo auto 300 220 | part 0,0 125.664,0 125.664,50 0,50 | circ 37.699,-20 20 | side 0,0 0,50 50 cm | side 125.664,0 69.115,0 π × 40 | dot 37.699,-20 | seg 37.699,-20 57.699,-20 | tag 57.699,-20 e 20 cm]]",
         "c": "Unfold the drum. There is one circle, because the top is open."
        },
        {
         "w": "$3.14 \\times 20^2 = 1256$",
         "r": "Area of the bottom.",
         "m": "M1"
        },
        {
         "w": "$3.14 \\times 40 \\times 50 = 6280$",
         "r": "Area of the side.",
         "m": "M1"
        },
        {
         "w": "$7536$ cm²",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Cylinder surface area",
           "$S = 2\\pi r^2 + 2\\pi r h$",
           "one end only"
          ]
         ],
         "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
        },
        {
         "k": "The side alone is five times the bottom."
        }
       ],
       "ans": "$7536$ cm²"
      }
     ],
     "marks": 3
    },
    {
     "id": "g9-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A paint roller",
     "stem": "A road roller is a cylinder with diameter $0.6$ m and length $1.5$ m.\n\n[[solid cyl 1 5 | d 0.6 m | h 1.5 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What area does the roller cover in one turn?",
       "sol": [
        {
         "p": "One turn lays down the curved side."
        },
        {
         "f": "[[geo auto 230 150 | part 0,0 1.5,0 1.5,1.884 0,1.884 | side 1.5,0 0,0 1.5 m | side 1.5,1.884 1.5,0 π × 0.6]]",
         "c": "One turn covers a rectangle as long as the circumference."
        },
        {
         "w": "$3.14 \\times 0.6 \\times 1.5$",
         "r": "Circumference times length.",
         "m": "M1"
        },
        {
         "w": "$2.826$ m²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Circumference",
           "$C = \\pi d = 2\\pi r$",
           "$d = 0.6$"
          ]
         ],
         "y": "$\\pi$ is the number of diameters that fit once round any circle."
        },
        {
         "k": "It is a bit under $3$ m²."
        }
       ],
       "ans": "$2.826$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many full turns are needed to cover $56.52$ m²?",
       "sol": [
        {
         "p": "Divide the area by the area per turn."
        },
        {
         "w": "$56.52 \\div 2.826$",
         "r": "Divide by one turn.",
         "m": "M1"
        },
        {
         "w": "$20$ turns",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "Twenty turns of $2.826$ make $56.52$."
        }
       ],
       "ans": "$20$ turns"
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
   "id": "g9-a-s-m1",
   "type": "mcq",
   "kind": "Volume",
   "stem": "A box measures $7$ cm by $4$ cm by $5$ cm. What is its volume?\n\n[[solid box 7 4 5 | w 7 cm | d 4 cm | h 5 cm]]",
   "opts": [
    {
     "t": "$16$ cm³",
     "fb": "Multiply the edges.",
     "ok": false,
     "y": "Added the edges."
    },
    {
     "t": "$140$ cm³",
     "fb": "$7 \\times 4 \\times 5 = 140$.",
     "ok": true
    },
    {
     "t": "$166$ cm³",
     "fb": "That is the surface area.",
     "ok": false,
     "y": "Added face areas."
    },
    {
     "t": "$28$ cm³",
     "fb": "The height counts too.",
     "ok": false,
     "y": "Stopped early."
    }
   ],
   "sol": [
    {
     "p": "Multiply the three edges."
    },
    {
     "w": "$7 \\times 4 \\times 5 = 140$ cm³",
     "r": "Multiply.",
     "rules": [
      [
       "Box volume",
       "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
       "$7$, $4$, $5$"
      ]
     ],
     "y": "One layer of unit cubes covers the base, and the height counts the layers."
    },
    {
     "k": "A layer of $28$ cubes repeated $5$ times."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-m2",
   "type": "mcq",
   "kind": "Box faces",
   "stem": "Find the surface area of a box $5$ m by $2$ m by $3$ m.\n\n[[solid box 5 2 3 | w 5 m | d 2 m | h 3 m]]",
   "opts": [
    {
     "t": "$42$ m²",
     "fb": "Include every pair of faces.",
     "ok": false,
     "y": "Left one pair out."
    },
    {
     "t": "$31$ m²",
     "fb": "Faces come in pairs.",
     "ok": false,
     "y": "Counted each once."
    },
    {
     "t": "$30$ m²",
     "fb": "That is the volume.",
     "ok": false,
     "y": "Multiplied the edges."
    },
    {
     "t": "$62$ m²",
     "fb": "$2 \\times (10 + 15 + 6) = 62$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Double one face of each size."
    },
    {
     "f": "[[geo auto 280 230 | part 0,0 5,0 5,2 0,2 | name 2.5,1 10 | poly 0,2 5,2 5,5 0,5 | name 2.5,3.5 15 | poly 0,-3 5,-3 5,0 0,0 | name 2.5,-1.5 15 | poly -3,0 0,0 0,2 -3,2 | name -1.5,1 6 | poly 5,0 8,0 8,2 5,2 | name 6.5,1 6 | poly 0,5 5,5 5,7 0,7 | name 2.5,6 10 | side 5,-3 0,-3 5 m | side 5,0 5,-3 3 m | side -3,0 -3,2 2 m]]",
     "c": "Unfold the box. Opposite faces are equal."
    },
    {
     "w": "$2 \\times (5 \\times 2 + 5 \\times 3 + 2 \\times 3) = 62$ m²",
     "r": "Add the three pairs.",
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
     "k": "Opposite faces give areas of $20$, $30$ and $12$ square meters."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-m3",
   "type": "mcq",
   "kind": "Pyramid faces",
   "stem": "A square pyramid has base side $4$ cm and slant height $7$ cm. Find the surface area.\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 4 cm | name 4.6,3 7 cm]]",
   "opts": [
    {
     "t": "$30$ cm²",
     "fb": "There are four triangles.",
     "ok": false,
     "y": "Counted one."
    },
    {
     "t": "$72$ cm²",
     "fb": "$16 + 56 = 72$.",
     "ok": true
    },
    {
     "t": "$56$ cm²",
     "fb": "Add the base too.",
     "ok": false,
     "y": "Left out the base."
    },
    {
     "t": "$128$ cm²",
     "fb": "A triangle is half of base times height.",
     "ok": false,
     "y": "Forgot the half."
    }
   ],
   "sol": [
    {
     "p": "Base plus four triangles."
    },
    {
     "f": "[[geo auto 220 220 | part 0,0 4,0 4,4 0,4 | poly 0,0 4,0 2,-7 | poly 4,0 4,4 11,2 | poly 4,4 0,4 2,11 | poly 0,4 0,0 -7,2 | dash 4,2 11,2 | rt 4,2 4,4 11,2 | tag 11,2 e 7 cm | side 4,4 0,4 4 cm]]",
     "c": "Unfold the pyramid into one square and four equal triangles."
    },
    {
     "w": "$4^2 + 4 \\times \\dfrac12 \\times 4 \\times 7 = 72$ cm²",
     "r": "Add the faces.",
     "rules": [
      [
       "Surface area of a pyramid",
       "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
       "$4$ side, $7$ slant"
      ]
     ],
     "y": "The faces of a pyramid are its base and one triangle on every side."
    },
    {
     "k": "One side triangle is $14$ cm²."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-m4",
   "type": "mcq",
   "kind": "Pyramid space",
   "stem": "A pyramid has an $8$ m by $3$ m base and height $6$ m. What is its volume?\n\n[[geo auto | poly 0,0 8,0 4.9,5.67 | plain 8,0 9.8,1.35 4.9,5.67 | dash 0,0 1.8,1.35 | dash 1.8,1.35 9.8,1.35 | dash 1.8,1.35 4.9,5.67 | seg 4.9,5.67 4.9,0.68 | dot 4.9,0.68 | side 8,0 0,0 8 m | side 9.8,1.35 8,0 3 m | name 4.1,2.42 6 m]]",
   "opts": [
    {
     "t": "$48$ m³",
     "fb": "$\\dfrac13 \\times 24 \\times 6 = 48$.",
     "ok": true
    },
    {
     "t": "$17$ m³",
     "fb": "Multiply the lengths.",
     "ok": false,
     "y": "Added them."
    },
    {
     "t": "$72$ m³",
     "fb": "Divide by $3$.",
     "ok": false,
     "y": "Divided by $2$."
    },
    {
     "t": "$144$ m³",
     "fb": "Take a third of the prism.",
     "ok": false,
     "y": "Gave the prism."
    }
   ],
   "sol": [
    {
     "p": "A third of base area times height."
    },
    {
     "w": "$\\dfrac13 \\times 8 \\times 3 \\times 6 = 48$ m³",
     "r": "Multiply and take a third.",
     "rules": [
      [
       "Pyramid volume",
       "$V = \\dfrac13 \\times \\text{base area} \\times h$",
       "$24$, $6$"
      ]
     ],
     "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
    },
    {
     "k": "The matching prism holds $144$ m³, three times this."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-m5",
   "type": "mcq",
   "kind": "Cylinder faces",
   "stem": "A closed cylinder has radius $5$ cm and height $2$ cm. Find its surface area.\n\n[[solid cyl 5 2 | r 5 cm | h 2 cm]]",
   "opts": [
    {
     "t": "$157$ cm²",
     "fb": "The side counts too.",
     "ok": false,
     "y": "Found the ends only."
    },
    {
     "t": "$219.8$ cm²",
     "fb": "$157 + 62.8 = 219.8$.",
     "ok": true
    },
    {
     "t": "$141.3$ cm²",
     "fb": "There are two ends.",
     "ok": false,
     "y": "Added one circle."
    },
    {
     "t": "$62.8$ cm²",
     "fb": "The two ends count.",
     "ok": false,
     "y": "Found the side only."
    }
   ],
   "sol": [
    {
     "p": "Two circles plus the side."
    },
    {
     "f": "[[geo auto 300 220 | part 0,0 31.416,0 31.416,2 0,2 | circ 9.425,-5 5 | circ 9.425,7 5 | side 0,0 0,2 2 cm | side 31.416,0 17.279,0 2π × 5 | dot 9.425,-5 | seg 9.425,-5 14.425,-5 | tag 14.425,-5 e 5 cm]]",
     "c": "Unfold the cylinder. The width of the rectangle is the circumference."
    },
    {
     "w": "$2 \\times 3.14 \\times 25 + 2 \\times 3.14 \\times 5 \\times 2 = 219.8$ cm²",
     "r": "Add the parts.",
     "rules": [
      [
       "Cylinder surface area",
       "$S = 2\\pi r^2 + 2\\pi r h$",
       "$r = 5$, $h = 2$"
      ]
     ],
     "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
    },
    {
     "k": "Another route: circumference $31.4$ times $7$ is $219.8$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A paddling pool",
   "stem": "A rectangular pool is $8$ m long, $5$ m wide and $1.5$ m deep.\n\n[[solid box 8 5 2 | w 8 m | d 5 m | h 1.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the volume of water that fills it.",
     "sol": [
      {
       "p": "Multiply the three lengths."
      },
      {
       "w": "$8 \\times 5 \\times 1.5$",
       "r": "Set up the volume.",
       "m": "M1"
      },
      {
       "w": "$60$ m³",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "$8$, $5$, $1.5$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "k": "$8 \\times 5 = 40$ and one and a half layers give $60$."
      }
     ],
     "ans": "$60$ m³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Water flows in at $3$ m³ per hour. How long does it take to fill?",
     "sol": [
      {
       "p": "Divide volume by rate."
      },
      {
       "w": "$60 \\div 3$",
       "r": "Divide by the rate.",
       "m": "M1"
      },
      {
       "w": "$20$ hours",
       "r": "Work it out.",
       "m": "A1"
      },
      {
       "k": "Twenty hours at $3$ m³ each is $60$."
      }
     ],
     "ans": "$20$ hours"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A cereal box",
   "stem": "A cereal box is $20$ cm by $8$ cm by $30$ cm.\n\n[[solid box 10 4 15 | w 20 cm | d 8 cm | h 30 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area of card used, with no overlap.",
     "sol": [
      {
       "p": "Add the three different faces, then double."
      },
      {
       "f": "[[geo auto 230 260 | part 0,0 20,0 20,8 0,8 | name 10,4 160 | poly 0,8 20,8 20,38 0,38 | name 10,23 600 | poly 0,-30 20,-30 20,0 0,0 | name 10,-15 600 | poly -30,0 0,0 0,8 -30,8 | name -15,4 240 | poly 20,0 50,0 50,8 20,8 | name 35,4 240 | poly 0,38 20,38 20,46 0,46 | name 10,42 160 | side 20,-30 0,-30 20 cm | side 20,0 20,-30 30 cm | side -30,0 -30,8 8 cm]]",
       "c": "Unfold the box. Opposite faces are equal."
      },
      {
       "w": "$20 \\times 8 + 20 \\times 30 + 8 \\times 30 = 1000$",
       "r": "One of each face.",
       "m": "M1"
      },
      {
       "w": "$2 \\times 1000$",
       "r": "Double it.",
       "m": "M1"
      },
      {
       "w": "$2000$ cm²",
       "r": "Work it out.",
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
       "k": "Front, side and top pairs are $1200$, $480$ and $320$ cm²."
      }
     ],
     "ans": "$2000$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A tent top",
   "stem": "The top of a tent is a square pyramid with base side $3$ m and slant height $2.5$ m. It has no floor.\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 3 m | name 4.6,3 2.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the area of fabric in the four faces.",
     "sol": [
      {
       "p": "Only the triangles use fabric."
      },
      {
       "f": "[[geo auto 220 220 | plain 0,0 3,0 3,3 0,3 | poly 0,0 3,0 1.5,-2.5 | poly 3,0 3,3 5.5,1.5 | poly 3,3 0,3 1.5,5.5 | poly 0,3 0,0 -2.5,1.5 | dash 3,1.5 5.5,1.5 | rt 3,1.5 3,3 5.5,1.5 | side 5.5,1.5 3,1.5 2.5 m | side 3,3 0,3 3 m]]",
       "c": "The fabric is the four shaded triangles only."
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 3 \\times 2.5$",
       "r": "Four triangles.",
       "m": "M1"
      },
      {
       "w": "$15$ m²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "lateral faces only"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "Each face is $3.75$ m²."
      }
     ],
     "ans": "$15$ m²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "An extra $10\\%$ is bought for the seams. How much fabric is bought?",
     "sol": [
      {
       "p": "Find $10\\%$ and add it."
      },
      {
       "w": "$0.10 \\times 15 = 1.5$",
       "r": "Find the extra.",
       "m": "M1"
      },
      {
       "w": "$16.5$ m²",
       "r": "Add it on.",
       "m": "A1",
       "rules": [
        [
         "Percent of change",
         "$\\dfrac{\\text{amount of change}}{\\text{original amount}} \\times 100$",
         "increase of $10\\%$"
        ]
       ],
       "y": "The change is measured against where it started, so the same change counts for more on a small amount."
      },
      {
       "k": "$110\\%$ of $15$ is $16.5$."
      }
     ],
     "ans": "$16.5$ m²"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Glass pyramids",
   "stem": "A glass pyramid has a $5$ cm square base and height $12$ cm.\n\n[[solid pyr 9 10 | w 5 cm | h 12 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its volume.",
     "sol": [
      {
       "p": "Take a third of base area times height."
      },
      {
       "w": "$\\dfrac13 \\times 25 \\times 12$",
       "r": "Set up the volume.",
       "m": "M1"
      },
      {
       "w": "$100$ cm³",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Pyramid volume",
         "$V = \\dfrac13 \\times \\text{base area} \\times h$",
         "$25$, $12$"
        ]
       ],
       "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
      },
      {
       "k": "Around the glass, a $25$ cm² by $12$ cm box holds $300$ cm³."
      }
     ],
     "ans": "$100$ cm³"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How many such pyramids would hold the same volume as $1000$ cm³?",
     "sol": [
      {
       "p": "Divide by one volume."
      },
      {
       "w": "$10$",
       "r": "Divide $1000$ by $100$.",
       "m": "A1"
      },
      {
       "k": "Ten lots of $100$ make $1000$."
      }
     ],
     "ans": "$10$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A soup can",
   "stem": "A soup can is a closed cylinder with radius $4$ cm and height $12$ cm.\n\n[[solid cyl 4 12 | r 4 cm | h 12 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area of metal.",
     "sol": [
      {
       "p": "Add the two lids and the curved side."
      },
      {
       "f": "[[geo auto 300 220 | part 0,0 25.133,0 25.133,12 0,12 | circ 7.54,-4 4 | circ 7.54,16 4 | side 0,0 0,12 12 cm | side 25.133,0 13.823,0 2π × 4 | dot 7.54,-4 | seg 7.54,-4 11.54,-4 | tag 11.54,-4 e 4 cm]]",
       "c": "Unfold the cylinder. The width of the rectangle is the circumference."
      },
      {
       "w": "$2 \\times 3.14 \\times 16 = 100.48$",
       "r": "Area of the lids.",
       "m": "M1"
      },
      {
       "w": "$2 \\times 3.14 \\times 4 \\times 12 = 301.44$",
       "r": "Area of the side.",
       "m": "M1"
      },
      {
       "w": "$401.92$ cm²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Cylinder surface area",
         "$S = 2\\pi r^2 + 2\\pi r h$",
         "$r = 4$, $h = 12$"
        ]
       ],
       "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
      },
      {
       "k": "Circumference $25.12$ times $16$ matches the total."
      }
     ],
     "ans": "$401.92$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Volume and wrapping",
   "stem": "A parcel is a box $10$ cm by $4$ cm by $6$ cm.\n\n[[solid box 10 4 6 | w 10 cm | d 4 cm | h 6 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its volume.",
     "sol": [
      {
       "p": "Multiply the edges."
      },
      {
       "w": "$10 \\times 4 \\times 6$",
       "r": "Set up the volume.",
       "m": "M1"
      },
      {
       "w": "$240$ cm³",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "$10$, $4$, $6$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "k": "A layer of $40$ cubes, six times."
      }
     ],
     "ans": "$240$ cm³"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the smallest area of paper that covers it.",
     "sol": [
      {
       "p": "Add the three different faces and double."
      },
      {
       "f": "[[geo auto 280 230 | part 0,0 10,0 10,4 0,4 | name 5,2 40 | poly 0,4 10,4 10,10 0,10 | name 5,7 60 | poly 0,-6 10,-6 10,0 0,0 | name 5,-3 60 | poly -6,0 0,0 0,4 -6,4 | name -3,2 24 | poly 10,0 16,0 16,4 10,4 | name 13,2 24 | poly 0,10 10,10 10,14 0,14 | name 5,12 40 | side 10,-6 0,-6 10 cm | side 10,0 10,-6 6 cm | side -6,0 -6,4 4 cm]]",
       "c": "Unfold the box. Opposite faces are equal."
      },
      {
       "w": "$40 + 60 + 24 = 124$",
       "r": "One of each face.",
       "m": "M1"
      },
      {
       "w": "$2 \\times 124$",
       "r": "Double it.",
       "m": "M1"
      },
      {
       "w": "$248$ cm²",
       "r": "Work it out.",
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
       "k": "Doubling $40$, $60$ and $24$ and adding returns $248$."
      }
     ],
     "ans": "$248$ cm²"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "g9-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "One pyramid, two questions",
   "stem": "A square pyramid has base side $10$ cm, height $12$ cm and slant height $13$ cm.\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 10 cm | name 4.6,3 13 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its volume.",
     "sol": [
      {
       "p": "Use the upright height, not the slant."
      },
      {
       "w": "$\\dfrac13 \\times 100 \\times 12$",
       "r": "Set up the volume.",
       "m": "M1"
      },
      {
       "w": "$400$ cm³",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Pyramid volume",
         "$V = \\dfrac13 \\times \\text{base area} \\times h$",
         "$100$, $12$"
        ]
       ],
       "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
      },
      {
       "k": "A prism on the same base would hold $1200$ cm³."
      }
     ],
     "ans": "$400$ cm³"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find its surface area.",
     "sol": [
      {
       "p": "Use the slant height for the triangles."
      },
      {
       "f": "[[geo auto 220 220 | part 0,0 10,0 10,10 0,10 | poly 0,0 10,0 5,-13 | poly 10,0 10,10 23,5 | poly 10,10 0,10 5,23 | poly 0,10 0,0 -13,5 | dash 10,5 23,5 | rt 10,5 10,10 23,5 | tag 23,5 e 13 cm | side 10,10 0,10 10 cm]]",
       "c": "Unfold the pyramid into one square and four equal triangles."
      },
      {
       "w": "$10^2 = 100$",
       "r": "Area of the base.",
       "m": "M1"
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 10 \\times 13 = 260$",
       "r": "Area of the sides.",
       "m": "M1"
      },
      {
       "w": "$360$ cm²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "$10$ side, $13$ slant"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "The sides are $4 \\times 65$."
      }
     ],
     "ans": "$360$ cm²"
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
   "id": "g9-b-s-m1",
   "type": "mcq",
   "kind": "Height",
   "stem": "A box has volume $180$ cm³ and a $9$ cm by $4$ cm base. How tall is it?",
   "opts": [
    {
     "t": "$36$ cm",
     "fb": "That is the base area.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$20$ cm",
     "fb": "Divide by both base edges.",
     "ok": false,
     "y": "Divided by $9$ only."
    },
    {
     "t": "$5$ cm",
     "fb": "$180 \\div 36 = 5$.",
     "ok": true
    },
    {
     "t": "$167$ cm",
     "fb": "Divide, do not subtract.",
     "ok": false,
     "y": "Subtracted."
    }
   ],
   "sol": [
    {
     "p": "Divide the volume by the base area."
    },
    {
     "f": "[[solid box 9 4 5 | w 9 cm | d 4 cm | h h]]",
     "c": "Label the base. The height $h$ is not known."
    },
    {
     "w": "$180 \\div (9 \\times 4) = 5$ cm",
     "r": "Divide by $36$.",
     "rules": [
      [
       "Box volume",
       "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
       "$V = 180$"
      ]
     ],
     "y": "One layer of unit cubes covers the base, and the height counts the layers."
    },
    {
     "k": "Filling a $9$ by $4$ base to a height of $5$ gives $180$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-m2",
   "type": "mcq",
   "kind": "Edge",
   "stem": "A cube has surface area $150$ cm². How long is each edge?\n\n[[solid box 5 5 5 | w ? | d ? | h ?]]",
   "opts": [
    {
     "t": "$25$ cm",
     "fb": "That is the area of one face.",
     "ok": false,
     "y": "Stopped at the face area."
    },
    {
     "t": "$150$ cm",
     "fb": "Share the area among six faces.",
     "ok": false,
     "y": "Did not divide."
    },
    {
     "t": "$30$ cm",
     "fb": "Divide by six, not five.",
     "ok": false,
     "y": "Divided by $5$."
    },
    {
     "t": "$5$ cm",
     "fb": "Each face is $25$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Six equal squares share the area."
    },
    {
     "w": "$150 \\div 6 = 25$, and $\\sqrt{25} = 5$ cm",
     "r": "Find one face, then its side.",
     "rules": [
      [
       "Surface area of a prism",
       "$S =$ the sum of the areas of all the faces",
       "six equal faces"
      ]
     ],
     "y": "A net lays every face out flat, each one once."
    },
    {
     "k": "Six faces of side $5$ come to the stated $150$ cm²."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-m3",
   "type": "mcq",
   "kind": "Slant",
   "stem": "A square pyramid has base side $6$ m and lateral area $84$ m². What is its slant height?\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 6 m | name 4.6,3 ?]]",
   "opts": [
    {
     "t": "$21$ m",
     "fb": "That is one triangle's area.",
     "ok": false,
     "y": "Stopped early."
    },
    {
     "t": "$14$ m",
     "fb": "Halve the base length.",
     "ok": false,
     "y": "Used $\\dfrac12$ only once."
    },
    {
     "t": "$3.5$ m",
     "fb": "A triangle uses half the base.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$7$ m",
     "fb": "Each triangle is $21$, and $21 = 3 \\times 7$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find one triangle, then undo half of $6$ times the height."
    },
    {
     "f": "[[geo auto 170 180 | poly 0,0 6,0 3,7 | side 6,0 0,0 6 m | dash 3,0 3,7 | rt 3,0 6,0 3,7 | side 3,7 3,0 ? | name 4,2 21 m²]]",
     "c": "One of the four triangles has a quarter of the area."
    },
    {
     "w": "$84 \\div 4 = 21$ and $21 \\div 3 = 7$ m",
     "r": "Divide twice.",
     "rules": [
      [
       "Surface area of a pyramid",
       "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
       "lateral faces"
      ]
     ],
     "y": "The faces of a pyramid are its base and one triangle on every side."
    },
    {
     "k": "With slant $7$, the four triangles total $84$ m²."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-m4",
   "type": "mcq",
   "kind": "Pyramid height",
   "stem": "A pyramid has volume $50$ cm³ and base area $25$ cm². What is its height?",
   "opts": [
    {
     "t": "$2$ cm",
     "fb": "Multiply by three first.",
     "ok": false,
     "y": "Skipped the third."
    },
    {
     "t": "$75$ cm",
     "fb": "Divide by the base area.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$12$ cm",
     "fb": "Undo the third, not a sixth.",
     "ok": false,
     "y": "Doubled."
    },
    {
     "t": "$6$ cm",
     "fb": "$3 \\times 50 \\div 25 = 6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Undo the third, then the base."
    },
    {
     "f": "[[solid pyr 5 6 | h h | cap base area 25 cm²]]",
     "c": "Three pyramids like this fill a prism with the same base and height $h$."
    },
    {
     "w": "$50 \\times 3 \\div 25 = 6$ cm",
     "r": "Multiply by $3$ and divide.",
     "rules": [
      [
       "Pyramid volume",
       "$V = \\dfrac13 \\times \\text{base area} \\times h$",
       "$V = 50$"
      ]
     ],
     "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
    },
    {
     "k": "A prism of the same size would hold $150$, three times $50$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-m5",
   "type": "mcq",
   "kind": "Missing height",
   "stem": "The curved side of a cylinder has area $188.4$ cm², and the radius is $3$ cm. Find the height.\n\n[[solid cyl 3 10 | r 3 cm | h ?]]",
   "opts": [
    {
     "t": "$20$ cm",
     "fb": "The circumference uses $2r$.",
     "ok": false,
     "y": "Used $\\pi r$."
    },
    {
     "t": "$5$ cm",
     "fb": "Check the circumference.",
     "ok": false,
     "y": "Used the diameter twice."
    },
    {
     "t": "$62.8$ cm",
     "fb": "Divide by the circumference.",
     "ok": false,
     "y": "Divided by $3$ only."
    },
    {
     "t": "$10$ cm",
     "fb": "$188.4 \\div 18.84 = 10$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The side is circumference times height."
    },
    {
     "f": "[[geo auto 260 130 | part 0,0 18.84,0 18.84,10 0,10 | side 18.84,0 0,0 2π × 3 | side 0,0 0,10 h | name 9.4,5 188.4 cm²]]",
     "c": "Unroll the curved side into a rectangle. Its height is $h$."
    },
    {
     "w": "$188.4 \\div (2 \\times 3.14 \\times 3) = 10$ cm",
     "r": "Divide by the circumference.",
     "rules": [
      [
       "Circumference",
       "$C = \\pi d = 2\\pi r$",
       "$r = 3$"
      ]
     ],
     "y": "$\\pi$ is the number of diameters that fit once round any circle."
    },
    {
     "k": "A side of height $10$ unrolls to exactly $188.4$ cm²."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Chocolate boxes",
   "stem": "A chocolate box is a triangular prism. Its end is a triangle with base $4$ cm and height $3.5$ cm, and it is $20$ cm long.\n\n[[geo auto | poly 0,0 4,0 0,3.5 | plain 4,0 10,3 6,6.5 0,3.5 | dash 0,0 6,3 | dash 6,3 10,3 | dash 6,3 6,6.5 | rt 0,0 4,0 0,3.5 | side 4,0 0,0 4 cm | side 0,0 0,3.5 3.5 cm | side 10,3 4,0 20 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its volume.",
     "sol": [
      {
       "p": "The triangle is the base of the prism."
      },
      {
       "f": "[[geo auto 170 150 | poly 0,0 4,0 0,3.5 | side 4,0 0,0 4 cm | side 0,0 0,3.5 3.5 cm | rt 0,0 4,0 0,3.5]]",
       "c": "The end of the box is the base of the prism."
      },
      {
       "w": "$\\dfrac12 \\times 4 \\times 3.5 \\times 20$",
       "r": "End area times length.",
       "m": "M1"
      },
      {
       "w": "$140$ cm³",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Prism volume",
         "$V = Bh$, where $B$ is the area of the base",
         "$B = 7$, $h = 20$"
        ]
       ],
       "y": "A prism is the same slice repeated up through its height."
      },
      {
       "k": "The box around it holds $280$ cm³."
      }
     ],
     "ans": "$140$ cm³"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Six of these go in a carton of volume $1000$ cm³. How much space is left?",
     "sol": [
      {
       "p": "Take six volumes from the carton."
      },
      {
       "w": "$6 \\times 140 = 840$",
       "r": "Total for six boxes.",
       "m": "M1"
      },
      {
       "w": "$160$ cm³",
       "r": "Subtract from $1000$.",
       "m": "A1"
      },
      {
       "k": "Six boxes and the empty $160$ cm³ account for the whole carton."
      }
     ],
     "ans": "$160$ cm³"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A tray with no lid",
   "stem": "A tray is $30$ cm long, $20$ cm wide and $10$ cm tall, and has no lid.\n\n[[solid box 30 20 10 | w 30 cm | d 20 cm | h 10 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area of card used.",
     "sol": [
      {
       "p": "There is one bottom and two pairs of sides."
      },
      {
       "f": "[[geo auto 280 230 | part 0,0 30,0 30,20 0,20 | name 15,10 600 | poly 0,20 30,20 30,30 0,30 | name 15,25 300 | poly 0,-10 30,-10 30,0 0,0 | name 15,-5 300 | poly -10,0 0,0 0,20 -10,20 | name -5,10 200 | poly 30,0 40,0 40,20 30,20 | name 35,10 200 | side 30,-10 0,-10 30 cm | side 30,0 30,-10 10 cm | side -10,0 -10,20 20 cm]]",
       "c": "The net has a bottom and four sides, with no lid."
      },
      {
       "w": "$30 \\times 20 = 600$",
       "r": "Area of the bottom.",
       "m": "M1"
      },
      {
       "w": "$2 \\times (30 \\times 10) + 2 \\times (20 \\times 10) = 1000$",
       "r": "Area of the four sides.",
       "m": "M1"
      },
      {
       "w": "$1600$ cm²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "no top face"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "A closed box would need $600$ more, which is $2200$."
      }
     ],
     "ans": "$1600$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A candle",
   "stem": "A square pyramid candle has base side $10$ cm and total surface area $220$ cm².\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 10 cm | name 4.6,3 ?]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the area of the four triangular faces.",
     "sol": [
      {
       "p": "Remove the base from the total."
      },
      {
       "f": "[[geo auto 220 220 | part 0,0 10,0 10,10 0,10 | poly 0,0 10,0 5,-6 | poly 10,0 10,10 16,5 | poly 10,10 0,10 5,16 | poly 0,10 0,0 -6,5 | dash 10,5 16,5 | rt 10,5 10,10 16,5 | side 16,5 10,5 ? | side 10,10 0,10 10 cm]]",
       "c": "The total area is the square and the four triangles."
      },
      {
       "w": "$220 - 100$",
       "r": "Subtract the base.",
       "m": "M1"
      },
      {
       "w": "$120$ cm²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "total less base"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "Adding the square base back gives the candle's $220$ cm²."
      }
     ],
     "ans": "$120$ cm²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the slant height.",
     "sol": [
      {
       "p": "Share between four triangles, then undo half of the base."
      },
      {
       "w": "$120 \\div 4 = 30$",
       "r": "One triangle.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 200 150 | poly 0,0 10,0 5,6 | side 10,0 0,0 10 cm | dash 5,0 5,6 | rt 5,0 10,0 5,6 | side 5,6 5,0 ? | name 6.5,1.6 30 cm²]]",
       "c": "One of the four triangles. Its height is the slant height."
      },
      {
       "w": "$30 \\div 5 = 6$ cm",
       "r": "Divide by half of $10$.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$30 = \\dfrac12 \\times 10 \\times$ height"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Half of $10$ times $6$ is $30$."
      }
     ],
     "ans": "$6$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Which holds more",
   "stem": "A pyramid has an $8$ cm square base and height $9$ cm. A cube has edges of $6$ cm.\n\n[[solid pyr 8 9 | w 8 cm | h 9 cm | box 6 6 6 | w 6 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Which has the greater volume, and by how much?",
     "sol": [
      {
       "p": "Work out both volumes, then compare."
      },
      {
       "w": "$\\dfrac13 \\times 64 \\times 9 = 192$",
       "r": "Volume of the pyramid.",
       "m": "M1"
      },
      {
       "w": "$6^3 = 216$",
       "r": "Volume of the cube.",
       "m": "M1"
      },
      {
       "w": "The cube, by $24$ cm³",
       "r": "Compare them.",
       "m": "A1",
       "rules": [
        [
         "Pyramid volume",
         "$V = \\dfrac13 \\times \\text{base area} \\times h$",
         "$64$, $9$"
        ]
       ],
       "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
      },
      {
       "k": "The gap of $24$ cm³ is one ninth of the cube."
      }
     ],
     "ans": "The cube, by $24$ cm³"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two cans",
   "stem": "Can A has radius $3$ cm and height $8$ cm. Can B has radius $4$ cm and height $4$ cm. Both are closed.\n\n[[solid cyl 3 8 | r 3 cm | h 8 cm | cyl 4 4 | r 4 cm | h 4 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Which uses more metal, and how much more?",
     "sol": [
      {
       "p": "Find both total surface areas."
      },
      {
       "f": "[[geo auto 300 220 | part 0,0 18.85,0 18.85,8 0,8 | circ 5.655,-3 3 | circ 5.655,11 3 | side 0,0 0,8 8 cm | side 18.85,0 10.367,0 2π × 3 | dot 5.655,-3 | seg 5.655,-3 8.655,-3 | tag 8.655,-3 e 3 cm]]",
       "c": "Unfold can A. Can B unfolds in the same way."
      },
      {
       "w": "$2 \\times 3.14 \\times 3 \\times (3 + 8) = 207.24$",
       "r": "Surface of can A.",
       "m": "M1"
      },
      {
       "w": "$2 \\times 3.14 \\times 4 \\times (4 + 4) = 200.96$",
       "r": "Surface of can B.",
       "m": "M1"
      },
      {
       "w": "Can A, by $6.28$ cm²",
       "r": "Compare them.",
       "m": "A1",
       "rules": [
        [
         "Cylinder surface area",
         "$S = 2\\pi r^2 + 2\\pi r h$",
         "both cans"
        ]
       ],
       "y": "Two circles make the ends, and the curved side unrolls to a rectangle $2\\pi r$ wide."
      },
      {
       "k": "Both cans are near $200$ cm², so a small gap makes sense."
      }
     ],
     "ans": "Can A, by $6.28$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "An aquarium",
   "stem": "An aquarium is a glass box with no lid, $50$ cm by $20$ cm by $30$ cm.\n\n[[solid box 50 20 30 | w 50 cm | d 20 cm | h 30 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many liters of water fill it? One liter is $1000$ cm³.",
     "sol": [
      {
       "p": "Find the volume, then change the unit."
      },
      {
       "w": "$50 \\times 20 \\times 30 = 30\\,000$",
       "r": "Volume in cubic centimeters.",
       "m": "M1"
      },
      {
       "w": "$30$ liters",
       "r": "Divide by $1000$.",
       "m": "A1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "$50$, $20$, $30$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "k": "Thirty lots of $1000$ cm³ rebuild $30\\,000$."
      }
     ],
     "ans": "$30$ liters"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the area of glass.",
     "sol": [
      {
       "p": "Count one base and four sides."
      },
      {
       "f": "[[geo auto 280 230 | part 0,0 50,0 50,20 0,20 | name 25,10 1000 | poly 0,20 50,20 50,50 0,50 | name 25,35 1500 | poly 0,-30 50,-30 50,0 0,0 | name 25,-15 1500 | poly -30,0 0,0 0,20 -30,20 | name -15,10 600 | poly 50,0 80,0 80,20 50,20 | name 65,10 600 | side 50,-30 0,-30 50 cm | side 50,0 50,-30 30 cm | side -30,0 -30,20 20 cm]]",
       "c": "The net has a bottom and four sides, with no lid."
      },
      {
       "w": "$50 \\times 20 = 1000$",
       "r": "The base.",
       "m": "M1"
      },
      {
       "w": "$2 \\times (50 \\times 30) + 2 \\times (20 \\times 30) = 4200$",
       "r": "The four sides.",
       "m": "M1"
      },
      {
       "w": "$5200$ cm²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a prism",
         "$S =$ the sum of the areas of all the faces",
         "open top"
        ]
       ],
       "y": "A net lays every face out flat, each one once."
      },
      {
       "k": "A lid would add another $1000$ cm²."
      }
     ],
     "ans": "$5200$ cm²"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "g9-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A small pyramid",
   "stem": "A square pyramid has base side $6$ cm, height $4$ cm and slant height $5$ cm.\n\n[[geo auto | poly 0,0 6,0 4.2,7.5 | plain 6,0 8.4,2.2 4.2,7.5 | dash 0,0 2.4,2.2 | dash 2.4,2.2 8.4,2.2 | dash 2.4,2.2 4.2,7.5 | seg 4.2,7.5 3,0 | rt 3,0 6,0 4.2,7.5 | side 6,0 0,0 6 cm | name 4.6,3 5 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its volume.",
     "sol": [
      {
       "p": "Use the upright height."
      },
      {
       "w": "$\\dfrac13 \\times 36 \\times 4$",
       "r": "Set up the volume.",
       "m": "M1"
      },
      {
       "w": "$48$ cm³",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Pyramid volume",
         "$V = \\dfrac13 \\times \\text{base area} \\times h$",
         "$36$, $4$"
        ]
       ],
       "y": "Like a cone, a pyramid narrows to a point and holds a third of the prism with the same base and height."
      },
      {
       "k": "The box round this small pyramid holds $144$ cm³."
      }
     ],
     "ans": "$48$ cm³"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find its surface area.",
     "sol": [
      {
       "p": "Use the slant height on each triangle."
      },
      {
       "f": "[[geo auto 220 220 | part 0,0 6,0 6,6 0,6 | poly 0,0 6,0 3,-5 | poly 6,0 6,6 11,3 | poly 6,6 0,6 3,11 | poly 0,6 0,0 -5,3 | dash 6,3 11,3 | rt 6,3 6,6 11,3 | side 11,3 6,3 5 cm | side 6,6 0,6 6 cm]]",
       "c": "Unfold the pyramid into one square and four equal triangles."
      },
      {
       "w": "$36$",
       "r": "The base area.",
       "m": "M1"
      },
      {
       "w": "$4 \\times \\dfrac12 \\times 6 \\times 5 = 60$",
       "r": "The four sides.",
       "m": "M1"
      },
      {
       "w": "$96$ cm²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Surface area of a pyramid",
         "base area $+$ each triangle $\\left(\\dfrac12 \\times \\text{side} \\times \\text{slant height}\\right)$",
         "$6$ side, $5$ slant"
        ]
       ],
       "y": "The faces of a pyramid are its base and one triangle on every side."
      },
      {
       "k": "The sides are $4 \\times 15$."
      }
     ],
     "ans": "$96$ cm²"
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
