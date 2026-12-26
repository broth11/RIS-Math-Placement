window.UNITS=window.UNITS||{};
window.UNITS.p4={
 "id": "p4",
 "no": 4,
 "title": "More Topics on the Placement Test",
 "pages": [
  {
   "n": 1,
   "title": "Laws of sines and cosines",
   "skills": "P.1",
   "topic": "Triangles without a right angle",
   "uses": [],
   "goal": "Find sides, angles and areas of any triangle, including the case with two possible triangles.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p4-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two sides of a triangle are $5$ and $8$, and the angle between them is $60^\\circ$. What is the third side?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\sqrt{89}$",
       "fb": "The cosine term must be subtracted.",
       "ok": false,
       "y": "Used the right triangle relation."
      },
      {
       "t": "$7$",
       "fb": "$c^2 = 25 + 64 - 40 = 49$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{129}$",
       "fb": "The cosine term is subtracted, not added.",
       "ok": false,
       "y": "Added the cosine term."
      },
      {
       "t": "$3$",
       "fb": "Sides do not subtract like this.",
       "ok": false,
       "y": "Subtracted the two sides."
      }
     ],
     "sol": [
      {
       "p": "Two sides and the angle between them call for the cosine relation."
      },
      {
       "f": "[[geo auto 230 180 | poly 0,0 8,0 2.5,4.33 | side 8,0 0,0 8 | side 0,0 2.5,4.33 5 | side 2.5,4.33 8,0 c | ang 0,0 8,0 2.5,4.33 60°]]",
       "c": "The known angle is between the two known sides, so use the law of cosines."
      },
      {
       "w": "$c^2 = 5^2 + 8^2 - 2(5)(8)\\cos 60^\\circ = 49$, so $c = 7$",
       "r": "Put the three values in.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "The answer lies between $8 - 5$ and $8 + 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In triangle $ABC$, $A = 30^\\circ$, $B = 45^\\circ$ and the side opposite $A$ is $6$. What is the side opposite $B$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$3\\sqrt2$",
       "fb": "The sine of $30^\\circ$ goes underneath.",
       "ok": false,
       "y": "Multiplied by both sines."
      },
      {
       "t": "$\\dfrac{6}{\\sqrt2}$",
       "fb": "The ratio is upside down.",
       "ok": false,
       "y": "Swapped the two sines."
      },
      {
       "t": "$6\\sqrt2$",
       "fb": "$\\dfrac{6\\sin 45^\\circ}{\\sin 30^\\circ}$.",
       "ok": true
      },
      {
       "t": "$9$",
       "fb": "Sides are not proportional to the angles.",
       "ok": false,
       "y": "Scaled by the angle sizes."
      }
     ],
     "sol": [
      {
       "p": "Each side is matched with the angle across from it."
      },
      {
       "f": "[[geo auto 260 170 | poly 0,0 11.59,0 7.35,4.243 | side 0,0 7.35,4.243 b | side 7.35,4.243 11.59,0 6 | ang 0,0 11.59,0 7.35,4.243 30° | ang 11.59,0 7.35,4.243 0,0 45° | tag 0,0 w A | tag 11.59,0 e B | tag 7.35,4.243 n C]]",
       "c": "Match each side with the angle across from it: $6$ with $30^\\circ$ and $b$ with $45^\\circ$."
      },
      {
       "w": "$\\dfrac{b}{\\sin 45^\\circ} = \\dfrac{6}{\\sin 30^\\circ}$, so $b = 6\\sqrt2$, where $b$ is the side opposite $B$",
       "r": "Set up the two ratios.",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         ""
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "k": "The larger angle faces the longer side."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The three sides of a triangle are $7$, $8$ and $9$. What should you do first to find the largest angle?",
     "hint": "sketch",
     "opts": [
      {
       "t": "Divide $180^\\circ$ by three",
       "fb": "The sides differ.",
       "ok": false,
       "y": "Assumed an equilateral triangle."
      },
      {
       "t": "Use the sine relation",
       "fb": "It needs one angle and its opposite side.",
       "ok": false,
       "y": "Had no angle to start from."
      },
      {
       "t": "Use the cosine relation with $9$ opposite the angle",
       "fb": "No angle is known yet.",
       "ok": true
      },
      {
       "t": "Assume the angle is $90^\\circ$",
       "fb": "$7^2 + 8^2 \\ne 9^2$.",
       "ok": false,
       "y": "Treated it as a right triangle."
      }
     ],
     "sol": [
      {
       "p": "With three sides, only the cosine relation has one unknown."
      },
      {
       "f": "[[geo auto 230 180 | poly 0,0 8,0 2,6.708 | side 8,0 0,0 8 | side 0,0 2,6.708 7 | side 2,6.708 8,0 9 | ang 0,0 8,0 2,6.708 C]]",
       "c": "The largest angle is across from the longest side."
      },
      {
       "w": "$\\cos C = \\dfrac{7^2 + 8^2 - 9^2}{2(7)(8)} = \\dfrac27$, where $C$ is the angle that faces the side $9$",
       "r": "Solve for the angle.",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "k": "A positive cosine means the largest angle is acute."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In triangle $ABC$, $A = 30^\\circ$, $a = 5$ and $b = 8$. How many triangles fit?",
     "opts": [
      {
       "t": "$3$",
       "fb": "A sine has at most two angles in a triangle.",
       "ok": false,
       "y": "Counted an extra angle."
      },
      {
       "t": "$0$",
       "fb": "A sine of $0.8$ is possible.",
       "ok": false,
       "y": "Thought no angle exists."
      },
      {
       "t": "$1$",
       "fb": "The obtuse angle also fits.",
       "ok": false,
       "y": "Took only the calculator angle."
      },
      {
       "t": "$2$",
       "fb": "$\\sin B = 0.8$ gives two angles that work.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find $\\sin B$ and test both angles with that sine."
      },
      {
       "f": "[[geo auto 300 150 | poly 0,0 9.93,0 6.93,4 | seg 6.93,4 3.93,0 | ang 0,0 9.93,0 6.93,4 30° | side 0,0 6.93,4 8 | side 6.93,4 9.93,0 5 | tag 5.5,2 e 5 | tag 0,0 sw A | tag 3.93,0 s B | tag 9.93,0 se B | tag 6.93,4 n C]]",
       "c": "The side of $5$ can swing to two places on the base."
      },
      {
       "w": "$\\sin B = \\dfrac{8\\sin 30^\\circ}{5} = 0.8$, so $B \\approx 53^\\circ$ or $127^\\circ$",
       "r": "Both leave room for angle $C$.",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         ""
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "Adding $30^\\circ$ to $127^\\circ$ stays under $180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the area of a triangle with sides $10$ and $12$ and an included angle of $150^\\circ$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$-30\\sqrt3$",
       "fb": "Area uses the sine, not the cosine.",
       "ok": false,
       "y": "Used cosine."
      },
      {
       "t": "$120$",
       "fb": "The half and the sine are both missing.",
       "ok": false,
       "y": "Multiplied the sides."
      },
      {
       "t": "$60$",
       "fb": "That forgets the sine.",
       "ok": false,
       "y": "Left out the angle."
      },
      {
       "t": "$30$",
       "fb": "$\\dfrac12(10)(12)\\sin 150^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Area needs two sides and the angle between them."
      },
      {
       "f": "[[geo auto 270 150 | poly 0,0 12,0 -8.66,5 | side 12,0 0,0 12 | side 0,0 -8.66,5 10 | arc 0,0 12,0 -8.66,5 | tag 0,0 s 150°]]",
       "c": "The angle is between the two known sides, so no height is needed."
      },
      {
       "w": "$\\dfrac12(10)(12)\\sin 150^\\circ = 30$",
       "r": "Substitute the values.",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         ""
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "k": "The sine of $150^\\circ$ equals the sine of $30^\\circ$, one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Side and area",
     "stem": "A triangle has sides $b = 9$ and $c = 4$ with angle $A = 60^\\circ$ between them.\n\n[[geo auto | poly 0,0 4,0 4.5,7.794 | side 4,0 0,0 c = 4 | side 0,0 4.5,7.794 b = 9 | side 4.5,7.794 4,0 a | ang 0,0 4,0 4.5,7.794 60° | tag 0,0 sw A | tag 4,0 se B | tag 4.5,7.794 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the side $a$ opposite $A$.",
       "sol": [
        {
         "p": "Use the cosine relation with the included angle."
        },
        {
         "w": "$a^2 = 81 + 16 - 2(9)(4)\\cos 60^\\circ = 61$",
         "r": "Put the values in.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           ""
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$a = \\sqrt{61} \\approx 7.81$",
         "r": "Take the positive root.",
         "m": "A1"
        },
        {
         "k": "The side is shorter than $b + c = 13$."
        }
       ],
       "ans": "$\\sqrt{61}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the triangle.",
       "sol": [
        {
         "p": "Two sides and their angle give the area directly."
        },
        {
         "w": "$\\dfrac12(9)(4)\\sin 60^\\circ$",
         "r": "Set up the area.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           ""
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$= 9\\sqrt3 \\approx 15.6$",
         "r": "Evaluate with the exact sine.",
         "m": "A1"
        },
        {
         "k": "Half of nine times four is eighteen, and the sine shrinks it slightly."
        }
       ],
       "ans": "$9\\sqrt3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p4-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two sightings",
     "stem": "Points $A$ and $B$ are $200$ m apart on a straight bank. The angles to a tree $C$ across the river are $52^\\circ$ at $A$ and $68^\\circ$ at $B$.\n\n[[geo auto | poly 0,0 200,0 131.8,168.7 | side 200,0 0,0 200 m | ang 0,0 200,0 131.8,168.7 52° | ang 200,0 131.8,168.7 0,0 68° | tag 0,0 sw A | tag 200,0 se B | tag 131.8,168.7 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance from $A$ to the tree.",
       "sol": [
        {
         "p": "Find the third angle, then use the sine relation."
        },
        {
         "w": "$C = 180^\\circ - 52^\\circ - 68^\\circ = 60^\\circ$",
         "r": "The angles of a triangle add to a straight angle.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{AC}{\\sin 68^\\circ} = \\dfrac{200}{\\sin 60^\\circ}$",
         "r": "Match each side with its opposite angle.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           ""
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AC \\approx 214$ m",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "The largest angle, $68^\\circ$, faces the longest side."
        }
       ],
       "ans": "$214$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the width of the river, the distance from $C$ to the line $AB$.",
       "sol": [
        {
         "p": "Drop a height from the tree to the bank."
        },
        {
         "f": "[[geo auto 230 210 | poly 0,0 200,0 131.8,168.7 | dash 131.8,0 131.8,168.7 | rt 131.8,0 200,0 131.8,168.7 | side 0,0 131.8,168.7 214 m | ang 0,0 200,0 131.8,168.7 52° | tag 131.8,75 e ? | tag 0,0 sw A | tag 200,0 se B | tag 131.8,168.7 n C]]",
         "c": "The width is the side opposite $52^\\circ$ in the left right triangle."
        },
        {
         "w": "Width $= AC\\sin 52^\\circ$",
         "r": "Use the right triangle below $C$.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           ""
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$\\approx 169$ m",
         "r": "Evaluate with the unrounded length.",
         "m": "A1"
        },
        {
         "k": "The width is shorter than the slanted distance."
        }
       ],
       "ans": "$169$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "p4-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Three sides",
     "stem": "A triangle has sides $AC = 11$, $BC = 13$ and $AB = 20$.\n\n[[geo auto | poly 0,0 20,0 8.8,6.6 | side 20,0 0,0 20 | side 0,0 8.8,6.6 11 | side 8.8,6.6 20,0 13 | tag 0,0 sw A | tag 20,0 se B | tag 8.8,6.6 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the largest angle.",
       "sol": [
        {
         "p": "The largest angle faces the longest side, $AB$."
        },
        {
         "w": "$\\cos C = \\dfrac{11^2 + 13^2 - 20^2}{2(11)(13)}$",
         "r": "Solve the cosine relation for the angle.",
         "m": "M1",
         "rules": [
          [
           "Law of cosines",
           "$c^2 = a^2 + b^2 - 2ab\\cos C$",
           ""
          ]
         ],
         "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
        },
        {
         "w": "$\\cos C = -\\dfrac{5}{13}$",
         "r": "Reduce the fraction.",
         "m": "A1"
        },
        {
         "w": "$C \\approx 112.6^\\circ$",
         "r": "Use inverse cosine.",
         "m": "A1"
        },
        {
         "k": "A negative cosine means the angle is obtuse."
        }
       ],
       "ans": "$112.6^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the exact area.",
       "sol": [
        {
         "p": "Get the sine from the cosine, then use two sides."
        },
        {
         "w": "$\\sin C = \\sqrt{1 - \\tfrac{25}{169}} = \\dfrac{12}{13}$",
         "r": "An angle in a triangle has positive sine.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           ""
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\dfrac12(11)(13)\\cdot\\dfrac{12}{13}$",
         "r": "Set up the area.",
         "m": "M1",
         "rules": [
          [
           "Area from two sides and an angle",
           "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
           ""
          ]
         ],
         "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
        },
        {
         "w": "$= 66$",
         "r": "Collect the like terms.",
         "m": "A1"
        },
        {
         "k": "The height from $C$ is $6.6$ and half of $20 \\times 6.6$ is $66$."
        }
       ],
       "ans": "$66$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p4-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two possible triangles",
     "stem": "In triangle $ABC$, $A = 35^\\circ$, $b = AC = 10$ and $a = BC = 7$.\n\n[[geo auto | poly 0,0 12.2,0 8.19,5.74 | seg 8.19,5.74 4.18,0 | ang 0,0 12.2,0 8.19,5.74 35° | side 0,0 8.19,5.74 10 | side 8.19,5.74 12.2,0 7 | tag 0,0 sw A | tag 4.18,0 s B | tag 12.2,0 se B′ | tag 8.19,5.74 n C]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the two possible sizes of angle $B$.",
       "sol": [
        {
         "p": "One side does not fix the angle, so test both sines."
        },
        {
         "w": "$\\sin B = \\dfrac{10\\sin 35^\\circ}{7} \\approx 0.8194$",
         "r": "Use the sine relation.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           ""
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$B \\approx 55.0^\\circ$",
         "r": "The calculator angle.",
         "m": "A1"
        },
        {
         "w": "$B \\approx 125.0^\\circ$",
         "r": "Its supplement also works, since $35 + 125 < 180$.",
         "m": "A1",
         "rules": [
          [
           "Ambiguous case",
           "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
           ""
          ]
         ],
         "y": "Supplementary angles have the same sine."
        },
        {
         "k": "The two angles add to $180^\\circ$."
        }
       ],
       "ans": "$55.0^\\circ$ or $125.0^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the two possible lengths of side $AB$.",
       "sol": [
        {
         "p": "Find angle $C$ in each case, then use the sine relation."
        },
        {
         "w": "$C \\approx 90.0^\\circ$ or $20.0^\\circ$",
         "r": "Subtract the other two angles from $180^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$AB = \\dfrac{7\\sin C}{\\sin 35^\\circ}$",
         "r": "Sine relation for the third side.",
         "m": "M1",
         "rules": [
          [
           "Law of sines",
           "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
           ""
          ]
         ],
         "y": "Each ratio equals the diameter of the circle through the three corners."
        },
        {
         "w": "$AB \\approx 12.2$ or $4.18$",
         "r": "Evaluate both.",
         "m": "A1"
        },
        {
         "k": "The longer side goes with the larger angle at $C$."
        }
       ],
       "ans": "$12.2$ or $4.18$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which length $a = BC$ would there be exactly one right triangle?",
       "sol": [
        {
         "p": "The single case is when $BC$ just reaches the line $AB$."
        },
        {
         "f": "[[geo auto 250 170 | poly 0,0 8.19,0 8.19,5.74 | rt 8.19,0 0,0 8.19,5.74 | side 0,0 8.19,5.74 10 | side 8.19,5.74 8.19,0 a | ang 0,0 8.19,0 8.19,5.74 35° | tag 0,0 sw A | tag 8.19,0 se B | tag 8.19,5.74 n C]]",
         "c": "The shortest side that reaches the base meets it at a right angle."
        },
        {
         "w": "$a = 10\\sin 35^\\circ$",
         "r": "The height from $C$ to the line.",
         "m": "M1",
         "rules": [
          [
           "Sine ratio",
           "$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$",
           ""
          ]
         ],
         "y": "Right triangles with the same acute angle are similar, so this ratio of sides is the same in all of them, whatever their size."
        },
        {
         "w": "$\\approx 5.74$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "Any shorter side would not reach the line."
        }
       ],
       "ans": "$5.74$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Vectors",
   "skills": "P.2",
   "topic": "Vectors in the plane",
   "uses": [],
   "goal": "Add vectors, find their length and direction, and use the dot product.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p4-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the magnitude of $\\langle -6, 8\\rangle$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "The signs do not cancel inside a length.",
       "ok": false,
       "y": "Added the components."
      },
      {
       "t": "$10$",
       "fb": "$\\sqrt{36 + 64}$.",
       "ok": true
      },
      {
       "t": "$14$",
       "fb": "The components are not added.",
       "ok": false,
       "y": "Added their sizes."
      },
      {
       "t": "$100$",
       "fb": "A square root is still needed.",
       "ok": false,
       "y": "Forgot the root."
      }
     ],
     "sol": [
      {
       "p": "Magnitude is the length of the arrow."
      },
      {
       "f": "[[geo auto 230 200 | arr -10.4,0 10.45,0 | arr 0,-10.4 0,10.45 | tag 10.45,0 e x | tag 0,10.45 n y | poly 0,0 -6,0 -6,8 | rt -6,0 0,0 -6,8 | dot -6,8 | tag -3,0 s 6 | tag -6,4 w 8 | tag -3,4 ne ?]]",
       "c": "The magnitude is the hypotenuse."
      },
      {
       "w": "$\\sqrt{(-6)^2 + 8^2} = 10$",
       "r": "Square, add and take the root.",
       "rules": [
        [
         "Vector magnitude",
         "$|\\langle a, b\\rangle| = \\sqrt{a^2 + b^2}$",
         ""
        ]
       ],
       "y": "The two components are the legs of a right triangle."
      },
      {
       "k": "Six, eight and ten form a right triangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $2\\langle 3, -1\\rangle + \\langle -5, 4\\rangle$?",
     "opts": [
      {
       "t": "$\\langle -2, 3\\rangle$",
       "fb": "The first vector must be doubled.",
       "ok": false,
       "y": "Ignored the scalar."
      },
      {
       "t": "$\\langle -4, 6\\rangle$",
       "fb": "Only the first vector is doubled.",
       "ok": false,
       "y": "Doubled the sum."
      },
      {
       "t": "$\\langle 11, -6\\rangle$",
       "fb": "The second vector is added, not subtracted.",
       "ok": false,
       "y": "Subtracted."
      },
      {
       "t": "$\\langle 1, 2\\rangle$",
       "fb": "Scale first, then add.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Multiply each component by the scalar before adding."
      },
      {
       "w": "$\\langle 6, -2\\rangle + \\langle -5, 4\\rangle = \\langle 1, 2\\rangle$",
       "r": "Add matching components.",
       "rules": [
        [
         "Vector addition",
         "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
         ""
        ]
       ],
       "y": "Following one arrow and then the other adds the steps in each direction."
      },
      {
       "f": "[[plot -2 8 -4 4 | grid | arr 0,0 6,-2 | arr 6,-2 1,2 | arr 0,0 1,2 | tag 3,-1 s 2⟨3, −1⟩ | tag 3.6,0.1 ne ⟨−5, 4⟩ | tag 1,2 nw ⟨1, 2⟩]]",
       "c": "Place the second arrow at the tip of the first. The sum goes from the start to the end."
      },
      {
       "k": "The first components give $6 - 5$ and the second $-2 + 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A vector has magnitude $10$ and direction $150^\\circ$. What are its components?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\langle -5, 5\\sqrt3\\rangle$",
       "fb": "These belong to $120^\\circ$.",
       "ok": false,
       "y": "Used the wrong angle."
      },
      {
       "t": "$\\langle 5, -5\\sqrt3\\rangle$",
       "fb": "The components are swapped.",
       "ok": false,
       "y": "Used sine for the horizontal part."
      },
      {
       "t": "$\\langle 5\\sqrt3, 5\\rangle$",
       "fb": "The horizontal part points left.",
       "ok": false,
       "y": "Lost the sign of cosine."
      },
      {
       "t": "$\\langle -5\\sqrt3, 5\\rangle$",
       "fb": "$10\\cos 150^\\circ$ and $10\\sin 150^\\circ$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Resolve the length along each axis."
      },
      {
       "f": "[[geo auto 250 190 | arr -10.825,0 4.33,0 | arr 0,-1.25 0,6.75 | arr 0,0 -8.66,5 | dash -8.66,5 -8.66,0 | ang 0,0 8.66,0 -8.66,5 150° | tag -4.33,2.5 sw 10]]",
       "c": "The vector points left and up, so the first component is negative and the second is positive."
      },
      {
       "w": "$\\langle 10\\cos 150^\\circ, 10\\sin 150^\\circ\\rangle = \\langle -5\\sqrt3, 5\\rangle$",
       "r": "Use cosine across and sine up.",
       "rules": [
        [
         "Vector components",
         "a vector of length $r$ in direction $\\theta$ is $\\langle r\\cos\\theta, r\\sin\\theta\\rangle$",
         ""
        ]
       ],
       "y": "The vector is the hypotenuse of a right triangle whose legs are the components."
      },
      {
       "k": "A direction in quadrant II points left and up."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the unit vector in the direction of $\\langle 3, -4\\rangle$?",
     "opts": [
      {
       "t": "$\\langle 1, -1\\rangle$",
       "fb": "That does not have length one.",
       "ok": false,
       "y": "Kept only the signs."
      },
      {
       "t": "$\\left\\langle \\dfrac35, -\\dfrac45\\right\\rangle$",
       "fb": "Divide by the length $5$.",
       "ok": true
      },
      {
       "t": "$\\left\\langle \\dfrac{3}{25}, -\\dfrac{4}{25}\\right\\rangle$",
       "fb": "Divide by $5$, not its square.",
       "ok": false,
       "y": "Forgot the root."
      },
      {
       "t": "$\\left\\langle \\dfrac13, -\\dfrac14\\right\\rangle$",
       "fb": "Each part is divided by the length.",
       "ok": false,
       "y": "Took reciprocals."
      }
     ],
     "sol": [
      {
       "p": "A unit vector has length one in the same direction."
      },
      {
       "f": "[[plot -2 6 -5 1 | grid | arr 0,0 3,-4 | arr 0,0 0.6,-0.8 | tag -0.1,-1.3 w length 1 | tag 1.9,-2.4 ne length 5]]",
       "c": "Divide by the length $5$ to get an arrow of length $1$ in the same direction."
      },
      {
       "w": "$\\dfrac15\\langle 3, -4\\rangle$",
       "r": "Divide by the magnitude.",
       "rules": [
        [
         "Unit vector",
         "$\\hat v = \\dfrac{\\vec v}{|\\vec v|}$",
         ""
        ]
       ],
       "y": "Dividing by the length keeps the direction and makes the length $1$."
      },
      {
       "k": "The squares of $\\tfrac35$ and $\\tfrac45$ add to one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which statement about $\\vec u = \\langle 2, 5\\rangle$ and $\\vec v = \\langle -5, 2\\rangle$ is true?",
     "opts": [
      {
       "t": "They are perpendicular",
       "fb": "Their dot product is $0$.",
       "ok": true
      },
      {
       "t": "The angle between them is $45^\\circ$",
       "fb": "A zero dot product means $90^\\circ$.",
       "ok": false,
       "y": "Guessed the angle."
      },
      {
       "t": "Their sum is $\\vec 0$",
       "fb": "The sum is $\\langle -3, 7\\rangle$.",
       "ok": false,
       "y": "Took them for opposites."
      },
      {
       "t": "They are parallel",
       "fb": "Neither is a multiple of the other.",
       "ok": false,
       "y": "Judged by the swapped numbers."
      }
     ],
     "sol": [
      {
       "p": "Test the angle with the dot product."
      },
      {
       "f": "[[plot -7 5 -2 7 | grid | arr 0,0 2,5 | arr 0,0 -5,2 | tag 2,5 ne u | tag -5,2 nw v | tag -0.3,1 w ?]]",
       "c": "Check the angle between the two arrows."
      },
      {
       "w": "$2(-5) + 5(2) = 0$",
       "r": "Multiply matching parts and add.",
       "rules": [
        [
         "Dot product",
         "$\\langle a, b\\rangle\\cdot\\langle c, d\\rangle = ac + bd = |\\vec u|\\,|\\vec v|\\cos\\theta$",
         ""
        ]
       ],
       "y": "It measures how far the two arrows point the same way, so $0$ means they are perpendicular."
      },
      {
       "k": "The slopes $\\tfrac52$ and $-\\tfrac25$ multiply to $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Length and combination",
     "stem": "Let $\\vec u = \\langle 5, -12\\rangle$ and $\\vec v = \\langle -3, 4\\rangle$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $|\\vec u|$ and $|\\vec v|$.",
       "sol": [
        {
         "p": "Each length comes from its two components."
        },
        {
         "f": "[[geo auto 230 200 | arr -15.6,0 15.65,0 | arr 0,-15.6 0,15.65 | tag 15.65,0 e x | tag 0,15.65 n y | poly 0,0 5,0 5,-12 | rt 5,0 0,0 5,-12 | dot 5,-12 | tag 2.5,0 n 5 | tag 5,-6 e −12 | tag 2.5,-6 sw ?]]",
         "c": "The components are the legs of a right triangle."
        },
        {
         "w": "$|\\vec u| = \\sqrt{25 + 144} = 13$",
         "r": "Square and add the parts of the first.",
         "m": "A1"
        },
        {
         "w": "$|\\vec v| = \\sqrt{9 + 16} = 5$",
         "r": "Do the same for the second.",
         "m": "A1",
         "rules": [
          [
           "Vector magnitude",
           "$|\\langle a, b\\rangle| = \\sqrt{a^2 + b^2}$",
           ""
          ]
         ],
         "y": "The two components are the legs of a right triangle."
        },
        {
         "k": "Both are familiar right triangle lengths."
        }
       ],
       "ans": "$13$, $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\vec u + 2\\vec v$ and its magnitude.",
       "sol": [
        {
         "p": "Double the second vector before adding."
        },
        {
         "w": "$\\vec u + 2\\vec v = \\langle -1, -4\\rangle$",
         "r": "Add matching parts.",
         "m": "A1",
         "rules": [
          [
           "Vector addition",
           "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
           ""
          ]
         ],
         "y": "Following one arrow and then the other adds the steps in each direction."
        },
        {
         "f": "[[plot -8 7 -14 2 | grid | arr 0,0 5,-12 | arr 5,-12 -1,-4 | arr 0,0 -1,-4 | tag 2.8,-6 ne u | tag 1.6,-7.4 sw 2v | tag -1,-4 w u + 2v | step 1 2]]",
         "c": "The sum goes from the start of the first arrow to the tip of the second."
        },
        {
         "w": "$\\sqrt{1 + 16} = \\sqrt{17}$",
         "r": "Find its length.",
         "m": "A1"
        },
        {
         "k": "Five minus six gives the first part."
        }
       ],
       "ans": "$\\langle -1, -4\\rangle$, $\\sqrt{17}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p4-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two ropes",
     "stem": "Two ropes pull a post: $12$ N due east and $9$ N due north.\n\n[[plot -2 16 -2 12 | arr 0,0 12,0 | arr 0,0 0,9 | arr 0,0 12,9 | tag 6,0 s 12 N | tag 0,4.5 w 9 N | tag 6,4.5 nw R | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the magnitude of the resultant force.",
       "sol": [
        {
         "p": "The forces are at right angles."
        },
        {
         "w": "Resultant $\\vec R = \\langle 12, 9\\rangle$, where $R$ is the total force",
         "r": "Add the two forces.",
         "m": "M1",
         "rules": [
          [
           "Vector addition",
           "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
           ""
          ]
         ],
         "y": "Following one arrow and then the other adds the steps in each direction."
        },
        {
         "w": "$|\\vec R| = 15$ N",
         "r": "Use Pythagoras.",
         "m": "A1",
         "rules": [
          [
           "Vector magnitude",
           "$|\\langle a, b\\rangle| = \\sqrt{a^2 + b^2}$",
           ""
          ]
         ],
         "y": "The two components are the legs of a right triangle."
        },
        {
         "k": "Nine, twelve and fifteen scale the $3, 4, 5$ triangle."
        }
       ],
       "ans": "$15$ N"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the direction of the resultant, measured anticlockwise from east.",
       "sol": [
        {
         "p": "The components give a tangent."
        },
        {
         "f": "[[geo auto 220 170 | poly 0,0 12,0 12,9 | rt 12,0 0,0 12,9 | side 12,0 0,0 12 N | side 12,9 12,0 9 N | side 0,0 12,9 15 N | ang 0,0 12,0 12,9 θ]]",
         "c": "Let $\\theta$ be the angle from east."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{9}{12}$, where $\\theta$ is the angle from east",
         "r": "Opposite over adjacent.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           ""
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\theta \\approx 36.9^\\circ$",
         "r": "Use inverse tangent.",
         "m": "A1"
        },
        {
         "k": "The pull is closer to east than to north."
        }
       ],
       "ans": "$36.9^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p4-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A crosswind",
     "stem": "A small plane heads due north at $250$ km/h through air that moves due east at $60$ km/h.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the plane's speed over the ground.",
       "sol": [
        {
         "p": "Add the two velocity vectors."
        },
        {
         "f": "[[geo auto 180 240 | arr 0,0 0,250 | tag 0,125 w 250 | arr 0,250 60,250 | tag 30,250 n 60 | arr 0,0 60,250 | tag 30,125 e ground]]",
         "c": "Put the wind arrow at the tip of the heading arrow. The third side is the path over the ground."
        },
        {
         "w": "The ground velocity is $\\langle 60, 250\\rangle$",
         "r": "East is the first part and north the second.",
         "m": "M1",
         "rules": [
          [
           "Vector addition",
           "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
           ""
          ]
         ],
         "y": "Following one arrow and then the other adds the steps in each direction."
        },
        {
         "w": "$\\sqrt{60^2 + 250^2} \\approx 257$ km/h",
         "r": "Take the magnitude.",
         "m": "A1"
        },
        {
         "k": "The speed is a little more than the plane's own."
        }
       ],
       "ans": "$257$ km/h"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the bearing the plane actually travels, in degrees east of north.",
       "sol": [
        {
         "p": "The bearing is the angle from the north axis."
        },
        {
         "f": "[[geo auto 180 240 | arr 0,0 0,250 | arr 0,250 60,250 | arr 0,0 60,250 | rt 0,250 0,0 60,250 | tag 0,125 w 250 | tag 30,250 n 60 | arc 0,0 60,250 0,250 | tag 6,75 n β]]",
         "c": "The bearing is the angle from north to the path."
        },
        {
         "w": "$\\tan\\beta = \\dfrac{60}{250}$, where $\\beta$ is the bearing",
         "r": "Sideways over forward.",
         "m": "M1",
         "rules": [
          [
           "Tangent ratio",
           "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
           ""
          ]
         ],
         "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
        },
        {
         "w": "$\\beta \\approx 13.5^\\circ$",
         "r": "Inverse tangent.",
         "m": "A1"
        },
        {
         "k": "A light crosswind causes a small drift."
        }
       ],
       "ans": "$13.5^\\circ$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Which heading should the pilot take to fly due north?",
       "sol": [
        {
         "p": "The plane's own east part must cancel the wind."
        },
        {
         "f": "[[geo auto 180 240 | arr 0,0 -60,242.7 | arr -60,242.7 0,242.7 | arr 0,0 0,242.7 | rt 0,242.7 -60,242.7 0,0 | tag -30,121 w 250 | tag -30,242.7 n 60 | tag 0,121 e north | arc 0,0 0,242.7 -60,242.7 | tag -8,75 n α]]",
         "c": "The pilot points west of north, so that the wind pushes the plane back onto the north line. Now $250$ is the hypotenuse."
        },
        {
         "w": "$250\\sin\\alpha = 60$, where $\\alpha$ is the angle west of north",
         "r": "Cancel the sideways motion.",
         "m": "M1",
         "rules": [
          [
           "Vector components",
           "a vector of length $r$ in direction $\\theta$ is $\\langle r\\cos\\theta, r\\sin\\theta\\rangle$",
           ""
          ]
         ],
         "y": "The vector is the hypotenuse of a right triangle whose legs are the components."
        },
        {
         "w": "$\\alpha \\approx 13.9^\\circ$ west of north",
         "r": "Inverse sine.",
         "m": "A1"
        },
        {
         "k": "The correction is slightly larger than the drift angle."
        }
       ],
       "ans": "$13.9^\\circ$ W of N"
      }
     ],
     "marks": 6
    },
    {
     "id": "p4-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Three forces",
     "stem": "Forces of $15$ N at $30^\\circ$, $10$ N at $150^\\circ$ and $8$ N at $270^\\circ$ act on a point, with angles measured anticlockwise from the positive $x$-axis.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the components of the resultant.",
       "sol": [
        {
         "p": "Resolve each force, then add."
        },
        {
         "f": "[[geo auto 270 210 | arr 0,0 12.99,7.5 | arr 0,0 -8.66,5 | arr 0,0 0,-8 | dash -10,0 14,0 | tag 12.99,7.5 e 15 N | tag -8.66,5 w 10 N | tag 0,-8 e 8 N | ang 0,0 13,0 12.99,7.5 30°]]",
         "c": "Draw the three forces from one point. Right and up are positive."
        },
        {
         "w": "$x = 15\\cos 30^\\circ + 10\\cos 150^\\circ + 8\\cos 270^\\circ \\approx 4.33$",
         "r": "Add the horizontal parts.",
         "m": "M1"
        },
        {
         "w": "$y = 15\\sin 30^\\circ + 10\\sin 150^\\circ + 8\\sin 270^\\circ = 4.5$",
         "r": "Add the vertical parts.",
         "m": "M1"
        },
        {
         "w": "Resultant $\\approx \\langle 4.33, 4.5\\rangle$",
         "r": "Write it as a vector.",
         "m": "A1",
         "rules": [
          [
           "Vector components",
           "a vector of length $r$ in direction $\\theta$ is $\\langle r\\cos\\theta, r\\sin\\theta\\rangle$",
           ""
          ]
         ],
         "y": "The vector is the hypotenuse of a right triangle whose legs are the components."
        },
        {
         "k": "The exact horizontal part is $\\tfrac{5\\sqrt3}{2}$."
        }
       ],
       "ans": "$\\langle 4.33, 4.5\\rangle$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the magnitude and direction of the resultant.",
       "sol": [
        {
         "p": "Use the two parts from before."
        },
        {
         "f": "[[geo auto 210 200 | arr 0,0 4.33,4.5 | dash 0,0 4.33,0 | dash 4.33,0 4.33,4.5 | rt 4.33,0 0,0 4.33,4.5 | tag 2.2,0 s 4.33 | tag 4.33,2.2 e 4.5 | ang 0,0 4.33,0 4.33,4.5 θ]]",
         "c": "The components are the legs of a right triangle, and the resultant is the hypotenuse."
        },
        {
         "w": "$\\sqrt{4.330^2 + 4.5^2} \\approx 6.24$ N",
         "r": "Take the length.",
         "m": "A1",
         "rules": [
          [
           "Vector magnitude",
           "$|\\langle a, b\\rangle| = \\sqrt{a^2 + b^2}$",
           ""
          ]
         ],
         "y": "The two components are the legs of a right triangle."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{4.5}{4.330}$, where $\\theta$ is the direction",
         "r": "Set up the angle.",
         "m": "M1"
        },
        {
         "w": "$\\theta \\approx 46.1^\\circ$",
         "r": "Inverse tangent in quadrant I.",
         "m": "A1"
        },
        {
         "k": "The square of the length is exactly $39$."
        }
       ],
       "ans": "$6.24$ N at $46.1^\\circ$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What single force would keep the point at rest?",
       "sol": [
        {
         "p": "The extra force must cancel the resultant."
        },
        {
         "f": "[[geo auto 210 200 | arr 0,0 4.33,4.5 | arr 0,0 -4.33,-4.5 | dot 0,0 | tag 4.33,4.5 ne resultant | tag -4.33,-4.5 sw balance]]",
         "c": "The balancing force has the same size and points the opposite way."
        },
        {
         "w": "It is the opposite vector $\\langle -4.33, -4.5\\rangle$",
         "r": "The total must be zero.",
         "m": "M1",
         "rules": [
          [
           "Vector addition",
           "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
           ""
          ]
         ],
         "y": "Following one arrow and then the other adds the steps in each direction."
        },
        {
         "w": "$6.24$ N at $226.1^\\circ$",
         "r": "Add a half turn to the direction.",
         "m": "A1"
        },
        {
         "k": "Adding it to the resultant gives the zero vector."
        }
       ],
       "ans": "$6.24$ N at $226.1^\\circ$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Partial fractions",
   "skills": "P.3",
   "topic": "Splitting rational expressions",
   "uses": [],
   "goal": "Write a rational expression as a sum of simpler fractions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p4-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which form suits the decomposition of $\\dfrac{2x + 5}{(x - 1)(x + 3)}$?",
     "opts": [
      {
       "t": "$\\dfrac{A}{x - 1} + \\dfrac{B}{x - 3}$",
       "fb": "The second factor is $x + 3$.",
       "ok": false,
       "y": "Changed a sign."
      },
      {
       "t": "$\\dfrac{A}{x} + \\dfrac{B}{3}$",
       "fb": "The denominators are the factors.",
       "ok": false,
       "y": "Split the terms of the factor."
      },
      {
       "t": "$\\dfrac{Ax + B}{(x - 1)(x + 3)}$",
       "fb": "That is the same expression again.",
       "ok": false,
       "y": "Did not split it."
      },
      {
       "t": "$\\dfrac{A}{x - 1} + \\dfrac{B}{x + 3}$",
       "fb": "One constant over each linear factor.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each distinct linear factor gets its own fraction."
      },
      {
       "w": "$\\dfrac{A}{x - 1} + \\dfrac{B}{x + 3}$, where $A$ and $B$ are constants",
       "r": "Match one constant to each factor.",
       "rules": [
        [
         "Partial fractions",
         "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
         ""
        ]
       ],
       "y": "Adding the two simple fractions gives back the common denominator."
      },
      {
       "k": "Adding the two fractions recreates the denominator."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$\\dfrac{3x + 5}{(x + 1)(x + 2)} = \\dfrac{A}{x + 1} + \\dfrac{B}{x + 2}$. What is $A$?",
     "opts": [
      {
       "t": "$5$",
       "fb": "The constant term is not $A$.",
       "ok": false,
       "y": "Read the numerator."
      },
      {
       "t": "$-2$",
       "fb": "Watch the sign of $x + 2$ at $x = -1$.",
       "ok": false,
       "y": "Made a sign slip."
      },
      {
       "t": "$1$",
       "fb": "That is $B$.",
       "ok": false,
       "y": "Swapped the constants."
      },
      {
       "t": "$2$",
       "fb": "Put $x = -1$ after multiplying out.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Clear the denominators, then choose a helpful $x$."
      },
      {
       "w": "$3x + 5 = A(x + 2) + B(x + 1)$, so $x = -1$ gives $A = 2$",
       "r": "Make one bracket zero.",
       "rules": [
        [
         "Partial fractions",
         "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
         ""
        ]
       ],
       "y": "Adding the two simple fractions gives back the common denominator."
      },
      {
       "k": "At $x = -2$ the same line gives $B = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first with $\\dfrac{x^2 + 1}{x^2 - 1}$?",
     "opts": [
      {
       "t": "Divide, since the degrees are equal",
       "fb": "The top degree must be lower than the bottom.",
       "ok": true
      },
      {
       "t": "Cancel the $x^2$ terms",
       "fb": "Terms of a sum do not cancel.",
       "ok": false,
       "y": "Cancelled inside sums."
      },
      {
       "t": "Factor the top",
       "fb": "$x^2 + 1$ has no real factors.",
       "ok": false,
       "y": "Tried to factor a sum of squares."
      },
      {
       "t": "Split at once into $\\dfrac{A}{x-1} + \\dfrac{B}{x+1}$",
       "fb": "Those two cannot produce the $x^2$ term.",
       "ok": false,
       "y": "Skipped the division."
      }
     ],
     "sol": [
      {
       "p": "Partial fractions need a proper fraction."
      },
      {
       "w": "$\\dfrac{x^2 + 1}{x^2 - 1} = 1 + \\dfrac{2}{x^2 - 1}$",
       "r": "Take out the whole part first.",
       "rules": [
        [
         "Partial fractions",
         "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
         ""
        ]
       ],
       "y": "Adding the two simple fractions gives back the common denominator."
      },
      {
       "k": "Trying three gives ten eighths on the left and one plus two eighths on the right."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equals $\\dfrac{1}{x(x + 1)}$?",
     "opts": [
      {
       "t": "$\\dfrac1{x^2} + \\dfrac1x$",
       "fb": "The denominators must be the factors.",
       "ok": false,
       "y": "Split the product wrongly."
      },
      {
       "t": "$\\dfrac1x + \\dfrac{1}{x + 1}$",
       "fb": "That gives $2x + 1$ on top.",
       "ok": false,
       "y": "Used a plus sign."
      },
      {
       "t": "$\\dfrac1x - \\dfrac{1}{x + 1}$",
       "fb": "The numerators are $1$ and $-1$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{x + 1} - \\dfrac1x$",
       "fb": "That has the opposite sign.",
       "ok": false,
       "y": "Subtracted the wrong way."
      }
     ],
     "sol": [
      {
       "p": "Test by adding the fractions back."
      },
      {
       "w": "$\\dfrac{(x + 1) - x}{x(x + 1)} = \\dfrac{1}{x(x + 1)}$",
       "r": "Combine over the common denominator.",
       "rules": [
        [
         "Partial fractions",
         "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
         ""
        ]
       ],
       "y": "Adding the two simple fractions gives back the common denominator."
      },
      {
       "k": "At $x = 1$ both forms give one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What form does $\\dfrac{2x + 3}{(x - 1)^2}$ take?",
     "opts": [
      {
       "t": "$\\dfrac{A}{x - 1} + \\dfrac{B}{(x - 1)^2}$",
       "fb": "Both powers of the repeated factor appear.",
       "ok": true
      },
      {
       "t": "$\\dfrac{A}{(x - 1)^2}$",
       "fb": "A constant cannot give the $x$ term.",
       "ok": false,
       "y": "Kept only the square."
      },
      {
       "t": "$\\dfrac{A}{x - 1} + \\dfrac{Bx}{x + 1}$",
       "fb": "There is no factor $x + 1$.",
       "ok": false,
       "y": "Invented a factor."
      },
      {
       "t": "$\\dfrac{A}{x - 1} + \\dfrac{B}{x - 1}$",
       "fb": "That is only one fraction.",
       "ok": false,
       "y": "Repeated the same power."
      }
     ],
     "sol": [
      {
       "p": "A repeated factor needs each power up to the highest."
      },
      {
       "w": "Use $x - 1$ and $(x - 1)^2$",
       "r": "Include both powers.",
       "rules": [
        [
         "Fractions with a repeated factor",
         "$\\dfrac{px + q}{(x - a)^2} = \\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2}$",
         ""
        ]
       ],
       "y": "Both powers of the factor can appear in the sum."
      },
      {
       "k": "With $A = 2$ and $B = 5$ the sum reproduces $2x + 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Distinct factors",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Decompose $\\dfrac{5x - 1}{(x - 2)(x + 1)}$.",
       "sol": [
        {
         "p": "Clear the denominators and pick the roots."
        },
        {
         "w": "$5x - 1 = A(x + 1) + B(x - 2)$ for constants $A$ and $B$",
         "r": "Multiply through by the denominator.",
         "m": "M1",
         "rules": [
          [
           "Partial fractions",
           "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
           ""
          ]
         ],
         "y": "Adding the two simple fractions gives back the common denominator."
        },
        {
         "w": "$x = 2$ gives $9 = 3A$ and $x = -1$ gives $-6 = -3B$",
         "r": "Choose the values that remove a term.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3}{x - 2} + \\dfrac{2}{x + 1}$",
         "r": "Write the result.",
         "m": "A1"
        },
        {
         "k": "Zero in the original gives a half, and so does the split form."
        }
       ],
       "ans": "$\\dfrac{3}{x - 2} + \\dfrac{2}{x + 1}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the values of $x$ that are excluded.",
       "sol": [
        {
         "p": "A denominator may not be zero."
        },
        {
         "w": "$x \\ne 2$ and $x \\ne -1$",
         "r": "Each factor vanishes at one value.",
         "m": "A1"
        },
        {
         "k": "Putting either value into the original gives a zero denominator."
        }
       ],
       "ans": "$x \\ne 2, -1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p4-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A difference of squares",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Decompose $\\dfrac{7x + 2}{x^2 - 4}$.",
       "sol": [
        {
         "p": "Factor the denominator first."
        },
        {
         "w": "$x^2 - 4 = (x - 2)(x + 2)$",
         "r": "Difference of two squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           ""
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$7x + 2 = A(x + 2) + B(x - 2)$ for constants $A$ and $B$",
         "r": "Clear the fractions.",
         "m": "M1",
         "rules": [
          [
           "Partial fractions",
           "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
           ""
          ]
         ],
         "y": "Adding the two simple fractions gives back the common denominator."
        },
        {
         "w": "$A = 4$ and $B = 3$",
         "r": "Use $x = 2$ and $x = -2$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{4}{x - 2} + \\dfrac{3}{x + 2}$",
         "r": "Assemble.",
         "m": "A1"
        },
        {
         "k": "The numerators add to the coefficient of $x$."
        }
       ],
       "ans": "$\\dfrac{4}{x - 2} + \\dfrac{3}{x + 2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use your answer to describe the behaviour of the expression as $x \\to \\infty$.",
       "sol": [
        {
         "p": "Each simple fraction shrinks toward zero."
        },
        {
         "w": "Both terms tend to $0$",
         "r": "The denominators grow without bound.",
         "m": "M1"
        },
        {
         "w": "The expression tends to $0$, with asymptote $y = 0$",
         "r": "State the result.",
         "m": "A1"
        },
        {
         "k": "The top has lower degree than the bottom."
        }
       ],
       "ans": "Tends to $0$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p4-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A repeated factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Decompose $\\dfrac{4x - 5}{(x - 2)^2}$.",
       "sol": [
        {
         "p": "Use both powers of the repeated factor."
        },
        {
         "w": "$\\dfrac{A}{x - 2} + \\dfrac{B}{(x - 2)^2}$ for constants $A$ and $B$",
         "r": "Set up the form.",
         "m": "M1",
         "rules": [
          [
           "Fractions with a repeated factor",
           "$\\dfrac{px + q}{(x - a)^2} = \\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2}$",
           ""
          ]
         ],
         "y": "Both powers of the factor can appear in the sum."
        },
        {
         "w": "$4x - 5 = A(x - 2) + B$",
         "r": "Clear the fractions.",
         "m": "M1"
        },
        {
         "w": "$x = 2$ gives $B = 3$",
         "r": "Make the bracket zero.",
         "m": "A1"
        },
        {
         "w": "Comparing $x$ terms gives $A = 4$",
         "r": "Match coefficients.",
         "m": "A1"
        },
        {
         "k": "At $x = 3$ both sides equal $7$."
        }
       ],
       "ans": "$\\dfrac{4}{x - 2} + \\dfrac{3}{(x - 2)^2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What happens to the expression near $x = 2$?",
       "sol": [
        {
         "p": "The squared term dominates close to the root."
        },
        {
         "w": "$\\dfrac{3}{(x - 2)^2}$ grows fastest",
         "r": "It has the higher power.",
         "m": "M1"
        },
        {
         "w": "The expression tends to $+\\infty$ from both sides",
         "r": "Its square is positive.",
         "m": "A1"
        },
        {
         "k": "At $x = 2.1$ the value is large and positive."
        }
       ],
       "ans": "Tends to $+\\infty$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p4-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "An improper fraction",
     "stem": "Let $f(x) = \\dfrac{2x^2 + x - 7}{x^2 - x - 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write $f(x)$ as a whole number plus partial fractions.",
       "sol": [
        {
         "p": "Divide first because the degrees are equal."
        },
        {
         "w": "$f(x) = 2 + \\dfrac{3x - 3}{x^2 - x - 2}$",
         "r": "Take out the whole part.",
         "m": "M1",
         "rules": [
          [
           "Partial fractions",
           "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
           ""
          ]
         ],
         "y": "Adding the two simple fractions gives back the common denominator."
        },
        {
         "w": "$x^2 - x - 2 = (x - 2)(x + 1)$",
         "r": "Factor the bottom.",
         "m": "A1"
        },
        {
         "w": "$3x - 3 = A(x + 1) + B(x - 2)$ gives $A = 1$ and $B = 2$, for constants $A$ and $B$",
         "r": "Use the roots.",
         "m": "M1"
        },
        {
         "w": "$f(x) = 2 + \\dfrac{1}{x - 2} + \\dfrac{2}{x + 1}$",
         "r": "Assemble.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ both forms give $\\tfrac72$."
        }
       ],
       "ans": "$2 + \\dfrac{1}{x - 2} + \\dfrac{2}{x + 1}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Hence state all the asymptotes of $f$.",
       "sol": [
        {
         "p": "Each part of the new form shows one asymptote."
        },
        {
         "w": "Vertical $x = 2$ and $x = -1$",
         "r": "Where a denominator is zero.",
         "m": "A1"
        },
        {
         "w": "Horizontal $y = 2$",
         "r": "The fractions vanish for large $x$.",
         "m": "A1",
         "rules": [
          [
           "Vertical asymptote",
           "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
           ""
          ]
         ],
         "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
        },
        {
         "k": "Neither numerator root cancels these factors."
        }
       ],
       "ans": "$x = 2$, $x = -1$, $y = 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the $y$-intercept and one $x$-intercept to the nearest tenth.",
       "sol": [
        {
         "p": "Set $x = 0$, then set the numerator to zero."
        },
        {
         "w": "$f(0) = 3.5$",
         "r": "Evaluate at zero.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{-1 + \\sqrt{57}}{4} \\approx 1.6$",
         "r": "Solve the numerator.",
         "m": "A1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           ""
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "k": "The numerator is near zero at $1.6$."
        }
       ],
       "ans": "$3.5$; $1.6$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Dividing complex numbers",
   "skills": "P.4",
   "topic": "Complex numbers",
   "uses": [],
   "goal": "Divide complex numbers in standard form and in polar form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p4-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the conjugate of $3 - 2i$?",
     "opts": [
      {
       "t": "$3 + 2i$",
       "fb": "Only the sign of the imaginary part changes.",
       "ok": true
      },
      {
       "t": "$-3 - 2i$",
       "fb": "That changes the wrong part.",
       "ok": false,
       "y": "Negated the real part."
      },
      {
       "t": "$2 - 3i$",
       "fb": "The parts are not swapped.",
       "ok": false,
       "y": "Swapped the parts."
      },
      {
       "t": "$-3 + 2i$",
       "fb": "The real part keeps its sign.",
       "ok": false,
       "y": "Negated the whole number."
      }
     ],
     "sol": [
      {
       "p": "The conjugate reflects the number in the real axis."
      },
      {
       "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 3,-2 | dot 3,-2 | tag 3,-2 se 3 − 2i | arr 0,0 3,2 | dot 3,2 | tag 3,2 ne ?]]",
       "c": "The conjugate is the mirror image in the real axis."
      },
      {
       "w": "$\\overline{3 - 2i} = 3 + 2i$",
       "r": "Flip the sign of the imaginary part.",
       "rules": [
        [
         "Complex conjugate",
         "the conjugate of $a + bi$ is $a - bi$",
         ""
        ]
       ],
       "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
      },
      {
       "k": "Their sum, six, is real."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(2 + i)(2 - i)$?",
     "opts": [
      {
       "t": "$5$",
       "fb": "$4 - i^2 = 4 + 1$.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "$i^2$ is negative, so it adds.",
       "ok": false,
       "y": "Treated $i^2$ as $1$."
      },
      {
       "t": "$4 + i^2$",
       "fb": "Simplify the square of $i$.",
       "ok": false,
       "y": "Stopped before using $i^2$."
      },
      {
       "t": "$4 - i$",
       "fb": "The middle terms cancel.",
       "ok": false,
       "y": "Multiplied only the ends."
      }
     ],
     "sol": [
      {
       "p": "This is a difference of squares."
      },
      {
       "w": "$2^2 - i^2 = 5$",
       "r": "Use the pair of conjugates.",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         ""
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "k": "The result is real and positive."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To simplify $\\dfrac{6 + 4i}{2i}$, what is a good first step?",
     "opts": [
      {
       "t": "Subtract $2i$ from the top",
       "fb": "Division is not subtraction.",
       "ok": false,
       "y": "Changed the operation."
      },
      {
       "t": "Multiply top and bottom by $-i$",
       "fb": "This makes the bottom real.",
       "ok": true
      },
      {
       "t": "Multiply by $2 + i$",
       "fb": "That is not the conjugate of $2i$.",
       "ok": false,
       "y": "Used a wrong partner."
      },
      {
       "t": "Cancel the $i$ from $4i$ only",
       "fb": "Both top terms are divided.",
       "ok": false,
       "y": "Cancelled one term."
      }
     ],
     "sol": [
      {
       "p": "The bottom must become a real number."
      },
      {
       "w": "$\\dfrac{(6 + 4i)(-i)}{(2i)(-i)} = \\dfrac{4 - 6i}{2} = 2 - 3i$",
       "r": "Multiply by the conjugate of the bottom.",
       "rules": [
        [
         "Dividing complex numbers",
         "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
         ""
        ]
       ],
       "y": "Multiplying by the conjugate makes the denominator real."
      },
      {
       "k": "Multiplying $2 - 3i$ by $2i$ gives $6 + 4i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is $\\dfrac1i$?",
     "opts": [
      {
       "t": "$i$",
       "fb": "Then $i \\cdot i$ would be $1$.",
       "ok": false,
       "y": "Treated $i$ as its own inverse."
      },
      {
       "t": "$-1$",
       "fb": "That is $i^2$.",
       "ok": false,
       "y": "Confused the two."
      },
      {
       "t": "$-i$",
       "fb": "$\\dfrac{1}{i}\\cdot\\dfrac{-i}{-i}$.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "The unit is not real.",
       "ok": false,
       "y": "Dropped the $i$."
      }
     ],
     "sol": [
      {
       "p": "Make the denominator real."
      },
      {
       "w": "$\\dfrac{1}{i}\\cdot\\dfrac{-i}{-i} = -i$",
       "r": "Multiply by the conjugate.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         ""
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "k": "The product of $i$ and $-i$ is one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is $\\dfrac{3 + i}{1 - i}$?",
     "opts": [
      {
       "t": "$3 - i$",
       "fb": "That just changes a sign.",
       "ok": false,
       "y": "Took the conjugate."
      },
      {
       "t": "$2 + 4i$",
       "fb": "The bottom is $2$, not $1$.",
       "ok": false,
       "y": "Forgot to divide."
      },
      {
       "t": "$1 + 2i$",
       "fb": "$(3 + i)(1 + i) = 2 + 4i$, then halve.",
       "ok": true
      },
      {
       "t": "$2 - i$",
       "fb": "Multiply by the conjugate.",
       "ok": false,
       "y": "Divided part by part."
      }
     ],
     "sol": [
      {
       "p": "Multiply top and bottom by the conjugate."
      },
      {
       "w": "$\\dfrac{(3 + i)(1 + i)}{2} = 1 + 2i$",
       "r": "Expand and divide.",
       "rules": [
        [
         "Dividing complex numbers",
         "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
         ""
        ]
       ],
       "y": "Multiplying by the conjugate makes the denominator real."
      },
      {
       "k": "Multiplying the answer by $1 - i$ gives $3 + i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Into standard form",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $\\dfrac{5 + 10i}{3 + 4i}$ in the form $a + bi$.",
       "sol": [
        {
         "p": "Multiply by the conjugate of the bottom."
        },
        {
         "w": "Let $a + bi$ be the answer and multiply by $\\dfrac{3 - 4i}{3 - 4i}$",
         "r": "Use the conjugate.",
         "m": "M1",
         "rules": [
          [
           "Dividing complex numbers",
           "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
           ""
          ]
         ],
         "y": "Multiplying by the conjugate makes the denominator real."
        },
        {
         "w": "$\\dfrac{(5 + 10i)(3 - 4i)}{25} = \\dfrac{55 + 10i}{25}$",
         "r": "Expand the top and the bottom.",
         "m": "M1"
        },
        {
         "w": "$a + bi = \\dfrac{11}{5} + \\dfrac25 i$",
         "r": "Divide each part.",
         "m": "A1"
        },
        {
         "k": "Multiplying by $3 + 4i$ returns $5 + 10i$."
        }
       ],
       "ans": "$\\dfrac{11}{5} + \\dfrac25 i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\left|\\dfrac{5 + 10i}{3 + 4i}\\right|$.",
       "sol": [
        {
         "p": "The size of a quotient is the quotient of the sizes."
        },
        {
         "w": "$\\dfrac{\\sqrt{125}}{5}$",
         "r": "Find each length.",
         "m": "M1"
        },
        {
         "w": "$= \\sqrt5$",
         "r": "Simplify the root.",
         "m": "A1"
        },
        {
         "k": "The square of $\\tfrac{11}{5}$ plus the square of $\\tfrac25$ is five."
        }
       ],
       "ans": "$\\sqrt5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p4-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Modulus check",
     "stem": "Let $z = \\dfrac{7 - i}{1 + 2i}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $z$ in standard form.",
       "sol": [
        {
         "p": "Remove $i$ from the bottom."
        },
        {
         "w": "$z = \\dfrac{(7 - i)(1 - 2i)}{5}$",
         "r": "Multiply by the conjugate.",
         "m": "M1",
         "rules": [
          [
           "Dividing complex numbers",
           "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
           ""
          ]
         ],
         "y": "Multiplying by the conjugate makes the denominator real."
        },
        {
         "w": "$= \\dfrac{5 - 15i}{5}$",
         "r": "Expand the top.",
         "m": "M1"
        },
        {
         "w": "$= 1 - 3i$",
         "r": "Divide each part.",
         "m": "A1"
        },
        {
         "k": "The product of the answer and $1 + 2i$ is $7 - i$."
        }
       ],
       "ans": "$1 - 3i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $|z| = \\dfrac{|7 - i|}{|1 + 2i|}$.",
       "sol": [
        {
         "p": "Compute each side separately."
        },
        {
         "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 1,-3 | dot 1,-3 | tag 1,-3 e 1 − 3i | dash 1,0 1,-3 | tag 0.5,0 n 1 | tag 1,-1.5 e 3 | tag 0.75,-2.4 w ?]]",
         "c": "The modulus is the hypotenuse."
        },
        {
         "w": "$|z| = \\sqrt{10}$",
         "r": "Length of the answer.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{\\sqrt{50}}{\\sqrt5} = \\sqrt{10}$",
         "r": "Lengths of the two parts.",
         "m": "R1"
        },
        {
         "k": "Both sides equal about $3.16$."
        }
       ],
       "ans": "Shown"
      }
     ],
     "marks": 5
    },
    {
     "id": "p4-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Solve an equation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $(2 - i)z = 8 + i$.",
       "sol": [
        {
         "p": "Divide both sides by the coefficient."
        },
        {
         "w": "$z = \\dfrac{8 + i}{2 - i}$",
         "r": "Isolate the unknown.",
         "m": "M1"
        },
        {
         "w": "$z = \\dfrac{(8 + i)(2 + i)}{5}$",
         "r": "Multiply by the conjugate.",
         "m": "M1",
         "rules": [
          [
           "Dividing complex numbers",
           "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
           ""
          ]
         ],
         "y": "Multiplying by the conjugate makes the denominator real."
        },
        {
         "w": "$z = 3 + 2i$",
         "r": "Collect the like terms.",
         "m": "A1"
        },
        {
         "k": "Putting it back gives $8 + i$."
        }
       ],
       "ans": "$3 + 2i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $\\dfrac{1}{z}$ and $\\dfrac{z}{\\bar z}$ for this $z$.",
       "sol": [
        {
         "p": "Use the conjugate for each quotient."
        },
        {
         "w": "$\\dfrac1z = \\dfrac{3 - 2i}{13}$",
         "r": "Multiply by the conjugate.",
         "m": "A1",
         "rules": [
          [
           "Dividing complex numbers",
           "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
           ""
          ]
         ],
         "y": "Multiplying by the conjugate makes the denominator real."
        },
        {
         "w": "$\\dfrac{z}{\\bar z} = \\dfrac{(3 + 2i)^2}{13}$",
         "r": "Rationalize the quotient.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{5}{13} + \\dfrac{12}{13} i$",
         "r": "Expand the square.",
         "m": "A1"
        },
        {
         "k": "The last quotient has length one."
        }
       ],
       "ans": "$\\dfrac{3 - 2i}{13}$; $\\dfrac{5}{13} + \\dfrac{12}{13} i$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p4-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Polar division",
     "stem": "Let $z_1 = 4\\left(\\cos\\dfrac{5\\pi}{6} + i\\sin\\dfrac{5\\pi}{6}\\right)$ and $z_2 = 2\\left(\\cos\\dfrac{\\pi}{3} + i\\sin\\dfrac\\pi3\\right)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\dfrac{z_1}{z_2}$ in polar form.",
       "sol": [
        {
         "p": "Divide lengths and subtract angles."
        },
        {
         "f": "[[geo auto 230 230 | arr -4.676,0 4.676,0 | arr 0,-4.676 0,4.676 | tag 4.676,0 e Re | tag 0,4.676 n Im | arr 0,0 -3.464,2 | dot -3.464,2 | tag -3.464,2 nw z₁ | arr 0,0 1,1.732 | dot 1,1.732 | tag 1,1.732 ne z₂]]",
         "c": "The lengths are $4$ and $2$. The angles are $\\dfrac{5\\pi}{6}$ and $\\dfrac{\\pi}{3}$."
        },
        {
         "w": "$\\dfrac42\\left(\\cos\\left(\\dfrac{5\\pi}{6} - \\dfrac\\pi3\\right) + i\\sin\\left(\\dfrac{5\\pi}{6} - \\dfrac\\pi3\\right)\\right)$",
         "r": "Set up the division.",
         "m": "M1",
         "rules": [
          [
           "Dividing in polar form",
           "divide the lengths and subtract the angles",
           ""
          ]
         ],
         "y": "Multiplying complex numbers multiplies their lengths and adds their angles, so dividing undoes both."
        },
        {
         "w": "$2\\left(\\cos\\dfrac\\pi2 + i\\sin\\dfrac\\pi2\\right)$",
         "r": "Simplify the angle.",
         "m": "A1"
        },
        {
         "k": "The answer points straight up with length two."
        }
       ],
       "ans": "$2\\left(\\cos\\tfrac\\pi2 + i\\sin\\tfrac\\pi2\\right)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $z_1$ and $z_2$ in standard form and divide them to confirm.",
       "sol": [
        {
         "p": "Convert, then use the conjugate."
        },
        {
         "w": "$z_1 = -2\\sqrt3 + 2i$ and $z_2 = 1 + \\sqrt3\\,i$",
         "r": "Use the exact values.",
         "m": "A1",
         "rules": [
          [
           "Polar conversion",
           "$x = r\\cos\\theta$, $y = r\\sin\\theta$, $r^2 = x^2 + y^2$, $\\tan\\theta = \\dfrac{y}{x}$",
           ""
          ]
         ],
         "y": "The point is $r$ away from the origin in the direction $\\theta$."
        },
        {
         "w": "$\\dfrac{(-2\\sqrt3 + 2i)(1 - \\sqrt3\\,i)}{4}$",
         "r": "Multiply by the conjugate.",
         "m": "M1",
         "rules": [
          [
           "Dividing complex numbers",
           "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
           ""
          ]
         ],
         "y": "Multiplying by the conjugate makes the denominator real."
        },
        {
         "w": "$= \\dfrac{8i}{4} = 2i$",
         "r": "Expand and divide.",
         "m": "A1"
        },
        {
         "k": "The same value appears as in polar form."
        }
       ],
       "ans": "$2i$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $\\dfrac{z_2}{z_1}$ without multiplying out.",
       "sol": [
        {
         "p": "The reverse quotient has the reciprocal length and opposite angle."
        },
        {
         "w": "Length $\\dfrac12$ and angle $-\\dfrac\\pi2$",
         "r": "Swap the order in the division.",
         "m": "M1",
         "rules": [
          [
           "Dividing in polar form",
           "divide the lengths and subtract the angles",
           ""
          ]
         ],
         "y": "Multiplying complex numbers multiplies their lengths and adds their angles, so dividing undoes both."
        },
        {
         "w": "$-\\dfrac12 i$",
         "r": "Write the number.",
         "m": "A1"
        },
        {
         "k": "Its product with $2i$ is one."
        }
       ],
       "ans": "$-\\dfrac12 i$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "The difference quotient",
   "skills": "P.5",
   "topic": "Average rates with h",
   "uses": [],
   "goal": "Simplify $\\dfrac{f(x + h) - f(x)}{h}$ and use it to describe how a function changes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p4-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $f(x) = x^2$, the difference quotient simplifies to",
     "opts": [
      {
       "t": "$2x + h$",
       "fb": "$(x + h)^2 - x^2 = 2xh + h^2$.",
       "ok": true
      },
      {
       "t": "$2x$",
       "fb": "The $h$ does not vanish while $h \\ne 0$.",
       "ok": false,
       "y": "Let $h$ be zero too early."
      },
      {
       "t": "$2x + h^2$",
       "fb": "Divide every term by $h$.",
       "ok": false,
       "y": "Divided one term only."
      },
      {
       "t": "$h$",
       "fb": "The cross term is missing.",
       "ok": false,
       "y": "Squared each term separately."
      }
     ],
     "sol": [
      {
       "p": "Expand first, then cancel one factor of $h$."
      },
      {
       "f": "[[plot -1 4 -1 11 | fn x^2 | seg 1,1 3,9 -- | guide 1,1 3,1 | guide 3,1 3,9 | pt 1,1 nw (x, x²) | pt 3,9 nw (x + h, (x + h)²) | tag 2,1 s h | step 1 2]]",
       "c": "The difference quotient is the slope of the line through the two points."
      },
      {
       "w": "$\\dfrac{2xh + h^2}{h} = 2x + h$",
       "r": "Cancel the common factor.",
       "rules": [
        [
         "Difference quotient",
         "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
         ""
        ]
       ],
       "y": "It is the slope of the line through two points of the graph that are $h$ apart."
      },
      {
       "k": "With $x = 1$ and $h = 1$ the slope between $(1,1)$ and $(2,4)$ is three."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $f(x) = 3x - 5$, what is the difference quotient?",
     "opts": [
      {
       "t": "$3$",
       "fb": "A line has constant slope.",
       "ok": true
      },
      {
       "t": "$3 - \\dfrac{10}{h}$",
       "fb": "The $-5$ terms cancel.",
       "ok": false,
       "y": "Added the constants."
      },
      {
       "t": "$3h$",
       "fb": "The $h$ cancels.",
       "ok": false,
       "y": "Did not divide by $h$."
      },
      {
       "t": "$3x - 5$",
       "fb": "That is the function.",
       "ok": false,
       "y": "Gave $f(x)$."
      }
     ],
     "sol": [
      {
       "p": "Watch the signs when subtracting $f(x)$."
      },
      {
       "f": "[[plot -1 5 -7 9 | line 3,-5 | guide 1,-2 3,-2 | guide 3,-2 3,4 | dots 1,-2 3,4 | tag 2,-2 s h | tag 3,1 e 3h | step 1 2]]",
       "c": "On a line the slope is the same between any two points."
      },
      {
       "w": "$\\dfrac{3x + 3h - 5 - 3x + 5}{h} = 3$",
       "r": "Expand and cancel.",
       "rules": [
        [
         "Difference quotient",
         "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
         ""
        ]
       ],
       "y": "It is the slope of the line through two points of the graph that are $h$ apart."
      },
      {
       "k": "The answer is the gradient of the line."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find $f(x + h)$ when $f(x) = x^2 - x$, you should",
     "opts": [
      {
       "t": "Replace only the first $x$",
       "fb": "Both occurrences change.",
       "ok": false,
       "y": "Replaced one $x$."
      },
      {
       "t": "Add $h$ to the whole expression",
       "fb": "That gives $f(x) + h$.",
       "ok": false,
       "y": "Added $h$ to the output."
      },
      {
       "t": "Multiply $f(x)$ by $h$",
       "fb": "The input changes, not the output.",
       "ok": false,
       "y": "Scaled the function."
      },
      {
       "t": "Replace every $x$ with $x + h$",
       "fb": "Then expand.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The new input goes wherever the old one stood."
      },
      {
       "w": "$(x + h)^2 - (x + h)$",
       "r": "Substitute the whole input.",
       "rules": [
        [
         "Difference quotient",
         "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
         ""
        ]
       ],
       "y": "It is the slope of the line through two points of the graph that are $h$ apart."
      },
      {
       "k": "Setting $h = 0$ gives back $x^2 - x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For $f(x) = \\dfrac1x$, the difference quotient equals",
     "opts": [
      {
       "t": "$-\\dfrac{1}{h}$",
       "fb": "There is a common denominator.",
       "ok": false,
       "y": "Skipped the subtraction."
      },
      {
       "t": "$-\\dfrac{1}{x(x + h)}$",
       "fb": "Combine the fractions, then cancel $h$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{x(x + h)}$",
       "fb": "The numerator is $-h$.",
       "ok": false,
       "y": "Lost the minus sign."
      },
      {
       "t": "$\\dfrac1h$",
       "fb": "The fractions must be subtracted first.",
       "ok": false,
       "y": "Subtracted the denominators."
      }
     ],
     "sol": [
      {
       "p": "Join the two fractions with a common denominator."
      },
      {
       "w": "$\\dfrac{x - (x + h)}{h\\,x(x + h)} = -\\dfrac{1}{x(x + h)}$",
       "r": "Combine and cancel.",
       "rules": [
        [
         "Difference quotient",
         "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
         ""
        ]
       ],
       "y": "It is the slope of the line through two points of the graph that are $h$ apart."
      },
      {
       "k": "A falling curve has a negative quotient."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "For $f(x) = x^2$, the difference quotient at $x = 2$ with $h = 0.1$ is",
     "opts": [
      {
       "t": "$4$",
       "fb": "That is the limit, not this value.",
       "ok": false,
       "y": "Ignored $h$."
      },
      {
       "t": "$4.01$",
       "fb": "The $h$ is added once.",
       "ok": false,
       "y": "Squared $h$."
      },
      {
       "t": "$4.1$",
       "fb": "$2(2) + 0.1$.",
       "ok": true
      },
      {
       "t": "$0.41$",
       "fb": "Divide by $h$.",
       "ok": false,
       "y": "Gave the change in $f$."
      }
     ],
     "sol": [
      {
       "p": "Put the numbers into $2x + h$."
      },
      {
       "w": "$2(2) + 0.1 = 4.1$",
       "r": "Evaluate the simplified form.",
       "rules": [
        [
         "Difference quotient",
         "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
         ""
        ]
       ],
       "y": "It is the slope of the line through two points of the graph that are $h$ apart."
      },
      {
       "k": "The change in $f$ is $4.41 - 4 = 0.41$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p4-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A line and a parabola",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the difference quotient of $f(x) = 4x + 7$.",
       "sol": [
        {
         "p": "Expand the new input and subtract."
        },
        {
         "w": "$\\dfrac{4(x + h) + 7 - (4x + 7)}{h}$",
         "r": "Put in the new input.",
         "m": "M1",
         "rules": [
          [
           "Difference quotient",
           "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
           ""
          ]
         ],
         "y": "It is the slope of the line through two points of the graph that are $h$ apart."
        },
        {
         "w": "$= \\dfrac{4h}{h} = 4$",
         "r": "Cancel.",
         "m": "A1"
        },
        {
         "k": "The slope of the line is four."
        }
       ],
       "ans": "$4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the difference quotient of $g(x) = x^2 + 3x$.",
       "sol": [
        {
         "p": "Expand the square and watch every sign."
        },
        {
         "w": "$g(x + h) = x^2 + 2xh + h^2 + 3x + 3h$",
         "r": "Expand the new input.",
         "m": "M1"
        },
        {
         "w": "$g(x + h) - g(x) = 2xh + h^2 + 3h$",
         "r": "Subtract the old value.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{2xh + h^2 + 3h}{h} = 2x + h + 3$",
         "r": "Divide by $h$.",
         "m": "A1",
         "rules": [
          [
           "Difference quotient",
           "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
           ""
          ]
         ],
         "y": "It is the slope of the line through two points of the graph that are $h$ apart."
        },
        {
         "k": "At $x = 0$ the quotient is $h + 3$, matching $g(h)/h$."
        }
       ],
       "ans": "$2x + h + 3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Toward a slope",
     "stem": "Let $f(x) = 2x^2 - 5x + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify the difference quotient.",
       "sol": [
        {
         "p": "Substitute, subtract, then cancel."
        },
        {
         "w": "$f(x + h) = 2x^2 + 4xh + 2h^2 - 5x - 5h + 1$",
         "r": "Expand the new input.",
         "m": "M1"
        },
        {
         "w": "$f(x + h) - f(x) = 4xh + 2h^2 - 5h$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "w": "$4x + 2h - 5$",
         "r": "Cancel one $h$.",
         "m": "A1",
         "rules": [
          [
           "Difference quotient",
           "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
           ""
          ]
         ],
         "y": "It is the slope of the line through two points of the graph that are $h$ apart."
        },
        {
         "k": "With $h$ tiny this is close to $4x - 5$."
        }
       ],
       "ans": "$4x + 2h - 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does the quotient approach at $x = 3$ as $h \\to 0$, and what does it mean?",
       "sol": [
        {
         "p": "Let the small change vanish."
        },
        {
         "w": "$4(3) - 5 = 7$",
         "r": "Set $h$ to zero in the simplified form.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 5 -6 16 | fn 2*x^2-5*x+1 | dash 7,-17 | pt 3,4 se (3, 4) | step 1 2]]",
         "c": "As $h$ gets small, the line through the two points turns into the dashed line at $x = 3$."
        },
        {
         "w": "It is the rate of change of $f$ at $x = 3$",
         "r": "State the meaning.",
         "m": "R1"
        },
        {
         "k": "From $x = 3$ to $x = 3.001$ the average rate is close to seven."
        }
       ],
       "ans": "$7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p4-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A rational function",
     "stem": "Let $f(x) = \\dfrac{5}{x + 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{f(x + h) - f(x)}{h}$.",
       "sol": [
        {
         "p": "Combine the two fractions before dividing by $h$."
        },
        {
         "w": "$f(x + h) - f(x) = \\dfrac{5}{x + h + 2} - \\dfrac{5}{x + 2}$",
         "r": "Set up the difference.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{5(x + 2) - 5(x + h + 2)}{(x + 2)(x + h + 2)}$",
         "r": "Use a common denominator.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{-5h}{(x + 2)(x + h + 2)}$",
         "r": "Simplify the top.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{-5}{(x + 2)(x + h + 2)}$",
         "r": "Divide by $h$.",
         "m": "A1",
         "rules": [
          [
           "Difference quotient",
           "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
           ""
          ]
         ],
         "y": "It is the slope of the line through two points of the graph that are $h$ apart."
        },
        {
         "k": "At $x = 0$, $h = 1$ both forms give $-\\tfrac56$."
        }
       ],
       "ans": "$\\dfrac{-5}{(x + 2)(x + h + 2)}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Why is the quotient negative for $x > -2$ and small $h > 0$?",
       "sol": [
        {
         "p": "Think about the signs of the factors."
        },
        {
         "f": "[[plot -3 7 -1 8 | fn 5/(x+2) ; -1.375 7 | vd -2 | seg 0,2.5 3,1 -- | guide 0,1 0,2.5 | guide 0,1 3,1 | dots 0,2.5 3,1 | tag 1.5,1 s h]]",
         "c": "The curve falls, so the line between any two points of this branch falls."
        },
        {
         "w": "Both factors in the denominator are positive",
         "r": "The inputs are above $-2$.",
         "m": "M1"
        },
        {
         "w": "So the quotient is negative, and $f$ is decreasing",
         "r": "Link to the graph.",
         "m": "R1",
         "rules": [
          [
           "Increasing and decreasing",
           "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
           ""
          ]
         ],
         "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
        },
        {
         "k": "As $x$ grows, five over a larger number shrinks."
        }
       ],
       "ans": "$f$ is decreasing"
      }
     ],
     "marks": 6
    },
    {
     "id": "p4-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A square root",
     "stem": "Let $f(x) = \\sqrt{x}$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Show that the difference quotient equals $\\dfrac{1}{\\sqrt{x + h} + \\sqrt{x}}$.",
       "sol": [
        {
         "p": "Multiply by the conjugate to clear the roots on top."
        },
        {
         "w": "$\\dfrac{\\sqrt{x + h} - \\sqrt x}{h}$",
         "r": "Write the quotient.",
         "m": "M1",
         "rules": [
          [
           "Difference quotient",
           "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
           ""
          ]
         ],
         "y": "It is the slope of the line through two points of the graph that are $h$ apart."
        },
        {
         "w": "$\\dfrac{(x + h) - x}{h\\left(\\sqrt{x + h} + \\sqrt x\\right)}$",
         "r": "Multiply top and bottom by the conjugate.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing with a conjugate",
           "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
           ""
          ]
         ],
         "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
        },
        {
         "w": "$= \\dfrac{h}{h\\left(\\sqrt{x + h} + \\sqrt x\\right)}$",
         "r": "Simplify the top.",
         "m": "A1"
        },
        {
         "w": "$= \\dfrac{1}{\\sqrt{x + h} + \\sqrt x}$",
         "r": "Cancel $h$.",
         "m": "R1"
        },
        {
         "k": "Nine and sixteen have neat roots, and each side comes to one seventh."
        }
       ],
       "ans": "Shown"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Estimate the slope of $f$ at $x = 4$ using $h = 0.01$, then give the exact limit.",
       "sol": [
        {
         "p": "Use the simplified form in both cases."
        },
        {
         "w": "$\\dfrac{1}{\\sqrt{4.01} + 2} \\approx 0.2498$",
         "r": "Evaluate with the small change.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -1 4 | fn sqrt(x) ; 0 9 | dash 0.25,1 | pt 4,2 se (4, 2)]]",
         "c": "The dashed line shows the slope of the curve at $x = 4$."
        },
        {
         "w": "As $h \\to 0$ it tends to $\\dfrac{1}{2 + 2}$",
         "r": "Let the change vanish.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac14$",
         "r": "Collect the like terms.",
         "m": "A1"
        },
        {
         "k": "The estimate is very close to the exact value."
        }
       ],
       "ans": "$\\approx 0.2498$; $\\dfrac14$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "p4-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A triangle has sides $3$ and $5$ with an angle of $120^\\circ$ between them. What is the third side?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$8$",
     "fb": "Sides do not add directly.",
     "ok": false,
     "y": "Added the two sides."
    },
    {
     "t": "$7$",
     "fb": "$9 + 25 + 15 = 49$.",
     "ok": true
    },
    {
     "t": "$\\sqrt{19}$",
     "fb": "The cosine of $120^\\circ$ is negative, so the term is added.",
     "ok": false,
     "y": "Lost the sign of the cosine."
    },
    {
     "t": "$\\sqrt{34}$",
     "fb": "The angle is not $90^\\circ$.",
     "ok": false,
     "y": "Ignored the cosine term."
    }
   ],
   "sol": [
    {
     "p": "Use the cosine relation and watch the sign."
    },
    {
     "f": "[[geo auto 250 150 | poly 0,0 5,0 -1.5,2.598 | side 5,0 0,0 5 | side 0,0 -1.5,2.598 3 | side -1.5,2.598 5,0 ? | ang 0,0 5,0 -1.5,2.598 120°]]",
     "c": "The angle is more than $90^\\circ$, so its cosine is negative and the third side is long."
    },
    {
     "w": "$9 + 25 - 2(3)(5)\\left(-\\dfrac12\\right) = 49$",
     "r": "Put the values in.",
     "rules": [
      [
       "Law of cosines",
       "$c^2 = a^2 + b^2 - 2ab\\cos C$",
       ""
      ]
     ],
     "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
    },
    {
     "k": "An obtuse angle gives a side longer than for a right angle."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "p4-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "A force of $20$ N acts at $60^\\circ$ above the horizontal. What is its horizontal component?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$10$ N",
     "fb": "$20\\cos 60^\\circ$.",
     "ok": true
    },
    {
     "t": "$40$ N",
     "fb": "A component cannot exceed the force.",
     "ok": false,
     "y": "Divided by the cosine."
    },
    {
     "t": "$10\\sqrt3$ N",
     "fb": "That is the vertical part.",
     "ok": false,
     "y": "Used sine."
    },
    {
     "t": "$20$ N",
     "fb": "Only part of the force is horizontal.",
     "ok": false,
     "y": "Kept the whole force."
    }
   ],
   "sol": [
    {
     "p": "The horizontal part uses cosine."
    },
    {
     "f": "[[geo auto 250 190 | arr -3,0 13.5,0 | arr 0,-4.33 0,23.382 | arr 0,0 10,17.32 | dash 10,17.32 10,0 | ang 0,0 10,0 10,17.32 60° | tag 10,17.32 e 20 N | tag 5,0 s ?]]",
     "c": "The horizontal component is next to the angle, so use cosine."
    },
    {
     "w": "$20\\cos 60^\\circ = 10$",
     "r": "Multiply the size by the cosine.",
     "rules": [
      [
       "Vector components",
       "a vector of length $r$ in direction $\\theta$ is $\\langle r\\cos\\theta, r\\sin\\theta\\rangle$",
       ""
      ]
     ],
     "y": "The vector is the hypotenuse of a right triangle whose legs are the components."
    },
    {
     "k": "The part is smaller than the whole force."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p4-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is the decomposition of $\\dfrac{2}{(x - 1)(x + 1)}$?",
   "opts": [
    {
     "t": "$\\dfrac{1}{x - 1} + \\dfrac{1}{x + 1}$",
     "fb": "That gives $2x$ on top.",
     "ok": false,
     "y": "Used a plus sign."
    },
    {
     "t": "$\\dfrac{1}{x + 1} - \\dfrac{1}{x - 1}$",
     "fb": "That is the negative.",
     "ok": false,
     "y": "Reversed the order."
    },
    {
     "t": "$\\dfrac{1}{x - 1} - \\dfrac{1}{x + 1}$",
     "fb": "The numerators are $1$ and $-1$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{2}{x - 1} - \\dfrac{2}{x + 1}$",
     "fb": "That gives $4$ on top.",
     "ok": false,
     "y": "Doubled the constants."
    }
   ],
   "sol": [
    {
     "p": "Add the options back together."
    },
    {
     "w": "$\\dfrac{(x + 1) - (x - 1)}{(x - 1)(x + 1)} = \\dfrac{2}{(x - 1)(x + 1)}$",
     "r": "Combine the fractions.",
     "rules": [
      [
       "Partial fractions",
       "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
       ""
      ]
     ],
     "y": "Adding the two simple fractions gives back the common denominator."
    },
    {
     "k": "At $x = 3$ both forms give one quarter."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p4-a-s-m4",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "What is $\\dfrac{10}{3 - i}$?",
   "opts": [
    {
     "t": "$10(3 + i)$",
     "fb": "Divide by the modulus squared.",
     "ok": false,
     "y": "Forgot the denominator."
    },
    {
     "t": "$\\dfrac{30 + 10i}{8}$",
     "fb": "The bottom is $9 + 1$.",
     "ok": false,
     "y": "Subtracted the squares."
    },
    {
     "t": "$3 + i$",
     "fb": "$\\dfrac{10(3 + i)}{10}$.",
     "ok": true
    },
    {
     "t": "$3 - i$",
     "fb": "The conjugate changes the sign.",
     "ok": false,
     "y": "Kept the sign."
    }
   ],
   "sol": [
    {
     "p": "Multiply by the conjugate."
    },
    {
     "w": "$\\dfrac{10(3 + i)}{9 + 1} = 3 + i$",
     "r": "Simplify the fraction.",
     "rules": [
      [
       "Dividing complex numbers",
       "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
       ""
      ]
     ],
     "y": "Multiplying by the conjugate makes the denominator real."
    },
    {
     "k": "The product of the answer and $3 - i$ is ten."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p4-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "For $f(x) = 5 - 2x$, the difference quotient is",
   "opts": [
    {
     "t": "$5 - 2x$",
     "fb": "That is the function.",
     "ok": false,
     "y": "Gave $f(x)$."
    },
    {
     "t": "$-2$",
     "fb": "The slope of the line.",
     "ok": true
    },
    {
     "t": "$2$",
     "fb": "The line falls.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "$-2h$",
     "fb": "The $h$ cancels.",
     "ok": false,
     "y": "Did not divide."
    }
   ],
   "sol": [
    {
     "p": "Subtract before dividing."
    },
    {
     "f": "[[plot -1 5 -5 7 | line -2,5 | guide 1,3 3,3 | guide 3,3 3,-1 | dots 1,3 3,-1 | tag 2,3 n h | tag 3,1 e −2h | step 1 2]]",
     "c": "On a line the slope is the same between any two points."
    },
    {
     "w": "$\\dfrac{-2h}{h} = -2$",
     "r": "Cancel the common factor.",
     "rules": [
      [
       "Difference quotient",
       "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
       ""
      ]
     ],
     "y": "It is the slope of the line through two points of the graph that are $h$ apart."
    },
    {
     "k": "A falling line has a negative quotient."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p4-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A field",
   "stem": "A triangular field has two sides of $90$ m and $120$ m with an angle of $75^\\circ$ between them.\n\n[[geo auto | poly 0,0 120,0 23.3,86.9 | side 120,0 0,0 120 m | side 0,0 23.3,86.9 90 m | side 23.3,86.9 120,0 c | ang 0,0 120,0 23.3,86.9 75°]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the length of the third side.",
     "sol": [
      {
       "p": "Use the cosine relation."
      },
      {
       "w": "$c^2 = 90^2 + 120^2 - 2(90)(120)\\cos 75^\\circ$, where $c$ is the third side",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$c^2 \\approx 16909$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$c \\approx 130$ m",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "The side lies between $30$ and $210$."
      }
     ],
     "ans": "$130$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area.",
     "sol": [
      {
       "p": "Two sides and their angle."
      },
      {
       "w": "$\\dfrac12(90)(120)\\sin 75^\\circ$",
       "r": "Set up the area.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         ""
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\approx 5216$ m$^2$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Half of $90 \\times 120$ is $5400$, and the sine is just below one."
      }
     ],
     "ans": "$5216$ m$^2$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "p4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A hiker",
   "stem": "A hiker walks $5$ km due east and then $3$ km on a bearing of $060^\\circ$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the displacement vector, with east and north components.",
     "sol": [
      {
       "p": "Add the two legs as vectors."
      },
      {
       "f": "[[geo auto 300 170 | arr 0,0 5,0 | arr 5,0 7.598,1.5 | north 5,0 1.5 | bear 5,0 60 060° | dash 7.598,1.5 7.598,0 | dash 5,0 7.598,0 | side 5,0 0,0 5 km | side 7.598,1.5 5,0 3 km]]",
       "c": "The bearing is measured from north, so the east part of the second leg uses sine."
      },
      {
       "w": "First leg $\\langle 5, 0\\rangle$ and second $\\langle 3\\sin 60^\\circ, 3\\cos 60^\\circ\\rangle$",
       "r": "A bearing is measured from north.",
       "m": "M1",
       "rules": [
        [
         "Vector components",
         "a vector of length $r$ in direction $\\theta$ is $\\langle r\\cos\\theta, r\\sin\\theta\\rangle$",
         ""
        ]
       ],
       "y": "The vector is the hypotenuse of a right triangle whose legs are the components."
      },
      {
       "w": "$\\approx \\langle 5, 0\\rangle + \\langle 2.598, 1.5\\rangle$",
       "r": "Evaluate the second leg.",
       "m": "A1"
      },
      {
       "w": "$\\langle 7.60, 1.5\\rangle$",
       "r": "Add the parts.",
       "m": "A1",
       "rules": [
        [
         "Vector addition",
         "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
         ""
        ]
       ],
       "y": "Following one arrow and then the other adds the steps in each direction."
      },
      {
       "k": "The walk ends east and a little north."
      }
     ],
     "ans": "$\\langle 7.60, 1.5\\rangle$ km"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How far is the hiker from the start?",
     "sol": [
      {
       "p": "Find the length of the displacement."
      },
      {
       "f": "[[geo auto 300 150 | poly 0,0 7.598,0 7.598,1.5 | rt 7.598,0 0,0 7.598,1.5 | side 7.598,0 0,0 7.60 | side 7.598,1.5 7.598,0 1.5 | side 0,0 7.598,1.5 ?]]",
       "c": "The distance is the hypotenuse of the east and north parts."
      },
      {
       "w": "$\\sqrt{7.598^2 + 1.5^2}$",
       "r": "Use both parts.",
       "m": "M1",
       "rules": [
        [
         "Vector magnitude",
         "$|\\langle a, b\\rangle| = \\sqrt{a^2 + b^2}$",
         ""
        ]
       ],
       "y": "The two components are the legs of a right triangle."
      },
      {
       "w": "$\\approx 7.74$ km",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "It is less than the $8$ km walked."
      }
     ],
     "ans": "$7.74$ km"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Split and use",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Decompose $\\dfrac{x + 11}{(x - 1)(x + 2)}$.",
     "sol": [
      {
       "p": "Clear denominators and use the roots."
      },
      {
       "w": "$x + 11 = A(x + 2) + B(x - 1)$ for constants $A$ and $B$",
       "r": "Multiply through.",
       "m": "M1",
       "rules": [
        [
         "Partial fractions",
         "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
         ""
        ]
       ],
       "y": "Adding the two simple fractions gives back the common denominator."
      },
      {
       "w": "$x = 1$ gives $12 = 3A$, so $A = 4$",
       "r": "Use the first root.",
       "m": "A1"
      },
      {
       "w": "$x = -2$ gives $9 = -3B$, so $B = -3$",
       "r": "Use the second root.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{4}{x - 1} - \\dfrac{3}{x + 2}$",
       "r": "Assemble.",
       "m": "A1"
      },
      {
       "k": "At $x = 0$ both sides equal $-5.5$."
      }
     ],
     "ans": "$\\dfrac{4}{x - 1} - \\dfrac{3}{x + 2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $x$ is the expression undefined, and what are the asymptotes?",
     "sol": [
      {
       "p": "Set each denominator to zero."
      },
      {
       "w": "$x = 1$ and $x = -2$",
       "r": "Zeros of the factors.",
       "m": "A1"
      },
      {
       "w": "Vertical asymptotes there and $y = 0$",
       "r": "The fractions fade far out.",
       "m": "A1",
       "rules": [
        [
         "Vertical asymptote",
         "a factor of the denominator that does not cancel gives a vertical asymptote where it is $0$",
         ""
        ]
       ],
       "y": "Near that input the bottom is tiny and the top is not, so the quotient is huge."
      },
      {
       "k": "The numerator is not zero at either point."
      }
     ],
     "ans": "$x = 1$, $x = -2$, $y = 0$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A quotient of complex numbers",
   "stem": "Let $w = \\dfrac{6 - 8i}{1 - 3i}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $w$ in standard form.",
     "sol": [
      {
       "p": "Use the conjugate of the bottom."
      },
      {
       "w": "$w = \\dfrac{(6 - 8i)(1 + 3i)}{10}$",
       "r": "Multiply by the conjugate.",
       "m": "M1",
       "rules": [
        [
         "Dividing complex numbers",
         "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
         ""
        ]
       ],
       "y": "Multiplying by the conjugate makes the denominator real."
      },
      {
       "w": "$= \\dfrac{30 + 10i}{10}$",
       "r": "Multiply out the brackets.",
       "m": "M1"
      },
      {
       "w": "$= 3 + i$",
       "r": "Divide the top by the bottom.",
       "m": "A1"
      },
      {
       "k": "The product of the answer and $1 - 3i$ is $6 - 8i$."
      }
     ],
     "ans": "$3 + i$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $|w|$.",
     "sol": [
      {
       "p": "Length of a complex number."
      },
      {
       "w": "$\\sqrt{9 + 1}$",
       "r": "Square the parts.",
       "m": "M1"
      },
      {
       "w": "$= \\sqrt{10}$",
       "r": "Collect the like terms.",
       "m": "A1"
      },
      {
       "k": "It matches $\\tfrac{10}{\\sqrt{10}}$."
      }
     ],
     "ans": "$\\sqrt{10}$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A quadratic quotient",
   "stem": "Let $f(x) = 3x^2 - x$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Simplify $\\dfrac{f(x + h) - f(x)}{h}$.",
     "sol": [
      {
       "p": "Expand, subtract, then cancel."
      },
      {
       "w": "$f(x + h) = 3x^2 + 6xh + 3h^2 - x - h$",
       "r": "Expand the new input.",
       "m": "M1"
      },
      {
       "w": "$f(x + h) - f(x) = 6xh + 3h^2 - h$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{6xh + 3h^2 - h}{h}$",
       "r": "Form the quotient.",
       "m": "M1"
      },
      {
       "w": "$= 6x + 3h - 1$",
       "r": "Cancel $h$.",
       "m": "A1",
       "rules": [
        [
         "Difference quotient",
         "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
         ""
        ]
       ],
       "y": "It is the slope of the line through two points of the graph that are $h$ apart."
      },
      {
       "k": "For small $h$ it is near $6x - 1$."
      }
     ],
     "ans": "$6x + 3h - 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the average rate of change from $x = 2$ to $x = 2.5$.",
     "sol": [
      {
       "p": "Put the values into the simplified form."
      },
      {
       "w": "$h = 0.5$ and $x = 2$",
       "r": "Identify the values.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 3.4 -3 24 | fn 3*x^2-x | seg 2,10 2.5,16.25 -- | guide 2,10 2.5,10 | guide 2.5,10 2.5,16.25 | pt 2,10 nw (2, 10) | pt 2.5,16.25 nw (2.5, 16.25) | tag 2.25,10 s h | step 1 4]]",
       "c": "The two inputs are $h = 0.5$ apart."
      },
      {
       "w": "$6(2) + 3(0.5) - 1 = 12.5$",
       "r": "Work out the value.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         ""
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "Directly, $(16.25 - 10)$ divided by $0.5$ is also $12.5$."
      }
     ],
     "ans": "$12.5$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p4-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A sailing course",
   "stem": "A boat sails $8$ km due north, then turns and sails $6$ km on a bearing of $135^\\circ$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the angle inside the triangle at the turn and the distance back to the start.",
     "sol": [
      {
       "p": "The turn leaves an angle between the legs."
      },
      {
       "f": "[[geo auto 210 260 | poly 0,0 4.243,3.757 0,8 | north 0,8 2 | bear 0,8 135 135° | ang 0,8 0,0 4.243,3.757 ? | side 0,0 0,8 8 km | side 0,8 4.243,3.757 6 km | side 4.243,3.757 0,0 d | tag 0,0 s start]]",
       "c": "The inside angle and $135^\\circ$ make a straight line."
      },
      {
       "w": "The angle at the turn is $45^\\circ$",
       "r": "The new bearing is $45^\\circ$ short of reversing.",
       "m": "M1"
      },
      {
       "w": "Let $d$ be the distance: $d^2 = 64 + 36 - 96\\cos 45^\\circ$",
       "r": "Use the cosine relation.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$d \\approx 5.67$ km",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The distance is less than $8$."
      }
     ],
     "ans": "$5.67$ km"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the displacement vector of the boat from its start.",
     "sol": [
      {
       "p": "Add the two legs in components."
      },
      {
       "w": "$\\langle 0, 8\\rangle + \\langle 6\\sin 135^\\circ, 6\\cos 135^\\circ\\rangle$",
       "r": "Write both legs.",
       "m": "M1",
       "rules": [
        [
         "Vector components",
         "a vector of length $r$ in direction $\\theta$ is $\\langle r\\cos\\theta, r\\sin\\theta\\rangle$",
         ""
        ]
       ],
       "y": "The vector is the hypotenuse of a right triangle whose legs are the components."
      },
      {
       "w": "East part $6\\sin 135^\\circ \\approx 4.243$",
       "r": "Evaluate the sideways part.",
       "m": "A1"
      },
      {
       "w": "North part $8 + 6\\cos 135^\\circ \\approx 3.757$, giving $\\langle 4.243, 3.757\\rangle$",
       "r": "Add the upward parts.",
       "m": "A1",
       "rules": [
        [
         "Vector addition",
         "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
         ""
        ]
       ],
       "y": "Following one arrow and then the other adds the steps in each direction."
      },
      {
       "k": "Its length is $5.67$, as before."
      }
     ],
     "ans": "$\\langle 4.24, 3.76\\rangle$"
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
   "id": "p4-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A fraction and its slope",
   "stem": "Let $f(x) = \\dfrac{1}{x(x + 1)}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Decompose $f$ into partial fractions.",
     "sol": [
      {
       "p": "Each linear factor gets a fraction."
      },
      {
       "w": "$1 = A(x + 1) + Bx$ for constants $A$ and $B$",
       "r": "Clear the denominators.",
       "m": "M1",
       "rules": [
        [
         "Partial fractions",
         "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
         ""
        ]
       ],
       "y": "Adding the two simple fractions gives back the common denominator."
      },
      {
       "w": "$A = 1$ and $B = -1$",
       "r": "Use the roots.",
       "m": "A1"
      },
      {
       "w": "$f(x) = \\dfrac1x - \\dfrac{1}{x + 1}$",
       "r": "Assemble.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ this gives one half."
      }
     ],
     "ans": "$\\dfrac1x - \\dfrac1{x+1}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Hence evaluate $f(1) + f(2) + f(3)$.",
     "sol": [
      {
       "p": "The split terms cancel in a chain."
      },
      {
       "w": "$\\left(1 - \\dfrac12\\right) + \\left(\\dfrac12 - \\dfrac13\\right) + \\left(\\dfrac13 - \\dfrac14\\right)$",
       "r": "Write each value in split form.",
       "m": "M1"
      },
      {
       "w": "The middle terms cancel",
       "r": "Each cancels with the next.",
       "m": "R1"
      },
      {
       "w": "$= \\dfrac34$",
       "r": "Only the ends remain.",
       "m": "A1"
      },
      {
       "k": "Adding $\\tfrac12 + \\tfrac16 + \\tfrac1{12}$ gives the same."
      }
     ],
     "ans": "$\\dfrac34$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the average rate of change of $f$ on $[1, 2]$.",
     "sol": [
      {
       "p": "Use the two values."
      },
      {
       "w": "$f(1) = \\dfrac12$ and $f(2) = \\dfrac16$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{1/6 - 1/2}{2 - 1}$",
       "r": "Set up change in output over change in input.",
       "m": "A1"
      },
      {
       "w": "$= -\\dfrac13$",
       "r": "Simplify the fraction.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 1$, $q = 2$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The function falls between these inputs."
      }
     ],
     "ans": "$-\\dfrac13$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    5
   ],
   "calc": false
  },
  {
   "id": "p4-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Complex numbers as arrows",
   "stem": "Let $z = 3 + 3i$ and $w = 1 + i$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\dfrac{z}{w}$.",
     "sol": [
      {
       "p": "One number is a multiple of the other."
      },
      {
       "w": "$\\dfrac{(3 + 3i)(1 - i)}{2}$",
       "r": "Multiply by the conjugate.",
       "m": "M1",
       "rules": [
        [
         "Dividing complex numbers",
         "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
         ""
        ]
       ],
       "y": "Multiplying by the conjugate makes the denominator real."
      },
      {
       "w": "$= 3$",
       "r": "Collect the like terms.",
       "m": "A1"
      },
      {
       "k": "$3w$ equals $z$."
      }
     ],
     "ans": "$3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Treat $z$ and $w$ as vectors and find the angle between them.",
     "sol": [
      {
       "p": "Use the dot product."
      },
      {
       "w": "$\\vec z = \\langle 3, 3\\rangle$ and $\\vec w = \\langle 1, 1\\rangle$ with dot product $6$",
       "r": "Multiply matching parts.",
       "m": "M1",
       "rules": [
        [
         "Dot product",
         "$\\langle a, b\\rangle\\cdot\\langle c, d\\rangle = ac + bd = |\\vec u|\\,|\\vec v|\\cos\\theta$",
         ""
        ]
       ],
       "y": "It measures how far the two arrows point the same way, so $0$ means they are perpendicular."
      },
      {
       "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 3,3 | dot 3,3 | tag 3,3 ne z | arr 0,0 1,1 | dot 1,1 | tag 1,1 se w]]",
       "c": "Both arrows point the same way."
      },
      {
       "w": "$\\cos\\theta = \\dfrac{6}{\\sqrt{18}\\sqrt2} = 1$, where $\\theta$ is the angle",
       "r": "Divide by the lengths.",
       "m": "A1"
      },
      {
       "w": "$\\theta = 0^\\circ$, so they are parallel",
       "r": "State the result.",
       "m": "A1"
      },
      {
       "k": "One is three times the other."
      }
     ],
     "ans": "$0^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Write $z$ in polar form and use it to find $z^2$.",
     "sol": [
      {
       "p": "Lengths multiply and angles add."
      },
      {
       "w": "$z = 3\\sqrt2\\left(\\cos\\dfrac\\pi4 + i\\sin\\dfrac\\pi4\\right)$",
       "r": "Modulus and argument.",
       "m": "M1",
       "rules": [
        [
         "Polar conversion",
         "$x = r\\cos\\theta$, $y = r\\sin\\theta$, $r^2 = x^2 + y^2$, $\\tan\\theta = \\dfrac{y}{x}$",
         ""
        ]
       ],
       "y": "The point is $r$ away from the origin in the direction $\\theta$."
      },
      {
       "w": "$z^2 = 18\\left(\\cos\\dfrac\\pi2 + i\\sin\\dfrac\\pi2\\right)$",
       "r": "Square the length and double the angle.",
       "m": "A1"
      },
      {
       "w": "$= 18i$",
       "r": "Write it in standard form.",
       "m": "A1"
      },
      {
       "k": "Direct squaring of $3 + 3i$ gives $18i$."
      }
     ],
     "ans": "$18i$"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "p4-b-s-m1",
   "type": "mcq",
   "kind": "First step",
   "stem": "In triangle $PQR$, $P = 40^\\circ$, $Q = 75^\\circ$ and side $PQ = 12$. What should you find first to get side $QR$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "Angle $R$",
     "fb": "It is the angle opposite the known side.",
     "ok": true
    },
    {
     "t": "$\\cos P$ with the cosine relation",
     "fb": "Only one side is known.",
     "ok": false,
     "y": "Used two sides that are not known."
    },
    {
     "t": "The area",
     "fb": "The area needs two sides.",
     "ok": false,
     "y": "Chose an unrelated quantity."
    },
    {
     "t": "Side $PR$",
     "fb": "That needs angle $R$ too.",
     "ok": false,
     "y": "Skipped a step."
    }
   ],
   "sol": [
    {
     "p": "The sine relation needs a side with its opposite angle."
    },
    {
     "f": "[[geo auto 240 190 | poly 0,0 12,0 9.797,8.221 | side 12,0 0,0 12 | ang 0,0 12,0 9.797,8.221 40° | ang 12,0 9.797,8.221 0,0 75° | tag 0,0 w P | tag 12,0 e Q | tag 9.797,8.221 n R]]",
     "c": "The known side $PQ$ is across from $R$, so $R$ makes the first matched pair."
    },
    {
     "w": "$R = 180^\\circ - 40^\\circ - 75^\\circ = 65^\\circ$",
     "r": "Complete the angles first.",
     "rules": [
      [
       "Law of sines",
       "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
       ""
      ]
     ],
     "y": "Each ratio equals the diameter of the circle through the three corners."
    },
    {
     "k": "The three angles then add to a straight angle."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "p4-b-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the angle between $\\langle 4, 0\\rangle$ and $\\langle 3, 3\\rangle$?",
   "opts": [
    {
     "t": "$90^\\circ$",
     "fb": "The dot product is not zero.",
     "ok": false,
     "y": "Took them for perpendicular."
    },
    {
     "t": "$45^\\circ$",
     "fb": "$\\cos\\theta = \\dfrac{12}{4 \\cdot 3\\sqrt2}$.",
     "ok": true
    },
    {
     "t": "$30^\\circ$",
     "fb": "The second arrow has equal parts.",
     "ok": false,
     "y": "Misread the direction."
    },
    {
     "t": "$60^\\circ$",
     "fb": "Equal components give a half right angle.",
     "ok": false,
     "y": "Used the wrong special angle."
    }
   ],
   "sol": [
    {
     "p": "Use the dot product and the two lengths."
    },
    {
     "f": "[[geo auto 230 190 | arr -0.8,0 5,0 | arr 0,-0.8 0,3.8 | tag 5,0 e x | tag 0,3.8 n y | arr 0,0 4,0 | arr 0,0 3,3 | ang 0,0 4,0 3,3 θ | tag 3,3 ne ⟨3, 3⟩ | tag 3.4,0 s ⟨4, 0⟩]]",
     "c": "Let $\\theta$ be the angle between the arrows."
    },
    {
     "w": "$\\cos\\theta = \\dfrac{12}{4\\cdot 3\\sqrt2} = \\dfrac{\\sqrt2}{2}$, where $\\theta$ is the angle",
     "r": "Divide by the lengths.",
     "rules": [
      [
       "Dot product",
       "$\\langle a, b\\rangle\\cdot\\langle c, d\\rangle = ac + bd = |\\vec u|\\,|\\vec v|\\cos\\theta$",
       ""
      ]
     ],
     "y": "It measures how far the two arrows point the same way, so $0$ means they are perpendicular."
    },
    {
     "k": "The second arrow lies on the line $y = x$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p4-b-s-m3",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "If $\\dfrac{4}{(x - 1)(x + 3)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 3}$, what is $A + B$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "$A = 1$ and $B = -1$.",
     "ok": true
    },
    {
     "t": "$2$",
     "fb": "The constants have opposite signs.",
     "ok": false,
     "y": "Gave both a plus sign."
    },
    {
     "t": "$-2$",
     "fb": "The first constant is positive.",
     "ok": false,
     "y": "Made both negative."
    },
    {
     "t": "$4$",
     "fb": "That is the numerator.",
     "ok": false,
     "y": "Copied the top."
    }
   ],
   "sol": [
    {
     "p": "Find each constant with a root of its factor."
    },
    {
     "w": "$4 = A(x + 3) + B(x - 1)$ gives $A = 1$ and $B = -1$",
     "r": "Substitute each root.",
     "rules": [
      [
       "Partial fractions",
       "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
       ""
      ]
     ],
     "y": "Adding the two simple fractions gives back the common denominator."
    },
    {
     "k": "The $x$ terms must cancel, so the sum is zero."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p4-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which equals $\\dfrac{2i}{1 + i}$?",
   "opts": [
    {
     "t": "$1 + i$",
     "fb": "$\\dfrac{2i(1 - i)}{2}$.",
     "ok": true
    },
    {
     "t": "$i$",
     "fb": "The $1$ in the bottom matters.",
     "ok": false,
     "y": "Cancelled the $i$ only."
    },
    {
     "t": "$1 - i$",
     "fb": "$-2i^2 = +2$.",
     "ok": false,
     "y": "Made a sign slip."
    },
    {
     "t": "$2i$",
     "fb": "The bottom cannot be ignored.",
     "ok": false,
     "y": "Dropped the denominator."
    }
   ],
   "sol": [
    {
     "p": "Multiply by the conjugate of the bottom."
    },
    {
     "w": "$\\dfrac{2i(1 - i)}{1 + 1} = \\dfrac{2i + 2}{2}$",
     "r": "Expand the top.",
     "rules": [
      [
       "Dividing complex numbers",
       "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
       ""
      ]
     ],
     "y": "Multiplying by the conjugate makes the denominator real."
    },
    {
     "k": "The product $(1 + i)(1 + i)$ equals $2i$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p4-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "For $f(x) = x^2 + 1$, what is $f(x + h) - f(x)$?",
   "opts": [
    {
     "t": "$2xh + h^2$",
     "fb": "The constants cancel.",
     "ok": true
    },
    {
     "t": "$2x + h$",
     "fb": "That is after dividing by $h$.",
     "ok": false,
     "y": "Divided too early."
    },
    {
     "t": "$h^2$",
     "fb": "The cross term remains.",
     "ok": false,
     "y": "Squared the terms separately."
    },
    {
     "t": "$2xh + h^2 + 2$",
     "fb": "The $1$ is subtracted.",
     "ok": false,
     "y": "Added the constants."
    }
   ],
   "sol": [
    {
     "p": "Expand the new input, then subtract all of the old value."
    },
    {
     "w": "$(x + h)^2 + 1 - x^2 - 1 = 2xh + h^2$",
     "r": "Simplify the difference.",
     "rules": [
      [
       "Difference quotient",
       "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
       ""
      ]
     ],
     "y": "It is the slope of the line through two points of the graph that are $h$ apart."
    },
    {
     "k": "At $x = 1$, $h = 1$ the change is three."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p4-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A sail",
   "stem": "A triangular sail has sides $6$ m, $9$ m and $11$ m.\n\n[[geo auto | poly 0,0 9,0 -0.22,6 | side 9,0 0,0 9 m | side 0,0 -0.22,6 6 m | side -0.22,6 9,0 11 m | tag 0,0 sw C]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the angle opposite the $11$ m side.",
     "sol": [
      {
       "p": "The cosine relation gives an angle from three sides."
      },
      {
       "w": "$\\cos C = \\dfrac{6^2 + 9^2 - 11^2}{2(6)(9)}$, where $C$ faces the $11$ m side",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$\\cos C = -\\dfrac{1}{27}$",
       "r": "Reduce.",
       "m": "A1"
      },
      {
       "w": "$C \\approx 92.1^\\circ$",
       "r": "Inverse cosine.",
       "m": "A1"
      },
      {
       "k": "A slightly negative cosine is just past a right angle."
      }
     ],
     "ans": "$92.1^\\circ$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the area of the sail.",
     "sol": [
      {
       "p": "Use two sides and the angle found."
      },
      {
       "w": "$\\dfrac12(6)(9)\\sin 92.1^\\circ$",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Area from two sides and an angle",
         "$\\text{Area} = \\dfrac12 ab\\sin C$, where $C$ is the angle between sides $a$ and $b$",
         ""
        ]
       ],
       "y": "The height of the triangle is $b\\sin C$, so this is half of base times height."
      },
      {
       "w": "$\\approx 27.0$ m$^2$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "It is close to half of six times nine."
      }
     ],
     "ans": "$27.0$ m$^2$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "p4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A tow",
   "stem": "Two tugboats pull a barge with forces $\\langle 400, 150\\rangle$ and $\\langle 300, -250\\rangle$, in newtons.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the resultant and its magnitude.",
     "sol": [
      {
       "p": "Add components, then use Pythagoras."
      },
      {
       "f": "[[geo auto 320 170 | arr 0,0 4,1.5 | tag 2,0.75 nw ⟨400, 150⟩ | arr 4,1.5 7,-1 | tag 5.5,0.25 ne ⟨300, −250⟩ | arr 0,0 7,-1 | tag 3.5,-0.5 s resultant]]",
       "c": "Put the second force at the tip of the first. The resultant joins the start to the end."
      },
      {
       "w": "$\\langle 700, -100\\rangle$",
       "r": "Add matching parts.",
       "m": "A1",
       "rules": [
        [
         "Vector addition",
         "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
         ""
        ]
       ],
       "y": "Following one arrow and then the other adds the steps in each direction."
      },
      {
       "w": "$\\sqrt{700^2 + 100^2}$",
       "r": "Take the length.",
       "m": "M1",
       "rules": [
        [
         "Vector magnitude",
         "$|\\langle a, b\\rangle| = \\sqrt{a^2 + b^2}$",
         ""
        ]
       ],
       "y": "The two components are the legs of a right triangle."
      },
      {
       "w": "$\\approx 707$ N",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "The resultant is longer than either single pull."
      }
     ],
     "ans": "$\\langle 700, -100\\rangle$; $707$ N"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the direction, measured from the positive $x$-axis.",
     "sol": [
      {
       "p": "The vector lies in quadrant IV."
      },
      {
       "f": "[[geo auto 320 120 | arr 0,0 7,-1 | dash 0,0 7,0 | dash 7,0 7,-1 | rt 7,0 0,0 7,-1 | tag 3.5,0 n 700 | tag 7,-0.5 e 100 | tag 2.2,0.02 s θ]]",
       "c": "The resultant points slightly below the $x$-axis, so the angle is negative."
      },
      {
       "w": "$\\tan\\theta = -\\dfrac{100}{700}$, where $\\theta$ is the direction",
       "r": "Ratio of parts.",
       "m": "M1",
       "rules": [
        [
         "Tangent ratio",
         "$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$",
         ""
        ]
       ],
       "y": "Tangent measures the steepness of a line at angle $\\theta$: rise over run. Every right triangle with that angle has the same steepness."
      },
      {
       "w": "$\\theta \\approx -8.1^\\circ$",
       "r": "Inverse tangent.",
       "m": "A1"
      },
      {
       "k": "A small negative angle means just below the axis."
      }
     ],
     "ans": "$-8.1^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A repeated root",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Decompose $\\dfrac{2x + 9}{(x + 3)^2}$.",
     "sol": [
      {
       "p": "Use each power of the factor."
      },
      {
       "w": "$\\dfrac{A}{x + 3} + \\dfrac{B}{(x + 3)^2}$ for constants $A$ and $B$",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Fractions with a repeated factor",
         "$\\dfrac{px + q}{(x - a)^2} = \\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2}$",
         ""
        ]
       ],
       "y": "Both powers of the factor can appear in the sum."
      },
      {
       "w": "$2x + 9 = A(x + 3) + B$",
       "r": "Clear fractions.",
       "m": "M1"
      },
      {
       "w": "$A = 2$",
       "r": "Compare the $x$ terms.",
       "m": "A1"
      },
      {
       "w": "$B = 3$",
       "r": "Use $x = -3$.",
       "m": "A1"
      },
      {
       "k": "The sum at $x = 0$ equals one."
      }
     ],
     "ans": "$\\dfrac{2}{x + 3} + \\dfrac{3}{(x + 3)^2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $\\dfrac{2x + 9}{(x + 3)^2} = 0$.",
     "sol": [
      {
       "p": "A fraction is zero when its top is zero."
      },
      {
       "w": "$2x + 9 = 0$",
       "r": "Set the numerator to zero.",
       "m": "M1",
       "rules": [
        [
         "Zero of a fraction",
         "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
         ""
        ]
       ],
       "y": "A fraction is $0$ only when there is nothing on top to share out."
      },
      {
       "w": "$x = -4.5$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "The bottom is not zero there."
      }
     ],
     "ans": "$x = -4.5$"
    }
   ],
   "marks": 6,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p4-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A circuit",
   "stem": "The current in a circuit is $I = \\dfrac{V}{Z}$, where $V = 26$ and $Z = 3 + 2i$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $I$ in standard form.",
     "sol": [
      {
       "p": "Divide using the conjugate."
      },
      {
       "w": "$I = \\dfrac{26(3 - 2i)}{13}$",
       "r": "Multiply by the conjugate.",
       "m": "M1",
       "rules": [
        [
         "Dividing complex numbers",
         "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
         ""
        ]
       ],
       "y": "Multiplying by the conjugate makes the denominator real."
      },
      {
       "w": "$= 2(3 - 2i)$",
       "r": "Simplify the fraction.",
       "m": "M1"
      },
      {
       "w": "$= 6 - 4i$",
       "r": "Multiply out the brackets.",
       "m": "A1"
      },
      {
       "k": "$I \\cdot Z$ returns $26$."
      }
     ],
     "ans": "$6 - 4i$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $|I|$.",
     "sol": [
      {
       "p": "Length of the answer."
      },
      {
       "f": "[[geo auto 230 230 | arr -8.1,0 8.1,0 | arr 0,-8.1 0,8.1 | tag 8.1,0 e Re | tag 0,8.1 n Im | arr 0,0 6,-4 | dot 6,-4 | tag 6,-4 se I | dash 6,0 6,-4 | tag 3,0 n 6 | tag 6,-2 e 4]]",
       "c": "The modulus is the hypotenuse."
      },
      {
       "w": "$\\sqrt{36 + 16}$",
       "r": "Square the parts.",
       "m": "M1"
      },
      {
       "w": "$= 2\\sqrt{13}$",
       "r": "Collect the like terms.",
       "m": "A1"
      },
      {
       "k": "This equals $26$ over the length of $Z$."
      }
     ],
     "ans": "$2\\sqrt{13}$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p4-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A cubic",
   "stem": "Let $f(x) = x^3 - x$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Show that $\\dfrac{f(x + h) - f(x)}{h} = 3x^2 + 3xh + h^2 - 1$.",
     "sol": [
      {
       "p": "Expand the cube, subtract, then cancel."
      },
      {
       "w": "$f(x + h) = x^3 + 3x^2h + 3xh^2 + h^3 - x - h$",
       "r": "Multiply out the brackets.",
       "m": "M1"
      },
      {
       "w": "$f(x + h) - f(x) = 3x^2h + 3xh^2 + h^3 - h$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{3x^2h + 3xh^2 + h^3 - h}{h}$",
       "r": "Divide by $h$.",
       "m": "M1"
      },
      {
       "w": "$= 3x^2 + 3xh + h^2 - 1$",
       "r": "Cancel.",
       "m": "A1",
       "rules": [
        [
         "Difference quotient",
         "$\\dfrac{f(x + h) - f(x)}{h}$ with $h \\ne 0$",
         ""
        ]
       ],
       "y": "It is the slope of the line through two points of the graph that are $h$ apart."
      },
      {
       "k": "Setting $x = 0$ gives $h^2 - 1$, which is $f(h)/h$."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the limit as $h \\to 0$ and the points where it is zero.",
     "sol": [
      {
       "p": "Set $h$ to zero and solve."
      },
      {
       "w": "The limit is $3x^2 - 1$",
       "r": "Let $h$ vanish.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 2 -2 2 | fn x^3-x | seg -1.1,0.385 -0.05,0.385 -- | seg 0.05,-0.385 1.1,-0.385 -- | dots -0.577,0.385 0.577,-0.385 | step 1 1]]",
       "c": "The curve is flat at the two turning points."
      },
      {
       "w": "$x = \\pm\\dfrac{1}{\\sqrt3}$",
       "r": "Solve $3x^2 - 1 = 0$.",
       "m": "A1"
      },
      {
       "k": "Both roots have the same size."
      }
     ],
     "ans": "$3x^2 - 1$; $x = \\pm\\dfrac{1}{\\sqrt3}$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p4-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Surveying a lake",
   "stem": "From point $O$, a surveyor measures $OA = 150$ m and $OB = 210$ m with $\\angle AOB = 64^\\circ$.\n\n[[geo auto | poly 0,0 210,0 65.8,134.8 | side 210,0 0,0 210 m | side 0,0 65.8,134.8 150 m | side 65.8,134.8 210,0 d | ang 0,0 210,0 65.8,134.8 64° | tag 0,0 sw O | tag 210,0 se B | tag 65.8,134.8 n A]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the distance $AB$ across the lake.",
     "sol": [
      {
       "p": "Use the cosine relation."
      },
      {
       "w": "Let $d$ be $AB$: $d^2 = 150^2 + 210^2 - 2(150)(210)\\cos 64^\\circ$",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Law of cosines",
         "$c^2 = a^2 + b^2 - 2ab\\cos C$",
         ""
        ]
       ],
       "y": "A height splits the triangle into right triangles, and the cosine term corrects for the angle not being $90^\\circ$."
      },
      {
       "w": "$d^2 \\approx 38983$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$d \\approx 197$ m",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "k": "The distance is less than $150 + 210$."
      }
     ],
     "ans": "$197$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find angle $OAB$.",
     "sol": [
      {
       "p": "Use the sine relation with the known side."
      },
      {
       "w": "$\\dfrac{\\sin A}{210} = \\dfrac{\\sin 64^\\circ}{197.4}$, where $A$ is angle $OAB$",
       "r": "Set up.",
       "m": "M1",
       "rules": [
        [
         "Law of sines",
         "$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$",
         ""
        ]
       ],
       "y": "Each ratio equals the diameter of the circle through the three corners."
      },
      {
       "w": "$\\sin A \\approx 0.956$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$A \\approx 73.0^\\circ$",
       "r": "Inverse sine; the obtuse value is not possible.",
       "m": "A1",
       "rules": [
        [
         "Ambiguous case",
         "$\\sin B = k < 1$ allows $B$ and $180^\\circ - B$; keep each one with $A + B < 180^\\circ$",
         ""
        ]
       ],
       "y": "Supplementary angles have the same sine."
      },
      {
       "k": "The sides $210$ and $197$ face angles of $73^\\circ$ and $64^\\circ$."
      }
     ],
     "ans": "$73.0^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Taking $O$ as the origin and $OB$ along the positive $x$-axis, find the vector $\\overrightarrow{BA}$.",
     "sol": [
      {
       "p": "Write each point as a vector and subtract."
      },
      {
       "f": "[[geo auto 300 180 | arr -20,0 245,0 | arr 0,-20 0,160 | tag 245,0 e x | tag 0,160 n y | seg 0,0 65.8,134.8 | arr 210,0 65.8,134.8 | ang 0,0 210,0 65.8,134.8 64° | side 0,0 65.8,134.8 150 | tag 0,0 sw O | tag 210,0 s B | tag 65.8,134.8 n A]]",
       "c": "The vector goes from $B$ to $A$, so it points left and up."
      },
      {
       "w": "$\\vec B = \\langle 210, 0\\rangle$ and $\\vec A = \\langle 150\\cos 64^\\circ, 150\\sin 64^\\circ\\rangle$",
       "r": "Resolve the lengths.",
       "m": "M1",
       "rules": [
        [
         "Vector components",
         "a vector of length $r$ in direction $\\theta$ is $\\langle r\\cos\\theta, r\\sin\\theta\\rangle$",
         ""
        ]
       ],
       "y": "The vector is the hypotenuse of a right triangle whose legs are the components."
      },
      {
       "w": "$\\vec A - \\vec B = \\langle 65.76 - 210, 134.82\\rangle$",
       "r": "Subtract the parts.",
       "m": "M1",
       "rules": [
        [
         "Vector addition",
         "$\\langle a, b\\rangle + \\langle c, d\\rangle = \\langle a + c, b + d\\rangle$ and $k\\langle a, b\\rangle = \\langle ka, kb\\rangle$",
         ""
        ]
       ],
       "y": "Following one arrow and then the other adds the steps in each direction."
      },
      {
       "w": "$\\approx \\langle -144.2, 134.8\\rangle$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Its length is about $197$, matching part (a)."
      }
     ],
     "ans": "$\\langle -144.2, 134.8\\rangle$"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    2
   ],
   "calc": true
  },
  {
   "id": "p4-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A rate from a split",
   "stem": "Let $g(x) = \\dfrac{3}{x^2 + 3x}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Decompose $g$.",
     "sol": [
      {
       "p": "Factor the bottom first."
      },
      {
       "w": "$x^2 + 3x = x(x + 3)$",
       "r": "Take out $x$.",
       "m": "M1"
      },
      {
       "w": "$3 = A(x + 3) + Bx$ for constants $A$ and $B$",
       "r": "Clear the denominators.",
       "m": "M1",
       "rules": [
        [
         "Partial fractions",
         "$\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}$",
         ""
        ]
       ],
       "y": "Adding the two simple fractions gives back the common denominator."
      },
      {
       "w": "$g(x) = \\dfrac1x - \\dfrac{1}{x + 3}$",
       "r": "Use the roots.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ this gives three quarters."
      }
     ],
     "ans": "$\\dfrac1x - \\dfrac1{x+3}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the average rate of change of $g$ on $[1, 3]$.",
     "sol": [
      {
       "p": "Use both values."
      },
      {
       "w": "$g(1) = \\dfrac34$ and $g(3) = \\dfrac16$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{1/6 - 3/4}{3 - 1}$",
       "r": "Change over change.",
       "m": "M1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 1$, $q = 3$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "w": "$= -\\dfrac{7}{24}$",
       "r": "Collect the like terms.",
       "m": "A1"
      },
      {
       "k": "The function falls on this interval."
      }
     ],
     "ans": "$-\\dfrac7{24}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Explain what the sign of the answer shows.",
     "sol": [
      {
       "p": "A negative rate means the output falls."
      },
      {
       "w": "On average $g$ decreases by about $0.29$ per unit",
       "r": "State the meaning.",
       "m": "R1"
      },
      {
       "w": "As $x$ grows, $x^2 + 3x$ grows, so the fraction shrinks",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Increasing and decreasing",
         "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
         ""
        ]
       ],
       "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
      },
      {
       "k": "The value at three is below the value at one."
      }
     ],
     "ans": "$g$ decreases"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    5
   ],
   "calc": false
  },
  {
   "id": "p4-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Rotations",
   "stem": "Let $z = 1 + \\sqrt3\\,i$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $z$ in polar form.",
     "sol": [
      {
       "p": "Find the length and the angle."
      },
      {
       "f": "[[geo auto 230 200 | arr -2.252,0 2.302,0 | arr 0,-2.252 0,2.302 | tag 2.302,0 e x | tag 0,2.302 n y | poly 0,0 1,0 1,1.732 | rt 1,0 0,0 1,1.732 | dot 1,1.732 | tag 0.5,0 s 1 | tag 1,0.866 e √3 | tag 0.5,0.866 nw r]]",
       "c": "Let $r$ be the modulus. It is the hypotenuse."
      },
      {
       "w": "$r = 2$",
       "r": "Modulus.",
       "m": "A1"
      },
      {
       "w": "$\\theta = \\dfrac\\pi3$, where $\\theta$ is the argument",
       "r": "Quadrant I.",
       "m": "A1"
      },
      {
       "w": "$z = 2\\left(\\cos\\dfrac\\pi3 + i\\sin\\dfrac\\pi3\\right)$",
       "r": "Assemble.",
       "m": "A1",
       "rules": [
        [
         "Polar conversion",
         "$x = r\\cos\\theta$, $y = r\\sin\\theta$, $r^2 = x^2 + y^2$, $\\tan\\theta = \\dfrac{y}{x}$",
         ""
        ]
       ],
       "y": "The point is $r$ away from the origin in the direction $\\theta$."
      },
      {
       "k": "Expanding returns $1 + \\sqrt3 i$."
      }
     ],
     "ans": "$2\\left(\\cos\\tfrac\\pi3 + i\\sin\\tfrac\\pi3\\right)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $\\dfrac{z}{i}$ in standard and polar forms.",
     "sol": [
      {
       "p": "Dividing by $i$ turns the point clockwise by a quarter turn."
      },
      {
       "w": "$\\dfrac{1 + \\sqrt3 i}{i} = \\sqrt3 - i$",
       "r": "Multiply by the conjugate of $i$.",
       "m": "M1",
       "rules": [
        [
         "Dividing complex numbers",
         "$\\dfrac{a + bi}{c + di} = \\dfrac{(a + bi)(c - di)}{c^2 + d^2}$",
         ""
        ]
       ],
       "y": "Multiplying by the conjugate makes the denominator real."
      },
      {
       "w": "Length $2$ and angle $\\dfrac\\pi3 - \\dfrac\\pi2 = -\\dfrac\\pi6$",
       "r": "Subtract the angle of $i$.",
       "m": "M1",
       "rules": [
        [
         "Dividing in polar form",
         "divide the lengths and subtract the angles",
         ""
        ]
       ],
       "y": "Multiplying complex numbers multiplies their lengths and adds their angles, so dividing undoes both."
      },
      {
       "w": "$2\\left(\\cos\\left(-\\dfrac\\pi6\\right) + i\\sin\\left(-\\dfrac\\pi6\\right)\\right)$",
       "r": "Write it.",
       "m": "A1"
      },
      {
       "k": "Both forms give $\\sqrt3 - i$."
      }
     ],
     "ans": "$\\sqrt3 - i$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Show that $z$ and $\\dfrac{z}{i}$ are perpendicular as vectors.",
     "sol": [
      {
       "p": "Test with the dot product."
      },
      {
       "f": "[[geo auto 230 230 | arr -2.338,0 2.338,0 | arr 0,-2.338 0,2.338 | tag 2.338,0 e Re | tag 0,2.338 n Im | arr 0,0 1,1.732 | dot 1,1.732 | tag 1,1.732 ne z | arr 0,0 1.732,-1 | dot 1.732,-1 | tag 1.732,-1 se z/i]]",
       "c": "Dividing by $i$ turns the arrow a quarter turn clockwise."
      },
      {
       "w": "$\\langle 1, \\sqrt3\\rangle\\cdot\\langle\\sqrt3, -1\\rangle = \\sqrt3 - \\sqrt3 = 0$",
       "r": "Multiply matching parts.",
       "m": "M1",
       "rules": [
        [
         "Dot product",
         "$\\langle a, b\\rangle\\cdot\\langle c, d\\rangle = ac + bd = |\\vec u|\\,|\\vec v|\\cos\\theta$",
         ""
        ]
       ],
       "y": "It measures how far the two arrows point the same way, so $0$ means they are perpendicular."
      },
      {
       "w": "So they are perpendicular",
       "r": "State the result.",
       "m": "R1"
      },
      {
       "k": "Their angles differ by a quarter turn."
      }
     ],
     "ans": "Shown"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    4
   ],
   "calc": true
  }
 ]
};
