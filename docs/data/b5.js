window.UNITS=window.UNITS||{};
window.UNITS.b5={
 "id": "b5",
 "no": 5,
 "title": "Geometry and Parallel Lines",
 "pages": [
  {
   "n": 1,
   "title": "Points, lines, planes and rays",
   "skills": "5.01, 5.08, 5.09",
   "topic": "Points and segments",
   "uses": [],
   "goal": "Name the parts of a figure, and say which points share a line or a plane.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which three points are collinear?\n\n[[geo auto 320 210 | poly 0,0 7,0 9,3.6 2,3.6 | arr 4.5,1.8 1.7,0.8 | arr 4.5,1.8 7.3,2.8 | dot 2.7,1.157 | dot 4.5,1.8 | dot 6.3,2.443 | dot 5.6,0.7 | tag 2.7,1.157 n A | tag 4.5,1.8 n B | tag 6.3,2.443 n C | tag 5.6,0.7 e D]]",
     "opts": [
      {
       "t": "$A$, $B$ and $D$",
       "fb": "$D$ is not on the line through $A$ and $B$.",
       "ok": false,
       "y": "Took points in the same plane for points on the same line."
      },
      {
       "t": "All four points",
       "fb": "All four are in the same plane, but not on one line.",
       "ok": false,
       "y": "Mixed up collinear and coplanar."
      },
      {
       "t": "$B$, $C$ and $D$",
       "fb": "$D$ is not on the line through $B$ and $C$.",
       "ok": false,
       "y": "Took points in the same plane for points on the same line."
      },
      {
       "t": "$A$, $B$ and $C$",
       "fb": "One line passes through all three.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Collinear\" means on one line. Look for a line in the figure and see which points it passes through."
      },
      {
       "w": "The line passes through $A$, $B$ and $C$",
       "r": "Follow the line from end to end.",
       "rules": [
        [
         "Collinear and coplanar",
         "collinear points are on one line; coplanar points are in one plane",
         "$A$, $B$ and $C$ are on one line"
        ]
       ],
       "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
      },
      {
       "k": "$D$ is below the line, so any three points that include $D$ need a bend."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line contains the points $P$, $Q$ and $R$, in that order. The point $S$ is not on the line. Which name for the plane is **not** correct?",
     "opts": [
      {
       "t": "Plane $PQR$",
       "fb": "These points are on one line, and many planes contain that line.",
       "ok": true
      },
      {
       "t": "Plane $QRS$",
       "fb": "These points are not on one line.",
       "ok": false,
       "y": "Thought that the letters must start with $P$."
      },
      {
       "t": "Plane $SRP$",
       "fb": "The order of the letters does not matter.",
       "ok": false,
       "y": "Thought that the order matters."
      },
      {
       "t": "Plane $PQS$",
       "fb": "$S$ is not on line $PQ$, so these points fix one plane.",
       "ok": false,
       "y": "Thought that a plane needs three points in a row."
      }
     ],
     "sol": [
      {
       "p": "Three points name a plane only when they are not on one line. Check each set of letters."
      },
      {
       "w": "$P$, $Q$ and $R$ are on one line",
       "r": "Look for the set that does not include $S$.",
       "rules": [
        [
         "Naming a plane",
         "three points of the plane that are not on one line",
         "$P$, $Q$ and $R$ are collinear"
        ]
       ],
       "y": "Many planes pass through one line, so points on a line do not fix a single plane."
      },
      {
       "k": "Think of the pages of an open book. The spine is one line, and every page is a different plane through it."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p1-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$E$ is between $D$ and $F$ on a line. Which two rays are opposite rays?\n\n[[geo auto 300 90 | arr 4,0 0,0 | arr 4,0 9,0 | dot 1.5,0 | dot 4,0 | dot 7,0 | tag 1.5,0 n D | tag 4,0 n E | tag 7,0 n F]]",
     "opts": [
      {
       "t": "$\\overrightarrow{ED}$ and $\\overrightarrow{FD}$",
       "fb": "They start at different points.",
       "ok": false,
       "y": "Did not read the first letter as the start."
      },
      {
       "t": "$\\overrightarrow{ED}$ and $\\overrightarrow{EF}$",
       "fb": "Both start at $E$ and they go in opposite directions.",
       "ok": true
      },
      {
       "t": "$\\overrightarrow{DE}$ and $\\overrightarrow{DF}$",
       "fb": "They start at $D$ and go the same way, so they are the same ray.",
       "ok": false,
       "y": "Looked at the starting point only."
      },
      {
       "t": "$\\overrightarrow{DE}$ and $\\overrightarrow{FE}$",
       "fb": "They point toward each other, and they start at different points.",
       "ok": false,
       "y": "Looked at the directions only."
      }
     ],
     "sol": [
      {
       "p": "The first letter of a ray is its starting point. Opposite rays need the same first letter."
      },
      {
       "w": "$\\overrightarrow{ED}$ starts at $E$ and goes left. $\\overrightarrow{EF}$ starts at $E$ and goes right",
       "r": "Read each name as \"start, then direction\".",
       "rules": [
        [
         "Opposite rays",
         "two rays with the same starting point that together make a line",
         "both start at $E$"
        ]
       ],
       "y": "They leave the point in exactly opposite directions."
      },
      {
       "k": "Together the two rays cover the whole line, with no part left out."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Name what you see",
     "stem": "The figure shows a plane $\\mathcal{M}$, a line in the plane, and a line that passes through the plane at $J$.\n\n[[geo auto 320 260 | poly 0,0 8,0 10,4 2,4 | arr 5,2 2.2,1.2 | arr 5,2 8.2,2.914 | arr 5,2 5,6.2 | dash 5,2 5,0 | arr 5,0 5,-1.6 | dot 3.2,1.486 | dot 5,2 | dot 7,2.571 | dot 5,4.8 | tag 3.2,1.486 n G | tag 5,2 se J | tag 7,2.571 n H | tag 5,4.8 e K | name 1.2,0.5 M]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name three collinear points and one point that is not in plane $\\mathcal{M}$.",
       "sol": [
        {
         "p": "Follow each line for the first answer. For the second, look for a point above or below the flat surface."
        },
        {
         "w": "$G$, $J$ and $H$",
         "r": "They are on the line in the plane.",
         "m": "A1",
         "rules": [
          [
           "Collinear and coplanar",
           "collinear points are on one line; coplanar points are in one plane",
           "$G$, $J$ and $H$ are on one line"
          ]
         ],
         "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
        },
        {
         "w": "$K$",
         "r": "It is above the plane.",
         "m": "A1"
        },
        {
         "k": "$J$ is on both lines and is in the plane, so it cannot be the second answer."
        }
       ],
       "ans": "$G$, $J$, $H$; $\\; K$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Name a pair of opposite rays, and write another name for line $GJ$.",
       "sol": [
        {
         "p": "Opposite rays start at a point in the middle of a line. A line can be named by any two of its points."
        },
        {
         "w": "$\\overrightarrow{JG}$ and $\\overrightarrow{JH}$",
         "r": "Both start at $J$.",
         "m": "A1",
         "rules": [
          [
           "Opposite rays",
           "two rays with the same starting point that together make a line",
           "both start at $J$"
          ]
         ],
         "y": "They leave the point in exactly opposite directions."
        },
        {
         "w": "$\\overleftrightarrow{GH}$",
         "r": "Choose another two points on the same line.",
         "m": "A1"
        },
        {
         "k": "$\\overleftrightarrow{JH}$ is also right, since $J$ and $H$ are on the same line."
        }
       ],
       "ans": "$\\overrightarrow{JG}$ and $\\overrightarrow{JH}$; $\\; \\overleftrightarrow{GH}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Where do they meet?",
     "stem": "A box has the corners $A$, $B$, $C$, $D$ at the front and $E$, $F$, $G$, $H$ at the back.\n\n[[geo auto 300 210 | poly 0,0 5,0 5,3 0,3 | seg 5,0 7,1.6 | seg 7,1.6 7,4.6 | seg 7,4.6 5,3 | seg 7,4.6 2,4.6 | seg 2,4.6 0,3 | dash 0,0 2,1.6 | dash 2,1.6 7,1.6 | dash 2,1.6 2,4.6 | tag 0,0 sw A | tag 5,0 s B | tag 5,3 se C | tag 0,3 w D | tag 2,1.6 nw E | tag 7,1.6 e F | tag 7,4.6 ne G | tag 2,4.6 nw H]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the intersection of $\\overleftrightarrow{AB}$ and $\\overleftrightarrow{BC}$? What is the intersection of the front face and the top face?",
       "sol": [
        {
         "p": "\"Intersection\" means the part that two figures share. Look at the figure for what is in both."
        },
        {
         "w": "Point $B$",
         "r": "Two lines that cross share one point.",
         "m": "A1"
        },
        {
         "w": "Line $CD$",
         "r": "Two planes that cross share a line.",
         "m": "A1",
         "rules": [
          [
           "Collinear and coplanar",
           "collinear points are on one line; coplanar points are in one plane",
           "$C$ and $D$ are in both faces"
          ]
         ],
         "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
        },
        {
         "k": "The front face has corners $A$, $B$, $C$ and $D$. The top face has $D$, $C$, $G$ and $H$. They share $C$ and $D$."
        }
       ],
       "ans": "Point $B$; $\\;$ line $CD$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Are $A$, $B$ and $G$ coplanar? Are $A$, $B$, $C$ and $E$ coplanar?",
       "sol": [
        {
         "p": "Any three points share a plane. For four points, take the plane of three of them and check the fourth."
        },
        {
         "w": "Yes",
         "r": "Three points are always in one plane.",
         "m": "A1",
         "rules": [
          [
           "Collinear and coplanar",
           "collinear points are on one line; coplanar points are in one plane",
           "three points"
          ]
         ],
         "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
        },
        {
         "w": "No: $A$, $B$ and $C$ are on the front face, and $E$ is at the back",
         "r": "Check the fourth point against the plane of the other three.",
         "m": "A1"
        },
        {
         "k": "The plane through $A$, $B$ and $G$ cuts the box in a slope and also passes through $H$."
        }
       ],
       "ans": "Yes; no"
      }
     ],
     "marks": 4
    },
    {
     "id": "b5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Drawing lines through points",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Three points are not collinear. How many different lines can you draw through two of the points at a time? Draw a figure.",
       "sol": [
        {
         "p": "Each line needs two points. Join each pair once."
        },
        {
         "w": "[[geo auto 200 150 | dot 0,0 | dot 5,0 | dot 2,3.2 | tag 0,0 sw A | tag 5,0 se B | tag 2,3.2 n C | seg 0,0 5,0 | seg 5,0 2,3.2 | seg 2,3.2 0,0]]",
         "r": "Mark three points, call them $A$, $B$ and $C$, and join each pair.",
         "m": "M1"
        },
        {
         "w": "$AB$, $BC$ and $AC$: $3$ lines",
         "r": "List the pairs.",
         "m": "A1",
         "rules": [
          [
           "Collinear and coplanar",
           "collinear points are on one line; coplanar points are in one plane",
           "the points are not on one line"
          ]
         ],
         "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
        },
        {
         "k": "If the three points were collinear, all three pairs would give the same line."
        }
       ],
       "ans": "$3$ lines"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Four points are in a plane, and no three of them are collinear. How many lines can you draw now? Explain.",
       "sol": [
        {
         "p": "Add one more point to part (a), and count only the new lines."
        },
        {
         "w": "The first three points give $3$ lines",
         "r": "Use part (a).",
         "m": "M1"
        },
        {
         "w": "The fourth point joins to each of the first three, which gives $3$ new lines",
         "r": "Count the pairs that include the new point.",
         "m": "M1"
        },
        {
         "w": "$3 + 3 = 6$ lines",
         "r": "Add.",
         "m": "A1",
         "rules": [
          [
           "Collinear and coplanar",
           "collinear points are on one line; coplanar points are in one plane",
           "no three points are on one line"
          ]
         ],
         "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
        },
        {
         "k": "Count another way: each of the $4$ points is on $3$ lines. That is $12$ ends, and each line has $2$ points, so there are $12 \\div 2 = 6$ lines."
        }
       ],
       "ans": "$6$ lines"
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
   "title": "Segments and segment addition",
   "skills": "Segment addition and bisectors",
   "topic": "Points and segments",
   "uses": [
    1,
    "b1.2"
   ],
   "goal": "Find missing lengths when a segment is cut into parts.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$B$ is between $A$ and $C$. $AB = 7$ and $AC = 19$. What is $BC$?\n\n[[geo auto 300 90 | seg 0,0 9,0 | dot 0,0 | dot 3.3,0 | dot 9,0 | tag 0,0 n A | tag 3.3,0 n B | tag 9,0 n C | side 0,0 3.3,0 7]]",
     "opts": [
      {
       "t": "$9.5$",
       "fb": "$B$ is not said to be the midpoint.",
       "ok": false,
       "y": "Took half of the whole."
      },
      {
       "t": "$12$",
       "fb": "The two parts add to $19$.",
       "ok": true
      },
      {
       "t": "$19$",
       "fb": "That is the length of the whole segment.",
       "ok": false,
       "y": "Read the wrong segment."
      },
      {
       "t": "$26$",
       "fb": "$19$ is the whole segment, not the other part.",
       "ok": false,
       "y": "Added the two numbers."
      }
     ],
     "sol": [
      {
       "p": "$AC$ is the whole and $AB$ is one part. Find the other part."
      },
      {
       "w": "$7 + BC = 19$",
       "r": "Write that the parts make the whole.",
       "rules": [
        [
         "Segment addition",
         "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
         "$AB = 7$, $AC = 19$"
        ]
       ],
       "y": "The two parts fill the whole segment, with no gap and no overlap."
      },
      {
       "w": "$BC = 12$",
       "r": "Subtract $7$ from both sides."
      },
      {
       "k": "$BC$ looks longer than $AB$ in the figure, and $7 + 12 = 19$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$M$ is the midpoint of $PQ$. $PM = 3x + 2$ and $MQ = 5x - 8$. Which equation do you write?",
     "opts": [
      {
       "t": "$(3x + 2) + (5x - 8) = 180$",
       "fb": "That is a rule for angles on a line.",
       "ok": false,
       "y": "Used an angle rule for lengths."
      },
      {
       "t": "$3x + 2 = 5x - 8$",
       "fb": "A midpoint makes two equal parts.",
       "ok": true
      },
      {
       "t": "$(3x + 2) + (5x - 8) = 0$",
       "fb": "The sum is the length of $PQ$, which is not $0$.",
       "ok": false,
       "y": "Set a length equal to $0$."
      },
      {
       "t": "$3x + 2 = 2(5x - 8)$",
       "fb": "The whole is twice a part, but both of these are parts.",
       "ok": false,
       "y": "Took one part for the whole."
      }
     ],
     "sol": [
      {
       "p": "The word \"midpoint\" gives you the equation: the two parts have the same length."
      },
      {
       "w": "$3x + 2 = 5x - 8$",
       "r": "Write $PM = MQ$.",
       "rules": [
        [
         "Midpoint of a segment",
         "$M$ is the midpoint of $AB$ when $AM = MB$",
         "$PM = 3x + 2$, $MQ = 5x - 8$"
        ]
       ],
       "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
      },
      {
       "k": "Solving gives $x = 5$. Then $PM = 17$ and $MQ = 17$, which are equal."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p2-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A line $k$ crosses segment $ST$ at its midpoint, $M$. $ST = 26$. Which statement must be true?",
     "opts": [
      {
       "t": "$k$ is perpendicular to $ST$",
       "fb": "A bisector can cross at any angle.",
       "ok": false,
       "y": "Thought that every bisector is perpendicular."
      },
      {
       "t": "$k$ has length $26$",
       "fb": "A line has no end, so it has no length.",
       "ok": false,
       "y": "Mixed up the line and the segment."
      },
      {
       "t": "$SM = 26$",
       "fb": "$26$ is the whole segment.",
       "ok": false,
       "y": "Took the whole for a part."
      },
      {
       "t": "$SM = 13$",
       "fb": "Line $k$ bisects the segment, so each part is half of $26$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Use only what is given. A midpoint tells you about the two parts of the segment."
      },
      {
       "w": "$SM = \\dfrac{26}{2} = 13$",
       "r": "Take half of the whole.",
       "rules": [
        [
         "Midpoint of a segment",
         "$M$ is the midpoint of $AB$ when $AM = MB$",
         "$ST = 26$"
        ]
       ],
       "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
      },
      {
       "k": "$13 + 13 = 26$. Nothing in the question is about the angle, so the second statement does not have to be true."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Parts and whole",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$R$ is between $Q$ and $S$. $QR = 14$ cm and $RS = 9.5$ cm. Find $QS$.",
       "sol": [
        {
         "p": "$R$ is between the other points, so the two lengths are parts of $QS$."
        },
        {
         "w": "$QS = 14 + 9.5$",
         "r": "Add the parts.",
         "m": "M1",
         "rules": [
          [
           "Segment addition",
           "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
           "$QR = 14$, $RS = 9.5$"
          ]
         ],
         "y": "The two parts fill the whole segment, with no gap and no overlap."
        },
        {
         "w": "$QS = 23.5$ cm",
         "r": "Work out the sum.",
         "m": "A1"
        },
        {
         "k": "The whole is longer than each part."
        }
       ],
       "ans": "$23.5$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$M$ is the midpoint of $KL$, and $KM = 8.5$ cm. Find $KL$.",
       "sol": [
        {
         "p": "The midpoint gives two equal parts, and you know one of them."
        },
        {
         "w": "$ML = 8.5$",
         "r": "The other part is equal.",
         "m": "M1",
         "rules": [
          [
           "Midpoint of a segment",
           "$M$ is the midpoint of $AB$ when $AM = MB$",
           "$KM = 8.5$"
          ]
         ],
         "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
        },
        {
         "w": "$KL = 17$ cm",
         "r": "Add the two parts.",
         "m": "A1"
        },
        {
         "k": "Half of $17$ is $8.5$."
        }
       ],
       "ans": "$17$ cm"
      }
     ],
     "marks": 4
    },
    {
     "id": "b5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Lengths with $x$",
     "stem": "$N$ is between $L$ and $P$.\n\n[[geo auto 320 90 | seg 0,0 10,0 | dot 0,0 | dot 5.4,0 | dot 10,0 | tag 0,0 n L | tag 5.4,0 n N | tag 10,0 n P | side 0,0 5.4,0 4x − 1 | side 5.4,0 10,0 2x + 7]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$LP = 48$. Find $x$.",
       "sol": [
        {
         "p": "The two expressions are the parts of $LP$. Add them and set the sum equal to the whole."
        },
        {
         "w": "$(4x - 1) + (2x + 7) = 48$",
         "r": "Write that the parts make the whole.",
         "m": "M1",
         "rules": [
          [
           "Segment addition",
           "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
           "$LN = 4x - 1$, $NP = 2x + 7$, $LP = 48$"
          ]
         ],
         "y": "The two parts fill the whole segment, with no gap and no overlap."
        },
        {
         "w": "$6x + 6 = 48$",
         "r": "Combine like terms.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4x$ and $2x$, $-1$ and $7$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$x = 7$",
         "r": "Subtract $6$, then divide by $6$.",
         "m": "A1"
        },
        {
         "k": "With $x = 7$ the parts are $27$ and $21$, and $27 + 21 = 48$."
        }
       ],
       "ans": "$x = 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $N$ the midpoint of $LP$? Explain.",
       "sol": [
        {
         "p": "A midpoint makes equal parts, so find both parts."
        },
        {
         "w": "$LN = 4(7) - 1 = 27$ and $NP = 2(7) + 7 = 21$",
         "r": "Put $x = 7$ into both expressions.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 7$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "No, because $27 \\ne 21$",
         "r": "Compare the parts.",
         "m": "R1",
         "rules": [
          [
           "Midpoint of a segment",
           "$M$ is the midpoint of $AB$ when $AM = MB$",
           "$LN = 27$, $NP = 21$"
          ]
         ],
         "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
        },
        {
         "k": "Half of $48$ is $24$, and neither part is $24$."
        }
       ],
       "ans": "No, the parts are $27$ and $21$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Four stations",
     "stem": "The train stations $A$, $B$, $C$ and $D$ are on a straight line, in that order. $AD = 60$ km, $C$ is the midpoint of $AD$, and $BC$ is twice as long as $AB$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Draw a figure, and find $AB$.",
       "sol": [
        {
         "p": "Start with the fact that uses the whole line: the midpoint. Then look at the part from $A$ to $C$."
        },
        {
         "w": "[[geo auto 320 90 | seg 0,0 12,0 | dot 0,0 | dot 2,0 | dot 6,0 | dot 12,0 | tag 0,0 n A | tag 2,0 n B | tag 6,0 n C | tag 12,0 n D | side 6,0 12,0 30]]",
         "r": "Mark the stations. $AC$ and $CD$ are each half of $60$ km.",
         "m": "M1",
         "rules": [
          [
           "Midpoint of a segment",
           "$M$ is the midpoint of $AB$ when $AM = MB$",
           "$AD = 60$, so $AC = 30$"
          ]
         ],
         "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
        },
        {
         "w": "$AB + 2 \\times AB = 30$",
         "r": "$BC$ is twice $AB$, and the two parts make $AC$.",
         "m": "M1",
         "rules": [
          [
           "Segment addition",
           "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
           "$AB + BC = 30$"
          ]
         ],
         "y": "The two parts fill the whole segment, with no gap and no overlap."
        },
        {
         "w": "$AB = 10$ km",
         "r": "Divide $30$ by $3$.",
         "m": "A1"
        },
        {
         "k": "$BC = 20$, and $10 + 20 + 30 = 60$ km."
        }
       ],
       "ans": "$10$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A new station, $E$, is the midpoint of $BD$. How far is $E$ from $C$?",
       "sol": [
        {
         "p": "Find the length of $BD$ and take half. Then compare with the distance from $B$ to $C$."
        },
        {
         "w": "$BD = 60 - 10 = 50$, so $BE = 25$",
         "r": "Take away $AB$, then halve.",
         "m": "M1",
         "rules": [
          [
           "Midpoint of a segment",
           "$M$ is the midpoint of $AB$ when $AM = MB$",
           "$BD = 50$"
          ]
         ],
         "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
        },
        {
         "w": "$CE = 25 - 20 = 5$ km",
         "r": "$C$ is $20$ km from $B$, so $E$ is past $C$.",
         "m": "A1",
         "rules": [
          [
           "Segment addition",
           "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
           "$BC = 20$, $BE = 25$"
          ]
         ],
         "y": "The two parts fill the whole segment, with no gap and no overlap."
        },
        {
         "k": "Measure from $A$: $C$ is at $30$ km and $E$ is at $10 + 25 = 35$ km."
        }
       ],
       "ans": "$5$ km"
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
   "title": "Midpoint and endpoint",
   "skills": "5.03",
   "topic": "Points and segments",
   "uses": [
    2
   ],
   "goal": "Find the middle of a segment, or work back to a missing end.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you find the midpoint of a segment?",
     "opts": [
      {
       "t": "Add all four coordinates and divide by $4$",
       "fb": "A point needs two separate coordinates.",
       "ok": false,
       "y": "Mixed the two directions into a single number."
      },
      {
       "t": "Subtract the coordinates and divide by $2$",
       "fb": "This gives half of the change, not a position.",
       "ok": false,
       "y": "Took differences, which measure how far apart the ends are."
      },
      {
       "t": "Find the mean of the $x$-coordinates and the mean of the $y$-coordinates",
       "fb": "The midpoint is halfway in both directions.",
       "ok": true
      },
      {
       "t": "Take the square root of the sum of the squares",
       "fb": "This is part of the distance formula.",
       "ok": false,
       "y": "Used the tool for length instead of position."
      }
     ],
     "sol": [
      {
       "p": "The midpoint is halfway across and halfway up, so treat the two directions separately."
      },
      {
       "f": "[[plot 0 9 0 7 | grid | seg 1,2 7,6 cc | pt 4,4 nw M | tag 1,2 w A | tag 7,6 e B]]",
       "c": "M is halfway across and halfway up."
      },
      {
       "w": "Midpoint $= \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "r": "Halve the sum of each coordinate.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "the ends are $(x_1, y_1)$ and $(x_2, y_2)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "k": "From $(1, 2)$ to $(7, 6)$ this gives $(4, 4)$, three across and two up from each end."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "$M(2, 5)$ is the midpoint of $AB$, and $A$ is $(-1, 3)$. Which equation finds the $x$-coordinate of $B$?\n\n[[plot -3 7 0 9 | grid | seg -1,3 2,5 | pt -1,3 w A(−1, 3) | pt 2,5 se M(2, 5)]]",
     "opts": [
      {
       "t": "$\\dfrac{-1 + 2}{2} = x$",
       "fb": "This finds the midpoint of $A$ and $M$.",
       "ok": false,
       "y": "Found the point halfway between $A$ and $M$, but $M$ is already the middle."
      },
      {
       "t": "$\\dfrac{-1 + x}{2} = 2$",
       "fb": "The mean of the two $x$-coordinates is $2$.",
       "ok": true
      },
      {
       "t": "$-1 + x = 2$",
       "fb": "The sum must be divided by $2$.",
       "ok": false,
       "y": "Added the ends but did not halve."
      },
      {
       "t": "$\\dfrac{-1 + x}{2} = 5$",
       "fb": "$5$ is the $y$-coordinate of $M$.",
       "ok": false,
       "y": "Set the mean of the $x$-values equal to a $y$-value."
      }
     ],
     "sol": [
      {
       "p": "$M$ is the mean of $A$ and $B$. Write that sentence for the $x$-coordinates only."
      },
      {
       "f": "[[plot -3 7 0 9 | grid | seg -1,3 5,7 cc | pt -1,3 w A(−1, 3) | pt 2,5 se M(2, 5) | pt 5,7 ne B(x, ?)]]",
       "c": "$M$ is halfway, so $B$ is as far past $M$ as $A$ is before it."
      },
      {
       "w": "$\\dfrac{-1 + x}{2} = 2$",
       "r": "Let $x$ be the unknown coordinate of $B$ and write the mean of the two ends.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$x_1 = -1$, $x_2 = x$, and the middle is $2$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$-1 + x = 4$, so $x = 5$",
       "r": "Multiply both sides by $2$, then add $1$."
      },
      {
       "k": "From $-1$ to $2$ is $3$ steps, and $3$ more steps reach $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$A$ is $(1, 7)$ and the midpoint of $AB$ is $M(4, 5)$. Where is $B$?\n\n[[plot -1 10 -1 9 | grid | step 1 1 | seg 1,7 4,5 cc | pt 1,7 n A(1, 7) | pt 4,5 ne M(4, 5)]]",
     "opts": [
      {
       "t": "$(2.5, 6)$",
       "fb": "This is the midpoint of $AM$.",
       "ok": false,
       "y": "Found a midpoint in place of the end."
      },
      {
       "t": "$(7, 3)$",
       "fb": "Go from $A$ to $M$, then make the same move again.",
       "ok": true
      },
      {
       "t": "$(3, -2)$",
       "fb": "This is the move from $A$ to $M$, not a point after $M$.",
       "ok": false,
       "y": "Stopped at the change."
      },
      {
       "t": "$(5, 12)$",
       "fb": "Adding the coordinates does not give the end.",
       "ok": false,
       "y": "Added the coordinates of $A$ and $M$."
      }
     ],
     "sol": [
      {
       "p": "$M$ is halfway, so the step from $A$ to $M$ is the same as the step from $M$ to $B$."
      },
      {
       "w": "From $A$ to $M$: right $3$ and down $2$",
       "r": "Compare the coordinates."
      },
      {
       "w": "$(4 + 3, 5 - 2) = (7, 3)$",
       "r": "Repeat the step from $M$.",
       "rules": [
        [
         "Midpoint of a segment",
         "$M$ is the midpoint of $AB$ when $AM = MB$",
         "$AM = MB$, in the same direction"
        ]
       ],
       "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
      },
      {
       "k": "The midpoint of $(1, 7)$ and $(7, 3)$ is $\\left(\\dfrac{8}{2}, \\dfrac{10}{2}\\right) = (4, 5)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two midpoints",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the midpoint of the segment from $(3, 10)$ to $(9, -4)$.",
       "sol": [
        {
         "p": "Take the mean of the $x$-coordinates and the mean of the $y$-coordinates."
        },
        {
         "w": "$\\left(\\dfrac{3 + 9}{2}, \\dfrac{10 + (-4)}{2}\\right)$",
         "r": "Substitute the coordinates.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$(3, 10)$ and $(9, -4)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$(6, 3)$",
         "r": "Work out each mean.",
         "m": "A1"
        },
        {
         "k": "From $(3, 10)$ to $(6, 3)$ is right $3$, down $7$. The same step again gives $(9, -4)$."
        }
       ],
       "ans": "$(6, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the midpoint of the segment from $(-5, -2)$ to $(-1, 7)$.",
       "sol": [
        {
         "p": "Use the same formula. Take care with the negative signs, and expect a fraction."
        },
        {
         "w": "$\\left(\\dfrac{-5 + (-1)}{2}, \\dfrac{-2 + 7}{2}\\right)$",
         "r": "Substitute the coordinates.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$(-5, -2)$ and $(-1, 7)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$(-3, 2.5)$",
         "r": "Work out each mean.",
         "m": "A1"
        },
        {
         "k": "$-3$ is between $-5$ and $-1$, and $2.5$ is between $-2$ and $7$."
        }
       ],
       "ans": "$(-3, 2.5)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The other end",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$M(-1, 4)$ is the midpoint of $CD$, and $C$ is $(5, 1)$. Find $D$.",
       "sol": [
        {
         "p": "The midpoint is known, so put it into the formula and solve for each coordinate of $D$."
        },
        {
         "w": "$\\dfrac{5 + x}{2} = -1$ and $\\dfrac{1 + y}{2} = 4$",
         "r": "Write one equation for each coordinate of $D(x, y)$.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$C(5, 1)$, $D(x, y)$, $M(-1, 4)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$5 + x = -2$, so $x = -7$",
         "r": "Multiply by $2$, then subtract $5$.",
         "m": "A1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$1 + y = 8$, so $y = 7$",
         "r": "Multiply by $2$, then subtract $1$.",
         "m": "A1"
        },
        {
         "k": "The step from $C$ to $M$ is left $6$, up $3$. From $M$ it leads to $(-7, 7)$."
        }
       ],
       "ans": "$D(-7, 7)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$AB$ has the ends $A(2, 9)$ and $B(8, 3)$. Is $P(5, 5)$ its midpoint? Explain.",
       "sol": [
        {
         "p": "Work out the midpoint and compare it with $P$."
        },
        {
         "w": "$\\left(\\dfrac{2 + 8}{2}, \\dfrac{9 + 3}{2}\\right) = (5, 6)$",
         "r": "Take the mean of each pair of coordinates.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$(2, 9)$ and $(8, 3)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "No, because $P$ is $(5, 5)$",
         "r": "Both coordinates must match.",
         "m": "R1"
        },
        {
         "k": "$P$ is $4$ below $A$ but only $2$ above $B$, so it cannot be halfway."
        }
       ],
       "ans": "No, the midpoint is $(5, 6)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Cutting a wall into quarters",
     "stem": "On a plan, a wall goes from $A(-6, 1)$ to $B(10, 13)$. The plan is in meters. A builder wants to put posts at three points that cut the wall into four equal parts.\n\n[[plot -8 14 -2 15 | grid | step 2 2 | seg -6,1 10,13 cc | pt -6,1 w A | pt 10,13 e B]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the middle post, $M$.",
       "sol": [
        {
         "p": "The middle post is halfway along the wall."
        },
        {
         "w": "$\\left(\\dfrac{-6 + 10}{2}, \\dfrac{1 + 13}{2}\\right)$",
         "r": "Substitute the two ends.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$A(-6, 1)$ and $B(10, 13)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$M(2, 7)$",
         "r": "Work out each mean.",
         "m": "A1"
        },
        {
         "k": "From $A$ to $M$ is right $8$, up $6$, and from $M$ to $B$ is the same."
        }
       ],
       "ans": "$M(2, 7)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the other two posts.",
       "sol": [
        {
         "p": "Each half of the wall is cut into two equal parts, so take the midpoint of each half."
        },
        {
         "w": "Between $A$ and $M$: $\\left(\\dfrac{-6 + 2}{2}, \\dfrac{1 + 7}{2}\\right) = (-2, 4)$",
         "r": "Use the first half.",
         "m": "M1A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$A(-6, 1)$ and $M(2, 7)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "Between $M$ and $B$: $\\left(\\dfrac{2 + 10}{2}, \\dfrac{7 + 13}{2}\\right) = (6, 10)$",
         "r": "Use the second half.",
         "m": "A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$M(2, 7)$ and $B(10, 13)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "k": "The points $(-6, 1)$, $(-2, 4)$, $(2, 7)$, $(6, 10)$ and $(10, 13)$ go up in equal steps: right $4$, up $3$."
        }
       ],
       "ans": "$(-2, 4)$ and $(6, 10)$"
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
   "title": "Distance between two points",
   "skills": "5.02",
   "topic": "Points and segments",
   "uses": [
    3
   ],
   "goal": "Use the distance formula, and leave an exact answer or round it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the distance from $(1, 2)$ to $(4, 6)$ as $\\sqrt{3^2 + 4^2} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "$\\sqrt{9 + 16}$ is $\\sqrt{25}$, not $3 + 4$",
       "fb": "Add first, then take the root.",
       "ok": true
      },
      {
       "t": "The differences should be $5$ and $8$",
       "fb": "Distance uses differences: $4 - 1 = 3$ and $6 - 2 = 4$.",
       "ok": false,
       "y": "Misread the differences as sums of the coordinates."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The straight path must be shorter than going $3$ across and $4$ up.",
       "ok": false,
       "y": "Thought the straight path is as long as going round the corner."
      },
      {
       "t": "The squares should be subtracted",
       "fb": "The Pythagorean theorem adds the squares.",
       "ok": false,
       "y": "Subtracted the squares, although the legs add in a right triangle."
      }
     ],
     "sol": [
      {
       "p": "Look at the last step: the root was taken of each square separately. Is that allowed?"
      },
      {
       "f": "[[plot 0 6 0 7 | grid | seg 1,2 4,6 cc | slope 1,2 4,6 | name 2.1,4.4 5]]",
       "c": "The distance is the hypotenuse of a right triangle with legs 3 and 4."
      },
      {
       "w": "Distance $= \\sqrt{(4 - 1)^2 + (6 - 2)^2} = \\sqrt{9 + 16}$",
       "r": "Put the two points in.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $(1, 2)$ to $(4, 6)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "Distance $= \\sqrt{25} = 5$",
       "r": "Add under the root before you take the square root."
      },
      {
       "k": "$5$ is longer than each leg and shorter than $3 + 4 = 7$, as a straight path should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want the distance from $(-3, 4)$ to $(2, -8)$. Which expression is right?",
     "opts": [
      {
       "t": "$\\sqrt{(2 + (-3))^2 + (-8 + 4)^2}$",
       "fb": "The midpoint formula adds, but the distance formula subtracts.",
       "ok": false,
       "y": "Mixed up the two formulas."
      },
      {
       "t": "$\\sqrt{(2 - (-3))^2 + (-8 - 4)^2}$",
       "fb": "Subtract $x$ from $x$ and $y$ from $y$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{(2 - 3)^2 + (-8 + 4)^2}$",
       "fb": "$-(-3)$ is $+3$, and $4$ is subtracted from $-8$.",
       "ok": false,
       "y": "Lost the signs of the coordinates."
      },
      {
       "t": "$\\sqrt{(-3 - 4)^2 + (2 - (-8))^2}$",
       "fb": "Subtract the two $x$-values from each other, not $x$ and $y$ of one point.",
       "ok": false,
       "y": "Subtracted inside each point."
      }
     ],
     "sol": [
      {
       "p": "Write the formula first. Then put each coordinate in its place, with brackets around negative numbers."
      },
      {
       "w": "$\\sqrt{(2 - (-3))^2 + (-8 - 4)^2}$",
       "r": "Substitute the coordinates.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(x_1, y_1) = (-3, 4)$, $(x_2, y_2) = (2, -8)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "k": "It gives $\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$. The run is $5$ and the fall is $12$, and $13$ is longer than both."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which point is farthest from $(0, 0)$?",
     "opts": [
      {
       "t": "$(-7, 1)$",
       "fb": "Its distance is $\\sqrt{50}$, about $7.07$.",
       "ok": true
      },
      {
       "t": "$(5, 4)$",
       "fb": "Its distance is $\\sqrt{41}$, about $6.40$.",
       "ok": false,
       "y": "Added $5$ and $4$ to compare."
      },
      {
       "t": "$(-3, -6)$",
       "fb": "Its distance is $\\sqrt{45}$, about $6.71$.",
       "ok": false,
       "y": "Added $3$ and $6$ to compare."
      },
      {
       "t": "$(0, 7)$",
       "fb": "Its distance is exactly $7$.",
       "ok": false,
       "y": "Overlooked the $1$ in $(-7, 1)$."
      }
     ],
     "sol": [
      {
       "p": "From the origin the distance is $\\sqrt{x^2 + y^2}$, so compare $x^2 + y^2$ for each point."
      },
      {
       "w": "$49 + 1 = 50$, $\\; 25 + 16 = 41$, $\\; 0 + 49 = 49$, $\\; 9 + 36 = 45$",
       "r": "Square and add the coordinates.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(x_1, y_1) = (0, 0)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$50$ is the largest",
       "r": "The largest square root comes from the largest number.",
       "rules": [
        [
         "Roots keep order",
         "if $0 \\le a < b$, then $\\sqrt{a} < \\sqrt{b}$",
         ""
        ]
       ],
       "y": "A square with more area has a longer side."
      },
      {
       "k": "$\\sqrt{50}$ is just more than $\\sqrt{49} = 7$, so it is just farther than $(0, 7)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the formulas",
     "stem": "$P$ is $(-3, 8)$ and $Q$ is $(5, 2)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the midpoint of $PQ$.",
       "sol": [
        {
         "p": "Halfway between two points means taking the mean of the $x$-values and the mean of the $y$-values."
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | pt 1,5 ne midpoint | tag -3,8 w P | tag 5,2 e Q]]",
         "c": "The midpoint is halfway along $PQ$."
        },
        {
         "w": "Midpoint $= \\left(\\dfrac{-3 + 5}{2}, \\dfrac{8 + 2}{2}\\right)$",
         "r": "Put the two ends in.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$P(-3, 8)$ and $Q(5, 2)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "Midpoint $= (1, 5)$",
         "r": "Work out each mean.",
         "m": "A1"
        },
        {
         "k": "Both steps match: $P$ to the middle is $4$ right and $3$ down, and so is the middle to $Q$."
        }
       ],
       "ans": "$(1, 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the length of $PQ$.",
       "sol": [
        {
         "p": "The length is the hypotenuse of the right triangle made by the change across and the change up."
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | slope -3,8 5,2 | tag -3,8 w P | tag 5,2 e Q]]",
         "c": "Draw the right triangle. The length of $PQ$ is its hypotenuse."
        },
        {
         "w": "Length $PQ = \\sqrt{(5 - (-3))^2 + (2 - 8)^2}$",
         "r": "Put the two ends in.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(x_1, y_1) = (-3, 8)$ and $(x_2, y_2) = (5, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Length $PQ = \\sqrt{64 + 36}$",
         "r": "Square $8$ and $-6$. Both squares are positive.",
         "m": "A1"
        },
        {
         "w": "Length $PQ = \\sqrt{100} = 10$",
         "r": "Add, then take the square root.",
         "m": "A1"
        },
        {
         "k": "The legs $8$ and $6$ are twice $4$ and $3$, so the hypotenuse is twice $5$."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact lengths",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance from $(-2, -1)$ to $(4, 2)$. Give an exact answer and a value to $3$ significant figures.",
       "sol": [
        {
         "p": "Find the two legs from the coordinates, then keep the root exact before rounding."
        },
        {
         "f": "[[plot -4 7 -3 4 | grid | seg -2,-1 4,2 cc | slope -2,-1 4,2]]",
         "c": "Draw the right triangle. The distance is its hypotenuse, and the legs are $6$ and $3$."
        },
        {
         "w": "Distance $= \\sqrt{(4 - (-2))^2 + (2 - (-1))^2} = \\sqrt{6^2 + 3^2}$",
         "r": "Put the two points in.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $(-2, -1)$ to $(4, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Distance $= \\sqrt{45} = \\sqrt{9 \\times 5} = 3\\sqrt{5}$",
         "r": "Take out the square factor, $9$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$ and $b = 5$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "Distance $= 6.71$ $(6.7082\\ldots)$",
         "r": "Work out the decimal and round to $3$ figures.",
         "m": "A1"
        },
        {
         "k": "The answer must lie between the longer leg, $6$, and the two legs together, $9$."
        }
       ],
       "ans": "$3\\sqrt{5} \\approx 6.71$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$M(3, -2)$ is the midpoint of $CD$. $C$ is $(7, 1)$. Find $D$.",
       "sol": [
        {
         "p": "The midpoint is known and one end is missing, so write a mean for each coordinate and solve."
        },
        {
         "f": "[[plot -4 10 -7 3 | grid | seg 3,-2 7,1 cc | guide 3,-2 -1,-5 -o | tag 3,-2 se M(3, −2) | tag 7,1 nw C(7, 1) | tag -1,-5 w D(x, y)]]",
         "c": "$D$ is as far from $M$ as $C$ is, on the other side."
        },
        {
         "w": "$\\dfrac{7 + x}{2} = 3$ and $\\dfrac{1 + y}{2} = -2$",
         "r": "Let $D$ be $(x, y)$ and write one equation for each coordinate.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$C(7, 1)$ and the middle $(3, -2)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$7 + x = 6$, so $x = -1$",
         "r": "Multiply by $2$, then subtract $7$.",
         "m": "A1"
        },
        {
         "w": "$1 + y = -4$, so $y = -5$ and $D$ is $(-1, -5)$",
         "r": "Multiply by $2$, then subtract $1$.",
         "m": "A1"
        },
        {
         "k": "From $C$ to $M$ is $4$ left and $3$ down. The same step again reaches $(-1, -5)$."
        }
       ],
       "ans": "$(-1, -5)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A circle and a triangle",
     "stem": "$AB$ is a diameter of a circle, with $A(-4, 1)$ and $B(2, 9)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the center and the radius.",
       "sol": [
        {
         "p": "The center of a circle is the middle of any diameter, and the radius is half its length."
        },
        {
         "w": "Center $= \\left(\\dfrac{-4 + 2}{2}, \\dfrac{1 + 9}{2}\\right) = (-1, 5)$",
         "r": "Find the middle of $AB$.",
         "m": "M1A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$A(-4, 1)$ and $B(2, 9)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$AB = \\sqrt{(2 + 4)^2 + (9 - 1)^2} = \\sqrt{36 + 64} = 10$",
         "r": "Find the length of the diameter.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $A$ to $B$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Radius $= 5$",
         "r": "Halve the diameter.",
         "m": "A1",
         "rules": [
          [
           "Diameter and radius",
           "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
           "$d = 10$"
          ]
         ],
         "y": "A diameter runs right across through the center, so it is two radii end to end."
        },
        {
         "k": "From the center to $A$: $\\sqrt{9 + 16} = 5$, the radius."
        }
       ],
       "ans": "Center $(-1, 5)$, radius $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $P(3, 8)$ on the circle?",
       "sol": [
        {
         "p": "A point is on the circle exactly when it is one radius from the center, so measure that distance."
        },
        {
         "f": "[[geo auto | circ -1,5 5 | seg -4,1 2,9 | seg -1,5 3,8 | dot -1,5 -4,1 2,9 3,8 | tag -4,1 sw A(−4, 1) | tag 2,9 ne B(2, 9) | tag 3,8 e P(3, 8) | tag -1,5 nw C(−1, 5)]]",
         "c": ""
        },
        {
         "w": "Distance from the center: $\\sqrt{(3 + 1)^2 + (8 - 5)^2} = \\sqrt{16 + 9} = 5$",
         "r": "Measure from $(-1, 5)$ to $P$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $(-1, 5)$ to $P(3, 8)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Yes, because the distance equals the radius",
         "r": "Compare: $5 = 5$.",
         "m": "R1",
         "rules": [
          [
           "Points on a circle",
           "a point is on a circle when its distance from the center equals the radius",
           "the radius is $5$"
          ]
         ],
         "y": "A circle is made of all the points at one fixed distance from its center."
        },
        {
         "k": "The step from the center is $4$ across and $3$ up, a $3$, $4$, $5$ triangle."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of triangle $APB$. You may use the fact that the angle at $P$ is $90^\\circ$.",
       "sol": [
        {
         "p": "With the right angle at $P$, the two sides that meet there are a base and a height."
        },
        {
         "f": "[[geo auto | circ -1,5 5 | part -4,1 3,8 2,9 | rt 3,8 2,9 -4,1 | tag -4,1 sw A | tag 2,9 ne B | tag 3,8 e P]]",
         "c": "The angle at P is a right angle, so AP and BP are the base and height."
        },
        {
         "w": "$AP = \\sqrt{(3 + 4)^2 + (8 - 1)^2} = \\sqrt{98} = 7\\sqrt{2}$",
         "r": "Find one side next to the right angle.",
         "m": "A1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $A(-4, 1)$ to $P(3, 8)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$PB = \\sqrt{(2 - 3)^2 + (9 - 8)^2} = \\sqrt{2}$",
         "r": "Find the other side next to the right angle.",
         "m": "A1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $P(3, 8)$ to $B(2, 9)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Area $= \\dfrac{1}{2} \\times 7\\sqrt{2} \\times \\sqrt{2} = \\dfrac{1}{2}(14) = 7$",
         "r": "Take half of the product of the two sides.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 7\\sqrt2$ and $h = \\sqrt2$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Pythagoras agrees: $AP^2 + PB^2 = 98 + 2 = 100$, the square of the diameter."
        }
       ],
       "ans": "$7$ square units"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Perimeter on the coordinate plane",
   "skills": "Perimeter in the coordinate plane",
   "topic": "Points and segments",
   "uses": [
    4
   ],
   "goal": "Plot a shape, find the length of each side, and add.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A triangle has the corners $(1, 2)$, $(7, 2)$ and $(7, 10)$. Which side needs the distance formula?\n\n[[plot -1 10 0 12 | grid | step 1 2 | poly 1,2 7,2 7,10 | tag 1,2 s (1, 2) | tag 7,2 e (7, 2) | tag 7,10 e (7, 10)]]",
     "opts": [
      {
       "t": "All three sides",
       "fb": "The formula works for all of them, but two sides can be counted.",
       "ok": false,
       "y": "Did more work than needed."
      },
      {
       "t": "The side from $(7, 2)$ to $(7, 10)$",
       "fb": "It is vertical, so subtract the $y$-values: $8$.",
       "ok": false,
       "y": "Did not see that the $x$-values are equal."
      },
      {
       "t": "The side from $(1, 2)$ to $(7, 2)$",
       "fb": "It is horizontal, so subtract the $x$-values: $6$.",
       "ok": false,
       "y": "Did not see that the $y$-values are equal."
      },
      {
       "t": "The side from $(1, 2)$ to $(7, 10)$",
       "fb": "It is slanted, so you cannot count along the grid.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at the coordinates. If two points share an $x$ or a $y$, the side is vertical or horizontal."
      },
      {
       "w": "$\\sqrt{(7 - 1)^2 + (10 - 2)^2} = \\sqrt{100} = 10$",
       "r": "Use the formula for the slanted side.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(1, 2)$ and $(7, 10)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "k": "The other sides are $6$ and $8$. The triangle has a right angle, and $6^2 + 8^2 = 10^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A rectangle has the corners $(-3, 1)$, $(5, 1)$, $(5, 7)$ and $(-3, 7)$. What is its perimeter?",
     "opts": [
      {
       "t": "$16$",
       "fb": "From $-3$ to $5$ is $8$, not $2$.",
       "ok": false,
       "y": "Subtracted without the negative sign."
      },
      {
       "t": "$48$",
       "fb": "This is the area, $8 \\times 6$.",
       "ok": false,
       "y": "Mixed up area and perimeter."
      },
      {
       "t": "$14$",
       "fb": "This is only one length and one width.",
       "ok": false,
       "y": "Added two of the four sides."
      },
      {
       "t": "$28$",
       "fb": "The sides are $8$ and $6$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The sides are horizontal and vertical, so subtract the coordinates to find the length and the width."
      },
      {
       "w": "$5 - (-3) = 8$ and $7 - 1 = 6$",
       "r": "Find the two side lengths."
      },
      {
       "w": "$2(8 + 6) = 28$",
       "r": "Go once around the rectangle.",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 8$, $w = 6$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "k": "Add all four sides: $8 + 6 + 8 + 6 = 28$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A triangle has sides of $5$, $\\sqrt{20}$ and $\\sqrt{45}$. A student writes the perimeter as $5 + \\sqrt{65}$. What is wrong?",
     "opts": [
      {
       "t": "The perimeter must be a whole number",
       "fb": "Lengths can be roots.",
       "ok": false,
       "y": "Expected a \"nice\" answer."
      },
      {
       "t": "$5$ should be written as $\\sqrt5$",
       "fb": "$5$ is $\\sqrt{25}$.",
       "ok": false,
       "y": "Changed a number that was right."
      },
      {
       "t": "$\\sqrt{20} + \\sqrt{45}$ is not $\\sqrt{65}$",
       "fb": "Find each root first, then add.",
       "ok": true
      },
      {
       "t": "The three numbers should be multiplied",
       "fb": "A perimeter is a sum.",
       "ok": false,
       "y": "Mixed up area and perimeter."
      }
     ],
     "sol": [
      {
       "p": "Test the step that looks suspicious with a calculator."
      },
      {
       "w": "$\\sqrt{20} + \\sqrt{45} \\approx 4.47 + 6.71 = 11.18$",
       "r": "Find each root and add.",
       "rules": [
        [
         "Perimeter on a grid",
         "add the lengths of all the sides, with the distance formula for slanted sides",
         "$5$, $\\sqrt{20}$ and $\\sqrt{45}$"
        ]
       ],
       "y": "Going once around the shape passes each side once."
      },
      {
       "w": "$\\sqrt{65} \\approx 8.06$",
       "r": "Compare with the value that the student used."
      },
      {
       "k": "The right perimeter is about $16.18$. The student's answer, about $13.06$, is too small."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A triangle on a grid",
     "stem": "A triangle has the corners $A(-4, -1)$, $B(4, -1)$ and $C(0, 2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Draw the triangle and find $AB$.",
       "sol": [
        {
         "p": "Plot the three points. $A$ and $B$ have the same $y$-coordinate, so count along the grid."
        },
        {
         "w": "[[plot -6 6 -3 5 | grid | step 1 1 | poly -4,-1 4,-1 0,2 | tag -4,-1 sw A | tag 4,-1 se B | tag 0,2 ne C]]",
         "r": "Plot and join the corners.",
         "m": "M1"
        },
        {
         "w": "$AB = 4 - (-4) = 8$",
         "r": "Subtract the $x$-values of a horizontal side.",
         "m": "A1"
        },
        {
         "k": "Count the squares from $-4$ to $4$ on the grid: there are $8$."
        }
       ],
       "ans": "$8$ units"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the perimeter.",
       "sol": [
        {
         "p": "The other two sides are slanted, so use the distance formula for each one."
        },
        {
         "w": "$AC = \\sqrt{(0 - (-4))^2 + (2 - (-1))^2} = \\sqrt{25} = 5$",
         "r": "Use $A$ and $C$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$A(-4, -1)$ and $C(0, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$BC = \\sqrt{(0 - 4)^2 + (2 - (-1))^2} = 5$",
         "r": "Use $B$ and $C$.",
         "m": "A1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$B(4, -1)$ and $C(0, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$8 + 5 + 5 = 18$ units",
         "r": "Add the three sides.",
         "m": "A1",
         "rules": [
          [
           "Perimeter on a grid",
           "add the lengths of all the sides, with the distance formula for slanted sides",
           "$8$, $5$ and $5$"
          ]
         ],
         "y": "Going once around the shape passes each side once."
        },
        {
         "k": "The drawing is the same on both sides of the $y$-axis, so $AC = BC$ makes sense."
        }
       ],
       "ans": "$18$ units"
      }
     ],
     "marks": 5
    },
    {
     "id": "b5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A four-sided field",
     "stem": "A field has the corners $P(0, 0)$, $Q(6, 0)$, $R(9, 4)$ and $S(0, 4)$. The units are kilometers.\n\n[[plot -2 11 -2 6 | grid | step 1 1 | poly 0,0 6,0 9,4 0,4 | tag 0,0 sw P | tag 6,0 se Q | tag 9,4 ne R | tag 0,4 nw S]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the perimeter of the field.",
       "sol": [
        {
         "p": "Three sides follow the grid. Only $QR$ is slanted."
        },
        {
         "w": "$PQ = 6$, $\\; RS = 9$, $\\; SP = 4$",
         "r": "Subtract coordinates for the sides on the grid.",
         "m": "M1"
        },
        {
         "w": "$QR = \\sqrt{(9 - 6)^2 + (4 - 0)^2}$",
         "r": "Use the formula for the slanted side.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$Q(6, 0)$ and $R(9, 4)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$QR = \\sqrt{25} = 5$",
         "r": "Work out the root.",
         "m": "A1"
        },
        {
         "w": "$6 + 5 + 9 + 4 = 24$ km",
         "r": "Add all four sides.",
         "m": "A1",
         "rules": [
          [
           "Perimeter on a grid",
           "add the lengths of all the sides, with the distance formula for slanted sides",
           "$6$, $5$, $9$ and $4$"
          ]
         ],
         "y": "Going once around the shape passes each side once."
        },
        {
         "k": "A rectangle $9$ by $4$ around the field has a perimeter of $26$ km, a little more than $24$ km."
        }
       ],
       "ans": "$24$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A fence costs $18\\,000$ baht for each kilometer. Find the cost of a fence around the field.",
       "sol": [
        {
         "p": "The fence goes once around the field, so its length is the perimeter."
        },
        {
         "w": "$24 \\times 18\\,000$",
         "r": "Multiply the length by the price of one kilometer.",
         "m": "M1"
        },
        {
         "w": "$432\\,000$ baht",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "$25 \\times 18\\,000 = 450\\,000$, and one kilometer less gives $432\\,000$."
        }
       ],
       "ans": "$432\\,000$ baht"
      }
     ],
     "marks": 6
    },
    {
     "id": "b5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Same perimeter?",
     "stem": "Triangle $T$ has the corners $(0, 0)$, $(4, 2)$ and $(1, 8)$.\n\n[[plot -3 8 -1 10 | grid | step 1 1 | poly 0,0 4,2 1,8 | tag 0,0 sw (0, 0) | tag 4,2 e (4, 2) | tag 1,8 n (1, 8)]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the perimeter of $T$ to the nearest tenth.",
       "sol": [
        {
         "p": "All three sides are slanted. Keep each length as a root until the end."
        },
        {
         "w": "$\\sqrt{4^2 + 2^2} = \\sqrt{20}$",
         "r": "From $(0, 0)$ to $(4, 2)$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "differences $4$ and $2$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$\\sqrt{(-3)^2 + 6^2} = \\sqrt{45}$",
         "r": "From $(4, 2)$ to $(1, 8)$.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{1^2 + 8^2} = \\sqrt{65}$",
         "r": "From $(0, 0)$ to $(1, 8)$.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{20} + \\sqrt{45} + \\sqrt{65} \\approx 19.2$ units",
         "r": "Add with a calculator, then round.",
         "m": "A1",
         "rules": [
          [
           "Perimeter on a grid",
           "add the lengths of all the sides, with the distance formula for slanted sides",
           "$\\sqrt{20}$, $\\sqrt{45}$ and $\\sqrt{65}$"
          ]
         ],
         "y": "Going once around the shape passes each side once."
        },
        {
         "k": "The roots are close to $4.5$, $6.7$ and $8.1$, and these add to $19.3$."
        }
       ],
       "ans": "About $19.2$ units"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "An equilateral triangle has the same perimeter as $T$. Find the length of one side, to the nearest tenth.",
       "sol": [
        {
         "p": "Three equal sides make the perimeter, so divide by $3$."
        },
        {
         "w": "$\\dfrac{19.24}{3}$",
         "r": "Use the perimeter before rounding.",
         "m": "M1",
         "rules": [
          [
           "Triangle names",
           "by sides: equilateral, isosceles, scalene; by angles: acute, right, obtuse",
           "equilateral: all three sides are equal"
          ]
         ],
         "y": "One name says how many sides match and the other says how large the biggest angle is."
        },
        {
         "w": "$6.4$ units",
         "r": "Divide and round.",
         "m": "A1"
        },
        {
         "k": "Three sides of $6.4$ make $19.2$, the rounded perimeter from part (a)."
        }
       ],
       "ans": "$6.4$ units"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Kinds of angles, complements and supplements",
   "skills": "5.04, 5.05",
   "topic": "Angles",
   "uses": [
    "b1.2"
   ],
   "goal": "Classify an angle by its size, and use pairs that add to $90^\\circ$ or $180^\\circ$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p6-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which list has an acute angle, an obtuse angle and a straight angle, in that order?",
     "opts": [
      {
       "t": "$90^\\circ$, $135^\\circ$, $180^\\circ$",
       "fb": "An acute angle is less than $90^\\circ$.",
       "ok": false,
       "y": "Took a right angle for an acute angle."
      },
      {
       "t": "$105^\\circ$, $72^\\circ$, $180^\\circ$",
       "fb": "The first two are in the wrong order.",
       "ok": false,
       "y": "Mixed up acute and obtuse."
      },
      {
       "t": "$72^\\circ$, $105^\\circ$, $180^\\circ$",
       "fb": "Less than $90^\\circ$, more than $90^\\circ$, and half a turn.",
       "ok": true
      },
      {
       "t": "$72^\\circ$, $105^\\circ$, $90^\\circ$",
       "fb": "$90^\\circ$ is a right angle.",
       "ok": false,
       "y": "Mixed up right and straight."
      }
     ],
     "sol": [
      {
       "p": "Compare each size with $90^\\circ$ and $180^\\circ$."
      },
      {
       "w": "$72^\\circ < 90^\\circ$, $\\; 90^\\circ < 105^\\circ < 180^\\circ$, $\\; 180^\\circ$",
       "r": "Put each angle in its class.",
       "rules": [
        [
         "Classes of angles",
         "acute: less than $90^\\circ$; right: $90^\\circ$; obtuse: from $90^\\circ$ to $180^\\circ$; straight: $180^\\circ$",
         "$72^\\circ$, $105^\\circ$ and $180^\\circ$"
        ]
       ],
       "y": "A right angle is a quarter of a turn and a straight angle is half a turn, so they are the borders between the classes."
      },
      {
       "k": "Picture a square corner. $72^\\circ$ is narrower than it and $105^\\circ$ is wider."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p6-m2",
     "type": "mcq",
     "kind": "Supplement",
     "stem": "What is the supplement of a $37^\\circ$ angle?",
     "opts": [
      {
       "t": "$53^\\circ$",
       "fb": "That is the complement.",
       "ok": false,
       "y": "Used $90^\\circ$."
      },
      {
       "t": "$153^\\circ$",
       "fb": "Check the tens.",
       "ok": false,
       "y": "Slipped in the subtraction."
      },
      {
       "t": "$143^\\circ$",
       "fb": "$180 - 37 = 143$.",
       "ok": true
      },
      {
       "t": "$323^\\circ$",
       "fb": "That is what is left of a full turn.",
       "ok": false,
       "y": "Used $360^\\circ$."
      }
     ],
     "sol": [
      {
       "p": "Supplementary angles add to $180^\\circ$."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.396,1.805 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 2.396,1.805 37° | ang 0,0 2.396,1.805 -3,0 ?]]",
       "c": "Supplementary angles fit together to make a straight line."
      },
      {
       "w": "$180 - 37 = 143$",
       "r": "Subtract from a straight angle.",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "$37^\\circ$ and $143^\\circ$"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "k": "Adding $37$ back gives a straight line."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Two supplementary angles measure $(3x + 5)^\\circ$ and $(x + 15)^\\circ$. Which equation do you write?",
     "opts": [
      {
       "t": "$(3x + 5) + (x + 15) = 180$",
       "fb": "Supplementary angles add to $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$(3x + 5) + (x + 15) = 90$",
       "fb": "That is for complementary angles.",
       "ok": false,
       "y": "Mixed up the two words."
      },
      {
       "t": "$3x + 5 = x + 15$",
       "fb": "Nothing says that the angles are equal.",
       "ok": false,
       "y": "Used a rule for equal angles."
      },
      {
       "t": "$(3x + 5) + (x + 15) = 360$",
       "fb": "$360^\\circ$ is a full turn.",
       "ok": false,
       "y": "Used the wrong total."
      }
     ],
     "sol": [
      {
       "p": "The word \"supplementary\" gives the total. Set the sum equal to it."
      },
      {
       "w": "$(3x + 5) + (x + 15) = 180$",
       "r": "Write that the two sizes add to $180$.",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "$(3x + 5)^\\circ$ and $(x + 15)^\\circ$"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "k": "It gives $4x + 20 = 180$ and $x = 40$. The angles are $125^\\circ$ and $55^\\circ$, which add to $180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Name and find",
     "stem": "",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Are $71^\\circ$ and $109^\\circ$ complementary, supplementary or neither?",
       "sol": [
        {
         "p": "Add them."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 0.977,2.837 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 0.977,2.837 71° | ang 0,0 0.977,2.837 -3,0 109°]]",
         "c": "The two angles make a straight line."
        },
        {
         "w": "$71 + 109 = 180$, so supplementary",
         "r": "Name the pair from the sum.",
         "m": "A1",
         "rules": [
          [
           "Supplementary angles",
           "two angles that add to $180^\\circ$",
           "$71^\\circ$ and $109^\\circ$"
          ]
         ],
         "y": "Together they fill a straight angle."
        },
        {
         "k": "A straight line could be split into these two parts."
        }
       ],
       "ans": "Supplementary"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "An angle is $5$ times its complement. Find the angle.",
       "sol": [
        {
         "p": "Let $c$ be the complement, so the angle is $5c$."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 0.776,2.898 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 0.776,2.898 5c | ang 0,0 0.776,2.898 0,3 c | rt 0,0 3,0 0,3]]",
         "c": "Let $c$ be the complement. The angle is $5c$, and together they make a right angle."
        },
        {
         "w": "$c + 5c = 90$",
         "r": "Add the pair.",
         "m": "M1"
        },
        {
         "w": "$c = 15$, so the angle is $75^\\circ$",
         "r": "Solve and multiply by $5$.",
         "m": "A1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$c^\\circ$ and $5c^\\circ$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "k": "$75$ and $15$ fit, and $75 = 5 \\times 15$."
        }
       ],
       "ans": "$75^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve for the angles",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Two complementary angles measure $(4x - 3)^\\circ$ and $(2x + 9)^\\circ$. Find both angles.",
       "sol": [
        {
         "p": "\"Complementary\" gives a total of $90^\\circ$. Write an equation, solve it, then go back to the angles."
        },
        {
         "w": "$(4x - 3) + (2x + 9) = 90$",
         "r": "Add the two sizes.",
         "m": "M1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$(4x - 3)^\\circ$ and $(2x + 9)^\\circ$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "w": "$6x + 6 = 90$, so $x = 14$",
         "r": "Combine like terms and solve.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4x$ and $2x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$4(14) - 3 = 53^\\circ$ and $2(14) + 9 = 37^\\circ$",
         "r": "Put $x = 14$ into both expressions.",
         "m": "A1"
        },
        {
         "k": "The two angles, $53^\\circ$ and $37^\\circ$, fill a right angle exactly."
        }
       ],
       "ans": "$53^\\circ$ and $37^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Angle $P$ is $24^\\circ$ larger than its supplement. Find angle $P$.",
       "sol": [
        {
         "p": "Call the supplement $x$. Then write angle $P$ with $x$ and use the total."
        },
        {
         "w": "$x + (x + 24) = 180$",
         "r": "The two angles add to $180^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Supplementary angles",
           "two angles that add to $180^\\circ$",
           "$x^\\circ$ and $(x + 24)^\\circ$"
          ]
         ],
         "y": "Together they fill a straight angle."
        },
        {
         "w": "$2x = 156$, so $x = 78$",
         "r": "Subtract $24$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$P = 78 + 24 = 102^\\circ$",
         "r": "Go back to the angle that was asked for.",
         "m": "A1"
        },
        {
         "k": "$102 - 78 = 24$ and $102 + 78 = 180$."
        }
       ],
       "ans": "$102^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two conditions",
     "stem": "The supplement of an angle is $30^\\circ$ more than twice the angle.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the angle.",
       "sol": [
        {
         "p": "Let $a$ be the angle; its supplement is $180 - a$."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 1.928,2.298 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 1.928,2.298 a | ang 0,0 1.928,2.298 -3,0 2a + 30]]",
         "c": "Let $a$ be the angle. The angle and its supplement make a straight line."
        },
        {
         "w": "$180 - a = 2a + 30$",
         "r": "Write the sentence as an equation.",
         "m": "M1"
        },
        {
         "w": "$150 = 3a$",
         "r": "Collect like terms.",
         "m": "M1"
        },
        {
         "w": "$a = 50$",
         "r": "Divide by $3$.",
         "m": "A1",
         "rules": [
          [
           "Supplementary angles",
           "two angles that add to $180^\\circ$",
           "$a^\\circ$ and $(180 - a)^\\circ$"
          ]
         ],
         "y": "Together they fill a straight angle."
        },
        {
         "k": "The supplement is $130$, and $2 \\times 50 + 30 = 130$."
        }
       ],
       "ans": "$50^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the complement of this angle.",
       "sol": [
        {
         "p": "Take the angle from $90$."
        },
        {
         "w": "$90 - 50$",
         "r": "Subtract from a right angle.",
         "m": "M1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$50^\\circ$ and $40^\\circ$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "w": "$40^\\circ$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "$50$ and $40$ add to a right angle."
        }
       ],
       "ans": "$40^\\circ$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Adjacent angles, vertical angles and linear pairs",
   "skills": "5.06",
   "topic": "Angles",
   "uses": [
    6
   ],
   "goal": "Recognize pairs of angles at a crossing, and use them to find $x$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p7-m1",
     "type": "mcq",
     "kind": "Meaning",
     "stem": "Which description fits **adjacent** angles?",
     "opts": [
      {
       "t": "They add to $90^\\circ$",
       "fb": "That describes complementary angles.",
       "ok": false,
       "y": "Chose a sum instead of a position."
      },
      {
       "t": "They are opposite each other where two lines cross",
       "fb": "That describes vertical angles.",
       "ok": false,
       "y": "Mixed up the two names."
      },
      {
       "t": "They have equal size",
       "fb": "Neighbouring angles may differ.",
       "ok": false,
       "y": "Thought position forces equality."
      },
      {
       "t": "They share a vertex and one side and do not overlap",
       "fb": "They lie next to each other.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Adjacent is about position, not size."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.298,1.928 | arr 0,0 -0.261,2.989 | dot 0,0 | ang 0,0 3,0 2.298,1.928 A | ang 0,0 2.298,1.928 -0.261,2.989 B]]",
       "c": "Angles $A$ and $B$ share the corner and the middle ray."
      },
      {
       "w": "Common vertex and side, no overlap",
       "r": "Read the definition.",
       "rules": [
        [
         "Adjacent angles",
         "two angles that share a vertex and a side and do not overlap",
         "two angles side by side"
        ]
       ],
       "y": "They sit side by side."
      },
      {
       "k": "The two halves of a slice of pizza cut again are side by side."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p7-m2",
     "type": "mcq",
     "kind": "Neighbour",
     "stem": "Two lines cross. One angle is $64^\\circ$. Find $x$.\n\n[[geo auto | arr 0,0 2.95,0.52 | arr 0,0 0.83,2.88 | arr 0,0 -2.95,-0.52 | arr 0,0 -0.83,-2.88 | dot 0,0 | ang 0,0 2.95,0.52 0.83,2.88 64° | ang 0,0 0.83,2.88 -2.95,-0.52 x°]]",
     "opts": [
      {
       "t": "$26$",
       "fb": "The line makes $180^\\circ$, not $90^\\circ$.",
       "ok": false,
       "y": "Took the complement."
      },
      {
       "t": "$116$",
       "fb": "The two angles lie on a straight line.",
       "ok": true
      },
      {
       "t": "$64$",
       "fb": "That is the opposite angle, not the neighbour.",
       "ok": false,
       "y": "Used vertical angles."
      },
      {
       "t": "$296$",
       "fb": "That goes all the way round.",
       "ok": false,
       "y": "Subtracted from a full turn."
      }
     ],
     "sol": [
      {
       "p": "The two angles share a side and their other sides form a straight line."
      },
      {
       "w": "$x = 180 - 64 = 116$",
       "r": "Subtract from a straight angle.",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$64^\\circ$ and $x^\\circ$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The pair $64$ and $116$ completes a straight line."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p7-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two lines cross. Which statement is **false**?\n\n[[geo auto 260 170 | arr 0,0 3,0.5 | arr 0,0 -1.4,2.7 | arr 0,0 -3,-0.5 | arr 0,0 1.4,-2.7 | dot 0,0 | name 0.75,0.95 1 | name -1.25,0.7 2 | name -0.75,-0.95 3 | name 1.25,-0.7 4]]",
     "opts": [
      {
       "t": "$\\angle 1$ and $\\angle 4$ are adjacent",
       "fb": "They share a side and a vertex, so this is true.",
       "ok": false,
       "y": "Mixed up adjacent and opposite."
      },
      {
       "t": "$\\angle 2$ and $\\angle 4$ are equal",
       "fb": "They are opposite each other, so this is true.",
       "ok": false,
       "y": "Did not see that these two are vertical angles."
      },
      {
       "t": "$\\angle 1$ and $\\angle 2$ are vertical angles",
       "fb": "They are next to each other, so they are a linear pair.",
       "ok": true
      },
      {
       "t": "$\\angle 3$ and $\\angle 4$ add to $180^\\circ$",
       "fb": "They are a linear pair, so this is true.",
       "ok": false,
       "y": "Did not see the straight line."
      }
     ],
     "sol": [
      {
       "p": "Look at where each pair is: opposite each other, or side by side."
      },
      {
       "w": "$\\angle 1$ and $\\angle 2$ are side by side, and their outer sides make a line",
       "r": "Compare this pair with the words \"vertical angles\".",
       "rules": [
        [
         "Linear pair",
         "two adjacent angles whose outer sides make a line add to $180^\\circ$",
         "$\\angle 1$ and $\\angle 2$"
        ]
       ],
       "y": "Together they fill one side of a straight line."
      },
      {
       "k": "The vertical angles are $1$ and $3$, and $2$ and $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find x",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Two lines cross. Find $x$.\n\n[[geo auto | arr 0,0 2.9,0.78 | arr 0,0 -1.08,2.8 | arr 0,0 -2.9,-0.78 | arr 0,0 1.08,-2.8 | dot 0,0 | ang 0,0 2.9,0.78 -1.08,2.8 96° | ang 0,0 -2.9,-0.78 1.08,-2.8 3x°]]",
       "sol": [
        {
         "p": "The angles are opposite, so they are equal."
        },
        {
         "w": "$3x = 96$",
         "r": "Set the vertical angles equal.",
         "m": "M1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "the two opposite angles"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "w": "$x = 32$",
         "r": "Divide by $3$.",
         "m": "A1"
        },
        {
         "k": "$3 \\times 32$ gives back $96$."
        }
       ],
       "ans": "$x = 32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The angles below lie on a straight line. Find $x$.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 -2.36,1.85 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 -2.36,1.85 x° | ang 0,0 -2.36,1.85 -3,0 38°]]",
       "sol": [
        {
         "p": "A straight line measures $180^\\circ$."
        },
        {
         "w": "$x + 38 = 180$",
         "r": "Add the two neighbouring angles.",
         "m": "M1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "$x^\\circ$ and $38^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "w": "$x = 142$",
         "r": "Subtract $38$.",
         "m": "A1"
        },
        {
         "k": "The sum $142 + 38$ fills the line."
        }
       ],
       "ans": "$x = 142$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b5-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Inside a right angle",
     "stem": "The diagram shows two adjacent angles that make a right angle.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 2.46,1.72 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 2.46,1.72 35° | ang 0,0 2.46,1.72 0,3 (2x+15)° | rt 0,0 3,0 0,3]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "The two parts add to $90^\\circ$."
        },
        {
         "w": "$35 + (2x + 15) = 90$",
         "r": "Add the adjacent parts.",
         "m": "M1"
        },
        {
         "w": "$x = 20$",
         "r": "Solve $2x + 50 = 90$.",
         "m": "A1",
         "rules": [
          [
           "Complementary angles",
           "two angles that add to $90^\\circ$",
           "$35^\\circ$ and $(2x + 15)^\\circ$"
          ]
         ],
         "y": "Together they fill a right angle."
        },
        {
         "k": "With $x = 20$ the second part is $55^\\circ$, and $35 + 55 = 90$."
        }
       ],
       "ans": "$x = 20$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the size of the larger part?",
       "sol": [
        {
         "p": "Put $x$ back into the expression."
        },
        {
         "w": "$2(20) + 15 = 55^\\circ$",
         "r": "Put $x = 20$ into the expression.",
         "m": "A1"
        },
        {
         "k": "It is bigger than $35^\\circ$, as the diagram shows."
        }
       ],
       "ans": "$55^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b5-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Opposite expressions",
     "stem": "Two lines cross. Two vertical angles are marked.\n\n[[geo auto | arr 0,0 2.6,1.5 | arr 0,0 -0.1,3 | arr 0,0 -2.6,-1.5 | arr 0,0 0.1,-3 | dot 0,0 | ang 0,0 2.6,1.5 -0.1,3 (3x+8)° | ang 0,0 -2.6,-1.5 0.1,-3 (5x−28)°]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ and the size of each marked angle.",
       "sol": [
        {
         "p": "Vertical angles give one equation."
        },
        {
         "w": "$3x + 8 = 5x - 28$",
         "r": "Set the angles equal.",
         "m": "M1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "$(3x + 8)^\\circ$ and $(5x - 28)^\\circ$"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "w": "$x = 18$",
         "r": "Collect the terms.",
         "m": "M1"
        },
        {
         "w": "$62^\\circ$",
         "r": "Substitute into either expression.",
         "m": "A1"
        },
        {
         "k": "The other expression gives $5 \\times 18 - 28 = 62$ too."
        }
       ],
       "ans": "$x = 18$ and $62^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the other two angles at the crossing.",
       "sol": [
        {
         "p": "Each unmarked angle sits next to a marked one."
        },
        {
         "f": "[[geo auto 220 170 | arr 0,0 2.598,1.5 | arr 0,0 -0.105,2.998 | arr 0,0 -2.598,-1.5 | arr 0,0 0.105,-2.998 | dot 0,0 | ang 0,0 2.598,1.5 -0.105,2.998 62° | ang 0,0 -2.598,-1.5 0.105,-2.998 62° | ang 0,0 -0.105,2.998 -2.598,-1.5 ? | ang 0,0 0.105,-2.998 2.598,1.5 ?]]",
         "c": "Write in the angles that are known. Each other angle makes a straight line with one of them."
        },
        {
         "w": "$180 - 62 = 118$",
         "r": "Take $62$ from a straight angle.",
         "m": "M1"
        },
        {
         "w": "Both are $118^\\circ$",
         "r": "They are vertical to each other.",
         "m": "A1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "$62^\\circ$ and $118^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "k": "All four angles make $62 + 118 + 62 + 118 = 360$."
        }
       ],
       "ans": "$118^\\circ$ each"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Parallel, perpendicular and skew lines",
   "skills": "5.07",
   "topic": "Angles",
   "uses": [
    1,
    7
   ],
   "goal": "Name how two lines are related, and name pairs of angles made by a transversal.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which edge of the box is skew to $\\overline{AB}$?\n\n[[geo auto 300 210 | poly 0,0 5,0 5,3 0,3 | seg 5,0 7,1.6 | seg 7,1.6 7,4.6 | seg 7,4.6 5,3 | seg 7,4.6 2,4.6 | seg 2,4.6 0,3 | dash 0,0 2,1.6 | dash 2,1.6 7,1.6 | dash 2,1.6 2,4.6 | tag 0,0 sw A | tag 5,0 s B | tag 5,3 se C | tag 0,3 w D | tag 2,1.6 nw E | tag 7,1.6 e F | tag 7,4.6 ne G | tag 2,4.6 nw H]]",
     "opts": [
      {
       "t": "$\\overline{BC}$",
       "fb": "It meets $\\overline{AB}$ at $B$.",
       "ok": false,
       "y": "Took perpendicular lines for skew lines."
      },
      {
       "t": "$\\overline{AE}$",
       "fb": "It meets $\\overline{AB}$ at $A$.",
       "ok": false,
       "y": "Looked for a different direction only."
      },
      {
       "t": "$\\overline{HG}$",
       "fb": "It is parallel to $\\overline{AB}$.",
       "ok": false,
       "y": "Took \"never meets\" as enough for skew."
      },
      {
       "t": "$\\overline{FG}$",
       "fb": "It never meets line $AB$, and no flat surface holds both.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Skew lines do not meet and are not parallel. Cross out the edges that meet $AB$ or go the same way."
      },
      {
       "w": "$\\overline{BC}$ and $\\overline{AE}$ meet $\\overline{AB}$",
       "r": "Cross out the edges that share a corner with it."
      },
      {
       "w": "$\\overline{HG}$ goes the same way as $\\overline{AB}$",
       "r": "Cross out the parallel edge.",
       "rules": [
        [
         "Parallel, perpendicular and skew",
         "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
         "$\\overline{FG}$ is the edge that is left"
        ]
       ],
       "y": "Lines that never meet are parallel only if some flat surface holds both of them."
      },
      {
       "k": "$\\overline{AB}$ goes left to right on the bottom, and $\\overline{FG}$ goes up at the back. They can never touch."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p8-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Angles $3$ and $6$ are\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "opts": [
      {
       "t": "alternate exterior angles",
       "fb": "Those are outside the two lines, such as $2$ and $7$.",
       "ok": false,
       "y": "Mixed up inside and outside."
      },
      {
       "t": "same-side interior angles",
       "fb": "Those are on one side of the transversal, such as $3$ and $5$.",
       "ok": false,
       "y": "Did not check the sides."
      },
      {
       "t": "alternate interior angles",
       "fb": "They are between the lines, on opposite sides of the transversal.",
       "ok": true
      },
      {
       "t": "corresponding angles",
       "fb": "Those have the same position, such as $3$ and $7$.",
       "ok": false,
       "y": "Mixed up the names of the pairs."
      }
     ],
     "sol": [
      {
       "p": "Answer two questions: are they between the lines, and are they on the same side of the transversal?"
      },
      {
       "w": "Both are between $r$ and $s$, so they are interior",
       "r": "Check the position between the lines."
      },
      {
       "w": "$3$ is on the left of the transversal and $6$ is on the right, so they are alternate",
       "r": "Check the sides.",
       "rules": [
        [
         "Names of angle pairs",
         "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
         "$\\angle 3$ and $\\angle 6$"
        ]
       ],
       "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
      },
      {
       "k": "The other pair with this name is $4$ and $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says, \"Two lines that never meet are always parallel.\" When is this wrong?",
     "opts": [
      {
       "t": "When the lines are perpendicular",
       "fb": "Perpendicular lines meet.",
       "ok": false,
       "y": "Chose lines that do meet."
      },
      {
       "t": "When the lines are very long",
       "fb": "Every line goes on forever.",
       "ok": false,
       "y": "Thought of segments."
      },
      {
       "t": "When the lines are not in the same plane",
       "fb": "Then they are skew.",
       "ok": true
      },
      {
       "t": "It is never wrong",
       "fb": "It is true only inside one plane.",
       "ok": false,
       "y": "Thought of lines on paper only."
      }
     ],
     "sol": [
      {
       "p": "On a sheet of paper the student is right. Think about lines in space."
      },
      {
       "w": "A line on the floor and a line on the ceiling can point in different directions",
       "r": "Find two lines that never meet and are not parallel.",
       "rules": [
        [
         "Parallel, perpendicular and skew",
         "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
         "not in one plane, so skew"
        ]
       ],
       "y": "Lines that never meet are parallel only if some flat surface holds both of them."
      },
      {
       "k": "A road and a bridge that crosses above it never meet, but nobody would call them parallel."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Edges of a box",
     "stem": "The figure shows a box.\n\n[[geo auto 300 210 | poly 0,0 4,0 4,3.4 0,3.4 | seg 4,0 6.6,1.5 | seg 6.6,1.5 6.6,4.9 | seg 6.6,4.9 4,3.4 | seg 6.6,4.9 2.6,4.9 | seg 2.6,4.9 0,3.4 | dash 0,0 2.6,1.5 | dash 2.6,1.5 6.6,1.5 | dash 2.6,1.5 2.6,4.9 | tag 0,0 sw P | tag 4,0 s Q | tag 4,3.4 se R | tag 0,3.4 w S | tag 2.6,1.5 nw T | tag 6.6,1.5 e U | tag 6.6,4.9 ne V | tag 2.6,4.9 nw W]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Name an edge that is parallel to $\\overline{PS}$, one that is perpendicular to it, and one that is skew to it.",
       "sol": [
        {
         "p": "$\\overline{PS}$ goes straight up. Look for an edge that goes the same way, one that meets it, and one that does neither."
        },
        {
         "w": "Parallel: $\\overline{QR}$",
         "r": "$\\overline{TW}$ and $\\overline{UV}$ are also right.",
         "m": "A1"
        },
        {
         "w": "Perpendicular: $\\overline{PQ}$",
         "r": "It meets $\\overline{PS}$ at $P$. $\\overline{PT}$, $\\overline{SR}$ and $\\overline{SW}$ are also right.",
         "m": "A1"
        },
        {
         "w": "Skew: $\\overline{TU}$",
         "r": "$\\overline{QU}$, $\\overline{WV}$ and $\\overline{RV}$ are also right.",
         "m": "A1",
         "rules": [
          [
           "Parallel, perpendicular and skew",
           "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
           "compare each edge with $\\overline{PS}$"
          ]
         ],
         "y": "Lines that never meet are parallel only if some flat surface holds both of them."
        },
        {
         "k": "Count all the edges: $3$ parallel, $4$ perpendicular and $4$ skew, with $\\overline{PS}$ itself, make $12$."
        }
       ],
       "ans": "For example $\\overline{QR}$, $\\overline{PQ}$ and $\\overline{TU}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Name a face that is parallel to face $PQRS$.",
       "sol": [
        {
         "p": "Look for the flat surface that never meets the front."
        },
        {
         "w": "Face $TUVW$",
         "r": "It is the back of the box.",
         "m": "A1",
         "rules": [
          [
           "Parallel, perpendicular and skew",
           "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
           "the front and the back never meet"
          ]
         ],
         "y": "Lines that never meet are parallel only if some flat surface holds both of them."
        },
        {
         "k": "Every other face shares an edge with the front."
        }
       ],
       "ans": "Face $TUVW$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b5-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Name the pairs",
     "stem": "A transversal crosses the lines $m$ and $n$, which are **not** parallel.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.1 5,2.1 | seg -5,-1.2 5,-2 | seg 2.4,-4 -2.4,4 | name -1.7,2 1 | name -0.1,2.2 2 | name -1.9,0.9 3 | name -0.1,1 4 | name 0.2,-1.1 5 | name 1.9,-1.2 6 | name 0.4,-2.3 7 | name 2.1,-2.3 8 | name 5.4,2.1 m | name 5.4,-2 n]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Name one pair of each kind: corresponding, alternate interior, alternate exterior and same-side interior angles.",
       "sol": [
        {
         "p": "Angles $3$, $4$, $5$ and $6$ are between the lines. Use the side of the transversal to finish each name."
        },
        {
         "w": "Corresponding: $1$ and $5$",
         "r": "Both are above their line, on the left of the transversal.",
         "m": "A1"
        },
        {
         "w": "Alternate interior: $3$ and $6$",
         "r": "Between the lines, on opposite sides.",
         "m": "A1"
        },
        {
         "w": "Alternate exterior: $1$ and $8$",
         "r": "Outside the lines, on opposite sides.",
         "m": "A1"
        },
        {
         "w": "Same-side interior: $3$ and $5$",
         "r": "Between the lines, on the left. These are also called consecutive interior angles.",
         "m": "A1",
         "rules": [
          [
           "Names of angle pairs",
           "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
           "$1$ to $8$ in the figure"
          ]
         ],
         "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
        },
        {
         "k": "Other right answers: $2$ and $6$, $3$ and $7$, $4$ and $8$; $4$ and $5$; $2$ and $7$; $4$ and $6$."
        }
       ],
       "ans": "$1$ and $5$; $\\; 3$ and $6$; $\\; 1$ and $8$; $\\; 3$ and $5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Are your corresponding angles equal? Explain.",
       "sol": [
        {
         "p": "The names only describe positions. Look at what is needed for equal sizes."
        },
        {
         "w": "No, because $m$ and $n$ are not parallel",
         "r": "Equal corresponding angles need parallel lines.",
         "m": "R1",
         "rules": [
          [
           "Corresponding angles",
           "parallel lines make equal angles in matching positions",
           "needs parallel lines"
          ]
         ],
         "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
        },
        {
         "k": "The two lines lean in different directions, so the transversal meets them at different angles."
        }
       ],
       "ans": "No, the lines are not parallel"
      }
     ],
     "marks": 5
    },
    {
     "id": "b5-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A tent",
     "stem": "A tent has two triangular ends and three sides that are rectangles. The bottom is on the ground.\n\n[[geo auto 320 190 | poly 0,0 4,0 2,3.4 | seg 4,0 9,1.6 | seg 9,1.6 7,5 | seg 7,5 2,3.4 | dash 0,0 5,1.6 | dash 5,1.6 9,1.6 | dash 5,1.6 7,5 | tag 0,0 sw A | tag 4,0 s B | tag 2,3.4 nw C | tag 5,1.6 n D | tag 9,1.6 e E | tag 7,5 n F]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name all the edges that are parallel to $\\overline{CF}$.",
       "sol": [
        {
         "p": "$\\overline{CF}$ is the top edge. The rectangles have opposite sides that are parallel."
        },
        {
         "w": "$\\overline{AD}$",
         "r": "It is opposite $\\overline{CF}$ in the rectangle $ADFC$.",
         "m": "A1"
        },
        {
         "w": "$\\overline{BE}$",
         "r": "It is opposite $\\overline{CF}$ in the rectangle $BEFC$.",
         "m": "A1",
         "rules": [
          [
           "Parallel, perpendicular and skew",
           "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
           "same plane, never meet"
          ]
         ],
         "y": "Lines that never meet are parallel only if some flat surface holds both of them."
        },
        {
         "k": "In the bottom rectangle $\\overline{AD}$ and $\\overline{BE}$ are opposite each other, so all three go the same way."
        }
       ],
       "ans": "$\\overline{AD}$ and $\\overline{BE}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Name all the edges that are skew to $\\overline{CF}$, and explain how you know.",
       "sol": [
        {
         "p": "Remove the edges that meet $\\overline{CF}$ and the edges that are parallel to it."
        },
        {
         "w": "$\\overline{AC}$, $\\overline{BC}$, $\\overline{DF}$ and $\\overline{EF}$ meet it",
         "r": "These share $C$ or $F$.",
         "m": "M1"
        },
        {
         "w": "$\\overline{AB}$ and $\\overline{DE}$ are left",
         "r": "The parallel edges are from part (a).",
         "m": "A1"
        },
        {
         "w": "They never meet $\\overline{CF}$ and are not parallel to it",
         "r": "State both conditions for skew lines.",
         "m": "R1",
         "rules": [
          [
           "Parallel, perpendicular and skew",
           "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
           "not in one plane, never meet"
          ]
         ],
         "y": "Lines that never meet are parallel only if some flat surface holds both of them."
        },
        {
         "k": "The tent has $9$ edges: $\\overline{CF}$, $2$ parallel, $4$ that meet it and $2$ skew."
        }
       ],
       "ans": "$\\overline{AB}$ and $\\overline{DE}$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Angles with parallel lines",
   "skills": "Parallel lines and transversals",
   "topic": "Angles",
   "uses": [
    7,
    8
   ],
   "goal": "Use the angle facts for parallel lines to find sizes and to solve for $x$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p9-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "When two parallel lines are cut by a transversal, corresponding angles are\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 0,4 10,4 | seg 1,-2.5 8.5,6.875 | para 7,0 10,0 | para 8,4 10,4 | ang 6.2,4 10,4 8.5,6.875 1 | ang 3,0 10,0 6.2,4 2]]",
     "opts": [
      {
       "t": "never equal",
       "fb": "With parallel lines they are always equal.",
       "ok": false,
       "y": "Thought the two crossings have to differ."
      },
      {
       "t": "complementary",
       "fb": "They do not have to add to $90^\\circ$.",
       "ok": false,
       "y": "Expected the two angles to make a right angle."
      },
      {
       "t": "supplementary",
       "fb": "That is true for same-side interior angles.",
       "ok": false,
       "y": "Used the fact for angles between the lines on one side."
      },
      {
       "t": "equal",
       "fb": "They sit in matching positions at the two crossings.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The crossing line meets both parallel lines at the same slant, so the two crossings look identical."
      },
      {
       "w": "Matching positions give equal angles",
       "r": "Recall what parallel lines do to matching angles.",
       "rules": [
        [
         "Corresponding angles",
         "parallel lines make equal angles in matching positions",
         "angles $1$ and $2$ are in matching positions"
        ]
       ],
       "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
      },
      {
       "k": "Slide the lower line up onto the upper one and angle $2$ lands on angle $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Lines $r$ and $s$ are parallel.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]\n\nWhich angle is an alternate interior angle with $\\angle 3$?",
     "opts": [
      {
       "t": "$\\angle 5$",
       "fb": "This is on the same side as $\\angle 3$.",
       "ok": false,
       "y": "Chose an angle on the same side of the slanted line."
      },
      {
       "t": "$\\angle 6$",
       "fb": "It is between the lines on the other side of the transversal.",
       "ok": true
      },
      {
       "t": "$\\angle 7$",
       "fb": "This corresponds to $\\angle 3$.",
       "ok": false,
       "y": "Chose the angle in the matching position."
      },
      {
       "t": "$\\angle 2$",
       "fb": "This is at the same crossing.",
       "ok": false,
       "y": "Stayed at the first crossing."
      }
     ],
     "sol": [
      {
       "p": "Apply two tests: alternate means on opposite sides of the slanted line, and interior means between $r$ and $s$."
      },
      {
       "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -2.107,-2.9 2.107,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1.162,1.6 -4.5,1.6 -2.107,-2.9 ∠3 | ang -1.162,-1.6 4.5,-1.6 2.107,2.9 ∠6]]",
       "c": ""
      },
      {
       "w": "Inside the parallel lines, on opposite sides",
       "r": "Use the meaning of alternate interior."
      },
      {
       "w": "$\\angle 6$",
       "r": "Angle $3$ is left of the slanted line, so its partner is right of it and between the lines.",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "$\\angle 3 = \\angle 6$ because $r \\parallel s$"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "k": "Trace the Z shape: it holds $\\angle 3$ in one corner and $\\angle 6$ in the other."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says any two angles formed by a transversal are either equal or add to $180^\\circ$, even when the lines are not parallel. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Without parallel lines the two crossings are independent.",
       "ok": false,
       "y": "Carried the parallel line facts over to lines that are not parallel."
      },
      {
       "t": "Only angles at the same crossing are sure to be related",
       "fb": "The rules linking the two crossings need parallel lines.",
       "ok": true
      },
      {
       "t": "They always add to $90^\\circ$",
       "fb": "No rule gives this.",
       "ok": false,
       "y": "Named a total that no crossing gives."
      },
      {
       "t": "They are always equal",
       "fb": "Vertical angles are equal but others are not.",
       "ok": false,
       "y": "Took the pairs at one crossing to stand for every pair."
      }
     ],
     "sol": [
      {
       "p": "Ask which facts come from a single crossing, and which need the two lines to be parallel."
      },
      {
       "f": "[[geo auto 260 170 | seg 0,0 10,0 | seg 0,3 10,5 | seg 1,-2.5 8.5,6.875 | ang 6.65,4.33 10,5 8.5,6.875 1 | ang 3,0 10,0 6.2,4 2]]",
       "c": "These lines are not parallel, so angles 1 and 2 are not equal, and they do not add to 180° either."
      },
      {
       "w": "Facts linking the two crossings need parallel lines",
       "r": "Check the condition first.",
       "rules": [
        [
         "Corresponding angles",
         "parallel lines make equal angles in matching positions",
         "equal only when the lines are parallel"
        ]
       ],
       "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
      },
      {
       "k": "At one crossing, vertical angles stay equal however the lines are tilted."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One crossing",
     "stem": "Lines $r$ and $s$ are parallel and $\\angle 2 = 56^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\angle 1$ and $\\angle 3$.",
       "sol": [
        {
         "p": "Angles $1$ and $2$ sit side by side on line $r$. Angle $3$ is straight across the crossing from angle $2$."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.956,-2.9 1.956,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1.079,1.6 4.5,1.6 1.956,2.9 56° | ang 1.079,1.6 -4.5,1.6 1.956,2.9 ∠1 | ang 1.079,1.6 -4.5,1.6 -1.956,-2.9 ∠3]]",
         "c": "Mark the known angle. Angle $1$ makes a straight line with it and angle $3$ is vertically opposite."
        },
        {
         "w": "$\\angle 1 = 180 - 56 = 124^\\circ$",
         "r": "Angles $1$ and $2$ make a straight line.",
         "m": "A1",
         "rules": [
          [
           "Angles on a straight line",
           "angles side by side on a straight line add to $180^\\circ$",
           "$\\angle 1 + \\angle 2 = 180^\\circ$"
          ]
         ],
         "y": "A straight line is half of a full turn of $360^\\circ$."
        },
        {
         "w": "$\\angle 3 = 56^\\circ$",
         "r": "Angle $3$ is opposite angle $2$.",
         "m": "A1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "$\\angle 3 = \\angle 2$"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "k": "Angles $1$ and $3$ share a straight line too: $124 + 56 = 180$."
        }
       ],
       "ans": "$124^\\circ$ and $56^\\circ$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $\\angle 6$ and give the reason.",
       "sol": [
        {
         "p": "Angle $6$ is at the lower crossing, in the same position as angle $2$."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.956,-2.9 1.956,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1.079,1.6 4.5,1.6 1.956,2.9 56° | ang -1.079,-1.6 4.5,-1.6 1.956,2.9 ∠6]]",
         "c": "The two angles are in matching positions."
        },
        {
         "w": "$\\angle 6 = 56^\\circ$, corresponding to $\\angle 2$",
         "r": "Carry angle $2$ down to the other crossing.",
         "m": "A1",
         "rules": [
          [
           "Corresponding angles",
           "parallel lines make equal angles in matching positions",
           "both are at the upper right"
          ]
         ],
         "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
        },
        {
         "k": "Angle $6$ is also the alternate partner of $\\angle 3$, which is $56^\\circ$."
        }
       ],
       "ans": "$56^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b5-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve for x",
     "stem": "Lines $r$ and $s$ are parallel. $\\angle 3 = (2x + 10)^\\circ$ and $\\angle 6 = (3x - 14)^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ and $\\angle 3$.",
       "sol": [
        {
         "p": "Name the pair first: angles $3$ and $6$ are alternate interior angles, so their expressions are equal."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.812,-2.9 1.812,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 1,1.6 -4.5,1.6 -1.812,-2.9 (2x + 10)° | ang -1,-1.6 4.5,-1.6 1.812,2.9 (3x − 14)°]]",
         "c": "These are alternate interior angles, so they are equal."
        },
        {
         "w": "$2x + 10 = 3x - 14$",
         "r": "Set the two expressions equal.",
         "m": "M1",
         "rules": [
          [
           "Alternate angles",
           "a line crossing two parallel lines makes equal alternate angles",
           "$\\angle 3 = \\angle 6$"
          ]
         ],
         "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
        },
        {
         "w": "$x = 24$",
         "r": "Subtract $2x$ and add $14$.",
         "m": "A1"
        },
        {
         "w": "$\\angle 3 = 58^\\circ$",
         "r": "Put $x = 24$ into $2x + 10$.",
         "m": "A1"
        },
        {
         "k": "The other expression agrees: $3(24) - 14 = 58$."
        }
       ],
       "ans": "$x = 24$, $58^\\circ$"
      }
     ],
     "marks": 3
    },
    {
     "id": "b5-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Same side",
     "stem": "Lines $r$ and $s$ are parallel. $\\angle 4 = (8y)^\\circ$ and $\\angle 6 = (5y - 2)^\\circ$.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $y$.",
       "sol": [
        {
         "p": "Decide whether the pair is equal or adds to $180^\\circ$. Both angles are between the lines on the same side."
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.172,-2.9 1.172,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 0.646,1.6 4.5,1.6 -1.172,-2.9 (8y)° | ang -0.646,-1.6 4.5,-1.6 1.172,2.9 (5y − 2)°]]",
         "c": ""
        },
        {
         "w": "$\\angle 4$ and $\\angle 6$ are same-side interior angles, so they add to $180^\\circ$",
         "r": "Name the pair first.",
         "m": "R1",
         "rules": [
          [
           "Same-side interior angles",
           "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
           "$\\angle 4$ and $\\angle 6$"
          ]
         ],
         "y": "One of them equals an angle that makes a straight line with the other."
        },
        {
         "w": "$8y + 5y - 2 = 180$",
         "r": "Write the equation.",
         "m": "M1"
        },
        {
         "w": "$y = 14$",
         "r": "Add $2$, then divide by $13$.",
         "m": "A1"
        },
        {
         "k": "The angles come to $112^\\circ$ and $68^\\circ$, which total $180^\\circ$."
        }
       ],
       "ans": "$y = 14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\angle 1$.",
       "sol": [
        {
         "p": "Angles $1$ and $4$ are straight across a crossing from each other."
        },
        {
         "w": "$\\angle 4 = 112^\\circ$",
         "r": "Put $y = 14$ into $8y$.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.172,-2.9 1.172,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 0.646,1.6 4.5,1.6 -1.172,-2.9 112° | ang 0.646,1.6 -4.5,1.6 1.172,2.9 ∠1]]",
         "c": "Angles $1$ and $4$ are vertically opposite."
        },
        {
         "w": "$\\angle 1 = 112^\\circ$",
         "r": "Angle $1$ is opposite angle $4$.",
         "m": "A1",
         "rules": [
          [
           "Vertical angles",
           "the opposite angles at a crossing are equal",
           "$\\angle 1 = \\angle 4$"
          ]
         ],
         "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
        },
        {
         "k": "Then $\\angle 2 = 68^\\circ$, which matches $\\angle 6$ as corresponding angles should."
        }
       ],
       "ans": "$112^\\circ$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Showing that lines are parallel",
   "skills": "Showing that lines are parallel",
   "topic": "Angles",
   "uses": [
    9
   ],
   "goal": "Use angles to decide if two lines are parallel, and find the value of $x$ that makes them parallel.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b5-p10-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two lines are cut by a third line. The same-side interior angles are $p = (2x + 20)^\\circ$ and $q = (3x + 10)^\\circ$. For which value of $x$ are the two lines parallel?\n\n[[geo auto 260 180 | seg 0,0 10,0 | seg 0,4 10,4 | seg 4.336,-1.5 5.57,5.5 | ang 5.305,4 0,4 4.6,0 p | ang 4.6,0 5.305,4 0,0 q]]",
     "opts": [
      {
       "t": "$12$",
       "fb": "This makes the sum $90^\\circ$.",
       "ok": false,
       "y": "Used complementary angles."
      },
      {
       "t": "$30$",
       "fb": "The angles are $100^\\circ$ and $80^\\circ$, and they make $180^\\circ$.",
       "ok": true
      },
      {
       "t": "$10$",
       "fb": "This makes the two angles equal.",
       "ok": false,
       "y": "Used the rule for alternate angles."
      },
      {
       "t": "$66$",
       "fb": "This makes the sum $360^\\circ$.",
       "ok": false,
       "y": "Used a full turn."
      }
     ],
     "sol": [
      {
       "p": "Same-side interior angles are supplementary when the lines are parallel."
      },
      {
       "w": "$3x + 10 + 2x + 20 = 180$",
       "r": "Add the two angles.",
       "rules": [
        [
         "Same-side interior angles",
         "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
         "the sum is $180^\\circ$"
        ]
       ],
       "y": "One of them equals an angle that makes a straight line with the other."
      },
      {
       "w": "$5x = 150$, so $x = 30$",
       "r": "Subtract $30$, then divide by $5$."
      },
      {
       "k": "$3 \\times 30 + 10 = 100$ and $2 \\times 30 + 20 = 80$, with the sum $180$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p10-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Two lines are cut by a transversal. Which fact shows that the lines are parallel?",
     "opts": [
      {
       "t": "Two angles of a linear pair are $71^\\circ$ and $109^\\circ$",
       "fb": "A linear pair always adds to $180^\\circ$.",
       "ok": false,
       "y": "Used a fact that is true for any two lines."
      },
      {
       "t": "Two same-side interior angles are both $71^\\circ$",
       "fb": "They would need to add to $180^\\circ$, and $71 + 71 = 142$.",
       "ok": false,
       "y": "Thought that every pair must be equal."
      },
      {
       "t": "Two vertical angles are both $71^\\circ$",
       "fb": "Vertical angles are always equal.",
       "ok": false,
       "y": "Used a fact that is true for any two lines."
      },
      {
       "t": "Two corresponding angles are both $71^\\circ$",
       "fb": "Equal corresponding angles mean parallel lines.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "You need angles at both crossings. A fact about one crossing tells you nothing about the other line."
      },
      {
       "w": "Corresponding angles are at different crossings",
       "r": "Remove the options that use only one crossing."
      },
      {
       "w": "$71^\\circ = 71^\\circ$, so the lines are parallel",
       "r": "Compare the sizes.",
       "rules": [
        [
         "Showing that lines are parallel",
         "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
         "equal corresponding angles"
        ]
       ],
       "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
      },
      {
       "k": "$71 + 71$ is not $180$, so the last option would show that the lines are not parallel."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p10-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Point $P$ is above line $k$. Which segment shows the distance from $P$ to the line?\n\n[[geo auto 320 170 | arr 5,0 0,0 | arr 5,0 10,0 | seg 4,4 1.5,0 | seg 4,4 4,0 | seg 4,4 6,0 | seg 4,4 8.6,0 | rt 4,0 8.6,0 4,4 | dot 4,4 | dot 1.5,0 | dot 4,0 | dot 6,0 | dot 8.6,0 | tag 4,4 n P | tag 1.5,0 s A | tag 4,0 s B | tag 6,0 s C | tag 8.6,0 s D | name 10.4,0 k]]",
     "opts": [
      {
       "t": "$\\overline{PA}$",
       "fb": "It is slanted, so it is longer than $\\overline{PB}$.",
       "ok": false,
       "y": "Chose any segment to the line."
      },
      {
       "t": "$\\overline{PD}$",
       "fb": "This is the longest of the four.",
       "ok": false,
       "y": "Chose the longest segment."
      },
      {
       "t": "$\\overline{PC}$",
       "fb": "It is slanted, so it is longer than $\\overline{PB}$.",
       "ok": false,
       "y": "Chose the point nearest the middle of the line."
      },
      {
       "t": "$\\overline{PB}$",
       "fb": "It is perpendicular to the line, so it is the shortest.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Distance\" means the shortest way. Look for the segment that meets the line at a right angle."
      },
      {
       "w": "$\\overline{PB}$ has the right angle mark",
       "r": "Find the perpendicular segment.",
       "rules": [
        [
         "Distance from a point to a line",
         "the length of the perpendicular segment from the point to the line",
         "$\\overline{PB}$ is perpendicular to $k$"
        ]
       ],
       "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
      },
      {
       "k": "Every other segment is the longest side of a right triangle with $\\overline{PB}$ as one side, so it is longer."
      }
     ],
     "marks": 1
    },
    {
     "id": "b5-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Parallel or not?",
     "stem": "Decide if the lines $r$ and $s$ are parallel. Give a reason.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.9 2 | name 0.3,0.8 3 | name 1.8,0.8 4 | name -1.8,-1.1 5 | name -0.2,-1.1 6 | name -1.9,-2.2 7 | name -0.4,-2.2 8 | name 5.4,1.4 r | name 5.4,-1.6 s]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\angle 4 = 127^\\circ$ and $\\angle 5 = 127^\\circ$",
       "sol": [
        {
         "p": "Name the pair first. Then recall what is true for that pair when lines are parallel."
        },
        {
         "w": "$4$ and $5$ are alternate interior angles",
         "r": "Between the lines, on opposite sides.",
         "m": "M1",
         "rules": [
          [
           "Names of angle pairs",
           "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
           "$\\angle 4$ and $\\angle 5$"
          ]
         ],
         "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
        },
        {
         "w": "They are equal, so $r$ and $s$ are parallel",
         "r": "Use the rule for alternate angles.",
         "m": "R1",
         "rules": [
          [
           "Showing that lines are parallel",
           "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
           "$127^\\circ = 127^\\circ$"
          ]
         ],
         "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
        },
        {
         "k": "Then $\\angle 3 = 180^\\circ - 127^\\circ = 53^\\circ$, and $\\angle 3 + \\angle 5 = 180^\\circ$, which also fits parallel lines."
        }
       ],
       "ans": "Parallel: the alternate interior angles are equal"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\angle 4 = 126^\\circ$ and $\\angle 6 = 58^\\circ$",
       "sol": [
        {
         "p": "These are on the same side, between the lines. Check their sum."
        },
        {
         "w": "$126 + 58 = 184$",
         "r": "Same-side interior angles should add to $180^\\circ$.",
         "m": "M1",
         "rules": [
          [
           "Names of angle pairs",
           "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
           "$\\angle 4$ and $\\angle 6$"
          ]
         ],
         "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
        },
        {
         "w": "They do not add to $180^\\circ$, so the lines are not parallel",
         "r": "Compare with $180$.",
         "m": "R1",
         "rules": [
          [
           "Showing that lines are parallel",
           "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
           "the sum is $184^\\circ$"
          ]
         ],
         "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
        },
        {
         "k": "For parallel lines $\\angle 6$ would need to be $180^\\circ - 126^\\circ = 54^\\circ$."
        }
       ],
       "ans": "Not parallel: the sum is $184^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b5-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Make them parallel",
     "stem": "Find the value of $x$ that makes the two lines parallel.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "[[geo auto 280 180 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.2,-2.2 6.7,6.2 | ang 5.521,4 10,4 6.7,6.2 (3x + 7)° | ang 3.379,0 10,0 5.521,4 (5x − 29)°]]",
       "sol": [
        {
         "p": "The two angles have the same position at each crossing, so they are corresponding angles."
        },
        {
         "w": "$3x + 7 = 5x - 29$",
         "r": "The lines are parallel when these angles are equal.",
         "m": "M1",
         "rules": [
          [
           "Showing that lines are parallel",
           "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
           "corresponding angles $(3x + 7)^\\circ$ and $(5x - 29)^\\circ$"
          ]
         ],
         "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
        },
        {
         "w": "$36 = 2x$",
         "r": "Subtract $3x$ and add $29$.",
         "m": "M1",
         "rules": [
          [
           "Balancing an equation",
           "if $a = b$, then $a + c = b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "A balance stays level when the same weight is added to or taken from both sides."
        },
        {
         "w": "$x = 18$",
         "r": "Divide by $2$.",
         "m": "A1"
        },
        {
         "k": "Both angles are $61^\\circ$: $3(18) + 7 = 61$ and $5(18) - 29 = 61$."
        }
       ],
       "ans": "$x = 18$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "[[geo auto 320 250 | seg 0,0 10,0 | seg 0,6 10,6 | seg 7.1,-2.2 3.9,7.8 | ang 4.476,6 6.396,0 10,6 (2x + 14)° | ang 6.396,0 10,0 4.476,6 (3x + 26)°]]",
       "sol": [
        {
         "p": "The two angles are between the lines, on the same side. They need to add to $180^\\circ$."
        },
        {
         "w": "$(2x + 14) + (3x + 26) = 180$",
         "r": "Add the same-side interior angles.",
         "m": "M1",
         "rules": [
          [
           "Showing that lines are parallel",
           "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
           "same-side interior angles $(2x + 14)^\\circ$ and $(3x + 26)^\\circ$"
          ]
         ],
         "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
        },
        {
         "w": "$5x + 40 = 180$",
         "r": "Combine like terms.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$2x$ and $3x$, $14$ and $26$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$x = 28$",
         "r": "Subtract $40$, then divide by $5$.",
         "m": "A1"
        },
        {
         "k": "The angles are $70^\\circ$ and $110^\\circ$, and $70 + 110 = 180$."
        }
       ],
       "ans": "$x = 28$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b5-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three shelves",
     "stem": "A carpenter attaches three shelves to a straight board. The angles between the board and the shelves are shown.\n\n[[geo auto 260 240 | seg 0,0 8,0 | seg 0,3 8,3 | seg 0,6 8,6 | seg 1.6,-1.6 5.8,7.6 | ang 5.07,6 8,6 5.8,7.6 65° | ang 3.7,3 8,3 5.07,6 (4y + 9)° | ang 2.33,0 3.7,3 0,0 (7y + 17)° | name 8.5,6 A | name 8.5,3 B | name 8.5,0 C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $y$ so that shelves $A$ and $B$ are parallel.",
       "sol": [
        {
         "p": "The angles at $A$ and at $B$ are in the same position, so they are corresponding angles."
        },
        {
         "w": "$4y + 9 = 65$",
         "r": "Set the corresponding angles equal.",
         "m": "M1",
         "rules": [
          [
           "Showing that lines are parallel",
           "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
           "corresponding angles $(4y + 9)^\\circ$ and $65^\\circ$"
          ]
         ],
         "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
        },
        {
         "w": "$y = 14$",
         "r": "Subtract $9$, then divide by $4$.",
         "m": "A1"
        },
        {
         "k": "With $y = 14$ the angle at $B$ is $65^\\circ$, the same as at $A$."
        }
       ],
       "ans": "$y = 14$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The carpenter uses $y = 14$. Is shelf $C$ parallel to shelf $B$? Explain.",
       "sol": [
        {
         "p": "Find the angle at $C$. It is on the other side of the board, so compare it with the angle that belongs next to it."
        },
        {
         "w": "$7(14) + 17 = 115$",
         "r": "Put $y = 14$ into the expression at $C$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y = 14$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$180^\\circ - 115^\\circ = 65^\\circ$",
         "r": "Find the angle on the right side of the board at $C$.",
         "m": "M1",
         "rules": [
          [
           "Linear pair",
           "two adjacent angles whose outer sides make a line add to $180^\\circ$",
           "the two angles above shelf $C$"
          ]
         ],
         "y": "Together they fill one side of a straight line."
        },
        {
         "w": "Yes: the corresponding angles at $B$ and $C$ are both $65^\\circ$",
         "r": "Compare the angles in the same position.",
         "m": "R1",
         "rules": [
          [
           "Showing that lines are parallel",
           "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
           "$65^\\circ = 65^\\circ$"
          ]
         ],
         "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
        },
        {
         "k": "All three shelves make $65^\\circ$ with the board on the same side, so $A$ and $C$ are parallel as well."
        }
       ],
       "ans": "Yes, both angles are $65^\\circ$"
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
   "id": "b5-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Points $K$, $L$, $M$ and $N$ are in a plane, and $K$, $L$ and $N$ are on one line. Which set of points names the plane?\n\n[[geo auto 300 190 | poly 0,0 7.4,0 9,3.4 1.6,3.4 | arr 4.6,2 1.4,1.2 | arr 4.6,2 7.8,2.8 | dot 2.6,1.5 | dot 4.6,2 | dot 6.6,2.5 | dot 5.4,0.8 | tag 2.6,1.5 n K | tag 4.6,2 n L | tag 6.6,2.5 n N | tag 5.4,0.8 e M]]",
   "opts": [
    {
     "t": "$M$",
     "fb": "One point is in many planes.",
     "ok": false,
     "y": "Thought that one point is enough."
    },
    {
     "t": "$K$, $M$, $N$",
     "fb": "These three points are not on one line.",
     "ok": true
    },
    {
     "t": "$K$, $L$, $N$",
     "fb": "These are on one line, and many planes contain a line.",
     "ok": false,
     "y": "Thought that any three points name a plane."
    },
    {
     "t": "$K$, $N$",
     "fb": "Two points name a line.",
     "ok": false,
     "y": "Used the name of a line."
    }
   ],
   "sol": [
    {
     "p": "You need three points that are not collinear. Find the points on the line first."
    },
    {
     "w": "$K$, $L$ and $N$ are collinear, so $M$ must be used",
     "r": "Read the line in the figure.",
     "rules": [
      [
       "Naming a plane",
       "three points of the plane that are not on one line",
       "$K$, $M$ and $N$ are not on one line"
      ]
     ],
     "y": "Many planes pass through one line, so points on a line do not fix a single plane."
    },
    {
     "k": "$K$, $L$, $M$ or $L$, $M$, $N$ would also be right, because both include $M$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$T$ is between $R$ and $S$. $RS = 40$ and $RT = 3 \\times TS$. A student says $RT = 20$. What is the right value?",
   "opts": [
    {
     "t": "$120$",
     "fb": "A part cannot be longer than the whole.",
     "ok": false,
     "y": "Multiplied the whole by $3$."
    },
    {
     "t": "$10$",
     "fb": "This is $TS$.",
     "ok": false,
     "y": "Found the shorter part."
    },
    {
     "t": "$20$",
     "fb": "This would make $T$ the midpoint, with equal parts.",
     "ok": false,
     "y": "Halved the segment."
    },
    {
     "t": "$30$",
     "fb": "The parts are $30$ and $10$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Call the shorter part $x$. Then the longer part is $3x$, and together they make $40$."
    },
    {
     "w": "$x + 3x = 40$, so $x = 10$",
     "r": "Add the parts and solve.",
     "rules": [
      [
       "Segment addition",
       "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
       "$TS = x$, $RT = 3x$, $RS = 40$"
      ]
     ],
     "y": "The two parts fill the whole segment, with no gap and no overlap."
    },
    {
     "w": "$RT = 3(10) = 30$",
     "r": "Find the longer part."
    },
    {
     "k": "$30$ is three times $10$, and $30 + 10 = 40$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student finds the midpoint of $(2, 9)$ and $(8, 1)$ as $(3, -4)$. What did they do wrong?",
   "opts": [
    {
     "t": "Nothing is wrong",
     "fb": "A midpoint must be between the ends, and $-4$ is not between $9$ and $1$.",
     "ok": false,
     "y": "Did not notice that $-4$ lies outside the two heights."
    },
    {
     "t": "They forgot to halve",
     "fb": "$3$ is half of $8 - 2 = 6$.",
     "ok": false,
     "y": "Found half the gap between the $x$-values, not a position halfway."
    },
    {
     "t": "They swapped $x$ and $y$",
     "fb": "The order is right, but the operation is not.",
     "ok": false,
     "y": "Changed the order of the coordinates rather than the operation."
    },
    {
     "t": "They subtracted the coordinates before halving",
     "fb": "Add them, then halve: $(5, 5)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A midpoint has to lie between the two ends. Test the student's point, then find the right one."
    },
    {
     "f": "[[plot 0 10 0 11 | grid | seg 2,9 8,1 cc | pt 5,5 ne (5, 5) | tag 2,9 ne (2, 9) | tag 8,1 ne (8, 1)]]",
     "c": "The midpoint must be between the two points."
    },
    {
     "w": "$\\left(\\dfrac{2 + 8}{2}, \\dfrac{9 + 1}{2}\\right)$",
     "r": "Use the **sum** of the coordinates.",
     "rules": [
      [
       "Midpoint formula",
       "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "$(2, 9)$ and $(8, 1)$"
      ]
     ],
     "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
    },
    {
     "w": "$(5, 5)$",
     "r": "Work out each mean."
    },
    {
     "k": "From $(2, 9)$, $3$ right and $4$ down reaches $(5, 5)$, and the same move again reaches $(8, 1)$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the distance between $(6, -1)$ and $(-2, 5)$?",
   "opts": [
    {
     "t": "$\\sqrt{32}$",
     "fb": "$6 - (-2)$ is $8$, and $-1 - 5$ is $-6$.",
     "ok": false,
     "y": "Lost the negative signs."
    },
    {
     "t": "$10$",
     "fb": "$\\sqrt{8^2 + 6^2} = \\sqrt{100}$.",
     "ok": true
    },
    {
     "t": "$14$",
     "fb": "Add the squares first, then take the root.",
     "ok": false,
     "y": "Added $8$ and $6$."
    },
    {
     "t": "$100$",
     "fb": "This is the square of the distance.",
     "ok": false,
     "y": "Forgot the square root."
    }
   ],
   "sol": [
    {
     "p": "Find how far apart the points are across and up. Then use the distance formula."
    },
    {
     "w": "$\\sqrt{(-2 - 6)^2 + (5 - (-1))^2}$",
     "r": "Substitute the coordinates.",
     "rules": [
      [
       "Distance formula",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
       "$(6, -1)$ and $(-2, 5)$"
      ]
     ],
     "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
    },
    {
     "w": "$\\sqrt{64 + 36} = 10$",
     "r": "Square, add, and take the root."
    },
    {
     "k": "The distance is longer than $8$ and shorter than $8 + 6$, as the longest side of a right triangle must be."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want the perimeter of the triangle with corners $(0, 0)$, $(5, 0)$ and $(2, 4)$. How many sides need the distance formula?",
   "opts": [
    {
     "t": "$1$",
     "fb": "Two sides end at $(2, 4)$, and both are slanted.",
     "ok": false,
     "y": "Thought that there is always one slanted side."
    },
    {
     "t": "$3$",
     "fb": "The bottom side is horizontal, so its length is $5$.",
     "ok": false,
     "y": "Did not see the horizontal side."
    },
    {
     "t": "$0$",
     "fb": "You cannot count along the grid for a slanted side.",
     "ok": false,
     "y": "Counted squares along a slanted side."
    },
    {
     "t": "$2$",
     "fb": "Only the side from $(0, 0)$ to $(5, 0)$ follows the grid.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare the coordinates of each pair of corners. Equal $x$ or equal $y$ means that you can count."
    },
    {
     "w": "$(0, 0)$ and $(5, 0)$ have the same $y$",
     "r": "This side is horizontal."
    },
    {
     "w": "The other two pairs share no coordinate",
     "r": "These sides are slanted.",
     "rules": [
      [
       "Distance formula",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
       "$(2, 4)$ with each of the other corners"
      ]
     ],
     "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
    },
    {
     "k": "The slanted sides are $\\sqrt{20}$ and $\\sqrt{25} = 5$, so the perimeter is about $14.5$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m6",
   "type": "mcq",
   "kind": "Supplement",
   "stem": "What is the supplement of a $126^\\circ$ angle?",
   "opts": [
    {
     "t": "$54^\\circ$",
     "fb": "$180 - 126 = 54$.",
     "ok": true
    },
    {
     "t": "$36^\\circ$",
     "fb": "A supplement uses $180$.",
     "ok": false,
     "y": "Subtracted from $162$."
    },
    {
     "t": "$234^\\circ$",
     "fb": "That is what remains of a full turn.",
     "ok": false,
     "y": "Used $360$."
    },
    {
     "t": "$126^\\circ$",
     "fb": "A supplement need not be equal.",
     "ok": false,
     "y": "Copied the angle."
    }
   ],
   "sol": [
    {
     "p": "Supplementary angles add to $180^\\circ$."
    },
    {
     "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 -1.763,2.427 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 -1.763,2.427 126° | ang 0,0 -1.763,2.427 -3,0 ?]]",
     "c": "Supplementary angles make a straight line."
    },
    {
     "w": "$180 - 126 = 54$",
     "r": "Subtract.",
     "rules": [
      [
       "Supplementary angles",
       "two angles that add to $180^\\circ$",
       "$126^\\circ$ and $54^\\circ$"
      ]
     ],
     "y": "Together they fill a straight angle."
    },
    {
     "k": "Together they make a straight line."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m7",
   "type": "mcq",
   "kind": "Vertical",
   "stem": "Two lines cross. What is $x$?\n\n[[geo auto | arr 0,0 2.85,0.93 | arr 0,0 1.68,2.49 | arr 0,0 -2.85,-0.93 | arr 0,0 -1.68,-2.49 | dot 0,0 | ang 0,0 2.85,0.93 1.68,2.49 38° | ang 0,0 -2.85,-0.93 -1.68,-2.49 x°]]",
   "opts": [
    {
     "t": "$38$",
     "fb": "Opposite angles are equal.",
     "ok": true
    },
    {
     "t": "$142$",
     "fb": "That is the neighbouring angle.",
     "ok": false,
     "y": "Used the supplement."
    },
    {
     "t": "$52$",
     "fb": "The pair is not complementary.",
     "ok": false,
     "y": "Took the complement."
    },
    {
     "t": "$322$",
     "fb": "That is a reflex angle.",
     "ok": false,
     "y": "Used a full turn."
    }
   ],
   "sol": [
    {
     "p": "The marked angle and $x$ are opposite each other."
    },
    {
     "w": "$x = 38$",
     "r": "Set them equal.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "the two opposite angles"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "k": "Both sit beside an angle of $142^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Line $a$ is on the floor of a room and line $b$ is on the ceiling. They never meet, and they point in different directions. What are they?",
   "opts": [
    {
     "t": "Skew lines",
     "fb": "They never meet and no plane holds both.",
     "ok": true
    },
    {
     "t": "Perpendicular lines",
     "fb": "Perpendicular lines meet at a right angle.",
     "ok": false,
     "y": "Thought of the walls and the floor."
    },
    {
     "t": "Opposite rays",
     "fb": "These are two halves of one line.",
     "ok": false,
     "y": "Mixed up the names."
    },
    {
     "t": "Parallel lines",
     "fb": "Parallel lines point in the same direction.",
     "ok": false,
     "y": "Used \"never meet\" as enough."
    }
   ],
   "sol": [
    {
     "p": "Check two things: do they meet, and do they go the same way?"
    },
    {
     "w": "They do not meet",
     "r": "So they are parallel or skew."
    },
    {
     "w": "They do not go the same way",
     "r": "So they are not parallel.",
     "rules": [
      [
       "Parallel, perpendicular and skew",
       "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
       "not in one plane, never meet"
      ]
     ],
     "y": "Lines that never meet are parallel only if some flat surface holds both of them."
    },
    {
     "k": "If you turned line $b$ until it pointed the same way as line $a$, the two lines would be parallel."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m9",
   "type": "mcq",
   "kind": "Same side",
   "stem": "The two lines are parallel. The angle marked $?$ measures\n\n[[geo auto 260 170 | seg 0,0 10,0 | seg 0,4 10,4 | seg 1.834,-2.5 6.031,6.5 | para 8,0 10,0 | para 8,4 10,4 | ang 3,0 10,0 4.865,4 65° | ang 4.865,4 3,0 10,4 ?]]",
   "opts": [
    {
     "t": "$295^\\circ$",
     "fb": "That is $360^\\circ - 65^\\circ$. The angle is on one side of a straight line.",
     "ok": false,
     "y": "Used a full turn as the total."
    },
    {
     "t": "$25^\\circ$",
     "fb": "The two angles add to $180^\\circ$, not $90^\\circ$.",
     "ok": false,
     "y": "Used a right angle as the total."
    },
    {
     "t": "$65^\\circ$",
     "fb": "The two angles are equal only when they are corresponding or alternate angles.",
     "ok": false,
     "y": "Treated the pair as equal angles."
    },
    {
     "t": "$115^\\circ$",
     "fb": "Same-side interior angles add to $180^\\circ$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Both angles are between the parallel lines and on the same side of the slanted line."
    },
    {
     "w": "$65 + {?} = 180$",
     "r": "Add the pair to a straight angle.",
     "rules": [
      [
       "Same-side interior angles",
       "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
       "$65^\\circ$ and the unknown angle"
      ]
     ],
     "y": "One of them equals an angle that makes a straight line with the other."
    },
    {
     "w": "${?} = 115$",
     "r": "Subtract $65$ from both sides."
    },
    {
     "k": "The marked angle looks obtuse, and $115^\\circ$ is obtuse."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "Lines $g$ and $h$ are cut by a transversal. Two alternate exterior angles are $(6x)^\\circ$ and $(4x + 22)^\\circ$. How do you find the $x$ that makes $g$ and $h$ parallel?",
   "opts": [
    {
     "t": "Solve $6x = 4x + 22$",
     "fb": "Alternate angles are equal when the lines are parallel.",
     "ok": true
    },
    {
     "t": "Solve $6x = 90$",
     "fb": "Nothing says that the angle is a right angle.",
     "ok": false,
     "y": "Assumed a right angle."
    },
    {
     "t": "Solve $6x + (4x + 22) = 180$",
     "fb": "That is for same-side interior angles.",
     "ok": false,
     "y": "Used the wrong rule for this pair."
    },
    {
     "t": "Solve $6x + (4x + 22) = 90$",
     "fb": "No pair here needs to add to $90^\\circ$.",
     "ok": false,
     "y": "Used complementary angles."
    }
   ],
   "sol": [
    {
     "p": "The name of the pair tells you if the angles must be equal or must add to $180^\\circ$."
    },
    {
     "w": "$6x = 4x + 22$",
     "r": "Set the alternate angles equal.",
     "rules": [
      [
       "Showing that lines are parallel",
       "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
       "alternate angles $(6x)^\\circ$ and $(4x + 22)^\\circ$"
      ]
     ],
     "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
    },
    {
     "k": "It gives $x = 11$, and both angles are $66^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A sign on a wall",
   "stem": "Points $W$, $X$ and $Y$ are on a line, with $X$ between the others. The point $Z$ is not on the line.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw a figure, and draw $\\overrightarrow{XZ}$ on it.",
     "sol": [
      {
       "p": "Draw the line first and mark the points in order. A ray starts at its first letter."
      },
      {
       "w": "[[geo auto 280 170 | arr 5,0 0,0 | arr 5,0 10,0 | arr 5,0 8.2,3.9 | dot 2,0 | dot 5,0 | dot 8,0 | dot 7,2.44 | tag 2,0 s W | tag 5,0 s X | tag 8,0 s Y | tag 7,2.44 nw Z]]",
       "r": "Mark $W$, $X$ and $Y$ on a line and $Z$ off it.",
       "m": "M1"
      },
      {
       "w": "The ray starts at $X$ and goes through $Z$",
       "r": "It has an arrow only on the side of $Z$.",
       "m": "A1"
      },
      {
       "k": "$\\overrightarrow{ZX}$ would start at $Z$ and go down, so the order of the letters matters."
      }
     ],
     "ans": "A line with $W$, $X$, $Y$, and a ray from $X$ through $Z$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Name a pair of opposite rays, and three points that are not collinear. Are all four points coplanar?",
     "sol": [
      {
       "p": "Opposite rays need a point in the middle of a line. For the last question, think of the line and the point $Z$ together."
      },
      {
       "w": "$\\overrightarrow{XW}$ and $\\overrightarrow{XY}$",
       "r": "Both start at $X$.",
       "m": "A1",
       "rules": [
        [
         "Opposite rays",
         "two rays with the same starting point that together make a line",
         "both start at $X$"
        ]
       ],
       "y": "They leave the point in exactly opposite directions."
      },
      {
       "w": "$W$, $X$ and $Z$",
       "r": "$Z$ is not on the line.",
       "m": "A1"
      },
      {
       "w": "Yes",
       "r": "One plane contains the line and the point $Z$.",
       "m": "A1",
       "rules": [
        [
         "Collinear and coplanar",
         "collinear points are on one line; coplanar points are in one plane",
         "the line through $W$, $X$ and $Y$, and the point $Z$"
        ]
       ],
       "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
      },
      {
       "k": "The whole figure can be drawn on one flat sheet of paper, so the points are coplanar."
      }
     ],
     "ans": "$\\overrightarrow{XW}$ and $\\overrightarrow{XY}$; $\\; W$, $X$, $Z$; $\\;$ yes"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A bisected segment",
   "stem": "A line crosses $\\overline{EF}$ at $G$ and bisects it. $EG = 5x - 6$ and $GF = 2x + 9$.\n\n[[geo auto 320 130 | seg 0,0 10,0 | seg 3.7,-1.8 6.3,1.8 | dot 0,0 | dot 5,0 | dot 10,0 | tag 0,0 n E | tag 5,0 nw G | tag 10,0 n F | side 0,0 5,0 5x − 6 | side 5,0 10,0 2x + 9]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "\"Bisects\" means that $G$ is the midpoint, so the two parts are equal."
      },
      {
       "w": "$5x - 6 = 2x + 9$",
       "r": "Set the two parts equal.",
       "m": "M1",
       "rules": [
        [
         "Midpoint of a segment",
         "$M$ is the midpoint of $AB$ when $AM = MB$",
         "$EG = 5x - 6$, $GF = 2x + 9$"
        ]
       ],
       "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
      },
      {
       "w": "$3x = 15$",
       "r": "Subtract $2x$ and add $6$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$x = 5$",
       "r": "Divide by $3$.",
       "m": "A1"
      },
      {
       "k": "With $x = 5$ both parts are $19$."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $EF$.",
     "sol": [
      {
       "p": "Find one part, then double it."
      },
      {
       "w": "$EG = 5(5) - 6 = 19$",
       "r": "Put $x = 5$ into the expression.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 5$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$EF = 19 + 19 = 38$",
       "r": "Add the two parts.",
       "m": "A1",
       "rules": [
        [
         "Segment addition",
         "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
         "$EG = 19$, $GF = 19$"
        ]
       ],
       "y": "The two parts fill the whole segment, with no gap and no overlap."
      },
      {
       "k": "Half of $38$ is $19$, which is each part."
      }
     ],
     "ans": "$38$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Missing ends",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the midpoint of the segment from $(-8, 5)$ to $(4, 11)$.",
     "sol": [
      {
       "p": "Take the mean of the $x$-coordinates and the mean of the $y$-coordinates."
      },
      {
       "w": "$\\left(\\dfrac{-8 + 4}{2}, \\dfrac{5 + 11}{2}\\right)$",
       "r": "Substitute the coordinates.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(-8, 5)$ and $(4, 11)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$(-2, 8)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "$-2$ is $6$ from both $-8$ and $4$, and $8$ is $3$ from both $5$ and $11$."
      }
     ],
     "ans": "$(-2, 8)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The midpoint of $\\overline{GH}$ is $(0, -3)$, and $G$ is $(-4, 2)$. Find $H$.",
     "sol": [
      {
       "p": "Make the step from $G$ to the midpoint, then make the same step again. You can also use the formula with $H(x, y)$."
      },
      {
       "w": "$\\dfrac{-4 + x}{2} = 0$ and $\\dfrac{2 + y}{2} = -3$",
       "r": "Write one equation for each coordinate of $H(x, y)$.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$G(-4, 2)$, $H(x, y)$, midpoint $(0, -3)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$x = 4$",
       "r": "Multiply by $2$, then add $4$.",
       "m": "A1"
      },
      {
       "w": "$2 + y = -6$, so $y = -8$",
       "r": "Multiply by $2$, then subtract $2$.",
       "m": "A1"
      },
      {
       "k": "From $G$ to the midpoint is right $4$, down $5$. The same step again gives $(4, -8)$."
      }
     ],
     "ans": "$H(4, -8)$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Meeting halfway",
   "stem": "On a map with units in kilometers, Ann's house is at $(-5, 2)$ and Bo's house is at $(3, 6)$.\n\n[[plot -8 6 -1 8 | grid | pt -5,2 s Ann (−5, 2) | pt 3,6 n Bo (3, 6)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "They meet halfway. Where do they meet?",
     "sol": [
      {
       "p": "\"Halfway\" between two places on a map is the midpoint."
      },
      {
       "w": "$\\left(\\dfrac{-5 + 3}{2}, \\dfrac{2 + 6}{2}\\right)$",
       "r": "Put in the two houses.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "Ann $(-5, 2)$ and Bo $(3, 6)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$(-1, 4)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "From Ann's house it is $4$ across and $2$ up, and the same again to Bo's."
      }
     ],
     "ans": "$(-1, 4)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How far does each of them travel in a straight line?",
     "sol": [
      {
       "p": "Each travels from home to the meeting point, so measure one of those two equal distances."
      },
      {
       "w": "$\\sqrt{(-1 - (-5))^2 + (4 - 2)^2} = \\sqrt{16 + 4}$",
       "r": "Find the distance from Ann's house to the midpoint.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $(-5, 2)$ to $(-1, 4)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$\\sqrt{20} = 2\\sqrt{5}$",
       "r": "Take out the square factor, $4$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 4$ and $b = 5$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$4.47$ $(4.4721\\ldots)$ km",
       "r": "Work out the decimal and give units. Bo travels the same distance.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 6 -1 8 | grid | seg -5,2 3,6 cc | pt -1,4 nw (−1, 4) | tag -5,2 s Ann | tag 3,6 n Bo]]",
       "c": ""
      },
      {
       "k": "The house-to-house distance is $\\sqrt{64 + 16} = \\sqrt{80}$, about $8.94$ km, twice the answer."
      }
     ],
     "ans": "$2\\sqrt{5} \\approx 4.47$ km"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A kite-shaped garden",
   "stem": "A garden has the corners $A(0, 5)$, $B(4, 2)$, $C(0, -6)$ and $D(-4, 2)$. The units are meters.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw the garden on a coordinate plane.",
     "sol": [
      {
       "p": "Plot the four points and join them in the order of the letters."
      },
      {
       "w": "Plot $A$, $B$, $C$ and $D$",
       "r": "Go across first, then up or down.",
       "m": "M1"
      },
      {
       "w": "[[plot -10 10 -8 7 | grid | step 1 1 | poly 0,5 4,2 0,-6 -4,2 | tag 0,5 ne A | tag 4,2 e B | tag 0,-6 se C | tag -4,2 w D]]",
       "r": "Join $A$ to $B$, $B$ to $C$, $C$ to $D$, and $D$ to $A$.",
       "m": "A1"
      },
      {
       "k": "The left half is the mirror image of the right half, so the shape is a kite."
      }
     ],
     "ans": "The kite with corners $A$, $B$, $C$ and $D$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Find the perimeter to the nearest tenth of a meter.",
     "sol": [
      {
       "p": "The kite is the same on both sides, so find two sides and double."
      },
      {
       "w": "$AB = \\sqrt{(4 - 0)^2 + (2 - 5)^2} = 5$",
       "r": "Use $A$ and $B$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$A(0, 5)$ and $B(4, 2)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$BC = \\sqrt{(0 - 4)^2 + (-6 - 2)^2} = \\sqrt{80}$",
       "r": "Use $B$ and $C$.",
       "m": "A1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$B(4, 2)$ and $C(0, -6)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$2(5 + \\sqrt{80})$",
       "r": "$AD = AB$ and $CD = BC$.",
       "m": "M1",
       "rules": [
        [
         "Perimeter on a grid",
         "add the lengths of all the sides, with the distance formula for slanted sides",
         "$5$, $\\sqrt{80}$, $\\sqrt{80}$ and $5$"
        ]
       ],
       "y": "Going once around the shape passes each side once."
      },
      {
       "w": "$27.9$ m",
       "r": "Use a calculator, then round.",
       "m": "A1"
      },
      {
       "k": "$\\sqrt{80}$ is a little less than $\\sqrt{81} = 9$, so the perimeter is a little less than $28$."
      }
     ],
     "ans": "$27.9$ m"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A complementary pair",
   "stem": "The angles $(x + 12)^\\circ$ and $(2x)^\\circ$ are complementary.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Complementary angles add to $90$."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.364,1.847 | arr 0,0 0,3 | dot 0,0 | ang 0,0 3,0 2.364,1.847 x+12 | ang 0,0 2.364,1.847 0,3 2x | rt 0,0 3,0 0,3]]",
       "c": "Complementary angles make a right angle."
      },
      {
       "w": "$(x + 12) + 2x = 90$",
       "r": "Set up the equation.",
       "m": "M1"
      },
      {
       "w": "$x = 26$",
       "r": "Solve $3x = 78$.",
       "m": "A1",
       "rules": [
        [
         "Complementary angles",
         "two angles that add to $90^\\circ$",
         "$(x+12)$ and $2x$"
        ]
       ],
       "y": "Together they fill a right angle."
      },
      {
       "k": "Once found, the two angles make exactly a quarter turn."
      }
     ],
     "ans": "$x = 26$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find both angles.",
     "sol": [
      {
       "p": "Substitute into each."
      },
      {
       "w": "$26 + 12 = 38$",
       "r": "First angle.",
       "m": "M1"
      },
      {
       "w": "$38^\\circ$ and $52^\\circ$",
       "r": "Second angle is $2 \\times 26$.",
       "m": "A1"
      },
      {
       "k": "The two values fill a right angle."
      }
     ],
     "ans": "$38^\\circ$, $52^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Three angles on a line",
   "stem": "The angles below lie side by side on a straight line.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 2.12,2.12 | arr 0,0 -2.12,2.12 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 2.12,2.12 x° | ang 0,0 2.12,2.12 -2.12,2.12 2x° | ang 0,0 -2.12,2.12 -3,0 45°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "The three angles fill a straight angle."
      },
      {
       "w": "$x + 2x + 45 = 180$",
       "r": "Add the angles.",
       "m": "M1"
      },
      {
       "w": "$x = 45$",
       "r": "Solve $3x = 135$.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$x$, $2x$, $45$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The three sizes $45$, $90$ and $45$ make a straight line."
      }
     ],
     "ans": "$x = 45$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the size of the angle marked $2x$?",
     "sol": [
      {
       "p": "Double the value of $x$."
      },
      {
       "w": "$90^\\circ$",
       "r": "Substitute $x = 45$.",
       "m": "A1"
      },
      {
       "k": "It is a right angle."
      }
     ],
     "ans": "$90^\\circ$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Positions of angles",
   "stem": "The lines $c$ and $d$ are crossed by a transversal.\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.5 5,1.5 | seg -5,-1.5 5,-1.5 | seg 2.4,-4 -2.4,4 | name -1.7,2 1 | name -0.1,2 2 | name -1.6,0.9 3 | name 0.1,0.9 4 | name 0.1,-1 5 | name 1.6,-1 6 | name 0.4,-2.1 7 | name 1.9,-2.1 8 | name 5.4,1.5 c | name 5.4,-1.5 d]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Give the name of each pair: $\\angle 2$ and $\\angle 6$; $\\; \\angle 4$ and $\\angle 5$; $\\; \\angle 4$ and $\\angle 6$.",
     "sol": [
      {
       "p": "For each pair, check if the angles are between the lines, and on which side of the transversal they are."
      },
      {
       "w": "$2$ and $6$: corresponding",
       "r": "Both are above their line, on the right.",
       "m": "A1"
      },
      {
       "w": "$4$ and $5$: alternate interior",
       "r": "Between the lines, on opposite sides.",
       "m": "A1"
      },
      {
       "w": "$4$ and $6$: same-side interior",
       "r": "Between the lines, both on the right.",
       "m": "A1",
       "rules": [
        [
         "Names of angle pairs",
         "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
         "the positions of $2$, $4$, $5$ and $6$"
        ]
       ],
       "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
      },
      {
       "k": "$4$, $5$ and $6$ are all between the lines, so only the pairs without $2$ can be interior."
      }
     ],
     "ans": "Corresponding; alternate interior; same-side interior"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Name the angle that makes a pair of alternate exterior angles with $\\angle 1$.",
     "sol": [
      {
       "p": "Look outside the two lines, on the other side of the transversal."
      },
      {
       "w": "$\\angle 8$",
       "r": "It is below $d$, on the right.",
       "m": "A1",
       "rules": [
        [
         "Names of angle pairs",
         "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
         "$\\angle 1$ is above $c$, on the left"
        ]
       ],
       "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
      },
      {
       "k": "$\\angle 7$ is outside as well, but it is on the same side as $\\angle 1$."
      }
     ],
     "ans": "$\\angle 8$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Alternate angles",
   "stem": "The two lines are parallel.\n\n[[geo auto 300 200 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.33,-2.5 4.742,6.5 | para 8,0 10,0 | para 8,4 10,4 | ang 3,0 10,0 4.072,4 (3x + 15)° | ang 4.072,4 0,4 3,0 (5x − 25)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$ and the size of the two marked angles.",
     "sol": [
      {
       "p": "The marked angles are on opposite sides of the slanted line and between the parallels, so they are equal."
      },
      {
       "w": "$3x + 15 = 5x - 25$",
       "r": "Set the two expressions equal.",
       "m": "M1",
       "rules": [
        [
         "Alternate angles",
         "a line crossing two parallel lines makes equal alternate angles",
         "the two marked angles"
        ]
       ],
       "y": "A straight line meets two parallels at the same slant, so the angles on opposite sides of it match."
      },
      {
       "w": "$40 = 2x$, so $x = 20$",
       "r": "Subtract $3x$, add $25$, then divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$3(20) + 15 = 75^\\circ$",
       "r": "Put $x = 20$ into one of the angles.",
       "m": "A1"
      },
      {
       "k": "The other expression gives $5(20) - 25 = 75$ too."
      }
     ],
     "ans": "$x = 20$, both angles $75^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the other angle that makes a straight line with the lower marked angle.",
     "sol": [
      {
       "p": "The two angles sit side by side on one straight line."
      },
      {
       "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -0.777,-2.9 0.777,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang -0.429,-1.6 4.5,-1.6 0.777,2.9 75° | ang -0.429,-1.6 -4.5,-1.6 0.777,2.9 ?]]",
       "c": ""
      },
      {
       "w": "$180^\\circ - 75^\\circ = 105^\\circ$",
       "r": "Take $75^\\circ$ from the straight line.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "next to $75^\\circ$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "One angle is acute and its neighbor obtuse, as in the picture."
      }
     ],
     "ans": "$105^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Painting lines",
   "stem": "A worker paints two lines across a road and measures the angles they make with the edge of the road.\n\n[[geo auto 300 170 | seg 0,0 10,0 | seg 1.5,-1.4 4.3,4.4 | seg 5.5,-1.4 8.3,4.4 | ang 2.176,0 10,0 4.3,4.4 (5x − 6)° | ang 6.176,0 10,0 8.3,4.4 (3x + 22)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the value of $x$ that makes the painted lines parallel.",
     "sol": [
      {
       "p": "The edge of the road is the transversal. The two angles have the same position, so they are corresponding."
      },
      {
       "w": "$5x - 6 = 3x + 22$",
       "r": "Set the corresponding angles equal.",
       "m": "M1",
       "rules": [
        [
         "Showing that lines are parallel",
         "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
         "corresponding angles $(5x - 6)^\\circ$ and $(3x + 22)^\\circ$"
        ]
       ],
       "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
      },
      {
       "w": "$2x = 28$",
       "r": "Subtract $3x$ and add $6$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$x = 14$",
       "r": "Divide by $2$.",
       "m": "A1"
      },
      {
       "k": "Both angles are $64^\\circ$: $5(14) - 6 = 64$ and $3(14) + 22 = 64$."
      }
     ],
     "ans": "$x = 14$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The worker wants to walk from a point on one line to the other line by the shortest way. Which way should the worker walk?",
     "sol": [
      {
       "p": "The shortest way from a point to a line has a special direction."
      },
      {
       "w": "At a right angle to the lines",
       "r": "Walk along the perpendicular segment.",
       "m": "A1",
       "rules": [
        [
         "Distance from a point to a line",
         "the length of the perpendicular segment from the point to the line",
         "the segment is perpendicular to the other line"
        ]
       ],
       "y": "Any other path to the line is the hypotenuse of a right triangle with this segment as a leg, so it is longer."
      },
      {
       "w": "Any other way is slanted, so it is longer",
       "r": "Compare it with the longest side of a right triangle.",
       "m": "R1"
      },
      {
       "k": "The lines are parallel, so a path that is perpendicular to one line is perpendicular to the other too."
      }
     ],
     "ans": "Perpendicular to the lines"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangular sail",
   "stem": "A small sail has the corners $A(-3, -2)$, $B(5, -2)$ and $C(1, 1)$ on a plan. The units are meters.\n\n[[plot -5 7 -4 5 | grid | step 1 1 | poly -3,-2 5,-2 1,1 | tag -3,-2 w A | tag 5,-2 e B | tag 1,1 ne C]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the midpoint, $M$, of $\\overline{AB}$.",
     "sol": [
      {
       "p": "Take the mean of the coordinates of $A$ and $B$."
      },
      {
       "w": "$\\left(\\dfrac{-3 + 5}{2}, \\dfrac{-2 + (-2)}{2}\\right)$",
       "r": "Substitute the coordinates.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$A(-3, -2)$ and $B(5, -2)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$M(1, -2)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "$M$ is $4$ from $A$ and $4$ from $B$ along the grid."
      }
     ],
     "ans": "$M(1, -2)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the lengths $AC$ and $BC$.",
     "sol": [
      {
       "p": "Both sides are slanted, so use the distance formula twice."
      },
      {
       "w": "$AC = \\sqrt{(1 - (-3))^2 + (1 - (-2))^2}$",
       "r": "Use $A$ and $C$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$A(-3, -2)$ and $C(1, 1)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$AC = \\sqrt{16 + 9} = 5$ m",
       "r": "Square, add, and take the root.",
       "m": "A1"
      },
      {
       "w": "$BC = \\sqrt{(1 - 5)^2 + (1 - (-2))^2} = 5$ m",
       "r": "Use $B$ and $C$.",
       "m": "A1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$B(5, -2)$ and $C(1, 1)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "k": "$C$ is directly above $M$, the middle of $\\overline{AB}$, so the two sides must be equal."
      }
     ],
     "ans": "$AC = 5$ m and $BC = 5$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A rope goes around the edge of the sail. Find its length.",
     "sol": [
      {
       "p": "The rope goes once around, so find the perimeter."
      },
      {
       "w": "$AB = 5 - (-3) = 8$",
       "r": "Subtract the $x$-values of the horizontal side.",
       "m": "M1"
      },
      {
       "w": "$8 + 5 + 5 = 18$ m",
       "r": "Add the three sides.",
       "m": "A1",
       "rules": [
        [
         "Perimeter on a grid",
         "add the lengths of all the sides, with the distance formula for slanted sides",
         "$8$, $5$ and $5$"
        ]
       ],
       "y": "Going once around the shape passes each side once."
      },
      {
       "k": "The two slanted sides together, $10$ m, are longer than the bottom, $8$ m, as they must be in a triangle."
      }
     ],
     "ans": "$18$ m"
    }
   ],
   "marks": 7,
   "pages": [
    3,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "b5-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Two streets and a bridge",
   "stem": "A bridge crosses two streets, $p$ and $q$. The angles are measured on the map.\n\n[[geo auto 300 190 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.3,-2.2 7.4,6.2 | ang 6.064,4 10,4 7.4,6.2 (4x + 7)° | ang 3.636,0 0,0 6.064,4 (9x + 4)° | name 10.4,4 p | name 10.4,0 q]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The bridge makes an angle of $(9x + 4)^\\circ$ with street $q$, on the left. Write an expression for the angle between them on the right side of the bridge, above $q$.",
     "sol": [
      {
       "p": "The two angles above $q$ make a straight line, so they add to $180^\\circ$."
      },
      {
       "w": "$180 - (9x + 4)$",
       "r": "Subtract the known angle from $180^\\circ$.",
       "m": "M1",
       "rules": [
        [
         "Linear pair",
         "two adjacent angles whose outer sides make a line add to $180^\\circ$",
         "one angle is $(9x + 4)^\\circ$"
        ]
       ],
       "y": "Together they fill one side of a straight line."
      },
      {
       "w": "$(176 - 9x)^\\circ$",
       "r": "Remove the bracket and simplify.",
       "m": "A1"
      },
      {
       "k": "Add the two angles: $(9x + 4) + (176 - 9x) = 180$ for every $x$."
      }
     ],
     "ans": "$(176 - 9x)^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The streets are parallel. Find $x$.",
     "sol": [
      {
       "p": "The angle from (a) has the same position at $q$ as the marked angle at $p$."
      },
      {
       "w": "$4x + 7 = 176 - 9x$",
       "r": "Corresponding angles are equal, because the streets are parallel.",
       "m": "M1",
       "rules": [
        [
         "Corresponding angles",
         "parallel lines make equal angles in matching positions",
         "$(4x + 7)^\\circ$ and $(176 - 9x)^\\circ$"
        ]
       ],
       "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
      },
      {
       "w": "$13x = 169$",
       "r": "Add $9x$ and subtract $7$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$x = 13$",
       "r": "Divide by $13$.",
       "m": "A1"
      },
      {
       "k": "$4(13) + 7 = 59$ and $176 - 9(13) = 59$."
      }
     ],
     "ans": "$x = 13$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A third street makes an angle of $58^\\circ$ with the bridge, in the same position as the $59^\\circ$ angle. Is it parallel to the others? Explain.",
     "sol": [
      {
       "p": "Compare the corresponding angles. \"Close\" is not the same as \"equal\"."
      },
      {
       "w": "No",
       "r": "The angles are $58^\\circ$ and $59^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Showing that lines are parallel",
         "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
         "needs equal corresponding angles"
        ]
       ],
       "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
      },
      {
       "w": "Corresponding angles must be equal for parallel lines, and these are not",
       "r": "Give the reason.",
       "m": "R1"
      },
      {
       "k": "With a difference of $1^\\circ$, the streets would meet far away."
      }
     ],
     "ans": "No, the corresponding angles are not equal"
    }
   ],
   "marks": 7,
   "pages": [
    7,
    9,
    10
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "b5-b-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which statement about $\\overrightarrow{AB}$ is true?",
   "opts": [
    {
     "t": "It stops at $B$",
     "fb": "That is the segment $\\overline{AB}$.",
     "ok": false,
     "y": "Mixed up a ray and a segment."
    },
    {
     "t": "It goes on forever in both directions",
     "fb": "That is the line $\\overleftrightarrow{AB}$.",
     "ok": false,
     "y": "Mixed up a ray and a line."
    },
    {
     "t": "It starts at $A$, passes through $B$, and goes on forever",
     "fb": "The first letter is the starting point.",
     "ok": true
    },
    {
     "t": "It starts at $B$ and passes through $A$",
     "fb": "That is $\\overrightarrow{BA}$.",
     "ok": false,
     "y": "Read the letters in the wrong order."
    }
   ],
   "sol": [
    {
     "p": "Look at the symbol above the letters. One arrow means that it goes on in one direction only."
    },
    {
     "f": "[[geo auto 260 80 | arr 0,0 9,0 | dot 0,0 | dot 5,0 | tag 0,0 n A | tag 5,0 n B]]",
     "c": "Draw the ray from its first letter through the second."
    },
    {
     "k": "A light at $A$ that shines toward $B$ goes past $B$, and nothing goes out behind $A$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$B$ is between $A$ and $C$. $AB = x + 4$, $BC = 3x$ and $AC = 32$. What is $x$?",
   "opts": [
    {
     "t": "$9$",
     "fb": "The $4$ is subtracted from $32$, not added.",
     "ok": false,
     "y": "Added $4$ to both sides."
    },
    {
     "t": "$14$",
     "fb": "Here $4x = 28$, not $2x = 28$.",
     "ok": false,
     "y": "Combined $x$ and $3x$ as $2x$."
    },
    {
     "t": "$2$",
     "fb": "The parts are not said to be equal.",
     "ok": false,
     "y": "Set $AB$ equal to $BC$."
    },
    {
     "t": "$7$",
     "fb": "$(x + 4) + 3x = 32$ gives $4x = 28$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Add the two parts and set the sum equal to the whole."
    },
    {
     "w": "$(x + 4) + 3x = 32$",
     "r": "Write that the parts make $AC$.",
     "rules": [
      [
       "Segment addition",
       "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
       "$AB = x + 4$, $BC = 3x$, $AC = 32$"
      ]
     ],
     "y": "The two parts fill the whole segment, with no gap and no overlap."
    },
    {
     "w": "$4x = 28$, so $x = 7$",
     "r": "Combine like terms, subtract $4$ and divide by $4$.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$x$ and $3x$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "$AB = 11$ and $BC = 21$, and together they make $32$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "$M(6, 1)$ is the midpoint of $\\overline{RS}$, and $R$ is $(2, 4)$. How do you find $S$?",
   "opts": [
    {
     "t": "Go right $4$ and down $3$ from $M$",
     "fb": "This repeats the step from $R$ to $M$.",
     "ok": true
    },
    {
     "t": "Find the midpoint of $R$ and $M$",
     "fb": "That point is between $R$ and $M$, not at the end.",
     "ok": false,
     "y": "Used the formula with the wrong points."
    },
    {
     "t": "Go left $4$ and up $3$ from $M$",
     "fb": "That takes you back to $R$.",
     "ok": false,
     "y": "Went in the wrong direction."
    },
    {
     "t": "Go right $4$ and down $3$ from $R$",
     "fb": "That takes you to $M$.",
     "ok": false,
     "y": "Started from the wrong point."
    }
   ],
   "sol": [
    {
     "p": "$M$ is in the middle, so the step from $R$ to $M$ is the same as the step from $M$ to $S$."
    },
    {
     "w": "From $(2, 4)$ to $(6, 1)$: right $4$, down $3$",
     "r": "Compare the coordinates.",
     "rules": [
      [
       "Midpoint of a segment",
       "$M$ is the midpoint of $AB$ when $AM = MB$",
       "the same step twice"
      ]
     ],
     "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
    },
    {
     "k": "It gives $S(10, -2)$. The midpoint of $(2, 4)$ and $(10, -2)$ is $(6, 1)$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which point is $5$ units from $(1, 2)$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$(5, 3)$",
     "fb": "The two changes are not added.",
     "ok": false,
     "y": "The changes $4$ and $1$ add to $5$, but the straight distance is $\\sqrt{17}$."
    },
    {
     "t": "$(6, 7)$",
     "fb": "Use the distance formula.",
     "ok": false,
     "y": "Moved $5$ across and $5$ up. The straight distance is $\\sqrt{50}$, about $7.07$."
    },
    {
     "t": "$(-2, 6)$",
     "fb": "The changes are $-3$ and $4$, and $\\sqrt{9 + 16} = 5$.",
     "ok": true
    },
    {
     "t": "$(3, 5)$",
     "fb": "The two changes are not added.",
     "ok": false,
     "y": "The changes $2$ and $3$ add to $5$, but the straight distance is $\\sqrt{13}$."
    }
   ],
   "sol": [
    {
     "p": "The changes in $x$ and $y$ are the legs of a right triangle, and the distance is its hypotenuse. Test that, not their sum."
    },
    {
     "f": "[[plot -4 4 0 8 | grid | seg 1,2 -2,6 cc | guide 1,2 -2,2 | guide -2,2 -2,6 | tag 1,2 e (1, 2) | tag -2,6 w (−2, 6) | name -0.2,4.6 d | tag -0.5,2 s 3 | tag -2,4 w 4]]",
     "c": ""
    },
    {
     "w": "$d = \\sqrt{(-2 - 1)^2 + (6 - 2)^2}$",
     "r": "Let $d$ be the distance. Substitute $(1, 2)$ and $(-2, 6)$.",
     "rules": [
      [
       "Distance formula",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
       "$(x_1, y_1) = (1, 2)$, $(x_2, y_2) = (-2, 6)$"
      ]
     ],
     "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
    },
    {
     "w": "$= \\sqrt{9 + 16} = \\sqrt{25} = 5$",
     "r": "Square the changes, add, then take the root."
    },
    {
     "k": "The legs $3$ and $4$ belong to the well-known right triangle with sides $3$, $4$ and $5$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A square has one side from $(0, 0)$ to $(3, 4)$. What is its perimeter?\n\n[[plot -7 7 -2 8.5 | grid | step 1 1 | poly 0,0 3,4 -1,7 -4,3 | tag 0,0 se (0, 0) | tag 3,4 e (3, 4)]]",
   "opts": [
    {
     "t": "$28$",
     "fb": "The side is not $3 + 4$.",
     "ok": false,
     "y": "Added $3$ and $4$ in place of the distance."
    },
    {
     "t": "$25$",
     "fb": "This is the area, $5 \\times 5$.",
     "ok": false,
     "y": "Mixed up area and perimeter."
    },
    {
     "t": "$5$",
     "fb": "This is one side only.",
     "ok": false,
     "y": "Stopped after the first step."
    },
    {
     "t": "$20$",
     "fb": "The side is $5$, and a square has four equal sides.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "All sides of a square are equal, so one distance is enough."
    },
    {
     "w": "$\\sqrt{3^2 + 4^2} = 5$",
     "r": "Find the length of the side.",
     "rules": [
      [
       "Distance formula",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
       "$(0, 0)$ and $(3, 4)$"
      ]
     ],
     "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
    },
    {
     "w": "$4 \\times 5 = 20$",
     "r": "Add four equal sides.",
     "rules": [
      [
       "Perimeter on a grid",
       "add the lengths of all the sides, with the distance formula for slanted sides",
       "four sides of $5$"
      ]
     ],
     "y": "Going once around the shape passes each side once."
    },
    {
     "k": "The side from $(3, 4)$ to $(-1, 7)$ goes left $4$ and up $3$, so its length is $5$ too."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m6",
   "type": "mcq",
   "kind": "No complement",
   "stem": "Which angle has no complement?",
   "opts": [
    {
     "t": "$1^\\circ$",
     "fb": "Its complement is $89^\\circ$.",
     "ok": false,
     "y": "Took a tiny angle as having none."
    },
    {
     "t": "$45^\\circ$",
     "fb": "Its complement is also $45^\\circ$.",
     "ok": false,
     "y": "Thought the two cannot be equal."
    },
    {
     "t": "$89^\\circ$",
     "fb": "Its complement is $1^\\circ$.",
     "ok": false,
     "y": "Missed that a small complement counts."
    },
    {
     "t": "$95^\\circ$",
     "fb": "It is already larger than $90^\\circ$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A complement must be positive."
    },
    {
     "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 0,3 | arr 0,0 -0.261,2.989 | dot 0,0 | ang 0,0 3,0 -0.261,2.989 95° | rt 0,0 3,0 0,3]]",
     "c": "An angle of $95^\\circ$ is already past the right angle."
    },
    {
     "w": "$90 - 95$ is negative",
     "r": "Test each angle against $90$.",
     "rules": [
      [
       "Complementary angles",
       "two angles that add to $90^\\circ$",
       "the sum must be $90$"
      ]
     ],
     "y": "Together they fill a right angle."
    },
    {
     "k": "No positive angle added to $95$ gives $90$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m7",
   "type": "mcq",
   "kind": "Equal pair",
   "stem": "Two vertical angles add to $140^\\circ$. How big is each?",
   "opts": [
    {
     "t": "$140^\\circ$",
     "fb": "The $140$ is the total of both.",
     "ok": false,
     "y": "Read the sum as one angle."
    },
    {
     "t": "$40^\\circ$",
     "fb": "That takes $140$ from $180$.",
     "ok": false,
     "y": "Used the supplement."
    },
    {
     "t": "$70^\\circ$",
     "fb": "They are equal, so halve the sum.",
     "ok": true
    },
    {
     "t": "$20^\\circ$",
     "fb": "That takes $140$ from $160$.",
     "ok": false,
     "y": "Guessed a difference."
    }
   ],
   "sol": [
    {
     "p": "Vertical angles have the same size."
    },
    {
     "f": "[[geo auto 220 170 | arr 0,0 2.819,1.026 | arr 0,0 0,3 | arr 0,0 -2.819,-1.026 | arr 0,0 0,-3 | dot 0,0 | ang 0,0 2.819,1.026 0,3 ? | ang 0,0 -2.819,-1.026 0,-3 ?]]",
     "c": "Vertical angles are equal, so share the total in two."
    },
    {
     "w": "$140 \\div 2 = 70$",
     "r": "Share the sum.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "two equal angles"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "k": "Two equal angles of $70$ rebuild the stated total."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "In the figure, which angle makes a pair of corresponding angles with $\\angle 4$?\n\n[[plot -6 6 -4.5 4.5 | bare | seg -5,1.8 5,1.1 | seg -5,-1.9 5,-1.1 | seg -2.8,-3.9 2.8,3.9 | name 0.3,1.9 1 | name 1.9,1.8 2 | name 0,0.9 3 | name 1.7,0.7 4 | name -1.8,-1.1 5 | name -0.1,-1 6 | name -2.1,-2.3 7 | name -0.4,-2.2 8]]",
   "opts": [
    {
     "t": "$\\angle 6$",
     "fb": "This is a same-side interior pair.",
     "ok": false,
     "y": "Checked the side but not above or below."
    },
    {
     "t": "$\\angle 1$",
     "fb": "These are vertical angles at the same crossing.",
     "ok": false,
     "y": "Looked at one crossing only."
    },
    {
     "t": "$\\angle 5$",
     "fb": "This is an alternate interior pair.",
     "ok": false,
     "y": "Mixed up two names."
    },
    {
     "t": "$\\angle 8$",
     "fb": "Both are below their line, on the right of the transversal.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Corresponding angles have the same position at the two crossings. Describe the position of $\\angle 4$ first."
    },
    {
     "w": "$\\angle 4$ is below its line, on the right",
     "r": "Say where it is."
    },
    {
     "w": "$\\angle 8$ is below its line, on the right",
     "r": "Find the same position at the other crossing.",
     "rules": [
      [
       "Names of angle pairs",
       "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
       "$\\angle 4$ and $\\angle 8$"
      ]
     ],
     "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
    },
    {
     "k": "Slide the top crossing down along the transversal. $\\angle 4$ lands on $\\angle 8$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m9",
   "type": "mcq",
   "kind": "Find the matches",
   "stem": "The two lines are parallel and $\\angle 1 = 110^\\circ$. Which other angles also measure $110^\\circ$?\n\n[[geo auto 260 190 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.09,-2.5 5.366,6.5 | para 8,0 10,0 | para 8,4 10,4 | name 3.6,4.8 1 | name 5.5,4.8 2 | name 3.3,3.2 3 | name 5.2,3.2 4 | name 2.1,0.8 5 | name 4,0.8 6 | name 1.8,-0.8 7 | name 3.7,-0.8 8]]",
   "opts": [
    {
     "t": "$\\angle 2$, $\\angle 3$ and $\\angle 6$",
     "fb": "These are the $70^\\circ$ angles.",
     "ok": false,
     "y": "Picked the set of acute angles."
    },
    {
     "t": "$\\angle 5$ only",
     "fb": "Vertical angles of $\\angle 1$ and $\\angle 5$ are also equal to them.",
     "ok": false,
     "y": "Stopped after one matching angle."
    },
    {
     "t": "$\\angle 4$, $\\angle 6$ and $\\angle 7$",
     "fb": "$\\angle 6$ and $\\angle 7$ each measure $70^\\circ$.",
     "ok": false,
     "y": "Mixed one correct angle with two acute ones."
    },
    {
     "t": "$\\angle 4$, $\\angle 5$ and $\\angle 8$",
     "fb": "$\\angle 4$ is vertical to $\\angle 1$, $\\angle 5$ corresponds to $\\angle 1$, and $\\angle 8$ is vertical to $\\angle 5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the angles equal to $\\angle 1$ one link at a time: across its own crossing, then down to the other one."
    },
    {
     "w": "$\\angle 4 = \\angle 1$",
     "r": "Angle $4$ is straight across the first crossing.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "$\\angle 1$ and $\\angle 4$"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg -1.056,-2.9 1.056,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang 0.582,1.6 -4.5,1.6 1.056,2.9 110° | ang 0.582,1.6 4.5,1.6 -1.056,-2.9 ∠4 | ang -0.582,-1.6 -4.5,-1.6 1.056,2.9 ∠5 | ang -0.582,-1.6 4.5,-1.6 -1.056,-2.9 ∠8]]",
     "c": "The four marked angles are the wide ones. The other four are narrow."
    },
    {
     "w": "$\\angle 5 = \\angle 1$",
     "r": "Angle $5$ sits where angle $1$ sits, at the lower crossing.",
     "rules": [
      [
       "Corresponding angles",
       "parallel lines make equal angles in matching positions",
       "$\\angle 1$ and $\\angle 5$"
      ]
     ],
     "y": "Slide one parallel line onto the other and the two crossings fit exactly on top of each other."
    },
    {
     "w": "$\\angle 8 = \\angle 5$",
     "r": "Go across the lower crossing.",
     "rules": [
      [
       "Vertical angles",
       "the opposite angles at a crossing are equal",
       "$\\angle 5$ and $\\angle 8$"
      ]
     ],
     "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
    },
    {
     "k": "All four are the obtuse angles in the picture, and the other four are acute."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Two same-side interior angles are $(2x)^\\circ$ and $(3x + 30)^\\circ$. A student sets them equal and finds a negative $x$. What should the student do?",
   "opts": [
    {
     "t": "Solve $2x + (3x + 30) = 180$",
     "fb": "Same-side interior angles add to $180^\\circ$ when the lines are parallel.",
     "ok": true
    },
    {
     "t": "Change the sign of the answer",
     "fb": "The equation is wrong, not only the sign.",
     "ok": false,
     "y": "Tried to repair the answer."
    },
    {
     "t": "Solve $2x + (3x + 30) = 90$",
     "fb": "The total for parallel lines is $180^\\circ$.",
     "ok": false,
     "y": "Used the wrong total."
    },
    {
     "t": "Say that the lines can never be parallel",
     "fb": "With $x = 30$ they are.",
     "ok": false,
     "y": "Trusted the wrong equation."
    }
   ],
   "sol": [
    {
     "p": "A negative angle is a sign to check the equation. Which rule goes with this pair?"
    },
    {
     "w": "$2x + (3x + 30) = 180$",
     "r": "Same-side interior angles need the sum.",
     "rules": [
      [
       "Showing that lines are parallel",
       "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
       "same-side interior angles $(2x)^\\circ$ and $(3x + 30)^\\circ$"
      ]
     ],
     "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
    },
    {
     "w": "$5x = 150$, so $x = 30$",
     "r": "Combine, subtract $30$ and divide by $5$."
    },
    {
     "k": "The angles are $60^\\circ$ and $120^\\circ$, and $60 + 120 = 180$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A pyramid",
   "stem": "A pyramid has a square base $ABCD$ and a top $T$.\n\n[[geo auto 260 210 | poly 0,0 5,0 4,5 | seg 5,0 7,1.8 | seg 7,1.8 4,5 | dash 0,0 2,1.8 | dash 2,1.8 7,1.8 | dash 2,1.8 4,5 | tag 0,0 sw A | tag 5,0 s B | tag 7,1.8 e C | tag 2,1.8 se D | tag 4,5 n T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Name the plane of the front face in two ways.",
     "sol": [
      {
       "p": "A plane is named by three points that are not on one line. The front face has three corners."
      },
      {
       "w": "Plane $ABT$",
       "r": "Use the three corners of the front face.",
       "m": "A1",
       "rules": [
        [
         "Naming a plane",
         "three points of the plane that are not on one line",
         "$A$, $B$ and $T$ are not on one line"
        ]
       ],
       "y": "Many planes pass through one line, so points on a line do not fix a single plane."
      },
      {
       "w": "Plane $TAB$",
       "r": "Write the letters in another order.",
       "m": "A1"
      },
      {
       "k": "$C$ and $D$ are at the back, so a name with one of them would be another plane."
      }
     ],
     "ans": "For example plane $ABT$ and plane $TAB$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Are $A$, $B$, $C$ and $D$ coplanar? Are $B$, $C$, $D$ and $T$ coplanar? Explain.",
     "sol": [
      {
       "p": "For each set, find a flat surface that holds three of the points. Then check the fourth."
      },
      {
       "w": "Yes: all four are in the base",
       "r": "The base is flat.",
       "m": "A1"
      },
      {
       "w": "No: $B$, $C$ and $D$ are in the base, but $T$ is above it",
       "r": "Check the fourth point.",
       "m": "R1",
       "rules": [
        [
         "Collinear and coplanar",
         "collinear points are on one line; coplanar points are in one plane",
         "$T$ is not in the plane of the base"
        ]
       ],
       "y": "Two points always share a line and three points always share a plane, so the question starts with one point more."
      },
      {
       "k": "$T$ is the only corner that is not in the base, so any four coplanar corners must be $A$, $B$, $C$ and $D$."
      }
     ],
     "ans": "Yes; no"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Shops on a street",
   "stem": "Three shops are on a straight street. The bakery, $B$, is between the cafe, $C$, and the drugstore, $D$. $CB = 6x - 5$ and $BD = 4x + 9$, in meters. The cafe is $124$ m from the drugstore.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Draw the street. The bakery cuts the whole distance into two parts."
      },
      {
       "f": "[[geo auto 320 90 | seg 0,0 10,0 | dot 0,0 | dot 5.4,0 | dot 10,0 | tag 0,0 n C | tag 5.4,0 n B | tag 10,0 n D | side 0,0 5.4,0 6x − 5 | side 5.4,0 10,0 4x + 9]]",
       "c": "Mark the shops and the two parts."
      },
      {
       "w": "$(6x - 5) + (4x + 9) = 124$",
       "r": "Write that the parts make $CD$.",
       "m": "M1",
       "rules": [
        [
         "Segment addition",
         "if $B$ is between $A$ and $C$, then $AB + BC = AC$",
         "$CB = 6x - 5$, $BD = 4x + 9$, $CD = 124$"
        ]
       ],
       "y": "The two parts fill the whole segment, with no gap and no overlap."
      },
      {
       "w": "$10x + 4 = 124$",
       "r": "Combine like terms.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$6x$ and $4x$, $-5$ and $9$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$x = 12$",
       "r": "Subtract $4$, then divide by $10$.",
       "m": "A1"
      },
      {
       "k": "The parts are $67$ m and $57$ m, and together they make $124$ m."
      }
     ],
     "ans": "$x = 12$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A bus stop is at the midpoint of $\\overline{CD}$. How far is it from the bakery?",
     "sol": [
      {
       "p": "Find the distance from the cafe to the bus stop and to the bakery. Then compare."
      },
      {
       "w": "The bus stop is $\\dfrac{124}{2} = 62$ m from the cafe",
       "r": "Take half of the whole.",
       "m": "M1",
       "rules": [
        [
         "Midpoint of a segment",
         "$M$ is the midpoint of $AB$ when $AM = MB$",
         "$CD = 124$"
        ]
       ],
       "y": "It cuts the segment into two equal parts, and anything that passes through it there is a segment bisector."
      },
      {
       "w": "$67 - 62 = 5$ m",
       "r": "The bakery is $6(12) - 5 = 67$ m from the cafe.",
       "m": "A1"
      },
      {
       "k": "From the other end: the bus stop is $62$ m from $D$ and the bakery is $57$ m from $D$, which also differ by $5$ m."
      }
     ],
     "ans": "$5$ m"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Middle of a road",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the midpoint of the segment from $(7, -3)$ to $(-2, 9)$.",
     "sol": [
      {
       "p": "Use the mean of each pair of coordinates. A fraction is possible."
      },
      {
       "w": "$\\left(\\dfrac{7 + (-2)}{2}, \\dfrac{-3 + 9}{2}\\right)$",
       "r": "Substitute the coordinates.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(7, -3)$ and $(-2, 9)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$(2.5, 3)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "$2.5$ is $4.5$ from both $7$ and $-2$, and $3$ is $6$ from both $-3$ and $9$."
      }
     ],
     "ans": "$(2.5, 3)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The middle of a straight road is at $(-3, 2)$ on a map. One end is at $(-9, -1)$. Find the other end.",
     "sol": [
      {
       "p": "Let the other end be $(x, y)$ and put everything into the midpoint formula."
      },
      {
       "w": "$\\dfrac{-9 + x}{2} = -3$ and $\\dfrac{-1 + y}{2} = 2$",
       "r": "Write one equation for each coordinate.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(-9, -1)$, $(x, y)$, midpoint $(-3, 2)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$x = 3$",
       "r": "Multiply by $2$, then add $9$.",
       "m": "A1"
      },
      {
       "w": "$y = 5$",
       "r": "Multiply by $2$, then add $1$.",
       "m": "A1"
      },
      {
       "k": "The step from the first end to the middle is right $6$, up $3$. From $(-3, 2)$ it leads to $(3, 5)$."
      }
     ],
     "ans": "$(3, 5)$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A path with a fountain",
   "stem": "A straight path goes from $P(-5, 6)$ to $Q$. A fountain, $M(1, -2)$, is exactly in the middle of the path. The units are meters.\n\n[[plot -8 10 -12 8 | seg -5,6 1,-2 cc | pt -5,6 ne P(−5, 6) | pt 1,-2 ne M(1, −2) | step 2 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of $Q$.",
     "sol": [
      {
       "p": "From $P$ to $M$ is half of the path, so the same move again leads from $M$ to $Q$."
      },
      {
       "w": "From $P$ to $M$: right $6$ and down $8$",
       "r": "Subtract the coordinates of $P$ from those of $M$.",
       "m": "M1"
      },
      {
       "w": "$Q = (1 + 6, -2 - 8) = (7, -10)$",
       "r": "Make the same move from $M$.",
       "m": "A1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$M = (1, -2)$ is the mean of $P$ and $Q$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "k": "The means are $\\dfrac{-5 + 7}{2} = 1$ and $\\dfrac{6 + (-10)}{2} = -2$."
      }
     ],
     "ans": "$Q(7, -10)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the length of the whole path.",
     "sol": [
      {
       "p": "It is enough to measure the half from $P$ to $M$ and double it."
      },
      {
       "w": "$PM = \\sqrt{(1 - (-5))^2 + (-2 - 6)^2}$",
       "r": "Substitute $P$ and $M$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(x_1, y_1) = (-5, 6)$, $(x_2, y_2) = (1, -2)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$PM = \\sqrt{36 + 64} = 10$",
       "r": "Square, add and take the root.",
       "m": "A1"
      },
      {
       "w": "$2 \\times 10 = 20$ m",
       "r": "Double it, because $M$ is the middle.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 10 -12 8 | seg -5,6 7,-10 cc | pt -5,6 ne P(−5, 6) | pt 1,-2 ne M(1, −2) | pt 7,-10 ne Q(7, −10) | step 2 2]]",
       "c": ""
      },
      {
       "k": "Directly from $P$ to $Q$ the changes are $12$ and $-16$, and $\\sqrt{144 + 256} = 20$."
      }
     ],
     "ans": "$20$ m"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Three trees",
   "stem": "Three trees are at $P(-5, 0)$, $Q(1, 8)$ and $R(1, -3)$ on a plan in meters.\n\n[[plot -9 7 -5 10 | grid | step 2 2 | poly -5,0 1,8 1,-3 | tag -5,0 nw P | tag 1,8 ne Q | tag 1,-3 se R]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the lengths $QR$ and $PQ$.",
     "sol": [
      {
       "p": "$\\overline{QR}$ is vertical, so count. $\\overline{PQ}$ is slanted, so use the formula."
      },
      {
       "w": "$QR = 8 - (-3) = 11$ m",
       "r": "Subtract the $y$-values.",
       "m": "A1"
      },
      {
       "w": "$PQ = \\sqrt{(1 - (-5))^2 + (8 - 0)^2}$",
       "r": "Substitute $P$ and $Q$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$P(-5, 0)$ and $Q(1, 8)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$PQ = \\sqrt{36 + 64} = 10$ m",
       "r": "Square, add, and take the root.",
       "m": "A1"
      },
      {
       "k": "$P$ is $6$ m to the left of $\\overline{QR}$, and $6$, $8$ and $10$ make a right triangle."
      }
     ],
     "ans": "$QR = 11$ m and $PQ = 10$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A rope goes around all three trees. Find its length to the nearest tenth of a meter.",
     "sol": [
      {
       "p": "One side is still missing. Find it, then add the three sides."
      },
      {
       "w": "$PR = \\sqrt{(1 - (-5))^2 + (-3 - 0)^2} = \\sqrt{45}$",
       "r": "Use $P$ and $R$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$P(-5, 0)$ and $R(1, -3)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$11 + 10 + \\sqrt{45}$",
       "r": "Add the three sides.",
       "m": "M1",
       "rules": [
        [
         "Perimeter on a grid",
         "add the lengths of all the sides, with the distance formula for slanted sides",
         "$11$, $10$ and $\\sqrt{45}$"
        ]
       ],
       "y": "Going once around the shape passes each side once."
      },
      {
       "w": "$27.7$ m",
       "r": "Use a calculator, then round.",
       "m": "A1"
      },
      {
       "k": "$\\sqrt{45}$ is between $6$ and $7$, so the total is between $27$ and $28$."
      }
     ],
     "ans": "$27.7$ m"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Three times as large",
   "stem": "The supplement of an angle is $3$ times its complement.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the angle.",
     "sol": [
      {
       "p": "Let $a$ be the angle and write both partners."
      },
      {
       "f": "[[geo auto 220 170 | arr 0,0 3,0 | arr 0,0 2.121,2.121 | arr 0,0 0,3 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 2.121,2.121 a | rt 0,0 3,0 0,3 | name 0.7,1.9 90 − a | name -1.5,1.2 90°]]",
       "c": "Let $a$ be the angle. Its complement reaches the right angle and its supplement reaches the straight line."
      },
      {
       "w": "$180 - a = 3(90 - a)$",
       "r": "Write the equation.",
       "m": "M1"
      },
      {
       "w": "$180 - a = 270 - 3a$",
       "r": "Expand the bracket.",
       "m": "M1"
      },
      {
       "w": "$a = 45$",
       "r": "Solve $2a = 90$.",
       "m": "A1",
       "rules": [
        [
         "Supplementary angles",
         "two angles that add to $180^\\circ$",
         "$a$ and $180 - a$"
        ]
       ],
       "y": "Together they fill a straight angle."
      },
      {
       "k": "The complement is $45$ and the supplement is $135$."
      }
     ],
     "ans": "$45^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Name the supplement as acute, right or obtuse.",
     "sol": [
      {
       "p": "Compare it with $90$."
      },
      {
       "w": "$135^\\circ$ is obtuse",
       "r": "Name it.",
       "m": "A1"
      },
      {
       "k": "It sits between $90$ and $180$."
      }
     ],
     "ans": "Obtuse"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A straight angle split",
   "stem": "A straight angle is split into two parts, and one is $46^\\circ$ more than the other.\n\n[[geo auto | arr 0,0 3,0 | arr 0,0 1.17,2.76 | arr 0,0 -3,0 | dot 0,0 | ang 0,0 3,0 1.17,2.76 a° | ang 0,0 1.17,2.76 -3,0 (a+46)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find both angles.",
     "sol": [
      {
       "p": "Let $a$ be the smaller angle."
      },
      {
       "w": "$a + (a + 46) = 180$",
       "r": "Add the parts.",
       "m": "M1"
      },
      {
       "w": "$67^\\circ$ and $113^\\circ$",
       "r": "Solve $2a = 134$.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$a$ and $a + 46$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "The two answers differ by $46$, just as described."
      }
     ],
     "ans": "$67^\\circ$, $113^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What is the complement of the smaller angle?",
     "sol": [
      {
       "p": "Take it from a right angle."
      },
      {
       "w": "$90 - 67 = 23^\\circ$",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Complementary angles",
         "two angles that add to $90^\\circ$",
         "$67$ and $23$"
        ]
       ],
       "y": "Together they fill a right angle."
      },
      {
       "k": "Adding $23$ to the smaller angle gives a right angle."
      }
     ],
     "ans": "$23^\\circ$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Lines in a classroom",
   "stem": "A classroom has the shape of a box. $\\overline{AB}$ is along the bottom of the front wall.\n\n[[geo auto 320 190 | poly 0,0 6,0 6,2.8 0,2.8 | seg 6,0 8.2,1.5 | seg 8.2,1.5 8.2,4.3 | seg 8.2,4.3 6,2.8 | seg 8.2,4.3 2.2,4.3 | seg 2.2,4.3 0,2.8 | dash 0,0 2.2,1.5 | dash 2.2,1.5 8.2,1.5 | dash 2.2,1.5 2.2,4.3 | tag 0,0 sw A | tag 6,0 s B | tag 6,2.8 se C | tag 0,2.8 w D | tag 2.2,1.5 nw E | tag 8.2,1.5 e F | tag 8.2,4.3 ne G | tag 2.2,4.3 nw H]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Say if each pair of lines is parallel, perpendicular or skew: $AB$ and $HG$; $\\; AB$ and $BF$; $\\; AB$ and $EH$.",
     "sol": [
      {
       "p": "For each pair, ask if the lines meet. If they do not, ask if they go the same way."
      },
      {
       "w": "$AB$ and $HG$: parallel",
       "r": "They go the same way and never meet.",
       "m": "A1"
      },
      {
       "w": "$AB$ and $BF$: perpendicular",
       "r": "They meet at $B$ in a square corner of the floor.",
       "m": "A1"
      },
      {
       "w": "$AB$ and $EH$: skew",
       "r": "One goes along the floor and the other goes up at the back. They never meet.",
       "m": "A1",
       "rules": [
        [
         "Parallel, perpendicular and skew",
         "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
         "compare each line with $AB$"
        ]
       ],
       "y": "Lines that never meet are parallel only if some flat surface holds both of them."
      },
      {
       "k": "$A$, $B$, $G$ and $H$ are in one plane, but $A$, $B$, $E$ and $H$ are not."
      }
     ],
     "ans": "Parallel; perpendicular; skew"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A student says that the floor and the ceiling are \"skew planes\". Correct the student.",
     "sol": [
      {
       "p": "Think about what \"skew\" needs, and about two planes that never meet."
      },
      {
       "w": "The floor and the ceiling are parallel planes",
       "r": "Two planes that never meet are parallel.",
       "m": "A1"
      },
      {
       "w": "The word \"skew\" is used for lines",
       "r": "Skew lines are not in one plane.",
       "m": "R1",
       "rules": [
        [
         "Parallel, perpendicular and skew",
         "parallel: same plane, never meet; perpendicular: meet at $90^\\circ$; skew: not in one plane, never meet",
         "skew lines"
        ]
       ],
       "y": "Lines that never meet are parallel only if some flat surface holds both of them."
      },
      {
       "k": "The height of the room is the same everywhere, so the floor and the ceiling never get closer."
      }
     ],
     "ans": "They are parallel planes; only lines can be skew"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A road across two streets",
   "stem": "A straight road crosses two parallel streets. The two angles shown are on the same side of the road.\n\n[[geo auto 300 200 | seg 0,0 10,0 | seg 0,4 10,4 | seg 7.91,-2.5 4.634,6.5 | para 2,0 3,0 | para 2,4 3,4 | ang 7,0 10,0 5.544,4 (x + 40)° | ang 5.544,4 7,0 10,4 x°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the two angles.",
     "sol": [
      {
       "p": "The two angles are between the streets on one side of the road, so they add to $180^\\circ$."
      },
      {
       "w": "$x + (x + 40) = 180$",
       "r": "Add the pair.",
       "m": "M1",
       "rules": [
        [
         "Same-side interior angles",
         "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
         "$x$ and $x + 40$"
        ]
       ],
       "y": "One of them equals an angle that makes a straight line with the other."
      },
      {
       "w": "$2x = 140$, so $x = 70$",
       "r": "Subtract $40$, then divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$70^\\circ$ and $110^\\circ$",
       "r": "Add $40$ to get the other angle.",
       "m": "A1"
      },
      {
       "k": "The angles differ by $40^\\circ$, as the labels say they should."
      }
     ],
     "ans": "$70^\\circ$ and $110^\\circ$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "What angle does the road make with the upper street, on the other side of the road from the $x^\\circ$ angle and between the two streets?",
     "sol": [
      {
       "p": "Look along the upper street: the two angles there make a straight line."
      },
      {
       "f": "[[geo auto 250 190 | seg -4.5,1.6 4.5,1.6 | seg -4.5,-1.6 4.5,-1.6 | seg 1.056,-2.9 -1.056,2.9 | para 3.3,1.6 4.5,1.6 | para 3.3,-1.6 4.5,-1.6 | ang -0.582,1.6 4.5,1.6 1.056,-2.9 70° | ang -0.582,1.6 -4.5,1.6 1.056,-2.9 ?]]",
       "c": ""
      },
      {
       "w": "$180^\\circ - 70^\\circ = 110^\\circ$",
       "r": "Take $x^\\circ$ from the straight line.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "next to the $x^\\circ$ angle"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "k": "It equals the $(x + 40)^\\circ$ angle, its alternate interior partner."
      }
     ],
     "ans": "$110^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Checking a frame",
   "stem": "A wooden frame has two rails and a diagonal bar.\n\n[[geo auto 300 180 | seg 0,0 10,0 | seg 0,4 10,4 | seg 2.3,-1.9 7.9,6 | ang 6.482,4 0,4 3.647,0 (7x − 1)° | ang 3.647,0 10,0 6.482,4 (5x + 15)°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the value of $x$ that makes the rails parallel.",
     "sol": [
      {
       "p": "Both angles are between the rails, on opposite sides of the bar. They are alternate interior angles."
      },
      {
       "w": "$7x - 1 = 5x + 15$",
       "r": "Set the alternate angles equal.",
       "m": "M1",
       "rules": [
        [
         "Showing that lines are parallel",
         "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
         "alternate angles $(7x - 1)^\\circ$ and $(5x + 15)^\\circ$"
        ]
       ],
       "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
      },
      {
       "w": "$2x = 16$",
       "r": "Subtract $5x$ and add $1$.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$x = 8$",
       "r": "Divide by $2$.",
       "m": "A1"
      },
      {
       "k": "Both angles are $55^\\circ$: $7(8) - 1 = 55$ and $5(8) + 15 = 55$."
      }
     ],
     "ans": "$x = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "In another frame, the same-side interior angles are $88^\\circ$ and $93^\\circ$. Are its rails parallel? Explain.",
     "sol": [
      {
       "p": "For this pair the test is the sum."
      },
      {
       "w": "$88 + 93 = 181$",
       "r": "Add the two angles.",
       "m": "M1",
       "rules": [
        [
         "Showing that lines are parallel",
         "equal corresponding or alternate angles, or same-side interior angles that add to $180^\\circ$",
         "the sum must be $180^\\circ$"
        ]
       ],
       "y": "Lines that are not parallel meet on one side, and then these angles cannot match."
      },
      {
       "w": "No, because the sum is not $180^\\circ$",
       "r": "Compare with $180$.",
       "m": "R1"
      },
      {
       "k": "One of the angles would need to be $1^\\circ$ smaller."
      }
     ],
     "ans": "No, the sum is $181^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A walking route",
   "stem": "On a town map, the school is at $S(-6, 2)$, the park is at $P(6, 7)$ and the library is at $L(6, 2)$. One unit is $1$ km.\n\n[[plot -9 9 -2 10 | grid | step 1 1 | poly -6,2 6,7 6,2 | tag -6,2 w S | tag 6,7 n P | tag 6,2 e L]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the distance from the school to the park.",
     "sol": [
      {
       "p": "$\\overline{SP}$ is slanted, so use the distance formula."
      },
      {
       "w": "$SP = \\sqrt{(6 - (-6))^2 + (7 - 2)^2}$",
       "r": "Substitute $S$ and $P$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$S(-6, 2)$ and $P(6, 7)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$SP = \\sqrt{144 + 25} = \\sqrt{169}$",
       "r": "Square and add.",
       "m": "M1"
      },
      {
       "w": "$SP = 13$ km",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "The route is longer than the $12$ km across and shorter than $12 + 5 = 17$ km."
      }
     ],
     "ans": "$13$ km"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A shelter is halfway between the school and the park. Find its coordinates.",
     "sol": [
      {
       "p": "\"Halfway\" means the midpoint."
      },
      {
       "w": "$\\left(\\dfrac{-6 + 6}{2}, \\dfrac{2 + 7}{2}\\right)$",
       "r": "Substitute the coordinates.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$S(-6, 2)$ and $P(6, 7)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$(0, 4.5)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "The $y$-axis cuts the map in the middle between $S$ and $P$, so $x = 0$ makes sense."
      }
     ],
     "ans": "$(0, 4.5)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Nan walks from the school to the park, then to the library, then back to the school. How far does Nan walk?",
     "sol": [
      {
       "p": "The walk goes around the triangle, so add all three sides."
      },
      {
       "w": "$PL = 7 - 2 = 5$ and $LS = 6 - (-6) = 12$",
       "r": "Subtract coordinates for the sides on the grid.",
       "m": "M1"
      },
      {
       "w": "$13 + 5 + 12 = 30$ km",
       "r": "Add the three sides.",
       "m": "A1",
       "rules": [
        [
         "Perimeter on a grid",
         "add the lengths of all the sides, with the distance formula for slanted sides",
         "$13$, $5$ and $12$"
        ]
       ],
       "y": "Going once around the shape passes each side once."
      },
      {
       "k": "The sides on the grid make $17$ km, and the slanted side adds $13$ km more."
      }
     ],
     "ans": "$30$ km"
    }
   ],
   "marks": 7,
   "pages": [
    3,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "b5-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A ladder",
   "stem": "Two steps of a ladder and one side rail are shown.\n\n[[geo auto 280 200 | seg 0,0 9,0 | seg 0,4 9,4 | seg 3.7,-2 5.6,6.2 | ang 5.09,4 0,4 4.163,0 (6x + 5)° | ang 4.163,0 0,0 5.09,4 (7x + 6)° | name 9.5,4 u | name 9.5,0 v]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Name this pair of angles.",
     "sol": [
      {
       "p": "Check if the angles are between the steps, and on which side of the rail they are."
      },
      {
       "w": "Same-side interior angles",
       "r": "Both are between $u$ and $v$, on the left of the rail.",
       "m": "A1",
       "rules": [
        [
         "Names of angle pairs",
         "corresponding: same position; alternate: opposite sides of the transversal; same-side interior: same side, between the lines",
         "$(6x + 5)^\\circ$ and $(7x + 6)^\\circ$"
        ]
       ],
       "y": "The names give the place of the two angles only. They say nothing about sizes until the lines are parallel."
      },
      {
       "k": "Alternate angles would be on different sides of the rail, and these two are not."
      }
     ],
     "ans": "Same-side interior angles"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The steps are parallel. Find $x$ and the two angles.",
     "sol": [
      {
       "p": "Parallel lines make same-side interior angles add to $180^\\circ$."
      },
      {
       "w": "$(6x + 5) + (7x + 6) = 180$",
       "r": "Add the two angles.",
       "m": "M1",
       "rules": [
        [
         "Same-side interior angles",
         "between parallel lines, on one side of the crossing line, they add to $180^\\circ$",
         "$(6x + 5)^\\circ$ and $(7x + 6)^\\circ$"
        ]
       ],
       "y": "One of them equals an angle that makes a straight line with the other."
      },
      {
       "w": "$13x = 169$, so $x = 13$",
       "r": "Combine like terms, subtract $11$ and divide by $13$.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$6x$ and $7x$, $5$ and $6$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$83^\\circ$ and $97^\\circ$",
       "r": "Put $x = 13$ into both expressions.",
       "m": "A1"
      },
      {
       "k": "One angle is a little less than $90^\\circ$ and the other is the same amount more, so together they make a straight angle."
      }
     ],
     "ans": "$x = 13$; $\\; 83^\\circ$ and $97^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the other three angles at the crossing of the rail and step $u$.",
     "sol": [
      {
       "p": "At one crossing, use a linear pair and vertical angles."
      },
      {
       "w": "$180^\\circ - 83^\\circ = 97^\\circ$",
       "r": "The angle beside $83^\\circ$ on the same line.",
       "m": "M1",
       "rules": [
        [
         "Linear pair",
         "two adjacent angles whose outer sides make a line add to $180^\\circ$",
         "one angle is $83^\\circ$"
        ]
       ],
       "y": "Together they fill one side of a straight line."
      },
      {
       "w": "$97^\\circ$, $83^\\circ$ and $97^\\circ$",
       "r": "The other two are opposite these angles.",
       "m": "A1",
       "rules": [
        [
         "Vertical angles",
         "the opposite angles at a crossing are equal",
         "$83^\\circ$ and $97^\\circ$"
        ]
       ],
       "y": "Each one makes a straight line with the same neighbor, so both are $180^\\circ$ minus that neighbor."
      },
      {
       "k": "All four angles make a full turn: $83 + 97 + 83 + 97 = 360$."
      }
     ],
     "ans": "$97^\\circ$, $83^\\circ$ and $97^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    7,
    9,
    10
   ],
   "calc": true
  }
 ]
};
