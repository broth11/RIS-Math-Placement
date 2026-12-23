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
       "ok": false
      },
      {
       "t": "they have the same shape and the same size",
       "fb": "Corresponding sides and angles are equal.",
       "ok": true
      },
      {
       "t": "they have the same area only",
       "fb": "Different shapes can share an area.",
       "ok": false
      },
      {
       "t": "they have the same shape only",
       "fb": "That describes similar figures.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Same shape and same size",
       "r": "Recall the meaning of congruent."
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
       "ok": false
      },
      {
       "t": "$PR$",
       "fb": "$PR$ matches $AC$.",
       "ok": false
      },
      {
       "t": "$BC$ has no partner",
       "fb": "Every side has a partner.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$B \\to Q$ and $C \\to R$",
       "r": "Read the letters in matching order."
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
       "ok": false
      },
      {
       "t": "Yes, their areas are equal",
       "fb": "Equal area is not enough.",
       "ok": false
      },
      {
       "t": "No, their perimeters are equal",
       "fb": "Their perimeters are $22$ and $20$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Sides $3, 8$ and $4, 6$ do not match",
       "r": "Compare the side lengths."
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
         "w": "$EF = 7$ cm",
         "r": "Matching sides of congruent figures are equal.",
         "m": "A1"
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
         "w": "$\\angle G = \\angle C = 110^\\circ$",
         "r": "$G$ matches $C$.",
         "m": "A1"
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
         "w": "$y + y + (y + 6) + (y + 6) = 40$",
         "r": "Congruent figures have equal perimeters.",
         "m": "M1"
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
         "w": "No side of one equals the matching side of the other",
         "r": "Compare the sides from shortest to longest.",
         "m": "M1"
        },
        {
         "w": "Not congruent",
         "r": "Corresponding sides must all be equal.",
         "m": "R1"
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
         "w": "Each side is $36 \\div 4 = 9$ cm",
         "r": "Divide the perimeter by $4$.",
         "m": "M1"
        },
        {
         "w": "Yes: all squares with side $9$ cm are the same shape and size",
         "r": "A square is fixed by its side length.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "flips a figure over a line",
       "fb": "That is a reflection.",
       "ok": false
      },
      {
       "t": "makes a figure larger",
       "fb": "That is a dilation.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly -5,-3 -2,-3 -5,-1 | image 0,0 3,0 0,2 | arr -5,-1 0,2 | arr -2,-3 3,0]]",
       "c": "Every point moves the same distance in the same direction."
      },
      {
       "w": "Every point moves by the same amount",
       "r": "Recall the meaning of a translation."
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
       "ok": false
      },
      {
       "t": "$(-1, -6)$",
       "fb": "Up adds to $y$.",
       "ok": false
      },
      {
       "t": "$(5, -6)$",
       "fb": "Left subtracts from $x$ and up adds to $y$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 2,-1 se A(2, −1) | guide 2,-1 -1,-1 | guide -1,-1 -1,4 | pt -1,4 w A′(−1, 4)]]",
       "c": "3 units left, then 5 units up."
      },
      {
       "w": "$(2 - 3, -1 + 5)$",
       "r": "Change $x$ for left or right and $y$ for up or down."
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
       "ok": false
      },
      {
       "t": "Only if it moves left or right",
       "fb": "Any direction keeps the size.",
       "ok": false
      },
      {
       "t": "Yes, always",
       "fb": "A slide keeps all lengths and angles.",
       "ok": true
      },
      {
       "t": "Only if it moves a short way",
       "fb": "The distance does not matter.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Lengths and angles do not change",
       "r": "A translation is a rigid motion."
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
         "w": "$A(-4, 1) \\to A'(0, 0)$",
         "r": "Add $4$ to $x$ and subtract $1$ from $y$.",
         "m": "M1"
        },
        {
         "w": "$B(-1, 1) \\to B'(3, 0)$",
         "r": "Apply the same rule.",
         "m": "A1"
        },
        {
         "w": "$C(-4, 3) \\to C'(0, 2)$",
         "r": "Apply the same rule.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | poly -4,1 -1,1 -4,3 | image 0,0 3,0 0,2 | tag -4,1 sw A | tag -1,1 s B | tag -4,3 n C | tag 0,0 se A′ | tag 3,0 ne B′ | tag 0,2 ne C′]]",
         "c": ""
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
         "r": "Write the changes in $x$ and $y$.",
         "m": "A1"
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
         "w": "$x - 6 = 2$ and $y + 8 = 3$",
         "r": "Set the rule equal to the image.",
         "m": "M1"
        },
        {
         "w": "$Q(8, -5)$",
         "r": "Undo each change.",
         "m": "A1"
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
         "w": "$3 - 7 = -4$ and $-4 + 1 = -3$",
         "r": "Add the changes.",
         "m": "M1"
        },
        {
         "w": "$(x, y) \\to (x - 4, y - 3)$",
         "r": "Write the single translation.",
         "m": "A1"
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
         "w": "Reverse each change",
         "r": "Undo a slide with the opposite slide.",
         "m": "M1"
        },
        {
         "w": "$(x, y) \\to (x + 4, y + 3)$",
         "r": "Change both signs.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$(-x, -y)$",
       "fb": "That is a turn of $180^\\circ$.",
       "ok": false
      },
      {
       "t": "$(y, x)$",
       "fb": "That is a reflection in the line $y = x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,2 n (x, y) | pt 3,-2 s (x, −y) | guide 3,2 3,-2]]",
       "c": "The x-axis is the mirror. Only the y-coordinate changes sign."
      },
      {
       "w": "The $x$-coordinate stays and $y$ changes sign",
       "r": "Picture the fold along the $x$-axis."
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
       "ok": false
      },
      {
       "t": "$(-3, -5)$",
       "fb": "That reflects in the $x$-axis.",
       "ok": false
      },
      {
       "t": "$(3, 5)$",
       "fb": "The $x$-coordinate changes sign.",
       "ok": true
      },
      {
       "t": "$(5, -3)$",
       "fb": "The coordinates do not swap.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -2 7 | grid | pt -3,5 n (−3, 5) | pt 3,5 n (3, 5) | guide -3,5 3,5]]",
       "c": "The y-axis is the mirror."
      },
      {
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of $x$."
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
       "ok": false
      },
      {
       "t": "A translation turns the figure",
       "fb": "A translation only slides.",
       "ok": false
      },
      {
       "t": "A reflection flips the figure, a translation does not",
       "fb": "The order of the vertices reverses in a mirror image.",
       "ok": true
      },
      {
       "t": "A reflection changes the size",
       "fb": "Reflections keep the size.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly -5,1 -2,1 -5,3 | image 5,1 2,1 5,3 | image -5,-3.5 -2,-3.5 -5,-1.5]]",
       "c": "The image on the right is a reflection in the y-axis: it is flipped. The image below is a translation: it faces the same way."
      },
      {
       "w": "A mirror image reverses the orientation",
       "r": "Compare the order of the vertices."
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
         "w": "$(x, y) \\to (x, -y)$",
         "r": "Use the rule for the $x$-axis.",
         "m": "M1"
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the final image.",
       "sol": [
        {
         "w": "$(-2, 4) \\to (2, 4)$",
         "r": "Change the sign of $x$.",
         "m": "M1"
        },
        {
         "w": "$(2, 4 - 3)$",
         "r": "Subtract $3$ from $y$.",
         "m": "M1"
        },
        {
         "w": "$(2, 1)$",
         "r": "Write the image.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -2 7 | grid | pt -2,4 w R | guide -2,4 2,4 | pt 2,4 e reflected | guide 2,4 2,1 | pt 2,1 e R′ (2, 1)]]",
         "c": ""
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
         "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,2 e (a, b) | pt 3,-2 e (a, −b) | pt -3,-2 w (−a, −b) | guide 3,2 3,-2 | guide 3,-2 -3,-2]]",
         "c": ""
        },
        {
         "w": "First the $x$-axis: only $y$ changes",
         "r": "Compare the signs after the first step.",
         "m": "A1"
        },
        {
         "w": "Then the $y$-axis: only $x$ changes",
         "r": "Compare the signs after the second step.",
         "m": "A1"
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
         "w": "$(x, y) \\to (-x, y) \\to (x, y)$",
         "r": "Apply the rule twice.",
         "m": "M1"
        },
        {
         "w": "Back where it started",
         "r": "Two changes of sign cancel.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "$(-y, x)$",
       "fb": "That is a turn of $90^\\circ$ counterclockwise.",
       "ok": false
      },
      {
       "t": "$(y, -x)$",
       "fb": "That is a turn of $90^\\circ$ clockwise.",
       "ok": false
      },
      {
       "t": "$(-x, -y)$",
       "fb": "Both coordinates change sign.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,2 e (x, y) | pt -3,-2 w (−x, −y) | seg 3,2 -3,-2]]",
       "c": "A half turn takes the point to the other side of the origin, the same distance away."
      },
      {
       "w": "$(x, y) \\to (-x, -y)$",
       "r": "Recall the half-turn rule."
      }
     ],
     "marks": 1
    },
    {
     "id": "e2-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Rotate $(4, 1)$ by $90^\\circ$ counterclockwise about the origin.",
     "opts": [
      {
       "t": "$(-1, 4)$",
       "fb": "Use $(x, y) \\to (-y, x)$.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "That is a reflection in the $y$-axis.",
       "ok": false
      },
      {
       "t": "$(1, -4)$",
       "fb": "That is a clockwise turn.",
       "ok": false
      },
      {
       "t": "$(-4, -1)$",
       "fb": "That is a half turn.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt 4,1 e (4, 1) | pt -1,4 w (−1, 4) | guide 0,0 4,1 | guide 0,0 -1,4]]",
       "c": "The two dashed lines are equal in length and make a right angle."
      },
      {
       "w": "$(-y, x) = (-1, 4)$",
       "r": "Apply the counterclockwise rule."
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
       "ok": false
      },
      {
       "t": "$90^\\circ$ clockwise matches $270^\\circ$ counterclockwise",
       "fb": "The two add to a full turn of $360^\\circ$.",
       "ok": true
      },
      {
       "t": "Only half turns have a direction",
       "fb": "A half turn is the one case where direction does not matter.",
       "ok": false
      },
      {
       "t": "Clockwise turns make the figure smaller",
       "fb": "Rotations keep the size.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$360 - 90 = 270$",
       "r": "Compare with a full turn."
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
         "w": "$(x, y) \\to (-x, -y)$",
         "r": "Use the half-turn rule.",
         "m": "M1"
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
         "w": "$(x, y) \\to (y, -x)$",
         "r": "Use the clockwise rule.",
         "m": "M1"
        },
        {
         "w": "$(-2, -3)$",
         "r": "Put $x = 3$ and $y = -2$ into the rule.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,-2 e P | guide 0,0 3,-2 | pt -2,-3 w P′(−2, −3) | guide 0,0 -2,-3]]",
         "c": ""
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
         "w": "$(x, y) \\to (-y, x)$",
         "r": "Use the counterclockwise rule.",
         "m": "M1"
        },
        {
         "w": "$(2, 3)$",
         "r": "Put the coordinates into the rule.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | pt 3,-2 e P | guide 0,0 3,-2 | pt 2,3 e P′(2, 3) | guide 0,0 2,3]]",
         "c": ""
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that rotating $(2, 5)$ by $180^\\circ$ gives the same point as reflecting it in the $x$-axis and then in the $y$-axis.",
       "sol": [
        {
         "w": "Half turn: $(-2, -5)$",
         "r": "Change both signs.",
         "m": "M1"
        },
        {
         "w": "Two reflections: $(2, -5)$, then $(-2, -5)$",
         "r": "Apply one reflection at a time.",
         "m": "M1"
        },
        {
         "w": "Both give $(-2, -5)$",
         "r": "Compare the results.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | pt 2,5 e (2, 5) | pt 2,-5 e (2, −5) | pt -2,-5 w (−2, −5) | guide 2,5 2,-5 | guide 2,-5 -2,-5 | seg 2,5 -2,-5]]",
         "c": "The half turn (solid) and the two reflections (dashed) end at the same point."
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
         "w": "$(x, y) \\to (-y, x)$: counterclockwise",
         "r": "Match the rule with the image.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$(kx, ky)$",
       "fb": "Both coordinates are multiplied by $k$.",
       "ok": true
      },
      {
       "t": "$(x + k, y + k)$",
       "fb": "Adding slides the figure.",
       "ok": false
      },
      {
       "t": "$(kx, y)$",
       "fb": "Both coordinates must change.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x, y) \\to (kx, ky)$",
       "r": "Recall the rule."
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
       "ok": false
      },
      {
       "t": "an enlargement",
       "fb": "That needs a factor greater than $1$.",
       "ok": false
      },
      {
       "t": "a reduction",
       "fb": "A factor between $0$ and $1$ makes the figure smaller.",
       "ok": true
      },
      {
       "t": "a translation",
       "fb": "A dilation changes size.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -1 5.25 | grid | poly 3,3 6,3 3,4.5 | image 1,1 2,1 1,1.5 | guide 0,0 6,3]]",
       "c": "With scale factor ⅓, every length is one third as long."
      },
      {
       "w": "$0 < \\dfrac13 < 1$",
       "r": "Compare the factor with $1$."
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
       "ok": false
      },
      {
       "t": "They added $3$ instead of multiplying",
       "fb": "The image is $(6, 18)$.",
       "ok": true
      },
      {
       "t": "They divided by $3$",
       "fb": "Dividing gives smaller numbers.",
       "ok": false
      },
      {
       "t": "Nothing went wrong",
       "fb": "A dilation multiplies.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 8 0 20 | guide 0,0 6,18 | pt 2,6 e (2, 6) | pt 6,18 w (6, 18) | pt 5,9 e (5, 9)]]",
       "c": "The image (6, 18) is on the same line from the origin, 3 times as far. The point (5, 9) is not."
      },
      {
       "w": "$(3 \\times 2, 3 \\times 6) = (6, 18)$",
       "r": "Multiply both coordinates."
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
         "w": "$(x, y) \\to (3x, 3y)$",
         "r": "Multiply both coordinates by $3$.",
         "m": "M1"
        },
        {
         "w": "$A'(3, 3)$, $B'(9, 3)$, $C'(3, 6)$",
         "r": "Work out each image.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 11 -1 8 | grid | poly 1,1 3,1 1,2 | image 3,3 9,3 3,6 | guide 0,0 9,3 | guide 0,0 3,6 | tag 3,3 se A′ | tag 9,3 e B′ | tag 3,6 n C′]]",
         "c": ""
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
         "w": "$3 > 1$, so an enlargement",
         "r": "Compare the factor with $1$.",
         "m": "A1"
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
         "w": "Dilate: $(-4, -3)$, $(-2, -3)$, $(-2, -1)$",
         "r": "Multiply both coordinates by $\\tfrac12$.",
         "m": "M1"
        },
        {
         "w": "Reflect: $(x, y) \\to (x, -y)$",
         "r": "Use the rule for the $x$-axis.",
         "m": "M1"
        },
        {
         "w": "$(-4, 3)$, $(-2, 3)$, $(-2, 1)$",
         "r": "Change the sign of each $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -10 6 -7 5 | grid | poly -8,-6 -4,-6 -4,-2 | image -4,-3 -2,-3 -2,-1 | image -4,3 -2,3 -2,1 | tag -4,3 w X′ | tag -2,3 e Y′ | tag -2,1 e Z′]]",
         "c": "First the reduction, then its reflection in the x-axis."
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
         "w": "$k = \\dfrac{6}{4} = \\dfrac32$",
         "r": "Divide the image by the original.",
         "m": "M1"
        },
        {
         "w": "Check: $\\dfrac{-15}{-10} = \\dfrac32$",
         "r": "Confirm with the other coordinate.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 12 -16 4 | guide 0,0 6,-15 | pt 4,-10 w (4, −10) | pt 6,-15 e (6, −15)]]",
         "c": ""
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
         "w": "$\\dfrac32 x = 12$ and $\\dfrac32 y = 3$",
         "r": "Set the rule equal to the image.",
         "m": "M1"
        },
        {
         "w": "$(8, 2)$",
         "r": "Divide by $\\tfrac32$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "matching angles are equal and matching sides are proportional",
       "fb": "Both conditions are needed.",
       "ok": true
      },
      {
       "t": "matching sides are equal",
       "fb": "That gives congruent figures.",
       "ok": false
      },
      {
       "t": "only matching angles are equal",
       "fb": "For polygons the sides must be proportional too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Equal angles and proportional sides",
       "r": "Recall the conditions for similarity."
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
       "ok": false
      },
      {
       "t": "Yes, all rectangles are similar",
       "fb": "Only the angles are equal.",
       "ok": false
      },
      {
       "t": "Yes, both sides grew by about the same amount",
       "fb": "Similarity uses ratios, not differences.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$1.25 \\ne 1.\\overline{3}$",
       "r": "Compare the two ratios."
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
       "ok": false
      },
      {
       "t": "The long side is multiplied, not added to: it is $15$",
       "fb": "The factor is $\\tfrac{10}{6} = \\tfrac53$.",
       "ok": true
      },
      {
       "t": "The long side is $12$",
       "fb": "$9 \\times \\tfrac53 = 15$.",
       "ok": false
      },
      {
       "t": "The long side stays $9$",
       "fb": "Both sides change.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$9 \\times \\dfrac{10}{6} = 15$",
       "r": "Multiply by the scale factor."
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
         "w": "$\\dfrac{x}{8} = \\dfrac{18}{12}$",
         "r": "Set up a proportion with matching sides.",
         "m": "M1"
        },
        {
         "w": "$x = 12$",
         "r": "Multiply both sides by $8$.",
         "m": "A1"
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
         "m": "A1"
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
         "w": "$\\dfrac{d}{9} = \\dfrac{75}{2}$",
         "r": "Set up a proportion.",
         "m": "M1"
        },
        {
         "w": "$d = 337.5$ km",
         "r": "Multiply by $9$.",
         "m": "A1"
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
         "w": "$\\dfrac{450}{75} \\times 2$",
         "r": "Divide by $75$, then multiply by $2$.",
         "m": "M1"
        },
        {
         "w": "$12$ cm",
         "r": "Work out the value.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$8 : 125$",
       "fb": "That is for volumes.",
       "ok": false
      },
      {
       "t": "$4 : 25$",
       "fb": "Square the ratio of the sides.",
       "ok": true
      },
      {
       "t": "$4 : 10$",
       "fb": "Square each number, do not double it.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 280 160 | poly 0,0 2,0 2,2 0,2 | side 2,0 0,0 2 | poly 6,0 11,0 11,5 6,5 | side 11,0 6,0 5 | name 1,1 4 | name 8.5,2.5 25]]",
       "c": "An example with squares. The sides are in the ratio 2 : 5 and the areas are in the ratio 4 : 25."
      },
      {
       "w": "$2^2 : 5^2 = 4 : 25$",
       "r": "Square the side ratio."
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
       "ok": false
      },
      {
       "t": "Perimeter $\\times 12$, area $\\times 9$",
       "fb": "Perimeter scales with the side.",
       "ok": false
      },
      {
       "t": "Both $\\times 3$",
       "fb": "Area grows in two directions.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[geo auto 260 150 | poly 0,0 2,0 2,2 0,2 | poly 5,0 11,0 11,6 5,6 | dash 7,0 7,6 | dash 9,0 9,6 | dash 5,2 11,2 | dash 5,4 11,4 | side 2,0 0,0 s | side 11,0 5,0 3s]]",
       "c": "The large square holds 9 of the small squares."
      },
      {
       "w": "$k = 3$: perimeter $\\times k$, area $\\times k^2$",
       "r": "Compare a length with an area."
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
       "ok": false
      },
      {
       "t": "$9 : 25$",
       "fb": "That is the area ratio.",
       "ok": false
      },
      {
       "t": "$81 : 625$",
       "fb": "That squares the ratio again.",
       "ok": false
      },
      {
       "t": "$3 : 5$",
       "fb": "Take the square root of the area ratio.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt9 : \\sqrt{25} = 3 : 5$",
       "r": "Take square roots."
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
         "w": "$14 \\times 4$",
         "r": "Perimeter scales like a length.",
         "m": "M1"
        },
        {
         "w": "$56$ cm",
         "r": "Work out the product.",
         "m": "A1"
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
         "w": "$12 \\times 4^2$",
         "r": "Area scales by the square.",
         "m": "M1"
        },
        {
         "w": "$192$ cm²",
         "r": "Work out the product.",
         "m": "A1"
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
         "w": "$\\dfrac{\\text{Area } A}{80} = \\left(\\dfrac34\\right)^2$",
         "r": "Square the side ratio.",
         "m": "M1"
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
         "w": "Area ratio $\\dfrac{50}{200} = \\dfrac14$",
         "r": "Simplify the ratio of areas.",
         "m": "M1"
        },
        {
         "w": "Side ratio $1 : 2$",
         "r": "Take the square root.",
         "m": "A1"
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
         "w": "$30 \\times 2$",
         "r": "Perimeter scales like the sides.",
         "m": "M1"
        },
        {
         "w": "$60$ m",
         "r": "Work out the product.",
         "m": "A1"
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
   "id": "e2-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Two figures are congruent when",
   "opts": [
    {
     "t": "they have the same angles only",
     "fb": "The sides may differ in length.",
     "ok": false
    },
    {
     "t": "one is a dilation of the other",
     "fb": "A dilation can change the size.",
     "ok": false
    },
    {
     "t": "they have the same perimeter",
     "fb": "Different shapes can share a perimeter.",
     "ok": false
    },
    {
     "t": "a rigid motion maps one onto the other",
     "fb": "Slides, flips and turns keep size and shape.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "Same size and same shape",
     "r": "Recall the meaning of congruent."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "e2-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The point $(3, -5)$ is rotated $180^\\circ$ about the origin. Its image is",
   "opts": [
    {
     "t": "$(3, 5)$",
     "fb": "That is a reflection in the $x$-axis.",
     "ok": false
    },
    {
     "t": "$(-3, 5)$",
     "fb": "Both signs change.",
     "ok": true
    },
    {
     "t": "$(-5, 3)$",
     "fb": "A half turn does not swap the coordinates.",
     "ok": false
    },
    {
     "t": "$(-3, -5)$",
     "fb": "That is a reflection in the $y$-axis.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -8 8 -6 6 | grid | pt 3,-5 e (3, −5) | pt -3,5 w (−3, 5) | seg 3,-5 -3,5]]",
     "c": "A half turn about the origin."
    },
    {
     "w": "$(x, y) \\to (-x, -y)$",
     "r": "Use the half-turn rule."
    }
   ],
   "marks": 1,
   "pages": [
    2,
    4
   ],
   "calc": false
  },
  {
   "id": "e2-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Two similar rectangles have side lengths in the ratio $2 : 5$. Their areas are in the ratio",
   "opts": [
    {
     "t": "$4 : 10$",
     "fb": "Square each number.",
     "ok": false
    },
    {
     "t": "$4 : 25$",
     "fb": "Square the side ratio.",
     "ok": true
    },
    {
     "t": "$2 : 5$",
     "fb": "That is the ratio of the perimeters.",
     "ok": false
    },
    {
     "t": "$8 : 125$",
     "fb": "That is for volumes.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[geo auto 280 160 | poly 0,0 2,0 2,2 0,2 | side 2,0 0,0 2 | poly 6,0 11,0 11,5 6,5 | side 11,0 6,0 5 | name 1,1 4 | name 8.5,2.5 25]]",
     "c": "An example with squares."
    },
    {
     "w": "$2^2 : 5^2$",
     "r": "Areas use the square of the ratio."
    }
   ],
   "marks": 1,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "e2-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two moves",
   "stem": "The point $A(-5, 2)$ is reflected in the $y$-axis and then translated $3$ units down.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the final image.",
     "sol": [
      {
       "w": "$(5, 2)$",
       "r": "Change the sign of $x$.",
       "m": "M1"
      },
      {
       "w": "$(5, 2 - 3)$",
       "r": "Subtract $3$ from $y$.",
       "m": "M1"
      },
      {
       "w": "$(5, -1)$",
       "r": "Write the final point.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | pt -5,2 n A | guide -5,2 5,2 | guide 5,2 5,-1 | pt 5,-1 s A′]]",
       "c": ""
      }
     ],
     "ans": "$(5, -1)$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Would the order of the two moves change the answer here?",
     "sol": [
      {
       "w": "No, since one changes only $x$ and the other only $y$",
       "r": "Compare what each move changes.",
       "m": "R1"
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "e2-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Enlarge",
   "stem": "A triangle has vertices $(1, 1)$, $(4, 1)$ and $(1, 3)$. It is dilated by scale factor $3$ about the origin.\n\n[[plot -1 13 -1 9.5 | grid | poly 1,1 4,1 1,3]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the image of each vertex.",
     "sol": [
      {
       "w": "$(3, 3)$ and $(12, 3)$",
       "r": "Multiply both coordinates by $3$.",
       "m": "M1"
      },
      {
       "w": "$(3, 3), (12, 3), (3, 9)$",
       "r": "Do the same for the third.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 13 -1 9.5 | grid | poly 1,1 4,1 1,3 | image 3,3 12,3 3,9 | guide 0,0 12,3 | guide 0,0 3,9]]",
       "c": ""
      }
     ],
     "ans": "$(3, 3), (12, 3), (3, 9)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the image similar to the original, congruent to it, or both?",
     "sol": [
      {
       "w": "The sides are $3$ times as long and the angles are equal",
       "r": "Compare sides and angles.",
       "m": "M1"
      },
      {
       "w": "Similar, not congruent",
       "r": "The size has changed.",
       "m": "A1"
      }
     ],
     "ans": "Similar only"
    }
   ],
   "marks": 4,
   "pages": [
    5,
    6
   ],
   "calc": false
  },
  {
   "id": "e2-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "Similar gardens",
   "stem": "Two gardens are similar rectangles. The small one is $6$ m by $8$ m. The large one has perimeter $70$ m.\n\n[[geo auto 320 180 | poly 0,0 8,0 8,6 0,6 | side 8,0 0,0 8 m | side 8,6 8,0 6 m | poly 13,0 33,0 33,15 13,15]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the dimensions of the large garden.",
     "sol": [
      {
       "w": "Small perimeter $28$ m",
       "r": "Add all four sides.",
       "m": "M1"
      },
      {
       "w": "$k = \\dfrac{70}{28} = 2.5$",
       "r": "Divide the perimeters.",
       "m": "M1"
      },
      {
       "w": "$15$ m by $20$ m",
       "r": "Multiply each side by the factor.",
       "m": "A1"
      }
     ],
     "ans": "$15$ m by $20$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the large garden.",
     "sol": [
      {
       "w": "$15 \\cdot 20$",
       "r": "Multiply the two sides.",
       "m": "M1"
      },
      {
       "w": "$300$ m²",
       "r": "Work out the product.",
       "m": "A1"
      }
     ],
     "ans": "$300$ m²"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    4,
    7
   ],
   "calc": false
  }
 ]
};
