window.UNITS=window.UNITS||{};
window.UNITS.e2={
 "id": "e2",
 "no": 2,
 "title": "Transformations",
 "pages": [
  {
   "n": 1,
   "title": "Congruent figures",
   "skills": "Congruent figures",
   "topic": "Congruence and transformations",
   "uses": [],
   "goal": "Match the corresponding angles and sides of congruent figures and use them to find unknown lengths.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e2-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Two figures are congruent when",
     "opts": [
      {
       "t": "they face the same direction",
       "fb": "Position and direction do not matter.",
       "ok": false,
       "y": "Thought a figure must sit the same way to be congruent."
      },
      {
       "t": "they have the same shape and the same size",
       "fb": "Corresponding sides and angles are equal.",
       "ok": true
      },
      {
       "t": "they have the same area only",
       "fb": "Different shapes can share an area.",
       "ok": false,
       "y": "Took equal area to mean that two figures match."
      },
      {
       "t": "they have the same shape only",
       "fb": "That describes similar figures.",
       "ok": false,
       "y": "Picked the description where only the size may change."
      }
     ],
     "sol": [
      {
       "p": "Congruent comes down to one test: could you pick up one figure and lay it exactly on the other?"
      },
      {
       "f": "[[geo auto 300 150 | poly 0,0 5,0 1.5,3 | tick 0,0 5,0 1 | tick 5,0 1.5,3 2 | tick 1.5,3 0,0 3 | poly 12,3.3 7,3.3 10.5,0.3 | tick 12,3.3 7,3.3 1 | tick 7,3.3 10.5,0.3 2 | tick 10.5,0.3 12,3.3 3]]",
       "c": "The second triangle is the first one turned around. Every side has an equal partner."
      },
      {
       "w": "Same shape and same size",
       "r": "Recall the meaning of congruent.",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "every pair of matching parts is equal"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "k": "A figure slid to a new place still fits on the original exactly."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Triangle $ABC$ is congruent to triangle $PQR$. Which side matches $BC$?\n\n[[geo auto 320 180 | poly 0,0 5,0 1.5,3 | tag 0,0 sw A | tag 5,0 e B | tag 1.5,3 n C | poly 8,0 13,0 9.5,3 | tag 8,0 sw P | tag 13,0 e Q | tag 9.5,3 n R]]",
     "opts": [
      {
       "t": "$QR$",
       "fb": "The letters are in the same order, so $B$ matches $Q$ and $C$ matches $R$.",
       "ok": true
      },
      {
       "t": "$PQ$",
       "fb": "$PQ$ matches $AB$.",
       "ok": false,
       "y": "Paired the side with the one in the first two positions."
      },
      {
       "t": "$PR$",
       "fb": "$PR$ matches $AC$.",
       "ok": false,
       "y": "Paired the side with the one in the first and last positions."
      },
      {
       "t": "$BC$ has no partner",
       "fb": "Every side has a partner.",
       "ok": false,
       "y": "Looked for the same letters instead of the same positions."
      }
     ],
     "sol": [
      {
       "p": "The statement lists the vertices in matching order, so use the positions of $B$ and $C$."
      },
      {
       "f": "[[geo auto 320 180 | poly 0,0 5,0 1.5,3 | tag 0,0 sw A | tag 5,0 e B | tag 1.5,3 n C | tick 5,0 1.5,3 1 | poly 8,0 13,0 9.5,3 | tag 8,0 sw P | tag 13,0 e Q | tag 9.5,3 n R | tick 13,0 9.5,3 1]]",
       "c": "The marks show the matching sides."
      },
      {
       "w": "$B \\to Q$ and $C \\to R$",
       "r": "Read the letters in matching order."
      },
      {
       "w": "$BC$ matches $QR$",
       "r": "Matching sides join matching vertices.",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "the order of the letters gives the pairs"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "k": "The other two pairs are then $AB$ with $PQ$ and $AC$ with $PR$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A $3$ by $8$ rectangle and a $4$ by $6$ rectangle both have area $24$. Are they congruent?\n\n[[geo auto 320 180 | poly 0,0 8,0 8,3 0,3 | side 8,0 0,0 8 | side 8,3 8,0 3 | poly 11,0 17,0 17,4 11,4 | side 17,0 11,0 6 | side 17,4 17,0 4]]",
     "opts": [
      {
       "t": "No, their side lengths are different",
       "fb": "Congruent figures have equal corresponding sides.",
       "ok": true
      },
      {
       "t": "Yes, both are rectangles",
       "fb": "The sizes must match too.",
       "ok": false,
       "y": "Went by the type of shape and ignored its lengths."
      },
      {
       "t": "Yes, their areas are equal",
       "fb": "Equal area is not enough.",
       "ok": false,
       "y": "Treated equal area as equal shape."
      },
      {
       "t": "No, their perimeters are equal",
       "fb": "Their perimeters are $22$ and $20$.",
       "ok": false,
       "y": "Right verdict, but for a reason that is false."
      }
     ],
     "sol": [
      {
       "p": "Area alone cannot decide this. Compare the lengths of the sides."
      },
      {
       "w": "Sides $3, 8$ and $4, 6$ do not match",
       "r": "Compare the side lengths.",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "the side of length $8$ has no partner in the other rectangle"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "k": "One rectangle is $8$ long and the other only $6$, so neither can cover the other."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Matching parts",
     "stem": "Quadrilateral $ABCD$ is congruent to quadrilateral $EFGH$. $AB = 7$ cm and $\\angle C = 110^\\circ$.\n\n[[geo auto 330 180 | poly 0,0 5,0 5.6,2.9 1.686,5.316 | side 5,0 0,0 7 cm | ang 5.6,2.9 5,0 1.686,5.316 110° | tag 0,0 sw A | tag 5,0 se B | tag 5.6,2.9 e C | tag 1.686,5.316 nw D | poly 9,0 14,0 14.6,2.9 10.686,5.316 | tag 9,0 sw E | tag 14,0 se F | tag 14.6,2.9 e G | tag 10.686,5.316 nw H]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Which side matches $AB$, and how long is it?",
       "sol": [
        {
         "p": "Partners sit in the same positions in the names $ABCD$ and $EFGH$."
        },
        {
         "w": "$EF = 7$ cm",
         "r": "$A$ pairs with $E$ and $B$ with $F$, so $AB$ pairs with $EF$.",
         "m": "A1",
         "rules": [
          [
           "Congruent figures",
           "matching sides are equal, and matching angles are equal",
           "$EF = AB$"
          ]
         ],
         "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
        },
        {
         "k": "$E$ and $F$ are the first two letters, just as $A$ and $B$ are."
        }
       ],
       "ans": "$EF = 7$ cm"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "What is the measure of $\\angle G$?",
       "sol": [
        {
         "p": "Find the partner of $G$ from its place in the name."
        },
        {
         "w": "$\\angle G = \\angle C = 110^\\circ$",
         "r": "$G$ is third in $EFGH$ and $C$ is third in $ABCD$.",
         "m": "A1",
         "rules": [
          [
           "Congruent figures",
           "matching sides are equal, and matching angles are equal",
           "matching angles are equal"
          ]
         ],
         "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
        },
        {
         "k": "In the drawing the angle at $G$ opens as wide as the one at $C$."
        }
       ],
       "ans": "$110^\\circ$"
      }
     ],
     "marks": 2
    },
    {
     "id": "e2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use the perimeter",
     "stem": "Two kites are congruent. One has sides $y$, $y$, $y + 6$ and $y + 6$, in centimeters.\n\n[[geo auto 180 200 | poly 0,-3.6 1.9,0 0,1.3 -1.9,0 | side 1.9,0 0,-3.6 y + 6 | side 0,1.3 1.9,0 y | side -1.9,0 0,1.3 y | side 0,-3.6 -1.9,0 y + 6 | tick -1.9,0 0,1.3 1 | tick 0,1.3 1.9,0 1 | tick 0,-3.6 1.9,0 2 | tick -1.9,0 0,-3.6 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The perimeter of the other kite is $40$ cm. Find $y$.",
       "sol": [
        {
         "p": "Congruent kites have equal perimeters, so the four sides drawn here add to $40$ cm."
        },
        {
         "w": "$y + y + (y + 6) + (y + 6) = 40$",
         "r": "Add the four sides of this kite.",
         "m": "M1",
         "rules": [
          [
           "Congruent figures",
           "matching sides are equal, and matching angles are equal",
           "both kites have the same perimeter"
          ]
         ],
         "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
        },
        {
         "w": "$4y + 12 = 40$",
         "r": "Collect like terms.",
         "m": "M1"
        },
        {
         "w": "$y = 7$",
         "r": "Subtract $12$, then divide by $4$.",
         "m": "A1"
        },
        {
         "k": "The sides are $7, 7, 13$ and $13$, which add to $40$."
        }
       ],
       "ans": "$y = 7$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Congruent or not",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Triangle $1$ has sides $7, 24, 25$. Triangle $2$ has sides $9, 40, 41$. Are they congruent? Explain.",
       "sol": [
        {
         "p": "Congruent triangles have the same three lengths. Put each list in order and compare."
        },
        {
         "w": "$7 \\ne 9$, $24 \\ne 40$ and $25 \\ne 41$",
         "r": "Compare shortest with shortest, then middle, then longest.",
         "m": "M1"
        },
        {
         "w": "Not congruent",
         "r": "Every pair of matching sides would have to be equal.",
         "m": "R1",
         "rules": [
          [
           "Congruent figures",
           "matching sides are equal, and matching angles are equal",
           "matching sides must be equal"
          ]
         ],
         "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
        },
        {
         "k": "The perimeters, $56$ and $90$, differ too."
        }
       ],
       "ans": "Not congruent"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Two squares each have perimeter $36$ cm. Must they be congruent? Explain.",
       "sol": [
        {
         "p": "A square has only one length to choose. Find it from the perimeter."
        },
        {
         "w": "Each side is $36 \\div 4 = 9$ cm",
         "r": "Divide the perimeter by $4$.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 260 130 | poly 0,0 4,0 4,4 0,4 | side 4,0 0,0 9 cm | side 4,4 4,0 9 cm | poly 7,0 11,0 11,4 7,4 | side 11,0 7,0 9 cm | side 11,4 11,0 9 cm]]",
         "c": ""
        },
        {
         "w": "Yes: all squares with side $9$ cm are the same shape and size",
         "r": "A square is fixed by its side length.",
         "m": "R1",
         "rules": [
          [
           "Congruent figures",
           "matching sides are equal, and matching angles are equal",
           "all sides $9$ cm and all angles $90^\\circ$"
          ]
         ],
         "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
        },
        {
         "k": "Lay one such square on another and the four corners land on four corners."
        }
       ],
       "ans": "Yes"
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
   "title": "Translations",
   "skills": "Translations",
   "topic": "Congruence and transformations",
   "uses": [
    1
   ],
   "goal": "Slide figures in the coordinate plane and describe the slide with a rule.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e2-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A translation",
     "opts": [
      {
       "t": "slides every point the same distance in the same direction",
       "fb": "The figure does not turn or flip.",
       "ok": true
      },
      {
       "t": "turns a figure about a point",
       "fb": "That is a rotation.",
       "ok": false,
       "y": "Described a turn, where the sides change direction."
      },
      {
       "t": "flips a figure over a line",
       "fb": "That is a reflection.",
       "ok": false,
       "y": "Described a mirror image, where the order of the corners reverses."
      },
      {
       "t": "makes a figure larger",
       "fb": "That is a dilation.",
       "ok": false,
       "y": "Described a change of size, which a slide cannot make."
      }
     ],
     "sol": [
      {
       "p": "Think of sliding a shape across a table without twisting or lifting it."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly -5,-3 -2,-3 -5,-1 | image 0,0 3,0 0,2 | arr -5,-1 0,2 | arr -2,-3 3,0]]",
       "c": "Every point moves the same distance in the same direction."
      },
      {
       "w": "Every point moves by the same amount",
       "r": "Recall the meaning of a translation.",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "the same shift for every point"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "k": "In the picture the two arrows have equal length and the same direction."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$A(2, -1)$ is translated $3$ units left and $5$ units up. What is the image?",
     "opts": [
      {
       "t": "$(-1, 4)$",
       "fb": "$2 - 3 = -1$ and $-1 + 5 = 4$.",
       "ok": true
      },
      {
       "t": "$(7, -4)$",
       "fb": "The $3$ changes $x$ and the $5$ changes $y$.",
       "ok": false,
       "y": "Used each distance on the other coordinate."
      },
      {
       "t": "$(-1, -6)$",
       "fb": "Up adds to $y$.",
       "ok": false,
       "y": "Subtracted for the move up as well."
      },
      {
       "t": "$(5, -6)$",
       "fb": "Left subtracts from $x$ and up adds to $y$.",
       "ok": false,
       "y": "Got the sign of both moves backwards."
      }
     ],
     "sol": [
      {
       "p": "Left and right change $x$. Up and down change $y$. Left and down are the subtractions."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 2,-1 se A(2, −1) | guide 2,-1 -1,-1 | guide -1,-1 -1,4 | pt -1,4 w A′(−1, 4)]]",
       "c": "3 units left, then 5 units up."
      },
      {
       "w": "$(2 - 3, -1 + 5)$",
       "r": "Subtract $3$ from $x$ for left, and add $5$ to $y$ for up.",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "$3$ left and $5$ up"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "w": "$A' = (-1, 4)$",
       "r": "Work out each coordinate."
      },
      {
       "k": "From $(-1, 4)$, going $3$ right and $5$ down returns to $(2, -1)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Is a translated figure congruent to the original?",
     "opts": [
      {
       "t": "No, the position changes",
       "fb": "Position does not affect congruence.",
       "ok": false,
       "y": "Thought moving a figure changes what it is."
      },
      {
       "t": "Only if it moves left or right",
       "fb": "Any direction keeps the size.",
       "ok": false,
       "y": "Thought the direction of a slide matters."
      },
      {
       "t": "Yes, always",
       "fb": "A slide keeps all lengths and angles.",
       "ok": true
      },
      {
       "t": "Only if it moves a short way",
       "fb": "The distance does not matter.",
       "ok": false,
       "y": "Thought a long slide could stretch the figure."
      }
     ],
     "sol": [
      {
       "p": "Ask what a slide can change: the position, the lengths or the angles?"
      },
      {
       "f": "[[plot -6 7 -4 6 | grid | poly -5,-2 -2,-2 -4,2 | image 1,0 4,0 2,4 | tag -5,-2 sw A | tag -2,-2 se B | tag -4,2 n C | tag 1,0 sw A′ | tag 4,0 se B′ | tag 2,4 n C′]]",
       "c": "Every point slides the same way, so the shape and size stay the same."
      },
      {
       "w": "Lengths and angles do not change",
       "r": "A translation is a rigid motion.",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "every point gets the same shift, so no distance changes"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "k": "A side from $(0, 0)$ to $(3, 0)$ slid $4$ right is still $3$ units long."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Move the vertices",
     "stem": "Translate the triangle $4$ units right and $1$ unit down.\n\n[[plot -6 6 -4.5 4.5 | grid | tri -4,1 -1,1 -4,3 | name -4.4,0.6 A | name -0.9,0.6 B | name -4.4,3.2 C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Give the coordinates of $A'$, $B'$ and $C'$.",
       "sol": [
        {
         "p": "Write the move as a change to each coordinate, then apply it to one vertex at a time."
        },
        {
         "w": "$A(-4, 1) \\to A'(0, 0)$",
         "r": "Add $4$ to $x$ and subtract $1$ from $y$.",
         "m": "M1",
         "rules": [
          [
           "Translation rule",
           "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
           "$(x + 4, y - 1)$"
          ]
         ],
         "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
        },
        {
         "w": "$B(-1, 1) \\to B'(3, 0)$",
         "r": "Make the same change.",
         "m": "A1"
        },
        {
         "w": "$C(-4, 3) \\to C'(0, 2)$",
         "r": "Make the same change.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | poly -4,1 -1,1 -4,3 | image 0,0 3,0 0,2 | tag -4,1 sw A | tag -1,1 s B | tag -4,3 n C | tag 0,0 se A′ | tag 3,0 ne B′ | tag 0,2 ne C′]]",
         "c": ""
        },
        {
         "k": "Side $A'B'$ is $3$ units long, exactly like $AB$."
        }
       ],
       "ans": "$(0, 0)$, $(3, 0)$, $(0, 2)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the rule",
     "stem": "A point $P(5, -2)$ moves to $P'(-1, 6)$ by a translation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the rule.",
       "sol": [
        {
         "p": "A translation records how far the point moved: new coordinate minus old coordinate."
        },
        {
         "f": "[[plot -4 8 -3 7 | grid | pt 5,-2 e P | guide 5,-2 -1,-2 | guide -1,-2 -1,6 | pt -1,6 w P′ | tag 2,-2 n 6 left | tag -1,3 w 8 up]]",
         "c": ""
        },
        {
         "w": "$-1 - 5 = -6$ and $6 - (-2) = 8$",
         "r": "Subtract the old coordinates from the new ones.",
         "m": "M1"
        },
        {
         "w": "$(x, y) \\to (x - 6, y + 8)$",
         "r": "A negative change in $x$ is left, and a positive change in $y$ is up.",
         "m": "A1",
         "rules": [
          [
           "Translation rule",
           "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
           "$6$ left and $8$ up"
          ]
         ],
         "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
        },
        {
         "k": "Put $P$ in: $(5 - 6, -2 + 8) = (-1, 6)$, which is $P'$."
        }
       ],
       "ans": "$(x - 6, y + 8)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The same rule moves $Q$ to $Q'(2, 3)$. Where was $Q$?",
       "sol": [
        {
         "p": "This time the image is known, so work the move backwards."
        },
        {
         "w": "$x - 6 = 2$ and $y + 8 = 3$",
         "r": "Let $(x, y)$ be the start, and set its image equal to $Q'$.",
         "m": "M1",
         "rules": [
          [
           "Translation rule",
           "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
           "the same shift that moved $P$"
          ]
         ],
         "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
        },
        {
         "w": "$Q(8, -5)$",
         "r": "Add $6$ to $2$, and subtract $8$ from $3$.",
         "m": "A1"
        },
        {
         "k": "Moving $Q$ gives $(8 - 6, -5 + 8) = (2, 3)$."
        }
       ],
       "ans": "$(8, -5)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two slides",
     "stem": "A figure is translated by $(x, y) \\to (x + 3, y - 4)$ and then by $(x, y) \\to (x - 7, y + 1)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write one rule for both.",
       "sol": [
        {
         "p": "Two slides in a row make one slide. Add the moves across, then the moves up and down."
        },
        {
         "f": "[[plot -6 5 -6 2 | grid | guide 0,0 3,-4 | guide 3,-4 -4,-3 | seg 0,0 -4,-3 | pt 0,0 ne start | pt 3,-4 se after slide 1 | pt -4,-3 nw after slide 2]]",
         "c": "Follow one point. The dashed lines are the two slides and the solid line is the single slide."
        },
        {
         "w": "$3 - 7 = -4$ and $-4 + 1 = -3$",
         "r": "Add the changes in $x$, then the changes in $y$.",
         "m": "M1",
         "rules": [
          [
           "Translation rule",
           "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
           "each rule's changes, one after the other"
          ]
         ],
         "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
        },
        {
         "w": "$(x, y) \\to (x - 4, y - 3)$",
         "r": "Write the single translation.",
         "m": "A1"
        },
        {
         "k": "Follow $(0, 0)$: first to $(3, -4)$, then to $(-4, -3)$. The single move agrees."
        }
       ],
       "ans": "$(x - 4, y - 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What translation takes the final image back to the start?",
       "sol": [
        {
         "p": "To get back, undo the single translation from (a)."
        },
        {
         "w": "$4$ left and $3$ down must become $4$ right and $3$ up",
         "r": "A slide is undone by the opposite slide.",
         "m": "M1"
        },
        {
         "w": "$(x, y) \\to (x + 4, y + 3)$",
         "r": "Change both signs.",
         "m": "A1",
         "rules": [
          [
           "Translation rule",
           "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
           "$4$ right and $3$ up"
          ]
         ],
         "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
        },
        {
         "k": "Together, $-4 + 4 = 0$ and $-3 + 3 = 0$, so nothing has moved."
        }
       ],
       "ans": "$(x + 4, y + 3)$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Reflections",
   "skills": "Reflections",
   "topic": "Congruence and transformations",
   "uses": [
    2
   ],
   "goal": "Reflect figures in the $x$-axis and the $y$-axis and use the coordinate rules.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e2-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Reflecting $(x, y)$ in the $x$-axis gives",
     "opts": [
      {
       "t": "$(x, -y)$",
       "fb": "The point moves above or below the axis, so only $y$ changes sign.",
       "ok": true
      },
      {
       "t": "$(-x, y)$",
       "fb": "That is the reflection in the $y$-axis.",
       "ok": false,
       "y": "Used the other axis as the mirror."
      },
      {
       "t": "$(-x, -y)$",
       "fb": "That is a turn of $180^\\circ$.",
       "ok": false,
       "y": "Changed both signs, which is a half turn and not a mirror."
      },
      {
       "t": "$(y, x)$",
       "fb": "That is a reflection in the line $y = x$.",
       "ok": false,
       "y": "Swapped the coordinates, which mirrors in a slanted line."
      }
     ],
     "sol": [
      {
       "p": "The $x$-axis is flat, so the mirror image is straight above or below the point."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,2 n (x, y) | pt 3,-2 s (x, −y) | guide 3,2 3,-2]]",
       "c": "The x-axis is the mirror. Only the y-coordinate changes sign."
      },
      {
       "w": "The $x$-coordinate stays and $y$ changes sign",
       "r": "Picture the fold along the $x$-axis.",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "the mirror is the $x$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "The point $(3, 2)$ goes to $(3, -2)$, and both are $2$ units from the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Reflect $(-3, 5)$ in the $y$-axis.",
     "opts": [
      {
       "t": "$(3, -5)$",
       "fb": "Only one coordinate changes.",
       "ok": false,
       "y": "Changed both signs when there is only one mirror."
      },
      {
       "t": "$(-3, -5)$",
       "fb": "That reflects in the $x$-axis.",
       "ok": false,
       "y": "Used the $x$-axis as the mirror."
      },
      {
       "t": "$(3, 5)$",
       "fb": "The $x$-coordinate changes sign.",
       "ok": true
      },
      {
       "t": "$(5, -3)$",
       "fb": "The coordinates do not swap.",
       "ok": false,
       "y": "Swapped the coordinates."
      }
     ],
     "sol": [
      {
       "p": "The mirror stands upright, so the point jumps to the other side at the same height."
      },
      {
       "f": "[[plot -6 6 -2 7 | grid | pt -3,5 n (−3, 5) | pt 3,5 n (3, 5) | guide -3,5 3,5]]",
       "c": "The y-axis is the mirror."
      },
      {
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of $x$.",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "the mirror is the $y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "w": "$(-3, 5) \\to (3, 5)$",
       "r": "The sign of $-3$ changes, and $5$ stays."
      },
      {
       "k": "Each of the two points is $3$ units from the $y$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says a reflection and a translation give the same kind of image. What is different?",
     "opts": [
      {
       "t": "Nothing is different",
       "fb": "The orientation differs.",
       "ok": false,
       "y": "Missed that the flipped picture faces the other way."
      },
      {
       "t": "A translation turns the figure",
       "fb": "A translation only slides.",
       "ok": false,
       "y": "Mixed up a slide with a turn."
      },
      {
       "t": "A reflection flips the figure, a translation does not",
       "fb": "The order of the vertices reverses in a mirror image.",
       "ok": true
      },
      {
       "t": "A reflection changes the size",
       "fb": "Reflections keep the size.",
       "ok": false,
       "y": "Thought a mirror image could be a different size."
      }
     ],
     "sol": [
      {
       "p": "Go round the corners in the same order on each shape and see which way you travel."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly -5,1 -2,1 -5,3 | image 5,1 2,1 5,3 | image -5,-3.5 -2,-3.5 -5,-1.5]]",
       "c": "The image on the right is a reflection in the y-axis: it is flipped. The image below is a translation: it faces the same way."
      },
      {
       "w": "A mirror image reverses the orientation",
       "r": "Compare the order of the vertices.",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "one coordinate changes sign, which flips the figure"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "Writing seen in a mirror reads backwards. Writing that is only slid does not."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Across an axis",
     "stem": "[[plot -6 6 -4.5 4.5 | grid | tri 1,1 4,1 4,3 | name 0.6,0.6 A | name 4.1,0.6 B | name 4.1,3.2 C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Reflect the triangle in the $x$-axis. Give the image of each vertex.",
       "sol": [
        {
         "p": "Each corner crosses the mirror to the same distance on the other side."
        },
        {
         "w": "$(x, y) \\to (x, -y)$",
         "r": "Write what a mirror along the $x$-axis does.",
         "m": "M1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "the mirror is the $x$-axis"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "w": "$A'(1, -1)$ and $B'(4, -1)$",
         "r": "Change the sign of $y$.",
         "m": "A1"
        },
        {
         "w": "$C'(4, -3)$",
         "r": "Change the sign of $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | image 1,-1 4,-1 4,-3 | tag 1,1 w A | tag 4,1 e B | tag 4,3 n C | tag 1,-1 w A′ | tag 4,-1 e B′ | tag 4,-3 s C′]]",
         "c": ""
        },
        {
         "k": "$C$ is $3$ units above the axis and $C'$ is $3$ units below it."
        }
       ],
       "ans": "$(1, -1)$, $(4, -1)$, $(4, -3)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Reflect then slide",
     "stem": "$R(-2, 4)$ is reflected in the $y$-axis and then translated $3$ units down.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the final image.",
       "sol": [
        {
         "p": "Do the two moves in the order given. The slide starts where the reflection ends."
        },
        {
         "f": "[[plot -6 6 -2 7 | grid | pt -2,4 w R | guide -2,4 2,4 | pt 2,4 e reflected | guide 2,4 2,1 | pt 2,1 e R′ (2, 1)]]",
         "c": "Reflect across the $y$-axis first, then slide straight down."
        },
        {
         "w": "$(-2, 4) \\to (2, 4)$",
         "r": "Change the sign of $x$.",
         "m": "M1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "the mirror is the $y$-axis"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "w": "$(2, 4 - 3)$",
         "r": "Moving down subtracts from $y$.",
         "m": "M1",
         "rules": [
          [
           "Translation rule",
           "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
           "nothing across and $3$ down"
          ]
         ],
         "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
        },
        {
         "w": "$(2, 1)$",
         "r": "Write the image.",
         "m": "A1"
        },
        {
         "k": "Undo both: $3$ up gives $(2, 4)$, and mirroring that gives $(-2, 4)$."
        }
       ],
       "ans": "$(2, 1)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Which mirror",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Point $(a, b)$ is reflected to $(a, -b)$, then to $(-a, -b)$. Name the two mirror lines.",
       "sol": [
        {
         "p": "Look at which sign changes at each step. A change in $y$ means the mirror runs along the $x$-axis."
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,2 e (a, b) | pt 3,-2 e (a, −b) | pt -3,-2 w (−a, −b) | guide 3,2 3,-2 | guide 3,-2 -3,-2]]",
         "c": ""
        },
        {
         "w": "First the $x$-axis: only $y$ changes",
         "r": "Compare the signs after the first step.",
         "m": "A1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "$b$ became $-b$"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "w": "Then the $y$-axis: only $x$ changes",
         "r": "Compare the signs after the second step.",
         "m": "A1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "$a$ became $-a$"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "k": "With $(3, 2)$ the two mirrors give $(3, -2)$ and then $(-3, -2)$."
        }
       ],
       "ans": "$x$-axis, then $y$-axis"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A triangle is reflected in the $y$-axis twice. Where does it end up? Explain.",
       "sol": [
        {
         "p": "Follow one general point through both reflections."
        },
        {
         "w": "$(x, y) \\to (-x, y) \\to (x, y)$",
         "r": "Mirror in the $y$-axis twice.",
         "m": "M1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "the same mirror used two times"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "w": "Back where it started",
         "r": "The second change of sign cancels the first.",
         "m": "R1"
        },
        {
         "k": "The point $(5, 1)$ goes to $(-5, 1)$ and then back to $(5, 1)$."
        }
       ],
       "ans": "At the start"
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
   "title": "Rotations",
   "skills": "Rotations",
   "topic": "Congruence and transformations",
   "uses": [
    3
   ],
   "goal": "Turn figures about the origin by $90^\\circ$, $180^\\circ$ and $270^\\circ$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e2-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Rotating $(x, y)$ by $180^\\circ$ about the origin gives",
     "opts": [
      {
       "t": "$(x, -y)$",
       "fb": "That is a reflection in the $x$-axis.",
       "ok": false,
       "y": "Mirrored in the $x$-axis instead of turning."
      },
      {
       "t": "$(-y, x)$",
       "fb": "That is a turn of $90^\\circ$ counterclockwise.",
       "ok": false,
       "y": "Used a quarter turn counterclockwise."
      },
      {
       "t": "$(y, -x)$",
       "fb": "That is a turn of $90^\\circ$ clockwise.",
       "ok": false,
       "y": "Used a quarter turn clockwise."
      },
      {
       "t": "$(-x, -y)$",
       "fb": "Both coordinates change sign.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A half turn sends the point straight through the origin to the far side."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,2 e (x, y) | pt -3,-2 w (−x, −y) | seg 3,2 -3,-2]]",
       "c": "A half turn takes the point to the other side of the origin, the same distance away."
      },
      {
       "w": "$(x, y) \\to (-x, -y)$",
       "r": "Both distances are now on the opposite side.",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "the $180^\\circ$ turn"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "k": "Turning $(3, 2)$ half way gives $(-3, -2)$, and turning again brings it home."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Rotate $(4, 1)$ by $90^\\circ$ counterclockwise about the origin.",
     "hint": "sketch",
     "opts": [
      {
       "t": "$(-1, 4)$",
       "fb": "Use $(x, y) \\to (-y, x)$.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "That is a reflection in the $y$-axis.",
       "ok": false,
       "y": "Mirrored the point instead of turning it."
      },
      {
       "t": "$(1, -4)$",
       "fb": "That is a clockwise turn.",
       "ok": false,
       "y": "Turned the other way round."
      },
      {
       "t": "$(-4, -1)$",
       "fb": "That is a half turn.",
       "ok": false,
       "y": "Turned through half a turn."
      }
     ],
     "sol": [
      {
       "p": "Turning counterclockwise from the first quadrant reaches the second, so expect $x$ negative and $y$ positive."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 4,1 e (4, 1) | pt -1,4 w (−1, 4) | guide 0,0 4,1 | guide 0,0 -1,4]]",
       "c": "The two dashed lines are equal in length and make a right angle."
      },
      {
       "w": "$(-y, x) = (-1, 4)$",
       "r": "The old $y$ changes sign and comes first.",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "$90^\\circ$ counterclockwise"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "k": "Both points are the same distance from the origin: $4^2 + 1^2 = (-1)^2 + 4^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says turning $90^\\circ$ clockwise is the same as turning $90^\\circ$ counterclockwise. What is true?",
     "opts": [
      {
       "t": "They give the same image",
       "fb": "They end on opposite sides.",
       "ok": false,
       "y": "Ignored the direction of a quarter turn."
      },
      {
       "t": "$90^\\circ$ clockwise matches $270^\\circ$ counterclockwise",
       "fb": "The two add to a full turn of $360^\\circ$.",
       "ok": true
      },
      {
       "t": "Only half turns have a direction",
       "fb": "A half turn is the one case where direction does not matter.",
       "ok": false,
       "y": "Mixed up quarter turns with half turns."
      },
      {
       "t": "Clockwise turns make the figure smaller",
       "fb": "Rotations keep the size.",
       "ok": false,
       "y": "Thought a turn could shrink a figure."
      }
     ],
     "sol": [
      {
       "p": "A full turn is $360^\\circ$. Two turns in opposite directions meet if their sizes add to $360^\\circ$."
      },
      {
       "f": "[[plot -5.5 5.5 -5.5 5.5 | grid | fn sqrt(16-x^2) ; -4 4 | fn -sqrt(16-x^2) ; -4 0 | fd -sqrt(6.25-x^2) ; 0 2.5 | pt 4,0 ne start | pt 0,-4 se end | tag -2.83,2.83 nw 270° | tag 1.77,-1.77 se 90°]]",
       "c": "The short way is clockwise and the long way is counterclockwise. Both end at the same point."
      },
      {
       "w": "$360 - 90 = 270$",
       "r": "Compare with a full turn."
      },
      {
       "w": "$90^\\circ$ clockwise $= 270^\\circ$ counterclockwise",
       "r": "Going back $90^\\circ$ ends where going forward $270^\\circ$ ends.",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "either way the image is $(y, -x)$"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "k": "The point $(1, 0)$ ends at $(0, -1)$ either way."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Half turn",
     "stem": "[[plot -6 6 -4.5 4.5 | grid | tri 2,1 5,1 2,4 | name 1.6,0.6 A | name 5.1,0.6 B | name 1.6,4.1 C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Rotate the triangle $180^\\circ$ about the origin. Give the image of each vertex.",
       "sol": [
        {
         "p": "Turn each corner on its own with the half turn, then join them."
        },
        {
         "w": "$(x, y) \\to (-x, -y)$",
         "r": "Write what a half turn does.",
         "m": "M1",
         "rules": [
          [
           "Rotation rules",
           "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
           "the $180^\\circ$ turn"
          ]
         ],
         "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
        },
        {
         "w": "$A'(-2, -1)$ and $B'(-5, -1)$",
         "r": "Change both signs.",
         "m": "A1"
        },
        {
         "w": "$C'(-2, -4)$",
         "r": "Change both signs.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | poly 2,1 5,1 2,4 | image -2,-1 -5,-1 -2,-4 | tag 2,1 sw A | tag 5,1 e B | tag 2,4 n C | tag -2,-1 ne A′ | tag -5,-1 w B′ | tag -2,-4 s C′]]",
         "c": ""
        },
        {
         "k": "The image lies opposite the original, and $A'B'$ is still $3$ units long."
        }
       ],
       "ans": "$(-2, -1)$, $(-5, -1)$, $(-2, -4)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Quarter turns",
     "stem": "The point is $P(3, -2)$.\n\n[[plot -6 6 -4.5 4.5 | grid | pt 3,-2 e P(3, −2) | guide 0,0 3,-2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Rotate $P$ by $90^\\circ$ clockwise about the origin.",
       "sol": [
        {
         "p": "$P$ is below and to the right of the origin. A clockwise turn should take it below and to the left."
        },
        {
         "w": "$(x, y) \\to (y, -x)$",
         "r": "Write what a quarter turn clockwise does.",
         "m": "M1",
         "rules": [
          [
           "Rotation rules",
           "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
           "$90^\\circ$ clockwise"
          ]
         ],
         "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
        },
        {
         "w": "$(-2, -3)$",
         "r": "Put in $x = 3$ and $y = -2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,-2 e P | guide 0,0 3,-2 | pt -2,-3 w P′(−2, −3) | guide 0,0 -2,-3]]",
         "c": ""
        },
        {
         "k": "In the picture the two dashed lines have equal length and meet at a right angle."
        }
       ],
       "ans": "$(-2, -3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Rotate $P$ by $90^\\circ$ counterclockwise about the origin.",
       "sol": [
        {
         "p": "Turning the other way, $P$ should move up to the top right."
        },
        {
         "w": "$(x, y) \\to (-y, x)$",
         "r": "Write what a quarter turn counterclockwise does.",
         "m": "M1",
         "rules": [
          [
           "Rotation rules",
           "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
           "$90^\\circ$ counterclockwise"
          ]
         ],
         "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
        },
        {
         "w": "$(2, 3)$",
         "r": "Put the coordinates of $P$ in.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,-2 e P | guide 0,0 3,-2 | pt 2,3 e P′(2, 3) | guide 0,0 2,3]]",
         "c": ""
        },
        {
         "k": "The answer to (a) is $(-2, -3)$, exactly opposite. Two quarter turns apart is a half turn."
        }
       ],
       "ans": "$(2, 3)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two ways",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that rotating $(2, 5)$ by $180^\\circ$ gives the same point as reflecting it in the $x$-axis and then in the $y$-axis.",
       "sol": [
        {
         "p": "Work out each route separately and show that they end at the same point."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | pt 2,5 e (2, 5) | pt 2,-5 e (2, −5) | pt -2,-5 w (−2, −5) | guide 2,5 2,-5 | guide 2,-5 -2,-5 | seg 2,5 -2,-5]]",
         "c": "The half turn (solid) and the two reflections (dashed) end at the same point."
        },
        {
         "w": "Half turn: $(-2, -5)$",
         "r": "Change both signs.",
         "m": "M1",
         "rules": [
          [
           "Rotation rules",
           "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
           "the $180^\\circ$ turn"
          ]
         ],
         "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
        },
        {
         "w": "Two reflections: $(2, -5)$, then $(-2, -5)$",
         "r": "Mirror in the $x$-axis, then in the $y$-axis.",
         "m": "M1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "first $y$ changes sign, then $x$"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "w": "Both give $(-2, -5)$",
         "r": "Compare the results.",
         "m": "A1"
        },
        {
         "k": "It works for every point, since both routes change both signs."
        }
       ],
       "ans": "Shown: both give $(-2, -5)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which quarter turn takes $(2, 5)$ to $(-5, 2)$?",
       "sol": [
        {
         "p": "The two numbers have swapped places and one has changed sign, which points to a quarter turn."
        },
        {
         "w": "$(x, y) \\to (-y, x)$: counterclockwise",
         "r": "Match this pattern to the image.",
         "m": "A1",
         "rules": [
          [
           "Rotation rules",
           "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
           "$(2, 5)$ goes to $(-5, 2)$"
          ]
         ],
         "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
        },
        {
         "k": "The point moves from quadrant I to quadrant II, which is counterclockwise."
        }
       ],
       "ans": "$90^\\circ$ counterclockwise"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Dilations",
   "skills": "Dilations",
   "topic": "Similarity",
   "uses": [
    1
   ],
   "goal": "Enlarge and reduce figures from the origin with a scale factor.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e2-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A dilation with scale factor $k$ about the origin sends $(x, y)$ to",
     "opts": [
      {
       "t": "$(x^k, y^k)$",
       "fb": "Dilation multiplies, it does not use powers.",
       "ok": false,
       "y": "Used the factor as a power."
      },
      {
       "t": "$(kx, ky)$",
       "fb": "Both coordinates are multiplied by $k$.",
       "ok": true
      },
      {
       "t": "$(x + k, y + k)$",
       "fb": "Adding slides the figure.",
       "ok": false,
       "y": "Added the factor, which slides the figure."
      },
      {
       "t": "$(kx, y)$",
       "fb": "Both coordinates must change.",
       "ok": false,
       "y": "Stretched in one direction only."
      }
     ],
     "sol": [
      {
       "p": "A dilation multiplies distances from the origin. Think what that does to each coordinate."
      },
      {
       "f": "[[plot -1 7 -1 5 | fd 0.6*x ; 0 6 | pt 2.5,1.5 nw (x, y) | pt 5,3 nw k times as far | noxt | noyt]]",
       "c": "The image is on the same ray from the origin, $k$ times as far away."
      },
      {
       "w": "$(x, y) \\to (kx, ky)$",
       "r": "Recall what a dilation does.",
       "rules": [
        [
         "Dilation",
         "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
         "both coordinates take the same factor"
        ]
       ],
       "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
      },
      {
       "k": "With a factor of $1$ nothing moves, as it should."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A dilation has scale factor $\\dfrac13$. It is",
     "opts": [
      {
       "t": "neither, the size is unchanged",
       "fb": "Only a factor of $1$ keeps the size.",
       "ok": false,
       "y": "Thought only a whole number factor changes the size."
      },
      {
       "t": "an enlargement",
       "fb": "That needs a factor greater than $1$.",
       "ok": false,
       "y": "Read a factor below $1$ as growth."
      },
      {
       "t": "a reduction",
       "fb": "A factor between $0$ and $1$ makes the figure smaller.",
       "ok": true
      },
      {
       "t": "a translation",
       "fb": "A dilation changes size.",
       "ok": false,
       "y": "Mixed up a change of size with a slide."
      }
     ],
     "sol": [
      {
       "p": "Compare the factor with $1$: below $1$ shrinks and above $1$ grows."
      },
      {
       "f": "[[plot -1 7 -1 5.25 | grid | poly 3,3 6,3 3,4.5 | image 1,1 2,1 1,1.5 | guide 0,0 6,3]]",
       "c": "With scale factor ⅓, every length is one third as long."
      },
      {
       "w": "$0 < \\dfrac13 < 1$",
       "r": "Compare the factor with $1$.",
       "rules": [
        [
         "Dilation",
         "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
         "every length is multiplied by $\\dfrac13$"
        ]
       ],
       "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
      },
      {
       "k": "A side $3$ units long becomes $1$ unit long."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student dilates $(2, 6)$ by $3$ and writes $(5, 9)$. What went wrong?",
     "opts": [
      {
       "t": "They only changed $x$",
       "fb": "Both numbers changed.",
       "ok": false,
       "y": "Missed that both coordinates were changed."
      },
      {
       "t": "They added $3$ instead of multiplying",
       "fb": "The image is $(6, 18)$.",
       "ok": true
      },
      {
       "t": "They divided by $3$",
       "fb": "Dividing gives smaller numbers.",
       "ok": false,
       "y": "Took the student to have divided."
      },
      {
       "t": "Nothing went wrong",
       "fb": "A dilation multiplies.",
       "ok": false,
       "y": "Accepted adding as if it were multiplying."
      }
     ],
     "sol": [
      {
       "p": "A dilation multiplies. See what the student did to turn $2$ into $5$."
      },
      {
       "f": "[[plot 0 8 0 20 | guide 0,0 6,18 | pt 2,6 e (2, 6) | pt 6,18 w (6, 18) | pt 5,9 e (5, 9)]]",
       "c": "The image (6, 18) is on the same line from the origin, 3 times as far. The point (5, 9) is not."
      },
      {
       "w": "$(3 \\times 2, 3 \\times 6) = (6, 18)$",
       "r": "Multiply both coordinates.",
       "rules": [
        [
         "Dilation",
         "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
         "the factor is $3$"
        ]
       ],
       "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
      },
      {
       "k": "$6 \\div 2 = 3$ and $18 \\div 6 = 3$, so both coordinates grew by the same factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Enlarge",
     "stem": "The vertices of a triangle are $A(1, 1)$, $B(3, 1)$ and $C(1, 2)$.\n\n[[plot -1 11 -1 8 | grid | poly 1,1 3,1 1,2 | tag 1,1 sw A | tag 3,1 e B | tag 1,2 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Dilate it by a scale factor of $3$ about the origin.",
       "sol": [
        {
         "p": "Multiply every coordinate by the scale factor, one vertex at a time."
        },
        {
         "w": "$(x, y) \\to (3x, 3y)$",
         "r": "Multiply both coordinates by $3$.",
         "m": "M1",
         "rules": [
          [
           "Dilation",
           "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
           "the factor is $3$"
          ]
         ],
         "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
        },
        {
         "w": "$A'(3, 3)$, $B'(9, 3)$, $C'(3, 6)$",
         "r": "Work out each image.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 11 -1 8 | grid | poly 1,1 3,1 1,2 | image 3,3 9,3 3,6 | guide 0,0 9,3 | guide 0,0 3,6 | tag 3,3 se A′ | tag 9,3 e B′ | tag 3,6 n C′]]",
         "c": ""
        },
        {
         "k": "$AB$ is $2$ units and $A'B'$ is $6$ units, which is $3$ times as long."
        }
       ],
       "ans": "$(3, 3)$, $(9, 3)$, $(3, 6)$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Is this an enlargement or a reduction?",
       "sol": [
        {
         "p": "Only the size of the factor decides which one it is."
        },
        {
         "w": "$3 > 1$, so an enlargement",
         "r": "Compare the factor with $1$.",
         "m": "A1"
        },
        {
         "k": "In the picture for (a) the image is the larger triangle."
        }
       ],
       "ans": "Enlargement"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Reduce and reflect",
     "stem": "The vertices are $X(-8, -6)$, $Y(-4, -6)$ and $Z(-4, -2)$.\n\n[[plot -10 2 -7 2 | grid | poly -8,-6 -4,-6 -4,-2 | tag -8,-6 w X | tag -4,-6 e Y | tag -4,-2 n Z]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Dilate by $\\dfrac12$, then reflect in the $x$-axis.",
       "sol": [
        {
         "p": "Two moves: shrink first, then mirror. Keep the middle points, because the mirror acts on them."
        },
        {
         "w": "Dilate: $(-4, -3)$, $(-2, -3)$, $(-2, -1)$",
         "r": "Multiply both coordinates by $\\tfrac12$.",
         "m": "M1",
         "rules": [
          [
           "Dilation",
           "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
           "the factor is $\\dfrac12$"
          ]
         ],
         "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
        },
        {
         "w": "Reflect: $(x, y) \\to (x, -y)$",
         "r": "Mirror in the $x$-axis.",
         "m": "M1",
         "rules": [
          [
           "Reflecting a point",
           "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
           "the mirror is the $x$-axis"
          ]
         ],
         "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
        },
        {
         "w": "$(-4, 3)$, $(-2, 3)$, $(-2, 1)$",
         "r": "Change the sign of each $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -10 6 -7 5 | grid | poly -8,-6 -4,-6 -4,-2 | image -4,-3 -2,-3 -2,-1 | image -4,3 -2,3 -2,1 | tag -4,3 w X′ | tag -2,3 e Y′ | tag -2,1 e Z′]]",
         "c": "First the reduction, then its reflection in the x-axis."
        },
        {
         "k": "The final triangle has sides of $2$ units, half of the original $4$ units."
        }
       ],
       "ans": "$(-4, 3)$, $(-2, 3)$, $(-2, 1)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the factor",
     "stem": "A dilation about the origin sends $(4, -10)$ to $(6, -15)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the scale factor.",
       "sol": [
        {
         "p": "A dilation multiplies both coordinates by one number. Divide an image coordinate by the original to find it."
        },
        {
         "f": "[[plot -4 12 -16 4 | guide 0,0 6,-15 | pt 4,-10 w (4, −10) | pt 6,-15 e (6, −15) | name 8.5,-4 scale factor k]]",
         "c": ""
        },
        {
         "w": "$k = \\dfrac{6}{4} = \\dfrac32$",
         "r": "Let $k$ be the scale factor, and divide image by original.",
         "m": "M1",
         "rules": [
          [
           "Dilation",
           "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
           "$6 = k \\times 4$"
          ]
         ],
         "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
        },
        {
         "w": "Check: $\\dfrac{-15}{-10} = \\dfrac32$",
         "r": "Confirm with the other coordinate.",
         "m": "A1"
        },
        {
         "k": "The factor is above $1$, and $(6, -15)$ is farther from the origin than $(4, -10)$."
        }
       ],
       "ans": "$\\dfrac32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which point is sent to $(12, 3)$?",
       "sol": [
        {
         "p": "Now the image is known, so undo the multiplication."
        },
        {
         "w": "$\\dfrac32 x = 12$ and $\\dfrac32 y = 3$",
         "r": "Let $(x, y)$ be the point, and set its image equal to $(12, 3)$.",
         "m": "M1",
         "rules": [
          [
           "Dilation",
           "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
           "the factor $\\dfrac32$ from (a)"
          ]
         ],
         "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
        },
        {
         "w": "$(8, 2)$",
         "r": "Divide by $\\tfrac32$.",
         "m": "A1"
        },
        {
         "k": "Dilate $(8, 2)$ again: half as much again gives $12$ across and $3$ up."
        }
       ],
       "ans": "$(8, 2)$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Similar figures",
   "skills": "Similar figures",
   "topic": "Similarity",
   "uses": [
    5
   ],
   "goal": "Recognize similar figures and use proportions to find unknown lengths.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e2-p6-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Two polygons are similar when",
     "opts": [
      {
       "t": "they have the same perimeter",
       "fb": "Perimeter does not fix the shape.",
       "ok": false,
       "y": "Linked the shape to the distance around it."
      },
      {
       "t": "matching angles are equal and matching sides are proportional",
       "fb": "Both conditions are needed.",
       "ok": true
      },
      {
       "t": "matching sides are equal",
       "fb": "That gives congruent figures.",
       "ok": false,
       "y": "Gave the test for congruence."
      },
      {
       "t": "only matching angles are equal",
       "fb": "For polygons the sides must be proportional too.",
       "ok": false,
       "y": "Forgot that equal angles alone still let a rectangle stretch."
      }
     ],
     "sol": [
      {
       "p": "Similar means the same shape. Ask what stays fixed when a shape changes size."
      },
      {
       "f": "[[geo auto 340 190 | poly 0,0 6,0 2.446,4.236 | ang 0,0 6,0 2.446,4.236 60° | ang 6,0 2.446,4.236 0,0 50° | ang 2.446,4.236 0,0 6,0 70° | poly 8,0 17,0 11.668,6.354 | ang 8,0 17,0 11.668,6.354 60° | ang 17,0 11.668,6.354 8,0 50° | ang 11.668,6.354 8,0 17,0 70°]]",
       "c": "The angles are equal. Each side of the large triangle is the same number of times longer."
      },
      {
       "w": "Equal angles and proportional sides",
       "r": "Recall the conditions for similarity.",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "both conditions together"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "k": "A photo blown up to poster size keeps square corners and the same proportions."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Is a $5$ by $8$ rectangle similar to a $4$ by $6$ rectangle?\n\n[[geo auto 320 180 | poly 0,0 8,0 8,5 0,5 | side 8,0 0,0 8 | side 8,5 8,0 5 | poly 11,0 17,0 17,4 11,4 | side 17,0 11,0 6 | side 17,4 17,0 4]]",
     "opts": [
      {
       "t": "No, $\\dfrac{5}{4} \\ne \\dfrac{8}{6}$",
       "fb": "The ratios of matching sides differ.",
       "ok": true
      },
      {
       "t": "No, the areas differ",
       "fb": "Similar figures can have different areas.",
       "ok": false,
       "y": "Treated a difference in area as a difference in shape."
      },
      {
       "t": "Yes, all rectangles are similar",
       "fb": "Only the angles are equal.",
       "ok": false,
       "y": "Thought right angles are enough."
      },
      {
       "t": "Yes, both sides grew by about the same amount",
       "fb": "Similarity uses ratios, not differences.",
       "ok": false,
       "y": "Compared how much was added instead of the ratios."
      }
     ],
     "sol": [
      {
       "p": "Every rectangle has right angles, so only the side ratios can decide. Match short with short."
      },
      {
       "w": "$\\dfrac54 = 1.25$ and $\\dfrac86 = 1.\\overline{3}$",
       "r": "Divide short side by short side, and long by long."
      },
      {
       "w": "$1.25 \\ne 1.\\overline{3}$",
       "r": "Compare the two ratios.",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "the ratios are not equal"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "k": "Short over long is $0.625$ for one and about $0.67$ for the other."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A $6$ by $9$ photo is enlarged so the short side is $10$. A student says the long side is $13$. What is wrong?\n\n[[geo auto 320 180 | poly 0,0 9,0 9,6 0,6 | side 9,0 0,0 9 | side 9,6 9,0 6 | poly 13,0 28,0 28,10 13,10 | side 28,0 13,0 ? | side 28,10 28,0 10]]",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$13$ is not proportional.",
       "ok": false,
       "y": "Accepted adding the same amount to both sides."
      },
      {
       "t": "The long side is multiplied, not added to: it is $15$",
       "fb": "The factor is $\\tfrac{10}{6} = \\tfrac53$.",
       "ok": true
      },
      {
       "t": "The long side is $12$",
       "fb": "$9 \\times \\tfrac53 = 15$.",
       "ok": false,
       "y": "Used a factor that does not come from the short sides."
      },
      {
       "t": "The long side stays $9$",
       "fb": "Both sides change.",
       "ok": false,
       "y": "Thought only the side that is mentioned changes."
      }
     ],
     "sol": [
      {
       "p": "Enlarging multiplies every length by one factor. Find it from the short sides."
      },
      {
       "w": "$\\dfrac{10}{6} = \\dfrac53$",
       "r": "Divide the new short side by the old one."
      },
      {
       "w": "$9 \\times \\dfrac53 = 15$",
       "r": "Multiply the long side by the same factor.",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "one factor works on both sides"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "k": "Short over long is $\\tfrac23$ before and after: $\\tfrac69$ and $\\tfrac{10}{15}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find a side",
     "stem": "Two parallelograms are similar. The first has sides $12$ and $8$. The longer side of the second is $18$.\n\n[[geo auto 320 180 | poly 0,0 12,0 15.2,7.332 3.2,7.332 | side 12,0 0,0 12 | side 15.2,7.332 12,0 8 | poly 20,0 38,0 42.8,10.998 24.8,10.998 | side 38,0 20,0 18 | side 42.8,10.998 38,0 x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the shorter side $x$ of the second.",
       "sol": [
        {
         "p": "Pair each side with its partner: long with long and short with short."
        },
        {
         "w": "$\\dfrac{x}{8} = \\dfrac{18}{12}$",
         "r": "Here $x$ pairs with $8$, and $18$ pairs with $12$.",
         "m": "M1",
         "rules": [
          [
           "Similar figures",
           "matching angles are equal, and matching sides have one common ratio",
           "second shape over first, for both pairs"
          ]
         ],
         "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
        },
        {
         "w": "$x = 12$",
         "r": "Multiply both sides by $8$.",
         "m": "A1"
        },
        {
         "k": "Both sides grew $1.5$ times: $12 \\times 1.5 = 18$ and $8 \\times 1.5 = 12$."
        }
       ],
       "ans": "$12$"
      }
     ],
     "marks": 2
    },
    {
     "id": "e2-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Similar or not",
     "stem": "Triangle $1$ has sides $4, 6, 8$. Triangle $2$ has sides $6, 9, 12$.\n\n[[geo auto 320 180 | poly 0,0 8,0 2.75,2.905 | side 8,0 0,0 8 | side 2.75,2.905 8,0 6 | side 0,0 2.75,2.905 4 | poly 12,0 24,0 16.125,4.357 | side 24,0 12,0 12 | side 16.125,4.357 24,0 9 | side 12,0 16.125,4.357 6 | name 4,-2.6 1 | name 18,-2.6 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Are the triangles similar? Show your work.",
       "sol": [
        {
         "p": "Put each set of sides in order, then divide partner by partner. All three ratios must agree."
        },
        {
         "w": "$\\dfrac{6}{4} = \\dfrac32$ and $\\dfrac{9}{6} = \\dfrac32$",
         "r": "Divide matching sides, smallest with smallest.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{12}{8} = \\dfrac32$",
         "r": "Check the third pair.",
         "m": "M1"
        },
        {
         "w": "Similar, scale factor $\\dfrac32$",
         "r": "All three ratios are equal.",
         "m": "A1",
         "rules": [
          [
           "Similar figures",
           "matching angles are equal, and matching sides have one common ratio",
           "three ratios of $\\dfrac32$"
          ]
         ],
         "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
        },
        {
         "k": "The perimeters, $18$ and $27$, are in the same ratio."
        }
       ],
       "ans": "Similar, factor $1.5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A map",
     "stem": "The scale on a map is $2$ cm to $75$ km.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Two cities are $9$ cm apart on the map. How far apart are they really?",
       "sol": [
        {
         "p": "A map is similar to the land it shows, so real distance and map distance keep one ratio."
        },
        {
         "f": "[[geo -1 10 -2 2 | seg 0,0 9,0 | pt 0,0 s city | pt 9,0 s city | name 4.5,0.8 9 cm on the map | name 4.5,-0.8 d km on the ground]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{d}{9} = \\dfrac{75}{2}$",
         "r": "Let $d$ be the real distance in km, and write real over map on both sides.",
         "m": "M1",
         "rules": [
          [
           "Similar figures",
           "matching angles are equal, and matching sides have one common ratio",
           "one scale for every length on the map"
          ]
         ],
         "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
        },
        {
         "w": "$d = 337.5$ km",
         "r": "Multiply by $9$.",
         "m": "A1"
        },
        {
         "k": "Each map centimeter stands for $37.5$ km, and $9 \\times 37.5 = 337.5$."
        }
       ],
       "ans": "$337.5$ km"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A road is $450$ km long. How long is it on the map?",
       "sol": [
        {
         "p": "This goes the other way, from the real length back to the map."
        },
        {
         "w": "$\\dfrac{450}{75} \\times 2$",
         "r": "Count the lots of $75$ km, then allow $2$ cm for each.",
         "m": "M1"
        },
        {
         "w": "$12$ cm",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "$12$ cm is $6$ lots of $2$ cm, standing for $6 \\times 75 = 450$ km."
        }
       ],
       "ans": "$12$ cm"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Perimeters and areas of similar figures",
   "skills": "Perimeters and areas of similar figures",
   "topic": "Similarity",
   "uses": [
    6
   ],
   "goal": "Use the scale factor for lengths and perimeters, and its square for areas.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e2-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two similar figures have side ratio $2 : 5$. What is the ratio of their areas?",
     "opts": [
      {
       "t": "$2 : 5$",
       "fb": "That is the ratio of the perimeters.",
       "ok": false,
       "y": "Used the ratio of the lengths for the areas."
      },
      {
       "t": "$8 : 125$",
       "fb": "That is for volumes.",
       "ok": false,
       "y": "Cubed the ratio, which is how volumes behave."
      },
      {
       "t": "$4 : 25$",
       "fb": "Square the ratio of the sides.",
       "ok": true
      },
      {
       "t": "$4 : 10$",
       "fb": "Square each number, do not double it.",
       "ok": false,
       "y": "Doubled the numbers instead of squaring them."
      }
     ],
     "sol": [
      {
       "p": "An area has a length and a width, and both are scaled."
      },
      {
       "f": "[[geo auto 280 160 | poly 0,0 2,0 2,2 0,2 | side 2,0 0,0 2 | poly 6,0 11,0 11,5 6,5 | side 11,0 6,0 5 | name 1,1 4 | name 8.5,2.5 25]]",
       "c": "An example with squares. The sides are in the ratio 2 : 5 and the areas are in the ratio 4 : 25."
      },
      {
       "w": "$2^2 : 5^2 = 4 : 25$",
       "r": "Square the side ratio.",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "the sides are $2 : 5$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "k": "Squares with sides $2$ and $5$ have areas $4$ and $25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p7-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Each side of a square is tripled. What happens to its perimeter and area?",
     "opts": [
      {
       "t": "Perimeter $\\times 3$, area $\\times 9$",
       "fb": "Lengths scale by $k$ and areas by $k^2$.",
       "ok": true
      },
      {
       "t": "Both $\\times 9$",
       "fb": "Perimeter is a length.",
       "ok": false,
       "y": "Treated the perimeter like an area."
      },
      {
       "t": "Perimeter $\\times 12$, area $\\times 9$",
       "fb": "Perimeter scales with the side.",
       "ok": false,
       "y": "Counted the four sides twice over."
      },
      {
       "t": "Both $\\times 3$",
       "fb": "Area grows in two directions.",
       "ok": false,
       "y": "Treated the area like a length."
      }
     ],
     "sol": [
      {
       "p": "Try it with a square of any side, and compare the measurements before and after."
      },
      {
       "f": "[[geo auto 260 160 | poly 0,0 2,0 2,2 0,2 | poly 5,0 11,0 11,6 5,6 | dash 7,0 7,6 | dash 9,0 9,6 | dash 5,2 11,2 | dash 5,4 11,4 | side 2,0 0,0 s | side 11,0 5,0 3s | name 8,7 k = 3]]",
       "c": ""
      },
      {
       "w": "Perimeter: $4s \\to 12s$, which is $\\times 3$",
       "r": "Let $s$ be the side, and let $k = 3$ be the number it is multiplied by.",
       "rules": [
        [
         "Perimeters of similar figures",
         "new perimeter $=$ scale factor $\\times$ old perimeter",
         "the factor is $3$"
        ]
       ],
       "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
      },
      {
       "w": "Area: $s^2 \\to 9s^2$, which is $\\times 9$",
       "r": "Square the new side: $(3s)^2 = 9s^2$.",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "$3^2 = 9$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "k": "With a side of $1$, the perimeter goes from $4$ to $12$ and the area from $1$ to $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The areas of two similar triangles are $9$ and $25$. A student says the side ratio is $9 : 25$. What is it?\n\n[[geo auto 320 180 | poly 0,0 5,0 2.962,3.53 | poly 8.5,0 16.833,0 13.437,5.883 | name 2.654,0.977 9 | name 12.923,1.761 25]]",
     "opts": [
      {
       "t": "$4.5 : 12.5$",
       "fb": "Halving does not undo a square.",
       "ok": false,
       "y": "Halved the areas instead of taking square roots."
      },
      {
       "t": "$9 : 25$",
       "fb": "That is the area ratio.",
       "ok": false,
       "y": "Gave the area ratio as the side ratio."
      },
      {
       "t": "$81 : 625$",
       "fb": "That squares the ratio again.",
       "ok": false,
       "y": "Squared again instead of undoing the square."
      },
      {
       "t": "$3 : 5$",
       "fb": "Take the square root of the area ratio.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The area ratio is the side ratio squared, so go backwards with a square root."
      },
      {
       "f": "[[geo auto 320 180 | poly 0,0 5,0 2.962,3.53 | side 5,0 0,0 3 | poly 8.5,0 16.833,0 13.437,5.883 | side 16.833,0 8.5,0 5 | name 2.654,0.977 9 | name 12.923,1.761 25]]",
       "c": "The sides are the square roots of the areas."
      },
      {
       "w": "$\\sqrt9 : \\sqrt{25} = 3 : 5$",
       "r": "Take square roots.",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "$9 : 25$ is $3^2 : 5^2$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "k": "Squaring $3 : 5$ gives back $9 : 25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Scale up",
     "stem": "Two similar rectangles have a side ratio of $1 : 4$. The smaller has perimeter $14$ cm and area $12$ cm².\n\n[[geo auto 290 170 | poly 0,0 4,0 4,3 0,3 | poly 6,0 22,0 22,12 6,12 | name 14,6 ?]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the perimeter of the larger one.",
       "sol": [
        {
         "p": "Perimeter is a length, so it changes by the same factor as the sides."
        },
        {
         "w": "$14 \\times 4$",
         "r": "A ratio of $1 : 4$ means each side is multiplied by $4$.",
         "m": "M1",
         "rules": [
          [
           "Perimeters of similar figures",
           "new perimeter $=$ scale factor $\\times$ old perimeter",
           "the factor is $4$"
          ]
         ],
         "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
        },
        {
         "w": "$56$ cm",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "A $4$ by $3$ rectangle has perimeter $14$, and $16$ by $12$ has perimeter $56$."
        }
       ],
       "ans": "$56$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the larger one.",
       "sol": [
        {
         "p": "Area is not a length, so it takes the factor twice."
        },
        {
         "f": "[[geo auto 260 170 | part 0,0 4,0 4,3 0,3 | poly 0,3 4,3 4,6 0,6 | poly 0,6 4,6 4,9 0,9 | poly 0,9 4,9 4,12 0,12 | poly 4,0 8,0 8,3 4,3 | poly 4,3 8,3 8,6 4,6 | poly 4,6 8,6 8,9 4,9 | poly 4,9 8,9 8,12 4,12 | poly 8,0 12,0 12,3 8,3 | poly 8,3 12,3 12,6 8,6 | poly 8,6 12,6 12,9 8,9 | poly 8,9 12,9 12,12 8,12 | poly 12,0 16,0 16,3 12,3 | poly 12,3 16,3 16,6 12,6 | poly 12,6 16,6 16,9 12,9 | poly 12,9 16,9 16,12 12,12]]",
         "c": "Four rows of four small rectangles fill the large one."
        },
        {
         "w": "$12 \\times 4^2$",
         "r": "Square the factor before multiplying.",
         "m": "M1",
         "rules": [
          [
           "Areas of similar figures",
           "new area $=$ (scale factor)$^2 \\times$ old area",
           "$4^2 = 16$"
          ]
         ],
         "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
        },
        {
         "w": "$192$ cm²",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "A $4$ by $3$ rectangle has area $12$, and $16 \\times 12 = 192$."
        }
       ],
       "ans": "$192$ cm²"
      }
     ],
     "marks": 4
    },
    {
     "id": "e2-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the smaller area",
     "stem": "Triangles $A$ and $B$ are similar with side ratio $3 : 4$. The area of $B$ is $80$ m².\n\n[[geo auto 320 180 | poly 0,0 5,0 2.962,3.53 | side 5,0 0,0 3 | poly 8.5,0 15.167,0 12.449,4.707 | side 15.167,0 8.5,0 4 | name 2.654,0.977 ? | name 12.039,1.369 80 m²]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the area of $A$.",
       "sol": [
        {
         "p": "Triangle $A$ is the smaller one. Its area is in the ratio of the sides squared."
        },
        {
         "w": "$\\dfrac{\\text{Area } A}{80} = \\left(\\dfrac34\\right)^2$",
         "r": "Square the side ratio.",
         "m": "M1",
         "rules": [
          [
           "Areas of similar figures",
           "new area $=$ (scale factor)$^2 \\times$ old area",
           "the sides are $3 : 4$"
          ]
         ],
         "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
        },
        {
         "w": "$\\text{Area } A = 80 \\times \\dfrac{9}{16}$",
         "r": "Multiply both sides by $80$.",
         "m": "M1"
        },
        {
         "w": "$45$ m²",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "The areas $45$ and $80$ simplify to $9 : 16$."
        }
       ],
       "ans": "$45$ m²"
      }
     ],
     "marks": 3
    },
    {
     "id": "e2-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From areas to lengths",
     "stem": "Two similar gardens have areas $50$ m² and $200$ m². The smaller needs $30$ m of fence.\n\n[[geo auto 320 180 | poly 0,0 5,0 5,3.5 0,3.5 | poly 8,0 18,0 18,7 8,7 | name 2.5,1.75 50 m² | name 13,3.5 200 m²]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the ratio of their side lengths.",
       "sol": [
        {
         "p": "Go backwards from areas to sides: simplify the area ratio, then take its square root."
        },
        {
         "w": "Area ratio $\\dfrac{50}{200} = \\dfrac14$",
         "r": "Simplify the ratio of areas.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 260 150 | poly 0,0 5,0 5,3.5 0,3.5 | name 2.5,1.75 50 | poly 8,0 13,0 13,3.5 8,3.5 | name 10.5,1.75 50 | poly 8,3.5 13,3.5 13,7 8,7 | name 10.5,5.25 50 | poly 13,0 18,0 18,3.5 13,3.5 | name 15.5,1.75 50 | poly 13,3.5 18,3.5 18,7 13,7 | name 15.5,5.25 50]]",
         "c": "Four small gardens fill the large one, two along each side."
        },
        {
         "w": "Side ratio $1 : 2$",
         "r": "Take the square root.",
         "m": "A1",
         "rules": [
          [
           "Areas of similar figures",
           "new area $=$ (scale factor)$^2 \\times$ old area",
           "the side ratio squared is $1 : 4$"
          ]
         ],
         "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
        },
        {
         "k": "Doubling the sides makes the area $4$ times as large, and $4 \\times 50 = 200$."
        }
       ],
       "ans": "$1 : 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How much fence does the larger garden need?",
       "sol": [
        {
         "p": "A fence runs round the edge, so it is a perimeter and grows like a side."
        },
        {
         "w": "$30 \\times 2$",
         "r": "Multiply by the side ratio, not the area ratio.",
         "m": "M1",
         "rules": [
          [
           "Perimeters of similar figures",
           "new perimeter $=$ scale factor $\\times$ old perimeter",
           "the factor is $2$"
          ]
         ],
         "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
        },
        {
         "w": "$60$ m",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "Multiplying by $4$ would be the trap here, since that factor belongs to the area."
        }
       ],
       "ans": "$60$ m"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "e2-a-s-m1",
   "type": "mcq",
   "kind": "Matching sides",
   "stem": "Triangle $ABC$ is congruent to triangle $DEF$. $AB = 8$ cm and $DE = (3x - 1)$ cm. The value of $x$ is\n\n[[geo auto 320 180 | poly 0,0 8,0 2,5 | side 8,0 0,0 8 cm | tag 0,0 sw A | tag 8,0 se B | tag 2,5 n C | poly 11,0 19,0 13,5 | side 19,0 11,0 (3x − 1) cm | tag 11,0 sw D | tag 19,0 se E | tag 13,5 n F]]",
   "opts": [
    {
     "t": "$3$",
     "fb": "$AB$ matches $DE$, so $3x - 1 = 8$.",
     "ok": true
    },
    {
     "t": "$9$",
     "fb": "That is $3x$. Divide by $3$.",
     "ok": false,
     "y": "Stopped one step early."
    },
    {
     "t": "$\\dfrac73$",
     "fb": "Add $1$ to both sides before you divide.",
     "ok": false,
     "y": "Subtracted $1$ where it needed adding."
    },
    {
     "t": "$8$",
     "fb": "That is the length of $DE$, not the value of $x$.",
     "ok": false,
     "y": "Gave the matching length itself."
    }
   ],
   "sol": [
    {
     "p": "$AB$ and $DE$ use the first two letters of each name, so they match and are equal."
    },
    {
     "w": "$3x - 1 = 8$",
     "r": "Matching sides of congruent figures are equal.",
     "rules": [
      [
       "Congruent figures",
       "matching sides are equal, and matching angles are equal",
       "$DE = AB$"
      ]
     ],
     "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
    },
    {
     "w": "$3x = 9$, so $x = 3$",
     "r": "Add $1$ to both sides, then divide by $3$."
    },
    {
     "k": "With $x = 3$, $DE = 3(3) - 1 = 8$ cm."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-m2",
   "type": "mcq",
   "kind": "Move a point",
   "stem": "The point $A(-3, 4)$ is translated by $(x, y) \\to (x + 5, y - 6)$. The image is",
   "opts": [
    {
     "t": "$(-8, 10)$",
     "fb": "Add $5$ to $x$ and subtract $6$ from $y$.",
     "ok": false,
     "y": "Used both shifts with the wrong signs."
    },
    {
     "t": "$(-9, 9)$",
     "fb": "The $5$ changes $x$ and the $-6$ changes $y$.",
     "ok": false,
     "y": "Gave each shift to the wrong coordinate."
    },
    {
     "t": "$(2, -2)$",
     "fb": "$-3 + 5 = 2$ and $4 - 6 = -2$.",
     "ok": true
    },
    {
     "t": "$(2, 10)$",
     "fb": "The rule subtracts $6$ from $y$.",
     "ok": false,
     "y": "Added $6$ instead of taking it away."
    }
   ],
   "sol": [
    {
     "p": "Read the rule as two moves: $+5$ is a move right and $-6$ is a move down."
    },
    {
     "f": "[[plot -6 6 -4.5 4.5 | grid | pt -3,4 w A(−3, 4) | guide -3,4 2,4 | guide 2,4 2,-2 | pt 2,-2 e A′]]",
     "c": "5 units right, then 6 units down."
    },
    {
     "w": "$(-3 + 5, 4 - 6) = (2, -2)$",
     "r": "Put the coordinates of $A$ in.",
     "rules": [
      [
       "Translation rule",
       "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
       "$5$ right and $6$ down"
      ]
     ],
     "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
    },
    {
     "k": "From $(2, -2)$, going $5$ left and $6$ up reaches $(-3, 4)$ again."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-m3",
   "type": "mcq",
   "kind": "Reflect a point",
   "stem": "The point $(4, -7)$ is reflected in the $x$-axis. The image is",
   "opts": [
    {
     "t": "$(-4, -7)$",
     "fb": "That is the reflection in the $y$-axis.",
     "ok": false,
     "y": "Used the $y$-axis as the mirror."
    },
    {
     "t": "$(4, 7)$",
     "fb": "Only the sign of $y$ changes.",
     "ok": true
    },
    {
     "t": "$(-4, 7)$",
     "fb": "That is a turn of $180^\\circ$.",
     "ok": false,
     "y": "Changed both signs."
    },
    {
     "t": "$(-7, 4)$",
     "fb": "The coordinates do not swap.",
     "ok": false,
     "y": "Swapped the two coordinates."
    }
   ],
   "sol": [
    {
     "p": "The mirror is the $x$-axis, so only the height of the point changes."
    },
    {
     "w": "$(x, y) \\to (x, -y)$",
     "r": "Keep $x$ and change the sign of $y$.",
     "rules": [
      [
       "Reflecting a point",
       "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
       "the mirror is the $x$-axis"
      ]
     ],
     "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
    },
    {
     "w": "$(4, -7) \\to (4, 7)$",
     "r": "Do this to the point."
    },
    {
     "f": "[[plot -8 8 -8 8 | grid | pt 4,-7 e (4, −7) | pt 4,7 e (4, 7) | guide 4,-7 4,7]]",
     "c": ""
    },
    {
     "k": "The point was $7$ below the axis and its image is $7$ above it."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-m4",
   "type": "mcq",
   "kind": "Turn a point",
   "stem": "The point $(2, 5)$ is rotated $90^\\circ$ counterclockwise about the origin. The image is",
   "hint": "sketch",
   "opts": [
    {
     "t": "$(-5, 2)$",
     "fb": "A quarter turn counterclockwise gives $(x, y) \\to (-y, x)$.",
     "ok": true
    },
    {
     "t": "$(-2, 5)$",
     "fb": "That is the reflection in the $y$-axis.",
     "ok": false,
     "y": "Mirrored the point instead of turning it."
    },
    {
     "t": "$(5, -2)$",
     "fb": "That is the turn clockwise.",
     "ok": false,
     "y": "Turned clockwise."
    },
    {
     "t": "$(-2, -5)$",
     "fb": "That is a turn of $180^\\circ$.",
     "ok": false,
     "y": "Turned half way round."
    }
   ],
   "sol": [
    {
     "p": "The point starts in quadrant I. A quarter turn counterclockwise carries it to quadrant II."
    },
    {
     "w": "$(x, y) \\to (-y, x)$",
     "r": "Write what this quarter turn does.",
     "rules": [
      [
       "Rotation rules",
       "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
       "$90^\\circ$ counterclockwise"
      ]
     ],
     "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
    },
    {
     "f": "[[plot -8 8 -6 6 | grid | pt 2,5 e (2, 5) | pt -5,2 w (−5, 2) | seg 0,0 2,5 | seg 0,0 -5,2]]",
     "c": "The segment to the point turns through a right angle."
    },
    {
     "w": "$(2, 5) \\to (-5, 2)$",
     "r": "Put in $x = 2$ and $y = 5$."
    },
    {
     "k": "Both points are equally far from the origin, since $2^2 + 5^2 = (-5)^2 + 2^2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-m5",
   "type": "mcq",
   "kind": "Dilate a point",
   "stem": "The point $(6, -4)$ is dilated by a scale factor of $\\dfrac12$ about the origin. The image is",
   "opts": [
    {
     "t": "$(5.5, -4.5)$",
     "fb": "Multiply by the scale factor. Do not add or subtract it.",
     "ok": false,
     "y": "Took the factor away from each number."
    },
    {
     "t": "$(3, -2)$",
     "fb": "Multiply both coordinates by $\\dfrac12$.",
     "ok": true
    },
    {
     "t": "$(3, -4)$",
     "fb": "Both coordinates are multiplied.",
     "ok": false,
     "y": "Scaled only the first coordinate."
    },
    {
     "t": "$(12, -8)$",
     "fb": "That is a scale factor of $2$.",
     "ok": false,
     "y": "Used the factor $2$ instead of $\\tfrac12$."
    }
   ],
   "sol": [
    {
     "p": "A factor of $\\tfrac12$ halves the distance from the origin, so halve both coordinates."
    },
    {
     "f": "[[plot -1 8 -6 2 | grid | fd -2/3*x ; 0 6 | pt 6,-4 ne (6, −4) | pt 3,-2 sw image]]",
     "c": "The image is halfway from the origin to the point."
    },
    {
     "w": "$\\left(\\dfrac12 \\cdot 6, \\dfrac12 \\cdot (-4)\\right) = (3, -2)$",
     "r": "Multiply each coordinate by the scale factor.",
     "rules": [
      [
       "Dilation",
       "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
       "the factor is $\\dfrac12$"
      ]
     ],
     "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
    },
    {
     "k": "The point $(3, -2)$ is halfway from the origin to $(6, -4)$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-m6",
   "type": "mcq",
   "kind": "Missing side",
   "stem": "The two triangles are similar. The value of $x$ is\n\n[[geo auto 320 190 | poly 0,0 4,0 4,3 | side 4,0 0,0 4 | side 4,3 4,0 3 | poly 7,0 17,0 17,7.5 | side 17,0 7,0 10 | side 17,7.5 17,0 x]]",
   "opts": [
    {
     "t": "$7.5$",
     "fb": "The scale factor is $\\dfrac{10}{4} = 2.5$ and $3 \\times 2.5 = 7.5$.",
     "ok": true
    },
    {
     "t": "$1.2$",
     "fb": "Multiply by $2.5$ for the larger triangle.",
     "ok": false,
     "y": "Divided by the factor where it should multiply."
    },
    {
     "t": "$9$",
     "fb": "Similar figures are scaled by a factor, not by adding $6$.",
     "ok": false,
     "y": "Added the same amount to a side."
    },
    {
     "t": "$13\\dfrac13$",
     "fb": "The side $x$ matches the side of length $3$.",
     "ok": false,
     "y": "Paired $x$ with the wrong side."
    }
   ],
   "sol": [
    {
     "p": "The bases match and the upright sides match. Write one ratio for each pair."
    },
    {
     "w": "$\\dfrac{x}{3} = \\dfrac{10}{4}$",
     "r": "Here $x$ pairs with $3$, and $10$ pairs with $4$.",
     "rules": [
      [
       "Similar figures",
       "matching angles are equal, and matching sides have one common ratio",
       "large over small for both pairs"
      ]
     ],
     "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
    },
    {
     "w": "$x = 3 \\times 2.5 = 7.5$",
     "r": "Multiply both sides by $3$."
    },
    {
     "k": "Both sides grew by $2.5$: $4 \\times 2.5 = 10$ and $3 \\times 2.5 = 7.5$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-m7",
   "type": "mcq",
   "kind": "Area ratio",
   "stem": "Two similar triangles have matching sides in the ratio $3 : 4$. The smaller has an area of $27$ cm². The area of the larger is",
   "opts": [
    {
     "t": "$64$ cm²",
     "fb": "$\\left(\\dfrac43\\right)^3$ is for volumes.",
     "ok": false,
     "y": "Cubed the ratio."
    },
    {
     "t": "$15.1875$ cm²",
     "fb": "The larger area must be greater than $27$ cm².",
     "ok": false,
     "y": "Turned the ratio upside down."
    },
    {
     "t": "$48$ cm²",
     "fb": "Areas are in the ratio $9 : 16$.",
     "ok": true
    },
    {
     "t": "$36$ cm²",
     "fb": "That multiplies by the ratio of the sides, not its square.",
     "ok": false,
     "y": "Used the side ratio on an area."
    }
   ],
   "sol": [
    {
     "p": "The sides are $3 : 4$, so the areas are $3^2 : 4^2$. The larger area must come out above $27$."
    },
    {
     "f": "[[geo auto 300 160 | poly 0,0 6,0 2.4,3.6 | side 6,0 0,0 3 | name 2.8,1.2 27 cm² | poly 8,0 16,0 11.2,4.8 | side 16,0 8,0 4 | name 11.7,1.6 A]]",
     "c": "Let $A$ be the larger area. The lengths are in the ratio $3 : 4$. The areas are in the ratio of the squares."
    },
    {
     "w": "$\\dfrac{27}{A} = \\left(\\dfrac34\\right)^2 = \\dfrac{9}{16}$",
     "r": "Let $A$ be the larger area, and square the side ratio.",
     "rules": [
      [
       "Areas of similar figures",
       "new area $=$ (scale factor)$^2 \\times$ old area",
       "the sides are $3 : 4$"
      ]
     ],
     "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
    },
    {
     "w": "$A = 27 \\times \\dfrac{16}{9} = 48$ cm²",
     "r": "Solve the proportion for $A$."
    },
    {
     "k": "The areas $27$ and $48$ simplify to $9 : 16$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Matching parts",
   "stem": "Triangle $ABC$ is congruent to triangle $PQR$. $AB = 5$ cm, $BC = 8$ cm, $\\angle B = 70^\\circ$ and $PR = 9$ cm.\n\n[[geo auto 320 180 | poly 0,0 8,0 1.6,4.7 | tag 0,0 sw B | tag 8,0 se C | tag 1.6,4.7 n A | side 8,0 0,0 8 cm | side 0,0 1.6,4.7 5 cm | ang 0,0 8,0 1.6,4.7 70° | poly 11,0 19,0 12.6,4.7 | tag 11,0 sw Q | tag 19,0 se R | tag 12.6,4.7 n P | side 12.6,4.7 19,0 9 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write down $PQ$, $QR$ and $\\angle Q$.",
     "sol": [
      {
       "p": "Line up the names: $A$ with $P$, $B$ with $Q$ and $C$ with $R$."
      },
      {
       "w": "$PQ = AB = 5$ cm",
       "r": "$PQ$ pairs with $AB$.",
       "m": "A1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "matching sides and angles are equal"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "w": "$QR = BC = 8$ cm",
       "r": "$QR$ pairs with $BC$.",
       "m": "A1"
      },
      {
       "w": "$\\angle Q = \\angle B = 70^\\circ$",
       "r": "$Q$ pairs with $B$.",
       "m": "A1"
      },
      {
       "k": "In both triangles the $70^\\circ$ angle sits between the $5$ cm and $8$ cm sides."
      }
     ],
     "ans": "$PQ = 5$ cm, $QR = 8$ cm, $\\angle Q = 70^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the perimeter of triangle $ABC$.",
     "sol": [
      {
       "p": "The third side of $ABC$ is not given, but its partner $PR$ is."
      },
      {
       "w": "$AC = PR = 9$ cm",
       "r": "$AC$ pairs with $PR$.",
       "m": "M1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "matching sides are equal"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "w": "$5 + 8 + 9 = 22$ cm",
       "r": "Add the three sides.",
       "m": "A1"
      },
      {
       "k": "Adding the sides of $PQR$ gives the same $5 + 8 + 9$."
      }
     ],
     "ans": "$22$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f2",
   "type": "frq",
   "level": "Basic",
   "title": "Slide a triangle",
   "stem": "The triangle is translated $5$ units left and $2$ units up.\n\n[[plot -6 6 -4.5 4.5 | grid | poly 1,-3 4,-3 4,-1 | tag 1,-3 sw A | tag 4,-3 se B | tag 4,-1 ne C]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Give the coordinates of $A'$, $B'$ and $C'$.",
     "sol": [
      {
       "p": "Left takes away from $x$ and up adds to $y$. Move one corner at a time."
      },
      {
       "w": "$A(1, -3) \\to A'(-4, -1)$",
       "r": "Subtract $5$ from $x$ and add $2$ to $y$.",
       "m": "M1",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "$5$ left and $2$ up"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "w": "$B(4, -3) \\to B'(-1, -1)$",
       "r": "Make the same change.",
       "m": "A1"
      },
      {
       "w": "$C(4, -1) \\to C'(-1, 1)$",
       "r": "Make the same change.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,-3 4,-3 4,-1 | image -4,-1 -1,-1 -1,1 | tag -4,-1 sw A′ | tag -1,-1 se B′ | tag -1,1 ne C′]]",
       "c": ""
      },
      {
       "k": "$A'B'$ runs from $x = -4$ to $x = -1$, so it is $3$ long, like $AB$."
      }
     ],
     "ans": "$(-4, -1)$, $(-1, -1)$, $(-1, 1)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Are the two triangles congruent? Explain.",
     "sol": [
      {
       "p": "A slide is a rigid motion, so think about what it leaves alone."
      },
      {
       "w": "Yes, a translation does not change lengths or angles",
       "r": "State what a translation keeps.",
       "m": "R1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "every length and angle is unchanged"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "k": "The two flat sides are both $3$ long and the two upright sides are both $2$."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Mirror image",
   "stem": "Triangle $PQR$ has vertices $P(-5, 1)$, $Q(-1, 1)$ and $R(-2, 4)$.\n\n[[plot -6 6 -4.5 4.5 | grid | poly -5,1 -1,1 -2,4 | tag -5,1 sw P | tag -1,1 se Q | tag -2,4 n R]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Give the vertices of its reflection in the $y$-axis.",
     "sol": [
      {
       "p": "The mirror is the $y$-axis, so each corner jumps across it and keeps its height."
      },
      {
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of each $x$-coordinate.",
       "m": "M1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "the mirror is the $y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "w": "$P'(5, 1)$ and $Q'(1, 1)$",
       "r": "Do this to $P$ and $Q$.",
       "m": "A1"
      },
      {
       "w": "$R'(2, 4)$",
       "r": "Do this to $R$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly -5,1 -1,1 -2,4 | image 5,1 1,1 2,4 | tag 5,1 se P′ | tag 1,1 sw Q′ | tag 2,4 n R′]]",
       "c": ""
      },
      {
       "k": "$P$ is $5$ left of the axis and $P'$ is $5$ right of it."
      }
     ],
     "ans": "$P'(5, 1)$, $Q'(1, 1)$, $R'(2, 4)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "How far is $R$ from its image $R'$?",
     "sol": [
      {
       "p": "$R$ and $R'$ are level with each other, so only their $x$-coordinates differ."
      },
      {
       "w": "$2 - (-2) = 4$ units",
       "r": "Both points have $y = 4$, so subtract the $x$-coordinates.",
       "m": "A1"
      },
      {
       "k": "$R$ is $2$ units from the mirror on one side and $R'$ is $2$ on the other."
      }
     ],
     "ans": "$4$ units"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A quarter turn",
   "stem": "The triangle is rotated $90^\\circ$ clockwise about the origin.\n\n[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | tag 1,1 sw A | tag 4,1 se B | tag 4,3 ne C]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Give the coordinates of $A'$, $B'$ and $C'$.",
     "sol": [
      {
       "p": "The triangle is in quadrant I. A quarter turn clockwise moves it to quadrant IV."
      },
      {
       "w": "$(x, y) \\to (y, -x)$",
       "r": "Write what a quarter turn clockwise does.",
       "m": "M1",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "$90^\\circ$ clockwise"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "w": "$A'(1, -1)$ and $B'(1, -4)$",
       "r": "Do this to $A$ and $B$.",
       "m": "A1"
      },
      {
       "w": "$C'(3, -4)$",
       "r": "Do this to $C$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | image 1,-1 1,-4 3,-4 | tag 1,-1 w A′ | tag 1,-4 sw B′ | tag 3,-4 se C′]]",
       "c": ""
      },
      {
       "k": "Side $AB$ is flat and $3$ long, so $A'B'$ should be upright and $3$ long."
      }
     ],
     "ans": "$(1, -1)$, $(1, -4)$, $(3, -4)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Describe one rotation that takes the image back to the start.",
     "sol": [
      {
       "p": "Undo a turn with an equal turn the opposite way."
      },
      {
       "w": "$90^\\circ$ counterclockwise about the origin",
       "r": "Turn the same amount the other way.",
       "m": "A1",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "$90^\\circ$ counterclockwise"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "k": "It sends $A'(1, -1)$ back to $(1, 1)$."
      }
     ],
     "ans": "$90^\\circ$ counterclockwise about the origin"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Make it bigger",
   "stem": "The triangle is dilated by a scale factor of $1.5$ about the origin.\n\n[[plot -1 11 -1 8 | grid | poly 2,2 6,2 2,4 | tag 2,2 sw A | tag 6,2 se B | tag 2,4 nw C]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the coordinates of the image.",
     "sol": [
      {
       "p": "The center is the origin, so every coordinate is multiplied by $1.5$."
      },
      {
       "w": "$(x, y) \\to (1.5x, 1.5y)$",
       "r": "Multiply each coordinate by $1.5$.",
       "m": "M1",
       "rules": [
        [
         "Dilation",
         "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
         "the factor is $1.5$"
        ]
       ],
       "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
      },
      {
       "w": "$A'(3, 3)$ and $B'(9, 3)$",
       "r": "Do this to $A$ and $B$.",
       "m": "A1"
      },
      {
       "w": "$C'(3, 6)$",
       "r": "Do this to $C$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 11 -1 8 | grid | poly 2,2 6,2 2,4 | image 3,3 9,3 3,6 | guide 0,0 9,3 | guide 0,0 3,6]]",
       "c": ""
      },
      {
       "k": "$AB$ grows from $4$ units to $6$, which is $4 \\times 1.5$."
      }
     ],
     "ans": "$(3, 3)$, $(9, 3)$, $(3, 6)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is this an enlargement or a reduction? Give a reason.",
     "sol": [
      {
       "p": "Ask whether the factor makes lengths longer or shorter."
      },
      {
       "w": "Enlargement, because the scale factor is greater than $1$",
       "r": "Compare the scale factor with $1$.",
       "m": "R1"
      },
      {
       "k": "In the picture for (a) the image is bigger and farther from the origin."
      }
     ],
     "ans": "Enlargement"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Two rectangles",
   "stem": "Rectangle $1$ is $6$ cm by $9$ cm. Rectangle $2$ is $10$ cm by $15$ cm.\n\n[[geo auto 320 210 | poly 0,0 6,0 6,9 0,9 | side 6,0 0,0 6 cm | side 6,9 6,0 9 cm | poly 11,0 21,0 21,15 11,15 | side 21,0 11,0 10 cm | side 21,15 21,0 15 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Are the rectangles similar? Show why.",
     "sol": [
      {
       "p": "Rectangles already have equal angles, so only the side ratios need testing."
      },
      {
       "w": "$\\dfrac{6}{10} = \\dfrac35$ and $\\dfrac{9}{15} = \\dfrac35$",
       "r": "Compare short with short and long with long.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "both ratios are $\\dfrac35$"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "Yes, the ratios are equal and all angles are $90^\\circ$",
       "r": "State the conclusion.",
       "m": "R1"
      },
      {
       "k": "Multiplying $6$ and $9$ by $\\tfrac53$ gives $10$ and $15$ exactly."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A third rectangle is similar to Rectangle $1$. Its shorter side is $14$ cm. Find its longer side.",
     "sol": [
      {
       "p": "The shorter side $14$ cm pairs with the shorter side $6$ cm of Rectangle $1$."
      },
      {
       "f": "[[geo auto 200 200 | poly 0,0 14,0 14,21 0,21 | side 14,0 0,0 14 cm | side 14,21 14,0 y cm | name 7,10.5 third]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{y}{9} = \\dfrac{14}{6}$",
       "r": "Let $y$ be the longer side in cm, and pair long with long.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "one ratio for both pairs"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$y = 21$ cm",
       "r": "Multiply both sides by $9$.",
       "m": "A1"
      },
      {
       "k": "Both $14 : 21$ and $6 : 9$ simplify to $2 : 3$."
      }
     ],
     "ans": "$21$ cm"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Similar pentagons",
   "stem": "Two pentagons are similar. A side of the small one is $5$ cm and the matching side of the large one is $15$ cm. The small pentagon has a perimeter of $22$ cm and an area of $35$ cm².\n\n[[geo auto 320 180 | poly 1,0 4,0 5,2.6 2.5,4.4 0,2.6 | side 4,0 1,0 5 cm | name 2.5,2.2 35 cm² | poly 9,0 18,0 21,7.8 13.5,13.2 6,7.8 | side 18,0 9,0 15 cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the perimeter of the large pentagon.",
     "sol": [
      {
       "p": "Find how many times longer the large sides are, then use that on the perimeter."
      },
      {
       "w": "Scale factor $= \\dfrac{15}{5} = 3$",
       "r": "Divide the matching sides.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "one factor for every side"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$22 \\times 3 = 66$ cm",
       "r": "Multiply the perimeter by the factor.",
       "m": "A1",
       "rules": [
        [
         "Perimeters of similar figures",
         "new perimeter $=$ scale factor $\\times$ old perimeter",
         "the factor is $3$"
        ]
       ],
       "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
      },
      {
       "k": "The perimeter tripled from $22$, just as the side tripled from $5$."
      }
     ],
     "ans": "$66$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the large pentagon.",
     "sol": [
      {
       "p": "Area is not a length, so the factor $3$ is needed twice."
      },
      {
       "w": "$35 \\times 3^2$",
       "r": "Multiply the area by the square of the factor.",
       "m": "M1",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "$3^2 = 9$"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "w": "$315$ cm²",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "$315 \\div 35 = 9$, not $3$."
      }
     ],
     "ans": "$315$ cm²"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Flip, then slide",
   "stem": "Triangle $ABC$ is reflected in the $y$-axis. The image is then translated $4$ units down.\n\n[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | tag 1,1 sw A | tag 4,1 se B | tag 4,3 ne C]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the vertices after the reflection.",
     "sol": [
      {
       "p": "Do the reflection first, because the slide acts on its result."
      },
      {
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of each $x$-coordinate.",
       "m": "M1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "the mirror is the $y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "w": "$(-1, 1)$, $(-4, 1)$, $(-4, 3)$",
       "r": "Do this to the three vertices.",
       "m": "A1"
      },
      {
       "k": "All three new points have negative $x$, so they are left of the $y$-axis."
      }
     ],
     "ans": "$(-1, 1)$, $(-4, 1)$, $(-4, 3)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the vertices of the final image.",
     "sol": [
      {
       "p": "Start from the points in (a). A move down changes only $y$."
      },
      {
       "w": "$(x, y) \\to (x, y - 4)$",
       "r": "Subtract $4$ from each $y$-coordinate.",
       "m": "M1",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "$4$ down"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "w": "$(-1, -3)$, $(-4, -3)$, $(-4, -1)$",
       "r": "Do this to the reflected vertices.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | image -1,-3 -4,-3 -4,-1]]",
       "c": ""
      },
      {
       "k": "The corner $(4, 1)$ is mirrored to $(-4, 1)$ and then dropped to $(-4, -3)$."
      }
     ],
     "ans": "$(-1, -3)$, $(-4, -3)$, $(-4, -1)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is the final image congruent to triangle $ABC$? Explain.",
     "sol": [
      {
       "p": "Take the two moves one at a time: does either change a length or an angle?"
      },
      {
       "w": "A reflection and a translation keep all lengths and angles",
       "r": "Say what each move keeps.",
       "m": "M1"
      },
      {
       "w": "Yes, they are congruent",
       "r": "A sequence of rigid motions gives a congruent figure.",
       "m": "R1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "nothing about the shape or size has changed"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "k": "The first and final triangles both have legs of $3$ and $2$ units."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "e2-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Enlarge a rectangle",
   "stem": "A rectangle has vertices $(1, 1)$, $(3, 1)$, $(3, 2)$ and $(1, 2)$. It is dilated by a scale factor of $3$ about the origin.\n\n[[plot -1 11 -1 8 | grid | poly 1,1 3,1 3,2 1,2]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the vertices of the image.",
     "sol": [
      {
       "p": "Dilating from the origin triples every coordinate."
      },
      {
       "w": "$(x, y) \\to (3x, 3y)$",
       "r": "Multiply each coordinate by $3$.",
       "m": "M1",
       "rules": [
        [
         "Dilation",
         "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
         "the factor is $3$"
        ]
       ],
       "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
      },
      {
       "w": "$(3, 3)$, $(9, 3)$, $(9, 6)$, $(3, 6)$",
       "r": "Do this to the four vertices.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 11 -1 8 | grid | poly 1,1 3,1 3,2 1,2 | image 3,3 9,3 9,6 3,6 | guide 0,0 9,6]]",
       "c": ""
      },
      {
       "k": "The bottom side goes from $2$ units long to $6$ units long."
      }
     ],
     "ans": "$(3, 3)$, $(9, 3)$, $(9, 6)$, $(3, 6)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the perimeter of each rectangle.",
     "sol": [
      {
       "p": "Perimeter is the distance round, so add two lengths and two widths."
      },
      {
       "w": "$2(2 + 1) = 6$ units",
       "r": "The first rectangle is $2$ by $1$.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 2$ and $w = 1$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$2(6 + 3) = 18$ units",
       "r": "The image is $6$ by $3$.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 6$ and $w = 3$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "k": "$18 = 3 \\times 6$, the scale factor times the old perimeter."
      }
     ],
     "ans": "$6$ units and $18$ units"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the ratio of the areas, and explain why it is not $3 : 1$.",
     "sol": [
      {
       "p": "Find both areas and compare them, then see what happened to each direction."
      },
      {
       "w": "$2 \\times 1 = 2$ and $6 \\times 3 = 18$",
       "r": "Find both areas.",
       "m": "M1"
      },
      {
       "w": "$18 : 2 = 9 : 1$",
       "r": "Simplify the ratio.",
       "m": "A1"
      },
      {
       "w": "Both the length and the width are multiplied by $3$",
       "r": "So the area is multiplied by $3^2 = 9$.",
       "m": "R1",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "the factor $3$ is used twice"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "k": "Nine of the small rectangles would tile the large one."
      }
     ],
     "ans": "$9 : 1$"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    6,
    7
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "e2-b-s-m1",
   "type": "mcq",
   "kind": "Matching angles",
   "stem": "Quadrilateral $ABCD$ is congruent to quadrilateral $EFGH$. $\\angle C = 100^\\circ$ and $\\angle G = (2x + 30)^\\circ$. The value of $x$ is\n\n[[geo auto 320 180 | poly 0,0 6,0 5,4 1.5,3 | tag 0,0 sw A | tag 6,0 se B | tag 5,4 n C | tag 1.5,3 nw D | ang 5,4 6,0 1.5,3 100° | poly 9,0 15,0 14,4 10.5,3 | tag 9,0 sw E | tag 15,0 se F | tag 14,4 n G | tag 10.5,3 nw H | ang 14,4 15,0 10.5,3 (2x + 30)°]]",
   "opts": [
    {
     "t": "$35$",
     "fb": "$C$ matches $G$, so $2x + 30 = 100$.",
     "ok": true
    },
    {
     "t": "$65$",
     "fb": "Subtract $30$ before you divide by $2$.",
     "ok": false,
     "y": "Added $30$ where it should be taken away."
    },
    {
     "t": "$25$",
     "fb": "The angles are equal. They do not add up to $180^\\circ$.",
     "ok": false,
     "y": "Made the two angles add to $180^\\circ$."
    },
    {
     "t": "$100$",
     "fb": "That is the size of $\\angle G$, not the value of $x$.",
     "ok": false,
     "y": "Gave the angle instead of $x$."
    }
   ],
   "sol": [
    {
     "p": "$C$ is third in $ABCD$ and $G$ is third in $EFGH$, so these two angles match."
    },
    {
     "w": "$2x + 30 = 100$",
     "r": "Matching angles of congruent figures are equal.",
     "rules": [
      [
       "Congruent figures",
       "matching sides are equal, and matching angles are equal",
       "$\\angle G = \\angle C$"
      ]
     ],
     "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
    },
    {
     "w": "$2x = 70$, so $x = 35$",
     "r": "Subtract $30$, then divide by $2$."
    },
    {
     "k": "Putting $x = 35$ back makes $\\angle G$ equal $100^\\circ$, the same as $\\angle C$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-m2",
   "type": "mcq",
   "kind": "Find the start",
   "stem": "After the translation $(x, y) \\to (x - 4, y + 2)$, a point is at $(1, -3)$. Where did it start?",
   "opts": [
    {
     "t": "$(5, -5)$",
     "fb": "Undo the slide: add $4$ to $x$ and subtract $2$ from $y$.",
     "ok": true
    },
    {
     "t": "$(-3, -5)$",
     "fb": "The $x$-coordinate must go back right by $4$.",
     "ok": false,
     "y": "Undid only the move up."
    },
    {
     "t": "$(-3, -1)$",
     "fb": "That applies the rule again instead of undoing it.",
     "ok": false,
     "y": "Made the same move again instead of undoing it."
    },
    {
     "t": "$(5, -1)$",
     "fb": "The $y$-coordinate must go back down by $2$.",
     "ok": false,
     "y": "Undid only the sideways move."
    }
   ],
   "sol": [
    {
     "p": "The point we know is the image. Go backwards: $4$ right and $2$ down."
    },
    {
     "f": "[[plot -3 9 -7 2 | grid | pt 1,-3 n image | guide 1,-3 5,-3 | guide 5,-3 5,-5 | pt 5,-5 s start]]",
     "c": "Go back the way the point came."
    },
    {
     "w": "$x - 4 = 1$ and $y + 2 = -3$",
     "r": "Let $(x, y)$ be the start, and set its image equal to $(1, -3)$.",
     "rules": [
      [
       "Translation rule",
       "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
       "the image is $4$ left and $2$ up from the start"
      ]
     ],
     "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
    },
    {
     "w": "$x = 5$ and $y = -5$",
     "r": "Add $4$, and subtract $2$."
    },
    {
     "k": "Move $(5, -5)$ forward again: $(5 - 4, -5 + 2) = (1, -3)$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-m3",
   "type": "mcq",
   "kind": "Stays put",
   "stem": "Which point does not move when it is reflected in the $y$-axis?",
   "opts": [
    {
     "t": "$(-6, 6)$",
     "fb": "It moves to $(6, 6)$.",
     "ok": false,
     "y": "Thought opposite coordinates hold a point still."
    },
    {
     "t": "$(6, 0)$",
     "fb": "It moves to $(-6, 0)$.",
     "ok": false,
     "y": "Chose a point on the $x$-axis, which is not the mirror."
    },
    {
     "t": "$(6, 6)$",
     "fb": "It moves to $(-6, 6)$.",
     "ok": false,
     "y": "Thought equal coordinates hold a point still."
    },
    {
     "t": "$(0, 6)$",
     "fb": "It is on the mirror line.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A point stays put only if it already lies on the mirror."
    },
    {
     "f": "[[plot -5 5 -3 5 | grid | seg 0,-3 0,5 | guide -3,2 3,2 | pt 3,2 ne (3, 2) | pt -3,2 nw (−3, 2) | pt 0,-1 e on the mirror line]]",
     "c": "Points move across the mirror line. A point on the line stays where it is."
    },
    {
     "w": "$(x, y) \\to (-x, y)$",
     "r": "A point stays put only when $-x = x$.",
     "rules": [
      [
       "Reflecting a point",
       "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
       "the mirror is the $y$-axis"
      ]
     ],
     "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
    },
    {
     "w": "$x = 0$",
     "r": "So the point is on the $y$-axis."
    },
    {
     "k": "Changing the sign of $0$ leaves $0$, so $(0, 6)$ stays where it is."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-m4",
   "type": "mcq",
   "kind": "Name the turn",
   "stem": "A rotation about the origin takes $(3, 4)$ to $(4, -3)$. The rotation is",
   "hint": "sketch",
   "opts": [
    {
     "t": "$90^\\circ$ counterclockwise",
     "fb": "That gives $(-4, 3)$.",
     "ok": false,
     "y": "Turned the wrong way."
    },
    {
     "t": "$270^\\circ$ clockwise",
     "fb": "That is the same as $90^\\circ$ counterclockwise.",
     "ok": false,
     "y": "Named a turn that matches $90^\\circ$ counterclockwise."
    },
    {
     "t": "$90^\\circ$ clockwise",
     "fb": "The rule $(x, y) \\to (y, -x)$ gives $(4, -3)$.",
     "ok": true
    },
    {
     "t": "$180^\\circ$",
     "fb": "That gives $(-3, -4)$.",
     "ok": false,
     "y": "Used a half turn."
    }
   ],
   "sol": [
    {
     "p": "The point goes from quadrant I to quadrant IV, which looks like one quarter turn with the clock."
    },
    {
     "f": "[[plot -8 8 -6 6 | grid | pt 3,4 n (3, 4) | pt 4,-3 s (4, −3) | seg 0,0 3,4 | seg 0,0 4,-3]]",
     "c": "The point turns a quarter turn in the direction of the clock hands."
    },
    {
     "w": "$(3, 4) \\to (4, -3)$ matches $(x, y) \\to (y, -x)$",
     "r": "Compare with the three turns.",
     "rules": [
      [
       "Rotation rules",
       "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
       "$90^\\circ$ clockwise"
      ]
     ],
     "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
    },
    {
     "k": "Put $x = 3$ and $y = 4$ into $(y, -x)$ to get $(4, -3)$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-m5",
   "type": "mcq",
   "kind": "Find the factor",
   "stem": "A dilation about the origin takes $(2, 3)$ to $(8, 12)$. The scale factor is",
   "opts": [
    {
     "t": "$9$",
     "fb": "That is $12 - 3$. Divide instead.",
     "ok": false,
     "y": "Took the difference of the $y$-coordinates."
    },
    {
     "t": "$\\dfrac14$",
     "fb": "That takes the image back to the start.",
     "ok": false,
     "y": "Divided the original by the image."
    },
    {
     "t": "$6$",
     "fb": "Divide the coordinates. Do not subtract them.",
     "ok": false,
     "y": "Took the difference of the $x$-coordinates."
    },
    {
     "t": "$4$",
     "fb": "$8 \\div 2 = 4$ and $12 \\div 3 = 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Divide an image coordinate by the matching original one. Both pairs should give the same number."
    },
    {
     "f": "[[plot -1 10 -1 14 | grid | fd 1.5*x ; 0 8 | pt 2,3 nw (2, 3) | pt 8,12 nw (8, 12) | tag 5,7.5 se × k]]",
     "c": "Let $k$ be the scale factor. Both points are on one ray from the origin."
    },
    {
     "w": "$k = \\dfrac{8}{2} = \\dfrac{12}{3} = 4$",
     "r": "Let $k$ be the scale factor, and divide image by original.",
     "rules": [
      [
       "Dilation",
       "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
       "both coordinates share one factor"
      ]
     ],
     "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
    },
    {
     "k": "Multiplying $(2, 3)$ by $4$ gives $(8, 12)$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-m6",
   "type": "mcq",
   "kind": "Same shape",
   "stem": "Which rectangle is similar to a $4$ cm by $10$ cm rectangle?\n\n[[geo auto 160 210 | poly 0,0 4,0 4,10 0,10 | side 4,0 0,0 4 cm | side 4,10 4,0 10 cm]]",
   "opts": [
    {
     "t": "$8$ cm by $14$ cm",
     "fb": "Adding $4$ to each side changes the shape.",
     "ok": false,
     "y": "Added again, this time $4$ cm to each side."
    },
    {
     "t": "$10$ cm by $20$ cm",
     "fb": "$\\dfrac{10}{4} = 2.5$ but $\\dfrac{20}{10} = 2$.",
     "ok": false,
     "y": "Used a different multiplier for each side."
    },
    {
     "t": "$6$ cm by $15$ cm",
     "fb": "$\\dfrac64 = \\dfrac{15}{10} = 1.5$.",
     "ok": true
    },
    {
     "t": "$6$ cm by $12$ cm",
     "fb": "Adding $2$ to each side changes the shape.",
     "ok": false,
     "y": "Made both sides longer by $2$ cm."
    }
   ],
   "sol": [
    {
     "p": "Similar rectangles have the same short to long ratio. Work it out for the original first."
    },
    {
     "w": "$\\dfrac{4}{10} = 0.4$",
     "r": "Find the ratio of short side to long side."
    },
    {
     "w": "$\\dfrac{6}{15} = 0.4$",
     "r": "The similar rectangle has the same ratio.",
     "rules": [
      [
       "Similar figures",
       "matching angles are equal, and matching sides have one common ratio",
       "equal ratios of sides"
      ]
     ],
     "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
    },
    {
     "k": "One factor serves both sides: $4 \\times 1.5 = 6$ and $10 \\times 1.5 = 15$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-m7",
   "type": "mcq",
   "kind": "Perimeter ratio",
   "stem": "Two similar hexagons have areas of $16$ cm² and $81$ cm². The ratio of their perimeters is",
   "opts": [
    {
     "t": "$2 : 3$",
     "fb": "Take the square root once, not twice.",
     "ok": false,
     "y": "Took two square roots."
    },
    {
     "t": "$8 : 40.5$",
     "fb": "Halving the areas does not give the side ratio.",
     "ok": false,
     "y": "Halved where a square root was needed."
    },
    {
     "t": "$4 : 9$",
     "fb": "Take the square root of each area.",
     "ok": true
    },
    {
     "t": "$16 : 81$",
     "fb": "That is the ratio of the areas.",
     "ok": false,
     "y": "Left the area ratio as it was."
    }
   ],
   "sol": [
    {
     "p": "Areas follow the side ratio squared, while perimeters follow the side ratio itself."
    },
    {
     "w": "$\\left(\\dfrac{a}{b}\\right)^2 = \\dfrac{16}{81}$",
     "r": "Let $a$ and $b$ be a pair of matching sides, and square their ratio.",
     "rules": [
      [
       "Areas of similar figures",
       "new area $=$ (scale factor)$^2 \\times$ old area",
       "small over large"
      ]
     ],
     "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
    },
    {
     "w": "$\\dfrac{a}{b} = \\dfrac49$",
     "r": "Take the square root to get the ratio of the sides.",
     "rules": [
      [
       "Perimeters of similar figures",
       "new perimeter $=$ scale factor $\\times$ old perimeter",
       "the same ratio as the sides"
      ]
     ],
     "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
    },
    {
     "k": "Squaring $4 : 9$ gives back $16 : 81$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Floor tiles",
   "stem": "Two floor tiles are congruent. One has sides of $20$ cm, $20$ cm, $35$ cm and $x$ cm. The perimeter of the other is $110$ cm.\n\n[[geo auto 200 190 | poly 0,-3.5 2,0 0,2 -2,0 | side 2,0 0,-3.5 35 cm | side 0,2 2,0 20 cm | side -2,0 0,2 20 cm | side 0,-3.5 -2,0 x cm]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Congruent tiles have equal perimeters, so the sides of this tile add to $110$ cm."
      },
      {
       "w": "$20 + 20 + 35 + x = 110$",
       "r": "Add the four sides of this tile.",
       "m": "M1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "equal perimeters"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "w": "$75 + x = 110$",
       "r": "Collect the known lengths.",
       "m": "M1"
      },
      {
       "w": "$x = 35$",
       "r": "Subtract $75$ from both sides.",
       "m": "A1"
      },
      {
       "k": "The four sides $20, 20, 35$ and $35$ add to $110$."
      }
     ],
     "ans": "$x = 35$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A third tile has the same four side lengths in the same order. Must it be congruent to the others? Explain.",
     "sol": [
      {
       "p": "Picture four sticks joined at the corners. Can the shape still be pushed into another one?"
      },
      {
       "w": "No, its angles can be different",
       "r": "Four sides can be joined at different angles.",
       "m": "M1"
      },
      {
       "w": "Congruent figures need equal sides and equal angles",
       "r": "Matching sides alone do not fix a quadrilateral.",
       "m": "R1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "angles must match as well as sides"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "k": "A rectangle can be pushed into a slanted shape without changing any side length."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Find the slide",
   "stem": "Triangle $ABC$ is translated to triangle $A'B'C'$.\n\n[[plot -8 8 -6 6 | grid | poly -5,2 -3,2 -5,5 | image 1,-1 3,-1 1,2 | tag -5,2 sw A | tag -3,2 se B | tag -5,5 n C | tag 1,-1 sw A′ | tag 3,-1 se B′ | tag 1,2 n C′]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the rule for the translation.",
     "sol": [
      {
       "p": "Pick one corner and its image, and see how far it moved."
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | poly -5,2 -3,2 -5,5 | image 1,-1 3,-1 1,2 | guide -5,2 1,2 | guide 1,2 1,-1 | tag -5,2 sw A | tag 1,-1 sw A′ | tag -1.6,2 s across | tag 1,0.6 w down]]",
       "c": "Follow $A$ to $A'$."
      },
      {
       "w": "$1 - (-5) = 6$ and $-1 - 2 = -3$",
       "r": "Subtract the coordinates of $A$ from those of $A'$.",
       "m": "M1"
      },
      {
       "w": "$(x, y) \\to (x + 6, y - 3)$",
       "r": "Write the changes in $x$ and $y$.",
       "m": "A1",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "$6$ right and $3$ down"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "k": "Try $B(-3, 2)$: $(-3 + 6, 2 - 3) = (3, -1)$, which is $B'$."
      }
     ],
     "ans": "$(x + 6, y - 3)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The same translation moves point $D$ to $D'(4, -4)$. Where was $D$?",
     "sol": [
      {
       "p": "The point $D'$ is where $D$ ended up, so undo the move."
      },
      {
       "w": "$x + 6 = 4$ and $y - 3 = -4$",
       "r": "Let $(x, y)$ be $D$, and set its image equal to $D'$.",
       "m": "M1",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "the same move as in (a)"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "w": "$D(-2, -1)$",
       "r": "Undo each change.",
       "m": "A1"
      },
      {
       "k": "Moving $(-2, -1)$ gives $(-2 + 6, -1 - 3) = (4, -4)$."
      }
     ],
     "ans": "$(-2, -1)$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Half a kite",
   "stem": "The diagram shows half of a kite. The other half is its reflection in the $y$-axis.\n\n[[plot -8 8 -6 6 | grid | poly 0,4 3,1 0,-5 | tag 0,4 ne (0, 4) | tag 3,1 e (3, 1) | tag 0,-5 se (0, −5)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the fourth vertex of the kite.",
     "sol": [
      {
       "p": "Two corners lie on the mirror and stay put. Only $(3, 1)$ needs a new partner."
      },
      {
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of $x$.",
       "m": "M1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "the mirror is the $y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "w": "$(-3, 1)$",
       "r": "Do this to $(3, 1)$.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | poly 0,4 3,1 0,-5 | image 0,4 -3,1 0,-5 | tag -3,1 w (−3, 1)]]",
       "c": ""
      },
      {
       "k": "The two side corners are each $3$ units from the axis."
      }
     ],
     "ans": "$(-3, 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the whole kite, in square units.",
     "sol": [
      {
       "p": "The kite is made of two equal triangles, so find one and double it."
      },
      {
       "w": "$2 \\times \\left(\\dfrac12 \\times 9 \\times 3\\right)$",
       "r": "Each half has base $9$ along the $y$-axis and height $3$.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 9$ and $h = 3$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$27$ square units",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The kite is $6$ wide and $9$ tall, and it fills half of that box: $\\tfrac12 \\times 54 = 27$."
      }
     ],
     "ans": "$27$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Before the turn",
   "stem": "A triangle is rotated $180^\\circ$ about the origin. The diagram shows the image.\n\n[[plot -6 6 -4.5 4.5 | grid | image -1,-2 -4,-2 -1,-4 | tag -1,-2 ne P′ | tag -4,-2 nw Q′ | tag -1,-4 se R′]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the vertices $P$, $Q$ and $R$ of the original triangle.",
     "sol": [
      {
       "p": "We have the image. A second half turn completes a full turn and brings it back."
      },
      {
       "w": "$(x, y) \\to (-x, -y)$",
       "r": "Write what a half turn does.",
       "m": "M1",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "the $180^\\circ$ turn"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "w": "$P(1, 2)$ and $Q(4, 2)$",
       "r": "Do this to $P'$ and $Q'$.",
       "m": "A1"
      },
      {
       "w": "$R(1, 4)$",
       "r": "Do this to $R'$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,2 4,2 1,4 | image -1,-2 -4,-2 -1,-4 | tag 1,2 sw P | tag 4,2 se Q | tag 1,4 n R]]",
       "c": ""
      },
      {
       "k": "Turning $P(1, 2)$ half way gives $(-1, -2)$, which is $P'$."
      }
     ],
     "ans": "$P(1, 2)$, $Q(4, 2)$, $R(1, 4)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Name two reflections that together do the same as a $180^\\circ$ rotation.",
     "sol": [
      {
       "p": "A half turn changes both signs. Each mirror changes one of them."
      },
      {
       "w": "Reflect in the $x$-axis, then in the $y$-axis",
       "r": "Each reflection changes one sign.",
       "m": "A1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "first $y$ changes sign, then $x$"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "k": "$(1, 2)$ goes to $(1, -2)$ and then to $(-1, -2)$."
      }
     ],
     "ans": "The $x$-axis and the $y$-axis"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Resize a logo",
   "stem": "A design program dilates a logo about the origin. The point $(8, 12)$ moves to $(6, 9)$.\n\n[[plot -1 14 -1 14 | grid | pt 8,12 e (8, 12) | pt 6,9 w (6, 9) | guide 0,0 8,12]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the scale factor.",
     "sol": [
      {
       "p": "A dilation multiplies the coordinates by the factor, so divide the new one by the old one."
      },
      {
       "w": "Scale factor $= \\dfrac{6}{8}$",
       "r": "Divide the image coordinate by the original coordinate.",
       "m": "M1",
       "rules": [
        [
         "Dilation",
         "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
         "$8$ times the factor is $6$"
        ]
       ],
       "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
      },
      {
       "w": "$\\dfrac34$",
       "r": "Simplify the fraction.",
       "m": "A1"
      },
      {
       "k": "The other coordinate agrees: $12 \\times \\tfrac34 = 9$."
      }
     ],
     "ans": "$\\dfrac34$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The logo was $20$ cm wide. Find its new width, and say whether the new logo is an enlargement or a reduction.",
     "sol": [
      {
       "p": "A width is a length, so it is scaled by the same factor as the coordinates."
      },
      {
       "w": "$20 \\times \\dfrac34 = 15$ cm",
       "r": "Multiply the width by the scale factor.",
       "m": "A1",
       "rules": [
        [
         "Dilation",
         "$(x, y) \\to (kx, ky)$, where $k$ is the scale factor",
         "every length takes the factor"
        ]
       ],
       "y": "Both distances from the origin are multiplied by the scale factor $k$, so each point stays on its line from the origin and every length is multiplied by $k$."
      },
      {
       "w": "Reduction, because $\\dfrac34 < 1$",
       "r": "Compare the scale factor with $1$.",
       "m": "R1"
      },
      {
       "k": "$15$ cm is less than $20$ cm, as a reduction should be."
      }
     ],
     "ans": "$15$ cm, a reduction"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Photo to poster",
   "stem": "A photo is $10$ cm wide and $15$ cm tall. It is enlarged to a similar poster that is $40$ cm wide.\n\n[[geo auto 320 220 | poly 0,0 10,0 10,15 0,15 | side 10,0 0,0 10 cm | side 0,0 0,15 15 cm | poly 18,0 58,0 58,60 18,60 | side 58,0 18,0 40 cm | side 58,60 58,0 h]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the height of the poster.",
     "sol": [
      {
       "p": "The photo and poster are similar, so width pairs with width and height with height."
      },
      {
       "f": "[[geo auto 200 220 | poly 0,0 40,0 40,60 0,60 | side 40,0 0,0 40 cm | side 40,60 40,0 h]]",
       "c": ""
      },
      {
       "w": "$\\dfrac{h}{15} = \\dfrac{40}{10}$",
       "r": "Let $h$ be the poster's height in cm, and compare poster with photo.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "one ratio for both pairs"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$h = 60$ cm",
       "r": "Multiply both sides by $15$.",
       "m": "A1"
      },
      {
       "k": "Each side of the poster is $4$ times the matching side of the photo."
      }
     ],
     "ans": "$60$ cm"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Can the whole photo be printed to fill an $8$ cm by $10$ cm frame exactly, without cutting or stretching it? Explain.",
     "sol": [
      {
       "p": "The frame can be filled exactly only if its shape matches the shape of the photo."
      },
      {
       "w": "$\\dfrac{10}{15} = \\dfrac23$ and $\\dfrac{8}{10} = \\dfrac45$",
       "r": "Compare the ratios of width to height.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "width over height for each"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "No, the two rectangles are not similar",
       "r": "The ratios are different.",
       "m": "R1"
      },
      {
       "k": "A width of $8$ cm would need a height of $12$ cm, not $10$ cm."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Two rugs",
   "stem": "Two rugs are similar rectangles with areas of $6$ m² and $13.5$ m².\n\n[[geo auto 320 170 | poly 0,0 3,0 3,2 0,2 | name 1.5,1 6 m² | poly 6,0 10.5,0 10.5,3 6,3 | name 8.25,1.5 13.5 m²]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the scale factor from the small rug to the large one.",
     "sol": [
      {
       "p": "Areas give the square of the scale factor, so finish with a square root."
      },
      {
       "w": "$(\\text{scale factor})^2 = \\dfrac{13.5}{6} = \\dfrac94$",
       "r": "Divide the large area by the small one.",
       "m": "M1",
       "rules": [
        [
         "Areas of similar figures",
         "new area $=$ (scale factor)$^2 \\times$ old area",
         "large over small"
        ]
       ],
       "y": "An area has two directions, length and width, and both are multiplied by the scale factor."
      },
      {
       "w": "Scale factor $= \\dfrac32$",
       "r": "Take the square root.",
       "m": "A1"
      },
      {
       "k": "$6 \\times \\tfrac94 = 13.5$."
      }
     ],
     "ans": "$\\dfrac32$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The border of the small rug is $10$ m long. Find the length of the border of the large rug.",
     "sol": [
      {
       "p": "The border is a perimeter, so use the factor without squaring it."
      },
      {
       "w": "$10 \\times \\dfrac32$",
       "r": "Multiply the small border by the factor.",
       "m": "M1",
       "rules": [
        [
         "Perimeters of similar figures",
         "new perimeter $=$ scale factor $\\times$ old perimeter",
         "the factor is $\\dfrac32$"
        ]
       ],
       "y": "Every side is multiplied by the scale factor, so their sum is multiplied by it too."
      },
      {
       "w": "$15$ m",
       "r": "Work out the product.",
       "m": "A1"
      },
      {
       "k": "The larger rug has the longer border, since $15 > 10$."
      }
     ],
     "ans": "$15$ m"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Find the moves",
   "stem": "Triangle $1$ has vertices $(1, 1)$, $(4, 1)$ and $(4, 3)$. Triangle $2$ has vertices $(4, -1)$, $(1, -1)$ and $(1, -3)$.\n\n[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | image 4,-1 1,-1 1,-3 | name 3,1.7 1 | name 2,-1.7 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe a rotation followed by a translation that takes Triangle $1$ to Triangle $2$.",
     "sol": [
      {
       "p": "Triangle $2$ is upside down compared with Triangle $1$. Try a half turn, then see what slide is left."
      },
      {
       "w": "Rotate $180^\\circ$ about the origin",
       "r": "The triangle is turned upside down.",
       "m": "M1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | poly -1,-1 -4,-1 -4,-3 | image 4,-1 1,-1 1,-3 | name 3,1.7 1 | name 2,-1.7 2 | tag -2.5,-1 n turned]]",
       "c": "The rotation gives the triangle on the left. It still has to slide to the right."
      },
      {
       "w": "This gives $(-1, -1)$, $(-4, -1)$, $(-4, -3)$",
       "r": "Use $(x, y) \\to (-x, -y)$.",
       "m": "A1",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "the $180^\\circ$ turn"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "w": "Then translate $5$ units right",
       "r": "Compare $(-1, -1)$ with $(4, -1)$.",
       "m": "A1"
      },
      {
       "k": "Follow $(4, 1)$: it turns to $(-4, -1)$ and slides to $(1, -1)$, a corner of Triangle $2$."
      }
     ],
     "ans": "Rotate $180^\\circ$ about the origin, then translate $5$ units right"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Are the two triangles congruent? Give a reason.",
     "sol": [
      {
       "p": "Look at which kinds of move were used."
      },
      {
       "w": "Yes, one is the image of the other after rigid motions",
       "r": "Rotations and translations keep size and shape.",
       "m": "R1",
       "rules": [
        [
         "Congruent figures",
         "matching sides are equal, and matching angles are equal",
         "every side and angle has a partner of the same size"
        ]
       ],
       "y": "A congruent figure is an exact copy. Moving, turning or flipping it changes no length and no angle."
      },
      {
       "k": "The legs measure $3$ and $2$ units in each triangle."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The same two moves are applied to the point $(2, 2)$. Where does it end up?",
     "sol": [
      {
       "p": "Use the same two moves in the same order."
      },
      {
       "w": "$(2, 2) \\to (-2, -2)$",
       "r": "Rotate first.",
       "m": "M1",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "the $180^\\circ$ turn"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "w": "$(3, -2)$",
       "r": "Add $5$ to the $x$-coordinate.",
       "m": "A1"
      },
      {
       "k": "Work backwards: $5$ left gives $(-2, -2)$, and a half turn gives $(2, 2)$."
      }
     ],
     "ans": "$(3, -2)$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    4
   ],
   "calc": false
  },
  {
   "id": "e2-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A garden plan",
   "stem": "On a plan, a garden is a right triangle with sides $3$ cm, $4$ cm and $5$ cm. In the real garden, the shortest side is $12$ m.\n\n[[geo auto 320 190 | poly 0,0 4,0 0,3 | rt 0,0 4,0 0,3 | side 4,0 0,0 4 cm | side 0,0 0,3 3 cm | side 0,3 4,0 5 cm | name 2,-1.6 plan | poly 7,0 15,0 7,6 | rt 7,0 15,0 7,6 | side 7,0 7,6 12 m | name 11,-1.6 garden]]",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the lengths of the other two sides of the garden.",
     "sol": [
      {
       "p": "The plan and the garden are similar, so one number turns every plan length into a real length."
      },
      {
       "w": "$\\dfrac{12 \\text{ m}}{3 \\text{ cm}} = 4$ m for each cm",
       "r": "Compare the matching shortest sides.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "the shortest sides match"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$16$ m and $20$ m",
       "r": "Multiply $4$ and $5$ by $4$.",
       "m": "A1"
      },
      {
       "k": "The sides $12, 16$ and $20$ are $3, 4$ and $5$ times $4$."
      }
     ],
     "ans": "$16$ m and $20$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A fence around the garden costs $150$ baht per meter. Find the cost.",
     "sol": [
      {
       "p": "A fence goes round the edge: find the perimeter first, then the cost."
      },
      {
       "w": "$12 + 16 + 20 = 48$ m",
       "r": "Add the three sides.",
       "m": "M1"
      },
      {
       "w": "$48 \\times 150 = 7200$ baht",
       "r": "Multiply by the cost per meter.",
       "m": "A1"
      },
      {
       "k": "The plan's perimeter is $12$ cm, and $12 \\times 4 = 48$ m."
      }
     ],
     "ans": "$7200$ baht"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "One bag of grass seed covers $20$ m². How many bags are needed for the whole garden?",
     "sol": [
      {
       "p": "Find the area of the real garden, share it between bags, then round up."
      },
      {
       "w": "$\\dfrac12 \\times 12 \\times 16 = 96$ m²",
       "r": "Use the two sides that meet at the right angle.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "the legs are the base and height"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "w": "$96 \\div 20 = 4.8$",
       "r": "Divide by the area that one bag covers.",
       "m": "A1"
      },
      {
       "w": "$5$ bags",
       "r": "Round up, because $4$ bags are not enough.",
       "m": "A1"
      },
      {
       "k": "Five bags cover $100$ m², but four cover only $80$ m²."
      }
     ],
     "ans": "$5$ bags"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    6,
    7
   ],
   "calc": false
  }
 ]
};
