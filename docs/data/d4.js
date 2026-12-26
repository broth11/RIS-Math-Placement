window.UNITS=window.UNITS||{};
window.UNITS.d4={
 "id": "d4",
 "no": 4,
 "title": "Areas of Polygons",
 "pages": [
  {
   "n": 1,
   "title": "Parallelograms",
   "skills": "Area of parallelograms",
   "topic": "Areas of polygons",
   "uses": [],
   "goal": "A parallelogram has the same area as a rectangle with its base and height.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d4-p1-m1",
     "type": "mcq",
     "kind": "Base and height",
     "stem": "What is the area of this parallelogram?\n\n[[geo auto | poly 0,0 9,0 12,4 3,4 | dash 3,0 3,4 | rt 3,0 9,0 3,4 | side 0,0 9,0 9 cm | name 4.1,2 4 cm | side 9,0 12,4 5 cm]]",
     "opts": [
      {
       "t": "$45$ cm²",
       "fb": "The slanted side is not the height.",
       "ok": false,
       "y": "Used the slanted side."
      },
      {
       "t": "$18$ cm²",
       "fb": "Halving belongs to triangles.",
       "ok": false,
       "y": "Took half."
      },
      {
       "t": "$28$ cm²",
       "fb": "That is the distance round the edge.",
       "ok": false,
       "y": "Found the perimeter."
      },
      {
       "t": "$36$ cm²",
       "fb": "Base times height: $9 \\times 4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Multiply the base by the height that meets it at right angles."
      },
      {
       "w": "$9 \\times 4 = 36$ cm²",
       "r": "Base times height.",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$b = 9$, $h = 4$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "Sliding the end triangle across leaves a $9$ by $4$ rectangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p1-m2",
     "type": "mcq",
     "kind": "Missing height",
     "stem": "A parallelogram has area $56$ m² and base $8$ m. What is its height?",
     "opts": [
      {
       "t": "$448$ m",
       "fb": "Divide the area by the base.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$7$ m",
       "fb": "$56 \\div 8 = 7$.",
       "ok": true
      },
      {
       "t": "$48$ m",
       "fb": "Area is a product, not a sum.",
       "ok": false,
       "y": "Subtracted."
      },
      {
       "t": "$14$ m",
       "fb": "No doubling is needed here.",
       "ok": false,
       "y": "Used the triangle idea."
      }
     ],
     "sol": [
      {
       "p": "Undo the multiplication."
      },
      {
       "f": "[[geo auto 220 150 | poly 0,0 8,0 10.5,7 2.5,7 | dash 2.5,0 2.5,7 | rt 2.5,0 8,0 2.5,7 | side 8,0 0,0 8 m | side 2.5,7 2.5,0 h | name 6.6,3.5 56 m²]]",
       "c": "Label the base and the area. The height $h$ is at a right angle to the base."
      },
      {
       "w": "$56 \\div 8 = 7$ m",
       "r": "Divide the area by the base.",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$56 = 8h$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "A base of $8$ and height of $7$ multiply back to the area."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p1-m3",
     "type": "mcq",
     "kind": "Same area",
     "stem": "A parallelogram has base $6$ and height $5$. Which shape must have the same area?",
     "opts": [
      {
       "t": "A square of side $5$",
       "fb": "Its area is $25$.",
       "ok": false,
       "y": "Used only the height."
      },
      {
       "t": "A $6$ by $5$ rectangle",
       "fb": "Both have area $30$.",
       "ok": true
      },
      {
       "t": "A $6$ by $5$ triangle",
       "fb": "A triangle has half as much.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "A rectangle with perimeter $22$",
       "fb": "Perimeter does not fix area.",
       "ok": false,
       "y": "Matched perimeter."
      }
     ],
     "sol": [
      {
       "p": "Compare the two area calculations."
      },
      {
       "f": "[[geo auto 260 130 | poly 0,0 6,0 8,5 2,5 | part 0,0 2,0 2,5 | dash 6,0 8,0 8,5 | dash 2,0 2,5 | arr 2.6,2.5 5.4,2.5 | rt 2,0 6,0 2,5 | side 6,0 0,0 6 | side 8,5 8,0 5]]",
       "c": "Cut the triangle off one end and slide it to the other end. The parallelogram becomes a $6$ by $5$ rectangle."
      },
      {
       "w": "Both areas are $6 \\times 5 = 30$",
       "r": "Base times height in each.",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$6 \\times 5$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "Cut a triangle off one end and move it to see the rectangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two areas",
     "stem": "Find each area.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A parallelogram with base $11$ ft and height $7$ ft.",
       "sol": [
        {
         "p": "Multiply base by height."
        },
        {
         "f": "[[geo auto 220 150 | poly 0,0 11,0 14,7 3,7 | dash 3,0 3,7 | rt 3,0 11,0 3,7 | side 11,0 0,0 11 ft | side 3,7 3,0 7 ft]]",
         "c": ""
        },
        {
         "w": "$11 \\times 7$",
         "r": "Put in both lengths.",
         "m": "M1"
        },
        {
         "w": "$77$ ft²",
         "r": "Work out the product.",
         "m": "A1",
         "rules": [
          [
           "Area of a parallelogram",
           "$A = bh$, with $h$ at right angles to the base",
           "$b = 11$, $h = 7$"
          ]
         ],
         "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
        },
        {
         "k": "Ten sevens and one more seven give seventy seven."
        }
       ],
       "ans": "$77$ ft²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A parallelogram with base $2.5$ m and height $6$ m.",
       "sol": [
        {
         "p": "Same method with a decimal."
        },
        {
         "f": "[[geo auto 150 170 | poly 0,0 2.5,0 4,6 1.5,6 | dash 1.5,0 1.5,6 | rt 1.5,0 2.5,0 1.5,6 | side 2.5,0 0,0 2.5 m | side 1.5,6 1.5,0 6 m]]",
         "c": ""
        },
        {
         "w": "$2.5 \\times 6$",
         "r": "Base times height.",
         "m": "M1"
        },
        {
         "w": "$15$ m²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Area of a parallelogram",
           "$A = bh$, with $h$ at right angles to the base",
           "$b = 2.5$, $h = 6$"
          ]
         ],
         "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
        },
        {
         "k": "Two sixes and half a six make fifteen."
        }
       ],
       "ans": "$15$ m²"
      }
     ],
     "marks": 4
    },
    {
     "id": "d4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Parking spaces",
     "stem": "Each parking space is a parallelogram with base $2.6$ m and height $5$ m.\n\n[[geo auto | poly 0,0 5.2,0 7.7,5 2.5,5 | dash 2.5,0 2.5,5 | rt 2.5,0 5.2,0 2.5,5 | name 4.05,-0.6 2.6 m | name 3.6,2.5 5 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the area of one space?",
       "sol": [
        {
         "p": "Base times the upright height."
        },
        {
         "w": "$2.6 \\times 5$",
         "r": "Put in the lengths.",
         "m": "M1"
        },
        {
         "w": "$13$ m²",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Area of a parallelogram",
           "$A = bh$, with $h$ at right angles to the base",
           "$2.6 \\times 5$"
          ]
         ],
         "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
        },
        {
         "k": "A rectangle that size would hold thirteen square meters."
        }
       ],
       "ans": "$13$ m²"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the total area of $24$ spaces?",
       "sol": [
        {
         "p": "Multiply one area by twenty four."
        },
        {
         "w": "$312$ m²",
         "r": "$24 \\times 13 = 312$.",
         "m": "A1",
         "rules": [
          [
           "Area of a parallelogram",
           "$A = bh$, with $h$ at right angles to the base",
           "$24$ equal spaces"
          ]
         ],
         "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
        },
        {
         "k": "Twenty spaces give two hundred and sixty, and four more add fifty two."
        }
       ],
       "ans": "$312$ m²"
      }
     ],
     "marks": 3
    },
    {
     "id": "d4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A flower bed",
     "stem": "A flower bed is a parallelogram with base $9$ m, height $4$ m and slanted sides $5$ m.\n\n[[geo auto | poly 0,0 9,0 12,4 3,4 | dash 3,0 3,4 | rt 3,0 9,0 3,4 | side 0,0 9,0 9 m | name 4.1,2 4 m | side 9,0 12,4 5 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What area of soil does it cover?",
       "sol": [
        {
         "p": "Use the height, not the slanted side."
        },
        {
         "w": "$9 \\times 4$",
         "r": "The height is at right angles to the base.",
         "m": "M1"
        },
        {
         "w": "$36$ m²",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Area of a parallelogram",
           "$A = bh$, with $h$ at right angles to the base",
           "$9 \\times 4$"
          ]
         ],
         "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
        },
        {
         "k": "The five meter side never enters the area."
        }
       ],
       "ans": "$36$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much edging is needed to go all round it?",
       "sol": [
        {
         "p": "Add all four sides."
        },
        {
         "f": "[[geo auto 220 130 | plain 0,0 9,0 12,4 3,4 | bold 0,0 9,0 12,4 3,4 0,0 | side 9,0 0,0 9 m | side 12,4 9,0 5 m | side 3,4 12,4 9 m | side 0,0 3,4 5 m]]",
         "c": "The edging follows the four outside edges. The height is not an edge."
        },
        {
         "w": "$2 \\times 9 + 2 \\times 5$",
         "r": "Two bases and two slanted sides.",
         "m": "M1"
        },
        {
         "w": "$28$ m",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$2(9 + 5)$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "k": "Going round once passes nine, five, nine and five."
        }
       ],
       "ans": "$28$ m"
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
   "title": "Triangles",
   "skills": "Area of triangles",
   "topic": "Areas of polygons",
   "uses": [
    1
   ],
   "goal": "A triangle is half of a parallelogram with the same base and height.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d4-p2-m1",
     "type": "mcq",
     "kind": "Area",
     "stem": "What is the area of this triangle?\n\n[[geo auto | poly 0,0 10,0 4,7 | side 0,0 10,0 10 cm | dash 4,0 4,7 | rt 4,0 10,0 4,7 | name 5.1,2.66 7 cm]]",
     "opts": [
      {
       "t": "$34$ cm²",
       "fb": "That is not a product of base and height.",
       "ok": false,
       "y": "Added twice."
      },
      {
       "t": "$70$ cm²",
       "fb": "A triangle is half as large.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$35$ cm²",
       "fb": "$\\dfrac12 \\times 10 \\times 7$.",
       "ok": true
      },
      {
       "t": "$17$ cm²",
       "fb": "Area multiplies.",
       "ok": false,
       "y": "Added."
      }
     ],
     "sol": [
      {
       "p": "Take half of base times height."
      },
      {
       "w": "$\\dfrac12 \\times 10 \\times 7 = 35$",
       "r": "Half of the rectangle.",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 10$, $h = 7$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "A rectangle $10$ by $7$ holds $70$, and the triangle is half."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p2-m2",
     "type": "mcq",
     "kind": "Right triangle",
     "stem": "A right triangle has legs $8$ in and $5$ in. What is its area?",
     "opts": [
      {
       "t": "$40$ in²",
       "fb": "Halve the product.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$13$ in²",
       "fb": "Area multiplies the legs.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$20$ in²",
       "fb": "$\\dfrac12 \\times 8 \\times 5$.",
       "ok": true
      },
      {
       "t": "$26$ in²",
       "fb": "That uses perimeter ideas.",
       "ok": false,
       "y": "Doubled the sum."
      }
     ],
     "sol": [
      {
       "p": "One leg is the base and the other is the height."
      },
      {
       "f": "[[geo auto 200 150 | poly 0,0 8,0 0,5 | side 8,0 0,0 8 in | rt 0,0 8,0 0,5 | side 0,0 0,5 5 in]]",
       "c": "The legs meet at the right angle, so one is the base and the other is the height."
      },
      {
       "w": "$\\dfrac12 \\times 8 \\times 5 = 20$ in²",
       "r": "Use the legs.",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 8$, $h = 5$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Two copies fit into an $8$ by $5$ rectangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p2-m3",
     "type": "mcq",
     "kind": "Missing base",
     "stem": "A triangle has area $30$ cm² and height $6$ cm. What is its base?",
     "opts": [
      {
       "t": "$180$ cm",
       "fb": "Divide, do not multiply.",
       "ok": false,
       "y": "Multiplied."
      },
      {
       "t": "$10$ cm",
       "fb": "$\\dfrac12 \\times b \\times 6 = 30$ gives $b = 10$.",
       "ok": true
      },
      {
       "t": "$5$ cm",
       "fb": "The half was ignored.",
       "ok": false,
       "y": "Divided the area by the height."
      },
      {
       "t": "$15$ cm",
       "fb": "Only half was undone.",
       "ok": false,
       "y": "Halved the area."
      }
     ],
     "sol": [
      {
       "p": "Double the area, then divide by the height."
      },
      {
       "f": "[[geo auto 200 150 | poly 0,0 10,0 3.5,6 | side 10,0 0,0 b | dash 3.5,0 3.5,6 | rt 3.5,0 10,0 3.5,6 | side 3.5,6 3.5,0 6 cm | name 5.8,1.7 30 cm²]]",
       "c": "Label the height and the area. The base $b$ is not known."
      },
      {
       "w": "$2 \\times 30 = 60$ and $60 \\div 6 = 10$ cm",
       "r": "Undo the half, then the product.",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$30 = 3b$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Half of ten times six is thirty."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find the area",
     "stem": "Find each area.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A triangle with base $14$ in and height $9$ in.",
       "sol": [
        {
         "p": "Both lengths are given at right angles, so take half their product."
        },
        {
         "f": "[[geo auto 200 150 | poly 0,0 14,0 4.9,9 | side 14,0 0,0 14 in | dash 4.9,0 4.9,9 | rt 4.9,0 14,0 4.9,9 | side 4.9,9 4.9,0 9 in]]",
         "c": ""
        },
        {
         "w": "$\\dfrac12 \\times 14 \\times 9$",
         "r": "Put in both lengths.",
         "m": "M1"
        },
        {
         "w": "$63$ in²",
         "r": "Halve $14$ first, then multiply.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 14$, $h = 9$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Seven nines are sixty three."
        }
       ],
       "ans": "$63$ in²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A right triangle with legs $7$ m and $12$ m.",
       "sol": [
        {
         "p": "The legs are base and height."
        },
        {
         "f": "[[geo auto 200 150 | poly 0,0 12,0 0,7 | side 12,0 0,0 12 m | rt 0,0 12,0 0,7 | side 0,0 0,7 7 m]]",
         "c": "The legs are the base and the height."
        },
        {
         "w": "$\\dfrac12 \\times 7 \\times 12$",
         "r": "Use the two legs.",
         "m": "M1"
        },
        {
         "w": "$42$ m²",
         "r": "Half of eighty four.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 7$, $h = 12$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Six sevens give the same total."
        }
       ],
       "ans": "$42$ m²"
      }
     ],
     "marks": 4
    },
    {
     "id": "d4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A sail",
     "stem": "A triangular sail has base $4.2$ m and height $6$ m.\n\n[[geo auto | poly 0,0 4.2,0 1.2,6 | side 0,0 4.2,0 4.2 m | dash 1.2,0 1.2,6 | rt 1.2,0 4.2,0 1.2,6 | name 2.3,2.28 6 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is its area?",
       "sol": [
        {
         "p": "The sail is half of a box with the same width and rise."
        },
        {
         "w": "$\\dfrac12 \\times 4.2 \\times 6$",
         "r": "Put in the lengths.",
         "m": "M1"
        },
        {
         "w": "$12.6$ m²",
         "r": "Half of $25.2$.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 4.2$, $h = 6$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Three times $4.2$ gives the same number."
        }
       ],
       "ans": "$12.6$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Cloth costs $8$ dollars per m². What does the sail cost?",
       "sol": [
        {
         "p": "Multiply the area by the price."
        },
        {
         "w": "$12.6 \\times 8$",
         "r": "Area times price.",
         "m": "M1"
        },
        {
         "w": "$100.80$ dollars",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Multiplying decimals",
           "multiply as whole numbers, then give the answer as many decimal places as both factors have together",
           "$12.6 \\times 8$"
          ]
         ],
         "y": "Each decimal place is one division by $10$."
        },
        {
         "k": "A little over twelve square meters at eight dollars is about one hundred."
        }
       ],
       "ans": "$100.80$ dollars"
      }
     ],
     "marks": 4
    },
    {
     "id": "d4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Same base",
     "stem": "A triangle and a parallelogram each have a base of $12$ cm and an area of $84$ cm².",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the height of the triangle?",
       "sol": [
        {
         "p": "Double the area, then divide by the base."
        },
        {
         "f": "[[geo auto 190 170 | poly 0,0 12,0 4.2,14 | side 12,0 0,0 12 cm | dash 4.2,0 4.2,14 | rt 4.2,0 12,0 4.2,14 | side 4.2,14 4.2,0 h | name 7,3.2 84 cm²]]",
         "c": "The height of the triangle is $h$."
        },
        {
         "w": "$168 \\div 12$",
         "r": "Undo the half first.",
         "m": "M1"
        },
        {
         "w": "$14$ cm",
         "r": "Divide by the base.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$84 = \\dfrac12 \\times 12h$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Half of $12 \\times 14$ is $84$."
        }
       ],
       "ans": "$14$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the height of the parallelogram, and how do the two heights compare?",
       "sol": [
        {
         "p": "Turn the area statement round to find the missing length."
        },
        {
         "w": "$84 \\div 12 = 7$ cm",
         "r": "Height of the parallelogram.",
         "m": "M1"
        },
        {
         "w": "The triangle is twice as tall",
         "r": "Compare the heights.",
         "m": "A1",
         "rules": [
          [
           "Area of a parallelogram",
           "$A = bh$, with $h$ at right angles to the base",
           "$84 = 12h$"
          ]
         ],
         "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
        },
        {
         "k": "A triangle needs double the height to cover the same space."
        }
       ],
       "ans": "$7$ cm; the triangle is twice as tall"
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
   "title": "Trapezoids",
   "skills": "Area of trapezoids",
   "topic": "Areas of polygons",
   "uses": [
    2
   ],
   "goal": "Average the two parallel sides, then multiply by the height.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d4-p3-m1",
     "type": "mcq",
     "kind": "Area",
     "stem": "What is the area of this trapezoid?\n\n[[geo auto | poly 0,0 10,0 8,4 2,4 | dash 2,0 2,4 | rt 2,0 10,0 2,4 | side 0,0 10,0 10 m | side 8,4 2,4 6 m | name 3.1,2 4 m]]",
     "opts": [
      {
       "t": "$20$ m²",
       "fb": "The height multiplies the sum.",
       "ok": false,
       "y": "Added all three."
      },
      {
       "t": "$32$ m²",
       "fb": "$\\dfrac12 \\times 4 \\times (6 + 10)$.",
       "ok": true
      },
      {
       "t": "$64$ m²",
       "fb": "Half the product.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$240$ m²",
       "fb": "Add the parallel sides.",
       "ok": false,
       "y": "Multiplied all three."
      }
     ],
     "sol": [
      {
       "p": "Add the parallel sides, halve, and multiply by the height."
      },
      {
       "w": "$\\dfrac12 \\times 4 \\times 16 = 32$ m²",
       "r": "Sum the bases first.",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "$a = 6$, $b = 10$, $h = 4$"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "k": "The average base is $8$, and $8 \\times 4$ is $32$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p3-m2",
     "type": "mcq",
     "kind": "Which expression",
     "stem": "Which gives the area of a trapezoid with parallel sides $5$ and $9$ and height $3$?",
     "opts": [
      {
       "t": "$3 \\times (5 + 9)$",
       "fb": "A half is needed.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$\\dfrac12 \\times 3 \\times (5 + 9)$",
       "fb": "Add the parallel sides first.",
       "ok": true
      },
      {
       "t": "$\\dfrac12 \\times 3 \\times 5 \\times 9$",
       "fb": "The bases are added.",
       "ok": false,
       "y": "Used a product."
      },
      {
       "t": "$3 \\times 5 \\times 9$",
       "fb": "Multiplying the bases is not area.",
       "ok": false,
       "y": "Multiplied all three."
      }
     ],
     "sol": [
      {
       "p": "Match the area expression."
      },
      {
       "f": "[[geo auto 220 150 | poly 0,0 9,0 6.6,3 1.6,3 | side 9,0 0,0 9 | side 1.6,3 6.6,3 5 | dash 1.6,0 1.6,3 | rt 1.6,0 9,0 1.6,3 | side 1.6,3 1.6,0 3]]",
       "c": "The parallel sides are the two bases. The height joins them at a right angle."
      },
      {
       "w": "The bases are summed, then halved and multiplied by $3$",
       "r": "Read the pieces.",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "$h = 3$"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "k": "It gives $21$, between $15$ and $27$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p3-m3",
     "type": "mcq",
     "kind": "Height",
     "stem": "A trapezoid has area $45$ cm² and parallel sides $4$ cm and $11$ cm. What is its height?",
     "opts": [
      {
       "t": "$3$ cm",
       "fb": "Undo the half.",
       "ok": false,
       "y": "Divided by $15$ only."
      },
      {
       "t": "$6$ cm",
       "fb": "$\\dfrac12 \\times h \\times 15 = 45$ gives $h = 6$.",
       "ok": true
      },
      {
       "t": "$12$ cm",
       "fb": "Check by putting it back.",
       "ok": false,
       "y": "Doubled twice."
      },
      {
       "t": "$30$ cm",
       "fb": "Add the sides first.",
       "ok": false,
       "y": "Halved and subtracted."
      }
     ],
     "sol": [
      {
       "p": "Double the area, then divide by the sum of the bases."
      },
      {
       "f": "[[geo auto 220 150 | poly 0,0 11,0 6.8,6 2.8,6 | side 11,0 0,0 11 cm | side 2.8,6 6.8,6 4 cm | dash 2.8,0 2.8,6 | rt 2.8,0 11,0 2.8,6 | side 2.8,6 2.8,0 h | name 6.7,3 45 cm²]]",
       "c": "Label the bases and the area. The height $h$ is not known."
      },
      {
       "w": "$90 \\div 15 = 6$ cm",
       "r": "Undo the half and the sum.",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "$45 = \\dfrac12 h \\times 15$"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "k": "With height $6$ the area returns to $45$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two trapezoids",
     "stem": "Find each area.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Parallel sides $7$ cm and $13$ cm, height $5$ cm.",
       "sol": [
        {
         "p": "Half the sum of the bases times height."
        },
        {
         "f": "[[geo auto 220 150 | poly 0,0 13,0 9.4,5 2.4,5 | side 13,0 0,0 13 cm | side 2.4,5 9.4,5 7 cm | dash 2.4,0 2.4,5 | rt 2.4,0 13,0 2.4,5 | side 2.4,5 2.4,0 5 cm]]",
         "c": ""
        },
        {
         "w": "$\\dfrac12 \\times 5 \\times 20$",
         "r": "Add the bases first.",
         "m": "M1"
        },
        {
         "w": "$50$ cm²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "$a = 7$, $b = 13$"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "k": "The average side is ten, times five."
        }
       ],
       "ans": "$50$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Parallel sides $2.5$ m and $6.5$ m, height $4$ m.",
       "sol": [
        {
         "p": "Same method with decimals."
        },
        {
         "f": "[[geo auto 180 150 | poly 0,0 6.5,0 4.1,4 1.6,4 | side 6.5,0 0,0 6.5 m | side 1.6,4 4.1,4 2.5 m | dash 1.6,0 1.6,4 | rt 1.6,0 6.5,0 1.6,4 | side 1.6,4 1.6,0 4 m]]",
         "c": ""
        },
        {
         "w": "$\\dfrac12 \\times 4 \\times 9$",
         "r": "The sides add to nine.",
         "m": "M1"
        },
        {
         "w": "$18$ m²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "$a = 2.5$, $b = 6.5$"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "k": "The average side is $4.5$, and four of those make eighteen."
        }
       ],
       "ans": "$18$ m²"
      }
     ],
     "marks": 4
    },
    {
     "id": "d4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A table top",
     "stem": "A table top is a trapezoid with parallel edges $90$ cm and $130$ cm, $60$ cm apart.\n\n[[geo auto | poly 0,0 13,0 11,6 2,6 | dash 2,0 2,6 | rt 2,0 13,0 2,6 | side 0,0 13,0 130 cm | side 11,6 2,6 90 cm | name 3.1,3 60 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is its area?",
       "sol": [
        {
         "p": "Use the trapezoid method."
        },
        {
         "w": "$\\dfrac12 \\times 60 \\times 220$",
         "r": "Add the parallel edges.",
         "m": "M1"
        },
        {
         "w": "$6600$ cm²",
         "r": "Multiply.",
         "m": "A1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "$h = 60$"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "k": "Average edge $110$ cm times $60$ gives $6600$."
        }
       ],
       "ans": "$6600$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A tin of varnish covers $2000$ cm². How many tins are needed?",
       "sol": [
        {
         "p": "Divide, then round up."
        },
        {
         "w": "$6600 \\div 2000 = 3.3$",
         "r": "Find how many tins' worth.",
         "m": "M1"
        },
        {
         "w": "$4$ tins",
         "r": "Buy whole tins.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "cover the whole top"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "Three tins cover only six thousand."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A ditch",
     "stem": "A ditch has a trapezoid cross-section: $3$ m across the top, $1.8$ m across the bottom and $1.5$ m deep.\n\n[[geo auto | poly 0,0 5.4,0 7.2,4.5 -1.8,4.5 | dash 0,0 0,4.5 | rt 0,0 5.4,0 0,4.5 | side 0,0 5.4,0 1.8 m | side 7.2,4.5 -1.8,4.5 3 m | name 1.1,2.25 1.5 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What is the area of the cross-section?",
       "sol": [
        {
         "p": "Average the widths and multiply by the depth."
        },
        {
         "w": "$3 + 1.8 = 4.8$",
         "r": "Add the parallel sides.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 \\times 4.8 \\times 1.5$",
         "r": "Halve and multiply by the depth.",
         "m": "M1"
        },
        {
         "w": "$3.6$ m²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "$h = 1.5$"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "k": "The average width $2.4$ m times $1.5$ agrees."
        }
       ],
       "ans": "$3.6$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Both widths stay the same and the ditch is dug twice as deep. What is the new area?",
       "sol": [
        {
         "p": "See how the area depends on the depth."
        },
        {
         "w": "$\\dfrac12 \\times 4.8 \\times 3$",
         "r": "Double the depth.",
         "m": "M1"
        },
        {
         "w": "$7.2$ m²",
         "r": "The area doubles.",
         "m": "A1",
         "rules": [
          [
           "Area of a trapezoid",
           "$A = \\dfrac{h(a + b)}{2}$",
           "$h = 3$"
          ]
         ],
         "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
        },
        {
         "k": "Twice $3.6$ is $7.2$."
        }
       ],
       "ans": "$7.2$ m²"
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
   "title": "Polygons on the grid",
   "skills": "Polygons in the coordinate plane",
   "topic": "Areas of polygons",
   "uses": [
    3
   ],
   "goal": "Coordinates give side lengths without measuring.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d4-p4-m1",
     "type": "mcq",
     "kind": "Side length",
     "stem": "How long is the segment from $(2, 3)$ to $(2, 9)$?",
     "opts": [
      {
       "t": "$0$",
       "fb": "The $y$ values differ.",
       "ok": false,
       "y": "Looked at $x$."
      },
      {
       "t": "$6$",
       "fb": "Only $y$ changes, from $3$ to $9$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "Subtract the coordinates.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$7$",
       "fb": "Count the gaps, not the points.",
       "ok": false,
       "y": "Counted points."
      }
     ],
     "sol": [
      {
       "p": "Find the coordinate that changes."
      },
      {
       "f": "[[plot 0 6 0 10 | grid | seg 2,3 2,9 cc | pt 2,3 e (2, 3) | pt 2,9 e (2, 9)]]",
       "c": "Both points are above $2$ on the $x$-axis, so the segment is vertical. Count up the grid."
      },
      {
       "w": "$9 - 3 = 6$",
       "r": "Subtract the changing values.",
       "rules": [
        [
         "Side length on a grid",
         "for a flat or upright side, subtract the coordinates that differ",
         "upright side"
        ]
       ],
       "y": "Only one coordinate changes along the side, so their gap is its length."
      },
      {
       "k": "Counting up from $3$ reaches $9$ after six steps."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p4-m2",
     "type": "mcq",
     "kind": "Rectangle area",
     "stem": "What is the area of the rectangle with corners $(1, 2)$, $(7, 2)$, $(7, 5)$ and $(1, 5)$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$9$",
       "fb": "That is half.",
       "ok": false,
       "y": "Halved."
      },
      {
       "t": "$24$",
       "fb": "Check each side.",
       "ok": false,
       "y": "Miscounted a side."
      },
      {
       "t": "$18$",
       "fb": "Sides $6$ and $3$.",
       "ok": true
      },
      {
       "t": "$35$",
       "fb": "Subtract the coordinates first.",
       "ok": false,
       "y": "Multiplied coordinates."
      }
     ],
     "sol": [
      {
       "p": "Find the two side lengths."
      },
      {
       "f": "[[plot -1 9 -1 7 | grid | poly 1,2 7,2 7,5 1,5 | name 4,1.4 6 | name 7.4,3.3 3]]",
       "c": "Plot the corners and join them. Then read the two side lengths."
      },
      {
       "w": "$7 - 1 = 6$ and $5 - 2 = 3$, so $6 \\times 3 = 18$",
       "r": "Lengths, then product.",
       "rules": [
        [
         "Side length on a grid",
         "for a flat or upright side, subtract the coordinates that differ",
         "$6$ across and $3$ up"
        ]
       ],
       "y": "Only one coordinate changes along the side, so their gap is its length."
      },
      {
       "k": "The grid shows three rows of six unit squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p4-m3",
     "type": "mcq",
     "kind": "Perimeter",
     "stem": "What is the perimeter of the square with corners $(3, 1)$, $(8, 1)$, $(8, 6)$ and $(3, 6)$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$36$",
       "fb": "Subtract before adding.",
       "ok": false,
       "y": "Added coordinates."
      },
      {
       "t": "$20$",
       "fb": "Four sides of length $5$.",
       "ok": true
      },
      {
       "t": "$10$",
       "fb": "Count all four sides.",
       "ok": false,
       "y": "Used two sides."
      },
      {
       "t": "$25$",
       "fb": "That is the area.",
       "ok": false,
       "y": "Found the area."
      }
     ],
     "sol": [
      {
       "p": "Find one side, then take four of them."
      },
      {
       "f": "[[plot -1 10 -1 8 | grid | poly 3,1 8,1 8,6 3,6 | name 5.5,0.4 5 | name 8.4,3.3 5]]",
       "c": "Plot the corners and join them. All four sides are $5$ long."
      },
      {
       "w": "$8 - 3 = 5$, so $4 \\times 5 = 20$",
       "r": "All sides are equal.",
       "rules": [
        [
         "Side length on a grid",
         "for a flat or upright side, subtract the coordinates that differ",
         "$5$ units"
        ]
       ],
       "y": "Only one coordinate changes along the side, so their gap is its length."
      },
      {
       "k": "Five across and five up repeat twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A rectangle",
     "stem": "A rectangle has corners $A(2, 1)$, $B(9, 1)$, $C(9, 4)$ and $D(2, 4)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the lengths of $AB$ and $BC$.",
       "sol": [
        {
         "p": "Subtract the coordinate that changes."
        },
        {
         "f": "[[plot -1 11 -1 6 | grid | poly 2,1 9,1 9,4 2,4 | pt 2,1 sw A | pt 9,1 se B | pt 9,4 ne C | pt 2,4 nw D]]",
         "c": "$AB$ lies along a row, so only $x$ changes. $BC$ lies along a column, so only $y$ changes."
        },
        {
         "w": "$AB = 9 - 2 = 7$",
         "r": "Only $x$ changes.",
         "m": "A1"
        },
        {
         "w": "$BC = 4 - 1 = 3$",
         "r": "Only $y$ changes.",
         "m": "A1",
         "rules": [
          [
           "Side length on a grid",
           "for a flat or upright side, subtract the coordinates that differ",
           "$A$ to $B$, then $B$ to $C$"
          ]
         ],
         "y": "Only one coordinate changes along the side, so their gap is its length."
        },
        {
         "k": "Both gaps can be counted on a grid."
        }
       ],
       "ans": "$7$ and $3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the area.",
       "sol": [
        {
         "p": "Multiply the sides."
        },
        {
         "f": "[[plot -1 11 -1 6 | grid | poly 2,1 9,1 9,4 2,4 | pt 2,1 sw A | pt 9,1 se B | pt 9,4 ne C | pt 2,4 nw D | name 5.5,0.4 7 | name 9.4,2.3 3]]",
         "c": "Write the two lengths on the sides."
        },
        {
         "w": "$21$",
         "r": "$7 \\times 3 = 21$.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$7 \\times 3$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "k": "Three rows of seven squares give twenty one."
        }
       ],
       "ans": "$21$"
      }
     ],
     "marks": 3
    },
    {
     "id": "d4-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A triangle",
     "stem": "A triangle has corners $(1, 1)$, $(7, 1)$ and $(4, 6)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "How long is the flat side?",
       "sol": [
        {
         "p": "Subtract the two $x$ values."
        },
        {
         "f": "[[plot -1 9 -1 8 | grid | poly 1,1 7,1 4,6 | pt 1,1 s (1, 1) | pt 7,1 s (7, 1) | pt 4,6 n (4, 6)]]",
         "c": "The flat side joins the two points with $y = 1$."
        },
        {
         "w": "$7 - 1 = 6$",
         "r": "The side lies along one row.",
         "m": "A1",
         "rules": [
          [
           "Side length on a grid",
           "for a flat or upright side, subtract the coordinates that differ",
           "the two points with $y = 1$"
          ]
         ],
         "y": "Only one coordinate changes along the side, so their gap is its length."
        },
        {
         "k": "Six steps across join them."
        }
       ],
       "ans": "$6$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the area of the triangle.",
       "sol": [
        {
         "p": "The flat side is the base and the rise to the top is the height."
        },
        {
         "f": "[[plot -1 9 -1 8 | grid | poly 1,1 7,1 4,6 | guide 4,6 4,1 | name 4.4,2.8 5 | name 4,0.3 6]]",
         "c": "Drop the height from the top corner straight down to the base."
        },
        {
         "w": "$6 - 1 = 5$",
         "r": "The top is five units above the base.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 \\times 6 \\times 5$",
         "r": "Half base times height.",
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
           "$b = 6$, $h = 5$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "A $6$ by $5$ box holds thirty, and the triangle is half."
        }
       ],
       "ans": "$15$"
      }
     ],
     "marks": 4
    },
    {
     "id": "d4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A garden plan",
     "stem": "A garden has corners $(0,0)$, $(8,0)$, $(8,3)$, $(5,3)$, $(5,7)$ and $(0,7)$. One unit is one meter.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is its perimeter?",
       "sol": [
        {
         "p": "Find each side length and add them."
        },
        {
         "f": "[[plot -1 10 -1 9 | grid | poly 0,0 8,0 8,3 5,3 5,7 0,7 | name 4,0.3 8 | name 7.6,1.3 3 | name 6.5,3.3 3 | name 5.4,4.8 4 | name 2.5,7.3 5 | name 0.4,3.3 7]]",
         "c": "Plot the corners in order, join them, and write each length on its side."
        },
        {
         "w": "$8 + 3 + 3 + 4 + 5 + 7$",
         "r": "Subtract coordinates for each side.",
         "m": "M1"
        },
        {
         "w": "$30$ m",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Side length on a grid",
           "for a flat or upright side, subtract the coordinates that differ",
           "six sides"
          ]
         ],
         "y": "Only one coordinate changes along the side, so their gap is its length."
        },
        {
         "k": "It matches the outside of an $8$ by $7$ rectangle, $2 \\times 15$."
        }
       ],
       "ans": "$30$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "What is its area?",
       "sol": [
        {
         "p": "Cut it into two rectangles."
        },
        {
         "f": "[[plot -1 10 -1 9 | grid | poly 0,0 8,0 8,3 5,3 5,7 0,7 | seg 0,3 5,3 | name 4,1.3 8 × 3 | name 2.5,4.8 5 × 4]]",
         "c": "Cut along $y = 3$, where the shape gets narrower. The top part goes from $3$ up to $7$, so it is $4$ m high."
        },
        {
         "w": "Bottom part $8 \\times 3 = 24$",
         "r": "The wide lower rectangle.",
         "m": "M1"
        },
        {
         "w": "Top part $5 \\times 4 = 20$",
         "r": "The narrow upper rectangle.",
         "m": "M1"
        },
        {
         "w": "$44$ m²",
         "r": "Add the parts.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "$24 + 20$"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "A full $8 \\times 7$ box, $56$, less the missing $3 \\times 4$ gives $44$."
        }
       ],
       "ans": "$44$ m²"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Composite figures",
   "skills": "Area of composite figures",
   "topic": "Areas of polygons",
   "uses": [
    4
   ],
   "goal": "Cut a shape into pieces you know, or take a piece away.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "d4-p5-m1",
     "type": "mcq",
     "kind": "L shape",
     "stem": "What is the area of this shape?\n\n[[geo auto | poly 0,0 10,0 10,3 6,3 6,6 0,6 | side 0,0 10,0 10 m | side 0,6 0,0 6 m | side 10,3 6,3 4 m | side 6,3 6,6 3 m]]",
     "opts": [
      {
       "t": "$60$ m²",
       "fb": "The corner is missing.",
       "ok": false,
       "y": "Used the full rectangle."
      },
      {
       "t": "$48$ m²",
       "fb": "$10 \\times 3 + 6 \\times 3$.",
       "ok": true
      },
      {
       "t": "$23$ m²",
       "fb": "Area is not a sum of sides.",
       "ok": false,
       "y": "Added the sides."
      },
      {
       "t": "$72$ m²",
       "fb": "Take away, do not add.",
       "ok": false,
       "y": "Added the corner."
      }
     ],
     "sol": [
      {
       "p": "Take the missing corner from the full rectangle."
      },
      {
       "f": "[[geo auto 210 150 | poly 0,0 10,0 10,3 6,3 6,6 0,6 | dash 6,6 10,6 10,3 | side 10,0 0,0 10 m | side 0,0 0,6 6 m | name 8,5.2 4 × 3 | name 8,4.2 missing]]",
       "c": "Complete the rectangle with dashed lines. Then take away the missing corner."
      },
      {
       "w": "$10 \\times 6 - 4 \\times 3 = 48$ m²",
       "r": "Whole less the gap.",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$60 - 12$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "Splitting into $10 \\times 3$ and $6 \\times 3$ also gives $48$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p5-m2",
     "type": "mcq",
     "kind": "House shape",
     "stem": "A shape is a square with side $6$ ft under a triangle with base $6$ ft and height $4$ ft. What is its area?\n\n[[geo auto | poly 0,0 6,0 6,6 3,10 0,6 | dash 0,6 6,6 | dash 3,6 3,10 | rt 3,6 6,6 3,10 | side 0,0 6,0 6 ft | side 0,6 0,0 6 ft | name 4.2,7.4 4 ft]]",
     "opts": [
      {
       "t": "$60$ ft²",
       "fb": "The triangle is half.",
       "ok": false,
       "y": "Forgot the half."
      },
      {
       "t": "$40$ ft²",
       "fb": "The square has area $36$.",
       "ok": false,
       "y": "Used a wrong square."
      },
      {
       "t": "$12$ ft²",
       "fb": "Add the square too.",
       "ok": false,
       "y": "Used the triangle only."
      },
      {
       "t": "$48$ ft²",
       "fb": "$36 + 12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Add the square and the triangle."
      },
      {
       "f": "[[geo auto 170 200 | poly 0,0 6,0 6,6 0,6 | part 0,6 6,6 3,10 | dash 3,6 3,10 | rt 3,6 6,6 3,10 | name 3,3 6 × 6 | name 4,7.1 4 ft | side 6,0 0,0 6 ft]]",
       "c": "Split the shape into a square and a triangle."
      },
      {
       "w": "$6 \\times 6 + \\dfrac12 \\times 6 \\times 4 = 48$",
       "r": "Two parts.",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$36 + 12$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The roof is a third of the square's size."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p5-m3",
     "type": "mcq",
     "kind": "A hole",
     "stem": "A rectangle $12$ cm by $8$ cm has a square of side $5$ cm removed. What area is left?\n\n[[geo auto | poly 0,0 12,0 12,8 0,8 | plain 3.5,1.5 8.5,1.5 8.5,6.5 3.5,6.5 | side 0,0 12,0 12 cm | side 12,0 12,8 8 cm | side 3.5,6.5 8.5,6.5 5 cm]]",
     "opts": [
      {
       "t": "$96$ cm²",
       "fb": "The hole is not part of the shape.",
       "ok": false,
       "y": "Forgot the hole."
      },
      {
       "t": "$121$ cm²",
       "fb": "Take away the hole.",
       "ok": false,
       "y": "Added."
      },
      {
       "t": "$71$ cm²",
       "fb": "$96 - 25$.",
       "ok": true
      },
      {
       "t": "$76$ cm²",
       "fb": "A square of side $5$ has area $25$.",
       "ok": false,
       "y": "Took its perimeter."
      }
     ],
     "sol": [
      {
       "p": "Subtract the hole from the rectangle."
      },
      {
       "w": "$96 - 25 = 71$ cm²",
       "r": "Outside less inside.",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$12 \\times 8 - 5 \\times 5$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "Adding the hole back returns $96$."
      }
     ],
     "marks": 1
    },
    {
     "id": "d4-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Rectangle and triangle",
     "stem": "The shape is made from a rectangle and a triangle.\n\n[[geo auto | poly 0,0 9,0 9,4 4,10 0,4 | dash 0,4 9,4 | dash 4,4 4,10 | rt 4,4 9,4 4,10 | side 0,0 9,0 9 m | side 0,4 0,0 4 m | name 5.3,6.2 6 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the area of each part.",
       "sol": [
        {
         "p": "Work out each shape on its own."
        },
        {
         "f": "[[geo auto 190 200 | poly 0,0 9,0 9,4 0,4 | part 0,4 9,4 4,10 | dash 4,4 4,10 | rt 4,4 9,4 4,10 | name 4.5,2 9 × 4 | name 4.9,6 6 m | side 9,0 0,0 9 m]]",
         "c": "The triangle has the same base as the rectangle, $9$ m."
        },
        {
         "w": "Rectangle $9 \\times 4 = 36$ m²",
         "r": "Length times width.",
         "m": "A1"
        },
        {
         "w": "Triangle $\\dfrac12 \\times 9 \\times 6 = 27$ m²",
         "r": "Half base times height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 9$, $h = 6$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "The triangle is three quarters of the rectangle here."
        }
       ],
       "ans": "$36$ and $27$ m²"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the total area.",
       "sol": [
        {
         "p": "Add the two parts."
        },
        {
         "w": "$63$ m²",
         "r": "$36 + 27 = 63$.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "two parts"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "The sum is under the box $9$ by $10$."
        }
       ],
       "ans": "$63$ m²"
      }
     ],
     "marks": 3
    },
    {
     "id": "d4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A photo frame",
     "stem": "A frame is $20$ cm by $15$ cm on the outside and $16$ cm by $11$ cm inside.\n\n[[geo auto | poly 0,0 20,0 20,15 0,15 | plain 2,2 18,2 18,13 2,13 | side 0,0 20,0 20 cm | side 20,0 20,15 15 cm | name 10,11.6 16 cm | name 4.9,7.5 11 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What area does the outside rectangle cover, and the opening?",
       "sol": [
        {
         "p": "Find both rectangle areas."
        },
        {
         "w": "Outside $20 \\times 15 = 300$",
         "r": "The full rectangle.",
         "m": "A1"
        },
        {
         "w": "Opening $16 \\times 11 = 176$",
         "r": "The part cut out.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "two rectangles"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "k": "The opening is a little over half of the whole."
        }
       ],
       "ans": "$300$ and $176$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the area of the frame itself?",
       "sol": [
        {
         "p": "Subtract the opening."
        },
        {
         "w": "$300 - 176$",
         "r": "Outside less inside.",
         "m": "M1"
        },
        {
         "w": "$124$ cm²",
         "r": "Work it out.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "$300 - 176$"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "Four strips: $20 \\times 2$ twice and $11 \\times 2$ twice make the same."
        }
       ],
       "ans": "$124$ cm²"
      }
     ],
     "marks": 4
    },
    {
     "id": "d4-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Grass seed",
     "stem": "A lawn is a rectangle with a triangle on one end, as shown.\n\n[[geo auto | poly 0,0 10,0 10,6 5,10 0,6 | dash 0,6 10,6 | dash 5,6 5,10 | rt 5,6 10,6 5,10 | side 0,0 10,0 10 m | side 0,6 0,0 6 m | name 6.5,7.3 4 m]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "What is its area?",
       "sol": [
        {
         "p": "Add the rectangle and the triangle."
        },
        {
         "f": "[[geo auto 190 190 | poly 0,0 10,0 10,6 0,6 | part 0,6 10,6 5,10 | dash 5,6 5,10 | rt 5,6 10,6 5,10 | name 5,3 10 × 6 | name 6,7.3 4 m | side 10,0 0,0 10 m]]",
         "c": "Split the lawn into a rectangle and a triangle."
        },
        {
         "w": "$10 \\times 6 = 60$",
         "r": "Rectangle part.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 \\times 10 \\times 4 = 20$",
         "r": "Triangle part.",
         "m": "M1"
        },
        {
         "w": "$80$ m²",
         "r": "Add them.",
         "m": "A1",
         "rules": [
          [
           "Composite area",
           "area of the whole $=$ sum of the parts, with any cut-out taken away",
           "$60 + 20$"
          ]
         ],
         "y": "Parts that do not overlap cover the shape once each."
        },
        {
         "k": "A $10$ by $10$ box holds $100$, and two corners of $10$ each are missing."
        }
       ],
       "ans": "$80$ m²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "One box of seed covers $25$ m². How many boxes are needed?",
       "sol": [
        {
         "p": "Divide the area by the coverage and round up."
        },
        {
         "w": "$80 \\div 25 = 3.2$",
         "r": "Find the number of boxes' worth.",
         "m": "M1"
        },
        {
         "w": "$4$ boxes",
         "r": "Buy whole boxes.",
         "m": "A1",
         "rules": [
          [
           "Rounding to suit the context",
           "items that must cover an amount round up; items that fit inside it round down",
           "cover all the lawn"
          ]
         ],
         "y": "A part of a bus, a can or a ticket cannot be bought, so the situation decides the direction."
        },
        {
         "k": "Three boxes reach only seventy five."
        }
       ],
       "ans": "$4$"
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
   "id": "d4-a-s-m1",
   "type": "mcq",
   "kind": "Parallelogram",
   "stem": "A parallelogram has base $12$ in and height $8$ in. What is its area?",
   "opts": [
    {
     "t": "$20$ in²",
     "fb": "Multiply.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$48$ in²",
     "fb": "Halving is for triangles.",
     "ok": false,
     "y": "Took half."
    },
    {
     "t": "$40$ in²",
     "fb": "That is a perimeter.",
     "ok": false,
     "y": "Added twice."
    },
    {
     "t": "$96$ in²",
     "fb": "$12 \\times 8$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Multiply base by height."
    },
    {
     "f": "[[geo auto 220 150 | poly 0,0 12,0 15,8 3,8 | dash 3,0 3,8 | rt 3,0 12,0 3,8 | side 12,0 0,0 12 in | side 3,8 3,0 8 in]]",
     "c": ""
    },
    {
     "w": "$12 \\times 8 = 96$",
     "r": "Base times height.",
     "rules": [
      [
       "Area of a parallelogram",
       "$A = bh$, with $h$ at right angles to the base",
       "$12 \\times 8$"
      ]
     ],
     "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
    },
    {
     "k": "Ten eights and two eights are ninety six."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-m2",
   "type": "mcq",
   "kind": "Triangle",
   "stem": "What is the area of this triangle?\n\n[[geo auto | poly 0,0 9,0 3,8 | side 0,0 9,0 9 cm | dash 3,0 3,8 | rt 3,0 9,0 3,8 | name 4.1,3.04 8 cm]]",
   "opts": [
    {
     "t": "$36$ cm²",
     "fb": "$\\dfrac12 \\times 9 \\times 8$.",
     "ok": true
    },
    {
     "t": "$72$ cm²",
     "fb": "Halve the product.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$34$ cm²",
     "fb": "Area is not a perimeter.",
     "ok": false,
     "y": "Doubled the sum."
    },
    {
     "t": "$17$ cm²",
     "fb": "Multiply the lengths.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "Multiply the banner's base by its height, then halve."
    },
    {
     "w": "$\\dfrac12 \\times 9 \\times 8 = 36$",
     "r": "Halve the product.",
     "rules": [
      [
       "Area of a triangle",
       "$A = \\dfrac12 bh$",
       "$9$ and $8$"
      ]
     ],
     "y": "A triangle is half of a rectangle with the same base and height."
    },
    {
     "k": "Nine fours make thirty six."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-m3",
   "type": "mcq",
   "kind": "Trapezoid",
   "stem": "A trapezoid has parallel sides $8$ m and $12$ m and height $5$ m. What is its area?",
   "opts": [
    {
     "t": "$50$ m²",
     "fb": "$\\dfrac12 \\times 5 \\times 20$.",
     "ok": true
    },
    {
     "t": "$100$ m²",
     "fb": "Use half.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$25$ m²",
     "fb": "Both bases count.",
     "ok": false,
     "y": "Used one base."
    },
    {
     "t": "$480$ m²",
     "fb": "Add the bases.",
     "ok": false,
     "y": "Multiplied all."
    }
   ],
   "sol": [
    {
     "p": "Average the bases."
    },
    {
     "f": "[[geo auto 220 150 | poly 0,0 12,0 9.6,5 1.6,5 | side 12,0 0,0 12 m | side 1.6,5 9.6,5 8 m | dash 1.6,0 1.6,5 | rt 1.6,0 12,0 1.6,5 | side 1.6,5 1.6,0 5 m]]",
     "c": ""
    },
    {
     "w": "$\\dfrac12 \\times 5 \\times (8 + 12) = 50$",
     "r": "Sum first.",
     "rules": [
      [
       "Area of a trapezoid",
       "$A = \\dfrac{h(a + b)}{2}$",
       "$8$ and $12$"
      ]
     ],
     "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
    },
    {
     "k": "The average side is $10$ m, times $5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-m4",
   "type": "mcq",
   "kind": "Side",
   "stem": "How long is the segment from $(4, 2)$ to $(11, 2)$?",
   "opts": [
    {
     "t": "$9$",
     "fb": "Use the changing coordinate.",
     "ok": false,
     "y": "Mixed up coordinates."
    },
    {
     "t": "$15$",
     "fb": "Subtract the values.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$0$",
     "fb": "The $x$ values differ.",
     "ok": false,
     "y": "Looked at $y$."
    },
    {
     "t": "$7$",
     "fb": "Only $x$ changes.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Subtract the $x$ values."
    },
    {
     "f": "[[plot 0 12 0 5 | grid | seg 4,2 11,2 cc | pt 4,2 n (4, 2) | pt 11,2 n (11, 2)]]",
     "c": "Both heights are $2$, so the segment is horizontal. Count along the grid."
    },
    {
     "w": "$11 - 4 = 7$",
     "r": "Same $y$, different $x$.",
     "rules": [
      [
       "Side length on a grid",
       "for a flat or upright side, subtract the coordinates that differ",
       "flat side"
      ]
     ],
     "y": "Only one coordinate changes along the side, so their gap is its length."
    },
    {
     "k": "Seven steps go from four to eleven."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-m5",
   "type": "mcq",
   "kind": "Composite",
   "stem": "A square of side $7$ m has a triangle with base $7$ m and height $4$ m on top. What is the total area?\n\n[[geo auto | poly 0,0 7,0 7,7 3.5,11 0,7 | dash 0,7 7,7 | dash 3.5,7 3.5,11 | rt 3.5,7 7,7 3.5,11 | side 0,0 7,0 7 m | side 0,7 0,0 7 m | name 5,8.2 4 m]]",
   "opts": [
    {
     "t": "$49$ m²",
     "fb": "Add the triangle.",
     "ok": false,
     "y": "Used the square only."
    },
    {
     "t": "$63$ m²",
     "fb": "$49 + 14$.",
     "ok": true
    },
    {
     "t": "$56$ m²",
     "fb": "Each part has its own area.",
     "ok": false,
     "y": "Mixed up the parts."
    },
    {
     "t": "$77$ m²",
     "fb": "The triangle is half.",
     "ok": false,
     "y": "Forgot the half."
    }
   ],
   "sol": [
    {
     "p": "Add both areas."
    },
    {
     "f": "[[geo auto 170 200 | poly 0,0 7,0 7,7 0,7 | part 0,7 7,7 3.5,11 | dash 3.5,7 3.5,11 | rt 3.5,7 7,7 3.5,11 | name 3.5,3.5 7 × 7 | name 4.5,8.2 4 m | side 7,0 0,0 7 m]]",
     "c": "Split the shape into a square and a triangle."
    },
    {
     "w": "$49 + 14 = 63$",
     "r": "Square plus triangle.",
     "rules": [
      [
       "Composite area",
       "area of the whole $=$ sum of the parts, with any cut-out taken away",
       "two parts"
      ]
     ],
     "y": "Parts that do not overlap cover the shape once each."
    },
    {
     "k": "The roof adds fourteen to the square."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Solar panels",
   "stem": "A solar panel is a parallelogram with base $1.6$ m and height $2.5$ m.\n\n[[geo auto | poly 0,0 4,0 6,6 2,6 | dash 2,0 2,6 | rt 2,0 4,0 2,6 | name 3.2,-0.72 1.6 m | name 3.1,3 2.5 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is the area of one panel?",
     "sol": [
      {
       "p": "Base times height."
      },
      {
       "w": "$1.6 \\times 2.5$",
       "r": "Put in the lengths.",
       "m": "M1"
      },
      {
       "w": "$4$ m²",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$1.6 \\times 2.5$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "Sixteen twenty fives are four hundred, with two decimal places."
      }
     ],
     "ans": "$4$ m²"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What area do $8$ panels cover?",
     "sol": [
      {
       "p": "Multiply by eight."
      },
      {
       "w": "$32$ m²",
       "r": "$8 \\times 4 = 32$.",
       "m": "A1",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "eight equal panels"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "Eight fours are thirty two."
      }
     ],
     "ans": "$32$ m²"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Banners",
   "stem": "A triangular banner has base $80$ cm and height $45$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its area?",
     "sol": [
      {
       "p": "Half base times height."
      },
      {
       "f": "[[geo auto 200 150 | poly 0,0 80,0 28,45 | side 80,0 0,0 80 cm | dash 28,0 28,45 | rt 28,0 80,0 28,45 | side 28,45 28,0 45 cm]]",
       "c": ""
      },
      {
       "w": "$\\dfrac12 \\times 80 \\times 45$",
       "r": "Put in the values.",
       "m": "M1"
      },
      {
       "w": "$1800$ cm²",
       "r": "Halve $80$ first.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$80$ and $45$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Forty times forty five is eighteen hundred."
      }
     ],
     "ans": "$1800$ cm²"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How much cloth is needed for $6$ banners?",
     "sol": [
      {
       "p": "Multiply by six."
      },
      {
       "w": "$10\\,800$ cm²",
       "r": "$6 \\times 1800 = 10\\,800$.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "six copies"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Six times eighteen hundred is ten thousand eight hundred."
      }
     ],
     "ans": "$10\\,800$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A ramp",
   "stem": "The side of a ramp is a trapezoid with parallel edges $1.2$ m and $3.6$ m, $2$ m apart.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its area?",
     "sol": [
      {
       "p": "Sum of parallel edges, halved, times the gap."
      },
      {
       "f": "[[geo auto 220 150 | poly 0,0 3.6,0 2.16,2 0.96,2 | side 3.6,0 0,0 3.6 m | side 0.96,2 2.16,2 1.2 m | dash 0.96,0 0.96,2 | rt 0.96,0 3.6,0 0.96,2 | side 0.96,2 0.96,0 2 m]]",
       "c": "The parallel edges are the bases."
      },
      {
       "w": "$\\dfrac12 \\times 2 \\times 4.8$",
       "r": "Add the parallel edges.",
       "m": "M1"
      },
      {
       "w": "$4.8$ m²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "$h = 2$"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "k": "The average edge is $2.4$ m and there are two meters of it."
      }
     ],
     "ans": "$4.8$ m²"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What area of paint is needed for both sides?",
     "sol": [
      {
       "p": "Double the area."
      },
      {
       "w": "$9.6$ m²",
       "r": "$2 \\times 4.8 = 9.6$.",
       "m": "A1",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "two equal faces"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "k": "Two faces of $4.8$ make $9.6$."
      }
     ],
     "ans": "$9.6$ m²"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A rectangle on a grid",
   "stem": "A rectangle has corners $(2,2)$, $(10,2)$, $(10,5)$ and $(2,5)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its perimeter.",
     "sol": [
      {
       "p": "Find the two sides from the coordinates."
      },
      {
       "f": "[[plot -1 12 -1 7 | grid | poly 2,2 10,2 10,5 2,5 | name 6,1.4 8 | name 10.4,3.3 3]]",
       "c": "Plot the corners, join them, and write the lengths on the sides."
      },
      {
       "w": "$10 - 2 = 8$ and $5 - 2 = 3$",
       "r": "Subtract coordinates.",
       "m": "M1"
      },
      {
       "w": "$22$",
       "r": "$2 \\times 8 + 2 \\times 3 = 22$.",
       "m": "A1",
       "rules": [
        [
         "Side length on a grid",
         "for a flat or upright side, subtract the coordinates that differ",
         "$8$ and $3$"
        ]
       ],
       "y": "Only one coordinate changes along the side, so their gap is its length."
      },
      {
       "k": "Going round adds eight, three, eight and three."
      }
     ],
     "ans": "$22$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find its area.",
     "sol": [
      {
       "p": "Multiply the sides."
      },
      {
       "w": "$24$",
       "r": "$8 \\times 3 = 24$.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$8 \\times 3$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "Three rows of eight make twenty four squares."
      }
     ],
     "ans": "$24$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A window cut",
   "stem": "A wall panel is a $14$ m by $9$ m rectangle with a triangular window of base $6$ m and height $4$ m.\n\n[[geo auto | poly 0,0 14,0 14,9 0,9 | plain 3,2 9,2 6,6 | dash 6,2 6,6 | rt 6,2 9,2 6,6 | side 0,0 14,0 14 m | side 14,0 14,9 9 m | name 4.6,2.6 6 m | name 7,3.4 4 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What area of wall is left?",
     "sol": [
      {
       "p": "Take the window from the rectangle."
      },
      {
       "w": "$126 - 12$",
       "r": "Rectangle less triangle.",
       "m": "M1"
      },
      {
       "w": "$114$ m²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$14 \\times 9 - \\dfrac12 \\times 6 \\times 4$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The window area plus the wall rebuilds $126$."
      }
     ],
     "ans": "$114$ m²"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Paint costs $2$ dollars per m². What does the wall cost?",
     "sol": [
      {
       "p": "Multiply the area by the price."
      },
      {
       "w": "$228$ dollars",
       "r": "$114 \\times 2 = 228$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "$114 \\times 2$"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "Two hundred plus twenty eight dollars."
      }
     ],
     "ans": "$228$ dollars"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d4-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Matching areas",
   "stem": "A parallelogram has area $72$ cm² and base $12$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its height?",
     "sol": [
      {
       "p": "With area and base known, one division gives the height."
      },
      {
       "f": "[[geo auto 220 150 | poly 0,0 12,0 15,6 3,6 | dash 3,0 3,6 | rt 3,0 12,0 3,6 | side 12,0 0,0 12 cm | side 3,6 3,0 h | name 9,3 72 cm²]]",
       "c": "The height of the parallelogram is $h$."
      },
      {
       "w": "$72 \\div 12$",
       "r": "Undo the product.",
       "m": "M1"
      },
      {
       "w": "$6$ cm",
       "r": "Carry out the division.",
       "m": "A1",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$72 = 12h$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "Twelve sixes make seventy two."
      }
     ],
     "ans": "$6$ cm"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A triangle has the same base and area. Find its height and compare.",
     "sol": [
      {
       "p": "Double the area before dividing."
      },
      {
       "w": "$2 \\times 72 = 144$",
       "r": "Undo the half.",
       "m": "M1"
      },
      {
       "w": "$144 \\div 12 = 12$ cm",
       "r": "Divide by the base.",
       "m": "M1"
      },
      {
       "w": "Twice the height of the parallelogram",
       "r": "Compare.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$72 = \\dfrac12 \\times 12h$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Half of $12 \\times 12$ is seventy two."
      }
     ],
     "ans": "$12$ cm, twice as tall"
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
   "id": "d4-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A field on a grid",
   "stem": "A field has corners $(1,1)$, $(9,1)$, $(9,4)$, $(5,8)$ and $(1,4)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its area in square units.",
     "sol": [
      {
       "p": "Split it into a rectangle and a triangle."
      },
      {
       "f": "[[plot -1 11 -1 10 | grid | poly 1,1 9,1 9,4 5,8 1,4 | seg 1,4 9,4 | guide 5,8 5,4 | name 5.4,5.4 4 | name 7,3.3 8 | name 8.6,2.3 3]]",
       "c": "Cut along $y = 4$. The base of the triangle is the top of the rectangle, and its height goes from $4$ up to $8$."
      },
      {
       "w": "Rectangle $8 \\times 3 = 24$",
       "r": "Below the line $y = 4$.",
       "m": "M1"
      },
      {
       "w": "Triangle $\\dfrac12 \\times 8 \\times 4 = 16$",
       "r": "Above the line.",
       "m": "M1"
      },
      {
       "w": "$40$",
       "r": "Add the two parts.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$24 + 16$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "A box $8$ by $7$ holds $56$ and two top corners of $8$ are missing."
      }
     ],
     "ans": "$40$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Each square unit stands for $5$ m². What is the real area?",
     "sol": [
      {
       "p": "Multiply by five."
      },
      {
       "w": "$40 \\times 5$",
       "r": "Scale the area.",
       "m": "M1"
      },
      {
       "w": "$200$ m²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "$40 \\times 5$"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "Forty lots of five make two hundred."
      }
     ],
     "ans": "$200$ m²"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "d4-b-s-m1",
   "type": "mcq",
   "kind": "Base",
   "stem": "A parallelogram has area $84$ m² and height $7$ m. What is its base?",
   "opts": [
    {
     "t": "$588$ m",
     "fb": "Divide, do not multiply.",
     "ok": false,
     "y": "Multiplied."
    },
    {
     "t": "$12$ m",
     "fb": "$84 \\div 7$.",
     "ok": true
    },
    {
     "t": "$77$ m",
     "fb": "Subtracting is not the inverse of multiplying.",
     "ok": false,
     "y": "Subtracted."
    },
    {
     "t": "$24$ m",
     "fb": "That doubles for a triangle.",
     "ok": false,
     "y": "Doubled first."
    }
   ],
   "sol": [
    {
     "p": "Divide the area by the height."
    },
    {
     "f": "[[geo auto 220 150 | poly 0,0 12,0 15,7 3,7 | dash 3,0 3,7 | rt 3,0 12,0 3,7 | side 12,0 0,0 b | side 3,7 3,0 7 m | name 9,3.5 84 m²]]",
     "c": "Label the height and the area. The base $b$ is not known."
    },
    {
     "w": "$84 \\div 7 = 12$",
     "r": "Undo the product.",
     "rules": [
      [
       "Area of a parallelogram",
       "$A = bh$, with $h$ at right angles to the base",
       "$84 = 7b$"
      ]
     ],
     "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
    },
    {
     "k": "Seven twelves make eighty four."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-m2",
   "type": "mcq",
   "kind": "Which triangle",
   "stem": "Which triangle has an area of $24$ square units?",
   "opts": [
    {
     "t": "Base $24$, height $4$",
     "fb": "That area is $48$.",
     "ok": false,
     "y": "Halved the wrong way."
    },
    {
     "t": "Base $6$, height $4$",
     "fb": "That area is $12$.",
     "ok": false,
     "y": "Forgot to double."
    },
    {
     "t": "Base $12$, height $2$",
     "fb": "That area is $12$.",
     "ok": false,
     "y": "Used a product."
    },
    {
     "t": "Base $8$, height $6$",
     "fb": "Half of $48$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Work out each area."
    },
    {
     "f": "[[geo auto 200 150 | poly 0,0 8,0 2.8,6 | side 8,0 0,0 8 | dash 2.8,0 2.8,6 | rt 2.8,0 8,0 2.8,6 | side 2.8,6 2.8,0 6]]",
     "c": "Half of an $8$ by $6$ rectangle."
    },
    {
     "w": "$\\dfrac12 \\times 8 \\times 6 = 24$",
     "r": "Test the pair.",
     "rules": [
      [
       "Area of a triangle",
       "$A = \\dfrac12 bh$",
       "$b = 8$, $h = 6$"
      ]
     ],
     "y": "A triangle is half of a rectangle with the same base and height."
    },
    {
     "k": "A rectangle $8$ by $6$ holds $48$, double the triangle."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-m3",
   "type": "mcq",
   "kind": "Trapezoid height",
   "stem": "A trapezoid has area $60$ cm² and parallel sides $5$ cm and $15$ cm. What is its height?",
   "opts": [
    {
     "t": "$3$ cm",
     "fb": "Double the area first.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$6$ cm",
     "fb": "$120 \\div 20$.",
     "ok": true
    },
    {
     "t": "$12$ cm",
     "fb": "Add both sides.",
     "ok": false,
     "y": "Used one side."
    },
    {
     "t": "$40$ cm",
     "fb": "Divide by the sum.",
     "ok": false,
     "y": "Subtracted."
    }
   ],
   "sol": [
    {
     "p": "Double, then divide by the sum."
    },
    {
     "f": "[[geo auto 220 150 | poly 0,0 15,0 9,6 4,6 | side 15,0 0,0 15 cm | side 4,6 9,6 5 cm | dash 4,0 4,6 | rt 4,0 15,0 4,6 | side 4,6 4,0 h | name 7.7,3 60 cm²]]",
     "c": "Label the bases and the area. The height $h$ is not known."
    },
    {
     "w": "$120 \\div 20 = 6$",
     "r": "Undo the two steps.",
     "rules": [
      [
       "Area of a trapezoid",
       "$A = \\dfrac{h(a + b)}{2}$",
       "$60 = \\dfrac12 h \\times 20$"
      ]
     ],
     "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
    },
    {
     "k": "Average side $10$ times $6$ is sixty."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-m4",
   "type": "mcq",
   "kind": "Upright side",
   "stem": "How far is it from $(6, 1)$ to $(6, 9)$?",
   "opts": [
    {
     "t": "$8$",
     "fb": "Only $y$ changes.",
     "ok": true
    },
    {
     "t": "$10$",
     "fb": "Subtract.",
     "ok": false,
     "y": "Added."
    },
    {
     "t": "$5$",
     "fb": "Use the changing numbers.",
     "ok": false,
     "y": "Subtracted across coordinates."
    },
    {
     "t": "$0$",
     "fb": "The $y$ values differ.",
     "ok": false,
     "y": "Looked at $x$."
    }
   ],
   "sol": [
    {
     "p": "Subtract the $y$ values."
    },
    {
     "f": "[[plot 0 8 0 10 | grid | seg 6,1 6,9 cc | pt 6,1 w (6, 1) | pt 6,9 w (6, 9)]]",
     "c": "Both points are above $6$ on the $x$-axis, so count up the grid."
    },
    {
     "w": "$9 - 1 = 8$",
     "r": "Same $x$, different $y$.",
     "rules": [
      [
       "Side length on a grid",
       "for a flat or upright side, subtract the coordinates that differ",
       "upright side"
      ]
     ],
     "y": "Only one coordinate changes along the side, so their gap is its length."
    },
    {
     "k": "Eight steps take you from one to nine."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-m5",
   "type": "mcq",
   "kind": "Cut corner",
   "stem": "An $11$ by $7$ rectangle has a $3$ by $3$ square cut from one corner. What area is left?\n\n[[geo auto | poly 0,0 11,0 11,4 8,4 8,7 0,7 | side 0,0 11,0 11 in | side 0,7 0,0 7 in | side 11,4 8,4 3 in | side 8,4 8,7 3 in]]",
   "opts": [
    {
     "t": "$77$ in²",
     "fb": "Subtract the cut.",
     "ok": false,
     "y": "Forgot the cut."
    },
    {
     "t": "$65$ in²",
     "fb": "The square has area $9$.",
     "ok": false,
     "y": "Took the perimeter."
    },
    {
     "t": "$68$ in²",
     "fb": "$77 - 9$.",
     "ok": true
    },
    {
     "t": "$86$ in²",
     "fb": "Take the square away.",
     "ok": false,
     "y": "Added."
    }
   ],
   "sol": [
    {
     "p": "Subtract the square from the rectangle."
    },
    {
     "f": "[[geo auto 210 150 | poly 0,0 11,0 11,4 8,4 8,7 0,7 | dash 8,7 11,7 11,4 | side 11,0 0,0 11 in | side 0,0 0,7 7 in | name 9.5,5.5 3 × 3]]",
     "c": "Complete the rectangle with dashed lines. Then take away the missing corner."
    },
    {
     "w": "$77 - 9 = 68$",
     "r": "Whole less cut.",
     "rules": [
      [
       "Composite area",
       "area of the whole $=$ sum of the parts, with any cut-out taken away",
       "$11 \\times 7 - 3 \\times 3$"
      ]
     ],
     "y": "Parts that do not overlap cover the shape once each."
    },
    {
     "k": "Adding back $9$ returns $77$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A glass pane",
   "stem": "A glass pane is a parallelogram with area $1.8$ m² and base $1.5$ m.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its height?",
     "sol": [
      {
       "p": "The area is base times height, so work backwards."
      },
      {
       "f": "[[geo auto | poly 0,0 1.5,0 2,1.2 0.5,1.2 | dash 0.5,1.2 0.5,0 | rt 0.5,0 1.5,0 0.5,1.2 | side 1.5,0 0,0 1.5 m | name 0.6,0.55 h]]",
       "c": "The height $h$ meets the base at a right angle. It is not the slanted side."
      },
      {
       "w": "$1.8 \\div 1.5$",
       "r": "Undo the product.",
       "m": "M1"
      },
      {
       "w": "$1.2$ m",
       "r": "Carry out the division.",
       "m": "A1",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$1.8 = 1.5h$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "One and a half times $1.2$ is $1.8$."
      }
     ],
     "ans": "$1.2$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The slanted sides are $1.3$ m. How much frame goes round the pane?",
     "sol": [
      {
       "p": "Add the four sides."
      },
      {
       "f": "[[geo auto | poly 0,0 1.5,0 2,1.2 0.5,1.2 | side 1.5,0 0,0 1.5 m | side 2,1.2 1.5,0 1.3 m | side 0.5,1.2 2,1.2 1.5 m | side 0,0 0.5,1.2 1.3 m]]",
       "c": "The frame follows the four sides, so the height is not used."
      },
      {
       "w": "$2 \\times 1.5 + 2 \\times 1.3$",
       "r": "Two of each side.",
       "m": "M1"
      },
      {
       "w": "$5.6$ m",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$2(1.5 + 1.3)$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "k": "Half the frame is $2.8$ m."
      }
     ],
     "ans": "$5.6$ m"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A plot",
   "stem": "A triangular plot has base $25$ m and height $18$ m.\n\n[[geo auto | poly 0,0 25,0 8,18 | side 0,0 25,0 25 m | dash 8,0 8,18 | rt 8,0 25,0 8,18 | name 9.1,6.84 18 m]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its area?",
     "sol": [
      {
       "p": "The plot is a triangle, so its area is half the base-height product."
      },
      {
       "w": "$\\dfrac12 \\times 25 \\times 18$",
       "r": "Put in the values.",
       "m": "M1"
      },
      {
       "w": "$225$ m²",
       "r": "Halve $18$ first.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$25$ and $18$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "Twenty five nines make two hundred and twenty five."
      }
     ],
     "ans": "$225$ m²"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Grass costs $3$ dollars per m². What is the total?",
     "sol": [
      {
       "p": "Multiply by the price."
      },
      {
       "w": "$675$ dollars",
       "r": "$225 \\times 3 = 675$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "$225 \\times 3$"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "Three lots of two hundred and twenty five."
      }
     ],
     "ans": "$675$ dollars"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A window",
   "stem": "A window is a trapezoid with parallel sides $40$ cm and $70$ cm, $50$ cm apart.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "What is its area?",
     "sol": [
      {
       "p": "Sum the sides, halve, multiply."
      },
      {
       "f": "[[geo auto 190 160 | poly 0,0 70,0 52,50 12,50 | side 70,0 0,0 70 cm | side 12,50 52,50 40 cm | dash 12,0 12,50 | rt 12,0 70,0 12,50 | side 12,50 12,0 50 cm]]",
       "c": "The parallel sides are the bases."
      },
      {
       "w": "$\\dfrac12 \\times 50 \\times 110$",
       "r": "Add the parallel sides.",
       "m": "M1"
      },
      {
       "w": "$2750$ cm²",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Area of a trapezoid",
         "$A = \\dfrac{h(a + b)}{2}$",
         "$h = 50$"
        ]
       ],
       "y": "Two copies, one turned upside down, make a parallelogram with base $a + b$ and height $h$."
      },
      {
       "k": "The average width of $55$ cm times $50$ gives the same."
      }
     ],
     "ans": "$2750$ cm²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much less is that than a $70$ cm by $50$ cm rectangle?",
     "sol": [
      {
       "p": "Subtract the two areas."
      },
      {
       "f": "[[geo auto 190 160 | part 0,0 70,0 70,50 0,50 | poly 0,0 70,0 52,50 12,50 | side 70,0 0,0 70 cm | side 70,50 70,0 50 cm]]",
       "c": "The rectangle fits around the window. The difference is the two corner triangles."
      },
      {
       "w": "$3500 - 2750$",
       "r": "Rectangle less trapezoid.",
       "m": "M1"
      },
      {
       "w": "$750$ cm²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$70 \\times 50 - 2750$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The missing part is half of $30$ by $50$."
      }
     ],
     "ans": "$750$ cm²"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A square",
   "stem": "A square has two opposite corners at $(2,3)$ and $(7,8)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Give the other two corners.",
     "sol": [
      {
       "p": "Take one coordinate from each known corner."
      },
      {
       "f": "[[plot -1 9 -1 10 | grid | seg 2,3 7,8 cc | guide 2,3 7,3 | guide 7,3 7,8 | guide 7,8 2,8 | guide 2,8 2,3 | open 7,3 2,8 | tag 2,3 sw (2, 3) | tag 7,8 ne (7, 8)]]",
       "c": "Join the two known corners. That is a diagonal, so the other corners are across and above."
      },
      {
       "w": "$(7, 3)$",
       "r": "Across from the first corner.",
       "m": "A1"
      },
      {
       "w": "$(2, 8)$",
       "r": "Above the first corner.",
       "m": "A1",
       "rules": [
        [
         "Side length on a grid",
         "for a flat or upright side, subtract the coordinates that differ",
         "both sides are $5$"
        ]
       ],
       "y": "Only one coordinate changes along the side, so their gap is its length."
      },
      {
       "k": "All four sides measure five units."
      }
     ],
     "ans": "$(7,3)$ and $(2,8)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find its area.",
     "sol": [
      {
       "p": "Square the side."
      },
      {
       "f": "[[plot -1 9 -1 10 | grid | poly 2,3 7,3 7,8 2,8 | name 4.5,2.3 5 | name 7.4,5.3 5]]",
       "c": "The finished square, with its side lengths."
      },
      {
       "w": "$25$",
       "r": "$5 \\times 5 = 25$.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$5 \\times 5$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "Five rows of five squares fill it."
      }
     ],
     "ans": "$25$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A T shape",
   "stem": "The letter T is made of two rectangles.\n\n[[geo auto | poly 4,0 8,0 8,7 12,7 12,10 0,10 0,7 4,7 | side 4,0 8,0 4 cm | side 8,0 8,7 7 cm | side 12,10 0,10 12 cm | side 12,7 12,10 3 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its area.",
     "sol": [
      {
       "p": "Add the top bar and the stem."
      },
      {
       "f": "[[geo auto 190 160 | poly 4,0 8,0 8,7 4,7 | part 0,7 12,7 12,10 0,10 | name 6,3.5 4 × 7 | name 6,8.5 12 × 3]]",
       "c": "Split the T into the bar and the stem."
      },
      {
       "w": "$12 \\times 3 + 4 \\times 7$",
       "r": "Two rectangles.",
       "m": "M1"
      },
      {
       "w": "$64$ cm²",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$36 + 28$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "The box $12$ by $10$ holds $120$, and two corners of $28$ are missing."
      }
     ],
     "ans": "$64$ cm²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its perimeter.",
     "sol": [
      {
       "p": "Add every outside edge."
      },
      {
       "f": "[[geo auto 190 160 | poly 4,0 8,0 8,7 12,7 12,10 0,10 0,7 4,7 | side 8,0 4,0 4 | side 8,7 8,0 7 | side 12,7 8,7 4 | side 12,10 12,7 3 | side 0,10 12,10 12 | side 0,7 0,10 3 | side 4,7 0,7 4 | side 4,0 4,7 7]]",
       "c": "Label every edge. The bar sticks out $(12 - 4) \\div 2 = 4$ cm on each side."
      },
      {
       "w": "$4 + 7 + 4 + 3 + 12 + 3 + 4 + 7$",
       "r": "Walk round the edge.",
       "m": "M1"
      },
      {
       "w": "$44$ cm",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a composite shape",
         "add only the edges on the outside",
         "outside edges only"
        ]
       ],
       "y": "A line inside the shape is not part of its boundary."
      },
      {
       "k": "It equals the perimeter of the $12$ by $10$ box."
      }
     ],
     "ans": "$44$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "d4-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A kite",
   "stem": "A kite is two triangles that share a $10$ cm base, with heights $9$ cm and $4$ cm.\n\n[[geo auto | poly 0,0 4,-4 10,0 4,9 | dash 0,0 10,0 | dash 4,-4 4,9 | rt 4,0 10,0 4,9 | name 7,-0.8 10 cm | name 5.2,4 9 cm | name 2.9,-1.6 4 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "What is its area?",
     "sol": [
      {
       "p": "Find each triangle and add."
      },
      {
       "w": "$\\dfrac12 \\times 10 \\times 9 = 45$",
       "r": "The taller half.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac12 \\times 10 \\times 4 = 20$",
       "r": "The shorter half.",
       "m": "M1"
      },
      {
       "w": "$65$ cm²",
       "r": "Add them.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "two triangles"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "One triangle with height $13$ would have the same area."
      }
     ],
     "ans": "$65$ cm²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A parallelogram with base $10$ cm has the same area. What is its height?",
     "sol": [
      {
       "p": "The second shape's height comes from the shared area and base."
      },
      {
       "w": "$65 \\div 10$",
       "r": "Undo the product.",
       "m": "M1"
      },
      {
       "w": "$6.5$ cm",
       "r": "Carry out the division.",
       "m": "A1",
       "rules": [
        [
         "Area of a parallelogram",
         "$A = bh$, with $h$ at right angles to the base",
         "$65 = 10h$"
        ]
       ],
       "y": "Cutting a triangle from one end and sliding it to the other makes a $b$ by $h$ rectangle."
      },
      {
       "k": "Ten lots of $6.5$ make sixty five."
      }
     ],
     "ans": "$6.5$ cm"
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
   "id": "d4-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A room",
   "stem": "A room has corners $(0,0)$, $(6,0)$, $(6,4)$, $(3,4)$, $(3,6)$ and $(0,6)$. One unit is one meter.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "What is the floor area?",
     "sol": [
      {
       "p": "Split the room into two rectangles."
      },
      {
       "f": "[[plot -1 8 -1 8 | grid | poly 0,0 6,0 6,4 3,4 3,6 0,6 | seg 0,4 3,4 | name 3,1.8 6 × 4 | name 1.5,4.8 3 × 2]]",
       "c": "Cut along $y = 4$. The upper part goes from $4$ up to $6$, so it is $2$ m high."
      },
      {
       "w": "$6 \\times 4 = 24$",
       "r": "The lower part.",
       "m": "M1"
      },
      {
       "w": "$3 \\times 2 = 6$",
       "r": "The upper part.",
       "m": "M1"
      },
      {
       "w": "$30$ m²",
       "r": "Add the parts.",
       "m": "A1",
       "rules": [
        [
         "Composite area",
         "area of the whole $=$ sum of the parts, with any cut-out taken away",
         "$24 + 6$"
        ]
       ],
       "y": "Parts that do not overlap cover the shape once each."
      },
      {
       "k": "A $6$ by $6$ square less a $3$ by $2$ corner is $30$."
      }
     ],
     "ans": "$30$ m²"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Carpet costs $12$ dollars per m². What does carpeting the floor cost?",
     "sol": [
      {
       "p": "Multiply area by price."
      },
      {
       "w": "$30 \\times 12$",
       "r": "Area times price.",
       "m": "M1"
      },
      {
       "w": "$360$ dollars",
       "r": "Work it out.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by place value",
         "split one factor into tens and ones, multiply each part and add",
         "$30 \\times 12$"
        ]
       ],
       "y": "Twenty-four groups is twenty groups and four more groups."
      },
      {
       "k": "Three hundred and sixty is ten times thirty six."
      }
     ],
     "ans": "$360$ dollars"
    }
   ],
   "marks": 5,
   "pages": [
    4,
    5
   ],
   "calc": true
  }
 ]
};
