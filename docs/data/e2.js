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
     "ok": false
    },
    {
     "t": "$\\dfrac73$",
     "fb": "Add $1$ to both sides before you divide.",
     "ok": false
    },
    {
     "t": "$8$",
     "fb": "That is the length of $DE$, not the value of $x$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$3x - 1 = 8$",
     "r": "Matching sides of congruent figures are equal."
    },
    {
     "w": "$3x = 9$, so $x = 3$",
     "r": "Add $1$ to both sides, then divide by $3$."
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
     "ok": false
    },
    {
     "t": "$(-9, 9)$",
     "fb": "The $5$ changes $x$ and the $-6$ changes $y$.",
     "ok": false
    },
    {
     "t": "$(2, -2)$",
     "fb": "$-3 + 5 = 2$ and $4 - 6 = -2$.",
     "ok": true
    },
    {
     "t": "$(2, 10)$",
     "fb": "The rule subtracts $6$ from $y$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -6 6 -4.5 4.5 | grid | pt -3,4 w A(−3, 4) | guide -3,4 2,4 | guide 2,4 2,-2 | pt 2,-2 e A′]]",
     "c": "5 units right, then 6 units down."
    },
    {
     "w": "$(-3 + 5, 4 - 6) = (2, -2)$",
     "r": "Put the coordinates of $A$ into the rule."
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
     "ok": false
    },
    {
     "t": "$(4, 7)$",
     "fb": "Only the sign of $y$ changes.",
     "ok": true
    },
    {
     "t": "$(-4, 7)$",
     "fb": "That is a turn of $180^\\circ$.",
     "ok": false
    },
    {
     "t": "$(-7, 4)$",
     "fb": "The coordinates do not swap.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(x, y) \\to (x, -y)$",
     "r": "Keep $x$ and change the sign of $y$."
    },
    {
     "w": "$(4, -7) \\to (4, 7)$",
     "r": "Apply the rule."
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
   "opts": [
    {
     "t": "$(-5, 2)$",
     "fb": "A quarter turn counterclockwise gives $(x, y) \\to (-y, x)$.",
     "ok": true
    },
    {
     "t": "$(-2, 5)$",
     "fb": "That is the reflection in the $y$-axis.",
     "ok": false
    },
    {
     "t": "$(5, -2)$",
     "fb": "That is the turn clockwise.",
     "ok": false
    },
    {
     "t": "$(-2, -5)$",
     "fb": "That is a turn of $180^\\circ$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(x, y) \\to (-y, x)$",
     "r": "Use the rule for $90^\\circ$ counterclockwise."
    },
    {
     "f": "[[plot -8 8 -6 6 | grid | pt 2,5 e (2, 5) | pt -5,2 w (−5, 2) | seg 0,0 2,5 | seg 0,0 -5,2]]",
     "c": "The segment to the point turns through a right angle."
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
     "ok": false
    },
    {
     "t": "$(3, -2)$",
     "fb": "Multiply both coordinates by $\\dfrac12$.",
     "ok": true
    },
    {
     "t": "$(3, -4)$",
     "fb": "Both coordinates are multiplied.",
     "ok": false
    },
    {
     "t": "$(12, -8)$",
     "fb": "That is a scale factor of $2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\left(\\dfrac12 \\cdot 6, \\dfrac12 \\cdot (-4)\\right) = (3, -2)$",
     "r": "Multiply each coordinate by the scale factor."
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
     "ok": false
    },
    {
     "t": "$9$",
     "fb": "Similar figures are scaled by a factor, not by adding $6$.",
     "ok": false
    },
    {
     "t": "$13\\dfrac13$",
     "fb": "The side $x$ matches the side of length $3$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{x}{3} = \\dfrac{10}{4}$",
     "r": "Matching sides of similar figures are in proportion."
    },
    {
     "w": "$x = 3 \\times 2.5 = 7.5$",
     "r": "Multiply both sides by $3$."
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
     "ok": false
    },
    {
     "t": "$15.1875$ cm²",
     "fb": "The larger area must be greater than $27$ cm².",
     "ok": false
    },
    {
     "t": "$48$ cm²",
     "fb": "Areas are in the ratio $9 : 16$.",
     "ok": true
    },
    {
     "t": "$36$ cm²",
     "fb": "That multiplies by the ratio of the sides, not its square.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{27}{A} = \\left(\\dfrac34\\right)^2 = \\dfrac{9}{16}$",
     "r": "The ratio of the areas is the square of the ratio of the sides."
    },
    {
     "w": "$A = 27 \\times \\dfrac{16}{9} = 48$ cm²",
     "r": "Solve the proportion for $A$."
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
       "w": "$PQ = AB = 5$ cm",
       "r": "$PQ$ matches $AB$.",
       "m": "A1"
      },
      {
       "w": "$QR = BC = 8$ cm",
       "r": "$QR$ matches $BC$.",
       "m": "A1"
      },
      {
       "w": "$\\angle Q = \\angle B = 70^\\circ$",
       "r": "$Q$ matches $B$.",
       "m": "A1"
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
       "w": "$AC = PR = 9$ cm",
       "r": "$AC$ matches $PR$.",
       "m": "M1"
      },
      {
       "w": "$5 + 8 + 9 = 22$ cm",
       "r": "Add the three sides.",
       "m": "A1"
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
       "w": "$A(1, -3) \\to A'(-4, -1)$",
       "r": "Subtract $5$ from $x$ and add $2$ to $y$.",
       "m": "M1"
      },
      {
       "w": "$B(4, -3) \\to B'(-1, -1)$",
       "r": "Apply the same rule.",
       "m": "A1"
      },
      {
       "w": "$C(4, -1) \\to C'(-1, 1)$",
       "r": "Apply the same rule.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,-3 4,-3 4,-1 | image -4,-1 -1,-1 -1,1 | tag -4,-1 sw A′ | tag -1,-1 se B′ | tag -1,1 ne C′]]",
       "c": ""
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
       "w": "Yes, a translation does not change lengths or angles",
       "r": "State what a translation keeps.",
       "m": "R1"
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
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of each $x$-coordinate.",
       "m": "M1"
      },
      {
       "w": "$P'(5, 1)$ and $Q'(1, 1)$",
       "r": "Apply the rule to $P$ and $Q$.",
       "m": "A1"
      },
      {
       "w": "$R'(2, 4)$",
       "r": "Apply the rule to $R$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly -5,1 -1,1 -2,4 | image 5,1 1,1 2,4 | tag 5,1 se P′ | tag 1,1 sw Q′ | tag 2,4 n R′]]",
       "c": ""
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
       "w": "$2 - (-2) = 4$ units",
       "r": "Both points have $y = 4$, so subtract the $x$-coordinates.",
       "m": "A1"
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
       "w": "$(x, y) \\to (y, -x)$",
       "r": "Use the rule for $90^\\circ$ clockwise.",
       "m": "M1"
      },
      {
       "w": "$A'(1, -1)$ and $B'(1, -4)$",
       "r": "Apply the rule to $A$ and $B$.",
       "m": "A1"
      },
      {
       "w": "$C'(3, -4)$",
       "r": "Apply the rule to $C$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | image 1,-1 1,-4 3,-4 | tag 1,-1 w A′ | tag 1,-4 sw B′ | tag 3,-4 se C′]]",
       "c": ""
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
       "w": "$90^\\circ$ counterclockwise about the origin",
       "r": "Turn the same amount the opposite way.",
       "m": "A1"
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
       "w": "$(x, y) \\to (1.5x, 1.5y)$",
       "r": "Multiply each coordinate by $1.5$.",
       "m": "M1"
      },
      {
       "w": "$A'(3, 3)$ and $B'(9, 3)$",
       "r": "Apply the rule to $A$ and $B$.",
       "m": "A1"
      },
      {
       "w": "$C'(3, 6)$",
       "r": "Apply the rule to $C$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 11 -1 8 | grid | poly 2,2 6,2 2,4 | image 3,3 9,3 3,6 | guide 0,0 9,3 | guide 0,0 3,6]]",
       "c": ""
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
       "w": "Enlargement, because the scale factor is greater than $1$",
       "r": "Compare the scale factor with $1$.",
       "m": "R1"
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
       "w": "$\\dfrac{6}{10} = \\dfrac35$ and $\\dfrac{9}{15} = \\dfrac35$",
       "r": "Compare the ratios of the matching sides.",
       "m": "M1"
      },
      {
       "w": "Yes, the ratios are equal and all angles are $90^\\circ$",
       "r": "State the conclusion.",
       "m": "R1"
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
       "w": "$\\dfrac{y}{9} = \\dfrac{14}{6}$",
       "r": "Set up a proportion with matching sides.",
       "m": "M1"
      },
      {
       "w": "$y = 21$ cm",
       "r": "Multiply both sides by $9$.",
       "m": "A1"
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
       "w": "$k = \\dfrac{15}{5} = 3$",
       "r": "Divide the matching sides to get the scale factor.",
       "m": "M1"
      },
      {
       "w": "$22 \\times 3 = 66$ cm",
       "r": "Perimeter is multiplied by the scale factor.",
       "m": "A1"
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
       "w": "$35 \\times 3^2$",
       "r": "Area is multiplied by the square of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$315$ cm²",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of each $x$-coordinate.",
       "m": "M1"
      },
      {
       "w": "$(-1, 1)$, $(-4, 1)$, $(-4, 3)$",
       "r": "Apply the rule to the three vertices.",
       "m": "A1"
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
       "w": "$(x, y) \\to (x, y - 4)$",
       "r": "Subtract $4$ from each $y$-coordinate.",
       "m": "M1"
      },
      {
       "w": "$(-1, -3)$, $(-4, -3)$, $(-4, -1)$",
       "r": "Apply the rule to the reflected vertices.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,1 4,1 4,3 | image -1,-3 -4,-3 -4,-1]]",
       "c": ""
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
       "w": "A reflection and a translation keep all lengths and angles",
       "r": "Say what each move keeps.",
       "m": "M1"
      },
      {
       "w": "Yes, they are congruent",
       "r": "A sequence of rigid motions gives a congruent figure.",
       "m": "R1"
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
       "w": "$(x, y) \\to (3x, 3y)$",
       "r": "Multiply each coordinate by $3$.",
       "m": "M1"
      },
      {
       "w": "$(3, 3)$, $(9, 3)$, $(9, 6)$, $(3, 6)$",
       "r": "Apply the rule to the four vertices.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 11 -1 8 | grid | poly 1,1 3,1 3,2 1,2 | image 3,3 9,3 9,6 3,6 | guide 0,0 9,6]]",
       "c": ""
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
       "w": "$2(2 + 1) = 6$ units",
       "r": "The first rectangle is $2$ by $1$.",
       "m": "A1"
      },
      {
       "w": "$2(6 + 3) = 18$ units",
       "r": "The image is $6$ by $3$.",
       "m": "A1"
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
       "m": "R1"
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
     "ok": false
    },
    {
     "t": "$25$",
     "fb": "The angles are equal. They do not add up to $180^\\circ$.",
     "ok": false
    },
    {
     "t": "$100$",
     "fb": "That is the size of $\\angle G$, not the value of $x$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2x + 30 = 100$",
     "r": "Matching angles of congruent figures are equal."
    },
    {
     "w": "$2x = 70$, so $x = 35$",
     "r": "Subtract $30$, then divide by $2$."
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
     "ok": false
    },
    {
     "t": "$(-3, -1)$",
     "fb": "That applies the rule again instead of undoing it.",
     "ok": false
    },
    {
     "t": "$(5, -1)$",
     "fb": "The $y$-coordinate must go back down by $2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -3 9 -7 2 | grid | pt 1,-3 n image | guide 1,-3 5,-3 | guide 5,-3 5,-5 | pt 5,-5 s start]]",
     "c": "Go back the way the point came."
    },
    {
     "w": "$x - 4 = 1$ and $y + 2 = -3$",
     "r": "Set the rule equal to the image."
    },
    {
     "w": "$x = 5$ and $y = -5$",
     "r": "Add $4$, and subtract $2$."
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
     "ok": false
    },
    {
     "t": "$(6, 0)$",
     "fb": "It moves to $(-6, 0)$.",
     "ok": false
    },
    {
     "t": "$(6, 6)$",
     "fb": "It moves to $(-6, 6)$.",
     "ok": false
    },
    {
     "t": "$(0, 6)$",
     "fb": "It is on the mirror line.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$(x, y) \\to (-x, y)$",
     "r": "A point stays put only when $-x = x$."
    },
    {
     "w": "$x = 0$",
     "r": "So the point is on the $y$-axis."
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
   "opts": [
    {
     "t": "$90^\\circ$ counterclockwise",
     "fb": "That gives $(-4, 3)$.",
     "ok": false
    },
    {
     "t": "$270^\\circ$ clockwise",
     "fb": "That is the same as $90^\\circ$ counterclockwise.",
     "ok": false
    },
    {
     "t": "$90^\\circ$ clockwise",
     "fb": "The rule $(x, y) \\to (y, -x)$ gives $(4, -3)$.",
     "ok": true
    },
    {
     "t": "$180^\\circ$",
     "fb": "That gives $(-3, -4)$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -8 8 -6 6 | grid | pt 3,4 n (3, 4) | pt 4,-3 s (4, −3) | seg 0,0 3,4 | seg 0,0 4,-3]]",
     "c": "The point turns a quarter turn in the direction of the clock hands."
    },
    {
     "w": "$(3, 4) \\to (4, -3)$ matches $(x, y) \\to (y, -x)$",
     "r": "Compare with the rotation rules."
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
     "ok": false
    },
    {
     "t": "$\\dfrac14$",
     "fb": "That takes the image back to the start.",
     "ok": false
    },
    {
     "t": "$6$",
     "fb": "Divide the coordinates. Do not subtract them.",
     "ok": false
    },
    {
     "t": "$4$",
     "fb": "$8 \\div 2 = 4$ and $12 \\div 3 = 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$k = \\dfrac{8}{2} = \\dfrac{12}{3} = 4$",
     "r": "Divide an image coordinate by the matching original coordinate."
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
     "ok": false
    },
    {
     "t": "$10$ cm by $20$ cm",
     "fb": "$\\dfrac{10}{4} = 2.5$ but $\\dfrac{20}{10} = 2$.",
     "ok": false
    },
    {
     "t": "$6$ cm by $15$ cm",
     "fb": "$\\dfrac64 = \\dfrac{15}{10} = 1.5$.",
     "ok": true
    },
    {
     "t": "$6$ cm by $12$ cm",
     "fb": "Adding $2$ to each side changes the shape.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{4}{10} = 0.4$",
     "r": "Find the ratio of short side to long side."
    },
    {
     "w": "$\\dfrac{6}{15} = 0.4$",
     "r": "The similar rectangle has the same ratio."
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
     "ok": false
    },
    {
     "t": "$8 : 40.5$",
     "fb": "Halving the areas does not give the side ratio.",
     "ok": false
    },
    {
     "t": "$4 : 9$",
     "fb": "Take the square root of each area.",
     "ok": true
    },
    {
     "t": "$16 : 81$",
     "fb": "That is the ratio of the areas.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\left(\\dfrac{a}{b}\\right)^2 = \\dfrac{16}{81}$",
     "r": "The ratio of the areas is the square of the ratio of the sides."
    },
    {
     "w": "$\\dfrac{a}{b} = \\dfrac49$",
     "r": "Take the square root. Perimeters have the same ratio as sides."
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
       "w": "$20 + 20 + 35 + x = 110$",
       "r": "Congruent figures have equal perimeters.",
       "m": "M1"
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
       "w": "No, its angles can be different",
       "r": "Four sides can be joined at different angles.",
       "m": "M1"
      },
      {
       "w": "Congruent figures need equal sides and equal angles",
       "r": "Matching sides alone do not fix a quadrilateral.",
       "m": "R1"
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
       "w": "$1 - (-5) = 6$ and $-1 - 2 = -3$",
       "r": "Subtract the coordinates of $A$ from those of $A'$.",
       "m": "M1"
      },
      {
       "w": "$(x, y) \\to (x + 6, y - 3)$",
       "r": "Write the changes in $x$ and $y$.",
       "m": "A1"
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
       "w": "$x + 6 = 4$ and $y - 3 = -4$",
       "r": "Set the rule equal to the image.",
       "m": "M1"
      },
      {
       "w": "$D(-2, -1)$",
       "r": "Undo each change.",
       "m": "A1"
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
       "w": "$(x, y) \\to (-x, y)$",
       "r": "Change the sign of $x$ for a reflection in the $y$-axis.",
       "m": "M1"
      },
      {
       "w": "$(-3, 1)$",
       "r": "Apply the rule to $(3, 1)$.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | poly 0,4 3,1 0,-5 | image 0,4 -3,1 0,-5 | tag -3,1 w (−3, 1)]]",
       "c": ""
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
       "w": "$2 \\times \\left(\\dfrac12 \\times 9 \\times 3\\right)$",
       "r": "Each half is a triangle with base $9$ along the $y$-axis and height $3$.",
       "m": "M1"
      },
      {
       "w": "$27$ square units",
       "r": "Work out the value.",
       "m": "A1"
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
       "w": "$(x, y) \\to (-x, -y)$",
       "r": "A second half turn brings each point back.",
       "m": "M1"
      },
      {
       "w": "$P(1, 2)$ and $Q(4, 2)$",
       "r": "Apply the rule to $P'$ and $Q'$.",
       "m": "A1"
      },
      {
       "w": "$R(1, 4)$",
       "r": "Apply the rule to $R'$.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | poly 1,2 4,2 1,4 | image -1,-2 -4,-2 -1,-4 | tag 1,2 sw P | tag 4,2 se Q | tag 1,4 n R]]",
       "c": ""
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
       "w": "Reflect in the $x$-axis, then in the $y$-axis",
       "r": "Each reflection changes one sign.",
       "m": "A1"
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
       "w": "$k = \\dfrac{6}{8}$",
       "r": "Divide the image coordinate by the original coordinate.",
       "m": "M1"
      },
      {
       "w": "$k = \\dfrac34$",
       "r": "Simplify the fraction.",
       "m": "A1"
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
       "w": "$20 \\times \\dfrac34 = 15$ cm",
       "r": "Multiply the width by the scale factor.",
       "m": "A1"
      },
      {
       "w": "Reduction, because $\\dfrac34 < 1$",
       "r": "Compare the scale factor with $1$.",
       "m": "R1"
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
       "w": "$\\dfrac{h}{15} = \\dfrac{40}{10}$",
       "r": "Set up a proportion with matching sides.",
       "m": "M1"
      },
      {
       "w": "$h = 60$ cm",
       "r": "Multiply both sides by $15$.",
       "m": "A1"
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
       "w": "$\\dfrac{10}{15} = \\dfrac23$ and $\\dfrac{8}{10} = \\dfrac45$",
       "r": "Compare the ratios of width to height.",
       "m": "M1"
      },
      {
       "w": "No, the two rectangles are not similar",
       "r": "The ratios are different.",
       "m": "R1"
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
       "w": "$k^2 = \\dfrac{13.5}{6} = \\dfrac94$",
       "r": "Divide the areas to get the square of the scale factor.",
       "m": "M1"
      },
      {
       "w": "$k = \\dfrac32$",
       "r": "Take the square root.",
       "m": "A1"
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
       "w": "$10 \\times \\dfrac32$",
       "r": "Perimeter is multiplied by the scale factor.",
       "m": "M1"
      },
      {
       "w": "$15$ m",
       "r": "Work out the product.",
       "m": "A1"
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
       "w": "Rotate $180^\\circ$ about the origin",
       "r": "The triangle is turned upside down.",
       "m": "M1"
      },
      {
       "w": "This gives $(-1, -1)$, $(-4, -1)$, $(-4, -3)$",
       "r": "Use $(x, y) \\to (-x, -y)$.",
       "m": "A1"
      },
      {
       "w": "Then translate $5$ units right",
       "r": "Compare $(-1, -1)$ with $(4, -1)$.",
       "m": "A1"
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
       "w": "Yes, one is the image of the other after rigid motions",
       "r": "Rotations and translations keep size and shape.",
       "m": "R1"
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
       "w": "$(2, 2) \\to (-2, -2)$",
       "r": "Rotate first.",
       "m": "M1"
      },
      {
       "w": "$(3, -2)$",
       "r": "Add $5$ to the $x$-coordinate.",
       "m": "A1"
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
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the lengths of the other two sides of the garden.",
     "sol": [
      {
       "w": "$\\dfrac{12 \\text{ m}}{3 \\text{ cm}} = 4$ m for each cm",
       "r": "Compare the matching shortest sides.",
       "m": "M1"
      },
      {
       "w": "$16$ m and $20$ m",
       "r": "Multiply $4$ and $5$ by $4$.",
       "m": "A1"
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
       "w": "$12 + 16 + 20 = 48$ m",
       "r": "Add the three sides.",
       "m": "M1"
      },
      {
       "w": "$48 \\times 150 = 7200$ baht",
       "r": "Multiply by the cost per meter.",
       "m": "A1"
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
       "w": "$\\dfrac12 \\times 12 \\times 16 = 96$ m²",
       "r": "Use the two sides that meet at the right angle.",
       "m": "M1"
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
