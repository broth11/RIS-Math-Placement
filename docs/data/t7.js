window.UNITS=window.UNITS||{};
window.UNITS.t7={
 "id": "t7",
 "no": 7,
 "title": "Circular Functions",
 "pages": [
  {
   "n": 1,
   "title": "Degrees and radians",
   "skills": "7.01",
   "topic": "Angles and circles",
   "uses": [],
   "goal": "Change angles between degrees and radians, and work with turns.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many radians are in $180^\\circ$?",
     "opts": [
      {
       "t": "$\\pi$",
       "fb": "Half of a full turn of $2\\pi$.",
       "ok": true
      },
      {
       "t": "$2\\pi$",
       "fb": "That is a full turn.",
       "ok": false,
       "y": "Doubled the angle."
      },
      {
       "t": "$\\dfrac{\\pi}{2}$",
       "fb": "That is a right angle.",
       "ok": false,
       "y": "Halved the angle."
      },
      {
       "t": "$180$",
       "fb": "Degrees and radians are different units.",
       "ok": false,
       "y": "Kept the same number."
      }
     ],
     "sol": [
      {
       "p": "A full turn is $2\\pi$ radians."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 1,0 | pt 1,0 ne 0 | seg 0,0 -1,0 | pt -1,0 nw π | seg 0,0 0,-1 | pt 0,-1 se 3π/2 | seg 0,0 0,1 | pt 0,1 ne π/2]]",
       "c": "A half turn is half of $2\\pi$."
      },
      {
       "w": "$360^\\circ = 2\\pi$, so $180^\\circ = \\pi$",
       "r": "Halve both.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "half turn"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "Two of these make one complete circle."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p1-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is $72^\\circ$ in radians?",
     "opts": [
      {
       "t": "$\\dfrac{\\pi}{5}$",
       "fb": "That is $36^\\circ$.",
       "ok": false,
       "y": "Halved the answer."
      },
      {
       "t": "$72\\pi$",
       "fb": "Divide by $180$ as well.",
       "ok": false,
       "y": "Multiplied by $\\pi$ only."
      },
      {
       "t": "$\\dfrac{2\\pi}{5}$",
       "fb": "Multiply by $\\dfrac{\\pi}{180}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5\\pi}{2}$",
       "fb": "The fraction is upside down.",
       "ok": false,
       "y": "Multiplied by the inverse."
      }
     ],
     "sol": [
      {
       "p": "Multiply the degrees by the conversion factor."
      },
      {
       "w": "$72 \\times \\dfrac{\\pi}{180} = \\dfrac{2\\pi}{5}$",
       "r": "Simplify the fraction.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$72^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "Five of these angles make $2\\pi$, which is $360^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p1-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $\\dfrac{5\\pi}{6}$ in degrees?",
     "opts": [
      {
       "t": "$30^\\circ$",
       "fb": "That is $\\dfrac{\\pi}{6}$.",
       "ok": false,
       "y": "Dropped the $5$."
      },
      {
       "t": "$300^\\circ$",
       "fb": "That is $\\dfrac{5\\pi}{3}$.",
       "ok": false,
       "y": "Used $\\dfrac{\\pi}{3}$ as the unit."
      },
      {
       "t": "$150^\\circ$",
       "fb": "Multiply by $\\dfrac{180}{\\pi}$.",
       "ok": true
      },
      {
       "t": "$216^\\circ$",
       "fb": "Check the fraction.",
       "ok": false,
       "y": "Turned the fraction over."
      }
     ],
     "sol": [
      {
       "p": "Use $\\pi = 180^\\circ$."
      },
      {
       "w": "$\\dfrac{5 \\times 180}{6} = 150$",
       "r": "Replace $\\pi$ by $180$.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$\\pi = 180^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 5π/6 | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 30°]]",
       "c": ""
      },
      {
       "k": "The angle is just under a half turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p1-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is larger, $2$ radians or $100^\\circ$?",
     "hint": "units",
     "opts": [
      {
       "t": "They are equal",
       "fb": "$\\pi$ radians is $180^\\circ$.",
       "ok": false,
       "y": "Used $50^\\circ$ per radian."
      },
      {
       "t": "$100^\\circ$",
       "fb": "One radian is about $57^\\circ$.",
       "ok": false,
       "y": "Read $2$ as smaller than $100$."
      },
      {
       "t": "$2$ radians",
       "fb": "It is about $115^\\circ$.",
       "ok": true
      },
      {
       "t": "Cannot compare",
       "fb": "Both measure angles.",
       "ok": false,
       "y": "Thought the units are unrelated."
      }
     ],
     "sol": [
      {
       "p": "Convert to the same unit."
      },
      {
       "w": "$2 \\times \\dfrac{180}{\\pi} \\approx 114.6^\\circ$",
       "r": "Change radians to degrees.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$2$ radians"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.416,0.909 | pt -0.416,0.909 w 2 rad | seg 0,0 -0.174,0.985 | pt -0.174,0.985 n 100°]]",
       "c": "$2$ radians is the larger turn."
      },
      {
       "k": "One radian is a little under $60^\\circ$, so two are under $120^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Convert both ways",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $135^\\circ$ in radians, in terms of $\\pi$.",
       "sol": [
        {
         "p": "Multiply by $\\pi$ over $180$."
        },
        {
         "w": "$135 \\times \\dfrac{\\pi}{180}$",
         "r": "Use the conversion factor.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$135^\\circ$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$= \\dfrac{3\\pi}{4}$",
         "r": "Cancel $45$.",
         "m": "A1"
        },
        {
         "k": "Four times this angle is $3\\pi$, which is $540^\\circ$, and that is four times $135^\\circ$."
        }
       ],
       "ans": "$\\dfrac{3\\pi}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\dfrac{7\\pi}{4}$ in degrees.",
       "sol": [
        {
         "p": "Replace $\\pi$ with $180^\\circ$."
        },
        {
         "w": "$\\dfrac{7 \\times 180}{4}$",
         "r": "Put in the angle to convert.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$\\pi = 180$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$= 315^\\circ$",
         "r": "Cancel the common factor.",
         "m": "A1"
        },
        {
         "k": "This is $45^\\circ$ short of a full turn."
        }
       ],
       "ans": "$315^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t7-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Turns and decimals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A wheel turns through $2.5$ full turns. Write the angle in radians, in terms of $\\pi$.",
       "sol": [
        {
         "p": "One full turn is $2\\pi$ radians, so scale it by the number of turns."
        },
        {
         "w": "$2.5 \\times 2\\pi$",
         "r": "Multiply the number of turns by the angle in one turn.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "one turn $= 360^\\circ = 2\\pi$ rad"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$5\\pi$",
         "r": "Keep $\\pi$ in the answer.",
         "m": "A1"
        },
        {
         "k": "In degrees the wheel turns $900^\\circ$, and $900^\\circ \\times \\dfrac{\\pi}{180^\\circ} = 5\\pi$."
        }
       ],
       "ans": "$5\\pi$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $2.4$ radians in degrees.",
       "sol": [
        {
         "p": "There is no $\\pi$ in the angle. The conversion factor is still the same."
        },
        {
         "w": "$2.4 \\times \\dfrac{180^\\circ}{\\pi}$",
         "r": "Multiply by the number of degrees in one radian.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$1 \\text{ rad} = \\dfrac{180^\\circ}{\\pi}$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$138^\\circ$ $(137.50\\ldots)$",
         "r": "Round to three significant figures.",
         "m": "A1"
        },
        {
         "k": "One radian is about $57^\\circ$, and $2.4 \\times 57 \\approx 137$."
        }
       ],
       "ans": "$138^\\circ$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t7-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Radians in a triangle",
     "stem": "The angles of a triangle, in radians, are $x$, $2x$ and $\\dfrac{\\pi}{10}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$ in terms of $\\pi$.",
       "sol": [
        {
         "p": "The angle sum of a triangle is $180^\\circ$, which is $\\pi$ in radians."
        },
        {
         "w": "$x + 2x + \\dfrac{\\pi}{10} = \\pi$",
         "r": "Write the angle sum in radians.",
         "m": "M1",
         "rules": [
          [
           "Angle sum of a triangle",
           "$A + B + C = 180^\\circ$",
           "$x + 2x + \\dfrac{\\pi}{10} = 180^\\circ = \\pi$ rad"
          ]
         ],
         "y": "A line through one corner, parallel to the opposite side, shows the three angles fitting together into a straight line."
        },
        {
         "w": "$3x = \\dfrac{9\\pi}{10}$",
         "r": "Subtract $\\dfrac{\\pi}{10}$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{3\\pi}{10}$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "k": "The angles are $\\dfrac{3\\pi}{10}$, $\\dfrac{6\\pi}{10}$ and $\\dfrac{\\pi}{10}$, and the tenths add to $10$."
        }
       ],
       "ans": "$x = \\dfrac{3\\pi}{10}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the largest angle in degrees.",
       "sol": [
        {
         "p": "The largest angle is $2x$. Put $180^\\circ$ in place of $\\pi$."
        },
        {
         "w": "$2x = \\dfrac{3\\pi}{5} = \\dfrac{3 \\times 180^\\circ}{5}$",
         "r": "Double $x$ and replace $\\pi$.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$\\dfrac{3\\pi}{5}$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$108^\\circ$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "k": "The others are $54^\\circ$ and $18^\\circ$, and $108 + 54 + 18 = 180$."
        }
       ],
       "ans": "$108^\\circ$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "An angle of $\\dfrac{17\\pi}{4}$ is drawn from the positive $x$-axis. Which angle between $0$ and $2\\pi$ ends in the same place?",
       "sol": [
        {
         "p": "Full turns do not change where the angle ends, so take them away."
        },
        {
         "w": "$\\dfrac{17\\pi}{4} - 2(2\\pi) = \\dfrac{17\\pi}{4} - \\dfrac{16\\pi}{4}$",
         "r": "Subtract two full turns, written in quarters.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "one turn $= 2\\pi = \\dfrac{8\\pi}{4}$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "$\\dfrac{\\pi}{4}$",
         "r": "This lies between $0$ and $2\\pi$.",
         "m": "A1"
        },
        {
         "k": "In degrees, $765^\\circ - 720^\\circ = 45^\\circ$."
        }
       ],
       "ans": "$\\dfrac{\\pi}{4}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Arc length and sector area",
   "skills": "7.02",
   "topic": "Angles and circles",
   "uses": [
    1
   ],
   "goal": "Find arc lengths, sector areas and perimeters, and work back to the radius or the angle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "An arc of a circle of radius $6$ subtends an angle of $2$ radians. How long is the arc?",
     "opts": [
      {
       "t": "$3$",
       "fb": "Multiply instead of dividing.",
       "ok": false,
       "y": "Divided the radius by the angle."
      },
      {
       "t": "$36$",
       "fb": "That is the sector area.",
       "ok": false,
       "y": "Used the area expression."
      },
      {
       "t": "$12\\pi$",
       "fb": "The angle is already in radians.",
       "ok": false,
       "y": "Multiplied by an extra $\\pi$."
      },
      {
       "t": "$12$",
       "fb": "The arc is radius times angle in radians.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "With radians, the arc is the radius times the angle."
      },
      {
       "f": "[[geo auto | circ 0,0 6 | seg 0,0 6,0 | seg 0,0 -2.5,5.46 | arc 0,0 6,0 -2.5,5.46 | side 6,0 0,0 6 | tag 1,1 ne 2 rad]]",
       "c": ""
      },
      {
       "w": "Arc $=$ radius $\\times$ angle $= 6 \\times 2 = 12$",
       "r": "Put in the radius and angle.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "$r = 6$, $\\theta = 2$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "Two radians is about $115^\\circ$, roughly a third of the circle, and a third of $12\\pi$ is about $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p2-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the area of a sector with radius $4$ and angle $1.5$ radians?",
     "opts": [
      {
       "t": "$24$",
       "fb": "The factor one half is needed.",
       "ok": false,
       "y": "Left out the half."
      },
      {
       "t": "$12$",
       "fb": "Half of $r^2$ times the angle.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "That is the arc length.",
       "ok": false,
       "y": "Used $r\\theta$."
      },
      {
       "t": "$9$",
       "fb": "Square the radius, not the angle.",
       "ok": false,
       "y": "Squared the angle."
      }
     ],
     "sol": [
      {
       "p": "Use the area expression with radians."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 4,0 3.997,0.167 3.986,0.333 3.969,0.499 3.945,0.664 3.914,0.827 3.876,0.99 3.831,1.15 3.78,1.309 3.722,1.465 3.658,1.619 3.587,1.77 3.51,1.918 3.427,2.062 3.339,2.203 3.244,2.34 3.144,2.473 3.038,2.602 2.927,2.727 2.811,2.846 2.69,2.961 2.564,3.07 2.434,3.174 2.3,3.273 2.161,3.366 2.019,3.453 1.874,3.534 1.725,3.609 1.573,3.678 1.418,3.74 1.261,3.796 1.102,3.845 0.941,3.888 0.778,3.924 0.614,3.953 0.449,3.975 0.283,3.99 | side 4,0 0,0 4 | tag 2.927,2.727 ne  | ang 0,0 4,0 0.283,3.99 1.5 | name 1.9,1.9 A]]",
       "c": "Let $A$ be the area."
      },
      {
       "w": "$A = \\dfrac12 (4^2)(1.5) = 12$",
       "r": "Put in the radius and angle.",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "$r = 4$, $\\theta = 1.5$"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "k": "A full circle would be about $50$, and $1.5$ rad is about a quarter of it."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the arc of radius $10$ and angle $60^\\circ$ as $10 \\times 60 = 600$. What is wrong?",
     "opts": [
      {
       "t": "The arc is $r^2\\theta$",
       "fb": "Arc length does not square the radius.",
       "ok": false,
       "y": "Mixed up with area."
      },
      {
       "t": "The answer is too small",
       "fb": "$600$ is far longer than the whole circle.",
       "ok": false,
       "y": "Ignored the size of the circle."
      },
      {
       "t": "The radius must be doubled",
       "fb": "The arc uses the radius.",
       "ok": false,
       "y": "Thought the diameter is needed."
      },
      {
       "t": "The angle must be in radians",
       "fb": "$60^\\circ = \\dfrac{\\pi}{3}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the answer with the size of the circle."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 10,0 9.996,0.291 9.983,0.581 9.962,0.872 9.932,1.161 9.894,1.449 9.848,1.736 9.793,2.022 9.73,2.306 9.659,2.588 9.58,2.868 9.492,3.145 9.397,3.42 9.293,3.692 9.182,3.961 9.063,4.226 8.936,4.488 8.802,4.746 8.66,5 8.511,5.25 8.355,5.495 8.192,5.736 8.021,5.972 7.844,6.202 7.66,6.428 7.47,6.648 7.274,6.862 7.071,7.071 6.862,7.274 6.648,7.47 6.428,7.66 6.202,7.844 5.972,8.021 5.736,8.192 5.495,8.355 5.25,8.511 5,8.66 | side 10,0 0,0 10 | tag 8.66,5 ne arc ? | ang 0,0 10,0 5,8.66 60°]]",
       "c": "The arc is only a little longer than the radius."
      },
      {
       "w": "Circumference $20\\pi \\approx 63$",
       "r": "The arc cannot be longer."
      },
      {
       "w": "Arc $= 10 \\times \\dfrac{\\pi}{3} \\approx 10.5$",
       "r": "Use radians.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "angle in radians"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "The arc is one sixth of the circumference."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p2-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the arc length for radius $8$ and angle $45^\\circ$, what should you do first?",
     "opts": [
      {
       "t": "Double the radius",
       "fb": "The expression uses the radius as it is.",
       "ok": false,
       "y": "Used the diameter."
      },
      {
       "t": "Divide $45$ by $8$",
       "fb": "The angle and radius multiply.",
       "ok": false,
       "y": "Divided."
      },
      {
       "t": "Change $45^\\circ$ to $\\dfrac{\\pi}{4}$",
       "fb": "The arc expression needs radians.",
       "ok": true
      },
      {
       "t": "Square the radius",
       "fb": "That is for the area.",
       "ok": false,
       "y": "Began with area."
      }
     ],
     "sol": [
      {
       "p": "The expression for arc length only works with one unit."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 8,0 7.998,0.175 7.992,0.349 7.983,0.523 7.97,0.697 7.952,0.871 7.932,1.044 7.907,1.217 7.878,1.389 7.846,1.561 7.81,1.732 7.771,1.901 7.727,2.071 7.68,2.239 7.63,2.406 7.575,2.572 7.518,2.736 7.456,2.9 7.391,3.061 7.322,3.222 7.25,3.381 7.175,3.538 7.096,3.694 7.014,3.848 6.928,4 6.839,4.15 6.747,4.298 6.652,4.445 6.553,4.589 6.452,4.73 6.347,4.87 6.239,5.007 6.128,5.142 6.015,5.275 5.898,5.405 5.779,5.532 5.657,5.657 | side 8,0 0,0 8 | tag 7.391,3.061 ne arc ? | ang 0,0 8,0 5.657,5.657 45°]]",
       "c": ""
      },
      {
       "w": "$45^\\circ = \\dfrac{\\pi}{4}$",
       "r": "Convert.",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$45^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "Arc $= 8 \\times \\dfrac{\\pi}{4} = 2\\pi$",
       "r": "Then multiply.",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "$r = 8$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "k": "An eighth of the circle of radius $8$ is $2\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "An arc and a sector",
     "stem": "A sector has radius $9$ cm and angle $1.4$ radians.\n\n[[geo auto | seg 0,0 9,0 | seg 0,0 1.53,8.87 | circ 0,0 9 | part 0,0 9,0 8.4,3.2 6.9,5.8 4.6,7.7 1.53,8.87 | ang 0,0 9,0 1.53,8.87 1.4 | side 9,0 0,0 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the arc length.",
       "sol": [
        {
         "p": "Radius times angle."
        },
        {
         "w": "Arc $= 9 \\times 1.4$",
         "r": "Put in the radius and angle.",
         "m": "M1",
         "rules": [
          [
           "Arc length",
           "$s = r\\theta$, with $\\theta$ in radians",
           "$r = 9$, $\\theta = 1.4$"
          ]
         ],
         "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
        },
        {
         "w": "$= 12.6$ cm",
         "r": "Round to three figures.",
         "m": "A1"
        },
        {
         "k": "The circumference is about $56.5$ cm and this is under a quarter."
        }
       ],
       "ans": "$12.6$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the sector.",
       "sol": [
        {
         "p": "Half of radius squared times angle."
        },
        {
         "w": "Area $= \\dfrac12 (9^2)(1.4)$",
         "r": "Put in the radius and angle.",
         "m": "M1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "$r = 9$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "w": "$= 56.7$ cm$^2$",
         "r": "Square the radius first.",
         "m": "A1"
        },
        {
         "k": "The whole circle is about $254$ cm$^2$, so this is under a quarter."
        }
       ],
       "ans": "$56.7$ cm$^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t7-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Degrees given",
     "stem": "A sector has radius $12$ cm and angle $50^\\circ$.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the arc length.",
       "sol": [
        {
         "p": "Convert the angle, then multiply."
        },
        {
         "f": "[[geo auto 220 200 | poly 0,0 12,0 11.996,0.291 11.986,0.582 11.968,0.872 11.944,1.162 11.912,1.451 11.873,1.739 11.828,2.027 11.775,2.313 11.716,2.597 11.649,2.881 11.576,3.162 11.496,3.442 11.409,3.719 11.316,3.995 11.215,4.268 11.109,4.539 10.995,4.807 10.876,5.072 10.749,5.334 10.617,5.593 10.478,5.848 10.334,6.101 10.183,6.349 10.026,6.594 9.863,6.835 9.694,7.072 9.52,7.305 9.34,7.534 9.155,7.758 8.964,7.978 8.768,8.193 8.567,8.403 8.361,8.608 8.15,8.808 7.934,9.003 7.713,9.193 | side 12,0 0,0 12 cm | tag 10.876,5.072 ne arc ? | ang 0,0 12,0 7.713,9.193 50°]]",
         "c": ""
        },
        {
         "w": "$50^\\circ = \\dfrac{5\\pi}{18}$",
         "r": "Change to radians.",
         "m": "M1",
         "rules": [
          [
           "Degrees and radians",
           "$\\pi \\text{ rad} = 180^\\circ$",
           "$50^\\circ$"
          ]
         ],
         "y": "Half a turn on the unit circle has arc length $\\pi$."
        },
        {
         "w": "Arc $= 12 \\times \\dfrac{5\\pi}{18} = 10.5$ cm",
         "r": "Multiply by the radius.",
         "m": "A1"
        },
        {
         "k": "The arc is about $\\tfrac{5}{36}$ of the circumference $24\\pi$."
        }
       ],
       "ans": "$10.5$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the sector.",
       "sol": [
        {
         "p": "Use the radians from part (a)."
        },
        {
         "w": "Area $= \\dfrac12 (12^2)\\left(\\dfrac{5\\pi}{18}\\right)$",
         "r": "Use the angle in radians.",
         "m": "M1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "$r = 12$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "w": "$= 62.8$ cm$^2$",
         "r": "Round to three figures.",
         "m": "A1"
        },
        {
         "k": "It equals $20\\pi$, and $20 \\times 3.14$ is $62.8$."
        }
       ],
       "ans": "$62.8$ cm$^2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the perimeter of the sector.",
       "sol": [
        {
         "p": "The boundary is two radii and the arc."
        },
        {
         "f": "[[geo auto 220 200 | poly 0,0 12,0 11.996,0.291 11.986,0.582 11.968,0.872 11.944,1.162 11.912,1.451 11.873,1.739 11.828,2.027 11.775,2.313 11.716,2.597 11.649,2.881 11.576,3.162 11.496,3.442 11.409,3.719 11.316,3.995 11.215,4.268 11.109,4.539 10.995,4.807 10.876,5.072 10.749,5.334 10.617,5.593 10.478,5.848 10.334,6.101 10.183,6.349 10.026,6.594 9.863,6.835 9.694,7.072 9.52,7.305 9.34,7.534 9.155,7.758 8.964,7.978 8.768,8.193 8.567,8.403 8.361,8.608 8.15,8.808 7.934,9.003 7.713,9.193 | side 12,0 0,0 12 cm | tag 10.876,5.072 ne 10.5 cm | ang 0,0 12,0 7.713,9.193 50° | side 0,0 7.713,9.193 12 cm]]",
         "c": "The perimeter has one arc and two radii."
        },
        {
         "w": "Perimeter $= 12 + 12 + 10.47\\ldots$",
         "r": "Add the three parts.",
         "m": "M1"
        },
        {
         "w": "$= 34.5$ cm",
         "r": "Round at the end.",
         "m": "A1",
         "rules": [
          [
           "Keep unrounded values",
           "store a value and use every digit until the final answer",
           "the arc from part (a)"
          ]
         ],
         "y": "A small rounding error grows when the number is multiplied or raised to a power."
        },
        {
         "k": "It is more than the two radii alone, $24$ cm."
        }
       ],
       "ans": "$34.5$ cm"
      }
     ],
     "marks": 6
    },
    {
     "id": "t7-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Perimeter and area",
     "stem": "A sector has perimeter $30$ cm and area $50$ cm$^2$. Let $r$ be its radius and $\\theta$ its angle in radians.\n\n[[geo auto | seg 0,0 10,0 | seg 0,0 5.4,8.41 | arc 0,0 10,0 5.4,8.41 | tag 4,0 s r | tag 2,4 nw r | tag 1.2,0.6 ne θ]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write two equations linking $r$ and $\\theta$.",
       "sol": [
        {
         "p": "Use the perimeter and the area."
        },
        {
         "w": "$2r + r\\theta = 30$",
         "r": "Two radii plus the arc.",
         "m": "A1",
         "rules": [
          [
           "Arc length",
           "$s = r\\theta$, with $\\theta$ in radians",
           "arc $r\\theta$"
          ]
         ],
         "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
        },
        {
         "w": "$\\dfrac12 r^2 \\theta = 50$",
         "r": "The sector area.",
         "m": "A1",
         "rules": [
          [
           "Sector area",
           "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
           "area $50$"
          ]
         ],
         "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
        },
        {
         "k": "With $r = 5$ and $\\theta = 4$, both equations hold."
        }
       ],
       "ans": "$2r + r\\theta = 30$ and $\\dfrac12 r^2\\theta = 50$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the possible values of $r$ and $\\theta$.",
       "sol": [
        {
         "p": "Replace $r\\theta$ from the first equation in the second."
        },
        {
         "w": "$r\\theta = 30 - 2r$",
         "r": "Rearrange the perimeter.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac12 r(30 - 2r) = 50$, so $r^2 - 15r + 50 = 0$",
         "r": "Substitute into the area.",
         "m": "M1"
        },
        {
         "w": "$(r - 5)(r - 10) = 0$, so $r = 5$ or $r = 10$",
         "r": "Factor the quadratic in $r$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$-5$ and $-10$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(r, \\theta) = (5, 4)$ or $(10, 1)$",
         "r": "Find each angle from $\\theta = \\dfrac{30 - 2r}{r}$.",
         "m": "A1"
        },
        {
         "k": "For $r = 10$, $\\theta = 1$: perimeter $20 + 10$ and area $50$."
        }
       ],
       "ans": "$(r, \\theta) = (5, 4)$ or $(10, 1)$"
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
   "title": "The unit circle and exact values",
   "skills": "7.03",
   "topic": "Angles and circles",
   "uses": [],
   "goal": "Use the unit circle, reference angles and signs to find exact values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point on the unit circle matches an angle of $90^\\circ$?",
     "opts": [
      {
       "t": "$(0, 1)$",
       "fb": "A quarter turn from the positive $x$-axis lands at the top.",
       "ok": true
      },
      {
       "t": "$(0, -1)$",
       "fb": "This is $270^\\circ$.",
       "ok": false,
       "y": "Turned the wrong way."
      },
      {
       "t": "$(-1, 0)$",
       "fb": "This is $180^\\circ$.",
       "ok": false,
       "y": "Turned twice as far."
      },
      {
       "t": "$(1, 0)$",
       "fb": "This is $0^\\circ$.",
       "ok": false,
       "y": "Took the starting point."
      }
     ],
     "sol": [
      {
       "p": "Turn counterclockwise from $(1, 0)$."
      },
      {
       "f": "[[geo auto 280 280 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | pt 0,1 ne (0, 1)]]",
       "c": ""
      },
      {
       "w": "$(\\cos 90^\\circ, \\sin 90^\\circ) = (0, 1)$",
       "r": "The top of the circle.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "angle $90^\\circ$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "The sine of a right angle is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p3-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the reference angle of $150^\\circ$?",
     "opts": [
      {
       "t": "$210^\\circ$",
       "fb": "Do not add.",
       "ok": false,
       "y": "Added instead of subtracting."
      },
      {
       "t": "$30^\\circ$",
       "fb": "It is the acute angle to the $x$-axis: $180 - 150$.",
       "ok": true
      },
      {
       "t": "$150^\\circ$",
       "fb": "A reference angle is acute.",
       "ok": false,
       "y": "Left the angle unchanged."
      },
      {
       "t": "$60^\\circ$",
       "fb": "This measures to the $y$-axis.",
       "ok": false,
       "y": "Measured to the wrong axis."
      }
     ],
     "sol": [
      {
       "p": "Find the nearest part of the $x$-axis."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 150° | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 ?]]",
       "c": "The reference angle is measured to the $x$-axis."
      },
      {
       "w": "$180^\\circ - 150^\\circ = 30^\\circ$",
       "r": "The distance to the negative $x$-axis.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "angle in quadrant II"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "A reference angle of $30^\\circ$ is acute."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In which quadrant is $\\cos\\theta$ negative and $\\sin\\theta$ positive?",
     "opts": [
      {
       "t": "I",
       "fb": "Both are positive there.",
       "ok": false,
       "y": "Picked the first quadrant."
      },
      {
       "t": "III",
       "fb": "Both are negative there.",
       "ok": false,
       "y": "Both signs negative."
      },
      {
       "t": "IV",
       "fb": "Cosine is positive there.",
       "ok": false,
       "y": "Swapped the signs."
      },
      {
       "t": "II",
       "fb": "There $x < 0$ and $y > 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Cosine is the $x$-coordinate and sine the $y$-coordinate."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.574,0.819 | pt -0.574,0.819 nw (−, +) | dash -0.574,0.819 -0.574,0]]",
       "c": "Cosine is the $x$-coordinate and sine is the $y$-coordinate."
      },
      {
       "w": "$x < 0$, $y > 0$ is upper left",
       "r": "Read the signs.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "$\\cos < 0$, $\\sin > 0$"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "An angle of $120^\\circ$ has these signs."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p3-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is $\\sin 210^\\circ$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$-\\dfrac12$",
       "fb": "The reference angle is $30^\\circ$ and sine is negative in quadrant III.",
       "ok": true
      },
      {
       "t": "$-\\dfrac{\\sqrt3}{2}$",
       "fb": "That is the cosine.",
       "ok": false,
       "y": "Gave the other coordinate."
      },
      {
       "t": "$\\dfrac{\\sqrt3}{2}$",
       "fb": "Check the sign and the ratio.",
       "ok": false,
       "y": "Used a reference angle of $60^\\circ$."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "The angle is below the $x$-axis.",
       "ok": false,
       "y": "Forgot the sign."
      }
     ],
     "sol": [
      {
       "p": "Use the reference angle, then decide the sign."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw 210° | dash -0.866,-0.5 -0.866,0]]",
       "c": "The point is $30^\\circ$ past the negative $x$-axis, and its height is negative."
      },
      {
       "w": "$210 - 180 = 30^\\circ$",
       "r": "Reference angle.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "quadrant III"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$\\sin 210^\\circ = -\\sin 30^\\circ = -\\dfrac12$",
       "r": "Sine is negative there.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "The point at $210^\\circ$ lies below the axis, so the value is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "Give exact values.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sin 135^\\circ$ and $\\cos 135^\\circ$",
       "sol": [
        {
         "p": "Use the reference angle and the quadrant."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 135° | dash -0.707,0.707 -0.707,0]]",
         "c": "The point is $45^\\circ$ from the negative $x$-axis. Its height is positive and its $x$-value is negative."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se −π/4 | dash 0.707,-0.707 0.707,0]]",
         "c": "Arcsin gives angles in the right half."
        },
        {
         "w": "Reference angle $45^\\circ$, in quadrant II",
         "r": "Find the acute angle to the axis.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$180 - 135$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$\\sin 135^\\circ = \\dfrac{\\sqrt2}{2}$, $\\cos 135^\\circ = -\\dfrac{\\sqrt2}{2}$",
         "r": "Attach the signs.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant II"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "The squares of the two values add to $1$."
        }
       ],
       "ans": "$\\dfrac{\\sqrt2}{2}$ and $-\\dfrac{\\sqrt2}{2}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "$\\tan 135^\\circ$",
       "sol": [
        {
         "p": "Divide the two values from part (a)."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw 2π/3 | dash -0.5,0.866 -0.5,0 | ang 0,0 -0.5,0.866 -1,0 π/3]]",
         "c": "Arccos gives angles in the top half. The $x$-coordinate is $-\\dfrac12$."
        },
        {
         "w": "$\\tan 135^\\circ = -1$",
         "r": "Sine over cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "the two values from (a)"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "The line at $135^\\circ$ has a slope of minus one."
        }
       ],
       "ans": "$-1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t7-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A point on the arm",
     "stem": "The terminal side of angle $\\theta$ passes through $P(-5, 12)$.\n\n[[plot -8 4 -2 14 | arr 0,0 -5,12 | pt -5,12 nw P | step 2 2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the distance $r$ from the origin to $P$.",
       "sol": [
        {
         "p": "Use the two coordinates as legs."
        },
        {
         "f": "[[geo auto 230 200 | arr -15.6,0 15.65,0 | arr 0,-15.6 0,15.65 | tag 15.65,0 e x | tag 0,15.65 n y | poly 0,0 -5,0 -5,12 | rt -5,0 0,0 -5,12 | dot -5,12 | tag -2.5,0 s 5 | tag -5,6 w 12 | tag -2.5,6 ne r]]",
         "c": "Let $r$ be the distance from the origin. It is the hypotenuse."
        },
        {
         "w": "$r^2 = (-5)^2 + 12^2 = 169$",
         "r": "Square both coordinates.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "legs $5$, $12$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$r = 13$",
         "r": "The distance is positive.",
         "m": "A1"
        },
        {
         "k": "The triple $5, 12, 13$ confirms it."
        }
       ],
       "ans": "$13$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write down $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "Use the coordinates and $r$."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{12}{13}$",
         "r": "$y$ over $r$.",
         "m": "A1",
         "rules": [
          [
           "Point on the terminal side",
           "$\\sin\\theta = \\dfrac yr$, $\\cos\\theta = \\dfrac xr$, $\\tan\\theta = \\dfrac yx$, with $r = \\sqrt{x^2 + y^2}$",
           "$y = 12$"
          ]
         ],
         "y": "Every point on the same ray makes a similar triangle, so the ratios do not depend on which point is used."
        },
        {
         "w": "$\\cos\\theta = -\\dfrac{5}{13}$",
         "r": "$x$ over $r$.",
         "m": "A1"
        },
        {
         "w": "$\\tan\\theta = -\\dfrac{12}{5}$",
         "r": "$y$ over $x$.",
         "m": "A1"
        },
        {
         "k": "Sine is positive and cosine negative, as in quadrant II."
        }
       ],
       "ans": "$\\dfrac{12}{13}$, $-\\dfrac{5}{13}$, $-\\dfrac{12}{5}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t7-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "One ratio and a sign",
     "stem": "It is given that $\\sin\\theta = -\\dfrac35$ and $\\cos\\theta > 0$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the quadrant and find $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "The signs choose the quadrant. A right triangle gives the sizes."
        },
        {
         "w": "Quadrant IV",
         "r": "Sine negative, cosine positive.",
         "m": "R1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "$\\sin < 0$, $\\cos > 0$"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "w": "$\\cos^2\\theta = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}$, so $\\cos\\theta = \\dfrac45$",
         "r": "Use the circle equation.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\sin\\theta = -\\tfrac35$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\tan\\theta = -\\dfrac34$",
         "r": "Divide sine by cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\sin\\theta \\div \\cos\\theta$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "The triangle has sides $3$, $4$ and $5$."
        }
       ],
       "ans": "IV, $\\dfrac45$, $-\\dfrac34$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\sin(180^\\circ - \\theta)$ and $\\cos(180^\\circ + \\theta)$.",
       "sol": [
        {
         "p": "Picture where each related angle lands on the circle."
        },
        {
         "f": "[[geo auto 280 280 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | pt 0.8,-0.6 se θ | pt -0.8,-0.6 sw 180°−θ | pt -0.8,0.6 nw 180°+θ]]",
         "c": ""
        },
        {
         "w": "$\\sin(180^\\circ - \\theta) = \\sin\\theta = -\\dfrac35$",
         "r": "The height is unchanged by reflecting in the $y$-axis.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "reflection in the $y$-axis"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "$\\cos(180^\\circ + \\theta) = -\\cos\\theta = -\\dfrac45$",
         "r": "A half turn reverses both coordinates.",
         "m": "A1"
        },
        {
         "k": "Testing with $\\theta \\approx -36.9^\\circ$ gives the same two values."
        }
       ],
       "ans": "$-\\dfrac35$ and $-\\dfrac45$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Amplitude, period and midline",
   "skills": "7.04",
   "topic": "Sine and cosine graphs",
   "uses": [],
   "goal": "Read the amplitude, period, midline, maximum and minimum from an equation or a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the amplitude of $y = -4\\sin(2x) + 3$?",
     "opts": [
      {
       "t": "$3$",
       "fb": "That is the midline.",
       "ok": false,
       "y": "Took the vertical shift."
      },
      {
       "t": "$-4$",
       "fb": "Amplitude is never negative.",
       "ok": false,
       "y": "Kept the sign."
      },
      {
       "t": "$2$",
       "fb": "That controls the period.",
       "ok": false,
       "y": "Took the inner coefficient."
      },
      {
       "t": "$4$",
       "fb": "Amplitude is the size of the coefficient.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Amplitude is the distance from the midline to a peak."
      },
      {
       "f": "[[plot -0.5 6.8 -2 8 | fn 3-4*sin(2*x) ; 0 6.2832 | ha 3 | seg 2.3562,3 2.3562,7 -- | tag 2.45,5.2 e 4 | pix 2 | step 1 1]]",
       "c": "The amplitude is the distance from the midline to a top."
      },
      {
       "w": "$|-4| = 4$",
       "r": "Take the absolute value of the coefficient.",
       "rules": [
        [
         "Sinusoidal form",
         "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
         ""
        ]
       ],
       "y": "Each constant stretches or slides the basic wave in one way."
      },
      {
       "k": "The values run from $-1$ to $7$, a spread of $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A sinusoidal function has maximum $11$ and minimum $3$. What is its midline?",
     "opts": [
      {
       "t": "$y = 14$",
       "fb": "That is the sum.",
       "ok": false,
       "y": "Forgot to divide by two."
      },
      {
       "t": "$y = 8$",
       "fb": "That is the full height.",
       "ok": false,
       "y": "Subtracted without halving."
      },
      {
       "t": "$y = 4$",
       "fb": "That is the amplitude.",
       "ok": false,
       "y": "Halved the difference."
      },
      {
       "t": "$y = 7$",
       "fb": "The average of the extremes.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The midline is halfway between the extremes."
      },
      {
       "f": "[[plot -0.5 6.8 -1 13 | fn 7+4*sin(x) ; 0 6.2832 | ha 11 | ha 3 | ha 7 | tag 5.6,7 n midline ? | pix 2 | step 1 2]]",
       "c": "One example. The midline is halfway between the top and the bottom."
      },
      {
       "w": "$\\dfrac{11 + 3}{2} = 7$",
       "r": "Average the two values.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         ""
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "k": "Seven is four above the low and four below the high."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p4-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the period of $y = 3\\cos 4x$, with $x$ in degrees?",
     "opts": [
      {
       "t": "$360^\\circ$",
       "fb": "That is the period of $y = \\cos x$.",
       "ok": false,
       "y": "Left out the $4$."
      },
      {
       "t": "$120^\\circ$",
       "fb": "The $3$ changes the height, not the period.",
       "ok": false,
       "y": "Divided by the amplitude."
      },
      {
       "t": "$90^\\circ$",
       "fb": "Four waves fit into $360^\\circ$.",
       "ok": true
      },
      {
       "t": "$1440^\\circ$",
       "fb": "A larger number in front of $x$ makes the wave shorter.",
       "ok": false,
       "y": "Multiplied by $4$ in place of dividing."
      }
     ],
     "sol": [
      {
       "p": "The number in front of $x$ says how many waves fit into $360^\\circ$."
      },
      {
       "w": "period $= \\dfrac{360^\\circ}{4} = 90^\\circ$",
       "r": "Divide one full turn by the number of waves.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 4$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "f": "[[plot 0 380 -4 4 | fn 3cos(0.0698132x) ; 0 360 | dots 0,3 90,3 180,3 270,3 360,3 | step 90 1]]",
       "c": "The tops of the waves are $90^\\circ$ apart."
      },
      {
       "k": "$4 \\times 90^\\circ = 360^\\circ$, which is one full turn inside the cosine."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p4-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the maximum value of $y = 2 - 5\\sin x$?",
     "opts": [
      {
       "t": "$-3$",
       "fb": "That is the minimum, when $\\sin x = 1$.",
       "ok": false,
       "y": "Put $\\sin x = 1$ without looking at the minus sign."
      },
      {
       "t": "$7$",
       "fb": "It happens when $\\sin x = -1$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "That is the height of the midline.",
       "ok": false,
       "y": "Gave the midline."
      },
      {
       "t": "$5$",
       "fb": "That is the amplitude.",
       "ok": false,
       "y": "Gave the amplitude and left out the midline."
      }
     ],
     "sol": [
      {
       "p": "The sine is between $-1$ and $1$. Choose the end that makes $y$ largest."
      },
      {
       "w": "$\\sin x = -1$ gives $y = 2 - 5(-1) = 7$",
       "r": "Subtracting a negative number adds.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "midline $y = 2$, amplitude $5$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "f": "[[plot 0 380 -4 8 | fn 2-5sin(0.0174533x) ; 0 360 | ha 2 | pt 270,7 n (270°, 7) | step 90 2]]",
       "c": "The wave goes down first and reaches its top at $270^\\circ$."
      },
      {
       "k": "Midline plus amplitude is $2 + 5 = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read an equation",
     "stem": "Let $y = 5\\sin 3x - 1$, with $x$ in degrees.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write down the amplitude, the period and the equation of the midline.",
       "sol": [
        {
         "p": "Match the equation with $y = a\\sin bx + d$. Each number controls one feature."
        },
        {
         "w": "amplitude $= |a| = 5$",
         "r": "Read the number in front of the sine.",
         "m": "A1",
         "rules": [
          [
           "Sinusoidal form",
           "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
           "$a = 5$, $b = 3$, $d = -1$"
          ]
         ],
         "y": "Each constant stretches or slides the basic wave in one way."
        },
        {
         "w": "period $= \\dfrac{360^\\circ}{3} = 120^\\circ$",
         "r": "Divide $360^\\circ$ by the number in front of $x$.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 3$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "midline $y = -1$",
         "r": "Read the number added at the end.",
         "m": "A1"
        },
        {
         "k": "Three periods of $120^\\circ$ fill $360^\\circ$, as the $3$ in the equation says."
        }
       ],
       "ans": "Amplitude $5$, period $120^\\circ$, midline $y = -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the maximum and minimum values of $y$.",
       "sol": [
        {
         "p": "The wave goes one amplitude above and one amplitude below the midline."
        },
        {
         "w": "maximum $= -1 + 5 = 4$",
         "r": "Add the amplitude to the midline.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "$-1 \\pm 5$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "w": "minimum $= -1 - 5 = -6$",
         "r": "Subtract the amplitude.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 380 -7 5 | fn 5sin(0.0523599x)-1 ; 0 360 | ha -1 | dots 30,4 90,-6 | step 90 1]]",
         "c": "The wave stays between $-6$ and $4$, with the midline halfway."
        },
        {
         "k": "Halfway between $4$ and $-6$ is $-1$, the midline."
        }
       ],
       "ans": "Maximum $4$, minimum $-6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t7-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read a graph",
     "stem": "The graph shows a wave for $0^\\circ \\leq x \\leq 360^\\circ$.\n\n[[plot 0 380 -3 7 | fn 4cos(0.0349066x)+2 ; 0 360 | dots 0,6 90,-2 180,6 270,-2 360,6 | step 90 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the midline and the amplitude.",
       "sol": [
        {
         "p": "Read the highest and lowest values. The midline is halfway between them."
        },
        {
         "w": "maximum $6$, minimum $-2$",
         "r": "Read the heights of the marked points.",
         "m": "A1"
        },
        {
         "w": "midline $y = \\dfrac{6 + (-2)}{2} = 2$",
         "r": "Find the average of the two values.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "$\\max = 6$, $\\min = -2$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "w": "amplitude $= \\dfrac{6 - (-2)}{2} = 4$",
         "r": "Take half of the gap.",
         "m": "A1"
        },
        {
         "k": "From the midline, $2 + 4 = 6$ and $2 - 4 = -2$, the two heights read from the graph."
        }
       ],
       "ans": "Midline $y = 2$, amplitude $4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the period, and the number of full waves between $0^\\circ$ and $360^\\circ$.",
       "sol": [
        {
         "p": "Measure from one maximum to the next."
        },
        {
         "w": "period $= 180^\\circ - 0^\\circ = 180^\\circ$",
         "r": "The first two maximums are at $x = 0^\\circ$ and $x = 180^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Half period",
           "the time from a maximum to the next minimum is half the period",
           "maximum at $0^\\circ$, minimum at $90^\\circ$"
          ]
         ],
         "y": "A full cycle goes down and back up."
        },
        {
         "w": "$360^\\circ \\div 180^\\circ = 2$ waves",
         "r": "Divide the whole interval by the period.",
         "m": "A1"
        },
        {
         "k": "The wave has two low points, one in each full wave."
        }
       ],
       "ans": "Period $180^\\circ$, $2$ waves"
      }
     ],
     "marks": 5
    },
    {
     "id": "t7-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Where are the maximums?",
     "stem": "Let $y = 10 - 6\\cos 5x$ for $0^\\circ \\leq x \\leq 360^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the amplitude, the period and the range.",
       "sol": [
        {
         "p": "The amplitude is a distance, so it is positive even though $a = -6$."
        },
        {
         "w": "amplitude $= |-6| = 6$",
         "r": "Take the size of the number in front of the cosine.",
         "m": "A1",
         "rules": [
          [
           "Sinusoidal form",
           "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
           "$a = -6$, $b = 5$, $d = 10$"
          ]
         ],
         "y": "Each constant stretches or slides the basic wave in one way."
        },
        {
         "w": "period $= \\dfrac{360^\\circ}{5} = 72^\\circ$",
         "r": "Divide by the number in front of $x$.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 5$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$4 \\leq y \\leq 16$",
         "r": "Go $6$ below and $6$ above the midline $y = 10$.",
         "m": "A1"
        },
        {
         "k": "The range is $12$ units tall, twice the amplitude."
        }
       ],
       "ans": "Amplitude $6$, period $72^\\circ$, range $4 \\leq y \\leq 16$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the first value of $x$ where $y$ is a maximum, and the number of maximums.",
       "sol": [
        {
         "p": "Because of the minus sign, the wave starts at its lowest point. The first maximum comes half a period later."
        },
        {
         "w": "At $x = 0^\\circ$, $y = 10 - 6 = 4$, the minimum",
         "r": "Put $x = 0^\\circ$ in the equation.",
         "m": "M1"
        },
        {
         "w": "first maximum at $x = \\dfrac{72^\\circ}{2} = 36^\\circ$",
         "r": "Go forward by half a period.",
         "m": "A1",
         "rules": [
          [
           "Half period",
           "the time from a maximum to the next minimum is half the period",
           "period $72^\\circ$"
          ]
         ],
         "y": "A full cycle goes down and back up."
        },
        {
         "w": "$5$ maximums",
         "r": "There is one in each of the $5$ waves.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 380 0 18 | fn 10-6cos(0.0872665x) ; 0 360 | ha 10 | dots 36,16 108,16 180,16 252,16 324,16 | step 72 2]]",
         "c": ""
        },
        {
         "k": "$5 \\times 36^\\circ = 180^\\circ$ and $\\cos 180^\\circ = -1$, so $y = 10 + 6 = 16$."
        }
       ],
       "ans": "$x = 36^\\circ$; $5$ maximums"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Sketch sine and cosine graphs",
   "skills": "7.05",
   "topic": "Sine and cosine graphs",
   "uses": [
    4
   ],
   "goal": "Sketch a sine or cosine graph from its equation by marking the five key points of a wave.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Where is the minimum of $y = \\cos x$ for $0^\\circ \\leq x \\leq 360^\\circ$?",
     "opts": [
      {
       "t": "$(360^\\circ, -1)$",
       "fb": "At $360^\\circ$ the cosine is back to $1$.",
       "ok": false,
       "y": "Took the end of the wave as its lowest point."
      },
      {
       "t": "$(270^\\circ, -1)$",
       "fb": "That is the minimum of $y = \\sin x$.",
       "ok": false,
       "y": "Used the sine graph."
      },
      {
       "t": "$(180^\\circ, -1)$",
       "fb": "Half a turn takes the point to the left end of the unit circle.",
       "ok": true
      },
      {
       "t": "$(90^\\circ, 0)$",
       "fb": "The graph crosses the axis there.",
       "ok": false,
       "y": "Chose a zero in place of a minimum."
      }
     ],
     "sol": [
      {
       "p": "Cosine is the $x$-coordinate on the unit circle. It is smallest at the point on the far left."
      },
      {
       "w": "The leftmost point is at $180^\\circ$",
       "r": "Half a turn from the start.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "$\\theta = 180^\\circ$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -1.000,0.000 | pt -1.000,0.000 w P]]",
       "c": "$P$ is $1$ to the left of the center."
      },
      {
       "w": "$\\cos 180^\\circ = -1$",
       "r": "Read the $x$-coordinate."
      },
      {
       "k": "The cosine graph falls from $1$ at $0^\\circ$ to $-1$, then climbs back to $1$ at $360^\\circ$, so its low point is in the middle."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to sketch $y = 3\\sin 2x + 1$. How far apart are the five key points of one wave?",
     "opts": [
      {
       "t": "$90^\\circ$",
       "fb": "That is for a period of $360^\\circ$.",
       "ok": false,
       "y": "Left out the $2$ in front of $x$."
      },
      {
       "t": "$36^\\circ$",
       "fb": "Five points make four gaps.",
       "ok": false,
       "y": "Divided the period by $5$."
      },
      {
       "t": "$45^\\circ$",
       "fb": "The period is $180^\\circ$, and a wave has four equal parts.",
       "ok": true
      },
      {
       "t": "$180^\\circ$",
       "fb": "That is the whole period.",
       "ok": false,
       "y": "Did not divide the wave into quarters."
      }
     ],
     "sol": [
      {
       "p": "Find the period first. The key points cut one wave into four equal parts."
      },
      {
       "w": "period $= \\dfrac{360^\\circ}{2} = 180^\\circ$",
       "r": "Divide by the number in front of $x$.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 2$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$180^\\circ \\div 4 = 45^\\circ$",
       "r": "Divide the wave into quarters."
      },
      {
       "f": "[[plot -10 200 -3 5 | fn 3sin(0.0349066x)+1 ; 0 180 | ha 1 | dots 0,1 45,4 90,1 135,-2 180,1 | step 45 1]]",
       "c": "The points are middle, top, middle, bottom, middle."
      },
      {
       "k": "Counting on in steps of $45^\\circ$ from $0^\\circ$, the fifth point lands on $180^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Where does the graph of $y = -2\\cos x$ start, at $x = 0^\\circ$?",
     "opts": [
      {
       "t": "At the midline, $(0^\\circ, 0)$",
       "fb": "Sine starts at the midline, cosine does not.",
       "ok": false,
       "y": "Used $\\sin 0^\\circ = 0$."
      },
      {
       "t": "At $(0^\\circ, -1)$",
       "fb": "The factor $2$ also changes the height.",
       "ok": false,
       "y": "Used the sign and left out the $2$."
      },
      {
       "t": "At its minimum, $(0^\\circ, -2)$",
       "fb": "$\\cos 0^\\circ = 1$, and the minus sign turns the wave over.",
       "ok": true
      },
      {
       "t": "At its maximum, $(0^\\circ, 2)$",
       "fb": "This is $y = 2\\cos x$.",
       "ok": false,
       "y": "Left out the minus sign."
      }
     ],
     "sol": [
      {
       "p": "Put $x = 0^\\circ$ in the equation."
      },
      {
       "w": "$y = -2\\cos 0^\\circ = -2(1) = -2$",
       "r": "Cosine starts at $1$.",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "$f(x) = 2\\cos x$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "f": "[[plot 0 380 -3 3 | fd 2cos(0.0174533x) ; 0 360 | fn -2cos(0.0174533x) ; 0 360 | pt 0,-2 e start | step 90 1]]",
       "c": "The dashed curve is $y = 2\\cos x$. The solid curve is its mirror image."
      },
      {
       "k": "The lowest value the wave can reach is $-2$, so it does start at a minimum."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation matches the graph?\n\n[[plot 0 380 -2 4 | fn 2sin(0.0174533x)+1 ; 0 360 | dots 0,1 90,3 180,1 270,-1 360,1 | step 90 1]]",
     "opts": [
      {
       "t": "$y = 3\\sin x$",
       "fb": "Its midline is $y = 0$.",
       "ok": false,
       "y": "Took the maximum for the amplitude."
      },
      {
       "t": "$y = 2\\sin x + 1$",
       "fb": "It starts on the midline $y = 1$ and goes up by $2$.",
       "ok": true
      },
      {
       "t": "$y = 2\\cos x + 1$",
       "fb": "That graph starts at its maximum, $(0^\\circ, 3)$.",
       "ok": false,
       "y": "Mixed up the starting points of sine and cosine."
      },
      {
       "t": "$y = \\sin 2x + 1$",
       "fb": "That graph has two waves in $360^\\circ$ and height $1$.",
       "ok": false,
       "y": "Put the amplitude in front of $x$."
      }
     ],
     "sol": [
      {
       "p": "Look at the start, the midline and the height, in that order."
      },
      {
       "w": "starts at the middle and rises: sine",
       "r": "Sine starts at its midline."
      },
      {
       "w": "midline $y = \\dfrac{3 + (-1)}{2} = 1$, amplitude $\\dfrac{3 - (-1)}{2} = 2$",
       "r": "Use the highest and lowest values.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "$\\max = 3$, $\\min = -1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "k": "At $x = 90^\\circ$ the equation gives $2(1) + 1 = 3$, the top point on the graph."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A taller sine wave",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Copy and complete the values of $y = 3\\sin x$.\n\n| $x$ ¦ $0^\\circ$ ¦ $90^\\circ$ ¦ $180^\\circ$ ¦ $270^\\circ$ ¦ $360^\\circ$\n| $y$ ¦  ¦  ¦  ¦  ¦",
       "sol": [
        {
         "p": "These are the five key angles. Find each sine, then multiply by $3$."
        },
        {
         "w": "$\\sin x = 0, 1, 0, -1, 0$",
         "r": "Read the $y$-coordinates from the unit circle.",
         "m": "M1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "$\\theta = 0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ, 360^\\circ$"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "$y = 0, 3, 0, -3, 0$",
         "r": "Multiply each value by $3$.",
         "m": "A1"
        },
        {
         "k": "The highest and lowest values are $3$ and $-3$, which fits an amplitude of $3$."
        }
       ],
       "ans": "$0, 3, 0, -3, 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch $y = 3\\sin x$ for $0^\\circ \\leq x \\leq 360^\\circ$.",
       "sol": [
        {
         "p": "Plot the five points from part (a) and join them with a smooth curve."
        },
        {
         "w": "[[plot 0 380 -4 4 | dots 0,0 90,3 180,0 270,-3 360,0 | step 90 1]]",
         "r": "Mark the five key points.",
         "m": "M1",
         "rules": [
          [
           "Sinusoidal form",
           "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
           "$a = 3$, $b = 1$, $c = 0$, $d = 0$"
          ]
         ],
         "y": "Each constant stretches or slides the basic wave in one way."
        },
        {
         "w": "[[plot 0 380 -4 4 | fn 3sin(0.0174533x) ; 0 360 | dots 0,0 90,3 180,0 270,-3 360,0 | step 90 1]]",
         "r": "Join them with a curve that is rounded at the top and bottom.",
         "m": "A1"
        },
        {
         "k": "One full wave fits in $360^\\circ$, because nothing multiplies $x$."
        }
       ],
       "ans": "One wave through $(0^\\circ, 0)$, $(90^\\circ, 3)$, $(180^\\circ, 0)$, $(270^\\circ, -3)$, $(360^\\circ, 0)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t7-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A cosine graph with two waves",
     "stem": "Let $y = 2\\cos 2x - 1$ for $0^\\circ \\leq x \\leq 360^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write down the amplitude, the period and the equation of the midline.",
       "sol": [
        {
         "p": "Compare with $y = a\\cos bx + d$."
        },
        {
         "w": "amplitude $2$ and midline $y = -1$",
         "r": "Read $a$ and $d$.",
         "m": "A1A1",
         "rules": [
          [
           "Sinusoidal form",
           "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
           "$a = 2$, $b = 2$, $d = -1$"
          ]
         ],
         "y": "Each constant stretches or slides the basic wave in one way."
        },
        {
         "w": "period $= \\dfrac{360^\\circ}{2} = 180^\\circ$",
         "r": "Divide by the number in front of $x$.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 2$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "k": "The graph should show two waves up to $360^\\circ$, since $2 \\times 180^\\circ = 360^\\circ$."
        }
       ],
       "ans": "Amplitude $2$, period $180^\\circ$, midline $y = -1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph.",
       "sol": [
        {
         "p": "Draw the midline first, then mark points a quarter of a period apart, which is $45^\\circ$."
        },
        {
         "w": "[[plot 0 380 -4 2 | ha -1 | dots 0,1 45,-1 90,-3 135,-1 180,1 | step 45 1]]",
         "r": "Cosine starts at the top: $-1 + 2 = 1$. Then go to the middle, bottom, middle, top.",
         "m": "M1A1",
         "rules": [
          [
           "Half period",
           "the time from a maximum to the next minimum is half the period",
           "top at $0^\\circ$, bottom at $90^\\circ$"
          ]
         ],
         "y": "A full cycle goes down and back up."
        },
        {
         "w": "[[plot 0 380 -4 2 | ha -1 | fn 2cos(0.0349066x)-1 ; 0 360 | dots 0,1 90,-3 180,1 270,-3 360,1 | step 90 1]]",
         "r": "Join the points and repeat the wave up to $360^\\circ$.",
         "m": "A1"
        },
        {
         "k": "At $x = 270^\\circ$ the equation gives $2\\cos 540^\\circ - 1 = -2 - 1 = -3$, a low point as drawn."
        }
       ],
       "ans": "Two waves between $y = -3$ and $y = 1$, with maximums at $0^\\circ$, $180^\\circ$ and $360^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t7-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A long wave that starts by falling",
     "stem": "Let $y = 4 - 3\\sin\\dfrac{x}{2}$ for $0^\\circ \\leq x \\leq 720^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the period, the maximum value and the minimum value.",
       "sol": [
        {
         "p": "Here $b = \\dfrac12$. A number smaller than $1$ makes the wave longer."
        },
        {
         "w": "period $= 360^\\circ \\div \\dfrac12 = 720^\\circ$",
         "r": "Divide by one half, which doubles it.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = \\dfrac12$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "maximum $4 + 3 = 7$, minimum $4 - 3 = 1$",
         "r": "Go one amplitude each way from the midline $y = 4$.",
         "m": "A1A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "midline $y = 4$, amplitude $3$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "k": "The interval is one period long, so exactly one wave should be drawn."
        }
       ],
       "ans": "Period $720^\\circ$, maximum $7$, minimum $1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph and label the maximum and the minimum.",
       "sol": [
        {
         "p": "A sine wave starts at the midline. The minus sign makes it go down first."
        },
        {
         "w": "quarter period $= 180^\\circ$",
         "r": "Divide $720^\\circ$ by $4$ to place the key points.",
         "m": "M1"
        },
        {
         "w": "[[plot 0 760 0 8 | ha 4 | fn 4-3sin(0.0087266x) ; 0 720 | pt 180,1 s (180°, 1) | pt 540,7 n (540°, 7) | dots 0,4 360,4 720,4 | step 180 1]]",
         "r": "Middle, bottom, middle, top, middle.",
         "m": "A1A1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "the wave $3\\sin\\dfrac x2$ is turned over"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "k": "At $x = 180^\\circ$: $4 - 3\\sin 90^\\circ = 1$, the minimum."
        }
       ],
       "ans": "One wave from $(0^\\circ, 4)$, with minimum $(180^\\circ, 1)$ and maximum $(540^\\circ, 7)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $x$ in the interval is $y = 4$?",
       "sol": [
        {
         "p": "$y = 4$ is the midline, so look for the points where the wave crosses it."
        },
        {
         "w": "$4 - 3\\sin\\dfrac x2 = 4$ gives $\\sin\\dfrac x2 = 0$",
         "r": "Put $y = 4$ and simplify.",
         "m": "M1"
        },
        {
         "w": "$x = 0^\\circ, 360^\\circ, 720^\\circ$",
         "r": "The inside, $\\dfrac x2$, is $0^\\circ$, $180^\\circ$ or $360^\\circ$.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "$\\sin\\theta = 0$ at $0^\\circ$, $180^\\circ$, $360^\\circ$"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The sketch meets the dashed midline at its start, in the middle and at its end."
        }
       ],
       "ans": "$x = 0^\\circ, 360^\\circ, 720^\\circ$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Write equations of waves",
   "skills": "7.06",
   "topic": "Sine and cosine graphs",
   "uses": [
    4
   ],
   "goal": "Write a sine or cosine equation from a graph or from its highest and lowest points.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p6-m1",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A graph starts at its maximum at $x = 0$. Which form fits best?",
     "opts": [
      {
       "t": "$y = a\\sin bx + d$",
       "fb": "Sine begins at the midline.",
       "ok": false,
       "y": "Used sine."
      },
      {
       "t": "$y = a\\cos bx + d$ with $a > 0$",
       "fb": "Cosine begins at its highest point.",
       "ok": true
      },
      {
       "t": "$y = -a\\cos bx + d$",
       "fb": "A negative cosine starts at the lowest point.",
       "ok": false,
       "y": "Got the sign wrong."
      },
      {
       "t": "$y = a\\tan bx$",
       "fb": "Tangent has no maximum.",
       "ok": false,
       "y": "Chose a graph without a peak."
      }
     ],
     "sol": [
      {
       "p": "Compare the starting height of the basic graphs."
      },
      {
       "w": "$\\cos 0 = 1$ is the top",
       "r": "Cosine starts at a peak.",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "cosine at $0$"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "f": "[[plot -0.5 6.8 -1.6 1.6 | fn cos(x) ; 0 6.2832 | pt 0,1 ne start | pix 2 | step 1 1]]",
       "c": ""
      },
      {
       "k": "At $x = 0$ the value is $a + d$, the maximum."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "A wave has a maximum at $(0^\\circ, 9)$, and its next minimum is at $(60^\\circ, 1)$. What is its period?",
     "opts": [
      {
       "t": "$120^\\circ$",
       "fb": "From a maximum to the next minimum is half of a wave.",
       "ok": true
      },
      {
       "t": "$240^\\circ$",
       "fb": "The distance has to be doubled once.",
       "ok": false,
       "y": "Took maximum to minimum as a quarter of a wave."
      },
      {
       "t": "$6^\\circ$",
       "fb": "That is $360 \\div 60$, which is not a length on the $x$-axis.",
       "ok": false,
       "y": "Divided $360^\\circ$ by the distance."
      },
      {
       "t": "$60^\\circ$",
       "fb": "This is only half of the period.",
       "ok": false,
       "y": "Took maximum to minimum as a whole wave."
      }
     ],
     "sol": [
      {
       "p": "Decide what part of a wave you can see between the two points."
      },
      {
       "w": "half period $= 60^\\circ - 0^\\circ = 60^\\circ$",
       "r": "A wave goes from its top to its bottom in half of a period.",
       "rules": [
        [
         "Half period",
         "the time from a maximum to the next minimum is half the period",
         "maximum at $0^\\circ$, minimum at $60^\\circ$"
        ]
       ],
       "y": "A full cycle goes down and back up."
      },
      {
       "w": "period $= 2 \\times 60^\\circ = 120^\\circ$",
       "r": "Double it."
      },
      {
       "f": "[[plot -5 130 0 10 | fn 5+4cos(0.0523599x) ; 0 120 | dots 0,9 60,1 120,9 | step 30 1]]",
       "c": "The next maximum is at $120^\\circ$."
      },
      {
       "k": "The points $0^\\circ$, $60^\\circ$, $120^\\circ$ are top, bottom, top, which is one whole wave."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A wave has period $72^\\circ$. What is $b$ in $y = \\sin bx$?",
     "opts": [
      {
       "t": "$288$",
       "fb": "Divide, do not subtract.",
       "ok": false,
       "y": "Subtracted the period from $360$."
      },
      {
       "t": "$72$",
       "fb": "$b$ counts waves, it is not the period.",
       "ok": false,
       "y": "Used the period as $b$."
      },
      {
       "t": "$5$",
       "fb": "Five waves of $72^\\circ$ fill $360^\\circ$.",
       "ok": true
      },
      {
       "t": "$\\dfrac15$",
       "fb": "That would give a period of $1800^\\circ$.",
       "ok": false,
       "y": "Divided the wrong way round."
      }
     ],
     "sol": [
      {
       "p": "The period is $360^\\circ$ divided by $b$, so $b$ is $360^\\circ$ divided by the period."
      },
      {
       "w": "$72^\\circ = \\dfrac{360^\\circ}{b}$",
       "r": "Put the period in the formula.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $= 72^\\circ$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$b = \\dfrac{360^\\circ}{72^\\circ} = 5$",
       "r": "Swap $b$ and the period."
      },
      {
       "k": "The wave repeats often, so $b$ should be greater than $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation has the same graph as $y = \\cos x$?",
     "opts": [
      {
       "t": "$y = \\sin(x - 90^\\circ)$",
       "fb": "At $x = 0^\\circ$ this gives $-1$.",
       "ok": false,
       "y": "Moved the graph to the right."
      },
      {
       "t": "$y = -\\sin x$",
       "fb": "At $x = 0^\\circ$ this gives $0$.",
       "ok": false,
       "y": "Turned the graph over in place of moving it."
      },
      {
       "t": "$y = \\sin(90^\\circ x)$",
       "fb": "This changes the period.",
       "ok": false,
       "y": "Multiplied by $90$ in place of adding."
      },
      {
       "t": "$y = \\sin(x + 90^\\circ)$",
       "fb": "The sine graph moved $90^\\circ$ to the left starts at its maximum.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Cosine starts at its top. Find how far the sine graph has to move for its top to be at $0^\\circ$."
      },
      {
       "w": "The first top of $y = \\sin x$ is at $90^\\circ$",
       "r": "$\\sin 90^\\circ = 1$.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "$\\theta = 90^\\circ$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "w": "Move the graph $90^\\circ$ left: $y = \\sin(x + 90^\\circ)$",
       "r": "A move to the left adds inside the bracket.",
       "rules": [
        [
         "Sinusoidal form",
         "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
         "$c = -90^\\circ$"
        ]
       ],
       "y": "Each constant stretches or slides the basic wave in one way."
      },
      {
       "f": "[[plot -100 380 -2 2 | fd sin(0.0174533x) ; -90 360 | fn cos(0.0174533x) ; -90 360 | dots 90,1 0,1 | step 90 1]]",
       "c": "The dashed curve is sine and the solid curve is cosine. The marked tops are $90^\\circ$ apart."
      },
      {
       "k": "At $x = 0^\\circ$: $\\sin 90^\\circ = 1 = \\cos 0^\\circ$. At $x = 90^\\circ$: $\\sin 180^\\circ = 0 = \\cos 90^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A sine wave from its graph",
     "stem": "The graph shows $y = a\\sin bx + d$.\n\n[[plot 0 380 -3 7 | fn 4sin(0.0349066x)+2 ; 0 360 | dots 0,2 45,6 135,-2 180,2 | step 45 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $a$ and $d$.",
       "sol": [
        {
         "p": "Use the highest and lowest values for the midline and the amplitude."
        },
        {
         "w": "$d = \\dfrac{6 + (-2)}{2} = 2$",
         "r": "The midline is halfway between the maximum and the minimum.",
         "m": "A1",
         "rules": [
          [
           "Highest and lowest values",
           "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
           "$\\max = 6$, $\\min = -2$"
          ]
         ],
         "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
        },
        {
         "w": "$a = \\dfrac{6 - (-2)}{2} = 4$",
         "r": "The wave rises first, so $a$ is positive.",
         "m": "A1"
        },
        {
         "k": "The graph starts at height $2$, and a sine wave starts on its midline."
        }
       ],
       "ans": "$a = 4$, $d = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $b$ and write the equation.",
       "sol": [
        {
         "p": "Read the period from the graph, then divide $360^\\circ$ by it."
        },
        {
         "w": "period $= 180^\\circ$, so $b = \\dfrac{360^\\circ}{180^\\circ} = 2$",
         "r": "One full wave ends at the point $(180^\\circ, 2)$.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "period $180^\\circ$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$y = 4\\sin 2x + 2$",
         "r": "Put the three numbers together.",
         "m": "A1"
        },
        {
         "k": "At $x = 135^\\circ$: $4\\sin 270^\\circ + 2 = -2$, as marked on the graph."
        }
       ],
       "ans": "$y = 4\\sin 2x + 2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t7-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A wave that starts at the bottom",
     "stem": "A wave has a minimum at $(0^\\circ, 2)$, and the next maximum is at $(45^\\circ, 8)$.\n\n[[plot 0 100 0 9 | fn 5-3cos(0.0698132x) ; 0 90 | pt 0,2 e (0°, 2) | pt 45,8 n (45°, 8) | step 15 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write an equation in the form $y = a\\cos bx + d$.",
       "sol": [
        {
         "p": "A cosine wave starts at its top. This one starts at its bottom, so $a$ is negative."
        },
        {
         "w": "$d = \\dfrac{8 + 2}{2} = 5$",
         "r": "Find the midline.",
         "m": "A1",
         "rules": [
          [
           "Highest and lowest values",
           "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
           "$\\max = 8$, $\\min = 2$"
          ]
         ],
         "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
        },
        {
         "w": "$|a| = \\dfrac{8 - 2}{2} = 3$, so $a = -3$",
         "r": "The wave starts at the minimum.",
         "m": "A1"
        },
        {
         "w": "period $= 2 \\times 45^\\circ = 90^\\circ$, so $b = \\dfrac{360^\\circ}{90^\\circ} = 4$",
         "r": "Minimum to maximum is half of a wave.",
         "m": "M1",
         "rules": [
          [
           "Half period",
           "the time from a maximum to the next minimum is half the period",
           "from $0^\\circ$ to $45^\\circ$"
          ]
         ],
         "y": "A full cycle goes down and back up."
        },
        {
         "w": "$y = -3\\cos 4x + 5$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "$x = 0^\\circ$ gives $-3 + 5 = 2$, and $x = 45^\\circ$ gives $-3\\cos 180^\\circ + 5 = 8$."
        }
       ],
       "ans": "$y = -3\\cos 4x + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the exact value of $y$ when $x = 15^\\circ$.",
       "sol": [
        {
         "p": "Work out the angle $4x$ first, because it is an exact-value angle."
        },
        {
         "w": "$y = -3\\cos 60^\\circ + 5$",
         "r": "$4 \\times 15^\\circ = 60^\\circ$.",
         "m": "M1"
        },
        {
         "w": "$y = -3\\left(\\dfrac12\\right) + 5 = 3.5$",
         "r": "Use $\\cos 60^\\circ = \\dfrac12$.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           "$\\theta = 60^\\circ$"
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The point $(15^\\circ, 3.5)$ is between the minimum $2$ and the midline $5$, a third of the way to $45^\\circ$."
        }
       ],
       "ans": "$3.5$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t7-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "One graph, two equations",
     "stem": "The graph shows a wave with a maximum at $(40^\\circ, 5)$ and its next minimum at $(100^\\circ, -1)$.\n\n[[plot 0 200 -2 6 | fn 3cos(0.0523599(x-40))+2 ; 0 190 | pt 40,5 n (40°, 5) | pt 100,-1 s (100°, −1) | step 20 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the amplitude, the midline and the value of $b$.",
       "sol": [
        {
         "p": "The two given points are half of a wave apart."
        },
        {
         "w": "amplitude $= \\dfrac{5 - (-1)}{2} = 3$, midline $y = \\dfrac{5 + (-1)}{2} = 2$",
         "r": "Use the highest and lowest values.",
         "m": "A1A1",
         "rules": [
          [
           "Highest and lowest values",
           "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
           "$\\max = 5$, $\\min = -1$"
          ]
         ],
         "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
        },
        {
         "w": "period $= 2(100^\\circ - 40^\\circ) = 120^\\circ$, so $b = 3$",
         "r": "Double the half period, then divide $360^\\circ$ by it.",
         "m": "A1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "period $120^\\circ$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "k": "The next maximum should be at $40^\\circ + 120^\\circ = 160^\\circ$, and the graph shows a top there."
        }
       ],
       "ans": "Amplitude $3$, midline $y = 2$, $b = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation in the form $y = a\\cos(b(x - c)) + d$.",
       "sol": [
        {
         "p": "A cosine wave starts at a maximum. Let $c$ be the shift that puts this start at the first top."
        },
        {
         "w": "$c = 40^\\circ$",
         "r": "Move the start of the cosine wave to its first top.",
         "m": "M1",
         "rules": [
          [
           "Sinusoidal form",
           "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
           "$a = 3$, $b = 3$, $c = 40^\\circ$, $d = 2$"
          ]
         ],
         "y": "Each constant stretches or slides the basic wave in one way."
        },
        {
         "w": "$y = 3\\cos(3(x - 40^\\circ)) + 2$",
         "r": "Subtract the shift inside the bracket.",
         "m": "A1"
        },
        {
         "k": "$x = 100^\\circ$ gives $3\\cos 180^\\circ + 2 = -1$, the minimum."
        }
       ],
       "ans": "$y = 3\\cos(3(x - 40^\\circ)) + 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write the equation using sine, and explain why both equations are correct.",
       "sol": [
        {
         "p": "A sine wave starts on the midline, going up. That happens a quarter of a period before the maximum."
        },
        {
         "w": "$40^\\circ - \\dfrac{120^\\circ}{4} = 10^\\circ$",
         "r": "Go back a quarter of a wave from the top.",
         "m": "M1"
        },
        {
         "f": "[[plot 0 200 -2 6 | ha 2 | fn 3cos(0.0523599(x-40))+2 ; 0 190 | pt 10,2 nw 10° | pt 40,5 n 40° | step 20 1]]",
         "c": "The wave crosses the midline, going up, at $10^\\circ$."
        },
        {
         "w": "$y = 3\\sin(3(x - 10^\\circ)) + 2$",
         "r": "The two equations describe one curve, measured from different starting points.",
         "m": "A1",
         "rules": [
          [
           "Sinusoidal form",
           "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
           "$a = 3$, $b = 3$, $c = 10^\\circ$, $d = 2$"
          ]
         ],
         "y": "Each constant stretches or slides the basic wave in one way."
        },
        {
         "k": "At $x = 40^\\circ$ the sine form gives $3\\sin 90^\\circ + 2 = 5$, the same maximum."
        }
       ],
       "ans": "$y = 3\\sin(3(x - 10^\\circ)) + 2$; both start one wave at a different point of the same curve"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Models with sine and cosine",
   "skills": "7.07",
   "topic": "Sine and cosine graphs",
   "uses": [
    6
   ],
   "goal": "Use sine and cosine models for things that repeat, and build a model from data.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In $h(t) = a\\cos bt + d$, what does $d$ represent?",
     "opts": [
      {
       "t": "The largest height",
       "fb": "That is $d + |a|$.",
       "ok": false,
       "y": "Took the midline for the maximum."
      },
      {
       "t": "The average height",
       "fb": "The wave moves equally above and below it.",
       "ok": true
      },
      {
       "t": "The amplitude",
       "fb": "That is $|a|$.",
       "ok": false,
       "y": "Swapped the constants."
      },
      {
       "t": "The time for one cycle",
       "fb": "That is $2\\pi/b$.",
       "ok": false,
       "y": "Read a constant as the period."
      }
     ],
     "sol": [
      {
       "p": "The cosine averages zero, so the constant sets the middle."
      },
      {
       "w": "$h$ moves between $d - |a|$ and $d + |a|$",
       "r": "Find the extreme heights.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "midline $y = d$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "f": "[[plot -0.5 13 -1 9 | fn 3cos(0.5236x)+4 | ha 4 | name 11,4.5 y = d]]",
       "c": "The wave swings about the line y = d."
      },
      {
       "k": "The average of the highest $7$ and lowest $1$ is $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A Ferris wheel rider starts at the lowest point at $t = 0$. Which form fits, with $a > 0$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$h = a\\cos bt + d$",
       "fb": "This starts at the top.",
       "ok": false,
       "y": "Used a positive cosine."
      },
      {
       "t": "$h = -a\\sin bt + d$",
       "fb": "This starts at the midline and goes down.",
       "ok": false,
       "y": "Chose a sine with a reversed sign."
      },
      {
       "t": "$h = a\\sin bt + d$",
       "fb": "This starts at the midline.",
       "ok": false,
       "y": "Used sine."
      },
      {
       "t": "$h = -a\\cos bt + d$",
       "fb": "A negative cosine begins at the bottom.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare each function at time zero."
      },
      {
       "f": "[[plot 0 7 -1.5 5 | pix 1 | noyt | fn 2-1.5cos(x) ; 0 6.28 | dash 0,2 | dots 0,0.5 | tag 3.5,2 s d | xl t | yl h]]",
       "c": "The height starts at its lowest value, then rises."
      },
      {
       "w": "$-a\\cos 0 + d = d - a$",
       "r": "The lowest point.",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "cosine at $0$"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "k": "At $t = 0$ the height equals the midline minus the radius."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p7-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The temperature in a town is highest, $31^\\circ$C, and lowest, $17^\\circ$C, once each year. What is the amplitude of a sinusoidal model?",
     "opts": [
      {
       "t": "$24$",
       "fb": "That is the midline.",
       "ok": false,
       "y": "Averaged the values."
      },
      {
       "t": "$14$",
       "fb": "That is the whole range.",
       "ok": false,
       "y": "Did not halve."
      },
      {
       "t": "$7$",
       "fb": "Half the difference.",
       "ok": true
      },
      {
       "t": "$48$",
       "fb": "That is the sum.",
       "ok": false,
       "y": "Added the extremes."
      }
     ],
     "sol": [
      {
       "p": "Amplitude is half of the spread."
      },
      {
       "f": "[[plot -1 13 -4 38 | fn 24-7*cos(0.5236*x) ; 0 12 | ha 31 | ha 17 | ha 24 | seg 6,24 6,31 -- | tag 6.1,27.5 e ? | xl months | yl temperature (°C) | step 2 5]]",
       "c": "The amplitude is half of the distance from the lowest to the highest."
      },
      {
       "w": "$\\dfrac{31 - 17}{2} = 7$",
       "r": "Halve the difference of the extremes.",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         ""
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "k": "The midline plus seven gives the hottest value."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p7-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "The height of a point on a turning wheel repeats every $20$ seconds. What is $b$ in $h = a\\cos(bt)^\\circ + d$, with $t$ in seconds?",
     "opts": [
      {
       "t": "$\\dfrac{1}{20}$",
       "fb": "That is the number of turns each second.",
       "ok": false,
       "y": "Left out the $360^\\circ$."
      },
      {
       "t": "$20$",
       "fb": "That is the period.",
       "ok": false,
       "y": "Used the period as $b$."
      },
      {
       "t": "$18$",
       "fb": "The angle grows by $18^\\circ$ each second and reaches $360^\\circ$ after $20$ s.",
       "ok": true
      },
      {
       "t": "$7200$",
       "fb": "Divide $360$ by the period.",
       "ok": false,
       "y": "Multiplied by the period."
      }
     ],
     "sol": [
      {
       "p": "One full wave is $360^\\circ$. Find how many degrees pass in one second."
      },
      {
       "w": "$b = \\dfrac{360}{20} = 18$",
       "r": "Divide one turn by the time for one turn.",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $20$ s"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "After $20$ s the angle is $18 \\times 20 = 360$ degrees, one whole turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A carousel horse",
     "stem": "A wooden horse on a carousel moves up and down. Its height is $h = 120 + 20\\sin(30t)^\\circ$ cm, where $t$ is the time in seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the greatest and least heights.",
       "sol": [
        {
         "p": "The sine is between $-1$ and $1$, so the height moves $20$ cm each way from $120$ cm."
        },
        {
         "w": "greatest $= 120 + 20 = 140$ cm",
         "r": "Use $\\sin = 1$.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "midline $120$, amplitude $20$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "w": "least $= 120 - 20 = 100$ cm",
         "r": "Use $\\sin = -1$.",
         "m": "A1"
        },
        {
         "k": "The average of $140$ and $100$ is $120$, the number added in the model."
        }
       ],
       "ans": "$140$ cm and $100$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the period.",
       "sol": [
        {
         "p": "Each second adds $30^\\circ$ to the angle. Find when it reaches a full turn."
        },
        {
         "w": "period $= \\dfrac{360}{30}$",
         "r": "Divide $360^\\circ$ by the number in front of $t$.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "$b = 30$"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$12$ seconds",
         "r": "Keep the unit of $t$.",
         "m": "A1"
        },
        {
         "k": "$30^\\circ$ a second for $12$ seconds is $360^\\circ$, one whole wave."
        }
       ],
       "ans": "$12$ seconds"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the height after $5$ seconds.",
       "sol": [
        {
         "p": "Put the time in the model and work out the angle first."
        },
        {
         "w": "$h = 120 + 20\\sin 150^\\circ$",
         "r": "$30 \\times 5 = 150$.",
         "m": "M1"
        },
        {
         "w": "$h = 120 + 20(0.5) = 130$ cm",
         "r": "$\\sin 150^\\circ = \\sin 30^\\circ = 0.5$.",
         "m": "A1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$150^\\circ$ has reference angle $30^\\circ$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "f": "[[plot 0 13 80 145 | fn 120+20sin(0.5235988x) ; 0 12 | ha 120 | pt 5,130 ne (5, 130) | xl t | yl h | step 1 10]]",
         "c": "The horse is on its way down and is still above the midline."
        },
        {
         "k": "The value is between the least height $100$ cm and the greatest height $140$ cm."
        }
       ],
       "ans": "$130$ cm"
      }
     ],
     "marks": 6
    },
    {
     "id": "t7-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Hours of daylight",
     "stem": "In a city, the number of hours of daylight in month $m$ is modelled by $H = 12 + 3.5\\sin(30(m - 3))^\\circ$, where $m = 1$ is January.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the greatest number of hours of daylight and the month when it happens.",
       "sol": [
        {
         "p": "$H$ is greatest when the sine is $1$, which needs an angle of $90^\\circ$."
        },
        {
         "w": "$12 + 3.5 = 15.5$ hours",
         "r": "Add the amplitude to the midline.",
         "m": "A1",
         "rules": [
          [
           "Amplitude and midline",
           "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
           "midline $12$, amplitude $3.5$"
          ]
         ],
         "y": "The wave swings equally far above and below its middle."
        },
        {
         "w": "$30(m - 3) = 90$, so $m = 6$, June",
         "r": "Solve for the month.",
         "m": "A1"
        },
        {
         "k": "The wave starts at month $3$, and a quarter of a $12$-month period later is month $6$."
        }
       ],
       "ans": "$15.5$ hours, in June"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the number of hours in October.",
       "sol": [
        {
         "p": "October is month $10$."
        },
        {
         "w": "$H = 12 + 3.5\\sin(210^\\circ)$",
         "r": "$30(10 - 3) = 210$.",
         "m": "M1"
        },
        {
         "w": "$H = 10.25 \\approx 10.3$ hours",
         "r": "Use degree mode.",
         "m": "A1",
         "rules": [
          [
           "Radian and degree mode",
           "use radian mode for angles in radians and degree mode for angles in degrees",
           "degree mode"
          ]
         ],
         "y": "The calculator reads the same number as a different angle in each mode: $\\sin 30$ is $\\sin$ of $30$ radians or of $30^\\circ$."
        },
        {
         "k": "October is after the September midline, so fewer than $12$ hours makes sense."
        }
       ],
       "ans": "$10.3$ hours"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Use a graph to find for how many months of the year there are more than $14$ hours of daylight.",
       "sol": [
        {
         "p": "Draw the model and the line $H = 14$. Find where they meet, then subtract."
        },
        {
         "w": "[[plot 0 13 0 17 | fn 12+3.5sin(0.5235988(x-3)) ; 0 12 | ha 14 | pt 4.16,14 nw 4.16 | pt 7.84,14 ne 7.84 | xl m | yl H | step 1 2]]",
         "r": "Use the intersection tool on your calculator.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "meeting points of $H = 12 + 3.5\\sin(30(m - 3))^\\circ$ and $H = 14$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$m = 4.162\\ldots$ and $m = 7.837\\ldots$",
         "r": "The curve is above the line between these values.",
         "m": "A1"
        },
        {
         "w": "$7.837\\ldots - 4.162\\ldots = 3.68$ months",
         "r": "Subtract the unrounded values.",
         "m": "A1"
        },
        {
         "k": "The two times are the same distance from June: $6 - 4.16 = 1.84$ and $7.84 - 6 = 1.84$."
        }
       ],
       "ans": "$3.68$ months"
      }
     ],
     "marks": 7
    },
    {
     "id": "t7-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A bicycle pedal",
     "stem": "A cyclist pedals steadily. The table shows the height, $h$ cm, of one pedal above the ground at time $t$ seconds.\n\n| $t$ ¦ $0$ ¦ $0.25$ ¦ $0.5$ ¦ $0.75$ ¦ $1$\n| $h$ ¦ $47$ ¦ $30$ ¦ $13$ ¦ $30$ ¦ $47$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the amplitude, the midline and the period.",
       "sol": [
        {
         "p": "The table shows one full turn, from the top back to the top."
        },
        {
         "w": "amplitude $= \\dfrac{47 - 13}{2} = 17$",
         "r": "Take half of the gap between the greatest and least heights.",
         "m": "A1",
         "rules": [
          [
           "Highest and lowest values",
           "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
           "$\\max = 47$, $\\min = 13$"
          ]
         ],
         "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
        },
        {
         "w": "midline $h = \\dfrac{47 + 13}{2} = 30$",
         "r": "Find the average.",
         "m": "A1"
        },
        {
         "w": "period $= 1$ second",
         "r": "The height is $47$ again after $1$ second.",
         "m": "A1"
        },
        {
         "k": "The table gives $30$ cm at $0.25$ s and $0.75$ s, on the midline as a wave should be."
        }
       ],
       "ans": "Amplitude $17$ cm, midline $h = 30$, period $1$ s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write a model for $h$ in terms of $t$, with angles in degrees.",
       "sol": [
        {
         "p": "The pedal starts at its highest point, so use cosine with a positive amplitude."
        },
        {
         "w": "$b = \\dfrac{360}{1} = 360$",
         "r": "Find the degrees turned in one second.",
         "m": "M1",
         "rules": [
          [
           "Period of sine and cosine",
           "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
           "period $1$ s"
          ]
         ],
         "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
        },
        {
         "w": "$h = 30 + 17\\cos(360t)^\\circ$",
         "r": "Put the values together.",
         "m": "A1",
         "rules": [
          [
           "Sinusoidal form",
           "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
           "$a = 17$, $b = 360$, $c = 0$, $d = 30$"
          ]
         ],
         "y": "Each constant stretches or slides the basic wave in one way."
        },
        {
         "k": "$t = 0.5$ gives $30 + 17\\cos 180^\\circ = 13$, as in the table."
        }
       ],
       "ans": "$h = 30 + 17\\cos(360t)^\\circ$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "For how long in each turn is the pedal lower than $20$ cm?",
       "sol": [
        {
         "p": "Find the two times when the height is $20$ cm. The pedal is lower between them."
        },
        {
         "w": "[[plot 0 1.1 0 55 | fn 30+17cos(6.2831853x) ; 0 1 | ha 20 | pt 0.35,20 w 0.350 | pt 0.65,20 e 0.650 | xl t | yl h | step 0.25 10]]",
         "r": "Draw the model and the line $h = 20$.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "meeting points of $h = 30 + 17\\cos(360t)^\\circ$ and $h = 20$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$t = 0.3500\\ldots$ and $t = 0.6499\\ldots$",
         "r": "Read the two meeting points.",
         "m": "A1"
        },
        {
         "w": "$0.6499\\ldots - 0.3500\\ldots = 0.300$ seconds",
         "r": "Subtract the times.",
         "m": "A1"
        },
        {
         "k": "The two times add to $1$, because the wave is symmetric about the lowest point at $0.5$ s."
        }
       ],
       "ans": "$0.300$ s"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Solve equations with sine, cosine and tangent",
   "skills": "7.08",
   "topic": "Equations and identities",
   "uses": [
    3
   ],
   "goal": "Find every solution of a trigonometric equation on an interval, exactly or with a calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the solutions of $\\tan x = 1$ for $0^\\circ \\leq x \\leq 360^\\circ$?",
     "opts": [
      {
       "t": "$45^\\circ$ only",
       "fb": "There is a second solution half a turn later.",
       "ok": false,
       "y": "Kept only the first solution."
      },
      {
       "t": "$45^\\circ$ and $315^\\circ$",
       "fb": "Tangent is negative in quadrant IV.",
       "ok": false,
       "y": "Used the pattern for cosine."
      },
      {
       "t": "$45^\\circ$ and $135^\\circ$",
       "fb": "Tangent is negative in quadrant II.",
       "ok": false,
       "y": "Used the pattern for sine."
      },
      {
       "t": "$45^\\circ$ and $225^\\circ$",
       "fb": "Tangent is positive in quadrants I and III.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the reference angle. Then find the quadrants where tangent is positive."
      },
      {
       "w": "reference angle $45^\\circ$",
       "r": "$\\tan 45^\\circ = 1$.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "tangent is positive in I and III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,0.707 | pt 0.707,0.707 ne 45° | dash 0.707,0.707 0.707,0 | seg 0,0 -0.707,-0.707 | pt -0.707,-0.707 sw 225° | dash -0.707,-0.707 -0.707,0]]",
       "c": "Both radii lie on the line with slope $1$."
      },
      {
       "w": "$x = 45^\\circ$ or $x = 180^\\circ + 45^\\circ = 225^\\circ$",
       "r": "Quadrants I and III."
      },
      {
       "k": "Tangent repeats every $180^\\circ$, and $225 - 45 = 180$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p8-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to solve $3\\cos x + 1 = 0$?",
     "opts": [
      {
       "t": "Find $\\cos^{-1}(0)$",
       "fb": "The left side is not just $\\cos x$.",
       "ok": false,
       "y": "Used the inverse before isolating the cosine."
      },
      {
       "t": "Write $\\cos 3x = -1$",
       "fb": "$3\\cos x$ is not the same as $\\cos 3x$.",
       "ok": false,
       "y": "Moved the $3$ inside the cosine."
      },
      {
       "t": "Write $\\cos x = -\\dfrac13$",
       "fb": "Get the cosine alone before using its inverse.",
       "ok": true
      },
      {
       "t": "Write $\\cos x = \\dfrac13$",
       "fb": "Subtracting $1$ leaves $-1$ on the right.",
       "ok": false,
       "y": "Lost the minus sign."
      }
     ],
     "sol": [
      {
       "p": "Treat $\\cos x$ as one unknown and solve the linear equation for it."
      },
      {
       "w": "$3\\cos x = -1$",
       "r": "Subtract $1$ from both sides.",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         "subtract $1$"
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$\\cos x = -\\dfrac13$",
       "r": "Divide both sides by $3$."
      },
      {
       "k": "$3\\left(-\\dfrac13\\right) + 1 = 0$, as the equation says."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A calculator gives $\\sin^{-1}(0.3) = 17.5^\\circ$. What is the other solution of $\\sin x = 0.3$ for $0^\\circ \\leq x \\leq 360^\\circ$?",
     "opts": [
      {
       "t": "$197.5^\\circ$",
       "fb": "Sine is negative in quadrant III.",
       "ok": false,
       "y": "Added $180^\\circ$, the rule for tangent."
      },
      {
       "t": "$342.5^\\circ$",
       "fb": "Sine is negative in quadrant IV.",
       "ok": false,
       "y": "Subtracted from $360^\\circ$, the rule for cosine."
      },
      {
       "t": "$162.5^\\circ$",
       "fb": "$180^\\circ - 17.5^\\circ$ has the same height on the circle.",
       "ok": true
      },
      {
       "t": "There is no other solution",
       "fb": "Sine is positive in two quadrants.",
       "ok": false,
       "y": "Trusted the calculator to give every solution."
      }
     ],
     "sol": [
      {
       "p": "The calculator shows one angle only. Look for the other point of the circle at the same height."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.954,0.301 | pt 0.954,0.301 ne 17.5° | dash 0.954,0.301 0.954,0 | seg 0,0 -0.954,0.301 | pt -0.954,0.301 nw 162.5° | dash -0.954,0.301 -0.954,0]]",
       "c": "The two points have the same $y$-coordinate, $0.3$."
      },
      {
       "w": "$180^\\circ - 17.5^\\circ = 162.5^\\circ$",
       "r": "Reflect in the $y$-axis.",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 17.5^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "k": "$\\sin 162.5^\\circ = 0.301$, which rounds to $0.3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many solutions does $5\\cos x = 7$ have for $0^\\circ \\leq x \\leq 360^\\circ$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "There is no angle with cosine $1.4$.",
       "ok": false,
       "y": "Expected every equation to have a solution."
      },
      {
       "t": "$0$",
       "fb": "The cosine cannot be greater than $1$.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "The equation has no angle that works.",
       "ok": false,
       "y": "Counted one for each quadrant."
      },
      {
       "t": "$2$",
       "fb": "This is true for values between $-1$ and $1$.",
       "ok": false,
       "y": "Counted quadrants without checking the size."
      }
     ],
     "sol": [
      {
       "p": "Isolate the cosine and compare it with the values that a cosine can take."
      },
      {
       "w": "$\\cos x = \\dfrac75 = 1.4$",
       "r": "Divide both sides by $5$."
      },
      {
       "w": "$-1 \\leq \\cos x \\leq 1$, so there is no solution",
       "r": "$1.4$ is outside this range.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         "$x$-coordinates go from $-1$ to $1$"
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "f": "[[plot 0 380 -2 2 | fn cos(0.0174533x) ; 0 360 | ha 1.4 | step 90 1]]",
       "c": "The line $y = 1.4$ is above the whole graph."
      },
      {
       "k": "The greatest value of $5\\cos x$ is $5$, which is less than $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact solutions",
     "stem": "Solve for $0^\\circ \\leq x \\leq 360^\\circ$. Give exact answers.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\sqrt2\\cos x - 1 = 0$",
       "sol": [
        {
         "p": "Isolate the cosine, then use a special angle."
        },
        {
         "w": "$\\cos x = \\dfrac{1}{\\sqrt2} = \\dfrac{\\sqrt2}{2}$",
         "r": "Add $1$ and divide by $\\sqrt2$.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,0.707 | pt 0.707,0.707 ne 45° | dash 0.707,0.707 0.707,0 | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se 315° | dash 0.707,-0.707 0.707,0]]",
         "c": "Cosine is the $x$-coordinate, which is positive on the right side."
        },
        {
         "w": "$x = 45^\\circ$ or $x = 360^\\circ - 45^\\circ = 315^\\circ$",
         "r": "Quadrants I and IV.",
         "m": "A1A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "cosine is positive in I and IV"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "k": "The two angles are mirror images in the $x$-axis, so they share a cosine."
        }
       ],
       "ans": "$x = 45^\\circ, 315^\\circ$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\tan x = -\\sqrt3$",
       "sol": [
        {
         "p": "Find the reference angle without the minus sign. Then use the sign to choose quadrants."
        },
        {
         "w": "reference angle $60^\\circ$",
         "r": "$\\tan 60^\\circ = \\sqrt3$.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           "$60^\\circ$"
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$x = 180^\\circ - 60^\\circ = 120^\\circ$ or $x = 360^\\circ - 60^\\circ = 300^\\circ$",
         "r": "Tangent is negative in quadrants II and IV.",
         "m": "A1A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "tangent is negative in II and IV"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.500,0.866 | pt -0.500,0.866 nw 120° | dash -0.500,0.866 -0.500,0 | seg 0,0 0.500,-0.866 | pt 0.500,-0.866 se 300° | dash 0.500,-0.866 0.500,0]]",
         "c": "The two radii make one straight line."
        },
        {
         "k": "The solutions are $180^\\circ$ apart, which is the period of tangent."
        }
       ],
       "ans": "$x = 120^\\circ, 300^\\circ$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t7-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Calculator solutions",
     "stem": "Solve for $0^\\circ \\leq x \\leq 360^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$5\\sin x - 2 = 1$. Give answers correct to one decimal place.",
       "sol": [
        {
         "p": "Isolate the sine, use the inverse, then find the second angle."
        },
        {
         "w": "$\\sin x = \\dfrac35 = 0.6$",
         "r": "Add $2$ and divide by $5$.",
         "m": "M1"
        },
        {
         "w": "$x = \\sin^{-1}(0.6) = 36.9^\\circ$ $(36.869\\ldots)$",
         "r": "Use degree mode.",
         "m": "A1",
         "rules": [
          [
           "Inverse trigonometric ratio",
           "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
           "$k = 0.6$"
          ]
         ],
         "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
        },
        {
         "w": "$x = 180^\\circ - 36.869\\ldots^\\circ = 143.1^\\circ$",
         "r": "Sine is also positive in quadrant II.",
         "m": "A1",
         "rules": [
          [
           "Supplementary sine and cosine",
           "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
           "$\\theta = 36.869\\ldots^\\circ$"
          ]
         ],
         "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
        },
        {
         "f": "[[plot 0 380 -1.5 1.5 | fn sin(0.0174533x) ; 0 360 | ha 0.6 | pt 36.87,0.6 nw 36.9° | pt 143.13,0.6 ne 143.1° | step 90 1]]",
         "c": "The line $y = 0.6$ meets the graph twice."
        },
        {
         "k": "The two solutions are the same distance from $90^\\circ$: $90 - 36.9 = 143.1 - 90 = 53.1$."
        }
       ],
       "ans": "$x = 36.9^\\circ, 143.1^\\circ$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$2\\cos 2x = 1$. Give exact answers.",
       "sol": [
        {
         "p": "As $x$ goes up to $360^\\circ$, the angle $2x$ goes up to $720^\\circ$. Find every value of $2x$ first."
        },
        {
         "w": "$\\cos 2x = \\dfrac12$ with $0^\\circ \\leq 2x \\leq 720^\\circ$",
         "r": "Divide by $2$ and double the interval.",
         "m": "M1"
        },
        {
         "w": "$2x = 60^\\circ, 300^\\circ, 420^\\circ, 660^\\circ$",
         "r": "Find two solutions in the first turn, then add $360^\\circ$ to each.",
         "m": "M1A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "cosine is positive in I and IV"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "w": "$x = 30^\\circ, 150^\\circ, 210^\\circ, 330^\\circ$",
         "r": "Divide every value by $2$ at the end.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 380 -1.5 1.5 | fn cos(0.0349066x) ; 0 360 | ha 0.5 | pt 30,0.5 ne 30° | pt 150,0.5 nw 150° | pt 210,0.5 ne 210° | pt 330,0.5 nw 330° | step 90 1]]",
         "c": "The graph of $y = \\cos 2x$ has two waves, and the line $y = 0.5$ meets each wave twice."
        },
        {
         "k": "Try the third one, in the second wave: $\\cos 420^\\circ = \\cos 60^\\circ = \\dfrac12$."
        }
       ],
       "ans": "$x = 30^\\circ, 150^\\circ, 210^\\circ, 330^\\circ$"
      }
     ],
     "marks": 7
    },
    {
     "id": "t7-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Quadratics in sine and cosine",
     "stem": "Solve for $0^\\circ \\leq x \\leq 360^\\circ$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$2\\cos^2 x - \\cos x - 1 = 0$",
       "sol": [
        {
         "p": "This has the shape $2u^2 - u - 1 = 0$. Factor it in the same way."
        },
        {
         "w": "$(2\\cos x + 1)(\\cos x - 1) = 0$",
         "r": "Let $u = \\cos x$, factor, then put $\\cos x$ back.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "one of the two factors is $0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$\\cos x = -\\dfrac12$ or $\\cos x = 1$",
         "r": "Set each factor equal to zero.",
         "m": "A1"
        },
        {
         "w": "$x = 120^\\circ, 240^\\circ$ from the first and $x = 0^\\circ, 360^\\circ$ from the second",
         "r": "Cosine is negative in quadrants II and III.",
         "m": "A1A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "cosine is negative in II and III"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "f": "[[plot 0 380 -1.5 1.5 | fn cos(0.0174533x) ; 0 360 | ha -0.5 | dots 0,1 120,-0.5 240,-0.5 360,1 | step 60 1]]",
         "c": ""
        },
        {
         "k": "Test the obtuse root $120^\\circ$: $2\\left(\\dfrac14\\right) + \\dfrac12 - 1 = 0$."
        }
       ],
       "ans": "$x = 0^\\circ, 120^\\circ, 240^\\circ, 360^\\circ$"
      },
      {
       "label": "b",
       "marks": 5,
       "text": "$2\\cos^2 x + 3\\sin x = 3$",
       "sol": [
        {
         "p": "The equation has both sine and cosine. Change $\\cos^2 x$ so that only sine is left."
        },
        {
         "w": "$2(1 - \\sin^2 x) + 3\\sin x = 3$",
         "r": "Replace $\\cos^2 x$.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\cos^2 x = 1 - \\sin^2 x$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$2\\sin^2 x - 3\\sin x + 1 = 0$",
         "r": "Expand and move everything to one side.",
         "m": "A1"
        },
        {
         "w": "$(2\\sin x - 1)(\\sin x - 1) = 0$",
         "r": "Factor the quadratic in $\\sin x$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "one of the two factors is $0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$\\sin x = \\dfrac12$ gives $x = 30^\\circ, 150^\\circ$",
         "r": "Quadrants I and II.",
         "m": "A1"
        },
        {
         "w": "$\\sin x = 1$ gives $x = 90^\\circ$",
         "r": "The top of the unit circle.",
         "m": "A1"
        },
        {
         "k": "Put $30^\\circ$ into the original equation: $2\\left(\\dfrac34\\right) + \\dfrac32 = 3$."
        }
       ],
       "ans": "$x = 30^\\circ, 90^\\circ, 150^\\circ$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "The Pythagorean identity and reciprocal ratios",
   "skills": "7.09",
   "topic": "Equations and identities",
   "uses": [
    3
   ],
   "goal": "Use the Pythagorean identity, tangent and the reciprocal ratios to find values and simplify.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t7-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression equals $1 - \\cos^2\\theta$?",
     "opts": [
      {
       "t": "$\\sin^2\\theta$",
       "fb": "The squares of sine and cosine add to $1$.",
       "ok": true
      },
      {
       "t": "$\\sin\\theta$",
       "fb": "The sine has to be squared too.",
       "ok": false,
       "y": "Lost the square."
      },
      {
       "t": "$-\\sin^2\\theta$",
       "fb": "The identity has a plus sign, so subtracting gives a positive square.",
       "ok": false,
       "y": "Changed the sign."
      },
      {
       "t": "$(1 - \\cos\\theta)^2$",
       "fb": "Squaring a difference gives a middle term.",
       "ok": false,
       "y": "Squared each term separately."
      }
     ],
     "sol": [
      {
       "p": "Start from the identity that links the two squares, and rearrange it."
      },
      {
       "w": "$\\sin^2\\theta + \\cos^2\\theta = 1$",
       "r": "This is true for every angle.",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "the point $(\\cos\\theta, \\sin\\theta)$ is $1$ from the origin"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\cos^2\\theta$",
       "r": "Subtract $\\cos^2\\theta$ from both sides."
      },
      {
       "f": "[[geo auto | poly 0,0 8,0 8,6 | rt 8,0 0,0 8,6 | side 8,0 0,0 cos θ | side 8,6 8,0 sin θ | side 0,0 8,6 1 | ang 0,0 8,0 8,6 θ]]",
       "c": "In this triangle the hypotenuse is $1$."
      },
      {
       "k": "For $\\theta = 90^\\circ$ both sides are $1$, and for $\\theta = 0^\\circ$ both are $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p9-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the value of $\\sec 60^\\circ$?",
     "opts": [
      {
       "t": "$-2$",
       "fb": "The cosine of $60^\\circ$ is positive.",
       "ok": false,
       "y": "Took a reciprocal for a negative."
      },
      {
       "t": "$\\dfrac{2\\sqrt3}{3}$",
       "fb": "That is $\\csc 60^\\circ$.",
       "ok": false,
       "y": "Paired secant with sine."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "That is $\\cos 60^\\circ$ itself.",
       "ok": false,
       "y": "Forgot to take the reciprocal."
      },
      {
       "t": "$2$",
       "fb": "$\\sec 60^\\circ = \\dfrac{1}{\\cos 60^\\circ}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Secant goes with cosine, not with sine."
      },
      {
       "w": "$\\sec 60^\\circ = \\dfrac{1}{\\cos 60^\\circ}$",
       "r": "Write the definition.",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\theta = 60^\\circ$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "w": "$\\dfrac{1}{1/2} = 2$",
       "r": "Dividing by one half doubles."
      },
      {
       "k": "$2 \\times \\cos 60^\\circ = 1$, as a number times its reciprocal should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$\\theta$ is acute and $\\sin\\theta = 0.6$. What is $\\cos\\theta$?",
     "opts": [
      {
       "t": "$-0.8$",
       "fb": "The cosine of an acute angle is positive.",
       "ok": false,
       "y": "Chose the wrong sign for the quadrant."
      },
      {
       "t": "$0.4$",
       "fb": "The squares add to $1$, not the ratios.",
       "ok": false,
       "y": "Used $\\sin\\theta + \\cos\\theta = 1$."
      },
      {
       "t": "$0.8$",
       "fb": "$0.36 + 0.64 = 1$.",
       "ok": true
      },
      {
       "t": "$0.64$",
       "fb": "This is $\\cos^2\\theta$.",
       "ok": false,
       "y": "Forgot the square root."
      }
     ],
     "sol": [
      {
       "p": "You know one of the two squares. Find the other, then take the square root."
      },
      {
       "w": "$\\cos^2\\theta = 1 - 0.6^2 = 0.64$",
       "r": "Substitute the sine.",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\sin\\theta = 0.6$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\cos\\theta = 0.8$",
       "r": "Choose the positive root because $\\theta$ is acute.",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant I"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "These are the sides of a $3, 4, 5$ triangle, each divided by $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is the simplest form of $\\tan\\theta\\cos\\theta$, where $\\cos\\theta \\neq 0$?",
     "opts": [
      {
       "t": "$\\sin\\theta$",
       "fb": "The cosines divide out.",
       "ok": true
      },
      {
       "t": "$\\cos^2\\theta$",
       "fb": "Tangent has the sine on top.",
       "ok": false,
       "y": "Replaced tangent by cosine."
      },
      {
       "t": "$\\cot\\theta$",
       "fb": "Cotangent is $\\dfrac{\\cos\\theta}{\\sin\\theta}$.",
       "ok": false,
       "y": "Turned the fraction over."
      },
      {
       "t": "$1$",
       "fb": "Tangent and cosine are not reciprocals.",
       "ok": false,
       "y": "Treated $\\tan\\theta$ as $\\dfrac{1}{\\cos\\theta}$."
      }
     ],
     "sol": [
      {
       "p": "Write everything in terms of sine and cosine."
      },
      {
       "w": "$\\dfrac{\\sin\\theta}{\\cos\\theta} \\times \\cos\\theta$",
       "r": "Replace the tangent.",
       "rules": [
        [
         "Quotient identity",
         "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "$\\tan\\theta$"
        ]
       ],
       "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
      },
      {
       "w": "$\\sin\\theta$",
       "r": "Divide out the common factor $\\cos\\theta$."
      },
      {
       "k": "Try half a right angle: $1 \\times \\dfrac{\\sqrt2}{2} = \\sin 45^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t7-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From one ratio to the others",
     "stem": "$\\theta$ is acute and $\\cos\\theta = \\dfrac{5}{13}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\sin\\theta$.",
       "sol": [
        {
         "p": "Use the identity to find the square of the sine, then choose the sign."
        },
        {
         "w": "$\\sin^2\\theta = 1 - \\dfrac{25}{169} = \\dfrac{144}{169}$",
         "r": "Substitute the cosine.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\cos\\theta = \\dfrac{5}{13}$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{12}{13}$",
         "r": "The angle is acute, so take the positive root.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 5 | side 5,12 5,0 12 | side 0,0 5,12 13 | ang 0,0 5,0 5,12 θ]]",
         "c": ""
        },
        {
         "k": "A right triangle with sides $5$, $12$ and $13$ has these ratios, since $25 + 144 = 169$."
        }
       ],
       "ans": "$\\sin\\theta = \\dfrac{12}{13}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\tan\\theta$ and $\\csc\\theta$.",
       "sol": [
        {
         "p": "Both come from the sine and the cosine."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{12/13}{5/13} = \\dfrac{12}{5}$",
         "r": "Divide the sine by the cosine.",
         "m": "A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\sin\\theta = \\dfrac{12}{13}$, $\\cos\\theta = \\dfrac{5}{13}$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$\\csc\\theta = \\dfrac{1}{\\sin\\theta} = \\dfrac{13}{12}$",
         "r": "Turn the sine over.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$\\sin\\theta = \\dfrac{12}{13}$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "k": "In the triangle, opposite over adjacent is $12$ over $5$."
        }
       ],
       "ans": "$\\tan\\theta = \\dfrac{12}{5}$, $\\csc\\theta = \\dfrac{13}{12}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t7-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Simplify expressions",
     "stem": "Simplify each expression. Assume that no denominator is zero.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{1 - \\sin^2\\theta}{\\cos\\theta}$",
       "sol": [
        {
         "p": "The top looks like part of the Pythagorean identity."
        },
        {
         "w": "$\\dfrac{\\cos^2\\theta}{\\cos\\theta}$",
         "r": "Replace $1 - \\sin^2\\theta$.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$1 - \\sin^2\\theta = \\cos^2\\theta$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\cos\\theta$",
         "r": "Divide out one factor of $\\cos\\theta$.",
         "m": "A1"
        },
        {
         "k": "Test the simplified form at $60^\\circ$: $\\left(1 - \\dfrac34\\right) \\div \\dfrac12 = \\dfrac12 = \\cos 60^\\circ$."
        }
       ],
       "ans": "$\\cos\\theta$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\cot\\theta\\sec\\theta$",
       "sol": [
        {
         "p": "Change both factors to sine and cosine before you multiply."
        },
        {
         "w": "$\\dfrac{\\cos\\theta}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta}$",
         "r": "Use the definitions.",
         "m": "M1A1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\cot\\theta$ and $\\sec\\theta$"
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "w": "$\\dfrac{1}{\\sin\\theta} = \\csc\\theta$",
         "r": "Divide out $\\cos\\theta$.",
         "m": "A1"
        },
        {
         "k": "At $45^\\circ$ cotangent is $1$ and secant is $\\sqrt2$, so the product is $1 \\times \\sqrt2 = \\sqrt2 = \\csc 45^\\circ$."
        }
       ],
       "ans": "$\\csc\\theta$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Show that $(1 + \\tan^2\\theta)\\cos^2\\theta = 1$.",
       "sol": [
        {
         "p": "Work on the left side only, and multiply out the bracket."
        },
        {
         "w": "$\\cos^2\\theta + \\tan^2\\theta\\cos^2\\theta$",
         "r": "Expand the left side.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$\\cos^2\\theta$ times each term"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$\\cos^2\\theta + \\dfrac{\\sin^2\\theta}{\\cos^2\\theta} \\times \\cos^2\\theta = \\cos^2\\theta + \\sin^2\\theta$",
         "r": "Replace $\\tan^2\\theta$ and simplify.",
         "m": "M1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\tan^2\\theta = \\dfrac{\\sin^2\\theta}{\\cos^2\\theta}$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$= 1$, as required",
         "r": "Add the two squares.",
         "m": "A1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\cos^2\\theta + \\sin^2\\theta = 1$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "k": "For $\\theta = 45^\\circ$ the left side is $(1 + 1) \\times \\dfrac12 = 1$."
        }
       ],
       "ans": "Shown"
      }
     ],
     "marks": 8
    },
    {
     "id": "t7-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A sign and a proof",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$\\sin\\theta = -\\dfrac14$ and $180^\\circ < \\theta < 270^\\circ$. Find the exact values of $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "The identity gives the size of the cosine. The quadrant gives its sign."
        },
        {
         "w": "$\\cos^2\\theta = 1 - \\dfrac{1}{16} = \\dfrac{15}{16}$",
         "r": "Substitute the sine.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "$\\sin\\theta = -\\dfrac14$"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\cos\\theta = -\\dfrac{\\sqrt{15}}{4}$",
         "r": "Cosine is negative in quadrant III.",
         "m": "A1",
         "rules": [
          [
           "Signs by quadrant",
           "all positive in I, only sine in II, only tangent in III, only cosine in IV",
           "quadrant III"
          ]
         ],
         "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.968,-0.250 | pt -0.968,-0.250 sw P | dash -0.968,-0.250 -0.968,0]]",
         "c": "$P$ is below the $x$-axis and to the left of the $y$-axis."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{-1/4}{-\\sqrt{15}/4} = \\dfrac{1}{\\sqrt{15}} = \\dfrac{\\sqrt{15}}{15}$",
         "r": "Divide the sine by the cosine.",
         "m": "M1A1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\sin\\theta = -\\dfrac14$, $\\cos\\theta = -\\dfrac{\\sqrt{15}}{4}$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "k": "Tangent is positive in quadrant III, and this answer is positive."
        }
       ],
       "ans": "$\\cos\\theta = -\\dfrac{\\sqrt{15}}{4}$, $\\tan\\theta = \\dfrac{\\sqrt{15}}{15}$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Show that $\\tan\\theta + \\cot\\theta = \\sec\\theta\\csc\\theta$.",
       "sol": [
        {
         "p": "Write the left side with sine and cosine, then add the two fractions."
        },
        {
         "w": "$\\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "r": "Replace both ratios.",
         "m": "M1",
         "rules": [
          [
           "Quotient identity",
           "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           "$\\tan\\theta$ and $\\cot\\theta$"
          ]
         ],
         "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
        },
        {
         "w": "$\\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}$",
         "r": "Use the common denominator $\\sin\\theta\\cos\\theta$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{\\sin\\theta\\cos\\theta}$",
         "r": "The top is $1$.",
         "m": "A1",
         "rules": [
          [
           "Pythagorean identity",
           "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
           "the numerator"
          ]
         ],
         "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
        },
        {
         "w": "$\\dfrac{1}{\\cos\\theta} \\times \\dfrac{1}{\\sin\\theta} = \\sec\\theta\\csc\\theta$, as required",
         "r": "Split the fraction.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trigonometric functions",
           "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
           "$\\sec\\theta$ and $\\csc\\theta$"
          ]
         ],
         "y": "They are names for the other three ratios of the sides, each one turned upside down."
        },
        {
         "k": "Tangent and cotangent are both $1$ at $45^\\circ$, so the left side is $2$. On the right, $\\sqrt2 \\times \\sqrt2 = 2$."
        }
       ],
       "ans": "Shown"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "t7-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is $\\dfrac{2\\pi}{9}$ radians in degrees?",
   "opts": [
    {
     "t": "$20^\\circ$",
     "fb": "The factor is $2$.",
     "ok": false,
     "y": "Forgot the $2$."
    },
    {
     "t": "$810^\\circ$",
     "fb": "The fraction is upside down.",
     "ok": false,
     "y": "Inverted the ratio."
    },
    {
     "t": "$80^\\circ$",
     "fb": "Multiply $180$ by $\\tfrac29$, not $\\tfrac49$.",
     "ok": false,
     "y": "Doubled again."
    },
    {
     "t": "$40^\\circ$",
     "fb": "Use $\\pi = 180^\\circ$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Replace $\\pi$ by $180$."
    },
    {
     "w": "$\\dfrac{2 \\times 180}{9} = 40$",
     "r": "Compute.",
     "rules": [
      [
       "Degrees and radians",
       "$\\pi \\text{ rad} = 180^\\circ$",
       "$\\pi = 180$"
      ]
     ],
     "y": "Half a turn on the unit circle has arc length $\\pi$."
    },
    {
     "k": "Nine of these angles make $360^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "An arc of length $15$ cm lies on a circle of radius $5$ cm. What is its angle in radians?",
   "opts": [
    {
     "t": "$75$",
     "fb": "Do not multiply.",
     "ok": false,
     "y": "Multiplied the lengths."
    },
    {
     "t": "$3\\pi$",
     "fb": "No $\\pi$ is needed here.",
     "ok": false,
     "y": "Added a factor of $\\pi$."
    },
    {
     "t": "$3$",
     "fb": "Angle is arc divided by radius.",
     "ok": true
    },
    {
     "t": "$\\dfrac13$",
     "fb": "The fraction is upside down.",
     "ok": false,
     "y": "Divided radius by arc."
    }
   ],
   "sol": [
    {
     "p": "Rearrange the arc expression."
    },
    {
     "f": "[[geo auto 240 140 | poly 0,0 5,0 4.983,0.416 4.931,0.829 4.845,1.237 4.725,1.636 4.572,2.024 4.388,2.397 4.173,2.754 3.929,3.092 3.658,3.408 3.362,3.701 3.042,3.968 2.702,4.207 2.342,4.418 1.966,4.597 1.577,4.745 1.176,4.86 0.768,4.941 0.354,4.987 -0.063,5 -0.479,4.977 -0.891,4.92 -1.298,4.829 -1.695,4.704 -2.081,4.546 -2.452,4.358 -2.806,4.138 -3.141,3.89 -3.454,3.615 -3.743,3.315 -4.006,2.992 -4.241,2.649 -4.447,2.286 -4.622,1.908 -4.764,1.517 -4.874,1.115 -4.95,0.706 | side 5,0 0,0 5 cm | tag 0.354,4.987 ne 15 cm | ang 0,0 5,0 -4.95,0.706 θ]]",
     "c": "The arc is three times as long as the radius."
    },
    {
     "w": "$\\theta = \\dfrac{15}{5} = 3$",
     "r": "Divide the arc by the radius.",
     "rules": [
      [
       "Arc length",
       "$s = r\\theta$, with $\\theta$ in radians",
       "$l = 15$, $r = 5$"
      ]
     ],
     "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
    },
    {
     "k": "The arc $5 \\times 3$ returns $15$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-m3",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is $\\cos 300^\\circ$?",
   "opts": [
    {
     "t": "$\\dfrac12$",
     "fb": "Reference angle $60^\\circ$ and cosine is positive in quadrant IV.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "The reference angle is $60^\\circ$, not $30^\\circ$.",
     "ok": false,
     "y": "Used the wrong reference."
    },
    {
     "t": "$-\\dfrac12$",
     "fb": "Cosine is positive in quadrant IV.",
     "ok": false,
     "y": "Attached the wrong sign."
    },
    {
     "t": "$-\\dfrac{\\sqrt3}{2}$",
     "fb": "That is $\\sin 300^\\circ$.",
     "ok": false,
     "y": "Gave the sine."
    }
   ],
   "sol": [
    {
     "p": "Find the reference angle and the quadrant."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se 300° | dash 0.5,-0.866 0.5,0 | ang 0,0 0.5,-0.866 1,0 60°]]",
     "c": "The $x$-coordinate is positive."
    },
    {
     "w": "$360 - 300 = 60^\\circ$",
     "r": "Measured to the positive $x$-axis.",
     "rules": [
      [
       "Reference angle",
       "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
       "quadrant IV"
      ]
     ],
     "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
    },
    {
     "w": "$\\cos 60^\\circ = \\dfrac12$",
     "r": "Cosine stays positive.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "cosine in IV"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "k": "The point is to the right of the origin."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-m4",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the period of $y = 5\\sin 6x$, with $x$ in degrees?",
   "opts": [
    {
     "t": "$60^\\circ$",
     "fb": "Six waves fit into $360^\\circ$.",
     "ok": true
    },
    {
     "t": "$72^\\circ$",
     "fb": "That uses the amplitude $5$.",
     "ok": false,
     "y": "Divided $360^\\circ$ by the amplitude."
    },
    {
     "t": "$2160^\\circ$",
     "fb": "A larger $b$ makes the wave shorter.",
     "ok": false,
     "y": "Multiplied by $6$."
    },
    {
     "t": "$360^\\circ$",
     "fb": "That is the period of $y = \\sin x$.",
     "ok": false,
     "y": "Left out the $6$."
    }
   ],
   "sol": [
    {
     "p": "Look only at the number in front of $x$."
    },
    {
     "w": "period $= \\dfrac{360^\\circ}{6} = 60^\\circ$",
     "r": "Divide a full turn by the number of waves.",
     "rules": [
      [
       "Period of sine and cosine",
       "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
       "$b = 6$"
      ]
     ],
     "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
    },
    {
     "k": "Six periods of $60^\\circ$ make $360^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What does the graph of $y = -3\\sin x$ do just after $x = 0^\\circ$?",
   "opts": [
    {
     "t": "It goes up from $0$",
     "fb": "That is $y = 3\\sin x$.",
     "ok": false,
     "y": "Left out the minus sign."
    },
    {
     "t": "It goes down from $0$",
     "fb": "The minus sign turns the sine wave over.",
     "ok": true
    },
    {
     "t": "It goes up from $-3$",
     "fb": "That is $y = -3\\cos x$.",
     "ok": false,
     "y": "Used the starting point of cosine."
    },
    {
     "t": "It goes down from $3$",
     "fb": "That is $y = 3\\cos x$.",
     "ok": false,
     "y": "Used cosine and lost the sign."
    }
   ],
   "sol": [
    {
     "p": "Find the starting height, then one more point."
    },
    {
     "w": "$x = 0^\\circ$: $y = -3(0) = 0$, and $x = 90^\\circ$: $y = -3(1) = -3$",
     "r": "Use the first two key points.",
     "rules": [
      [
       "Unit circle",
       "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
       "$\\theta = 0^\\circ$ and $\\theta = 90^\\circ$"
      ]
     ],
     "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
    },
    {
     "f": "[[plot 0 380 -4 4 | fn -3sin(0.0174533x) ; 0 360 | dots 0,0 90,-3 180,0 270,3 360,0 | step 90 1]]",
     "c": "The first turning point is a minimum."
    },
    {
     "k": "At $x = 30^\\circ$ the value is $-3 \\times 0.5 = -1.5$, already below the axis."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation of the form $y = a\\cos bx + d$ matches the graph?\n\n[[plot 0 380 -6 2 | fn 3cos(0.0349066x)-2 ; 0 360 | dots 0,1 90,-5 180,1 270,-5 360,1 | step 90 1]]",
   "opts": [
    {
     "t": "$y = 3\\cos x - 2$",
     "fb": "This has only one wave in $360^\\circ$.",
     "ok": false,
     "y": "Did not count the waves."
    },
    {
     "t": "$y = 3\\cos 2x - 2$",
     "fb": "Two waves, height $3$, midline $y = -2$.",
     "ok": true
    },
    {
     "t": "$y = 2\\cos 3x - 2$",
     "fb": "The amplitude is $3$ and there are two waves.",
     "ok": false,
     "y": "Swapped $a$ and $b$."
    },
    {
     "t": "$y = 3\\cos 2x + 1$",
     "fb": "The midline is not the maximum.",
     "ok": false,
     "y": "Used the maximum as $d$."
    }
   ],
   "sol": [
    {
     "p": "Match the graph with $y = a\\cos bx + d$. Read the midline, the amplitude and the number of waves."
    },
    {
     "w": "$d = \\dfrac{1 + (-5)}{2} = -2$ and $a = \\dfrac{1 - (-5)}{2} = 3$",
     "r": "Use the heights $1$ and $-5$.",
     "rules": [
      [
       "Highest and lowest values",
       "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
       "$\\max = 1$, $\\min = -5$"
      ]
     ],
     "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
    },
    {
     "w": "two waves in $360^\\circ$, so $b = 2$",
     "r": "The tops are at $0^\\circ$, $180^\\circ$ and $360^\\circ$."
    },
    {
     "k": "At $x = 90^\\circ$ this gives $3\\cos 180^\\circ - 2 = -5$, the lowest marked point."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The height of a buoy is $5 + 2\\sin\\dfrac{\\pi t}{6}$ metres. When is it first at its maximum?",
   "opts": [
    {
     "t": "$t = 3$",
     "fb": "The sine first equals $1$ when the inside is $\\tfrac{\\pi}{2}$.",
     "ok": true
    },
    {
     "t": "$t = 0$",
     "fb": "At $t = 0$ the height is the midline.",
     "ok": false,
     "y": "Took the start."
    },
    {
     "t": "$t = 12$",
     "fb": "That is a full cycle.",
     "ok": false,
     "y": "Used the period."
    },
    {
     "t": "$t = 6$",
     "fb": "There the sine is zero.",
     "ok": false,
     "y": "Used half a period."
    }
   ],
   "sol": [
    {
     "p": "A sine peaks when its inside is a quarter turn."
    },
    {
     "w": "$\\dfrac{\\pi t}{6} = \\dfrac{\\pi}{2}$, so $t = 3$",
     "r": "The sine must equal $1$.",
     "rules": [
      [
       "Highest and lowest values",
       "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
       "sine equals $1$"
      ]
     ],
     "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
    },
    {
     "f": "[[plot -0.8 13 -1 8.5 | fn 5+2*sin(3.1416*x/6) ; 0 13 | ha 5 | pt 3,7 n first maximum | step 3 1 | xl t | yl height (m)]]",
     "c": ""
    },
    {
     "k": "At $t = 3$ the height is $7$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which are the solutions of $\\cos x = -0.4$ for $0^\\circ \\leq x \\leq 360^\\circ$, to the nearest degree?",
   "opts": [
    {
     "t": "$66^\\circ$ and $294^\\circ$",
     "fb": "These have cosine $+0.4$.",
     "ok": false,
     "y": "Left out the minus sign."
    },
    {
     "t": "$114^\\circ$ and $294^\\circ$",
     "fb": "$\\cos 294^\\circ$ is positive.",
     "ok": false,
     "y": "Added $180^\\circ$, the rule for tangent."
    },
    {
     "t": "$114^\\circ$ and $246^\\circ$",
     "fb": "Cosine is negative in quadrants II and III.",
     "ok": true
    },
    {
     "t": "$114^\\circ$ and $66^\\circ$",
     "fb": "$\\cos 66^\\circ$ is positive.",
     "ok": false,
     "y": "Subtracted from $180^\\circ$, the rule for sine."
    }
   ],
   "sol": [
    {
     "p": "The calculator gives one angle. The other has the same $x$-coordinate on the unit circle."
    },
    {
     "w": "$\\cos^{-1}(-0.4) = 113.57\\ldots^\\circ \\approx 114^\\circ$",
     "r": "Use degree mode.",
     "rules": [
      [
       "Inverse trigonometric ratio",
       "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
       "$k = -0.4$"
      ]
     ],
     "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
    },
    {
     "w": "$360^\\circ - 113.57\\ldots^\\circ \\approx 246^\\circ$",
     "r": "Reflect in the $x$-axis.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "cosine is negative in II and III"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.400,0.917 | pt -0.400,0.917 nw 114° | dash -0.400,0.917 -0.400,0 | seg 0,0 -0.400,-0.917 | pt -0.400,-0.917 sw 246° | dash -0.400,-0.917 -0.400,0]]",
     "c": ""
    },
    {
     "k": "$\\cos 246^\\circ = -0.407$, close to $-0.4$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression equals $\\dfrac{1 - \\sin^2\\theta}{\\cos^2\\theta}$, where $\\cos\\theta \\neq 0$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "A number divided by itself is $1$.",
     "ok": false,
     "y": "Subtracted in place of dividing."
    },
    {
     "t": "$1$",
     "fb": "The top is $\\cos^2\\theta$ too.",
     "ok": true
    },
    {
     "t": "$\\cos\\theta$",
     "fb": "Both squares divide out completely.",
     "ok": false,
     "y": "Divided out only one factor."
    },
    {
     "t": "$\\tan^2\\theta$",
     "fb": "The top is not $\\sin^2\\theta$.",
     "ok": false,
     "y": "Read $1 - \\sin^2\\theta$ as $\\sin^2\\theta$."
    }
   ],
   "sol": [
    {
     "p": "Rewrite the top with the identity."
    },
    {
     "w": "$\\dfrac{\\cos^2\\theta}{\\cos^2\\theta} = 1$",
     "r": "Replace $1 - \\sin^2\\theta$ and simplify.",
     "rules": [
      [
       "Pythagorean identity",
       "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
       "$1 - \\sin^2\\theta = \\cos^2\\theta$"
      ]
     ],
     "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
    },
    {
     "k": "For $\\theta = 60^\\circ$ both top and bottom are $\\dfrac14$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Between degrees and radians",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $75^\\circ$ in radians, in terms of $\\pi$.",
     "sol": [
      {
       "p": "Multiply by the conversion factor that has degrees on the bottom."
      },
      {
       "w": "$75^\\circ \\times \\dfrac{\\pi}{180^\\circ}$",
       "r": "Set up the conversion.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$75^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$\\dfrac{5\\pi}{12}$",
       "r": "Divide top and bottom by $15$.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{5\\pi}{12}$ is a little less than $\\dfrac{6\\pi}{12}$, which is $90^\\circ$."
      }
     ],
     "ans": "$\\dfrac{5\\pi}{12}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $\\dfrac{5\\pi}{9}$ in degrees.",
     "sol": [
      {
       "p": "Replace $\\pi$ by $180^\\circ$."
      },
      {
       "w": "$\\dfrac{5 \\times 180^\\circ}{9}$",
       "r": "Substitute for $\\pi$.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$\\dfrac{5\\pi}{9}$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$100^\\circ$",
       "r": "$180 \\div 9 = 20$.",
       "m": "A1"
      },
      {
       "k": "Five ninths is a little more than one half, and half of $180^\\circ$ is $90^\\circ$."
      }
     ],
     "ans": "$100^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Put $1.5$ radians, $80^\\circ$ and $\\dfrac{\\pi}{2}$ in order, smallest first.",
     "sol": [
      {
       "p": "Compare all three in the same unit. Degrees are easiest to picture."
      },
      {
       "w": "$1.5 \\times \\dfrac{180^\\circ}{\\pi} = 85.9^\\circ$ and $\\dfrac{\\pi}{2} = 90^\\circ$",
       "r": "Convert both to degrees.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$1.5$ rad"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$80^\\circ$, $1.5$ radians, $\\dfrac{\\pi}{2}$",
       "r": "Put them in order.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac{\\pi}{2} \\approx 1.571$, just above $1.5$, so those two are in the right order."
      }
     ],
     "ans": "$80^\\circ$, $1.5$ rad, $\\dfrac{\\pi}{2}$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A wiper blade",
   "stem": "A wiper arm turns through $120^\\circ$ about a pivot. The blade covers distances from $20$ cm to $50$ cm from the pivot.\n\n[[geo auto 260 160 | circ 0,0 50 | circ 0,0 20 | seg 0,0 43.3,25 | seg 0,0 -43.3,25 | tag 0,29 n 120° | tag 0,0 s O | tag 43.3,25 e 50 | tag 17.3,10 se 20]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the area swept by the blade.",
     "sol": [
      {
       "p": "Subtract the small sector from the large one."
      },
      {
       "w": "$120^\\circ = \\dfrac{2\\pi}{3}$",
       "r": "Convert the angle.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$120^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "Area $= \\dfrac12\\cdot\\dfrac{2\\pi}{3}(50^2 - 20^2)$",
       "r": "Large minus small sector.",
       "m": "M1",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "two sectors"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "w": "Area $= 2200$ cm$^2$",
       "r": "To 3 significant figures.",
       "m": "A1"
      },
      {
       "k": "The area is about $\\tfrac13$ of a ring of area $6600$ cm$^2$."
      }
     ],
     "ans": "$2200$ cm$^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the perimeter of the swept region.",
     "sol": [
      {
       "p": "The boundary has two arcs and two straight pieces."
      },
      {
       "w": "Arcs $50\\cdot\\dfrac{2\\pi}{3} + 20\\cdot\\dfrac{2\\pi}{3}$",
       "r": "Add both arcs.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "radii $50$ and $20$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "Straight parts $30 + 30$",
       "r": "Each is $50 - 20$.",
       "m": "A1"
      },
      {
       "w": "Perimeter $= 207$ cm",
       "r": "Sum.",
       "m": "A1"
      },
      {
       "k": "The arcs contribute about $147$ cm."
      }
     ],
     "ans": "$207$ cm"
    }
   ],
   "marks": 6,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "One ratio and a quadrant",
   "stem": "$\\theta$ is in quadrant III and $\\cos\\theta = -\\dfrac23$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the exact values of $\\sin\\theta$ and $\\tan\\theta$.",
     "sol": [
      {
       "p": "Use the circle equation, then the signs."
      },
      {
       "f": "[[geo auto 240 200 | arr -3.019,0 3.019,0 | arr 0,-3.019 0,3.019 | tag 3.019,0 e x | tag 0,3.019 n y | poly 0,0 -2,0 -2,-2.236 | rt -2,0 0,0 -2,-2.236 | dot -2,-2.236 | name -1,0.241 −2 | tag -2,-1.118 w ? | name -0.617,-1.51 3]]",
       "c": "In quadrant III both coordinates are negative. The hypotenuse is always positive."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\dfrac49 = \\dfrac59$",
       "r": "Make $\\sin^2\\theta$ the subject.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\cos\\theta = -\\tfrac23$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac{\\sqrt5}{3}$",
       "r": "Sine is negative in III.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{\\sqrt5}{2}$",
       "r": "Divide sine by cosine.",
       "m": "A1",
       "rules": [
        [
         "Quotient identity",
         "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "two negatives"
        ]
       ],
       "y": "Divide opposite over hypotenuse by adjacent over hypotenuse and the hypotenuse cancels."
      },
      {
       "k": "Tangent is positive in quadrant III."
      }
     ],
     "ans": "$-\\dfrac{\\sqrt5}{3}$, $\\dfrac{\\sqrt5}{2}$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "From an equation to its features",
   "stem": "Let $y = 8 - 2\\cos 3x$, with $x$ in degrees.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write down the amplitude, the period and the equation of the midline.",
     "sol": [
      {
       "p": "Match with $y = a\\cos bx + d$. The order of the terms does not matter."
      },
      {
       "w": "amplitude $= |-2| = 2$, midline $y = 8$",
       "r": "Read $a = -2$ and $d = 8$.",
       "m": "A1A1",
       "rules": [
        [
         "Sinusoidal form",
         "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
         "$a = -2$, $b = 3$, $d = 8$"
        ]
       ],
       "y": "Each constant stretches or slides the basic wave in one way."
      },
      {
       "w": "period $= \\dfrac{360^\\circ}{3} = 120^\\circ$",
       "r": "Divide by the number in front of $x$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 3$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "The wave should stay between $6$ and $10$, which is $2$ each side of $8$."
      }
     ],
     "ans": "Amplitude $2$, period $120^\\circ$, midline $y = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the maximum value of $y$ and the first $x \\geq 0^\\circ$ where it happens.",
     "sol": [
      {
       "p": "$y$ is greatest when $\\cos 3x = -1$."
      },
      {
       "w": "maximum $= 8 + 2 = 10$",
       "r": "Subtracting $2(-1)$ adds $2$.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "midline $8$, amplitude $2$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "$3x = 180^\\circ$, so $x = 60^\\circ$",
       "r": "$\\cos 180^\\circ = -1$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 200 0 12 | fn 8-2cos(0.0523599x) ; 0 190 | ha 8 | pt 60,10 n (60°, 10) | step 30 2]]",
       "c": ""
      },
      {
       "k": "$60^\\circ$ is half of the period, and this wave starts at its minimum."
      }
     ],
     "ans": "Maximum $10$, at $x = 60^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Sketch a sine graph",
   "stem": "Let $y = 2\\sin 3x + 4$ for $0^\\circ \\leq x \\leq 240^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the period and the distance between key points.",
     "sol": [
      {
       "p": "Find the period, then cut it into four equal parts."
      },
      {
       "w": "period $= \\dfrac{360^\\circ}{3} = 120^\\circ$",
       "r": "Divide by the number in front of $x$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 3$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$120^\\circ \\div 4 = 30^\\circ$",
       "r": "One wave has four quarters.",
       "m": "A1"
      },
      {
       "k": "The interval to $240^\\circ$ holds two waves, or eight steps of $30^\\circ$."
      }
     ],
     "ans": "Period $120^\\circ$, key points $30^\\circ$ apart"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Sketch the graph. Label a maximum and a minimum.",
     "sol": [
      {
       "p": "Draw the midline $y = 4$, mark the key points, and join them."
      },
      {
       "w": "$(0^\\circ, 4)$, $(30^\\circ, 6)$, $(60^\\circ, 4)$, $(90^\\circ, 2)$, $(120^\\circ, 4)$",
       "r": "Sine goes middle, top, middle, bottom, middle.",
       "m": "M1A1",
       "rules": [
        [
         "Sinusoidal form",
         "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
         "$a = 2$, $b = 3$, $d = 4$"
        ]
       ],
       "y": "Each constant stretches or slides the basic wave in one way."
      },
      {
       "w": "[[plot 0 260 0 8 | ha 4 | fn 2sin(0.0523599x)+4 ; 0 240 | pt 30,6 n (30°, 6) | pt 90,2 s (90°, 2) | dots 0,4 60,4 120,4 180,4 240,4 | step 30 1]]",
       "r": "Draw one wave through the points and repeat it.",
       "m": "A1A1"
      },
      {
       "k": "At $x = 210^\\circ$ the equation gives $2\\sin 630^\\circ + 4 = 2$, a second low point."
      }
     ],
     "ans": "Two waves between $y = 2$ and $y = 6$, starting at $(0^\\circ, 4)$ and going up"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A wave from a graph",
   "stem": "The graph shows $y = a\\cos bx + d$.\n\n[[plot -0.5 6.8 -1 6 | fn -2cos(2x)+3 ; 0 6.2832 | dots 0,1 1.5708,5 3.1416,1 4.7124,5 6.2832,1 | pix 2 | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$, $b$ and $d$.",
     "sol": [
      {
       "p": "Read the extremes and the distance between minima."
      },
      {
       "w": "$d = 3$, $a = -2$",
       "r": "The graph starts at a minimum.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $5$, min $1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "$b = 2$",
       "r": "The period is $\\pi$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $\\pi$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "The curve starts at height $1$, because $-2 + 3 = 1$."
      }
     ],
     "ans": "$a = -2$, $b = 2$, $d = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the first positive $x$ at which $y = 3$.",
     "sol": [
      {
       "p": "The curve is on its midline when the cosine is zero."
      },
      {
       "f": "[[plot -0.5 6.8 -1 6 | fn -2cos(2x)+3 ; 0 6.2832 | ha 3 | pt 0.7854,3 nw first | pix 2 | step 1 1]]",
       "c": "The height $3$ is the midline."
      },
      {
       "w": "$\\cos 2x = 0$",
       "r": "Set $y = 3$.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{\\pi}{4}$",
       "r": "The first solution.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "first root"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "At $x = \\tfrac{\\pi}{4}$ the cosine term vanishes."
      }
     ],
     "ans": "$\\dfrac{\\pi}{4}$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Temperature in a greenhouse",
   "stem": "The temperature in a greenhouse is $T = 22 - 5\\cos(15t)^\\circ$ degrees Celsius, $t$ hours after 02:00.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the lowest temperature and the period.",
     "sol": [
      {
       "p": "At $t = 0$ the cosine is $1$, so the most is taken away."
      },
      {
       "w": "lowest $= 22 - 5 = 17^\\circ$C",
       "r": "Use $\\cos = 1$.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "midline $22$, amplitude $5$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "period $= \\dfrac{360}{15} = 24$ hours",
       "r": "Divide by the degrees turned each hour.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 15$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "A temperature that follows the sun should repeat once a day."
      }
     ],
     "ans": "$17^\\circ$C, $24$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the temperature at 10:00.",
     "sol": [
      {
       "p": "$t$ counts from 02:00, so 10:00 is $t = 8$."
      },
      {
       "w": "$T = 22 - 5\\cos 120^\\circ$",
       "r": "$15 \\times 8 = 120$.",
       "m": "M1"
      },
      {
       "w": "$T = 22 - 5(-0.5) = 24.5^\\circ$C",
       "r": "Use $\\cos 120^\\circ = -0.5$.",
       "m": "A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "$120^\\circ$ has reference angle $60^\\circ$"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "By 10:00 the greenhouse is warmer than its average of $22$ degrees, which makes sense."
      }
     ],
     "ans": "$24.5^\\circ$C"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For how many hours each day is it warmer than $25^\\circ$C?",
     "sol": [
      {
       "p": "Find the two times when $T = 25$ and subtract."
      },
      {
       "w": "$\\cos(15t)^\\circ = \\dfrac{22 - 25}{5} = -0.6$",
       "r": "Put $T = 25$ and isolate the cosine.",
       "m": "M1"
      },
      {
       "w": "$t = 8.458\\ldots$ and $t = 15.541\\ldots$",
       "r": "$15t = 126.86\\ldots$ or $360 - 126.86\\ldots$.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = -0.6$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$15.541\\ldots - 8.458\\ldots = 7.08$ hours",
       "r": "Subtract the unrounded times.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 25 0 30 | fn 22-5cos(0.2617994x) ; 0 24 | ha 25 | pt 8.46,25 nw 8.46 | pt 15.54,25 ne 15.54 | xl t | yl T | step 4 5]]",
       "c": ""
      },
      {
       "k": "The two times are equally far from $t = 12$, the warmest time."
      }
     ],
     "ans": "$7.08$ hours"
    }
   ],
   "marks": 7,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two equations",
   "stem": "Solve for $0^\\circ \\leq x \\leq 360^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$2\\sin x + 1 = 0$. Give exact answers.",
     "sol": [
      {
       "p": "Isolate the sine. The value $\\dfrac12$ belongs to a special angle."
      },
      {
       "w": "$\\sin x = -\\dfrac12$",
       "r": "Subtract $1$ and divide by $2$.",
       "m": "M1"
      },
      {
       "w": "$x = 180^\\circ + 30^\\circ = 210^\\circ$ or $x = 360^\\circ - 30^\\circ = 330^\\circ$",
       "r": "The reference angle is $30^\\circ$.",
       "m": "A1A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "sine is negative in III and IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,-0.500 | pt -0.866,-0.500 sw 210° | dash -0.866,-0.500 -0.866,0 | seg 0,0 0.866,-0.500 | pt 0.866,-0.500 se 330° | dash 0.866,-0.500 0.866,0]]",
       "c": ""
      },
      {
       "k": "Both points are at height $-\\dfrac12$ on the unit circle."
      }
     ],
     "ans": "$x = 210^\\circ, 330^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$4\\tan x = 7$. Give answers correct to one decimal place.",
     "sol": [
      {
       "p": "Use the inverse tangent, then add half a turn."
      },
      {
       "w": "$\\tan x = 1.75$",
       "r": "Divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$x = \\tan^{-1}(1.75) = 60.3^\\circ$ $(60.255\\ldots)$",
       "r": "Use degree mode.",
       "m": "A1",
       "rules": [
        [
         "Inverse trigonometric ratio",
         "if $\\sin\\theta = k$, then $\\theta = \\sin^{-1}k$, and the same for $\\cos$ and $\\tan$",
         "$k = 1.75$"
        ]
       ],
       "y": "The inverse runs the ratio backwards: it takes the ratio of the sides and gives the acute angle that has it."
      },
      {
       "w": "$x = 180^\\circ + 60.255\\ldots^\\circ = 240.3^\\circ$",
       "r": "Tangent is also positive in quadrant III.",
       "m": "A1"
      },
      {
       "k": "$\\tan 240.3^\\circ = 1.75$ to three figures."
      }
     ],
     "ans": "$x = 60.3^\\circ, 240.3^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "An obtuse angle",
   "stem": "$\\theta$ is obtuse and $\\sin\\theta = \\dfrac{8}{17}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\cos\\theta$.",
     "sol": [
      {
       "p": "Use the identity for the size and the quadrant for the sign."
      },
      {
       "w": "$\\cos^2\\theta = 1 - \\dfrac{64}{289} = \\dfrac{225}{289}$",
       "r": "Substitute the sine.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\sin\\theta = \\dfrac{8}{17}$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\cos\\theta = -\\dfrac{15}{17}$",
       "r": "Cosine is negative for an obtuse angle.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant II"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "$8$, $15$, $17$ are the sides of a right triangle: $64 + 225 = 289$."
      }
     ],
     "ans": "$\\cos\\theta = -\\dfrac{15}{17}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\sec\\theta$ and $\\cot\\theta$.",
     "sol": [
      {
       "p": "Turn over the cosine and the tangent."
      },
      {
       "w": "$\\sec\\theta = -\\dfrac{17}{15}$",
       "r": "Take the reciprocal of the cosine.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\cos\\theta = -\\dfrac{15}{17}$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "w": "$\\cot\\theta = \\dfrac{-15/17}{8/17} = -\\dfrac{15}{8}$",
       "r": "Divide the cosine by the sine.",
       "m": "A1"
      },
      {
       "k": "Both are negative, as they should be in quadrant II."
      }
     ],
     "ans": "$\\sec\\theta = -\\dfrac{17}{15}$, $\\cot\\theta = -\\dfrac{15}{8}$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "t7-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A windmill blade",
   "stem": "The hub of a windmill is $30$ m above the ground and each blade is $20$ m long. The blades turn once every $6$ seconds. A tip starts at the top.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write a model $h(t)$ for the height of the tip.",
     "sol": [
      {
       "p": "A cosine starts at its highest value."
      },
      {
       "f": "[[geo auto 220 260 | circ 0,30 20 | bold 0,30 0,50 | seg 0,30 0,0 | seg -22,0 22,0 | dot 0,30 | tag 0,50 n start | name 0,-7 h = 30 + 20 cos(b t) | side 0,30 0,50 20 m | side 0,0 0,30 30 m]]",
       "c": "The tip starts at the top, $20$ m above the hub, so use a positive cosine."
      },
      {
       "w": "$h = 30 + 20\\cos bt$",
       "r": "Midline and amplitude.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "hub and blade"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "$b = \\dfrac{2\\pi}{6} = \\dfrac{\\pi}{3}$",
       "r": "Let $b$ set the period of $6$ seconds. One turn in $6$ s.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $6$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$h(t) = 30 + 20\\cos\\dfrac{\\pi t}{3}$",
       "r": "Put the constants into the model.",
       "m": "A1"
      },
      {
       "k": "At $t = 0$ the height is $50$ m."
      }
     ],
     "ans": "$h(t) = 30 + 20\\cos\\dfrac{\\pi t}{3}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "For how long in each turn is the tip higher than $40$ m?",
     "sol": [
      {
       "p": "Solve the inequality over one period."
      },
      {
       "f": "[[plot 0 7 0 56 | fn 30+20cos(3.14159x/3) ; 0 6 | dash 0,40 | dots 1,40 5,40 | xl t (s) | yl h (m)]]",
       "c": "The tip is above the dashed line at the start and at the end of each turn."
      },
      {
       "w": "$\\cos\\dfrac{\\pi t}{3} \\geq \\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1"
      },
      {
       "w": "$0 \\leq t \\leq 1$ or $5 \\leq t \\leq 6$",
       "r": "Solve on one turn.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "$0 \\leq t \\leq 6$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$2$ seconds",
       "r": "Add the two pieces.",
       "m": "A1"
      },
      {
       "k": "The pieces are symmetric about $t = 3$."
      }
     ],
     "ans": "$2$ seconds"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find how far the tip travels in those $2$ seconds.",
     "sol": [
      {
       "p": "The tip moves along a circle of radius $20$."
      },
      {
       "w": "Angle turned $\\dfrac{\\pi}{3}\\cdot 2 = \\dfrac{2\\pi}{3}$",
       "r": "Angle per second times time.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "radius $20$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "$20\\cdot\\dfrac{2\\pi}{3} = 41.9$ m",
       "r": "Work out the arc on the GDC.",
       "m": "A1"
      },
      {
       "k": "That is a third of the circumference $40\\pi$."
      }
     ],
     "ans": "$41.9$ m"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    7
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "Graph, then solve",
   "stem": "Let $f(x) = 4\\cos x + 2$ for $0^\\circ \\leq x \\leq 360^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the range of $f$.",
     "sol": [
      {
       "p": "Go one amplitude each way from the midline."
      },
      {
       "w": "$2 - 4 = -2$ and $2 + 4 = 6$",
       "r": "Use the midline $y = 2$ and amplitude $4$.",
       "m": "M1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "midline $2$, amplitude $4$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "$-2 \\leq f(x) \\leq 6$",
       "r": "Write the interval.",
       "m": "A1"
      },
      {
       "k": "The range is $8$ tall, which is twice the amplitude."
      }
     ],
     "ans": "$-2 \\leq f(x) \\leq 6$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $f(x) = 0$.",
     "sol": [
      {
       "p": "Isolate the cosine."
      },
      {
       "w": "$\\cos x = -\\dfrac12$",
       "r": "Subtract $2$ and divide by $4$.",
       "m": "M1"
      },
      {
       "w": "$x = 180^\\circ - 60^\\circ = 120^\\circ$ or $x = 180^\\circ + 60^\\circ = 240^\\circ$",
       "r": "The reference angle is $60^\\circ$.",
       "m": "A1A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "cosine is negative in II and III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "$4\\cos 120^\\circ + 2 = -2 + 2 = 0$."
      }
     ],
     "ans": "$x = 120^\\circ, 240^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Sketch $y = f(x)$, showing the zeros and the turning points.",
     "sol": [
      {
       "p": "Cosine starts at a maximum. Use the range and the zeros you have found."
      },
      {
       "w": "maximums $(0^\\circ, 6)$ and $(360^\\circ, 6)$, minimum $(180^\\circ, -2)$",
       "r": "The period is $360^\\circ$.",
       "m": "A1",
       "rules": [
        [
         "Half period",
         "the time from a maximum to the next minimum is half the period",
         "from $0^\\circ$ to $180^\\circ$"
        ]
       ],
       "y": "A full cycle goes down and back up."
      },
      {
       "w": "[[plot 0 380 -3 7 | fn 4cos(0.0174533x)+2 ; 0 360 | pt 120,0 ne 120° | pt 240,0 nw 240° | dots 0,6 180,-2 360,6 | step 60 1]]",
       "r": "Join the points smoothly.",
       "m": "A1A1"
      },
      {
       "k": "The curve meets the midline $y = 2$ at $90^\\circ$ and $270^\\circ$, before and after the zeros."
      }
     ],
     "ans": "One wave from $(0^\\circ, 6)$ to $(360^\\circ, 6)$ with minimum $(180^\\circ, -2)$ and zeros $120^\\circ$, $240^\\circ$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Hence write down the values of $x$ for which $f(x) < 0$.",
     "sol": [
      {
       "p": "Look for the part of the sketch below the $x$-axis."
      },
      {
       "w": "The graph is below the axis between the two zeros",
       "r": "Read the sketch.",
       "m": "M1",
       "rules": [
        [
         "Sign from a graph",
         "$f(x) > 0$ where the graph is above the $x$-axis, and $f(x) < 0$ where it is below",
         "$f(x) < 0$"
        ]
       ],
       "y": "The height of a point is the value of $f$ there."
      },
      {
       "w": "$120^\\circ < x < 240^\\circ$",
       "r": "The zeros themselves are not included.",
       "m": "A1"
      },
      {
       "k": "$x = 180^\\circ$ is inside this interval and $f(180^\\circ) = -2$, which is negative."
      }
     ],
     "ans": "$120^\\circ < x < 240^\\circ$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    5,
    8
   ],
   "calc": true
  },
  {
   "id": "t7-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "One identity, three uses",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $3 - 3\\sin^2 x$ in terms of $\\cos x$ only.",
     "sol": [
      {
       "p": "Take out the common factor, then use the identity."
      },
      {
       "w": "$3(1 - \\sin^2 x)$",
       "r": "Factor out $3$.",
       "m": "M1"
      },
      {
       "w": "$3\\cos^2 x$",
       "r": "Replace the bracket.",
       "m": "A1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$1 - \\sin^2 x = \\cos^2 x$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "k": "For $x = 90^\\circ$ both forms are $0$."
      }
     ],
     "ans": "$3\\cos^2 x$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Hence solve $3 - 3\\sin^2 x = \\dfrac94$ for $0^\\circ \\leq x \\leq 360^\\circ$.",
     "sol": [
      {
       "p": "Use part (a), then remember both signs of the square root."
      },
      {
       "w": "$3\\cos^2 x = \\dfrac94$, so $\\cos^2 x = \\dfrac34$",
       "r": "Divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$\\cos x = \\pm\\dfrac{\\sqrt3}{2}$",
       "r": "Take both square roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = \\dfrac34$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 30^\\circ, 150^\\circ, 210^\\circ, 330^\\circ$",
       "r": "The reference angle is $30^\\circ$, once in every quadrant.",
       "m": "A1A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "$30^\\circ$"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.500 | pt 0.866,0.500 ne 30° | dash 0.866,0.500 0.866,0 | seg 0,0 -0.866,0.500 | pt -0.866,0.500 nw 150° | dash -0.866,0.500 -0.866,0 | seg 0,0 -0.866,-0.500 | pt -0.866,-0.500 sw 210° | dash -0.866,-0.500 -0.866,0 | seg 0,0 0.866,-0.500 | pt 0.866,-0.500 se 330° | dash 0.866,-0.500 0.866,0]]",
       "c": ""
      },
      {
       "k": "Test the quadrant III answer, $210^\\circ$: $3 - 3\\left(\\dfrac14\\right) = \\dfrac94$."
      }
     ],
     "ans": "$x = 30^\\circ, 150^\\circ, 210^\\circ, 330^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the exact value of $\\sec 330^\\circ$.",
     "sol": [
      {
       "p": "Secant is the reciprocal of cosine, and $330^\\circ$ is one of the solutions above."
      },
      {
       "w": "$\\sec 330^\\circ = \\dfrac{1}{\\cos 330^\\circ} = \\dfrac{1}{\\sqrt3/2}$",
       "r": "Cosine is positive in quadrant IV.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal trigonometric functions",
         "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
         "$\\theta = 330^\\circ$"
        ]
       ],
       "y": "They are names for the other three ratios of the sides, each one turned upside down."
      },
      {
       "w": "$\\dfrac{2}{\\sqrt3} = \\dfrac{2\\sqrt3}{3}$",
       "r": "Turn the fraction over and rationalize.",
       "m": "A1"
      },
      {
       "k": "Its decimal value is $1.15$, and a secant is never between $-1$ and $1$."
      }
     ],
     "ans": "$\\dfrac{2\\sqrt3}{3}$"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    8,
    9
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "t7-b-s-m1",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is $210^\\circ$ in radians?",
   "opts": [
    {
     "t": "$\\dfrac{7\\pi}{12}$",
     "fb": "That is half.",
     "ok": false,
     "y": "Used $360$ as a half turn."
    },
    {
     "t": "$\\dfrac{21\\pi}{6}$",
     "fb": "Cancel fully with $180$.",
     "ok": false,
     "y": "Simplified the fraction wrongly."
    },
    {
     "t": "$\\dfrac{7\\pi}{6}$",
     "fb": "Multiply by $\\dfrac{\\pi}{180}$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{6\\pi}{7}$",
     "fb": "The fraction is inverted.",
     "ok": false,
     "y": "Turned the ratio over."
    }
   ],
   "sol": [
    {
     "p": "Use the conversion factor."
    },
    {
     "w": "$210 \\times \\dfrac{\\pi}{180} = \\dfrac{7\\pi}{6}$",
     "r": "Cancel $30$.",
     "rules": [
      [
       "Degrees and radians",
       "$\\pi \\text{ rad} = 180^\\circ$",
       "$210^\\circ$"
      ]
     ],
     "y": "Half a turn on the unit circle has arc length $\\pi$."
    },
    {
     "k": "The angle is a little past $\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A sector has radius $10$ and angle $\\dfrac{\\pi}{5}$. What is its area?",
   "opts": [
    {
     "t": "$10\\pi$",
     "fb": "Half of radius squared times the angle.",
     "ok": true
    },
    {
     "t": "$50\\pi$",
     "fb": "Use the angle $\\dfrac{\\pi}{5}$, not $\\pi$.",
     "ok": false,
     "y": "Dropped the $5$."
    },
    {
     "t": "$20\\pi$",
     "fb": "The one half was left out.",
     "ok": false,
     "y": "Forgot the half."
    },
    {
     "t": "$2\\pi$",
     "fb": "That is the arc length.",
     "ok": false,
     "y": "Used the arc expression."
    }
   ],
   "sol": [
    {
     "p": "Use the sector area with radians."
    },
    {
     "f": "[[geo auto 220 200 | poly 0,0 10,0 9.998,0.175 9.994,0.349 9.986,0.523 9.976,0.698 9.962,0.872 9.945,1.045 9.925,1.219 9.903,1.392 9.877,1.564 9.848,1.736 9.816,1.908 9.781,2.079 9.744,2.25 9.703,2.419 9.659,2.588 9.613,2.756 9.563,2.924 9.511,3.09 9.455,3.256 9.397,3.42 9.336,3.584 9.272,3.746 9.205,3.907 9.135,4.067 9.063,4.226 8.988,4.384 8.91,4.54 8.829,4.695 8.746,4.848 8.66,5 8.572,5.15 8.48,5.299 8.387,5.446 8.29,5.592 8.192,5.736 8.09,5.878 | side 10,0 0,0 10 | tag 9.511,3.09 ne  | ang 0,0 10,0 8.09,5.878 π/5]]",
     "c": ""
    },
    {
     "w": "$\\dfrac12\\cdot 100\\cdot\\dfrac{\\pi}{5} = 10\\pi$",
     "r": "Put in the radius and angle.",
     "rules": [
      [
       "Sector area",
       "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
       "$r = 10$"
      ]
     ],
     "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
    },
    {
     "k": "It is one tenth of the circle area $100\\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$\\sin\\theta < 0$ and $\\cos\\theta < 0$. In which quadrant is $\\theta$?",
   "opts": [
    {
     "t": "III",
     "fb": "Both coordinates are negative.",
     "ok": true
    },
    {
     "t": "II",
     "fb": "Sine is positive there.",
     "ok": false,
     "y": "Chose the upper left."
    },
    {
     "t": "I",
     "fb": "Both are positive there.",
     "ok": false,
     "y": "Chose the first quadrant."
    },
    {
     "t": "IV",
     "fb": "Cosine is positive there.",
     "ok": false,
     "y": "Chose the lower right."
    }
   ],
   "sol": [
    {
     "p": "Cosine is $x$ and sine is $y$."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.643,-0.766 | pt -0.643,-0.766 sw (−, −) | dash -0.643,-0.766 -0.643,0]]",
     "c": "Both coordinates are negative."
    },
    {
     "w": "$x < 0$ and $y < 0$",
     "r": "The lower left.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "both negative"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "k": "An angle of $225^\\circ$ has these signs."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the amplitude of the wave with maximum $12$ and minimum $2$?",
   "opts": [
    {
     "t": "$7$",
     "fb": "That is the height of the midline.",
     "ok": false,
     "y": "Added in place of subtracting."
    },
    {
     "t": "$10$",
     "fb": "The amplitude is measured from the midline.",
     "ok": false,
     "y": "Used the whole gap."
    },
    {
     "t": "$12$",
     "fb": "The amplitude is not the maximum unless the midline is $y = 0$.",
     "ok": false,
     "y": "Used the maximum."
    },
    {
     "t": "$5$",
     "fb": "Half of the gap between them.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The midline is halfway between the two values. The amplitude is the distance from it to the top."
    },
    {
     "w": "amplitude $= \\dfrac{12 - 2}{2} = 5$",
     "r": "Take half of the difference.",
     "rules": [
      [
       "Highest and lowest values",
       "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
       "$\\max = 12$, $\\min = 2$"
      ]
     ],
     "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
    },
    {
     "k": "The midline is $7$, and $7 + 5 = 12$, $7 - 5 = 2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "To sketch one wave of $y = 2\\cos 4x$, at which values of $x$ should you mark the key points?",
   "opts": [
    {
     "t": "$0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ, 360^\\circ$",
     "fb": "These suit a period of $360^\\circ$.",
     "ok": false,
     "y": "Left out the $4$."
    },
    {
     "t": "$0^\\circ, 4^\\circ, 8^\\circ, 12^\\circ, 16^\\circ$",
     "fb": "The $4$ is not the distance between points.",
     "ok": false,
     "y": "Counted in steps of $b$."
    },
    {
     "t": "$0^\\circ, 22.5^\\circ, 45^\\circ, 67.5^\\circ, 90^\\circ$",
     "fb": "The period is $90^\\circ$, cut into quarters.",
     "ok": true
    },
    {
     "t": "$0^\\circ, 45^\\circ, 90^\\circ, 135^\\circ, 180^\\circ$",
     "fb": "These suit $b = 2$.",
     "ok": false,
     "y": "Divided by the amplitude $2$."
    }
   ],
   "sol": [
    {
     "p": "Find the period. Then divide it by $4$ for the distance between key points."
    },
    {
     "w": "period $= \\dfrac{360^\\circ}{4} = 90^\\circ$",
     "r": "Divide by the number in front of $x$.",
     "rules": [
      [
       "Period of sine and cosine",
       "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
       "$b = 4$"
      ]
     ],
     "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
    },
    {
     "w": "$90^\\circ \\div 4 = 22.5^\\circ$",
     "r": "One wave has four equal parts."
    },
    {
     "f": "[[plot 0 100 -3 3 | fn 2cos(0.0698132x) ; 0 90 | dots 0,2 22.5,0 45,-2 67.5,0 90,2 | step 22.5 1]]",
     "c": ""
    },
    {
     "k": "The fifth point ends the wave at $90^\\circ$, at the same height as the first."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A wave starts at its midline at $x = 0^\\circ$ and goes down first. Which form fits, with $a > 0$ and $b > 0$?",
   "opts": [
    {
     "t": "$y = -a\\sin bx + d$",
     "fb": "A sine wave turned over goes down from its midline.",
     "ok": true
    },
    {
     "t": "$y = a\\sin bx + d$",
     "fb": "This goes up first.",
     "ok": false,
     "y": "Matched the starting height only."
    },
    {
     "t": "$y = -a\\cos bx + d$",
     "fb": "This starts at a minimum.",
     "ok": false,
     "y": "Mixed up starting low and going down."
    },
    {
     "t": "$y = a\\cos bx + d$",
     "fb": "This starts at a maximum.",
     "ok": false,
     "y": "Chose cosine for any wave."
    }
   ],
   "sol": [
    {
     "p": "The starting height tells you sine or cosine. The direction tells you the sign."
    },
    {
     "w": "starts at the midline: sine",
     "r": "Cosine starts at the top or the bottom."
    },
    {
     "w": "goes down first: put a minus sign in front",
     "r": "The graph is turned over.",
     "rules": [
      [
       "Reflection in the x-axis",
       "$y = -f(x)$",
       "$y = a\\sin bx$ becomes $y = -a\\sin bx$"
      ]
     ],
     "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
    },
    {
     "f": "[[plot 0 380 -1 5 | ha 2 | fn 2-2sin(0.0174533x) ; 0 360 | dots 0,2 90,0 180,2 270,4 360,2 | step 90 1]]",
     "c": "For example, $y = -2\\sin x + 2$."
    },
    {
     "k": "With $a = 2$ and $d = 2$, the value at $x = 90^\\circ$ is $-2 + 2 = 0$, below the start."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "A wheel carries a seat between $2$ m and $32$ m above the ground. What are the midline and amplitude?",
   "opts": [
    {
     "t": "Midline $30$, amplitude $2$",
     "fb": "These are not averages.",
     "ok": false,
     "y": "Used the given numbers."
    },
    {
     "t": "Midline $17$, amplitude $15$",
     "fb": "Average and half the difference.",
     "ok": true
    },
    {
     "t": "Midline $16$, amplitude $30$",
     "fb": "The amplitude is half the range.",
     "ok": false,
     "y": "Used the whole difference."
    },
    {
     "t": "Midline $15$, amplitude $17$",
     "fb": "The values are swapped.",
     "ok": false,
     "y": "Mixed up the two."
    }
   ],
   "sol": [
    {
     "p": "Average the extremes and halve their difference."
    },
    {
     "f": "[[geo auto 230 220 | circ 0,17 15 | seg -20,0 20,0 | dash -20,17 20,17 | dot 0,17 | dot 0,32 | dot 0,2 | tag 0,32 n 32 m | tag 0,2 ne 2 m | tag 20,17 e midline | tag -12,0 s ground]]",
     "c": "The midline is at the center of the wheel. The amplitude is its radius."
    },
    {
     "w": "$\\dfrac{32 + 2}{2} = 17$, $\\dfrac{32 - 2}{2} = 15$",
     "r": "Compute.",
     "rules": [
      [
       "Amplitude and midline",
       "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
       "min $2$, max $32$"
      ]
     ],
     "y": "The wave swings equally far above and below its middle."
    },
    {
     "k": "The midline plus amplitude gives $32$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-m8",
   "type": "mcq",
   "kind": "Definition",
   "stem": "How many solutions does $\\tan x = 5$ have for $0^\\circ \\leq x \\leq 360^\\circ$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "Tangent is negative in two of the quadrants.",
     "ok": false,
     "y": "Counted every quadrant."
    },
    {
     "t": "$0$",
     "fb": "A tangent can be any number.",
     "ok": false,
     "y": "Used the limit of $1$ that belongs to sine and cosine."
    },
    {
     "t": "$1$",
     "fb": "Tangent repeats after $180^\\circ$.",
     "ok": false,
     "y": "Counted only the calculator's answer."
    },
    {
     "t": "$2$",
     "fb": "One in quadrant I and one in quadrant III.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A tangent has no greatest value. Count the quadrants where it is positive."
    },
    {
     "w": "positive in quadrants I and III",
     "r": "One solution in each.",
     "rules": [
      [
       "Signs by quadrant",
       "all positive in I, only sine in II, only tangent in III, only cosine in IV",
       "tangent positive"
      ]
     ],
     "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
    },
    {
     "w": "$78.7^\\circ$ and $258.7^\\circ$",
     "r": "The second is half a turn after the first."
    },
    {
     "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.196,0.981 | pt 0.196,0.981 ne 78.7° | dash 0.196,0.981 0.196,0 | seg 0,0 -0.196,-0.981 | pt -0.196,-0.981 sw 258.7° | dash -0.196,-0.981 -0.196,0]]",
     "c": ""
    },
    {
     "k": "$\\tan^{-1} 5 = 78.69^\\circ$, and adding another $180^\\circ$ to $258.7^\\circ$ goes past $360^\\circ$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$\\tan\\theta = \\dfrac{7}{24}$ and $\\theta$ is acute. What is $\\cot\\theta$?",
   "opts": [
    {
     "t": "$\\dfrac{24}{7}$",
     "fb": "Cotangent is the reciprocal of tangent.",
     "ok": true
    },
    {
     "t": "$\\dfrac{25}{7}$",
     "fb": "That is $\\csc\\theta$.",
     "ok": false,
     "y": "Used the hypotenuse."
    },
    {
     "t": "$\\dfrac{17}{24}$",
     "fb": "That is $1 - \\tan\\theta$.",
     "ok": false,
     "y": "Subtracted from $1$."
    },
    {
     "t": "$-\\dfrac{7}{24}$",
     "fb": "A reciprocal is not a negative.",
     "ok": false,
     "y": "Changed the sign in place of turning over."
    }
   ],
   "sol": [
    {
     "p": "Remember which ratio goes with which reciprocal."
    },
    {
     "w": "$\\cot\\theta = \\dfrac{1}{\\tan\\theta} = \\dfrac{24}{7}$",
     "r": "Turn the fraction over.",
     "rules": [
      [
       "Reciprocal trigonometric functions",
       "$\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\cot\\theta = \\dfrac{1}{\\tan\\theta}$",
       "$\\tan\\theta = \\dfrac{7}{24}$"
      ]
     ],
     "y": "They are names for the other three ratios of the sides, each one turned upside down."
    },
    {
     "k": "Multiply the two ratios: $\\dfrac{7}{24} \\times \\dfrac{24}{7} = 1$, as reciprocals should."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Radians both ways",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $140^\\circ$ in radians, in terms of $\\pi$.",
     "sol": [
      {
       "p": "Degrees must cancel, so $180^\\circ$ goes on the bottom."
      },
      {
       "w": "$140^\\circ \\times \\dfrac{\\pi}{180^\\circ}$",
       "r": "Set up the conversion.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$140^\\circ$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$\\dfrac{7\\pi}{9}$",
       "r": "Divide top and bottom by $20$.",
       "m": "A1"
      },
      {
       "k": "$\\dfrac79$ of $180^\\circ$ is $140^\\circ$."
      }
     ],
     "ans": "$\\dfrac{7\\pi}{9}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $\\dfrac{11\\pi}{6}$ in degrees.",
     "sol": [
      {
       "p": "Put $180^\\circ$ in place of $\\pi$."
      },
      {
       "w": "$\\dfrac{11 \\times 180^\\circ}{6}$",
       "r": "Substitute for $\\pi$.",
       "m": "M1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$\\dfrac{11\\pi}{6}$"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "w": "$330^\\circ$",
       "r": "$180 \\div 6 = 30$, then multiply by $11$.",
       "m": "A1"
      },
      {
       "k": "The angle is $\\dfrac{\\pi}{6}$ short of a full turn, and $360 - 30 = 330$."
      }
     ],
     "ans": "$330^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "A fan turns $1.6$ radians every second. How many degrees does it turn in $3$ seconds?",
     "sol": [
      {
       "p": "Find the total angle in radians first, then convert once."
      },
      {
       "w": "$1.6 \\times 3 = 4.8$ radians",
       "r": "Multiply the rate by the time.",
       "m": "M1"
      },
      {
       "w": "$4.8 \\times \\dfrac{180^\\circ}{\\pi} = 275^\\circ$ $(275.01\\ldots)$",
       "r": "Convert to degrees.",
       "m": "A1",
       "rules": [
        [
         "Degrees and radians",
         "$\\pi \\text{ rad} = 180^\\circ$",
         "$4.8$ rad"
        ]
       ],
       "y": "Half a turn on the unit circle has arc length $\\pi$."
      },
      {
       "k": "A full turn is about $6.28$ radians, so $4.8$ radians is about three quarters of a turn."
      }
     ],
     "ans": "$275^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Find the radius",
   "stem": "A sector has arc length $8$ cm and area $40$ cm$^2$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find its radius and its angle in radians.",
     "sol": [
      {
       "p": "Combine the arc and area expressions."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 10,0 9.998,0.222 9.99,0.444 9.978,0.666 9.961,0.888 9.938,1.109 9.911,1.329 9.879,1.549 9.842,1.768 9.801,1.987 9.754,2.204 9.703,2.42 9.647,2.635 9.586,2.849 9.52,3.061 9.45,3.272 9.375,3.481 9.295,3.689 9.211,3.894 9.122,4.098 9.028,4.3 8.931,4.499 8.829,4.696 8.722,4.891 8.611,5.084 8.496,5.274 8.377,5.462 8.253,5.646 8.126,5.828 7.994,6.008 7.859,6.184 7.72,6.357 7.576,6.527 7.429,6.693 7.279,6.857 7.125,7.017 6.967,7.174 | side 10,0 0,0 r | tag 9.211,3.894 ne 8 cm | ang 0,0 10,0 6.967,7.174 θ]]",
       "c": "Let $r$ be the radius and let $\\theta$ be the angle in radians."
      },
      {
       "w": "$r\\theta = 8$ and $\\dfrac12 r^2\\theta = 40$",
       "r": "Write both facts.",
       "m": "M1",
       "rules": [
        [
         "Arc length",
         "$s = r\\theta$, with $\\theta$ in radians",
         "arc $8$"
        ]
       ],
       "y": "One radian is the angle whose arc is as long as the radius, so $\\theta$ radians give $\\theta$ radii of arc."
      },
      {
       "w": "$\\dfrac12 r (r\\theta) = 40$, so $4r = 40$",
       "r": "Substitute $r\\theta$.",
       "m": "M1",
       "rules": [
        [
         "Sector area",
         "$A = \\dfrac12 r^2\\theta$, with $\\theta$ in radians",
         "area $40$"
        ]
       ],
       "y": "The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the circle, and $\\dfrac{\\theta}{2\\pi} \\cdot \\pi r^2 = \\dfrac12 r^2 \\theta$."
      },
      {
       "w": "$r = 10$",
       "r": "Divide both sides by $4$.",
       "m": "A1"
      },
      {
       "w": "$\\theta = 0.8$",
       "r": "From $r\\theta = 8$.",
       "m": "A1"
      },
      {
       "k": "Half of $100 \\times 0.8$ recovers the area $40$."
      }
     ],
     "ans": "$r = 10$, $\\theta = 0.8$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Find the perimeter.",
     "sol": [
      {
       "p": "Two radii and the arc."
      },
      {
       "w": "$10 + 10 + 8 = 28$ cm",
       "r": "Add.",
       "m": "A1"
      },
      {
       "k": "The boundary is longer than the two radii alone."
      }
     ],
     "ans": "$28$ cm"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A point below the axis",
   "stem": "The terminal side of $\\theta$ passes through $(8, -6)$.\n\n[[plot -2 10 -8 4 | arr 0,0 8,-6 | pt 8,-6 e P | step 2 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
     "sol": [
      {
       "p": "Find the radius first."
      },
      {
       "f": "[[geo auto 230 200 | arr -10.4,0 10.45,0 | arr 0,-10.4 0,10.45 | tag 10.45,0 e x | tag 0,10.45 n y | poly 0,0 8,0 8,-6 | rt 8,0 0,0 8,-6 | dot 8,-6 | tag 4,0 n 8 | tag 8,-3 e −6 | tag 4,-3 sw ?]]",
       "c": "The radius is the hypotenuse. The $y$-coordinate is negative."
      },
      {
       "w": "Radius $= \\sqrt{8^2 + 6^2} = 10$",
       "r": "Distance from the origin.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "$8$ and $6$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac35$, $\\cos\\theta = \\dfrac45$",
       "r": "Divide the coordinates by the radius.",
       "m": "A1",
       "rules": [
        [
         "Point on the terminal side",
         "$\\sin\\theta = \\dfrac yr$, $\\cos\\theta = \\dfrac xr$, $\\tan\\theta = \\dfrac yx$, with $r = \\sqrt{x^2 + y^2}$",
         "$(8, -6)$"
        ]
       ],
       "y": "Every point on the same ray makes a similar triangle, so the ratios do not depend on which point is used."
      },
      {
       "w": "$\\tan\\theta = -\\dfrac34$",
       "r": "Divide $y$ by $x$.",
       "m": "A1"
      },
      {
       "k": "Cosine is positive and sine negative in quadrant IV."
      }
     ],
     "ans": "$-\\dfrac35$, $\\dfrac45$, $-\\dfrac34$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\theta$ in degrees, with $0^\\circ \\leq \\theta < 360^\\circ$.",
     "sol": [
      {
       "p": "Use the reference angle and the quadrant."
      },
      {
       "w": "Reference angle $\\tan^{-1}0.75 = 36.9^\\circ$",
       "r": "Ignore the signs.",
       "m": "M1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "quadrant IV"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$360 - 36.9 = 323^\\circ$",
       "r": "Subtract from a full turn.",
       "m": "A1"
      },
      {
       "k": "The angle lies in the fourth quadrant."
      }
     ],
     "ans": "$323^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Features from a graph",
   "stem": "The graph shows a wave for $0^\\circ \\leq x \\leq 360^\\circ$.\n\n[[plot 0 380 -8 3 | fn -5sin(0.0261799x)-2 ; 0 360 | dots 0,-2 60,-7 120,-2 180,3 240,-2 300,-7 360,-2 | step 60 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the midline, the amplitude and the range.",
     "sol": [
      {
       "p": "Read the highest and lowest points."
      },
      {
       "w": "midline $y = \\dfrac{3 + (-7)}{2} = -2$",
       "r": "Find the average of the two heights.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "$\\max = 3$, $\\min = -7$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "amplitude $= \\dfrac{3 - (-7)}{2} = 5$",
       "r": "Take half of the gap.",
       "m": "A1"
      },
      {
       "w": "$-7 \\leq y \\leq 3$",
       "r": "Write the range from lowest to highest.",
       "m": "A1"
      },
      {
       "k": "$-2 + 5 = 3$ and $-2 - 5 = -7$."
      }
     ],
     "ans": "Midline $y = -2$, amplitude $5$, range $-7 \\leq y \\leq 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the period.",
     "sol": [
      {
       "p": "Measure from one minimum to the next."
      },
      {
       "w": "$300^\\circ - 60^\\circ$",
       "r": "The two lowest points are at $60^\\circ$ and $300^\\circ$.",
       "m": "M1"
      },
      {
       "w": "$240^\\circ$",
       "r": "Subtract.",
       "m": "A1",
       "rules": [
        [
         "Half period",
         "the time from a maximum to the next minimum is half the period",
         "minimum $60^\\circ$, maximum $180^\\circ$"
        ]
       ],
       "y": "A full cycle goes down and back up."
      },
      {
       "k": "From the minimum at $60^\\circ$ to the maximum at $180^\\circ$ is $120^\\circ$, half of the answer."
      }
     ],
     "ans": "$240^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Sketch a cosine graph",
   "stem": "Let $y = 3 - \\cos 2x$ for $0^\\circ \\leq x \\leq 360^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the period, and the value of $y$ at $x = 0^\\circ$.",
     "sol": [
      {
       "p": "Read $b$ for the period, and put $x = 0^\\circ$ in for the start."
      },
      {
       "w": "period $= \\dfrac{360^\\circ}{2} = 180^\\circ$",
       "r": "Divide by the number in front of $x$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = 2$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$y = 3 - \\cos 0^\\circ = 3 - 1 = 2$",
       "r": "The cosine of $0^\\circ$ is $1$.",
       "m": "A1"
      },
      {
       "k": "The least that $3 - \\cos 2x$ can be is $2$, so the wave starts at a minimum."
      }
     ],
     "ans": "Period $180^\\circ$, $y = 2$"
    },
    {
     "label": "b",
     "marks": 4,
     "text": "Sketch the graph. Label a maximum and a minimum.",
     "sol": [
      {
       "p": "The wave starts at its minimum. Mark key points every $180^\\circ \\div 4 = 45^\\circ$."
      },
      {
       "w": "$(0^\\circ, 2)$, $(45^\\circ, 3)$, $(90^\\circ, 4)$, $(135^\\circ, 3)$, $(180^\\circ, 2)$",
       "r": "Bottom, middle, top, middle, bottom.",
       "m": "M1A1",
       "rules": [
        [
         "Sinusoidal form",
         "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
         "$a = -1$, $b = 2$, $d = 3$"
        ]
       ],
       "y": "Each constant stretches or slides the basic wave in one way."
      },
      {
       "w": "[[plot 0 380 0 5 | ha 3 | fn 3-cos(0.0349066x) ; 0 360 | pt 90,4 n (90°, 4) | pt 180,2 s (180°, 2) | dots 0,2 45,3 135,3 225,3 270,4 315,3 360,2 | step 45 1]]",
       "r": "Join the points, then draw the second wave.",
       "m": "A1A1"
      },
      {
       "k": "$x = 270^\\circ$ gives $3 - \\cos 540^\\circ = 3 + 1 = 4$, the second top."
      }
     ],
     "ans": "Two waves between $y = 2$ and $y = 4$, with maximums at $90^\\circ$ and $270^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A wave from a graph",
   "stem": "The graph shows $y = a\\cos bx + d$.\n\n[[plot -0.5 13.1 -2 6 | fn 3cos(0.5x)+2 ; 0 12.566 | dots 0,5 6.2832,-1 12.566,5 | pix 1 | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $a$, $b$ and $d$.",
     "sol": [
      {
       "p": "Use the extremes and the length of one cycle."
      },
      {
       "w": "$a = 3$, $d = 2$",
       "r": "Half the range and the average.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "max $5$, min $-1$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "Period $4\\pi$",
       "r": "From one peak to the next.",
       "m": "M1"
      },
      {
       "w": "$b = \\dfrac12$",
       "r": "Since $2\\pi/b = 4\\pi$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $4\\pi$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "One full turn in, $3\\cos\\pi + 2$ is the minimum $-1$."
      }
     ],
     "ans": "$a = 3$, $b = \\dfrac12$, $d = 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the first positive $x$ with $y = 2$.",
     "sol": [
      {
       "p": "This is where the cosine is zero."
      },
      {
       "f": "[[plot -0.5 13.1 -2 6 | fn 3cos(0.5x)+2 ; 0 12.566 | ha 2 | pt 3.1416,2 ne first | pix 1 | step 1 1]]",
       "c": "The height $2$ is the midline."
      },
      {
       "w": "$\\cos\\dfrac x2 = 0$",
       "r": "Set equal to the midline.",
       "m": "M1"
      },
      {
       "w": "$x = \\pi$",
       "r": "First root.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "first root"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "k": "The curve is at $2$ a quarter period after the peak."
      }
     ],
     "ans": "$\\pi$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A model from a table",
   "stem": "The height of a toy boat above the bottom of a wave pool is measured every $2$ seconds.\n\n| $t$ (s) ¦ $0$ ¦ $2$ ¦ $4$ ¦ $6$ ¦ $8$\n| $h$ (cm) ¦ $90$ ¦ $104$ ¦ $90$ ¦ $76$ ¦ $90$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the amplitude, the midline and the period.",
     "sol": [
      {
       "p": "The table shows one wave: middle, top, middle, bottom, middle."
      },
      {
       "w": "amplitude $= \\dfrac{104 - 76}{2} = 14$",
       "r": "Take half of the gap.",
       "m": "A1",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "$\\max = 104$, $\\min = 76$"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "w": "midline $h = \\dfrac{104 + 76}{2} = 90$",
       "r": "Find the average.",
       "m": "A1"
      },
      {
       "w": "period $= 8$ s",
       "r": "The pattern is ready to repeat after $8$ seconds.",
       "m": "A1"
      },
      {
       "k": "The boat is on the midline at $t = 0$, $4$ and $8$, half a period apart."
      }
     ],
     "ans": "Amplitude $14$ cm, midline $h = 90$, period $8$ s"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a model for $h$, with angles in degrees.",
     "sol": [
      {
       "p": "The boat starts at the midline and goes up, so use sine."
      },
      {
       "w": "$b = \\dfrac{360}{8} = 45$",
       "r": "Find the degrees for each second.",
       "m": "M1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $8$ s"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$h = 90 + 14\\sin(45t)^\\circ$",
       "r": "Put the values together.",
       "m": "A1"
      },
      {
       "k": "$t = 6$ gives $90 + 14\\sin 270^\\circ = 76$, as in the table."
      }
     ],
     "ans": "$h = 90 + 14\\sin(45t)^\\circ$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the first two times when the height is $100$ cm.",
     "sol": [
      {
       "p": "Put $h = 100$ in the model and solve for $t$."
      },
      {
       "w": "$\\sin(45t)^\\circ = \\dfrac{100 - 90}{14} = 0.714\\ldots$",
       "r": "Isolate the sine.",
       "m": "M1"
      },
      {
       "w": "$45t = 45.58\\ldots$ or $45t = 180 - 45.58\\ldots = 134.41\\ldots$",
       "r": "Find both angles in the first turn.",
       "m": "A1",
       "rules": [
        [
         "Supplementary sine and cosine",
         "$\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$",
         "$\\theta = 45.58\\ldots^\\circ$"
        ]
       ],
       "y": "On the unit circle the points at $\\theta$ and $180^\\circ - \\theta$ are mirror images in the $y$-axis. They have the same height, and their distances across have opposite signs."
      },
      {
       "w": "$t = 1.01$ s and $t = 2.99$ s",
       "r": "Divide by $45$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 8.8 70 110 | fn 90+14sin(0.7853982x) ; 0 8 | ha 100 | pt 1.013,100 nw 1.01 | pt 2.987,100 ne 2.99 | xl t | yl h | step 1 10]]",
       "c": ""
      },
      {
       "k": "The two times are equally far from $t = 2$, when the boat is highest."
      }
     ],
     "ans": "$t = 1.01$ s and $t = 2.99$ s"
    }
   ],
   "marks": 8,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two equations",
   "stem": "Solve for $0^\\circ \\leq x \\leq 360^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$2\\cos x + \\sqrt2 = 0$. Give exact answers.",
     "sol": [
      {
       "p": "Isolate the cosine and look for a special angle."
      },
      {
       "w": "$\\cos x = -\\dfrac{\\sqrt2}{2}$",
       "r": "Subtract $\\sqrt2$ and divide by $2$.",
       "m": "M1"
      },
      {
       "w": "$x = 180^\\circ - 45^\\circ = 135^\\circ$ or $x = 180^\\circ + 45^\\circ = 225^\\circ$",
       "r": "The reference angle is $45^\\circ$.",
       "m": "A1A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "cosine is negative in II and III"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 135° | dash -0.707,0.707 -0.707,0 | seg 0,0 -0.707,-0.707 | pt -0.707,-0.707 sw 225° | dash -0.707,-0.707 -0.707,0]]",
       "c": ""
      },
      {
       "k": "The two points are straight above each other, so their $x$-coordinates match."
      }
     ],
     "ans": "$x = 135^\\circ, 225^\\circ$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$8\\sin x = -5$. Give answers correct to one decimal place.",
     "sol": [
      {
       "p": "The calculator gives a negative angle. Use its reference angle to find the two in the interval."
      },
      {
       "w": "$\\sin x = -0.625$",
       "r": "Divide by $8$.",
       "m": "M1"
      },
      {
       "w": "reference angle $= \\sin^{-1}(0.625) = 38.68\\ldots^\\circ$",
       "r": "Leave out the minus sign.",
       "m": "A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "$38.68\\ldots^\\circ$"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$x = 180^\\circ + 38.68\\ldots^\\circ = 218.7^\\circ$ or $x = 360^\\circ - 38.68\\ldots^\\circ = 321.3^\\circ$",
       "r": "Sine is negative in quadrants III and IV.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "sine is negative in III and IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "The two solutions are the same distance from $270^\\circ$."
      }
     ],
     "ans": "$x = 218.7^\\circ, 321.3^\\circ$"
    }
   ],
   "marks": 6,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Below the axis",
   "stem": "$270^\\circ < \\theta < 360^\\circ$ and $\\cos\\theta = \\dfrac{20}{29}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\sin\\theta$.",
     "sol": [
      {
       "p": "Find the square of the sine, then choose the sign for quadrant IV."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\dfrac{400}{841} = \\dfrac{441}{841}$",
       "r": "Substitute the cosine.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\cos\\theta = \\dfrac{20}{29}$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\sin\\theta = -\\dfrac{21}{29}$",
       "r": "Points in quadrant IV are below the axis.",
       "m": "A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "quadrant IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "k": "$20^2 + 21^2 = 400 + 441 = 841 = 29^2$."
      }
     ],
     "ans": "$\\sin\\theta = -\\dfrac{21}{29}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Simplify $\\sin\\theta\\cot\\theta\\sec\\theta$, and check your answer with this angle.",
     "sol": [
      {
       "p": "Change all three factors to sine and cosine."
      },
      {
       "w": "$\\sin\\theta \\times \\dfrac{\\cos\\theta}{\\sin\\theta} \\times \\dfrac{1}{\\cos\\theta}$",
       "r": "Use the definitions.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         "$\\cot\\theta$ and $\\sec\\theta$"
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "w": "$1$",
       "r": "Everything divides out.",
       "m": "A1"
      },
      {
       "w": "$-\\dfrac{21}{29} \\times \\left(-\\dfrac{20}{21}\\right) \\times \\dfrac{29}{20} = 1$",
       "r": "Put in the values for this angle.",
       "m": "A1"
      },
      {
       "k": "For $\\theta = 45^\\circ$ the product is $\\dfrac{\\sqrt2}{2} \\times 1 \\times \\sqrt2 = 1$ as well."
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A bouncing spring",
   "stem": "The height of a weight on a spring is $d(t) = 10 + 4\\cos\\pi t$ cm, $t$ in seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write down the amplitude and the period.",
     "sol": [
      {
       "p": "Read them from the expression."
      },
      {
       "w": "Amplitude $4$ cm",
       "r": "The coefficient.",
       "m": "A1",
       "rules": [
        [
         "Amplitude and midline",
         "amplitude $= \\dfrac{\\max - \\min}{2}$ and midline $y = \\dfrac{\\max + \\min}{2}$",
         "$a = 4$"
        ]
       ],
       "y": "The wave swings equally far above and below its middle."
      },
      {
       "w": "Period $2$ s",
       "r": "$2\\pi \\div \\pi$.",
       "m": "A1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "$b = \\pi$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "k": "One full oscillation takes two seconds."
      }
     ],
     "ans": "$4$ cm, $2$ s"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the first time when the height is $8$ cm.",
     "sol": [
      {
       "p": "Set the model to $8$ and solve."
      },
      {
       "f": "[[plot -0.3 4.4 -1 16 | fn 10+4*cos(3.14159*x) ; 0 4 | ha 8 | pt 0.6667,8 sw (?, 8) | step 1 2 | xl t (s) | yl d (cm)]]",
       "c": "Find the first time the curve reaches the dashed line."
      },
      {
       "w": "$\\cos\\pi t = -\\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "cosine negative"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "w": "$\\pi t = \\dfrac{2\\pi}{3}$",
       "r": "First angle with that cosine.",
       "m": "A1"
      },
      {
       "w": "$t = \\dfrac23$ s",
       "r": "Divide by $\\pi$.",
       "m": "A1"
      },
      {
       "k": "Substituting back, $10 + 4(-0.5)$ returns $8$."
      }
     ],
     "ans": "$\\dfrac23$ s"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For how long in each period is the height below $8$ cm?",
     "sol": [
      {
       "p": "Find both times when it is $8$."
      },
      {
       "f": "[[plot -0.3 4.4 -1 16 | fd 10+4*cos(3.14159*x) ; 0 4 | fn 10+4*cos(3.14159*x) ; 0.6667 1.3333 | fn 10+4*cos(3.14159*x) ; 2.6667 3.3333 | ha 8 | step 1 2 | xl t (s) | yl d (cm)]]",
       "c": "The solid parts are below $8$ cm."
      },
      {
       "w": "$\\cos\\pi t < -\\dfrac12$",
       "r": "Make the cosine the subject.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac23 < t < \\dfrac43$",
       "r": "One period.",
       "m": "A1",
       "rules": [
        [
         "All solutions on an interval",
         "$\\sin\\theta = k$: $\\theta$ and $\\pi - \\theta$; $\\cos\\theta = k$: $\\theta$ and $-\\theta$; $\\tan\\theta = k$: $\\theta$ and $\\theta + \\pi$; then add full turns",
         "$0 \\leq t \\leq 2$"
        ]
       ],
       "y": "These are the pairs of points on the unit circle with the same height, the same distance across, or the same slope."
      },
      {
       "w": "$\\dfrac23$ s",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "The interval is centred on $t = 1$, the lowest point."
      }
     ],
     "ans": "$\\dfrac23$ s"
    }
   ],
   "marks": 8,
   "pages": [
    7,
    8
   ],
   "calc": true
  },
  {
   "id": "t7-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "Build a wave from its features",
   "stem": "A wave has range $1 \\leq y \\leq 9$ and period $90^\\circ$. It starts at a maximum when $x = 0^\\circ$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the amplitude and the midline.",
     "sol": [
      {
       "p": "The ends of the range are the lowest and highest values."
      },
      {
       "w": "amplitude $= \\dfrac{9 - 1}{2} = 4$",
       "r": "Take half of the gap.",
       "m": "A1",
       "rules": [
        [
         "Highest and lowest values",
         "$d = \\dfrac{\\max + \\min}{2}$ and $|a| = \\dfrac{\\max - \\min}{2}$",
         "$\\max = 9$, $\\min = 1$"
        ]
       ],
       "y": "The midline is halfway between the extremes, and the amplitude is half the gap."
      },
      {
       "w": "midline $y = \\dfrac{9 + 1}{2} = 5$",
       "r": "Find the average.",
       "m": "A1"
      },
      {
       "k": "$5 + 4 = 9$ and $5 - 4 = 1$, the ends of the range."
      }
     ],
     "ans": "Amplitude $4$, midline $y = 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write an equation for the wave.",
     "sol": [
      {
       "p": "A wave that starts at its maximum is a cosine with $a > 0$."
      },
      {
       "w": "$b = \\dfrac{360^\\circ}{90^\\circ} = 4$",
       "r": "Divide a full turn by the period.",
       "m": "M1",
       "rules": [
        [
         "Period of sine and cosine",
         "period $= \\dfrac{2\\pi}{|b|}$, or $\\dfrac{360^\\circ}{|b|}$",
         "period $90^\\circ$"
        ]
       ],
       "y": "One cycle is complete when the angle $bx$ has grown by one full turn."
      },
      {
       "w": "$y = 4\\cos 4x + 5$",
       "r": "Use $a = 4$ and $d = 5$.",
       "m": "A1"
      },
      {
       "k": "$x = 45^\\circ$ gives $4\\cos 180^\\circ + 5 = 1$, the lowest value, half a period after the start."
      }
     ],
     "ans": "$y = 4\\cos 4x + 5$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Sketch the wave for $0^\\circ \\leq x \\leq 180^\\circ$.",
     "sol": [
      {
       "p": "Two periods fit in the interval. Put key points every $22.5^\\circ$."
      },
      {
       "w": "maximums at $0^\\circ, 90^\\circ, 180^\\circ$ and minimums at $45^\\circ, 135^\\circ$",
       "r": "Tops are one period apart, with bottoms halfway.",
       "m": "M1",
       "rules": [
        [
         "Half period",
         "the time from a maximum to the next minimum is half the period",
         "$45^\\circ$"
        ]
       ],
       "y": "A full cycle goes down and back up."
      },
      {
       "w": "[[plot 0 195 0 10 | ha 5 | fn 4cos(0.0698132x)+5 ; 0 180 | dots 0,9 45,1 90,9 135,1 180,9 | step 45 1]]",
       "r": "Join them, crossing the midline between each pair.",
       "m": "A1A1"
      },
      {
       "k": "The sketch shows two whole waves, and $2 \\times 90^\\circ = 180^\\circ$."
      }
     ],
     "ans": "Two waves between $y = 1$ and $y = 9$, with maximums at $0^\\circ$, $90^\\circ$, $180^\\circ$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Write a second equation for the same wave, using sine.",
     "sol": [
      {
       "p": "Find a point where the wave is on its midline and going up."
      },
      {
       "w": "This happens a quarter of a period before a maximum: $90^\\circ - 22.5^\\circ = 67.5^\\circ$",
       "r": "Start the sine wave there.",
       "m": "M1"
      },
      {
       "w": "$y = 4\\sin(4(x - 67.5^\\circ)) + 5$",
       "r": "Subtract the shift inside the bracket.",
       "m": "A1",
       "rules": [
        [
         "Sinusoidal form",
         "$y = a\\sin(b(x - c)) + d$ has amplitude $|a|$, period $\\dfrac{2\\pi}{|b|}$, phase shift $c$ and midline $y = d$",
         "$a = 4$, $b = 4$, $c = 67.5^\\circ$, $d = 5$"
        ]
       ],
       "y": "Each constant stretches or slides the basic wave in one way."
      },
      {
       "k": "$x = 90^\\circ$ gives $4\\sin 90^\\circ + 5 = 9$, a maximum."
      }
     ],
     "ans": "$y = 4\\sin(4(x - 67.5^\\circ)) + 5$"
    }
   ],
   "marks": 9,
   "pages": [
    4,
    5,
    6
   ],
   "calc": false
  },
  {
   "id": "t7-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "From an identity to angles",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $\\dfrac{\\sin^2 x}{1 + \\cos x} = 1 - \\cos x$, where $\\cos x \\neq -1$.",
     "sol": [
      {
       "p": "Change the top to cosine only. Then it is a difference of squares."
      },
      {
       "w": "$\\dfrac{1 - \\cos^2 x}{1 + \\cos x}$",
       "r": "Replace $\\sin^2 x$.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean identity",
         "$\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$",
         "$\\sin^2 x = 1 - \\cos^2 x$"
        ]
       ],
       "y": "The point $(\\cos\\theta, \\sin\\theta)$ is one unit from the origin."
      },
      {
       "w": "$\\dfrac{(1 - \\cos x)(1 + \\cos x)}{1 + \\cos x}$",
       "r": "Factor the top.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 1$, $b = \\cos x$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$1 - \\cos x$, as required",
       "r": "Divide out $1 + \\cos x$.",
       "m": "A1"
      },
      {
       "k": "For $x = 90^\\circ$ both sides are $1$."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Hence solve $\\dfrac{\\sin^2 x}{1 + \\cos x} = \\dfrac12$ for $0^\\circ \\leq x \\leq 360^\\circ$.",
     "sol": [
      {
       "p": "Replace the whole left side by the simpler form."
      },
      {
       "w": "$1 - \\cos x = \\dfrac12$, so $\\cos x = \\dfrac12$",
       "r": "Use part (a).",
       "m": "M1"
      },
      {
       "w": "$x = 60^\\circ$ or $x = 360^\\circ - 60^\\circ = 300^\\circ$",
       "r": "Cosine is positive in quadrants I and IV.",
       "m": "A1A1",
       "rules": [
        [
         "Signs by quadrant",
         "all positive in I, only sine in II, only tangent in III, only cosine in IV",
         "cosine is positive in I and IV"
        ]
       ],
       "y": "Cosine has the sign of $x$, sine has the sign of $y$, and tangent has the sign of $\\dfrac yx$."
      },
      {
       "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.500,0.866 | pt 0.500,0.866 ne 60° | dash 0.500,0.866 0.500,0 | seg 0,0 0.500,-0.866 | pt 0.500,-0.866 se 300° | dash 0.500,-0.866 0.500,0]]",
       "c": ""
      },
      {
       "k": "With $60^\\circ$ in the original fraction: $\\dfrac34 \\div \\dfrac32 = \\dfrac12$."
      }
     ],
     "ans": "$x = 60^\\circ, 300^\\circ$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the exact value of $\\tan 300^\\circ$.",
     "sol": [
      {
       "p": "Use the reference angle and the sign for quadrant IV."
      },
      {
       "w": "$\\tan 300^\\circ = -\\tan 60^\\circ$",
       "r": "The reference angle is $60^\\circ$ and tangent is negative.",
       "m": "M1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         "$300^\\circ$ has reference angle $60^\\circ$"
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "w": "$-\\sqrt3$",
       "r": "Use the exact value.",
       "m": "A1"
      },
      {
       "k": "The radius at $300^\\circ$ goes down steeply to the right, so its slope is negative and greater than $1$ in size."
      }
     ],
     "ans": "$-\\sqrt3$"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    8,
    9
   ],
   "calc": true
  }
 ]
};
