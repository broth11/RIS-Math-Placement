window.UNITS=window.UNITS||{};
window.UNITS.p3={
 "id": "p3",
 "no": 3,
 "title": "Trigonometric and Polar Functions",
 "pages": [
  {
   "n": 1,
   "title": "Periodic phenomena",
   "skills": "3.1",
   "topic": "Periodic functions",
   "uses": [],
   "goal": "Recognise a periodic relationship, find its period and use it to extend values and graphs.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A function $f$ has period $5$ and $f(2) = 7$. What is $f(17)$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "That is the other input.",
       "ok": false,
       "y": "Swapped input and output."
      },
      {
       "t": "$7$",
       "fb": "$17 = 2 + 3 \\cdot 5$.",
       "ok": true
      },
      {
       "t": "$17$",
       "fb": "That is the input.",
       "ok": false,
       "y": "Gave the input as the output."
      },
      {
       "t": "$22$",
       "fb": "The values do not grow with each period.",
       "ok": false,
       "y": "Added $15$ to the output."
      }
     ],
     "sol": [
      {
       "p": "Move by whole periods back to a known input."
      },
      {
       "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 0.667,-0.15 0.667,0.15 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 2 | seg 2,-0.15 2,0.15 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 4 | seg 3.333,-0.15 3.333,0.15 | seg 4,-0.15 4,0.15 | name 4,-0.65 6 | seg 4.667,-0.15 4.667,0.15 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 8 | seg 6,-0.15 6,0.15 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 10 | seg 7.333,-0.15 7.333,0.15 | seg 8,-0.15 8,0.15 | name 8,-0.65 12 | seg 8.667,-0.15 8.667,0.15 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 14 | seg 10,-0.15 10,0.15 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 16 | seg 11.333,-0.15 11.333,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 18 | arr 11.333,0.75 8,0.75 | name 9.667,1.25 −5 | arr 8,1.9 4.667,1.9 | name 6.333,2.4 −5 | dash 8,0.75 8,1.9 | arr 4.667,3.05 1.333,3.05 | name 3,3.55 −5 | dash 4.667,1.9 4.667,3.05 | dot 11.333,0 | dot 1.333,0]]",
       "c": "Step back by whole periods until the input is known."
      },
      {
       "w": "$17 - 3(5) = 2$, so $f(17) = f(2) = 7$",
       "r": "Remove three full periods.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "$f(7)$ and $f(12)$ also equal $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A Ferris wheel takes $40$ seconds for each turn. A rider's height $h(t)$ is periodic. What is the period in seconds?",
     "opts": [
      {
       "t": "The radius of the wheel",
       "fb": "Period is a time.",
       "ok": false,
       "y": "Mixed up a length with a time."
      },
      {
       "t": "$20$",
       "fb": "After half a turn the height is different.",
       "ok": false,
       "y": "Took half a turn for a full cycle."
      },
      {
       "t": "$40$",
       "fb": "One full turn repeats the motion.",
       "ok": true
      },
      {
       "t": "$80$",
       "fb": "The pattern repeats sooner.",
       "ok": false,
       "y": "Counted two turns as the smallest repeat."
      }
     ],
     "sol": [
      {
       "p": "The period is the shortest time after which the motion repeats."
      },
      {
       "f": "[[plot -5 90 -4 46 | fn 21-18*cos(0.15708*x) ; 0 85 | dots 20,39 60,39 | arr 20,42 60,42 | arr 60,42 20,42 | tag 40,42 n one turn | xl t (s) | yl height | step 10 10]]",
       "c": "One example of the height. One period is the time from one top to the next."
      },
      {
       "w": "One turn takes $40$ seconds",
       "r": "Match one full cycle.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "At $t = 0$ and $t = 40$ the rider is at the same place."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The graph of a periodic function is shown. What is its period?\n\n[[plot -1 13 -3 3 | seg 0,0 1,2 -- | seg 1,2 3,-2 -- | seg 3,-2 4,0 -- | seg 4,0 5,2 -- | seg 5,2 7,-2 -- | seg 7,-2 8,0 -- | seg 8,0 9,2 -- | seg 9,2 11,-2 -- | seg 11,-2 12,0 -- | step 2 1]]",
     "opts": [
      {
       "t": "$4$",
       "fb": "The shape repeats every $4$ units.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "After $2$ units the graph has not returned.",
       "ok": false,
       "y": "Took the distance from a top to the next crossing."
      },
      {
       "t": "$1$",
       "fb": "That only reaches the first top.",
       "ok": false,
       "y": "Read the first rise as a cycle."
      },
      {
       "t": "$8$",
       "fb": "That is two cycles.",
       "ok": false,
       "y": "Took a longer repeat than needed."
      }
     ],
     "sol": [
      {
       "p": "Find the horizontal distance between matching points of the pattern."
      },
      {
       "f": "[[plot -1 13 -3 3 | seg 0,0 1,2 -- | seg 1,2 3,-2 -- | seg 3,-2 5,2 -- | seg 5,2 7,-2 -- | seg 7,-2 9,2 -- | seg 9,2 11,-2 -- | seg 11,-2 12,0 -- | dots 1,2 5,2 9,2 | arr 1,2.4 5,2.4 | arr 5,2.4 1,2.4 | tag 3,2.4 n ? | step 2 1]]",
       "c": "Measure from one top to the next."
      },
      {
       "w": "Tops at $x = 1, 5, 9$ are $4$ apart",
       "r": "Compare two matching points.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "The crossings going up at $0, 4, 8$ agree."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A periodic function has period $6$ and on $0 \\le x < 6$ it has a single maximum at $x = 2$. Where is the next maximum?",
     "opts": [
      {
       "t": "$x = 6$",
       "fb": "That is where a period ends.",
       "ok": false,
       "y": "Took the end of the first cycle."
      },
      {
       "t": "$x = 8$",
       "fb": "One period after $x = 2$.",
       "ok": true
      },
      {
       "t": "$x = 4$",
       "fb": "That is half a period.",
       "ok": false,
       "y": "Used half the period."
      },
      {
       "t": "$x = 12$",
       "fb": "That is two periods from zero.",
       "ok": false,
       "y": "Added the period to the wrong start."
      }
     ],
     "sol": [
      {
       "p": "Maxima repeat once per period."
      },
      {
       "f": "[[plot -1 13 -1.6 2 | fn cos(1.0472*(x-2)) ; 0 12.5 | pt 2,1 n 2 | pt 8,1 n ? | arr 2.6,1 7.4,1 | tag 5,1 n 6 | step 1 1]]",
       "c": "One example. The next maximum is one period later."
      },
      {
       "w": "$2 + 6 = 8$",
       "r": "Add one period.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "The maxima are at $2, 8, 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which situation is best modeled by a periodic function?",
     "opts": [
      {
       "t": "The mass of a radioactive sample",
       "fb": "It decays steadily.",
       "ok": false,
       "y": "Chose decay."
      },
      {
       "t": "The depth of water at a pier over several days",
       "fb": "Tides rise and fall on a cycle.",
       "ok": true
      },
      {
       "t": "The value of a savings account",
       "fb": "It keeps growing.",
       "ok": false,
       "y": "Chose growth for a cycle."
      },
      {
       "t": "The height of a ball thrown once",
       "fb": "It happens only once.",
       "ok": false,
       "y": "Chose one rise and fall."
      }
     ],
     "sol": [
      {
       "p": "A periodic pattern repeats in equal time intervals."
      },
      {
       "w": "Tides repeat about twice a day",
       "r": "Look for repetition.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "A single throw never repeats."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Extend a table",
     "stem": "The function $f$ is periodic with period $4$. Its values for $0 \\le x \\le 3$ are $f(0) = 1$, $f(1) = 3$, $f(2) = 0$, $f(3) = -2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(9)$ and $f(14)$.",
       "sol": [
        {
         "p": "Remove whole periods until the input is between $0$ and $3$."
        },
        {
         "f": "[[plot -0.6 15 -3 4 | dots 0,1 1,3 2,0 3,-2 4,1 5,3 6,0 7,-2 8,1 9,3 10,0 11,-2 12,1 13,3 14,0 | open 9,3 14,0 | vd 4 | vd 8 | vd 12 | step 1 1]]",
         "c": "The four values repeat in every block. The open points are $f(9)$ and $f(14)$."
        },
        {
         "w": "$f(9) = f(1) = 3$",
         "r": "Subtract two periods.",
         "m": "A1"
        },
        {
         "w": "$f(14) = f(2) = 0$",
         "r": "Subtract three periods.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "Split the inputs as nine into two fours plus one, and fourteen into three fours plus two."
        }
       ],
       "ans": "$3$ and $0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f(-3)$ and $f(-6)$.",
       "sol": [
        {
         "p": "Add whole periods to reach the known inputs."
        },
        {
         "f": "[[plot -8.6 4.6 -3 4 | dots -8,1 -7,3 -6,0 -5,-2 -4,1 -3,3 -2,0 -1,-2 0,1 1,3 2,0 3,-2 | open -3,3 -6,0 | vd -4 | vd -8 | step 1 1]]",
         "c": "The same block repeats to the left. The open points are $f(-3)$ and $f(-6)$."
        },
        {
         "w": "$f(-3) = f(1) = 3$",
         "r": "Add one period.",
         "m": "A1"
        },
        {
         "w": "$f(-6) = f(2) = 0$",
         "r": "Add two periods.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "Three steps below zero lands on input one, and six below lands on input two."
        }
       ],
       "ans": "$3$ and $0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A turning wheel",
     "stem": "A wheel of radius $3$ m turns once every $12$ seconds, and $t$ is the time in seconds. A point on the rim starts at the lowest position, $0.5$ m above the ground.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the maximum height of the point and the period of the height.",
       "sol": [
        {
         "p": "The wheel's diameter lifts the point from its lowest position."
        },
        {
         "f": "[[geo auto 220 230 | circ 0,3.5 3 | seg -4,0 4,0 | dash 0,0.5 0,6.5 | dot 0,3.5 0,0.5 0,6.5 3,3.5 -3,3.5 | tag 0,0.5 ne t = 0 | tag 0,6.5 n t = 6 | tag 3,3.5 e t = 3 | tag -3,3.5 w t = 9 | name 0.75,4.7 3 m]]",
         "c": "The wheel is $0.5$ m above the ground. Mark the point every quarter turn, which is $3$ seconds."
        },
        {
         "w": "Maximum $0.5 + 6 = 6.5$ m",
         "r": "Add the diameter.",
         "m": "A1"
        },
        {
         "w": "Period $12$ s",
         "r": "One turn repeats the height.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "The middle height is $3.5$ m, the centre of the wheel."
        }
       ],
       "ans": "$6.5$ m; $12$ s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At which times in the first $24$ seconds is the point at the top?",
       "sol": [
        {
         "p": "The top is reached halfway through each turn."
        },
        {
         "w": "$t = 6$",
         "r": "Half a period after the start.",
         "m": "A1"
        },
        {
         "w": "$t = 18$",
         "r": "Add one period.",
         "m": "A1",
         "rules": [
          [
           "Half period",
           "the time from a maximum to the next minimum is half the period",
           ""
          ]
         ],
         "y": "A full cycle goes down and back up."
        },
        {
         "k": "$18 - 6 = 12$, one full turn."
        }
       ],
       "ans": "$6$ s and $18$ s"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Give the height at $t = 36$ s and at $t = 33$ s.",
       "sol": [
        {
         "p": "Reduce each time by whole periods."
        },
        {
         "w": "$36 = 3(12)$, so height $0.5$ m",
         "r": "Same as the start.",
         "m": "A1"
        },
        {
         "w": "$33 = 2(12) + 9$, and at $9$ s the point is level with the centre, $3.5$ m",
         "r": "Three quarters of a turn.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "The point is level with the centre after a quarter and three quarters of a turn."
        }
       ],
       "ans": "$0.5$ m and $3.5$ m"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Sketch two cycles",
     "stem": "A periodic function $g$ with period $6$ rises in a straight line from $(0, -1)$ to $(2, 3)$ and then falls in a straight line to $(6, -1)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Sketch $g$ for $0 \\le x \\le 12$.",
       "sol": [
        {
         "p": "Draw one cycle, then copy it one period to the right."
        },
        {
         "w": "The points $(0,-1), (2,3), (6,-1), (8,3), (12,-1)$",
         "r": "List the corners of two cycles.",
         "m": "M1"
        },
        {
         "w": "[[plot -1 13 -2 4 | seg 0,-1 2,3 -- | seg 2,3 6,-1 -- | seg 6,-1 8,3 -- | seg 8,3 12,-1 -- | step 2 1]]",
         "r": "Join the corners.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "w": "The second cycle is a translation of the first by $6$.",
         "r": "Describe the copy.",
         "m": "A1"
        },
        {
         "k": "The heights at $0$, $6$ and $12$ agree."
        }
       ],
       "ans": "Two identical cycles with peaks at $(2, 3)$ and $(8, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the rate of change of $g$ on $[0, 2]$ and on $[14, 18]$.",
       "sol": [
        {
         "p": "Shift the second interval back by whole periods."
        },
        {
         "w": "$\\dfrac{3 - (-1)}{2} = 2$",
         "r": "Rise over run on the first piece.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = 2$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$[14, 18]$ matches $[2, 6]$, so the rate is $\\dfrac{-1 - 3}{4} = -1$",
         "r": "Subtract $12$ to use the first cycle.",
         "m": "A1"
        },
        {
         "k": "The falling side is twice as long as the rising side and half as steep."
        }
       ],
       "ans": "$2$ and $-1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A repeated pattern",
     "stem": "The function $h$ has period $8$. On $0 \\le x < 8$, $h(x) = 2x - x^2/4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $h(2)$ and $h(20)$.",
       "sol": [
        {
         "p": "Reduce the larger input by whole periods."
        },
        {
         "w": "$h(2) = 4 - 1 = 3$",
         "r": "Evaluate at the given input.",
         "m": "A1"
        },
        {
         "w": "$20 = 2(8) + 4$, so $h(20) = h(4) = 4$",
         "r": "Reduce by two periods first.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "Four sits midway between the zeros at $0$ and $8$, where a parabola peaks."
        }
       ],
       "ans": "$3$ and $4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find all $x$ with $0 \\le x \\le 24$ where $h$ takes its maximum value.",
       "sol": [
        {
         "p": "Find where one cycle peaks, then add periods."
        },
        {
         "f": "[[plot -1 25 -1 6 | fn 2*x-x^2/4 ; 0 8 | fn 2*(x-8)-(x-8)^2/4 ; 8 16 | fn 2*(x-16)-(x-16)^2/4 ; 16 24 | ha 4 | step 4 1]]",
         "c": "The same arch repeats every $8$. Find the top of the first arch."
        },
        {
         "w": "On one cycle the maximum of $2x - x^2/4$ is at $x = 4$",
         "r": "Use the vertex.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           ""
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "The value is $4$",
         "r": "Evaluate at the vertex.",
         "m": "A1"
        },
        {
         "w": "$x = 4, 12, 20$",
         "r": "Add $8$ twice.",
         "m": "A1"
        },
        {
         "k": "Each listed input differs from the next by $8$."
        }
       ],
       "ans": "$x = 4, 12, 20$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Is $h$ continuous at $x = 8$? Justify.",
       "sol": [
        {
         "p": "Compare the values at both ends of a cycle."
        },
        {
         "w": "$h(x) \\to 16 - 16 = 0$ as $x \\to 8^{-}$, and $h(8) = h(0) = 0$, so yes",
         "r": "Match the two ends.",
         "m": "R1"
        },
        {
         "k": "The parabola starts and ends a cycle at height $0$."
        }
       ],
       "ans": "Yes, both values are $0$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Sine, cosine and tangent",
   "skills": "3.2",
   "topic": "The unit circle",
   "uses": [],
   "goal": "Use radians, and read sine, cosine and tangent from a point on a circle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The point where the terminal side of $\\theta$ meets the unit circle is $\\left(-\\dfrac35, \\dfrac45\\right)$. What is $\\tan\\theta$?",
     "opts": [
      {
       "t": "$-\\dfrac43$",
       "fb": "$\\dfrac{4/5}{-3/5}$.",
       "ok": true
      },
      {
       "t": "$-\\dfrac35$",
       "fb": "That is $\\cos\\theta$.",
       "ok": false,
       "y": "Read the $x$-coordinate."
      },
      {
       "t": "$-\\dfrac34$",
       "fb": "That is $\\cot\\theta$.",
       "ok": false,
       "y": "Divided $x$ by $y$."
      },
      {
       "t": "$\\dfrac45$",
       "fb": "That is $\\sin\\theta$.",
       "ok": false,
       "y": "Read the $y$-coordinate."
      }
     ],
     "sol": [
      {
       "p": "On the unit circle the coordinates are cosine and sine."
      },
      {
       "f": "[[geo auto 230 200 | arr -5.2,0 5.25,0 | arr 0,-5.2 0,5.25 | tag 5.25,0 e x | tag 0,5.25 n y | poly 0,0 -3,0 -3,4 | rt -3,0 0,0 -3,4 | dot -3,4 | tag -1.5,0 s −⅗ | tag -3,2 w ⅘ | tag -1.5,2 ne 1]]",
       "c": "The coordinates give the two legs."
      },
      {
       "w": "$\\tan\\theta = \\dfrac{y}{x} = -\\dfrac43$",
       "r": "Divide sine by cosine.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         ""
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "The angle is in quadrant II, where tangent is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $150^\\circ$ in radians?",
     "opts": [
      {
       "t": "$\\dfrac{5\\pi}{12}$",
       "fb": "Use $180$, not $360$.",
       "ok": false,
       "y": "Divided by a full turn."
      },
      {
       "t": "$150\\pi$",
       "fb": "Degrees must be divided by $180$.",
       "ok": false,
       "y": "Only multiplied by $\\pi$."
      },
      {
       "t": "$\\dfrac{5\\pi}{6}$",
       "fb": "$150 \\cdot \\dfrac{\\pi}{180}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{6\\pi}{5}$",
       "fb": "The fraction is upside down.",
       "ok": false,
       "y": "Multiplied by $\\tfrac{180}{150}$."
      }
     ],
     "sol": [
      {
       "p": "$180^\\circ$ is $\\pi$ radians."
      },
      {
       "w": "$150 \\cdot \\dfrac{\\pi}{180} = \\dfrac{5\\pi}{6}$",
       "r": "Multiply by the conversion factor.",
       "rules": [
        [
         "Radian measure",
         "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
         ""
        ]
       ],
       "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
      },
      {
       "k": "$\\dfrac{5\\pi}{6}$ is a little less than a half turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "In which quadrant is the terminal side of $\\theta = \\dfrac{7\\pi}{4}$?",
     "opts": [
      {
       "t": "Quadrant III",
       "fb": "That is between $\\pi$ and $\\tfrac{3\\pi}{2}$.",
       "ok": false,
       "y": "Took $\\tfrac{7}{4}$ for less than $\\tfrac32$."
      },
      {
       "t": "Quadrant I",
       "fb": "That is below $\\tfrac\\pi2$.",
       "ok": false,
       "y": "Read the fraction without $\\pi$."
      },
      {
       "t": "Quadrant IV",
       "fb": "It is just short of a full turn.",
       "ok": true
      },
      {
       "t": "Quadrant II",
       "fb": "That is below $\\pi$.",
       "ok": false,
       "y": "Ignored most of the turn."
      }
     ],
     "sol": [
      {
       "p": "Compare the angle with the quarter turns."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se 7π/4 | seg 0,0 0,-1 | pt 0,-1 se 3π/2]]",
       "c": "The angle is between $\\dfrac{3\\pi}{2}$ and a full turn."
      },
      {
       "w": "$\\dfrac{3\\pi}{2} < \\dfrac{7\\pi}{4} < 2\\pi$",
       "r": "Place the angle between quarter turns.",
       "rules": [
        [
         "Radian measure",
         "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
         ""
        ]
       ],
       "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
      },
      {
       "k": "$\\dfrac74 = 1.75$, between $1.5$ and $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "An arc of length $12$ cm lies on a circle of radius $5$ cm. What is its central angle in radians?",
     "opts": [
      {
       "t": "$2.4$",
       "fb": "Arc length divided by radius.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "That is a difference.",
       "ok": false,
       "y": "Subtracted the radius."
      },
      {
       "t": "$\\dfrac{5}{12}$",
       "fb": "The fraction is inverted.",
       "ok": false,
       "y": "Divided radius by length."
      },
      {
       "t": "$60$",
       "fb": "That multiplies the two.",
       "ok": false,
       "y": "Multiplied length by radius."
      }
     ],
     "sol": [
      {
       "p": "Radians measure arc length in radii."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 5,0 4.989,0.333 4.956,0.665 4.9,0.993 4.823,1.318 4.725,1.636 4.605,1.947 4.465,2.25 4.306,2.542 4.127,2.823 3.929,3.092 3.715,3.347 3.484,3.587 3.237,3.811 2.976,4.018 2.702,4.207 2.415,4.378 2.118,4.529 1.812,4.66 1.497,4.771 1.176,4.86 0.85,4.927 0.52,4.973 0.187,4.996 -0.146,4.998 -0.479,4.977 -0.809,4.934 -1.136,4.869 -1.458,4.783 -1.773,4.675 -2.081,4.546 -2.379,4.398 -2.667,4.23 -2.943,4.042 -3.205,3.837 -3.454,3.615 -3.687,3.377 | side 5,0 0,0 5 cm | tag 1.812,4.66 ne 12 cm | ang 0,0 5,0 -3.687,3.377 θ]]",
       "c": "Let $\\theta$ be the central angle. The arc is $2.4$ times as long as the radius."
      },
      {
       "w": "$\\theta = \\dfrac{12}{5} = 2.4$",
       "r": "Divide the arc by the radius.",
       "rules": [
        [
         "Radian measure",
         "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
         ""
        ]
       ],
       "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
      },
      {
       "k": "$2.4$ radians is less than $\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which angle is coterminal with $-\\dfrac{\\pi}{3}$?",
     "opts": [
      {
       "t": "$\\dfrac{2\\pi}{3}$",
       "fb": "That is a different direction.",
       "ok": false,
       "y": "Added $\\pi$ rather than $2\\pi$."
      },
      {
       "t": "$\\dfrac{\\pi}{3}$",
       "fb": "That is the reflection.",
       "ok": false,
       "y": "Dropped the negative sign."
      },
      {
       "t": "$\\dfrac{4\\pi}{3}$",
       "fb": "That is the opposite ray.",
       "ok": false,
       "y": "Added $\\tfrac{5\\pi}{3}$ incorrectly."
      },
      {
       "t": "$\\dfrac{5\\pi}{3}$",
       "fb": "Add one full turn.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Coterminal angles differ by whole turns."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se −π/3 | dash 0.5,-0.866 0.5,0]]",
       "c": "One more full turn ends at the same point."
      },
      {
       "w": "$-\\dfrac{\\pi}{3} + 2\\pi = \\dfrac{5\\pi}{3}$",
       "r": "Add one turn.",
       "rules": [
        [
         "Radian measure",
         "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
         ""
        ]
       ],
       "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
      },
      {
       "k": "Both point into quadrant IV."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Coordinates and ratios",
     "stem": "The point $P = (-4, -3)$ is on the terminal side of an angle $\\theta$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the distance from the origin to $P$, and state $\\cos\\theta$ and $\\sin\\theta$.",
       "sol": [
        {
         "p": "Use the distance, then divide each coordinate by it."
        },
        {
         "f": "[[geo auto 240 200 | arr -5.4,0 5.4,0 | arr 0,-5.4 0,5.4 | tag 5.4,0 e x | tag 0,5.4 n y | poly 0,0 -4,0 -4,-3 | rt -4,0 0,0 -4,-3 | dot -4,-3 | name -2,0.432 −4 | tag -4,-1.5 w −3 | name -1.449,-2.31 r]]",
         "c": "The distance $r$ is the hypotenuse. The coordinates keep their signs."
        },
        {
         "w": "$r = \\sqrt{16 + 9} = 5$",
         "r": "Apply the distance formula.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           ""
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$\\cos\\theta = -\\dfrac45$ and $\\sin\\theta = -\\dfrac35$",
         "r": "Divide by $r$.",
         "m": "A1",
         "rules": [
          [
           "Point on a circle of radius r",
           "$(x, y) = (r\\cos\\theta, r\\sin\\theta)$",
           ""
          ]
         ],
         "y": "Scaling the unit circle by $r$ scales both coordinates."
        },
        {
         "k": "Squaring sine and cosine of this point and adding gives one."
        }
       ],
       "ans": "$5$; $-\\frac45$, $-\\frac35$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find $\\tan\\theta$.",
       "sol": [
        {
         "p": "Tangent is the slope of the terminal side."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{-3}{-4} = \\dfrac34$",
         "r": "Divide $y$ by $x$.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           ""
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The slope from the origin to $P$ is positive."
        }
       ],
       "ans": "$\\dfrac34$"
      }
     ],
     "marks": 3
    },
    {
     "id": "p3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Around a circle",
     "stem": "A point moves on a circle of radius $6$ centred at the origin, starting at $(6, 0)$ and travelling counterclockwise.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its position after travelling an arc of length $3\\pi$.",
       "sol": [
        {
         "p": "Turn the arc length into an angle."
        },
        {
         "w": "$\\theta = \\dfrac{3\\pi}{6} = \\dfrac\\pi2$",
         "r": "Divide the arc by the radius.",
         "m": "M1",
         "rules": [
          [
           "Radian measure",
           "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
           ""
          ]
         ],
         "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
        },
        {
         "f": "[[geo auto 230 230 | circ 0,0 6 | arr -8,0 8.05,0 | arr 0,-8 0,8.05 | tag 8.05,0 e x | tag 0,8.05 n y | seg 0,0 6,0 | seg 0,0 0,6 | dot 6,0 | dot 0,6 | tag 6,0 ne 6 | tag 4.24,4.24 ne arc 3π | tag 0,6 nw ?]]",
         "c": "A quarter turn starts on the $x$-axis and ends on the $y$-axis."
        },
        {
         "w": "$(0, 6)$",
         "r": "Read the coordinates at a quarter turn.",
         "m": "A1"
        },
        {
         "k": "A quarter of the circumference $12\\pi$ is $3\\pi$."
        }
       ],
       "ans": "$(0, 6)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the arc length travelled when the point is first at $(-6, 0)$.",
       "sol": [
        {
         "p": "That position is a half turn."
        },
        {
         "f": "[[geo auto 230 230 | circ 0,0 6 | arr -8,0 8.05,0 | arr 0,-8 0,8.05 | tag 8.05,0 e x | tag 0,8.05 n y | dot 6,0 | dot -6,0 | tag 4.1,0 n (6, 0) | tag -6,0 nw (−6, 0) | tag 0,6 ne half turn]]",
         "c": "From $(6, 0)$ to $(-6, 0)$ is half of the circle."
        },
        {
         "w": "$\\theta = \\pi$",
         "r": "Half a turn.",
         "m": "A1"
        },
        {
         "w": "Arc length $6\\pi$",
         "r": "Multiply angle by radius.",
         "m": "A1",
         "rules": [
          [
           "Radian measure",
           "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
           ""
          ]
         ],
         "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
        },
        {
         "k": "Half of $12\\pi$ is $6\\pi$."
        }
       ],
       "ans": "$6\\pi$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write the coordinates after an angle $\\theta$ and find $\\theta$ in $[0, 2\\pi)$ when the point is at $(0, -6)$.",
       "sol": [
        {
         "p": "Use the circle of radius $6$."
        },
        {
         "w": "$(6\\cos\\theta, 6\\sin\\theta)$",
         "r": "Scale the unit circle.",
         "m": "A1",
         "rules": [
          [
           "Point on a circle of radius r",
           "$(x, y) = (r\\cos\\theta, r\\sin\\theta)$",
           ""
          ]
         ],
         "y": "Scaling the unit circle by $r$ scales both coordinates."
        },
        {
         "f": "[[geo auto 230 230 | circ 0,0 6 | arr -8,0 8.05,0 | arr 0,-8 0,8.05 | tag 8.05,0 e x | tag 0,8.05 n y | seg 0,0 0,-6 | dot 0,-6 | tag 0,-6 se (0, −6)]]",
         "c": "The lowest point is three quarter turns from the start."
        },
        {
         "w": "$\\theta = \\dfrac{3\\pi}{2}$",
         "r": "Three quarter turns.",
         "m": "A1"
        },
        {
         "k": "The point straight below the centre is one radius down, at $-6$."
        }
       ],
       "ans": "$(6\\cos\\theta, 6\\sin\\theta)$; $\\dfrac{3\\pi}{2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Tangent as slope",
     "stem": "The terminal side of $\\theta$ lies on the line $y = -2x$ in quadrant II.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a point on the side at distance $\\sqrt5$ from the origin.",
       "sol": [
        {
         "p": "In quadrant II, $x$ is negative and $y$ is positive."
        },
        {
         "f": "[[geo auto 240 200 | arr -2.7,0 2.7,0 | arr 0,-2.7 0,2.7 | tag 2.7,0 e x | tag 0,2.7 n y | poly 0,0 -1,0 -1,2 | rt -1,0 0,0 -1,2 | dot -1,2 | name -0.5,-0.432 x | tag -1,1 w −2x | name -0.089,1.1 √5]]",
         "c": "The point is on the line $y = -2x$, so its height is $-2x$."
        },
        {
         "w": "$x^2 + 4x^2 = 5$",
         "r": "Use the distance.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           ""
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "The point $(-1, 2)$",
         "r": "Choose the negative $x$.",
         "m": "A1"
        },
        {
         "k": "Squared distance is one plus four, matching $5$."
        }
       ],
       "ans": "$(-1, 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $\\sin\\theta$, $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "Divide the coordinates by the distance."
        },
        {
         "w": "$\\sin\\theta = \\dfrac{2}{\\sqrt5}$",
         "r": "The $y$-coordinate over $r$.",
         "m": "A1"
        },
        {
         "w": "$\\cos\\theta = -\\dfrac{1}{\\sqrt5}$",
         "r": "The $x$-coordinate over $r$.",
         "m": "A1"
        },
        {
         "w": "$\\tan\\theta = -2$",
         "r": "The slope of the line.",
         "m": "A1",
         "rules": [
          [
           "Point on a circle of radius r",
           "$(x, y) = (r\\cos\\theta, r\\sin\\theta)$",
           ""
          ]
         ],
         "y": "Scaling the unit circle by $r$ scales both coordinates."
        },
        {
         "k": "Sine squared plus cosine squared gives $\\tfrac45 + \\tfrac15 = 1$."
        }
       ],
       "ans": "$\\dfrac{2}{\\sqrt5}$, $-\\dfrac{1}{\\sqrt5}$, $-2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Reflections on the circle",
     "stem": "An angle $\\theta$ in quadrant I has $\\cos\\theta = a$ and $\\sin\\theta = b$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "In terms of $a$ and $b$, give the coordinates on the unit circle for $\\pi - \\theta$ and $\\pi + \\theta$.",
       "sol": [
        {
         "p": "Reflect the point and watch the signs."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.643,0.766 | pt 0.643,0.766 ne (a, b) | dash 0.643,0.766 0.643,0 | seg 0,0 -0.643,0.766 | pt -0.643,0.766 nw π − θ | dash -0.643,0.766 -0.643,0 | seg 0,0 -0.643,-0.766 | pt -0.643,-0.766 sw π + θ | dash -0.643,-0.766 -0.643,0]]",
         "c": "The points are mirror images, so they have the same sizes and only the signs change."
        },
        {
         "w": "$\\pi - \\theta$: $(-a, b)$",
         "r": "Reflect in the $y$-axis.",
         "m": "A1"
        },
        {
         "w": "$\\pi + \\theta$: $(-a, -b)$",
         "r": "Half turn about the origin.",
         "m": "A1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           ""
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "k": "For $\\theta = \\tfrac\\pi3$ the point of $\\tfrac{4\\pi}{3}$ is $\\left(-\\tfrac12, -\\tfrac{\\sqrt3}{2}\\right)$."
        }
       ],
       "ans": "$(-a, b)$ and $(-a, -b)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Simplify $\\tan(\\pi + \\theta)$ and $\\sin(-\\theta)$ in terms of $a$ and $b$.",
       "sol": [
        {
         "p": "Use the coordinates for each angle."
        },
        {
         "w": "$\\tan(\\pi + \\theta) = \\dfrac{-b}{-a} = \\dfrac ba$",
         "r": "Divide the coordinates.",
         "m": "A1"
        },
        {
         "w": "$\\sin(-\\theta) = -b$",
         "r": "Reflect in the $x$-axis.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           ""
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The tangent repeats after a half turn."
        }
       ],
       "ans": "$\\dfrac ba$ and $-b$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "If $a = \\dfrac{5}{13}$, find $b$ and the value of $\\sin(\\pi - \\theta) + \\cos(\\pi + \\theta)$.",
       "sol": [
        {
         "p": "Find $b$ first from the unit circle."
        },
        {
         "w": "$b = \\sqrt{1 - \\tfrac{25}{169}} = \\dfrac{12}{13}$",
         "r": "The point lies on the unit circle.",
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
         "w": "$\\dfrac{12}{13} - \\dfrac{5}{13} = \\dfrac{7}{13}$",
         "r": "Add the two values.",
         "m": "A1"
        },
        {
         "k": "For an acute sample angle both parts have the signs the reflections predict."
        }
       ],
       "ans": "$b = \\dfrac{12}{13}$; $\\dfrac{7}{13}$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Sine and cosine values",
   "skills": "3.3",
   "topic": "The unit circle",
   "uses": [],
   "goal": "Find exact values of sine and cosine for multiples of $\\dfrac\\pi6$ and $\\dfrac\\pi4$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\cos\\dfrac{2\\pi}{3}$?",
     "opts": [
      {
       "t": "$-\\dfrac12$",
       "fb": "Reference angle $\\dfrac\\pi3$ in quadrant II.",
       "ok": true
      },
      {
       "t": "$-\\dfrac{\\sqrt3}{2}$",
       "fb": "That is the cosine of $\\dfrac{5\\pi}{6}$.",
       "ok": false,
       "y": "Swapped the two special values."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "Cosine is negative in quadrant II.",
       "ok": false,
       "y": "Used the reference value without the sign."
      },
      {
       "t": "$\\dfrac{\\sqrt3}{2}$",
       "fb": "That is the sine.",
       "ok": false,
       "y": "Gave the other coordinate."
      }
     ],
     "sol": [
      {
       "p": "Find the reference angle and the quadrant."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw 2π/3 | dash -0.5,0.866 -0.5,0 | ang 0,0 -0.5,0.866 -1,0 π/3]]",
       "c": "The cosine is the $x$-coordinate, which is negative here."
      },
      {
       "w": "$\\cos\\dfrac{2\\pi}{3} = -\\cos\\dfrac\\pi3 = -\\dfrac12$",
       "r": "Apply the sign for quadrant II.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         ""
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "The point is left of the $y$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\sin\\dfrac{5\\pi}{4}$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "That is $\\sin\\dfrac\\pi2$.",
       "ok": false,
       "y": "Took the angle for a quarter turn."
      },
      {
       "t": "$\\dfrac{\\sqrt2}{2}$",
       "fb": "Sine is negative below the axis.",
       "ok": false,
       "y": "Forgot the sign of quadrant III."
      },
      {
       "t": "$-\\dfrac{\\sqrt2}{2}$",
       "fb": "Quadrant III with reference $\\dfrac\\pi4$.",
       "ok": true
      },
      {
       "t": "$-\\dfrac12$",
       "fb": "That is for a reference of $\\dfrac\\pi6$.",
       "ok": false,
       "y": "Chose the wrong special value."
      }
     ],
     "sol": [
      {
       "p": "Quadrant III has negative sine."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,-0.707 | pt -0.707,-0.707 sw 5π/4 | dash -0.707,-0.707 -0.707,0 | ang 0,0 -1,0 -0.707,-0.707 π/4]]",
       "c": "The sine is the height, which is negative here."
      },
      {
       "w": "$\\sin\\dfrac{5\\pi}{4} = -\\sin\\dfrac\\pi4$",
       "r": "Use the reference angle.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         ""
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "Five quarters of $\\pi$ is a half turn plus one quarter of $\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p3-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find $\\sin\\dfrac{11\\pi}{6}$, which reference angle and sign should you use?",
     "opts": [
      {
       "t": "$\\dfrac\\pi3$ with a negative sign",
       "fb": "$2\\pi - \\dfrac{11\\pi}{6} = \\dfrac\\pi6$.",
       "ok": false,
       "y": "Took the wrong difference."
      },
      {
       "t": "$\\dfrac\\pi6$ with a positive sign",
       "fb": "Sine is negative in quadrant IV.",
       "ok": false,
       "y": "Missed the sign."
      },
      {
       "t": "$\\dfrac\\pi6$ with a negative sign",
       "fb": "The angle is in quadrant IV.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5\\pi}{6}$ with a positive sign",
       "fb": "A reference angle is at most $\\dfrac\\pi2$.",
       "ok": false,
       "y": "Used the difference from $\\pi$."
      }
     ],
     "sol": [
      {
       "p": "The reference angle is the gap to the nearest part of the $x$-axis."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,-0.5 | pt 0.866,-0.5 se 11π/6 | dash 0.866,-0.5 0.866,0 | ang 0,0 0.866,-0.5 1,0 ?]]",
       "c": "The reference angle is measured to the $x$-axis."
      },
      {
       "w": "$2\\pi - \\dfrac{11\\pi}{6} = \\dfrac\\pi6$, and quadrant IV",
       "r": "Measure to the axis.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         ""
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "A sine just below a full turn should be a small negative number, here one half down."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which value of $\\theta$ in $[0, 2\\pi)$ has $\\cos\\theta = \\dfrac{\\sqrt3}{2}$ and $\\sin\\theta < 0$?",
     "opts": [
      {
       "t": "$\\dfrac{7\\pi}{6}$",
       "fb": "There cosine is negative.",
       "ok": false,
       "y": "Changed both signs."
      },
      {
       "t": "$\\dfrac\\pi6$",
       "fb": "There sine is positive.",
       "ok": false,
       "y": "Chose the first quadrant."
      },
      {
       "t": "$\\dfrac{11\\pi}{6}$",
       "fb": "Quadrant IV.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5\\pi}{3}$",
       "fb": "There cosine is $\\dfrac12$.",
       "ok": false,
       "y": "Used the wrong special angle."
      }
     ],
     "sol": [
      {
       "p": "Positive cosine with negative sine means quadrant IV."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne π/6 | dash 0.866,0.5 0.866,0 | seg 0,0 0.866,-0.5 | pt 0.866,-0.5 se ? | dash 0.866,-0.5 0.866,0]]",
       "c": "Two points have this $x$-coordinate. Only the lower one has a negative height."
      },
      {
       "w": "Reference $\\dfrac\\pi6$ in quadrant IV gives $\\dfrac{11\\pi}{6}$",
       "r": "Combine the two facts.",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         ""
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "The point is right of and below the origin, matching quadrant IV."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is $\\tan\\dfrac{4\\pi}{3}$?",
     "opts": [
      {
       "t": "$\\dfrac{\\sqrt3}{3}$",
       "fb": "That is $\\tan\\dfrac\\pi6$.",
       "ok": false,
       "y": "Used the wrong reference angle."
      },
      {
       "t": "$-\\sqrt3$",
       "fb": "A half turn keeps the tangent.",
       "ok": false,
       "y": "Took the sign from one coordinate."
      },
      {
       "t": "$-\\dfrac{\\sqrt3}{3}$",
       "fb": "Both the value and the sign are off.",
       "ok": false,
       "y": "Guessed from the wrong angle."
      },
      {
       "t": "$\\sqrt3$",
       "fb": "Both coordinates are negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Tangent has period $\\pi$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw 4π/3 | dash -0.5,-0.866 -0.5,0 | ang 0,0 -1,0 -0.5,-0.866 π/3]]",
       "c": "Both coordinates are negative, so the tangent is positive."
      },
      {
       "w": "$\\tan\\dfrac{4\\pi}{3} = \\tan\\dfrac\\pi3 = \\sqrt3$",
       "r": "Subtract $\\pi$.",
       "rules": [
        [
         "Tangent function",
         "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
         ""
        ]
       ],
       "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
      },
      {
       "k": "Quadrant III has positive tangent."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\sin\\dfrac{5\\pi}{6}$ and $\\cos\\dfrac{7\\pi}{4}$.",
       "sol": [
        {
         "p": "Use the reference angle and the quadrant for each."
        },
        {
         "w": "$\\sin\\dfrac{5\\pi}{6} = \\dfrac12$",
         "r": "Quadrant II, sine positive.",
         "m": "A1"
        },
        {
         "w": "$\\cos\\dfrac{7\\pi}{4} = \\dfrac{\\sqrt2}{2}$",
         "r": "Quadrant IV, cosine positive.",
         "m": "A1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           ""
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "k": "The first point is above the axis, the second right of it."
        }
       ],
       "ans": "$\\frac12$ and $\\frac{\\sqrt2}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the coordinates of the point on the unit circle at $\\theta = \\dfrac{4\\pi}{3}$.",
       "sol": [
        {
         "p": "The point is $(\\cos\\theta, \\sin\\theta)$."
        },
        {
         "f": "[[plot -2 2 -1.5 1.5 | polar 1 | seg 0,0 -0.5,-0.866 -- | dots -0.5,-0.866 | step 1 1]]",
         "c": "The angle $\\tfrac{4\\pi}{3}$ on the unit circle."
        },
        {
         "w": "$x = -\\dfrac12$",
         "r": "Cosine is negative in quadrant III.",
         "m": "A1"
        },
        {
         "w": "$y = -\\dfrac{\\sqrt3}{2}$",
         "r": "Sine is negative too.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           ""
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The squares add to $1$."
        }
       ],
       "ans": "$\\left(-\\frac12, -\\frac{\\sqrt3}{2}\\right)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve on the circle",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find all $\\theta$ in $[0, 2\\pi)$ with $\\sin\\theta = -\\dfrac{\\sqrt2}{2}$.",
       "sol": [
        {
         "p": "Sine is negative in quadrants III and IV."
        },
        {
         "f": "[[plot -2 2 -1.5 1.5 | polar 1 | line 0,-0.7071 | dots -0.7071,-0.7071 0.7071,-0.7071 | step 1 1]]",
         "c": "The line $y = -\\tfrac{\\sqrt2}{2}$ cuts the unit circle twice."
        },
        {
         "w": "Reference angle $\\dfrac\\pi4$",
         "r": "Read the value.",
         "m": "M1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           ""
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "w": "$\\theta = \\dfrac{5\\pi}{4}, \\dfrac{7\\pi}{4}$",
         "r": "Place it in the two quadrants.",
         "m": "A1"
        },
        {
         "k": "Both give a point below the axis."
        }
       ],
       "ans": "$\\dfrac{5\\pi}{4}$, $\\dfrac{7\\pi}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find all $\\theta$ in $[0, 2\\pi)$ with $\\cos\\theta = 0$.",
       "sol": [
        {
         "p": "Cosine is the $x$-coordinate."
        },
        {
         "w": "The points $(0, 1)$ and $(0, -1)$",
         "r": "Find where the circle meets the vertical axis.",
         "m": "M1"
        },
        {
         "w": "$\\theta = \\dfrac\\pi2, \\dfrac{3\\pi}{2}$",
         "r": "Read the angles.",
         "m": "A1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           ""
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "These are a half turn apart."
        }
       ],
       "ans": "$\\dfrac\\pi2$, $\\dfrac{3\\pi}{2}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Evaluate $\\sin^2\\dfrac\\pi6 + \\cos\\dfrac\\pi3 - \\tan\\dfrac\\pi4$.",
       "sol": [
        {
         "p": "Replace each by its exact value."
        },
        {
         "w": "$\\left(\\dfrac12\\right)^2 + \\dfrac12 - 1$",
         "r": "Use the special values.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac14$",
         "r": "Combine the three terms.",
         "m": "A1",
         "rules": [
          [
           "30-60-90 triangle",
           "the sides facing $30^\\circ$, $60^\\circ$ and $90^\\circ$ are $k$, $k\\sqrt{3}$ and $2k$",
           ""
          ]
         ],
         "y": "It is half of an equilateral triangle of side $2k$, and the Pythagorean theorem gives its height, $k\\sqrt{3}$."
        },
        {
         "k": "$\\tfrac14 + \\tfrac12 = \\tfrac34$, one quarter short of $1$."
        }
       ],
       "ans": "$-\\dfrac14$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Large angles",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\cos\\dfrac{19\\pi}{3}$.",
       "sol": [
        {
         "p": "Remove whole turns first."
        },
        {
         "w": "$\\dfrac{19\\pi}{3} - 6\\pi = \\dfrac\\pi3$",
         "r": "Subtract three turns.",
         "m": "M1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne π/3 | dash 0.5,0.866 0.5,0]]",
         "c": "After three full turns the point is at $\\dfrac{\\pi}{3}$."
        },
        {
         "w": "$\\dfrac12$",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "k": "$6\\pi$ is three full turns."
        }
       ],
       "ans": "$\\dfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\sin\\left(-\\dfrac{5\\pi}{4}\\right)$.",
       "sol": [
        {
         "p": "Add one turn to get a positive angle."
        },
        {
         "w": "$-\\dfrac{5\\pi}{4} + 2\\pi = \\dfrac{3\\pi}{4}$",
         "r": "Add a full turn.",
         "m": "M1",
         "rules": [
          [
           "Radian measure",
           "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
           ""
          ]
         ],
         "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 3π/4 | dash -0.707,0.707 -0.707,0 | ang 0,0 -0.707,0.707 -1,0 π/4]]",
         "c": "The height is positive."
        },
        {
         "w": "$\\dfrac{\\sqrt2}{2}$",
         "r": "Quadrant II, sine positive.",
         "m": "A1"
        },
        {
         "k": "A clockwise turn of $\\tfrac{5\\pi}{4}$ ends in quadrant II."
        }
       ],
       "ans": "$\\dfrac{\\sqrt2}{2}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Give the smallest positive angle coterminal with $\\dfrac{29\\pi}{6}$ and its sine.",
       "sol": [
        {
         "p": "Subtract full turns until the angle is in $[0, 2\\pi)$."
        },
        {
         "w": "$\\dfrac{29\\pi}{6} - 4\\pi = \\dfrac{5\\pi}{6}$",
         "r": "Subtract two turns.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 5π/6 | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 π/6]]",
         "c": "The sine is the height of this point."
        },
        {
         "w": "$\\sin\\dfrac{5\\pi}{6} = \\dfrac12$",
         "r": "Work out the value.",
         "m": "A1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           ""
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "k": "$4\\pi$ is $\\tfrac{24\\pi}{6}$."
        }
       ],
       "ans": "$\\dfrac{5\\pi}{6}$; $\\dfrac12$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "From one value",
     "stem": "It is given that $\\sin\\theta = -\\dfrac35$ and $\\dfrac{3\\pi}{2} < \\theta < 2\\pi$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\cos\\theta$ and $\\tan\\theta$.",
       "sol": [
        {
         "p": "Use the unit circle, with the sign for quadrant IV."
        },
        {
         "f": "[[geo auto 240 200 | arr -5.4,0 5.4,0 | arr 0,-5.4 0,5.4 | tag 5.4,0 e x | tag 0,5.4 n y | poly 0,0 4,0 4,-3 | rt 4,0 0,0 4,-3 | dot 4,-3 | name 2,0.432 ? | tag 4,-1.5 e −3 | name 1.449,-2.31 5]]",
         "c": "The angle is in quadrant IV, so the $x$-value is positive."
        },
        {
         "w": "$\\cos\\theta = \\sqrt{1 - \\tfrac{9}{25}} = \\dfrac45$",
         "r": "Choose the positive root in quadrant IV.",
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
         "w": "$\\tan\\theta = -\\dfrac34$",
         "r": "Divide sine by cosine.",
         "m": "A1"
        },
        {
         "k": "The point $\\left(\\tfrac45, -\\tfrac35\\right)$ is in quadrant IV."
        }
       ],
       "ans": "$\\dfrac45$, $-\\dfrac34$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\sin(\\theta + \\pi)$ and $\\cos(2\\pi - \\theta)$.",
       "sol": [
        {
         "p": "Use symmetry of the circle."
        },
        {
         "f": "[[geo auto 260 260 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.8,-0.6 | pt 0.8,-0.6 se θ | dash 0.8,-0.6 0.8,0 | seg 0,0 -0.8,0.6 | pt -0.8,0.6 nw θ + π | dash -0.8,0.6 -0.8,0 | seg 0,0 0.8,0.6 | pt 0.8,0.6 ne 2π − θ | dash 0.8,0.6 0.8,0]]",
         "c": "Adding $\\pi$ is a half turn. $2\\pi - \\theta$ is a reflection in the $x$-axis."
        },
        {
         "w": "$\\sin(\\theta + \\pi) = \\dfrac35$",
         "r": "A half turn reverses both coordinates.",
         "m": "A1"
        },
        {
         "w": "$\\cos(2\\pi - \\theta) = \\dfrac45$",
         "r": "Reflection in the $x$-axis keeps $x$.",
         "m": "A1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           ""
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "k": "The reflected point is $\\left(\\tfrac45, \\tfrac35\\right)$."
        }
       ],
       "ans": "$\\dfrac35$, $\\dfrac45$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the angle in $[0, 2\\pi)$ to three decimal places.",
       "sol": [
        {
         "p": "Use inverse sine and move into quadrant IV."
        },
        {
         "w": "$\\arcsin(-0.6) \\approx -0.644$",
         "r": "The calculator gives a negative angle.",
         "m": "M1",
         "rules": [
          [
           "Inverse trig ranges",
           "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
           ""
          ]
         ],
         "y": "Each function is restricted to a piece where it takes every value only once."
        },
        {
         "w": "$\\theta = 2\\pi - 0.644 \\approx 5.640$",
         "r": "Add a full turn.",
         "m": "A1"
        },
        {
         "k": "Entering the angle back into the calculator returns about negative six tenths."
        }
       ],
       "ans": "$5.640$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Sine and cosine graphs",
   "skills": "3.4",
   "topic": "Sine and cosine graphs",
   "uses": [],
   "goal": "Sketch and read $y = \\sin x$ and $y = \\cos x$, including where they rise, fall and curve.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the range and period of $y = \\sin x$?",
     "opts": [
      {
       "t": "$[-1, 1]$ and $\\pi$",
       "fb": "After $\\pi$ the values change sign.",
       "ok": false,
       "y": "Took half a turn for a period."
      },
      {
       "t": "All real numbers and $2\\pi$",
       "fb": "That describes the inputs.",
       "ok": false,
       "y": "Swapped domain and range."
      },
      {
       "t": "$[-1, 1]$ and $2\\pi$",
       "fb": "The height of a point on the unit circle.",
       "ok": true
      },
      {
       "t": "$[0, 1]$ and $2\\pi$",
       "fb": "Sine is also negative.",
       "ok": false,
       "y": "Left out the lower half."
      }
     ],
     "sol": [
      {
       "p": "Sine is the $y$-coordinate on the unit circle."
      },
      {
       "f": "[[plot -0.5 13.2 -1.5 1.5 | fn sin(x) ; 0 12.5664 | ha 1 | ha -1 | vd 6.2832 | pix 2 | step 1 1]]",
       "c": "The wave stays between the dashed lines and then repeats."
      },
      {
       "w": "$-1 \\le \\sin x \\le 1$ and one turn is $2\\pi$",
       "r": "Read both from the circle.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         ""
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "The height of a point one unit from the origin cannot exceed one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "On which interval is $y = \\cos x$ increasing?",
     "opts": [
      {
       "t": "$\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
       "fb": "That is where sine increases.",
       "ok": false,
       "y": "Mixed up sine and cosine."
      },
      {
       "t": "$\\left(\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right)$",
       "fb": "Cosine falls then rises there.",
       "ok": false,
       "y": "Centred the interval on the minimum."
      },
      {
       "t": "$(0, \\pi)$",
       "fb": "There cosine falls from $1$ to $-1$.",
       "ok": false,
       "y": "Used the rising interval of a different curve."
      },
      {
       "t": "$(\\pi, 2\\pi)$",
       "fb": "The graph climbs from $-1$ back to $1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Picture the $x$-coordinate as the angle turns."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 3.141592653589793 6.2832 | fd cos(x) ; 0 6.2832 | dots 3.1416,-1 6.2832,1 | pix 2 | step 1 1]]",
       "c": "The solid part goes up from left to right."
      },
      {
       "w": "$\\cos x$ goes from $-1$ to $1$ on $(\\pi, 2\\pi)$",
       "r": "Follow the lower half of the circle.",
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
       "k": "Its values at $\\pi$, $\\tfrac{3\\pi}{2}$ and $2\\pi$ are $-1, 0, 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which graph feature tells you whether this is $y = \\sin x$ or $y = \\cos x$?\n\n[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | pix 2 | step 1 1]]",
     "opts": [
      {
       "t": "The period",
       "fb": "Both have period $2\\pi$.",
       "ok": false,
       "y": "Chose a feature they share."
      },
      {
       "t": "The midline",
       "fb": "Both are centred on $y = 0$.",
       "ok": false,
       "y": "Chose a feature they share."
      },
      {
       "t": "The value at $x = 0$",
       "fb": "It is $1$ here, so the graph is cosine.",
       "ok": true
      },
      {
       "t": "The amplitude",
       "fb": "Both have amplitude $1$.",
       "ok": false,
       "y": "Chose a feature they share."
      }
     ],
     "sol": [
      {
       "p": "Sine and cosine differ in where a cycle starts."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | pt 0,1 ne start | pix 2 | step 1 1]]",
       "c": "Look at the height where $x = 0$."
      },
      {
       "w": "At $x = 0$ the height is $1$, so it is $y = \\cos x$",
       "r": "Read the starting point.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         ""
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "A sine curve would pass through the origin."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $y = \\sin x$ is concave down on which of these intervals?",
     "opts": [
      {
       "t": "$(0, 2\\pi)$",
       "fb": "Concavity changes inside a period.",
       "ok": false,
       "y": "Treated one period as one shape."
      },
      {
       "t": "$(\\pi, 2\\pi)$",
       "fb": "That part bends upward.",
       "ok": false,
       "y": "Chose the trough."
      },
      {
       "t": "$(0, \\pi)$",
       "fb": "The arch above the axis bends down.",
       "ok": true
      },
      {
       "t": "$\\left(\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right)$",
       "fb": "The bend changes at $\\pi$.",
       "ok": false,
       "y": "Centred on the falling section."
      }
     ],
     "sol": [
      {
       "p": "Look at which way the curve bends."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 3.141592653589793 | fd sin(x) ; 0 6.2832 | dots 0,0 3.1416,0 | pix 2 | step 1 1]]",
       "c": "The solid part bends downward."
      },
      {
       "w": "The hump from $0$ to $\\pi$ curves downward",
       "r": "Identify the upper arch.",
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
       "k": "The inflection points are where the curve crosses its midline."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "How many solutions does $\\sin x = -\\dfrac13$ have on $[0, 4\\pi]$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "Two in each of two periods.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "There are two per period.",
       "ok": false,
       "y": "Counted four per period."
      },
      {
       "t": "$2$",
       "fb": "That counts one period.",
       "ok": false,
       "y": "Stopped after $2\\pi$."
      },
      {
       "t": "$1$",
       "fb": "A horizontal line crosses a wave twice each period.",
       "ok": false,
       "y": "Found only one angle."
      }
     ],
     "sol": [
      {
       "p": "Count the crossings of a horizontal line."
      },
      {
       "f": "[[plot -0.5 13.2 -1.5 1.5 | fn sin(x) ; 0 12.5664 | ha -0.3333 | dots 3.4814,-0.3333 5.9433,-0.3333 9.7646,-0.3333 12.2265,-0.3333 | pix 2 | step 1 1]]",
       "c": "Count where the wave meets the dashed line."
      },
      {
       "w": "Two solutions in $(\\pi, 2\\pi)$ and two in $(3\\pi, 4\\pi)$",
       "r": "Sine is negative there.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "Each lower half-wave is crossed once going down and once coming up."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Five key points",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Complete the values of $\\cos x$ at $x = 0, \\dfrac\\pi2, \\pi, \\dfrac{3\\pi}{2}, 2\\pi$ and sketch one period.",
       "sol": [
        {
         "p": "Read the $x$-coordinate at each quarter turn."
        },
        {
         "w": "$1, 0, -1, 0, 1$",
         "r": "Use the unit circle.",
         "m": "M1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           ""
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "w": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | dots 0,1 1.5708,0 3.1416,-1 4.7124,0 6.2832,1 | pix 2 | step 1 1]]",
         "r": "Plot the five points and join them smoothly.",
         "m": "A1"
        },
        {
         "w": "The curve falls, then rises, with period $2\\pi$",
         "r": "Describe the shape.",
         "m": "A1"
        },
        {
         "k": "The first and last heights match, completing a cycle."
        }
       ],
       "ans": "Heights $1, 0, -1, 0, 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State where the graph is decreasing and where it has a minimum on $[0, 2\\pi]$.",
       "sol": [
        {
         "p": "Read the direction between the key points."
        },
        {
         "w": "Decreasing on $(0, \\pi)$",
         "r": "Heights fall from $1$ to $-1$.",
         "m": "A1"
        },
        {
         "w": "Minimum $-1$ at $x = \\pi$",
         "r": "The turning point.",
         "m": "A1",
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
         "k": "After the minimum the curve climbs back."
        }
       ],
       "ans": "$(0, \\pi)$; minimum $-1$ at $\\pi$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Reading a graph",
     "stem": "The graph of $y = \\sin x$ is drawn for $0 \\le x \\le 2\\pi$.\n\n[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 6.2832 | pix 2 | step 1 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Give the intervals on which the graph is above the axis and increasing.",
       "sol": [
        {
         "p": "Both conditions must hold together."
        },
        {
         "w": "Above the axis on $(0, \\pi)$",
         "r": "Positive sine.",
         "m": "M1",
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
         "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 1.5707963267948966 | fd sin(x) ; 0 6.2832 | dots 0,0 1.5708,1 | pix 2 | step 1 1]]",
         "c": "The solid part is above the axis and still rising."
        },
        {
         "w": "Above and rising on $\\left(0, \\dfrac\\pi2\\right)$",
         "r": "It peaks at $\\tfrac\\pi2$.",
         "m": "A1"
        },
        {
         "k": "Past $\\tfrac\\pi2$ the height begins to drop."
        }
       ],
       "ans": "$\\left(0, \\dfrac\\pi2\\right)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the average rate of change of $\\sin x$ on $\\left[0, \\dfrac\\pi2\\right]$ and on $\\left[\\dfrac\\pi2, \\pi\\right]$.",
       "sol": [
        {
         "p": "Use the key values at the ends."
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 6.2832 | seg 0,0 1.5708,1 -- | seg 1.5708,1 3.1416,0 -- | dots 0,0 1.5708,1 3.1416,0 | pix 2 | step 1 1]]",
         "c": "Each rate is the slope of one of the straight lines."
        },
        {
         "w": "$\\dfrac{1 - 0}{\\pi/2} = \\dfrac2\\pi$",
         "r": "Change in height over change in input.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = \\tfrac\\pi2$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$\\dfrac{0 - 1}{\\pi/2} = -\\dfrac2\\pi$",
         "r": "The second quarter falls by the same amount.",
         "m": "A1"
        },
        {
         "k": "The two rates are opposites because the arch is symmetric."
        }
       ],
       "ans": "$\\dfrac2\\pi$ and $-\\dfrac2\\pi$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is the graph concave up or concave down on $(\\pi, 2\\pi)$? Explain using rates.",
       "sol": [
        {
         "p": "Watch how the slope changes across the interval."
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 3.141592653589793 6.2832 | fd sin(x) ; 0 6.2832 | pix 2 | step 1 1]]",
         "c": "The solid part bends upward."
        },
        {
         "w": "The slope goes from negative to positive, so it increases",
         "r": "Compare slopes on the two quarters.",
         "m": "M1"
        },
        {
         "w": "Concave up",
         "r": "Increasing rates mean concave up.",
         "m": "R1",
         "rules": [
          [
           "Concavity",
           "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
           ""
          ]
         ],
         "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
        },
        {
         "k": "The lower half of the wave is shaped like a bowl."
        }
       ],
       "ans": "Concave up"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Symmetry",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why $\\sin(-x) = -\\sin x$ using the unit circle.",
       "sol": [
        {
         "p": "Compare the points for $x$ and $-x$."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.766,0.643 | pt 0.766,0.643 ne x | dash 0.766,0.643 0.766,0 | seg 0,0 0.766,-0.643 | pt 0.766,-0.643 se −x | dash 0.766,-0.643 0.766,0]]",
         "c": "The two points are mirror images in the $x$-axis."
        },
        {
         "w": "The point for $-x$ is the reflection in the $x$-axis",
         "r": "Turning the other way mirrors the point.",
         "m": "M1"
        },
        {
         "w": "The $y$-coordinate changes sign",
         "r": "So sine is odd.",
         "m": "R1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           ""
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "k": "A sample angle of $\\tfrac\\pi6$ gives $\\tfrac12$ and $-\\tfrac12$."
        }
       ],
       "ans": "The $y$-coordinate changes sign"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Given $\\cos 1.2 \\approx 0.362$, find $\\cos(-1.2)$ and $\\cos(2\\pi - 1.2)$.",
       "sol": [
        {
         "p": "Use evenness and periodicity."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.362,0.932 | pt 0.362,0.932 ne 1.2 | dash 0.362,0.932 0.362,0 | seg 0,0 0.362,-0.932 | pt 0.362,-0.932 se −1.2 | dash 0.362,-0.932 0.362,0]]",
         "c": "Both points have the same $x$-coordinate."
        },
        {
         "w": "$\\cos(-1.2) \\approx 0.362$",
         "r": "Cosine is even.",
         "m": "A1"
        },
        {
         "w": "$\\cos(2\\pi - 1.2) \\approx 0.362$",
         "r": "A full turn changes nothing.",
         "m": "A1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           ""
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "k": "All three angles reflect to the same horizontal position."
        }
       ],
       "ans": "$0.362$ for both"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find all $x$ in $[-2\\pi, 2\\pi]$ with $\\cos x = 0$.",
       "sol": [
        {
         "p": "Cosine is zero at odd multiples of $\\dfrac\\pi2$."
        },
        {
         "f": "[[plot -6.8 6.8 -1.5 1.5 | fn cos(x) ; -6.2832 6.2832 | dots -4.7124,0 -1.5708,0 1.5708,0 4.7124,0 | pix 2 | step 1 1]]",
         "c": "The wave crosses the $x$-axis four times."
        },
        {
         "w": "$\\pm\\dfrac\\pi2$",
         "r": "The nearest zeros.",
         "m": "A1"
        },
        {
         "w": "$\\pm\\dfrac{3\\pi}{2}$",
         "r": "The next pair.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "Consecutive zeros are $\\pi$ apart."
        }
       ],
       "ans": "$\\pm\\dfrac\\pi2$, $\\pm\\dfrac{3\\pi}{2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A line and a wave",
     "stem": "Let $f(x) = \\sin x$ and $g(x) = \\dfrac{2x}{\\pi} - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Do $f$ and $g$ meet at $x = \\dfrac\\pi2$? Justify.",
       "sol": [
        {
         "p": "Evaluate both at the same input."
        },
        {
         "w": "$f\\left(\\tfrac\\pi2\\right) = 1$",
         "r": "Top of the arch.",
         "m": "M1"
        },
        {
         "w": "$g\\left(\\tfrac\\pi2\\right) = 1 - 1 = 0$, so they do not meet there",
         "r": "The heights differ.",
         "m": "R1"
        },
        {
         "k": "A statement that they meet would need equal heights."
        }
       ],
       "ans": "They do not meet at $\\tfrac\\pi2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find where they meet on $[0, \\pi]$, using your calculator.",
       "sol": [
        {
         "p": "Solve the equation numerically."
        },
        {
         "f": "[[plot -0.5 4 -1.5 1.5 | fn sin(x) ; 0 3.141592653589793 | fd 2*x/3.14159-1 ; 0 3.1416 | pt 2.505,0.595 w (?, ?) | pix 2 | step 1 1]]",
         "c": "The dashed line is $y = g(x)$. It meets the wave once."
        },
        {
         "w": "Solve $\\sin x = \\dfrac{2x}{\\pi} - 1$ by graphing",
         "r": "Set up the intersection.",
         "m": "M1"
        },
        {
         "w": "$x \\approx 2.505$",
         "r": "Read the crossing point.",
         "m": "A1"
        },
        {
         "k": "At $2.505$ both sides are about $0.595$."
        }
       ],
       "ans": "$x \\approx 2.505$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "For which $x$ in $[0, \\pi]$ is $f(x) > g(x)$? Justify using the graphs.",
       "sol": [
        {
         "p": "Compare the curves on each side of the crossing."
        },
        {
         "w": "At $x = 0$, $f = 0 > -1 = g$",
         "r": "Test the left end.",
         "m": "M1"
        },
        {
         "w": "The curves cross only once on this interval",
         "r": "The line rises steadily while the arch falls after its peak.",
         "m": "R1"
        },
        {
         "w": "$0 \\le x < 2.505$",
         "r": "Read the region above the line.",
         "m": "A1"
        },
        {
         "k": "At $x = 3$ the line is above the curve."
        }
       ],
       "ans": "$0 \\le x < 2.505$"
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
   "title": "Sinusoidal functions",
   "skills": "3.5",
   "topic": "Amplitude, period and midline",
   "uses": [],
   "goal": "Find amplitude, period, frequency and midline from a formula, a table or a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the amplitude of $y = -4\\sin(2x) + 3$?",
     "opts": [
      {
       "t": "$-4$",
       "fb": "Amplitude is never negative.",
       "ok": false,
       "y": "Kept the sign."
      },
      {
       "t": "$3$",
       "fb": "That is the midline.",
       "ok": false,
       "y": "Took the vertical shift."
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
     "id": "p3-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the period of $y = \\cos\\left(\\dfrac{x}{3}\\right)$?",
     "opts": [
      {
       "t": "$2\\pi$",
       "fb": "That is the period of $\\cos x$.",
       "ok": false,
       "y": "Ignored the coefficient."
      },
      {
       "t": "$\\dfrac{2\\pi}{3}$",
       "fb": "The argument is $\\tfrac{x}{3}$, which stretches.",
       "ok": false,
       "y": "Divided by $3$ instead of $\\tfrac13$."
      },
      {
       "t": "$6\\pi$",
       "fb": "$2\\pi$ divided by $\\tfrac13$.",
       "ok": true
      },
      {
       "t": "$3\\pi$",
       "fb": "A full cycle needs $\\tfrac{x}{3}$ to reach $2\\pi$.",
       "ok": false,
       "y": "Used half a turn."
      }
     ],
     "sol": [
      {
       "p": "The inside must run through $2\\pi$."
      },
      {
       "w": "$\\dfrac{2\\pi}{1/3} = 6\\pi$",
       "r": "Divide $2\\pi$ by the coefficient.",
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
       "f": "[[plot -1 19.8 -1.5 1.5 | fn cos(x/3) ; 0 18.8496 | dots 0,1 18.8496,1 | pix 1 | step 1 1]]",
       "c": "One full wave takes $6\\pi$."
      },
      {
       "k": "At $x = 6\\pi$ the argument is exactly $2\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p5-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A sinusoidal function has maximum $11$ and minimum $3$. What is its midline?",
     "opts": [
      {
       "t": "$y = 4$",
       "fb": "That is the amplitude.",
       "ok": false,
       "y": "Halved the difference."
      },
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
     "id": "p3-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The frequency of a sinusoidal function is $5$ cycles per $\\pi$ units. What is its period?",
     "opts": [
      {
       "t": "$\\dfrac{2\\pi}{5}$",
       "fb": "The count is per $\\pi$, not per turn.",
       "ok": false,
       "y": "Assumed cycles per $2\\pi$."
      },
      {
       "t": "$\\dfrac{5}{\\pi}$",
       "fb": "That is the reciprocal of the answer.",
       "ok": false,
       "y": "Inverted the ratio."
      },
      {
       "t": "$\\dfrac\\pi5$",
       "fb": "One cycle takes a fifth of $\\pi$.",
       "ok": true
      },
      {
       "t": "$5\\pi$",
       "fb": "That stretches instead of shrinking.",
       "ok": false,
       "y": "Multiplied by the frequency."
      }
     ],
     "sol": [
      {
       "p": "Period is the length per cycle."
      },
      {
       "f": "[[plot -0.2 3.5 -1.5 1.5 | fn sin(10*x) ; 0 3.1416 | arr 0.157,1.2 0.785,1.2 | arr 0.785,1.2 0.157,1.2 | tag 0.47,1.2 n ? | pix 2 | step 1 1]]",
       "c": "Five full waves fit between $0$ and $\\pi$."
      },
      {
       "w": "$\\dfrac{\\pi}{5}$ units per cycle",
       "r": "Divide the length by the count.",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "Five such pieces fill a length of $\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A sinusoidal function has a maximum at $x = 1$ and the next minimum at $x = 4$. What is its period?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$3$",
       "fb": "That is only half a cycle.",
       "ok": false,
       "y": "Took maximum to minimum as a full period."
      },
      {
       "t": "$6$",
       "fb": "A half cycle is $3$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "That doubles twice.",
       "ok": false,
       "y": "Multiplied by four."
      },
      {
       "t": "$5$",
       "fb": "That adds the two inputs.",
       "ok": false,
       "y": "Summed instead of subtracting."
      }
     ],
     "sol": [
      {
       "p": "Peak to trough is half a period."
      },
      {
       "f": "[[plot 0 9 -1.6 1.6 | noyt | fn cos(1.0472(x-1)) ; 0 9 | pt 1,1 n maximum | pt 4,-1 s minimum | arr 1,0.3 4,0.3 | arr 4,0.3 1,0.3 | tag 2.5,0.3 n half]]",
       "c": "From a maximum to the next minimum is half of a period."
      },
      {
       "w": "$2(4 - 1) = 6$",
       "r": "Double the gap.",
       "rules": [
        [
         "Half period",
         "the time from a maximum to the next minimum is half the period",
         ""
        ]
       ],
       "y": "A full cycle goes down and back up."
      },
      {
       "k": "The next maximum is then at $x = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the formula",
     "stem": "Let $f(x) = 3\\cos(4x) - 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the amplitude, period and midline.",
       "sol": [
        {
         "p": "Compare with the general sinusoidal form."
        },
        {
         "w": "Amplitude $3$",
         "r": "The size of the coefficient.",
         "m": "A1"
        },
        {
         "w": "Period $\\dfrac{2\\pi}{4} = \\dfrac\\pi2$",
         "r": "Divide by the inner coefficient.",
         "m": "A1"
        },
        {
         "w": "Midline $y = -2$",
         "r": "The vertical shift.",
         "m": "A1",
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
         "k": "The graph swings from $-5$ up to $1$."
        }
       ],
       "ans": "$3$, $\\dfrac\\pi2$, $y = -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the maximum and minimum values of $f$.",
       "sol": [
        {
         "p": "Add and subtract the amplitude from the midline."
        },
        {
         "f": "[[plot -0.5 6.8 -6 3 | fn 3*cos(4*x)-2 ; 0 6.2832 | ha -2 | ha 1 | ha -5 | pix 2 | step 1 1]]",
         "c": "The top and the bottom are $3$ from the midline."
        },
        {
         "w": "Maximum $-2 + 3 = 1$",
         "r": "Above the middle.",
         "m": "A1"
        },
        {
         "w": "Minimum $-2 - 3 = -5$",
         "r": "Below the middle.",
         "m": "A1",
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
         "k": "Their average returns $-2$."
        }
       ],
       "ans": "$1$ and $-5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a graph",
     "stem": "The graph of a sinusoidal function is shown. It has maximum points at $\\left(0, 5\\right)$ and $\\left(\\pi, 5\\right)$.\n\n[[plot -0.5 6.8 -1.5 6 | fn 2+3*cos(2x) ; 0 6.2832 | pt 0,5 ne (0, 5) | pix 2 | step 1 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the period, midline and amplitude.",
       "sol": [
        {
         "p": "Measure from the marked maximum points and the lowest points."
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 6.5 | fn 2+3*cos(2*x) ; 0 6.2832 | ha 2 | dots 0,5 3.1416,5 | arr 0,5.6 3.1416,5.6 | arr 3.1416,5.6 0,5.6 | tag 1.5708,5.6 n period | seg 4.7124,2 4.7124,-1 -- | tag 4.75,0.5 e amplitude | pix 2 | step 1 1]]",
         "c": "The midline is halfway between the top and the bottom."
        },
        {
         "w": "Period $\\pi$",
         "r": "Distance between neighbouring peaks.",
         "m": "A1"
        },
        {
         "w": "Midline $y = 2$",
         "r": "Average of $5$ and $-1$.",
         "m": "A1"
        },
        {
         "w": "Amplitude $3$",
         "r": "Half the total height.",
         "m": "A1",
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
         "k": "The curve reaches down to $-1$ at $x = \\tfrac\\pi2$."
        }
       ],
       "ans": "$\\pi$, $y = 2$, $3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the function in the form $f(x) = a\\cos(bx) + d$.",
       "sol": [
        {
         "p": "A cosine starts at a maximum, so no shift is needed."
        },
        {
         "w": "$b = \\dfrac{2\\pi}{\\pi} = 2$",
         "r": "Use the period to find the inner coefficient.",
         "m": "M1",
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
         "w": "$f(x) = 3\\cos(2x) + 2$",
         "r": "Assemble the constants.",
         "m": "A1"
        },
        {
         "k": "Putting in zero returns five, the marked height."
        }
       ],
       "ans": "$f(x) = 3\\cos(2x) + 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Give the first two values of $x > 0$ where the graph crosses its midline.",
       "sol": [
        {
         "p": "Crossings happen a quarter period after a peak."
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 6 | fn 2+3*cos(2*x) ; 0 6.2832 | ha 2 | pt 0.7854,2 ne ? | pt 2.3562,2 se ? | pix 2 | step 1 1]]",
         "c": "Look for the first two places where the wave meets the midline."
        },
        {
         "w": "$x = \\dfrac\\pi4$",
         "r": "One quarter of $\\pi$ from the start.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{3\\pi}{4}$",
         "r": "A half period later.",
         "m": "A1",
         "rules": [
          [
           "Half period",
           "the time from a maximum to the next minimum is half the period",
           ""
          ]
         ],
         "y": "A full cycle goes down and back up."
        },
        {
         "k": "There $\\cos 2x = 0$, leaving the height $2$."
        }
       ],
       "ans": "$\\dfrac\\pi4$, $\\dfrac{3\\pi}{4}$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "From a table",
     "stem": "A sinusoidal function $g$ has the values below. Its period is $8$.\n\n| $x$ ¦ $0$ ¦ $2$ ¦ $4$ ¦ $6$\n| $g(x)$ ¦ $10$ ¦ $16$ ¦ $10$ ¦ $4$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the midline, amplitude and frequency.",
       "sol": [
        {
         "p": "Use the largest and smallest values with the period."
        },
        {
         "f": "[[plot -0.6 9 -1 18 | dots 0,10 2,16 4,10 6,4 | fd 10+6*sin(0.7854*x) ; 0 8.6 | ha 10 | step 1 2]]",
         "c": "The points fit one full wave. The midline is halfway between $4$ and $16$."
        },
        {
         "w": "Midline $y = 10$",
         "r": "Average of $16$ and $4$.",
         "m": "A1"
        },
        {
         "w": "Amplitude $6$",
         "r": "Half of $16 - 4$.",
         "m": "A1"
        },
        {
         "w": "Frequency $\\dfrac18$",
         "r": "One cycle per $8$ units.",
         "m": "A1",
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
         "k": "The values at $0$ and $4$ sit on the middle line."
        }
       ],
       "ans": "$y = 10$, $6$, $\\dfrac18$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $g(12)$ and $g(18)$.",
       "sol": [
        {
         "p": "Reduce each input by whole periods."
        },
        {
         "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 1.333,-0.15 1.333,0.15 | name 1.333,-0.65 2 | seg 2.667,-0.15 2.667,0.15 | name 2.667,-0.65 4 | seg 4,-0.15 4,0.15 | name 4,-0.65 6 | seg 5.333,-0.15 5.333,0.15 | name 5.333,-0.65 8 | seg 6.667,-0.15 6.667,0.15 | name 6.667,-0.65 10 | seg 8,-0.15 8,0.15 | name 8,-0.65 12 | seg 9.333,-0.15 9.333,0.15 | name 9.333,-0.65 14 | seg 10.667,-0.15 10.667,0.15 | name 10.667,-0.65 16 | seg 12,-0.15 12,0.15 | name 12,-0.65 18 | arr 12,0.75 6.667,0.75 | name 9.333,1.25 −8 | arr 6.667,1.9 1.333,1.9 | name 4,2.4 −8 | dash 6.667,0.75 6.667,1.9 | dot 12,0 | dot 1.333,0]]",
         "c": "Step back by whole periods until the input is in the table."
        },
        {
         "w": "$g(12) = g(4) = 10$",
         "r": "Subtract one period.",
         "m": "A1"
        },
        {
         "w": "$g(18) = g(2) = 16$",
         "r": "Subtract two periods.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "Twelve minus eight is four, and eighteen minus sixteen is two."
        }
       ],
       "ans": "$10$ and $16$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write $g(x)$ using sine.",
       "sol": [
        {
         "p": "Sine starts on the midline and rises, just like this table."
        },
        {
         "w": "$b = \\dfrac{2\\pi}{8} = \\dfrac\\pi4$",
         "r": "From the period.",
         "m": "M1",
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
         "w": "$g(x) = 6\\sin\\left(\\dfrac{\\pi x}{4}\\right) + 10$",
         "r": "No shift is needed.",
         "m": "A1"
        },
        {
         "k": "At $x = 6$ the sine equals $-1$ and the value is $4$."
        }
       ],
       "ans": "$g(x) = 6\\sin\\left(\\dfrac{\\pi x}{4}\\right) + 10$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Two waves",
     "stem": "Two sinusoidal functions are $p(x) = 2\\sin x$ and $q(x) = 2\\cos x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $q$ is a horizontal shift of $p$.",
       "sol": [
        {
         "p": "Find the shift that turns a sine into a cosine."
        },
        {
         "w": "$\\sin\\left(x + \\dfrac\\pi2\\right) = \\cos x$",
         "r": "Moving a sine a quarter period gives cosine.",
         "m": "M1",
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
         "w": "$q(x) = p\\left(x + \\dfrac\\pi2\\right)$, a shift of $\\dfrac\\pi2$ to the left",
         "r": "State the shift.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ both sides of the new statement equal $2$."
        }
       ],
       "ans": "$\\dfrac\\pi2$ to the left"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find all $x$ in $[0, 2\\pi]$ where $p(x) = q(x)$.",
       "sol": [
        {
         "p": "Divide to turn the equation into one for tangent."
        },
        {
         "w": "$\\tan x = 1$",
         "r": "Divide both sides by $2\\cos x$, which is not zero at any solution.",
         "m": "M1",
         "rules": [
          [
           "Tangent function",
           "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
           ""
          ]
         ],
         "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
        },
        {
         "w": "$x = \\dfrac\\pi4, \\dfrac{5\\pi}{4}$",
         "r": "The two angles in one full turn.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 6.8 -3 3 | fn 2*sin(x) ; 0 6.2832 | fd 2*cos(x) ; 0 6.2832 | dots 0.7854,1.4142 3.927,-1.4142 | pix 2 | step 1 1]]",
         "c": "Solid: $p$. Dashed: $q$. They meet twice."
        },
        {
         "k": "At $\\tfrac\\pi4$ both heights equal $\\sqrt2$."
        }
       ],
       "ans": "$\\dfrac\\pi4$, $\\dfrac{5\\pi}{4}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Let $s(x) = p(x) + q(x)$. Using a calculator, find the maximum of $s$ and compare it with $2 + 2$.",
       "sol": [
        {
         "p": "Graph the sum and read its highest point."
        },
        {
         "f": "[[plot -0.5 6.8 -3.5 3.5 | fn 2*sin(x)+2*cos(x) ; 0 6.2832 | fd 2*sin(x) ; 0 6.2832 | fd 2*cos(x) ; 0 6.2832 | pt 0.7854,2.828 n maximum | pix 2 | step 1 1]]",
         "c": "Solid: $s$. The dashed waves are $p$ and $q$."
        },
        {
         "w": "Maximum $s \\approx 2.83$",
         "r": "Read the calculator graph.",
         "m": "M1"
        },
        {
         "w": "It occurs at $x = \\dfrac\\pi4$",
         "r": "Midway between the two peaks.",
         "m": "A1"
        },
        {
         "w": "It is less than $4$ because the two waves peak at different times",
         "r": "Explain the gap.",
         "m": "R1"
        },
        {
         "k": "At $\\tfrac\\pi4$ the sum is $2\\sqrt2$."
        }
       ],
       "ans": "About $2.83$, less than $4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Sinusoidal transformations",
   "skills": "3.6",
   "topic": "Transforming sine and cosine",
   "uses": [],
   "goal": "Describe and build sine and cosine graphs with shifts, stretches and reflections.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the phase shift of $y = \\sin\\left(x - \\dfrac\\pi3\\right)$?",
     "opts": [
      {
       "t": "$\\dfrac\\pi3$ up",
       "fb": "Changes inside move sideways.",
       "ok": false,
       "y": "Took it for a vertical shift."
      },
      {
       "t": "$3\\pi$ to the right",
       "fb": "The shift is the number subtracted.",
       "ok": false,
       "y": "Inverted the fraction."
      },
      {
       "t": "$\\dfrac\\pi3$ to the left",
       "fb": "A minus inside moves the graph right.",
       "ok": false,
       "y": "Read the sign directly."
      },
      {
       "t": "$\\dfrac\\pi3$ to the right",
       "fb": "The sine cycle starts later.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find where the inside equals $0$."
      },
      {
       "w": "$x - \\dfrac\\pi3 = 0$ gives $x = \\dfrac\\pi3$",
       "r": "The cycle starts there.",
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
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x-1.0472) ; 0 6.2832 | fd sin(x) ; 0 6.2832 | dots 0,0 1.0472,0 | arr 0.1,0 0.95,0 | pix 3 | step 1 1]]",
       "c": "Dashed: $y = \\sin x$. The whole wave moves to the right."
      },
      {
       "k": "The curve now crosses going up at a later input."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the phase shift of $y = \\cos(2x - \\pi)$?",
     "opts": [
      {
       "t": "$\\dfrac\\pi2$ to the left",
       "fb": "The factored form is $2\\left(x - \\tfrac\\pi2\\right)$.",
       "ok": false,
       "y": "Flipped the direction."
      },
      {
       "t": "$\\pi$ to the right",
       "fb": "The $2$ must be factored out.",
       "ok": false,
       "y": "Read the shift without factoring."
      },
      {
       "t": "$2\\pi$ to the right",
       "fb": "Divide rather than multiply.",
       "ok": false,
       "y": "Multiplied by $2$."
      },
      {
       "t": "$\\dfrac\\pi2$ to the right",
       "fb": "Factor out the $2$ first.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write the inside as $b(x - c)$."
      },
      {
       "w": "$2x - \\pi = 2\\left(x - \\dfrac\\pi2\\right)$",
       "r": "Factor out the coefficient.",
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
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(2*x-3.14159) ; 0 6.2832 | fd cos(2*x) ; 0 6.2832 | arr 0.1,1.2 1.47,1.2 | dots 0,1 1.5708,1 | pix 2 | step 1 1]]",
       "c": "Dashed: $y = \\cos 2x$. The top moves from $0$ to $\\dfrac{\\pi}{2}$."
      },
      {
       "k": "At $x = \\tfrac\\pi2$ the inside is zero, so a cosine peak sits there."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which transformation takes $y = \\sin x$ to $y = -\\sin x + 5$?",
     "opts": [
      {
       "t": "A reflection in the $y$-axis, then $5$ down",
       "fb": "The sign is outside the function.",
       "ok": false,
       "y": "Chose the wrong axis and direction."
      },
      {
       "t": "A stretch by $5$",
       "fb": "Adding is not stretching.",
       "ok": false,
       "y": "Read addition as multiplication."
      },
      {
       "t": "A shift $5$ right",
       "fb": "Adding outside moves vertically.",
       "ok": false,
       "y": "Took a vertical change for horizontal."
      },
      {
       "t": "A reflection in the $x$-axis, then $5$ up",
       "fb": "The sign flips the wave before it moves.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read what happens to the output."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 7 | fn 5-sin(x) ; 0 6.2832 | fd sin(x) ; 0 6.2832 | ha 5 | pix 2 | step 1 1]]",
       "c": "Dashed: $y = \\sin x$. The solid wave is upside down and higher."
      },
      {
       "w": "The minus flips in the $x$-axis, then $+5$ raises it",
       "r": "Apply in order.",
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
       "k": "The midline moves from zero to five."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation is a sine curve with amplitude $2$, period $4\\pi$ and midline $y = 1$?",
     "opts": [
      {
       "t": "$y = \\sin\\left(\\dfrac{x}{2}\\right) + 2$",
       "fb": "Amplitude and midline are swapped.",
       "ok": false,
       "y": "Switched $a$ and $d$."
      },
      {
       "t": "$y = 2\\sin(2x) + 1$",
       "fb": "That has period $\\pi$.",
       "ok": false,
       "y": "Used $b = 2$ for period $4\\pi$."
      },
      {
       "t": "$y = 2\\sin(4\\pi x) + 1$",
       "fb": "The period is not the coefficient.",
       "ok": false,
       "y": "Wrote the period inside."
      },
      {
       "t": "$y = 2\\sin\\left(\\dfrac{x}{2}\\right) + 1$",
       "fb": "$\\dfrac{2\\pi}{1/2} = 4\\pi$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Choose $b$ from the period."
      },
      {
       "w": "$b = \\dfrac{2\\pi}{4\\pi} = \\dfrac12$",
       "r": "Divide a full turn by the period.",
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
       "f": "[[plot -0.8 13.4 -2 4 | fn 2*sin(x/2)+1 ; 0 12.5664 | ha 1 | tag 10,2.5 n b = ½ | pix 1 | step 1 1]]",
       "c": "Let $b$ be the multiplier of $x$. One full wave takes $4\\pi$, and it goes $2$ above and below $y = 1$."
      },
      {
       "k": "The graph has highest value three and lowest minus one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph of $y = 3\\sin x$ is shifted so that a maximum moves from $x = \\dfrac\\pi2$ to $x = \\dfrac{3\\pi}{4}$. Which equation results?",
     "opts": [
      {
       "t": "$y = 3\\sin\\left(x - \\dfrac\\pi4\\right)$",
       "fb": "A shift of $\\tfrac\\pi4$ right.",
       "ok": true
      },
      {
       "t": "$y = 3\\sin x + \\dfrac\\pi4$",
       "fb": "That moves up.",
       "ok": false,
       "y": "Added outside the function."
      },
      {
       "t": "$y = 3\\sin\\left(x - \\dfrac{3\\pi}{4}\\right)$",
       "fb": "The shift is the difference.",
       "ok": false,
       "y": "Used the new position as the shift."
      },
      {
       "t": "$y = 3\\sin\\left(x + \\dfrac\\pi4\\right)$",
       "fb": "That moves left.",
       "ok": false,
       "y": "Reversed the sign."
      }
     ],
     "sol": [
      {
       "p": "Find how far the maximum travelled."
      },
      {
       "f": "[[plot -0.5 6.8 -4 5 | fn 3*sin(x-0.7854) ; 0 6.2832 | fd 3*sin(x) ; 0 6.2832 | arr 1.5708,3.5 2.3562,3.5 | tag 1.96,3.5 n ? | dots 1.5708,3 2.3562,3 | pix 4 | step 2 1]]",
       "c": "Dashed: $y = 3\\sin x$. Measure how far the top moves."
      },
      {
       "w": "$\\dfrac{3\\pi}{4} - \\dfrac\\pi2 = \\dfrac\\pi4$",
       "r": "Subtract old from new.",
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
       "k": "At the new input the sine is one again."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Describe the changes",
     "stem": "Let $f(x) = 2\\sin(x + \\pi) - 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe the changes from $y = \\sin x$.",
       "sol": [
        {
         "p": "Separate the outside changes from the inside ones."
        },
        {
         "w": "Vertical stretch by $2$",
         "r": "The coefficient in front.",
         "m": "A1"
        },
        {
         "w": "Shift $\\pi$ to the left",
         "r": "The plus inside.",
         "m": "A1"
        },
        {
         "w": "Shift $4$ down",
         "r": "The constant outside.",
         "m": "A1",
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
         "f": "[[plot -0.5 6.8 -7 2 | fn 2*sin(x+3.14159)-4 ; 0 6.2832 | fd sin(x) ; 0 6.2832 | ha -4 | pix 2 | step 1 1]]",
         "c": "Dashed: $y = \\sin x$. Solid: $y = f(x)$."
        },
        {
         "k": "The highest value is $-2$ and the lowest is $-6$."
        }
       ],
       "ans": "Stretch $2$, left $\\pi$, down $4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the period and the value $f(0)$.",
       "sol": [
        {
         "p": "The inside coefficient is $1$."
        },
        {
         "w": "Period $2\\pi$",
         "r": "No horizontal stretch.",
         "m": "A1"
        },
        {
         "w": "$f(0) = 2\\sin\\pi - 4 = -4$",
         "r": "Put in zero.",
         "m": "A1",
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
         "k": "At the start the curve sits on its midline."
        }
       ],
       "ans": "$2\\pi$; $-4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Build from a graph",
     "stem": "The graph shows a cosine curve with a maximum at $\\left(\\dfrac\\pi2, 3\\right)$ and the next minimum at $\\left(\\dfrac{3\\pi}{2}, -1\\right)$.\n\n[[plot -0.5 6.8 -2 4 | fn 1+2*cos(x-1.5708) ; 0 6.2832 | dots 1.5708,3 4.7124,-1 | pix 2 | step 1 1]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the amplitude, midline and period.",
       "sol": [
        {
         "p": "Read the extremes and the gap between them."
        },
        {
         "f": "[[plot -0.5 6.8 -2 4.5 | fn 1+2*cos(x-1.5708) ; 0 6.2832 | dots 1.5708,3 4.7124,-1 | ha 1 | seg 1.5708,1 1.5708,3 -- | tag 1.5708,1 s amplitude | arr 1.5708,3.5 4.7124,3.5 | tag 3.14,3.5 n half a period | pix 2 | step 1 1]]",
         "c": "From a maximum to the next minimum is half a period."
        },
        {
         "w": "Amplitude $2$",
         "r": "Half of $3 - (-1)$.",
         "m": "A1"
        },
        {
         "w": "Midline $y = 1$",
         "r": "Average of the extremes.",
         "m": "A1"
        },
        {
         "w": "Period $2\\pi$",
         "r": "Twice the half period $\\pi$.",
         "m": "A1",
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
         "k": "One unit above zero is halfway between the two dots."
        }
       ],
       "ans": "$2$, $y = 1$, $2\\pi$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write an equation using cosine.",
       "sol": [
        {
         "p": "The maximum gives the shift of a cosine."
        },
        {
         "w": "The maximum at $\\dfrac\\pi2$ means a right shift of $\\dfrac\\pi2$",
         "r": "Cosine peaks at its start.",
         "m": "M1",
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
         "w": "$y = 2\\cos\\left(x - \\dfrac\\pi2\\right) + 1$",
         "r": "Put the constants together.",
         "m": "A1"
        },
        {
         "k": "At the trough the inside is $\\pi$, giving $-1$."
        }
       ],
       "ans": "$y = 2\\cos\\left(x - \\dfrac\\pi2\\right) + 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write an equation using sine and explain why it matches.",
       "sol": [
        {
         "p": "A sine peaks a quarter period after it starts."
        },
        {
         "w": "$y = 2\\sin x + 1$",
         "r": "No shift is needed for sine.",
         "m": "A1"
        },
        {
         "w": "$\\cos\\left(x - \\dfrac\\pi2\\right) = \\sin x$",
         "r": "The two forms are the same curve.",
         "m": "R1",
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
         "k": "Both pass through $(0, 1)$."
        }
       ],
       "ans": "$y = 2\\sin x + 1$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p6-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Combined changes",
     "stem": "Let $g(x) = -3\\cos\\left(2x + \\dfrac\\pi2\\right) + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Rewrite the inside as $b(x - c)$ and state the phase shift.",
       "sol": [
        {
         "p": "Factor the coefficient of $x$ out of the argument."
        },
        {
         "w": "$2x + \\dfrac\\pi2 = 2\\left(x + \\dfrac\\pi4\\right)$",
         "r": "Factor out two.",
         "m": "M1",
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
         "w": "Shift $\\dfrac\\pi4$ to the left",
         "r": "Read $c = -\\tfrac\\pi4$.",
         "m": "A1"
        },
        {
         "k": "At $x = -\\tfrac\\pi4$ the argument vanishes."
        }
       ],
       "ans": "$\\dfrac\\pi4$ left"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the period, range and $g(0)$.",
       "sol": [
        {
         "p": "Use the constants outside and inside."
        },
        {
         "w": "Period $\\pi$",
         "r": "$2\\pi$ divided by $2$.",
         "m": "A1"
        },
        {
         "w": "Range $[-2, 4]$",
         "r": "Three below and above $1$.",
         "m": "A1"
        },
        {
         "w": "$g(0) = -3\\cos\\dfrac\\pi2 + 1 = 1$",
         "r": "The cosine of a quarter turn is zero.",
         "m": "A1",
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
         "k": "The start value lies on the midline."
        }
       ],
       "ans": "$\\pi$, $[-2, 4]$, $1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the first $x > 0$ at which $g$ reaches its maximum.",
       "sol": [
        {
         "p": "The maximum needs the cosine to equal $-1$."
        },
        {
         "w": "$2x + \\dfrac\\pi2 = \\pi$",
         "r": "Set the inside to a half turn.",
         "m": "M1",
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
         "w": "$x = \\dfrac\\pi4$",
         "r": "Solve for $x$.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 6.8 -3 5 | fn 1-3*cos(2*x+1.5708) ; 0 6.2832 | ha 1 | pt 0.7854,4 n (?, 4) | pix 2 | step 1 1]]",
         "c": "The first top to the right of $0$."
        },
        {
         "k": "Substituting $\\tfrac\\pi4$ returns $4$."
        }
       ],
       "ans": "$x = \\dfrac\\pi4$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p6-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown constants",
     "stem": "The function $h(x) = a\\sin(bx) + d$ with $a > 0$ and $b > 0$ has period $12$, maximum $20$ and minimum $6$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$, $b$ and $d$.",
       "sol": [
        {
         "p": "Each constant comes from one feature."
        },
        {
         "f": "[[plot -1 14 -2 24 | fn 13+7*sin(0.5236*x) ; 0 13 | ha 20 | ha 6 | ha 13 | seg 3,13 3,20 -- | tag 3.1,16.5 e a | tag 11.5,13 n y = d | step 1 2]]",
         "c": "The midline is halfway between the minimum and the maximum."
        },
        {
         "w": "$a = \\dfrac{20 - 6}{2} = 7$",
         "r": "Half the difference.",
         "m": "A1"
        },
        {
         "w": "$d = \\dfrac{20 + 6}{2} = 13$",
         "r": "The average.",
         "m": "A1"
        },
        {
         "w": "$b = \\dfrac{2\\pi}{12} = \\dfrac\\pi6$",
         "r": "From the period.",
         "m": "A1",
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
         "k": "Adding $a$ to $d$ returns the stated maximum."
        }
       ],
       "ans": "$a = 7$, $b = \\dfrac\\pi6$, $d = 13$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $h(x) = 13$ for $0 \\le x \\le 24$.",
       "sol": [
        {
         "p": "The midline is reached when the sine is zero."
        },
        {
         "f": "[[plot -1 26 -2 24 | fn 13+7*sin(0.5236*x) ; 0 24 | ha 13 | dots 0,13 6,13 12,13 18,13 24,13 | tag 21,21 n x = 6k | step 3 4]]",
         "c": "Let $k$ be a whole number. $h(x) = 13$ is the midline. The wave meets it every half period."
        },
        {
         "w": "$\\sin\\left(\\dfrac{\\pi x}{6}\\right) = 0$ gives $x = 6k$ for a whole number $k$",
         "r": "Zeros of sine are multiples of $\\pi$.",
         "m": "M1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "w": "$x = 0, 6, 12, 18, 24$",
         "r": "List those inside the interval.",
         "m": "A1"
        },
        {
         "k": "The spacing is half of the period."
        }
       ],
       "ans": "$0, 6, 12, 18, 24$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the time in $[0, 12]$ during which $h(x) > 16.5$.",
       "sol": [
        {
         "p": "Find where the curve crosses $16.5$."
        },
        {
         "f": "[[plot -1 13 -2 24 | fn 13+7*sin(0.5236*x) ; 1 5 | fd 13+7*sin(0.5236*x) ; 0 12 | ha 16.5 | open 1,16.5 5,16.5 | step 1 4]]",
         "c": "The solid part is above $16.5$."
        },
        {
         "w": "$\\sin\\left(\\dfrac{\\pi x}{6}\\right) > \\dfrac12$",
         "r": "Isolate the sine.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{\\pi}{6} < \\dfrac{\\pi x}{6} < \\dfrac{5\\pi}{6}$",
         "r": "Read the unit circle.",
         "m": "A1"
        },
        {
         "w": "$1 < x < 5$, a length of $4$",
         "r": "Scale back to $x$.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "At $x = 3$ the value is twenty, well above the line."
        }
       ],
       "ans": "$4$ units, from $1$ to $5$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Sinusoidal models",
   "skills": "3.7",
   "topic": "Modeling with sinusoids",
   "uses": [],
   "goal": "Build and use sinusoidal models for data and for things that rotate or repeat.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The temperature in a town is highest, $31^\\circ$C, and lowest, $17^\\circ$C, once each year. What is the amplitude of a sinusoidal model?",
     "opts": [
      {
       "t": "$7$",
       "fb": "Half the difference.",
       "ok": true
      },
      {
       "t": "$14$",
       "fb": "That is the whole range.",
       "ok": false,
       "y": "Did not halve."
      },
      {
       "t": "$24$",
       "fb": "That is the midline.",
       "ok": false,
       "y": "Averaged the values."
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
     "id": "p3-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A tide has period $12.4$ hours. Which model has that period, with $t$ in hours?",
     "opts": [
      {
       "t": "$y = 2\\sin\\left(\\dfrac{2\\pi t}{12.4}\\right)$",
       "fb": "A full cycle when $t = 12.4$.",
       "ok": true
      },
      {
       "t": "$y = 12.4\\sin(2\\pi t)$",
       "fb": "That has period one hour.",
       "ok": false,
       "y": "Used the period as amplitude."
      },
      {
       "t": "$y = 2\\sin(12.4t)$",
       "fb": "That period is $\\dfrac{2\\pi}{12.4}$.",
       "ok": false,
       "y": "Put the period inside."
      },
      {
       "t": "$y = 2\\sin\\left(\\dfrac{12.4t}{2\\pi}\\right)$",
       "fb": "The fraction is inverted.",
       "ok": false,
       "y": "Divided the wrong way round."
      }
     ],
     "sol": [
      {
       "p": "The inside must change by $2\\pi$ over one period."
      },
      {
       "w": "$\\dfrac{2\\pi}{2\\pi/12.4} = 12.4$",
       "r": "Check the coefficient gives the period.",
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
       "f": "[[plot -1 27 -1.6 2 | fn cos(0.50671*x) ; 0 26 | dots 0,1 12.4,1 24.8,1 | arr 0,1.3 12.4,1.3 | tag 6.2,1.3 n 12.4 h | xl t (hours) | step 4 1]]",
       "c": "One example. The tops are $12.4$ hours apart."
      },
      {
       "k": "At $t = 12.4$ the angle is a full turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "A seat on a Ferris wheel is lowest at $t = 0$. Which function form is easiest to fit?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$h(t) = a\\tan(bt) + d$",
       "fb": "Tangent does not stay bounded.",
       "ok": false,
       "y": "Chose an unbounded function."
      },
      {
       "t": "$h(t) = -a\\cos(bt) + d$",
       "fb": "It starts at its minimum.",
       "ok": true
      },
      {
       "t": "$h(t) = a\\sin(bt) + d$",
       "fb": "It starts at the midline.",
       "ok": false,
       "y": "Ignored where the motion begins."
      },
      {
       "t": "$h(t) = a\\cos(bt) + d$",
       "fb": "It starts at its maximum.",
       "ok": false,
       "y": "Missed the reflection."
      }
     ],
     "sol": [
      {
       "p": "Match the starting point of the motion."
      },
      {
       "f": "[[plot 0 7 -1.5 1.5 | pix 1 | fd cos(x) ; 0 6.28 | fn -cos(x) ; 0 6.28]]",
       "c": "The dashed curve is $\\cos$, which starts high. The solid curve is $-\\cos$, which starts low."
      },
      {
       "w": "$-\\cos 0 = -1$, a minimum",
       "r": "Test the start value.",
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
       "k": "With $a > 0$ the start value is $d - a$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A model for a spring is $y = 5\\cos(\\pi t) + 12$ with $t$ in seconds. How long is one full bounce?",
     "opts": [
      {
       "t": "$2$ s",
       "fb": "The period is $\\dfrac{2\\pi}{\\pi}$.",
       "ok": true
      },
      {
       "t": "$5$ s",
       "fb": "That is the amplitude.",
       "ok": false,
       "y": "Took the height as time."
      },
      {
       "t": "$\\pi$ s",
       "fb": "That is the coefficient.",
       "ok": false,
       "y": "Read the number inside."
      },
      {
       "t": "$1$ s",
       "fb": "After one second it is at the other end.",
       "ok": false,
       "y": "Took half a cycle."
      }
     ],
     "sol": [
      {
       "p": "The period comes from the coefficient of $t$."
      },
      {
       "f": "[[plot -0.4 4.6 -2 21 | fn 12+5*cos(3.14159*x) ; 0 4.4 | ha 12 | dots 0,17 2,17 4,17 | arr 0,18 2,18 | tag 1,18 n ? | xl t (s) | yl y | step 1 4]]",
       "c": "One full bounce goes from one top to the next."
      },
      {
       "w": "$\\dfrac{2\\pi}{\\pi} = 2$",
       "r": "Divide a full turn by it.",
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
       "k": "At $t = 2$ the value returns to seventeen."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p7-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Daylight hours are modeled by $D(t) = 2.5\\sin\\left(\\dfrac{2\\pi}{365}(t - 80)\\right) + 12$. On which day is daylight first at its maximum?",
     "opts": [
      {
       "t": "Day $91$",
       "fb": "That is a quarter of a year only.",
       "ok": false,
       "y": "Forgot to add the shift."
      },
      {
       "t": "Day $263$",
       "fb": "That is half a period later.",
       "ok": false,
       "y": "Used half a period."
      },
      {
       "t": "Day $80$",
       "fb": "That is where the midline is crossed.",
       "ok": false,
       "y": "Took the shift as the maximum."
      },
      {
       "t": "Day $171$",
       "fb": "A quarter period after day $80$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A sine peaks a quarter period after it starts."
      },
      {
       "f": "[[plot -20 380 -2 18 | fn 12+2.5*sin(0.0172142*(x-80)) ; 0 365 | ha 12 | dots 80,12 | pt 171.25,14.5 n maximum | xl day t | yl hours D | step 40 2]]",
       "c": "The wave starts at the midline on day $80$. The top is a quarter period later."
      },
      {
       "w": "$80 + \\dfrac{365}{4} \\approx 171$",
       "r": "Add a quarter of the period.",
       "rules": [
        [
         "Half period",
         "the time from a maximum to the next minimum is half the period",
         ""
        ]
       ],
       "y": "A full cycle goes down and back up."
      },
      {
       "k": "There the sine is very close to one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A wheel",
     "stem": "A Ferris wheel of radius $20$ m has its centre $22$ m above the ground. It turns once every $8$ minutes, and a rider starts at the bottom at $t = 0$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the amplitude, midline and period of the rider's height $h(t)$.",
       "sol": [
        {
         "p": "Read each value from the wheel."
        },
        {
         "f": "[[plot 0 17 0 48 | fn 22-20cos(0.7854x) ; 0 16 | ha 22 | pt 0,2 e (0, 2) | pt 4,42 n (4, 42) | pt 8,2 s | xl t (min) | yl h (m)]]",
         "c": "The rider starts at the bottom, $22 - 20 = 2$ m up, and reaches the top after half a turn."
        },
        {
         "w": "Amplitude $20$, midline $h = 22$",
         "r": "Radius and centre height.",
         "m": "A1"
        },
        {
         "w": "Period $8$ minutes",
         "r": "One turn.",
         "m": "A1",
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
         "k": "The lowest point is two metres above the ground."
        }
       ],
       "ans": "$20$, $22$, $8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write a model for $h(t)$.",
       "sol": [
        {
         "p": "The rider begins at the lowest point."
        },
        {
         "w": "$b = \\dfrac{2\\pi}{8} = \\dfrac\\pi4$",
         "r": "From the period.",
         "m": "M1",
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
         "w": "$h(t) = -20\\cos\\left(\\dfrac{\\pi t}{4}\\right) + 22$",
         "r": "Reflect so that it starts low.",
         "m": "A1"
        },
        {
         "k": "At four minutes the model reaches forty-two."
        }
       ],
       "ans": "$h(t) = -20\\cos\\left(\\dfrac{\\pi t}{4}\\right) + 22$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find the height at $t = 2$ minutes.",
       "sol": [
        {
         "p": "A quarter turn leaves the rider level with the centre."
        },
        {
         "w": "$h(2) = -20\\cos\\dfrac\\pi2 + 22 = 22$ m",
         "r": "Substitute the time.",
         "m": "A1"
        },
        {
         "k": "Two is a quarter of the eight minute turn."
        }
       ],
       "ans": "$22$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Monthly temperatures",
     "stem": "The average temperature $T$, in $^\\circ$C, in month $m$ is shown, where $m = 1$ is January.\n\n| $m$ ¦ $1$ ¦ $4$ ¦ $7$ ¦ $10$\n| $T$ ¦ $5$ ¦ $14$ ¦ $23$ ¦ $14$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Using $T(m) = a\\cos\\left(b(m - c)\\right) + d$ with a period of $12$ months, find $a$, $b$, $c$ and $d$, with $a > 0$.",
       "sol": [
        {
         "p": "The warmest month sets the shift of a cosine."
        },
        {
         "f": "[[plot -0.6 13 -2 27 | dots 1,5 4,14 7,23 10,14 | fd 14+9*cos(0.5236*(x-7)) ; 0 13 | ha 14 | xl month m | yl T (°C) | step 1 4]]",
         "c": "The points fit one wave. The top is at $m = 7$."
        },
        {
         "w": "$a = \\dfrac{23 - 5}{2} = 9$ and $d = \\dfrac{23 + 5}{2} = 14$",
         "r": "Half the spread and the average.",
         "m": "A1"
        },
        {
         "w": "$b = \\dfrac{2\\pi}{12} = \\dfrac\\pi6$",
         "r": "From the period.",
         "m": "A1"
        },
        {
         "w": "$c = 7$, the month of the maximum",
         "r": "A cosine peaks at the start of its cycle.",
         "m": "A1",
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
         "k": "January lies half a period before July, giving five."
        }
       ],
       "ans": "$a = 9$, $b = \\dfrac\\pi6$, $c = 7$, $d = 14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the model to estimate the temperature in May.",
       "sol": [
        {
         "p": "Evaluate at month five."
        },
        {
         "w": "$T(5) = 9\\cos\\left(-\\dfrac\\pi3\\right) + 14$",
         "r": "Put in $m = 5$.",
         "m": "M1"
        },
        {
         "w": "$18.5^\\circ$C",
         "r": "Cosine of $-\\tfrac\\pi3$ is one half.",
         "m": "A1"
        },
        {
         "k": "May sits between the April and July values."
        }
       ],
       "ans": "$18.5^\\circ$C"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In which months is the model temperature at least $18.5^\\circ$C?",
       "sol": [
        {
         "p": "Solve for when the cosine is at least one half."
        },
        {
         "f": "[[plot -0.6 13 -2 27 | fd 14+9*cos(0.5236*(x-7)) ; 0 13 | fn 14+9*cos(0.5236*(x-7)) ; 5 9 | ha 18.5 | dots 5,18.5 9,18.5 | xl month m | yl T (°C) | step 1 4]]",
         "c": "The solid part is at least $18.5$."
        },
        {
         "w": "$\\cos\\left(\\dfrac{\\pi}{6}(m - 7)\\right) \\ge \\dfrac12$ gives $-2 \\le m - 7 \\le 2$",
         "r": "The cosine stays above one half within $\\tfrac\\pi3$ of its peak.",
         "m": "M1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "w": "Months $5$ to $9$, May to September",
         "r": "List the months.",
         "m": "A1"
        },
        {
         "k": "Month four gives only fourteen degrees."
        }
       ],
       "ans": "May to September"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p7-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A sine regression",
     "stem": "The depth of water in a harbour, $d$ metres, was measured every $2$ hours from midnight.\n\n| $t$ ¦ $0$ ¦ $2$ ¦ $4$ ¦ $6$ ¦ $8$ ¦ $10$ ¦ $12$\n| $d$ ¦ $7.0$ ¦ $9.6$ ¦ $9.6$ ¦ $7.0$ ¦ $4.4$ ¦ $4.4$ ¦ $7.0$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Estimate the midline and the period from the table.",
       "sol": [
        {
         "p": "Look for the value that repeats at the middle."
        },
        {
         "f": "[[plot -0.6 13 -1 12 | dots 0,7 2,9.6 4,9.6 6,7 8,4.4 10,4.4 12,7 | ha 7 | xl t (hours) | yl d (m) | step 1 2]]",
         "c": "The points go above and below the dashed line and then return to it."
        },
        {
         "w": "Midline $d = 7$",
         "r": "Halfway between high and low.",
         "m": "A1"
        },
        {
         "w": "Period $12$ hours",
         "r": "The pattern restarts at $t = 12$.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "The values at zero, six and twelve all equal seven."
        }
       ],
       "ans": "$7$; $12$ hours"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use sinusoidal regression to write a model.",
       "sol": [
        {
         "p": "Run the regression on the calculator."
        },
        {
         "w": "$d(t) \\approx 3.00\\sin(0.524t) + 7.00$",
         "r": "Sinusoidal regression.",
         "m": "M1"
        },
        {
         "w": "The amplitude is about $3$ and the coefficient of $t$ is close to $\\dfrac{\\pi}{6}$",
         "r": "Read the constants.",
         "m": "A1"
        },
        {
         "k": "The model gives about $9.6$ at two hours."
        }
       ],
       "ans": "$d(t) \\approx 3\\sin\\left(\\dfrac{\\pi t}{6}\\right) + 7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A boat needs at least $8.5$ m. For how many hours in the first $12$ can it enter?",
       "sol": [
        {
         "p": "Find where the model is at or above $8.5$."
        },
        {
         "f": "[[plot -0.6 13 -1 12 | fd 7+3*sin(0.5236*x) ; 0 12 | fn 7+3*sin(0.5236*x) ; 1 5 | ha 8.5 | dots 1,8.5 5,8.5 | xl t (hours) | yl d (m) | step 1 2]]",
         "c": "The solid part is at least $8.5$ m."
        },
        {
         "w": "$\\sin\\left(\\dfrac{\\pi t}{6}\\right) \\ge \\dfrac12$",
         "r": "Rearrange $3\\sin\\left(\\tfrac{\\pi t}{6}\\right) + 7 \\ge 8.5$.",
         "m": "M1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "w": "$1 \\le t \\le 5$, so $4$ hours",
         "r": "Read the unit circle and scale.",
         "m": "A1"
        },
        {
         "k": "At three hours the depth is ten metres."
        }
       ],
       "ans": "$4$ hours"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p7-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A pendulum",
     "stem": "The horizontal position of a pendulum bob, in cm from rest, is $x(t) = 8\\cos\\left(\\dfrac{2\\pi}{3}t\\right)$, where $t$ is in seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the period and the first time the bob is at rest position $x = 0$.",
       "sol": [
        {
         "p": "Use the coefficient and the first zero of cosine."
        },
        {
         "w": "Period $3$ s",
         "r": "$2\\pi$ over $\\tfrac{2\\pi}{3}$.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac{2\\pi}{3}t = \\dfrac\\pi2$ gives $t = 0.75$",
         "r": "First zero of cosine.",
         "m": "A1",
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
         "k": "A quarter of three seconds is $0.75$."
        }
       ],
       "ans": "$3$ s; $0.75$ s"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the average rate of change of $x$ on $[0, 0.75]$ and on $[0.75, 1.5]$, and compare them.",
       "sol": [
        {
         "p": "Evaluate the position at the three times."
        },
        {
         "w": "$x(0) = 8$, $x(0.75) = 0$, $x(1.5) = -8$",
         "r": "Quarter and half period values.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.2 3.3 -10 10 | fn 8*cos(2.0944*x) ; 0 3 | seg 0,8 0.75,0 -- | seg 0.75,0 1.5,-8 -- | dots 0,8 0.75,0 1.5,-8 | xl t (s) | yl x (cm) | step 0.5 2]]",
         "c": "The two straight pieces have the same slope."
        },
        {
         "w": "Rates $\\dfrac{-8}{0.75} = -\\dfrac{32}{3}$ on both intervals",
         "r": "Equal changes over equal times.",
         "m": "A1"
        },
        {
         "w": "The average rates are equal even though the speed changes inside each",
         "r": "Symmetry of the wave.",
         "m": "R1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = 0.75$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "k": "Both intervals cover one eighth of a metre in the same time."
        }
       ],
       "ans": "Both $-\\dfrac{32}{3}$ cm/s"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find all times in $[0, 3]$ when the bob is $4$ cm from rest.",
       "sol": [
        {
         "p": "Both $x = 4$ and $x = -4$ are $4$ cm from rest."
        },
        {
         "f": "[[plot -0.2 3.3 -10 10 | fn 8*cos(2.0944*x) ; 0 3 | ha 4 | ha -4 | dots 0.5,4 1,-4 2,-4 2.5,4 | xl t (s) | yl x (cm) | step 0.5 2]]",
         "c": "The bob is $4$ cm from rest on either side, so use both dashed lines."
        },
        {
         "w": "$\\cos\\left(\\dfrac{2\\pi t}{3}\\right) = \\pm\\dfrac12$",
         "r": "Write both cases.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{2\\pi t}{3} = \\dfrac\\pi3, \\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}, \\dfrac{5\\pi}{3}$",
         "r": "Read the unit circle.",
         "m": "A1"
        },
        {
         "w": "$t = 0.5, 1, 2, 2.5$",
         "r": "Multiply by $\\tfrac{3}{2\\pi}$.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "Each pair of times is symmetric about $1.5$."
        }
       ],
       "ans": "$t = 0.5, 1, 2, 2.5$"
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
   "title": "The tangent function",
   "skills": "3.8",
   "topic": "Graphing tangent",
   "uses": [],
   "goal": "Graph $y = \\tan x$ and its transformations, with their asymptotes and periods.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Where are the vertical asymptotes of $y = \\tan x$?",
     "opts": [
      {
       "t": "$x = k\\pi$",
       "fb": "There $\\tan x = 0$.",
       "ok": false,
       "y": "Took the zeros for asymptotes."
      },
      {
       "t": "$x = \\dfrac\\pi4 + k\\pi$",
       "fb": "There $\\tan x = 1$.",
       "ok": false,
       "y": "Took an ordinary point."
      },
      {
       "t": "$x = 2k\\pi$",
       "fb": "Tangent is zero there too.",
       "ok": false,
       "y": "Used the period of sine."
      },
      {
       "t": "$x = \\dfrac\\pi2 + k\\pi$ for whole numbers $k$",
       "fb": "Where $\\cos x = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Tangent is a ratio, so look for a zero denominator."
      },
      {
       "f": "[[plot -0.5 6.8 -5 5 | fn tan(x) ; -0.5 1.37 | fn tan(x) ; 1.772 4.512 | fn tan(x) ; 4.913 6.8 | vd 1.571 | vd 4.712 | fd cos(x) ; 0 6.2832 | pix 2 | step 1 1]]",
       "c": "The dashed wave is $\\cos x$. Where it is zero, the tangent has an asymptote."
      },
      {
       "w": "$\\cos x = 0$ at $x = \\dfrac\\pi2 + k\\pi$",
       "r": "Find where the denominator vanishes.",
       "rules": [
        [
         "Tangent function",
         "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
         ""
        ]
       ],
       "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
      },
      {
       "k": "Near $\\tfrac\\pi2$ the values grow without bound."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the period of $y = \\tan\\left(\\dfrac{x}{2}\\right)$?",
     "opts": [
      {
       "t": "$\\dfrac\\pi2$",
       "fb": "The fraction stretches the graph.",
       "ok": false,
       "y": "Divided by $2$."
      },
      {
       "t": "$4\\pi$",
       "fb": "Tangent starts from a period of $\\pi$.",
       "ok": false,
       "y": "Used $2\\pi$ as the base period."
      },
      {
       "t": "$\\pi$",
       "fb": "That is for $\\tan x$.",
       "ok": false,
       "y": "Ignored the coefficient."
      },
      {
       "t": "$2\\pi$",
       "fb": "$\\pi$ divided by $\\tfrac12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Tangent repeats every $\\pi$."
      },
      {
       "w": "$\\dfrac{\\pi}{1/2} = 2\\pi$",
       "r": "Divide $\\pi$ by the coefficient.",
       "rules": [
        [
         "Tangent function",
         "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
         ""
        ]
       ],
       "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
      },
      {
       "f": "[[plot -3.4 9.8 -5 5 | fn tan(x/2) ; -2.746 2.746 | fn tan(x/2) ; 3.538 9.029 | vd -3.142 | vd 3.142 | vd 9.425 | arr -3.1416,4 3.1416,4 | arr 3.1416,4 -3.1416,4 | tag 0.8,4 n period | pix 1 | step 1 1]]",
       "c": "The branches repeat every $2\\pi$."
      },
      {
       "k": "Adding $2\\pi$ to the input changes the angle by exactly one half turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p8-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which describes $y = \\tan x$ on $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$?",
     "opts": [
      {
       "t": "Increasing, concave up then concave down",
       "fb": "The order is reversed.",
       "ok": false,
       "y": "Swapped the halves."
      },
      {
       "t": "Increasing, concave down then concave up",
       "fb": "It passes through an inflection at $0$.",
       "ok": true
      },
      {
       "t": "Increasing, concave up throughout",
       "fb": "On the left it bends the other way.",
       "ok": false,
       "y": "Judged only the right half."
      },
      {
       "t": "Decreasing",
       "fb": "The values rise with $x$.",
       "ok": false,
       "y": "Read the graph backwards."
      }
     ],
     "sol": [
      {
       "p": "Look at the rate of change on each side of zero."
      },
      {
       "f": "[[plot -1.9 1.9 -5 5 | fn tan(x) ; -1.9 -1.768 | fn tan(x) ; -1.373 1.373 | fn tan(x) ; 1.768 1.9 | vd -1.571 | vd 1.571 | dots 0,0 | pix 4 | step 1 1]]",
       "c": "One branch always rises. The bending changes at the middle."
      },
      {
       "w": "The slope shrinks up to $0$, then grows",
       "r": "Compare rates on both halves.",
       "rules": [
        [
         "Concavity",
         "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
         ""
        ]
       ],
       "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
      },
      {
       "k": "The values at $-1, 0, 1$ are about $-1.56, 0, 1.56$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is the zero of $y = \\tan\\left(x - \\dfrac\\pi4\\right)$ in $(0, \\pi)$?",
     "opts": [
      {
       "t": "$x = 0$",
       "fb": "The graph is shifted right.",
       "ok": false,
       "y": "Ignored the shift."
      },
      {
       "t": "$x = \\dfrac\\pi4$",
       "fb": "The inside is zero there.",
       "ok": true
      },
      {
       "t": "$x = \\dfrac\\pi2$",
       "fb": "There the value is $1$.",
       "ok": false,
       "y": "Used the asymptote of $\\tan x$."
      },
      {
       "t": "$x = \\dfrac{3\\pi}{4}$",
       "fb": "That is an asymptote.",
       "ok": false,
       "y": "Added a half turn."
      }
     ],
     "sol": [
      {
       "p": "Tangent is zero when its inside is a multiple of $\\pi$."
      },
      {
       "w": "$x - \\dfrac\\pi4 = 0$",
       "r": "Set the inside to zero.",
       "rules": [
        [
         "Tangent function",
         "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
         ""
        ]
       ],
       "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
      },
      {
       "f": "[[plot -1 4 -5 5 | fn tan(x-0.785398) ; -1 -0.983 | fn tan(x-0.785398) ; -0.588 2.159 | fn tan(x-0.785398) ; 2.554 4 | vd -0.785 | vd 2.356 | pt 0.7854,0 se π/4 | pix 4 | step 1 1]]",
       "c": "The branch crosses the $x$-axis once in this interval."
      },
      {
       "k": "The value at $\\tfrac\\pi4$ is tan of nothing."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p8-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What are the asymptotes of $y = \\tan(2x)$?",
     "opts": [
      {
       "t": "$x = \\dfrac\\pi2 + k\\pi$",
       "fb": "That is for $\\tan x$.",
       "ok": false,
       "y": "Ignored the coefficient."
      },
      {
       "t": "$x = \\dfrac\\pi4 + k\\pi$",
       "fb": "The period is $\\tfrac\\pi2$.",
       "ok": false,
       "y": "Kept the old period."
      },
      {
       "t": "$x = \\dfrac\\pi4 + \\dfrac{k\\pi}{2}$",
       "fb": "Solve $2x = \\tfrac\\pi2 + k\\pi$.",
       "ok": true
      },
      {
       "t": "$x = \\pi + 2k\\pi$",
       "fb": "Multiply the angle condition by one half.",
       "ok": false,
       "y": "Multiplied by $2$."
      }
     ],
     "sol": [
      {
       "p": "Set the inside equal to the asymptote angles."
      },
      {
       "w": "$2x = \\dfrac\\pi2 + k\\pi$ gives $x = \\dfrac\\pi4 + \\dfrac{k\\pi}{2}$",
       "r": "Divide both sides by two.",
       "rules": [
        [
         "Tangent function",
         "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
         ""
        ]
       ],
       "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
      },
      {
       "f": "[[plot -1 4 -5 5 | fn tan(2*x) ; -1 -0.885 | fn tan(2*x) ; -0.685 0.685 | fn tan(2*x) ; 0.885 2.256 | fn tan(2*x) ; 2.456 3.827 | vd -0.785 | vd 0.785 | vd 2.356 | vd 3.927 | pix 4 | step 1 1]]",
       "c": "The asymptotes are $\\dfrac{\\pi}{2}$ apart."
      },
      {
       "k": "Consecutive asymptotes are $\\tfrac\\pi2$ apart."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Features of tangent",
     "stem": "Let $f(x) = 2\\tan x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the period, the asymptotes in $(-\\pi, \\pi)$ and the zeros in $(-\\pi, \\pi)$.",
       "sol": [
        {
         "p": "Stretching vertically moves no zeros or asymptotes."
        },
        {
         "f": "[[plot -3.4 3.4 -6 6 | fn 2*tan(x) ; -3.4 -1.894 | fn 2*tan(x) ; -1.248 1.248 | fn 2*tan(x) ; 1.894 3.4 | vd -1.571 | vd 1.571 | dots 0,0 | pix 2 | step 1 2]]",
         "c": "The branches repeat every $\\pi$."
        },
        {
         "w": "Period $\\pi$",
         "r": "The inside is unchanged.",
         "m": "A1"
        },
        {
         "w": "Asymptotes $x = \\pm\\dfrac\\pi2$",
         "r": "Where cosine vanishes.",
         "m": "A1"
        },
        {
         "w": "Zero $x = 0$",
         "r": "Only one interior zero in the open interval.",
         "m": "A1",
         "rules": [
          [
           "Tangent function",
           "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
           ""
          ]
         ],
         "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
        },
        {
         "k": "The endpoints $\\pm\\pi$ are zeros but excluded."
        }
       ],
       "ans": "$\\pi$; $x = \\pm\\dfrac\\pi2$; $x = 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Evaluate $f\\left(\\dfrac\\pi4\\right)$ and $f\\left(\\dfrac{3\\pi}{4}\\right)$.",
       "sol": [
        {
         "p": "Use the special values."
        },
        {
         "w": "$f\\left(\\dfrac\\pi4\\right) = 2$",
         "r": "$\\tan\\tfrac\\pi4 = 1$.",
         "m": "A1"
        },
        {
         "w": "$f\\left(\\dfrac{3\\pi}{4}\\right) = -2$",
         "r": "Tangent is negative in quadrant II.",
         "m": "A1",
         "rules": [
          [
           "Reference angle",
           "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
           ""
          ]
         ],
         "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
        },
        {
         "k": "The two points are reflections through $\\left(\\tfrac\\pi2, 0\\right)$."
        }
       ],
       "ans": "$2$ and $-2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A shifted tangent",
     "stem": "Let $g(x) = \\tan\\left(x - \\dfrac\\pi3\\right) + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the asymptotes in $(0, 2\\pi)$.",
       "sol": [
        {
         "p": "Set the inside to an odd multiple of $\\dfrac\\pi2$."
        },
        {
         "w": "$x - \\dfrac\\pi3 = \\dfrac\\pi2 + k\\pi$, so $x = \\dfrac{5\\pi}{6} + k\\pi$ for a whole number $k$",
         "r": "Solve for $x$.",
         "m": "M1",
         "rules": [
          [
           "Tangent function",
           "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
           ""
          ]
         ],
         "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
        },
        {
         "w": "$x = \\dfrac{5\\pi}{6}, \\dfrac{11\\pi}{6}$",
         "r": "Keep the two inside the interval.",
         "m": "A1"
        },
        {
         "k": "The two lines are one period apart."
        }
       ],
       "ans": "$\\dfrac{5\\pi}{6}$, $\\dfrac{11\\pi}{6}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $x$-intercepts in $(0, 2\\pi)$.",
       "sol": [
        {
         "p": "Make the tangent equal to $-1$."
        },
        {
         "w": "$\\tan\\left(x - \\dfrac\\pi3\\right) = -1$",
         "r": "Move the constant across.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac\\pi{12}, \\dfrac{13\\pi}{12}$",
         "r": "Use $x - \\tfrac\\pi3 = -\\tfrac\\pi4 + k\\pi$.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "Both give a tangent of negative one, then plus one is zero."
        }
       ],
       "ans": "$\\dfrac\\pi{12}$, $\\dfrac{13\\pi}{12}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Is $g$ increasing on $\\left(\\dfrac{5\\pi}{6}, \\dfrac{11\\pi}{6}\\right)$? Explain.",
       "sol": [
        {
         "p": "Tangent climbs between each pair of asymptotes."
        },
        {
         "f": "[[plot -0.3 6.6 -5 6 | fn tan(x-1.047198)+1 ; -0.3 2.418 | fn tan(x-1.047198)+1 ; 2.784 5.559 | fn tan(x-1.047198)+1 ; 5.925 6.6 | vd 2.618 | vd 5.76 | pix 6 | step 2 1]]",
         "c": "The middle branch lies between the two asymptotes."
        },
        {
         "w": "Yes, one full branch of tangent lies there",
         "r": "Between neighbouring asymptotes.",
         "m": "M1"
        },
        {
         "w": "Tangent increases on each branch, and shifting does not change that",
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
         "k": "At $\\tfrac{4\\pi}{3}$ the value is one, the middle of the branch."
        }
       ],
       "ans": "Yes, it increases"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p8-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Sketch a transformed tangent",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Sketch $y = -\\tan x$ on $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$, marking the points at $x = 0$ and $\\pm\\dfrac\\pi4$.",
       "sol": [
        {
         "p": "Reflect the tangent graph in the $x$-axis."
        },
        {
         "w": "The points $\\left(-\\dfrac\\pi4, 1\\right)$, $(0, 0)$, $\\left(\\dfrac\\pi4, -1\\right)$",
         "r": "Negate the tangent values.",
         "m": "M1"
        },
        {
         "w": "[[plot -1.8 1.8 -4 4 | fn -tan(x) ; -1.3 1.3 | va -1.5708 | va 1.5708 | dots -0.7854,1 0,0 0.7854,-1 | pix 4 | step 1 1]]",
         "r": "Draw the falling branch between the asymptotes.",
         "m": "A1",
         "rules": [
          [
           "Tangent function",
           "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
           ""
          ]
         ],
         "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
        },
        {
         "w": "Decreasing, with asymptotes $x = \\pm\\dfrac\\pi2$",
         "r": "Describe the branch.",
         "m": "A1"
        },
        {
         "k": "Each plotted height is the negative of tangent."
        }
       ],
       "ans": "A falling branch through $(0,0)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the concavity of the reflected graph on each half.",
       "sol": [
        {
         "p": "Reflection turns each concavity over."
        },
        {
         "w": "Concave up on $\\left(-\\dfrac\\pi2, 0\\right)$",
         "r": "Reverse of tangent on the left.",
         "m": "A1"
        },
        {
         "w": "Concave down on $\\left(0, \\dfrac\\pi2\\right)$",
         "r": "Reverse of tangent on the right.",
         "m": "A1",
         "rules": [
          [
           "Concavity",
           "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
           ""
          ]
         ],
         "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
        },
        {
         "k": "At $x = 0$ the bend changes, so it is an inflection point."
        }
       ],
       "ans": "Up on the left, down on the right"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p8-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown tangent",
     "stem": "The function $h(x) = a\\tan(bx) + c$ with $b > 0$ has period $\\dfrac{\\pi}{3}$, passes through $(0, 2)$ and through $\\left(\\dfrac\\pi{12}, 7\\right)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$, $b$ and $c$.",
       "sol": [
        {
         "p": "Each piece of information gives one constant."
        },
        {
         "w": "$b = \\dfrac{\\pi}{\\pi/3} = 3$",
         "r": "From the period.",
         "m": "A1"
        },
        {
         "w": "$c = h(0) = 2$",
         "r": "Tangent of zero vanishes.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.3 1.4 -10 16 | fn 5*tan(3*x)+2 ; -0.3 0.409 | fn 5*tan(3*x)+2 ; 0.655 1.456 | vd 0.524 | vd 1.571 | pt 0,2 nw (0, 2) | pt 0.2618,7 nw (π/12, 7) | pix 6 | step 1 4]]",
         "c": "The two given points are on the branch around $x = 0$."
        },
        {
         "w": "$a\\tan\\dfrac\\pi4 + 2 = 7$, so $a = 5$",
         "r": "Use the second point.",
         "m": "A1",
         "rules": [
          [
           "Tangent function",
           "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
           ""
          ]
         ],
         "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
        },
        {
         "k": "Tangent of a quarter of $\\pi$ is one."
        }
       ],
       "ans": "$a = 5$, $b = 3$, $c = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the first positive asymptote and $h\\left(-\\dfrac\\pi{12}\\right)$.",
       "sol": [
        {
         "p": "The inside reaches $\\dfrac\\pi2$ at the asymptote."
        },
        {
         "w": "$3x = \\dfrac\\pi2$, so $x = \\dfrac\\pi6$",
         "r": "First positive asymptote.",
         "m": "A1"
        },
        {
         "w": "$h\\left(-\\dfrac\\pi{12}\\right) = -5 + 2 = -3$",
         "r": "Tangent is odd.",
         "m": "A1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           ""
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "k": "This point is opposite the given one about $(0, 2)$."
        }
       ],
       "ans": "$x = \\dfrac\\pi6$; $-3$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Solve $h(x) = 2 + 5\\sqrt3$ for $0 \\le x \\le \\dfrac{2\\pi}{3}$.",
       "sol": [
        {
         "p": "Isolate the tangent, then use the period."
        },
        {
         "f": "[[plot -0.2 2.3 -10 16 | fn 5*tan(3*x)+2 ; -0.2 0.409 | fn 5*tan(3*x)+2 ; 0.656 1.456 | fn 5*tan(3*x)+2 ; 1.703 2.503 | vd 0.524 | vd 1.571 | vd 2.618 | ha 10.66 | dots 0.349,10.66 1.396,10.66 | tag 0.8,-9 n 3x = π/3 + kπ | pix 6 | step 1 4]]",
         "c": "Let $k$ be a whole number. The dashed line at $2 + 5\\sqrt3$ meets two branches in this interval."
        },
        {
         "w": "$\\tan(3x) = \\sqrt3$",
         "r": "Subtract $2$ and divide by $5$.",
         "m": "M1"
        },
        {
         "w": "$3x = \\dfrac\\pi3 + k\\pi$ for a whole number $k$",
         "r": "All solutions of the tangent equation.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac\\pi9, \\dfrac{4\\pi}{9}$",
         "r": "Those in the interval.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "The two answers are one period apart."
        }
       ],
       "ans": "$\\dfrac\\pi9$, $\\dfrac{4\\pi}{9}$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Inverse trigonometric functions",
   "skills": "3.9",
   "topic": "Inverse sine, cosine and tangent",
   "uses": [],
   "goal": "Evaluate inverse trigonometric functions, know their restricted domains, and use them in equations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\arcsin\\left(-\\dfrac12\\right)$?",
     "opts": [
      {
       "t": "$\\dfrac{5\\pi}{6}$",
       "fb": "Its sine is positive.",
       "ok": false,
       "y": "Ignored the sign."
      },
      {
       "t": "$-\\dfrac\\pi6$",
       "fb": "Arcsine returns a value from $-\\tfrac\\pi2$ to $\\tfrac\\pi2$.",
       "ok": true
      },
      {
       "t": "$-\\dfrac\\pi3$",
       "fb": "Its sine is $-\\tfrac{\\sqrt3}{2}$.",
       "ok": false,
       "y": "Used the wrong special angle."
      },
      {
       "t": "$\\dfrac{7\\pi}{6}$",
       "fb": "Its sine is right but it is outside the range.",
       "ok": false,
       "y": "Chose an angle past $\\pi$."
      }
     ],
     "sol": [
      {
       "p": "Find the angle in the range with this sine."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,-0.5 | pt 0.866,-0.5 se ? | dash 0.866,-0.5 0.866,0]]",
       "c": "The height is $-\\dfrac12$. Arcsin gives an angle in the right half."
      },
      {
       "w": "$\\sin\\left(-\\dfrac\\pi6\\right) = -\\dfrac12$",
       "r": "Read the unit circle.",
       "rules": [
        [
         "Inverse trig ranges",
         "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
         ""
        ]
       ],
       "y": "Each function is restricted to a piece where it takes every value only once."
      },
      {
       "k": "The answer lies below the axis, as a negative sine should."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\arccos\\left(\\cos\\dfrac{5\\pi}{4}\\right)$?",
     "opts": [
      {
       "t": "$\\dfrac\\pi4$",
       "fb": "Its cosine is positive.",
       "ok": false,
       "y": "Dropped the sign of the cosine."
      },
      {
       "t": "$-\\dfrac{\\pi}{4}$",
       "fb": "Arccosine is never negative.",
       "ok": false,
       "y": "Used the range of arcsine."
      },
      {
       "t": "$\\dfrac{3\\pi}{4}$",
       "fb": "The range of arccosine is $[0, \\pi]$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5\\pi}{4}$",
       "fb": "It is outside the range.",
       "ok": false,
       "y": "Cancelled the functions."
      }
     ],
     "sol": [
      {
       "p": "Find the angle in $[0, \\pi]$ with the same cosine."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,-0.707 | pt -0.707,-0.707 sw 5π/4 | dash -0.707,-0.707 -0.707,0 | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw ? | dash -0.707,0.707 -0.707,0]]",
       "c": "Both angles have the same cosine. Arccos gives the one in the top half."
      },
      {
       "w": "$\\cos\\dfrac{5\\pi}{4} = -\\dfrac{\\sqrt2}{2} = \\cos\\dfrac{3\\pi}{4}$",
       "r": "Match the cosine value.",
       "rules": [
        [
         "Inverse trig ranges",
         "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
         ""
        ]
       ],
       "y": "Each function is restricted to a piece where it takes every value only once."
      },
      {
       "k": "Both angles are the same horizontal distance left of the origin."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p9-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which restriction makes sine one-to-one so that an inverse exists?",
     "opts": [
      {
       "t": "$[0, \\pi]$",
       "fb": "Sine repeats values there.",
       "ok": false,
       "y": "Used the range of arccosine."
      },
      {
       "t": "$[0, 2\\pi]$",
       "fb": "Each value appears twice.",
       "ok": false,
       "y": "Took a full period."
      },
      {
       "t": "$\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$",
       "fb": "Sine rises once from $-1$ to $1$.",
       "ok": true
      },
      {
       "t": "$\\left[\\dfrac\\pi4, \\dfrac{3\\pi}{4}\\right]$",
       "fb": "That misses some outputs.",
       "ok": false,
       "y": "Chose an interval with a turning point."
      }
     ],
     "sol": [
      {
       "p": "The restricted piece must give each output once."
      },
      {
       "f": "[[plot -3.4 3.4 -1.5 1.5 | fn sin(x) ; -1.5707963267948966 1.5707963267948966 | fd sin(x) ; -3.1416 3.1416 | dots -1.5708,-1 1.5708,1 | pix 2 | step 1 1]]",
       "c": "The solid part takes every height from $-1$ to $1$ once."
      },
      {
       "w": "On $\\left[-\\dfrac\\pi2, \\dfrac\\pi2\\right]$ sine increases through every value in $[-1, 1]$",
       "r": "Test for one output each.",
       "rules": [
        [
         "Inverse trig ranges",
         "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
         ""
        ]
       ],
       "y": "Each function is restricted to a piece where it takes every value only once."
      },
      {
       "k": "A horizontal line crosses that piece only once."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the domain of $y = \\arccos(2x)$?",
     "opts": [
      {
       "t": "$[0, \\pi]$",
       "fb": "That is the range.",
       "ok": false,
       "y": "Swapped domain and range."
      },
      {
       "t": "$\\left[-\\dfrac12, \\dfrac12\\right]$",
       "fb": "The inside must lie in $[-1, 1]$.",
       "ok": true
      },
      {
       "t": "$[-2, 2]$",
       "fb": "The fraction goes the other way.",
       "ok": false,
       "y": "Multiplied by two."
      },
      {
       "t": "$[-1, 1]$",
       "fb": "That is for $\\arccos x$.",
       "ok": false,
       "y": "Ignored the factor of two."
      }
     ],
     "sol": [
      {
       "p": "Cosine outputs lie between $-1$ and $1$."
      },
      {
       "w": "$-1 \\le 2x \\le 1$",
       "r": "Restrict the inside.",
       "rules": [
        [
         "Domain of inverse sine and cosine",
         "$\\arcsin u$ and $\\arccos u$ need $-1 \\le u \\le 1$",
         ""
        ]
       ],
       "y": "Sine and cosine never give a value outside that interval."
      },
      {
       "f": "[[plot -1.5 1.5 -0.5 3.8 | fn acos(2*x) ; -0.5 0.5 | dots -0.5,3.1416 0.5,0 | step 0.5 1]]",
       "c": "The graph exists only from $-\\dfrac12$ to $\\dfrac12$."
      },
      {
       "k": "At $x = \\tfrac12$ the input is one, the largest allowed."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p9-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is $\\sin\\left(\\arctan\\dfrac34\\right)$?",
     "opts": [
      {
       "t": "$\\dfrac35$",
       "fb": "Opposite over hypotenuse in a $3, 4, 5$ triangle.",
       "ok": true
      },
      {
       "t": "$\\dfrac45$",
       "fb": "That is the cosine.",
       "ok": false,
       "y": "Chose the adjacent side."
      },
      {
       "t": "$\\dfrac53$",
       "fb": "That is the reciprocal.",
       "ok": false,
       "y": "Inverted the ratio."
      },
      {
       "t": "$\\dfrac34$",
       "fb": "That is the tangent.",
       "ok": false,
       "y": "Returned the inside value."
      }
     ],
     "sol": [
      {
       "p": "Draw a triangle for the angle."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 4 | side 4,3 4,0 3 | side 0,0 4,3 ? | ang 0,0 4,0 4,3 θ]]",
       "c": "Let $\\theta$ be the angle with $\\tan\\theta = \\dfrac34$."
      },
      {
       "w": "The hypotenuse is $5$, so $\\sin = \\dfrac35$",
       "r": "Build the right triangle.",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         ""
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "k": "The angle is below $\\tfrac\\pi4$, so sine is below cosine."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $\\arcsin\\dfrac{\\sqrt3}{2}$, $\\arccos\\left(-\\dfrac12\\right)$ and $\\arctan(1)$.",
       "sol": [
        {
         "p": "Each answer is the angle inside the allowed range."
        },
        {
         "w": "$\\dfrac\\pi3$",
         "r": "Sine equals $\\tfrac{\\sqrt3}{2}$ there.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne π/3 | dash 0.5,0.866 0.5,0 | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw ? | dash -0.5,0.866 -0.5,0]]",
         "c": "Arccos gives the angle in the top half with the $x$-coordinate $-\\dfrac12$."
        },
        {
         "w": "$\\dfrac{2\\pi}{3}$",
         "r": "Cosine is $-\\tfrac12$ in quadrant II.",
         "m": "A1"
        },
        {
         "w": "$\\dfrac\\pi4$",
         "r": "Tangent is one.",
         "m": "A1",
         "rules": [
          [
           "Inverse trig ranges",
           "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
           ""
          ]
         ],
         "y": "Each function is restricted to a piece where it takes every value only once."
        },
        {
         "k": "Feeding each angle back gives the original number."
        }
       ],
       "ans": "$\\dfrac\\pi3$, $\\dfrac{2\\pi}{3}$, $\\dfrac\\pi4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range of $y = \\arctan x$.",
       "sol": [
        {
         "p": "Invert the restricted tangent."
        },
        {
         "f": "[[plot -7 7 -2.5 2.5 | fn atan(x) | ha 1.5708 | ha -1.5708 | tag 5,1.57 n y = π/2 | tag -5,-1.57 s y = −π/2 | step 1 1]]",
         "c": "The graph of $y = \\arctan x$ stays between the two dashed lines."
        },
        {
         "w": "Domain all real numbers",
         "r": "Tangent takes every value.",
         "m": "A1"
        },
        {
         "w": "Range $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$",
         "r": "The restricted inputs of tangent.",
         "m": "A1",
         "rules": [
          [
           "Inverse trig ranges",
           "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
           ""
          ]
         ],
         "y": "Each function is restricted to a piece where it takes every value only once."
        },
        {
         "k": "Very large inputs give angles near $\\tfrac\\pi2$ but never equal."
        }
       ],
       "ans": "All reals; $\\left(-\\dfrac\\pi2, \\dfrac\\pi2\\right)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Compose them",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\cos\\left(\\arcsin\\left(-\\dfrac{5}{13}\\right)\\right)$.",
       "sol": [
        {
         "p": "The angle is in quadrant IV, where cosine is positive."
        },
        {
         "f": "[[geo auto 230 200 | arr -15.6,0 15.65,0 | arr 0,-15.6 0,15.65 | tag 15.65,0 e x | tag 0,15.65 n y | poly 0,0 12,0 12,-5 | rt 12,0 0,0 12,-5 | dot 12,-5 | tag 6,0 n ? | tag 12,-2.5 e −5/13 | tag 6,-2.5 sw 1]]",
         "c": "The angle is in the right half, so the cosine is positive."
        },
        {
         "w": "$\\cos^2 = 1 - \\dfrac{25}{169} = \\dfrac{144}{169}$",
         "r": "Use the unit circle.",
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
         "w": "$\\dfrac{12}{13}$",
         "r": "Take the positive root.",
         "m": "A1"
        },
        {
         "k": "The arcsine of a negative number is a small negative angle."
        }
       ],
       "ans": "$\\dfrac{12}{13}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\arcsin\\left(\\sin\\dfrac{4\\pi}{5}\\right)$.",
       "sol": [
        {
         "p": "Find the angle in the range with the same sine."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.809,0.588 | pt -0.809,0.588 nw 4π/5 | dash -0.809,0.588 -0.809,0 | seg 0,0 0.809,0.588 | pt 0.809,0.588 ne ? | dash 0.809,0.588 0.809,0]]",
         "c": "Both angles have the same height. Arcsin gives the one in the right half."
        },
        {
         "w": "$\\sin\\dfrac{4\\pi}{5} = \\sin\\dfrac\\pi5$",
         "r": "Reflect in the $y$-axis.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac\\pi5$",
         "r": "It lies in the range.",
         "m": "A1",
         "rules": [
          [
           "Inverse trig ranges",
           "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
           ""
          ]
         ],
         "y": "Each function is restricted to a piece where it takes every value only once."
        },
        {
         "k": "Four fifths of $\\pi$ is past the allowed limit of one half."
        }
       ],
       "ans": "$\\dfrac\\pi5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write $\\tan(\\arccos x)$ in terms of $x$, for $0 < x \\le 1$.",
       "sol": [
        {
         "p": "Draw a right triangle with adjacent side $x$ and hypotenuse $1$."
        },
        {
         "f": "[[geo auto 220 170 | poly 0,0 3,0 3,4 | rt 3,0 0,0 3,4 | side 3,0 0,0 x | side 3,4 3,0 ? | side 0,0 3,4 1 | ang 0,0 3,0 3,4 θ]]",
         "c": "Let $\\theta = \\arccos x$, so the adjacent side is $x$ and the hypotenuse is $1$."
        },
        {
         "w": "The opposite side is $\\sqrt{1 - x^2}$",
         "r": "Use the right triangle.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           ""
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$\\tan(\\arccos x) = \\dfrac{\\sqrt{1 - x^2}}{x}$",
         "r": "Opposite over adjacent.",
         "m": "A1"
        },
        {
         "k": "At $x = \\tfrac12$ this gives $\\sqrt3$, the tangent of $\\tfrac\\pi3$."
        }
       ],
       "ans": "$\\dfrac{\\sqrt{1 - x^2}}{x}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p9-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Use a calculator",
     "stem": "",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find all $\\theta$ in $[0, 2\\pi)$ with $\\cos\\theta = 0.3$.",
       "sol": [
        {
         "p": "Arccosine gives one angle and symmetry gives the other."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.3,0.954 | pt 0.3,0.954 ne θ₁ | dash 0.3,0.954 0.3,0 | seg 0,0 0.3,-0.954 | pt 0.3,-0.954 se θ₂ | dash 0.3,-0.954 0.3,0]]",
         "c": "Two points have the $x$-coordinate $0.3$."
        },
        {
         "w": "$\\theta_1 = \\arccos 0.3 \\approx 1.266$",
         "r": "The calculator value.",
         "m": "A1"
        },
        {
         "w": "$\\theta_2 = 2\\pi - \\theta_1 \\approx 5.017$",
         "r": "Reflect in the $x$-axis.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "Both have the same horizontal coordinate."
        }
       ],
       "ans": "$1.266$, $5.017$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A ramp rises $1.5$ m over a horizontal distance of $9$ m. Find its angle of elevation in degrees.",
       "sol": [
        {
         "p": "The angle comes from the tangent ratio."
        },
        {
         "f": "[[geo auto 300 80 | poly 0,0 9,0 9,1.5 | rt 9,0 0,0 9,1.5 | side 9,0 0,0 9 m | side 9,1.5 9,0 1.5 m | ang 0,0 9,0 9,1.5 θ]]",
         "c": "Let $\\theta$ be the angle of elevation."
        },
        {
         "w": "$\\tan\\theta = \\dfrac{1.5}{9}$, where $\\theta$ is the angle of elevation",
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
         "w": "$\\theta = \\arctan\\dfrac16 \\approx 9.46^\\circ$",
         "r": "Set the calculator to degrees.",
         "m": "A1"
        },
        {
         "k": "A small slope gives a small angle."
        }
       ],
       "ans": "$9.46^\\circ$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why $\\arccos(1.4)$ is undefined.",
       "sol": [
        {
         "p": "Look at the outputs of cosine."
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 2 | fn cos(x) ; 0 6.2832 | ha 1.4 | tag 5,1.4 n 1.4 | pix 2 | step 1 1]]",
         "c": "The wave never reaches the dashed line."
        },
        {
         "w": "Cosine only takes values in $[-1, 1]$",
         "r": "State the range.",
         "m": "M1"
        },
        {
         "w": "$1.4$ is outside it, so no angle has that cosine",
         "r": "Conclude.",
         "m": "R1",
         "rules": [
          [
           "Domain of inverse sine and cosine",
           "$\\arcsin u$ and $\\arccos u$ need $-1 \\le u \\le 1$",
           ""
          ]
         ],
         "y": "Sine and cosine never give a value outside that interval."
        },
        {
         "k": "The calculator reports an error for this input."
        }
       ],
       "ans": "$1.4$ is not in the domain"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p9-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Inverses in context",
     "stem": "A camera on the ground is $40$ m from the launch pad of a model rocket. When the rocket is $h$ metres high, the camera tilts at an angle $\\theta = \\arctan\\left(\\dfrac{h}{40}\\right)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\theta$ in degrees when $h = 40$ and $h = 120$.",
       "sol": [
        {
         "p": "Put each height into the inverse tangent."
        },
        {
         "f": "[[geo auto 230 200 | poly 0,0 4,0 4,4 | rt 4,0 0,0 4,4 | side 4,0 0,0 40 m | side 4,4 4,0 h | ang 0,0 4,0 4,4 θ | tag 0,0 w camera | tag 4,4 n rocket]]",
         "c": "The height is opposite the tilt angle and the $40$ m is adjacent to it."
        },
        {
         "w": "$\\arctan 1 = 45^\\circ$",
         "r": "Equal height and distance.",
         "m": "A1"
        },
        {
         "w": "$\\arctan 3 \\approx 71.6^\\circ$",
         "r": "Calculator value.",
         "m": "A1",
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
         "k": "The larger height needs a steeper tilt."
        }
       ],
       "ans": "$45^\\circ$, $71.6^\\circ$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the height at which the tilt is $60^\\circ$.",
       "sol": [
        {
         "p": "Undo the inverse with a tangent."
        },
        {
         "w": "$\\dfrac{h}{40} = \\tan 60^\\circ = \\sqrt3$",
         "r": "Apply tangent to both sides.",
         "m": "M1"
        },
        {
         "w": "$h = 40\\sqrt3 \\approx 69.3$ m",
         "r": "Multiply by forty.",
         "m": "A1"
        },
        {
         "k": "The answer is between forty and one hundred and twenty."
        }
       ],
       "ans": "$69.3$ m"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "As $h$ increases without bound, what does $\\theta$ approach? Explain why it never reaches it.",
       "sol": [
        {
         "p": "Think about the range of arctangent."
        },
        {
         "f": "[[plot 0 420 0 105 | fn atan(x/40)*57.2958 ; 0 420 | dash 0,90 | xl h (m) | yl θ (degrees)]]",
         "c": "The curve gets closer to the dashed line but stays below it."
        },
        {
         "w": "$\\theta \\to 90^\\circ$",
         "r": "The right end of the range.",
         "m": "M1"
        },
        {
         "w": "The tangent of $90^\\circ$ is undefined, so no finite height gives it",
         "r": "State the reason.",
         "m": "R1"
        },
        {
         "w": "For example $\\arctan 1000 \\approx 89.94^\\circ$",
         "r": "Give a sample value.",
         "m": "A1",
         "rules": [
          [
           "Inverse trig ranges",
           "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
           ""
          ]
         ],
         "y": "Each function is restricted to a piece where it takes every value only once."
        },
        {
         "k": "The line of sight can point almost straight up but never exactly."
        }
       ],
       "ans": "$90^\\circ$, never reached"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Trigonometric equations and inequalities",
   "skills": "3.10",
   "topic": "Solving trigonometric equations",
   "uses": [],
   "goal": "Solve equations and inequalities on an interval and in general form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are all solutions of $\\sin x = \\dfrac12$?",
     "opts": [
      {
       "t": "$x = \\dfrac\\pi3 + 2\\pi k$",
       "fb": "Its sine is $\\tfrac{\\sqrt3}{2}$.",
       "ok": false,
       "y": "Used the wrong special angle."
      },
      {
       "t": "$x = \\dfrac\\pi6 + 2\\pi k$ only",
       "fb": "There is a second angle in quadrant II.",
       "ok": false,
       "y": "Found one family."
      },
      {
       "t": "$x = \\dfrac\\pi6 + 2\\pi k$ or $\\dfrac{5\\pi}{6} + 2\\pi k$, for whole numbers $k$",
       "fb": "Two angles in each turn.",
       "ok": true
      },
      {
       "t": "$x = \\dfrac\\pi6 + \\pi k$",
       "fb": "That includes angles where sine is $-\\tfrac12$.",
       "ok": false,
       "y": "Used the period of tangent."
      }
     ],
     "sol": [
      {
       "p": "Sine is positive in two quadrants, then repeats."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne π/6 | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw ? | dash -0.866,0.5 -0.866,0]]",
       "c": "Two points have the height $\\dfrac12$."
      },
      {
       "w": "$\\dfrac\\pi6$ and $\\pi - \\dfrac\\pi6$, each plus $2\\pi k$",
       "r": "Take both angles and add whole turns.",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "Both $\\tfrac\\pi6$ and $\\tfrac{5\\pi}{6}$ give one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p10-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How many solutions does $\\sin x(\\sin x - 1) = 0$ have on $[0, 2\\pi)$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "$\\sin x = 1$ has only one solution.",
       "ok": false,
       "y": "Counted two for $\\sin x = 1$."
      },
      {
       "t": "$1$",
       "fb": "Dividing by $\\sin x$ loses solutions.",
       "ok": false,
       "y": "Cancelled a factor."
      },
      {
       "t": "$2$",
       "fb": "The factor $\\sin x$ gives two more.",
       "ok": false,
       "y": "Missed one factor."
      },
      {
       "t": "$3$",
       "fb": "$x = 0, \\pi$ and $\\tfrac\\pi2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Set each factor to zero."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 6.2832 | ha 1 | dots 0,0 1.5708,1 3.1416,0 | pix 2 | step 1 1]]",
       "c": "Look for the heights $0$ and $1$. The interval leaves out $2\\pi$."
      },
      {
       "w": "$\\sin x = 0$ gives $0, \\pi$ and $\\sin x = 1$ gives $\\dfrac\\pi2$",
       "r": "Solve each factor.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Three separate points on the circle satisfy it."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p10-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step for $2\\cos^2 x - \\cos x - 1 = 0$?",
     "opts": [
      {
       "t": "Divide by $\\cos x$",
       "fb": "That loses solutions and leaves a fraction.",
       "ok": false,
       "y": "Divided by a variable factor."
      },
      {
       "t": "Add $1$ and divide by $2$",
       "fb": "The linear term would remain.",
       "ok": false,
       "y": "Treated it as linear."
      },
      {
       "t": "Factor as a quadratic in $\\cos x$",
       "fb": "$(2\\cos x + 1)(\\cos x - 1) = 0$.",
       "ok": true
      },
      {
       "t": "Take arccosine of both sides",
       "fb": "The equation is not isolated.",
       "ok": false,
       "y": "Applied an inverse too early."
      }
     ],
     "sol": [
      {
       "p": "Treat $\\cos x$ as one unknown."
      },
      {
       "w": "$(2\\cos x + 1)(\\cos x - 1) = 0$",
       "r": "Factor the quadratic.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Expanding the brackets returns the original left side."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "On $[0, 2\\pi]$, where is $\\cos x < 0$?",
     "opts": [
      {
       "t": "$(0, \\pi)$",
       "fb": "That is where sine is positive.",
       "ok": false,
       "y": "Used the wrong coordinate."
      },
      {
       "t": "$(\\pi, 2\\pi)$",
       "fb": "That is where sine is negative.",
       "ok": false,
       "y": "Mixed up the coordinates."
      },
      {
       "t": "$\\left(\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right)$",
       "fb": "The left half of the circle.",
       "ok": true
      },
      {
       "t": "$\\left[0, \\dfrac\\pi2\\right)$",
       "fb": "Cosine is positive there.",
       "ok": false,
       "y": "Chose the positive part."
      }
     ],
     "sol": [
      {
       "p": "Cosine is the horizontal coordinate."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 1.5707963267948966 4.71238898038469 | fd cos(x) ; 0 6.2832 | open 1.5708,0 4.7124,0 | pix 2 | step 1 1]]",
       "c": "The solid part is below the $x$-axis."
      },
      {
       "w": "$x < 0$ between $\\dfrac\\pi2$ and $\\dfrac{3\\pi}{2}$",
       "r": "Picture the left side of the circle.",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         ""
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "At $\\pi$ the value is negative one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p10-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the sum of the solutions of $2\\sin x + \\sqrt3 = 0$ on $[0, 2\\pi)$?",
     "opts": [
      {
       "t": "$\\dfrac{4\\pi}{3}$",
       "fb": "That is only one solution.",
       "ok": false,
       "y": "Found one angle."
      },
      {
       "t": "$2\\pi$",
       "fb": "The two angles are symmetric about $\\tfrac{3\\pi}{2}$.",
       "ok": false,
       "y": "Assumed symmetry about $\\pi$."
      },
      {
       "t": "$\\pi$",
       "fb": "That is for positive sine values.",
       "ok": false,
       "y": "Used the upper half."
      },
      {
       "t": "$3\\pi$",
       "fb": "$\\dfrac{4\\pi}{3} + \\dfrac{5\\pi}{3}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Isolate the sine first."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw 4π/3 | dash -0.5,-0.866 -0.5,0 | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se 5π/3 | dash 0.5,-0.866 0.5,0]]",
       "c": "Two points have the height $-\\dfrac{\\sqrt3}{2}$."
      },
      {
       "w": "$\\sin x = -\\dfrac{\\sqrt3}{2}$ gives $\\dfrac{4\\pi}{3}$ and $\\dfrac{5\\pi}{3}$",
       "r": "Solve, then add.",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "Their average is $\\tfrac{3\\pi}{2}$, the bottom of the circle."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Isolate and solve",
     "stem": "Solve on $[0, 2\\pi)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$2\\cos x = -\\sqrt2$",
       "sol": [
        {
         "p": "Isolate the cosine."
        },
        {
         "w": "$\\cos x = -\\dfrac{\\sqrt2}{2}$",
         "r": "Divide by two.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw ? | dash -0.707,0.707 -0.707,0 | seg 0,0 -0.707,-0.707 | pt -0.707,-0.707 sw ? | dash -0.707,-0.707 -0.707,0 | ang 0,0 -0.707,0.707 -1,0 π/4]]",
         "c": "Two points have the $x$-coordinate $-\\dfrac{\\sqrt2}{2}$."
        },
        {
         "w": "$x = \\dfrac{3\\pi}{4}, \\dfrac{5\\pi}{4}$",
         "r": "Cosine is negative in quadrants II and III.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "Both give the horizontal coordinate $-\\tfrac{\\sqrt2}{2}$."
        }
       ],
       "ans": "$\\dfrac{3\\pi}{4}$, $\\dfrac{5\\pi}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\tan x + 1 = 0$",
       "sol": [
        {
         "p": "Tangent repeats every $\\pi$."
        },
        {
         "w": "$\\tan x = -1$",
         "r": "Subtract one.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw ? | dash -0.707,0.707 -0.707,0 | seg 0,0 0.707,-0.707 | pt 0.707,-0.707 se ? | dash 0.707,-0.707 0.707,0 | ang 0,0 -0.707,0.707 -1,0 π/4]]",
         "c": "The coordinates are equal in size and opposite in sign."
        },
        {
         "w": "$x = \\dfrac{3\\pi}{4}, \\dfrac{7\\pi}{4}$",
         "r": "Quadrants II and IV.",
         "m": "A1",
         "rules": [
          [
           "Tangent function",
           "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
           ""
          ]
         ],
         "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
        },
        {
         "k": "The second answer is a half turn after the first."
        }
       ],
       "ans": "$\\dfrac{3\\pi}{4}$, $\\dfrac{7\\pi}{4}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p3-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Quadratic type",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2\\sin^2 x + \\sin x - 1 = 0$ on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Factor it as a quadratic in $\\sin x$."
        },
        {
         "w": "$(2\\sin x - 1)(\\sin x + 1) = 0$",
         "r": "Factorise the quadratic.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$\\sin x = \\dfrac12$ or $\\sin x = -1$",
         "r": "Set each factor to zero.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne ? | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw ? | dash -0.866,0.5 -0.866,0 | seg 0,0 0,-1 | pt 0,-1 se ?]]",
         "c": "Two points have the height $\\dfrac12$ and one has the height $-1$."
        },
        {
         "w": "$x = \\dfrac\\pi6, \\dfrac{5\\pi}{6}, \\dfrac{3\\pi}{2}$",
         "r": "Solve each case.",
         "m": "A1"
        },
        {
         "k": "Three angles give a zero left side when put back."
        }
       ],
       "ans": "$\\dfrac\\pi6$, $\\dfrac{5\\pi}{6}$, $\\dfrac{3\\pi}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the general solution of $\\cos 2x = \\dfrac12$.",
       "sol": [
        {
         "p": "Solve for the whole angle $2x$ first, then halve."
        },
        {
         "w": "$2x = \\pm\\dfrac\\pi3 + 2\\pi k$ for whole numbers $k$",
         "r": "All angles with that cosine.",
         "m": "M1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "w": "$x = \\pm\\dfrac\\pi6 + \\pi k$",
         "r": "Divide every term by two.",
         "m": "A1"
        },
        {
         "w": "The period of $\\cos 2x$ is $\\pi$, matching the $\\pi k$",
         "r": "Check the spacing.",
         "m": "R1"
        },
        {
         "f": "[[plot -3.4 6.8 -1.5 1.5 | fn cos(2*x) ; -3.141592653589793 6.2832 | ha 0.5 | dots -2.618,0.5 -0.524,0.5 0.524,0.5 2.618,0.5 3.665,0.5 5.76,0.5 | tag 3.5,1.05 n x = ±π/6 + kπ | pix 2 | step 1 1]]",
         "c": "Let $k$ be a whole number. The solutions come in pairs that repeat every $\\pi$."
        },
        {
         "k": "A sample value $x = \\tfrac{7\\pi}{6}$ gives $\\cos\\tfrac{7\\pi}{3} = \\tfrac12$."
        }
       ],
       "ans": "$x = \\pm\\dfrac\\pi6 + \\pi k$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p10-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Inequalities",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\sin x > \\dfrac{\\sqrt2}{2}$ on $[0, 2\\pi]$.",
       "sol": [
        {
         "p": "Find the boundary angles, then choose the side."
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0 6.2832 | dash 0,0.7071 | dots 0.7854,0.7071 2.3562,0.7071 | pix 2 | step 1 1]]",
         "c": "The graph of $\\sin x$ and the level $\\tfrac{\\sqrt2}{2}$."
        },
        {
         "w": "$\\sin x = \\dfrac{\\sqrt2}{2}$ at $\\dfrac\\pi4$ and $\\dfrac{3\\pi}{4}$",
         "r": "Find the boundaries.",
         "m": "M1"
        },
        {
         "w": "Sine is larger between them",
         "r": "Test $x = \\dfrac\\pi2$.",
         "m": "R1"
        },
        {
         "w": "$\\left(\\dfrac\\pi4, \\dfrac{3\\pi}{4}\\right)$",
         "r": "Write the interval.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "The top of the circle is above that height."
        }
       ],
       "ans": "$\\left(\\dfrac\\pi4, \\dfrac{3\\pi}{4}\\right)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $2\\cos x + 1 \\le 0$ on $[0, 2\\pi]$.",
       "sol": [
        {
         "p": "Isolate the cosine, then read the circle."
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | dash 0,-0.5 | dots 2.0944,-0.5 4.1888,-0.5 | pix 2 | step 1 1]]",
         "c": "The graph of $\\cos x$ and the level $-\\tfrac12$."
        },
        {
         "w": "$\\cos x \\le -\\dfrac12$",
         "r": "Move the terms to isolate the unknown.",
         "m": "M1"
        },
        {
         "w": "Equality at $\\dfrac{2\\pi}{3}$ and $\\dfrac{4\\pi}{3}$",
         "r": "Find the boundaries.",
         "m": "A1"
        },
        {
         "w": "$\\left[\\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}\\right]$",
         "r": "The part on the left of the circle.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "At $\\pi$ the left side equals $-1$."
        }
       ],
       "ans": "$\\left[\\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}\\right]$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p10-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Use an identity",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2\\sin^2 x = 3\\cos x$ on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Rewrite everything in one trig function."
        },
        {
         "w": "$2(1 - \\cos^2 x) = 3\\cos x$",
         "r": "Replace $\\sin^2 x$.",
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
         "w": "$2\\cos^2 x + 3\\cos x - 2 = 0$, so $(2\\cos x - 1)(\\cos x + 2) = 0$",
         "r": "Rearrange and factorise.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne ? | dash 0.5,0.866 0.5,0 | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se ? | dash 0.5,-0.866 0.5,0]]",
         "c": "Two points have the $x$-coordinate $\\dfrac12$."
        },
        {
         "w": "$x = \\dfrac\\pi3, \\dfrac{5\\pi}{3}$",
         "r": "Cosine cannot equal $-2$.",
         "m": "A1"
        },
        {
         "k": "Substituting $\\tfrac\\pi3$ gives $\\tfrac32$ on both sides."
        }
       ],
       "ans": "$\\dfrac\\pi3$, $\\dfrac{5\\pi}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A student divided $\\sin x\\cos x = \\cos x$ by $\\cos x$ and found $x = \\dfrac\\pi2$. Find every solution on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Move everything to one side and factor."
        },
        {
         "w": "$\\cos x(\\sin x - 1) = 0$",
         "r": "Factor without dividing.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = \\dfrac\\pi2, \\dfrac{3\\pi}{2}$",
         "r": "Both factors contribute.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x)*cos(x) ; 0 6.2832 | fd cos(x) ; 0 6.2832 | dots 1.5708,0 4.7124,0 | pix 2 | step 1 1]]",
         "c": "Solid: $y = \\sin x\\cos x$. Dashed: $y = \\cos x$. They meet twice."
        },
        {
         "k": "The angle $\\tfrac{3\\pi}{2}$ makes both sides zero."
        }
       ],
       "ans": "$\\dfrac\\pi2$, $\\dfrac{3\\pi}{2}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Solve $\\tan^2 x = 3$ on $[0, 2\\pi)$ and describe the pattern.",
       "sol": [
        {
         "p": "Take both square roots."
        },
        {
         "w": "$\\tan x = \\pm\\sqrt3$",
         "r": "Both signs are possible.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne ? | dash 0.5,0.866 0.5,0 | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw ? | dash -0.5,0.866 -0.5,0 | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw ? | dash -0.5,-0.866 -0.5,0 | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se ? | dash 0.5,-0.866 0.5,0]]",
         "c": "Each quadrant has one angle with the reference angle $\\dfrac{\\pi}{3}$."
        },
        {
         "w": "$x = \\dfrac\\pi3, \\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}, \\dfrac{5\\pi}{3}$",
         "r": "One angle in each quadrant.",
         "m": "A1"
        },
        {
         "w": "The solutions come in pairs $\\pi$ apart",
         "r": "State the pattern.",
         "m": "R1",
         "rules": [
          [
           "Tangent function",
           "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
           ""
          ]
         ],
         "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
        },
        {
         "k": "Squaring the tangent of each angle returns three."
        }
       ],
       "ans": "$\\dfrac\\pi3, \\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}, \\dfrac{5\\pi}{3}$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Secant, cosecant and cotangent",
   "skills": "3.11",
   "topic": "The reciprocal functions",
   "uses": [],
   "goal": "Evaluate, graph and solve with the reciprocal trig functions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\sec\\dfrac{\\pi}{3}$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "The reciprocal of $\\cos\\tfrac\\pi3 = \\tfrac12$.",
       "ok": true
      },
      {
       "t": "$\\sqrt3$",
       "fb": "That is the tangent.",
       "ok": false,
       "y": "Used the wrong function."
      },
      {
       "t": "$\\dfrac12$",
       "fb": "That is the cosine.",
       "ok": false,
       "y": "Did not take the reciprocal."
      },
      {
       "t": "$\\dfrac{2}{\\sqrt3}$",
       "fb": "That is $\\csc\\tfrac\\pi3$.",
       "ok": false,
       "y": "Used the sine."
      }
     ],
     "sol": [
      {
       "p": "Secant is one over cosine."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne π/3 | dash 0.5,0.866 0.5,0]]",
       "c": "The cosine is the $x$-coordinate, $\\dfrac12$."
      },
      {
       "w": "$\\dfrac{1}{1/2} = 2$",
       "r": "Take the reciprocal.",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "k": "Cosine times secant equals one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Where is $y = \\csc x$ undefined?",
     "opts": [
      {
       "t": "$x = \\dfrac\\pi2 + k\\pi$",
       "fb": "Those are asymptotes of secant.",
       "ok": false,
       "y": "Used cosine instead of sine."
      },
      {
       "t": "$x = 2k\\pi$ only",
       "fb": "Sine is zero at odd multiples too.",
       "ok": false,
       "y": "Missed half the zeros."
      },
      {
       "t": "$x = \\dfrac{k\\pi}{2}$",
       "fb": "At $\\tfrac\\pi2$ the value is $1$.",
       "ok": false,
       "y": "Included peaks of sine."
      },
      {
       "t": "$x = k\\pi$ for whole numbers $k$",
       "fb": "Where $\\sin x = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A reciprocal fails where the original is zero."
      },
      {
       "f": "[[plot -0.5 6.8 -5 5 | fn 1/sin(x) ; -0.5 -0.204 | fn 1/sin(x) ; 0.204 2.937 | fn 1/sin(x) ; 3.346 6.079 | fn 1/sin(x) ; 6.488 6.8 | vd 0 | vd 3.142 | vd 6.283 | fd sin(x) ; 0 6.2832 | pix 2 | step 1 1]]",
       "c": "The dashed wave is $\\sin x$. Where it is zero, $\\csc x$ has an asymptote."
      },
      {
       "w": "$\\sin x = 0$ at $x = k\\pi$",
       "r": "Find the zeros of sine.",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "k": "Near $\\pi$ the values are very large."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p11-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the range of $y = \\sec x$?",
     "opts": [
      {
       "t": "$(-\\infty, -1] \\cup [1, \\infty)$",
       "fb": "A reciprocal of values in $[-1, 1]$.",
       "ok": true
      },
      {
       "t": "$[-1, 1]$",
       "fb": "That is the range of cosine.",
       "ok": false,
       "y": "Gave the range of the base function."
      },
      {
       "t": "$[1, \\infty)$",
       "fb": "Negative values occur too.",
       "ok": false,
       "y": "Missed negative cosine."
      },
      {
       "t": "All real numbers",
       "fb": "Secant never lies strictly between $-1$ and $1$.",
       "ok": false,
       "y": "Confused it with tangent."
      }
     ],
     "sol": [
      {
       "p": "Flip the values of cosine."
      },
      {
       "w": "If $0 < |\\cos x| \\le 1$ then $|\\sec x| \\ge 1$",
       "r": "Reciprocal of a small size is large.",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "f": "[[plot -0.5 6.8 -5 5 | fn 1/cos(x) ; -0.5 1.366 | fn 1/cos(x) ; 1.775 4.508 | fn 1/cos(x) ; 4.917 6.8 | vd 1.571 | vd 4.712 | fd cos(x) ; 0 6.2832 | pix 2 | step 1 1]]",
       "c": "The dashed wave is $\\cos x$. No branch enters the band between $-1$ and $1$."
      },
      {
       "k": "At $x = \\pi$ secant equals negative one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equals $\\cot x$?",
     "opts": [
      {
       "t": "$\\dfrac{\\sin x}{\\cos x}$",
       "fb": "That is tangent.",
       "ok": false,
       "y": "Did not invert."
      },
      {
       "t": "$\\dfrac{1}{\\cos x}$",
       "fb": "That is secant.",
       "ok": false,
       "y": "Confused the reciprocals."
      },
      {
       "t": "$\\dfrac{\\cos x}{\\sin x}$",
       "fb": "The reciprocal of tangent.",
       "ok": true
      },
      {
       "t": "$\\dfrac{1}{\\sin x}$",
       "fb": "That is cosecant.",
       "ok": false,
       "y": "Confused the reciprocals."
      }
     ],
     "sol": [
      {
       "p": "Cotangent is the reciprocal of tangent."
      },
      {
       "w": "$\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{\\cos x}{\\sin x}$",
       "r": "Invert the ratio.",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "k": "At $\\tfrac\\pi4$ both forms give one."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p11-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "How many vertical asymptotes does $y = \\sec x$ have on $[0, 2\\pi]$?",
     "opts": [
      {
       "t": "$3$",
       "fb": "The endpoints are not asymptotes.",
       "ok": false,
       "y": "Counted $0$ and $2\\pi$."
      },
      {
       "t": "$1$",
       "fb": "Cosine is zero twice each turn.",
       "ok": false,
       "y": "Counted one zero."
      },
      {
       "t": "$4$",
       "fb": "That counts four quarter points.",
       "ok": false,
       "y": "Included peaks."
      },
      {
       "t": "$2$",
       "fb": "At $\\tfrac\\pi2$ and $\\tfrac{3\\pi}{2}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Count the zeros of cosine."
      },
      {
       "f": "[[plot -0.5 6.8 -5 5 | fn 1/cos(x) ; -0.5 1.366 | fn 1/cos(x) ; 1.775 4.508 | fn 1/cos(x) ; 4.917 6.8 | vd 1.571 | vd 4.712 | fd cos(x) ; 0 6.2832 | pix 2 | step 1 1]]",
       "c": "The dashed wave is $\\cos x$. Count its zeros."
      },
      {
       "w": "$\\cos x = 0$ at $\\dfrac\\pi2, \\dfrac{3\\pi}{2}$",
       "r": "List the zeros.",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "k": "The graph splits into three pieces on this interval."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $\\csc\\dfrac\\pi6$, $\\sec\\dfrac{3\\pi}{4}$ and $\\cot\\dfrac{\\pi}{3}$.",
       "sol": [
        {
         "p": "Take the reciprocal of the matching function."
        },
        {
         "w": "$\\csc\\dfrac\\pi6 = 2$",
         "r": "Reciprocal of one half.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 3π/4 | dash -0.707,0.707 -0.707,0 | ang 0,0 -0.707,0.707 -1,0 π/4]]",
         "c": "The $x$-coordinate of $\\dfrac{3\\pi}{4}$ is negative, so its secant is negative."
        },
        {
         "w": "$\\sec\\dfrac{3\\pi}{4} = -\\sqrt2$",
         "r": "Reciprocal of $-\\tfrac{\\sqrt2}{2}$.",
         "m": "A1"
        },
        {
         "w": "$\\cot\\dfrac\\pi3 = \\dfrac{\\sqrt3}{3}$",
         "r": "Reciprocal of $\\sqrt3$.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           ""
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "k": "Each product with the original function is one."
        }
       ],
       "ans": "$2$, $-\\sqrt2$, $\\dfrac{\\sqrt3}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the period of $\\sec x$ and of $\\cot x$.",
       "sol": [
        {
         "p": "A reciprocal keeps the period of its partner."
        },
        {
         "w": "$\\sec x$ has period $2\\pi$",
         "r": "The same as cosine.",
         "m": "A1"
        },
        {
         "w": "$\\cot x$ has period $\\pi$",
         "r": "The same as tangent.",
         "m": "A1",
         "rules": [
          [
           "Periodic function",
           "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
           ""
          ]
         ],
         "y": "The outputs repeat in the same order after every $p$ units."
        },
        {
         "k": "Adding $\\pi$ to a cotangent input leaves it unchanged."
        }
       ],
       "ans": "$2\\pi$ and $\\pi$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve with reciprocals",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $\\sec x = -2$ on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Turn it into a cosine equation."
        },
        {
         "w": "$\\cos x = -\\dfrac12$",
         "r": "Take reciprocals.",
         "m": "M1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           ""
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw ? | dash -0.5,0.866 -0.5,0 | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw ? | dash -0.5,-0.866 -0.5,0]]",
         "c": "Two points have the $x$-coordinate $-\\dfrac12$."
        },
        {
         "w": "$x = \\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}$",
         "r": "Cosine is negative in quadrants II and III.",
         "m": "A1"
        },
        {
         "k": "Putting these back gives secant negative two."
        }
       ],
       "ans": "$\\dfrac{2\\pi}{3}$, $\\dfrac{4\\pi}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $\\csc x = \\sqrt2$ on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Turn it into a sine equation."
        },
        {
         "w": "$\\sin x = \\dfrac{\\sqrt2}{2}$",
         "r": "Invert both sides.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,0.707 | pt 0.707,0.707 ne ? | dash 0.707,0.707 0.707,0 | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw ? | dash -0.707,0.707 -0.707,0]]",
         "c": "Two points have the height $\\dfrac{\\sqrt2}{2}$."
        },
        {
         "w": "$x = \\dfrac\\pi4, \\dfrac{3\\pi}{4}$",
         "r": "The upper half of the circle.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           ""
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "k": "Both angles have the same height."
        }
       ],
       "ans": "$\\dfrac\\pi4$, $\\dfrac{3\\pi}{4}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why $\\sec x = \\dfrac12$ has no solution.",
       "sol": [
        {
         "p": "Ask what cosine would have to equal."
        },
        {
         "f": "[[plot -0.5 6.8 -5 5 | fn 1/cos(x) ; -0.5 1.366 | fn 1/cos(x) ; 1.775 4.508 | fn 1/cos(x) ; 4.917 6.8 | vd 1.571 | vd 4.712 | ha 0.5 | pix 2 | step 1 1]]",
         "c": "The dashed line at $\\dfrac12$ is in the empty band."
        },
        {
         "w": "It would need $\\cos x = 2$",
         "r": "Invert the equation.",
         "m": "M1"
        },
        {
         "w": "Cosine never exceeds $1$",
         "r": "Conclude.",
         "m": "R1",
         "rules": [
          [
           "Unit circle",
           "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
           ""
          ]
         ],
         "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
        },
        {
         "k": "The range of secant skips the interval between $-1$ and $1$."
        }
       ],
       "ans": "No solution"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p11-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Graph features",
     "stem": "Let $f(x) = 2\\sec x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the range and the asymptotes on $[0, 2\\pi]$.",
       "sol": [
        {
         "p": "Doubling stretches the values and moves no asymptote."
        },
        {
         "w": "Range $(-\\infty, -2] \\cup [2, \\infty)$",
         "r": "Double the range of secant.",
         "m": "A1"
        },
        {
         "w": "Asymptotes $x = \\dfrac\\pi2, \\dfrac{3\\pi}{2}$",
         "r": "Zeros of cosine.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           ""
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "k": "At $x = 0$ the value is the low point two."
        }
       ],
       "ans": "$(-\\infty, -2] \\cup [2, \\infty)$; $\\tfrac\\pi2, \\tfrac{3\\pi}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch $y = \\csc x$ for $0 < x < \\pi$ and give its minimum.",
       "sol": [
        {
         "p": "Flip the sine values on this interval."
        },
        {
         "w": "Points $\\left(\\dfrac\\pi6, 2\\right)$, $\\left(\\dfrac\\pi2, 1\\right)$, $\\left(\\dfrac{5\\pi}{6}, 2\\right)$",
         "r": "Take reciprocals of sine.",
         "m": "M1"
        },
        {
         "w": "[[plot -0.3 3.5 -0.5 6 | fn 1/sin(x) ; 0.17 2.97 | va 0 | va 3.1416 | dots 0.5236,2 1.5708,1 2.618,2 | pix 2 | step 1 1]]",
         "r": "Sketch with asymptotes at both ends.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           ""
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "w": "Minimum $1$ at $x = \\dfrac\\pi2$",
         "r": "Where sine is largest.",
         "m": "A1"
        },
        {
         "k": "The U shape is above the line $y = 1$."
        }
       ],
       "ans": "Minimum $1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p11-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Cotangent and secant",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $\\cot x = \\sqrt3$ on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Use tangent, the reciprocal."
        },
        {
         "w": "$\\tan x = \\dfrac{1}{\\sqrt3}$",
         "r": "Invert.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne ? | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw ? | dash -0.866,-0.5 -0.866,0]]",
         "c": "Points half a turn apart have the same tangent."
        },
        {
         "w": "$x = \\dfrac\\pi6, \\dfrac{7\\pi}{6}$",
         "r": "The period of tangent is $\\pi$.",
         "m": "A1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           ""
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "k": "Both give a cotangent of $\\sqrt3$."
        }
       ],
       "ans": "$\\dfrac\\pi6$, $\\dfrac{7\\pi}{6}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\sec^2 x - \\sec x - 2 = 0$ on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Factor it as a quadratic in $\\sec x$."
        },
        {
         "w": "$(\\sec x - 2)(\\sec x + 1) = 0$",
         "r": "Factorise the quadratic.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$\\cos x = \\dfrac12$ or $\\cos x = -1$",
         "r": "Invert each value.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne ? | dash 0.5,0.866 0.5,0 | seg 0,0 -1,0 | pt -1,0 nw ? | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se ? | dash 0.5,-0.866 0.5,0]]",
         "c": "Two points have the $x$-coordinate $\\dfrac12$ and one has $-1$."
        },
        {
         "w": "$x = \\dfrac\\pi3, \\pi, \\dfrac{5\\pi}{3}$",
         "r": "Solve each case.",
         "m": "A1"
        },
        {
         "k": "All three angles give zero when substituted."
        }
       ],
       "ans": "$\\dfrac\\pi3$, $\\pi$, $\\dfrac{5\\pi}{3}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Show that $\\cot x \\cdot \\sec x = \\csc x$.",
       "sol": [
        {
         "p": "Write both functions with sine and cosine."
        },
        {
         "w": "$\\dfrac{\\cos x}{\\sin x}\\cdot\\dfrac{1}{\\cos x}$",
         "r": "Rewrite each function.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{1}{\\sin x} = \\csc x$",
         "r": "Cancel the cosine, which is not zero here.",
         "m": "R1",
         "rules": [
          [
           "Reciprocal trig functions",
           "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
           ""
          ]
         ],
         "y": "They are undefined exactly where the function below is $0$."
        },
        {
         "k": "At $x = \\tfrac\\pi4$ both sides equal $\\sqrt2$."
        }
       ],
       "ans": "Shown"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Equivalent trigonometric forms",
   "skills": "3.12",
   "topic": "Identities",
   "uses": [],
   "goal": "Use the Pythagorean, sum, difference and double angle identities.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression equals $1 - \\sin^2 x$?",
     "opts": [
      {
       "t": "$\\sin^2 x$",
       "fb": "That would need $\\sin^2 x = \\tfrac12$.",
       "ok": false,
       "y": "Misread the identity."
      },
      {
       "t": "$\\cos x$",
       "fb": "The square is missing.",
       "ok": false,
       "y": "Took a square root without care."
      },
      {
       "t": "$\\cos^2 x$",
       "fb": "From $\\sin^2 x + \\cos^2 x = 1$.",
       "ok": true
      },
      {
       "t": "$\\tan^2 x$",
       "fb": "That is a different identity.",
       "ok": false,
       "y": "Mixed up identities."
      }
     ],
     "sol": [
      {
       "p": "Rearrange the Pythagorean identity."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 cos x | side 4,3 4,0 sin x | side 0,0 4,3 1 | ang 0,0 4,0 4,3 x]]",
       "c": "The Pythagorean theorem links the two legs."
      },
      {
       "w": "$1 - \\sin^2 x = \\cos^2 x$",
       "r": "Subtract $\\sin^2 x$ from $1$.",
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
       "k": "At $x = \\tfrac\\pi6$ both equal three quarters."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p12-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which equals $\\cos(a + b)$?",
     "opts": [
      {
       "t": "$\\cos a + \\cos b$",
       "fb": "Cosine does not split over a sum.",
       "ok": false,
       "y": "Distributed cosine."
      },
      {
       "t": "$\\cos a\\cos b + \\sin a\\sin b$",
       "fb": "That is $\\cos(a - b)$.",
       "ok": false,
       "y": "Used the wrong sign."
      },
      {
       "t": "$\\sin a\\cos b + \\cos a\\sin b$",
       "fb": "That is $\\sin(a + b)$.",
       "ok": false,
       "y": "Swapped the identity."
      },
      {
       "t": "$\\cos a\\cos b - \\sin a\\sin b$",
       "fb": "The sign flips for cosine.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Use the sum identity for cosine."
      },
      {
       "w": "$\\cos a\\cos b - \\sin a\\sin b$",
       "r": "Write the identity.",
       "rules": [
        [
         "Sum and difference identities",
         "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
         ""
        ]
       ],
       "y": "They give the coordinates after turning by one angle and then another."
      },
      {
       "k": "With $a = b = \\tfrac\\pi4$ it gives zero, the cosine of a quarter turn."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p12-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which pair gives an exact value for $\\sin 75^\\circ$?",
     "opts": [
      {
       "t": "$90^\\circ - 15^\\circ$",
       "fb": "$15^\\circ$ is not a special angle.",
       "ok": false,
       "y": "Used a non-special part."
      },
      {
       "t": "$45^\\circ + 30^\\circ$",
       "fb": "Both have exact values.",
       "ok": true
      },
      {
       "t": "$50^\\circ + 25^\\circ$",
       "fb": "Neither is a special angle.",
       "ok": false,
       "y": "Split into unfamiliar angles."
      },
      {
       "t": "$150^\\circ \\div 2$",
       "fb": "That uses a half angle.",
       "ok": false,
       "y": "Chose a method not used here."
      }
     ],
     "sol": [
      {
       "p": "Split the angle into angles you know exactly."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.707,0.707 | pt 0.707,0.707 ne 45° | seg 0,0 0.259,0.966 | pt 0.259,0.966 ne 75°]]",
       "c": "From $45^\\circ$ another $30^\\circ$ reaches $75^\\circ$."
      },
      {
       "w": "$75^\\circ = 45^\\circ + 30^\\circ$",
       "r": "Choose special angles.",
       "rules": [
        [
         "Sum and difference identities",
         "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
         ""
        ]
       ],
       "y": "They give the coordinates after turning by one angle and then another."
      },
      {
       "k": "Both parts are on the unit circle table."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $\\sin\\theta = \\dfrac35$ with $\\theta$ in quadrant I, what is $\\sin 2\\theta$?",
     "opts": [
      {
       "t": "$\\dfrac65$",
       "fb": "Sine cannot exceed $1$.",
       "ok": false,
       "y": "Doubled the value."
      },
      {
       "t": "$\\dfrac{24}{25}$",
       "fb": "$2 \\cdot \\tfrac35 \\cdot \\tfrac45$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{7}{25}$",
       "fb": "That is $\\cos 2\\theta$.",
       "ok": false,
       "y": "Used the wrong double angle."
      },
      {
       "t": "$\\dfrac{12}{25}$",
       "fb": "The factor of two is missing.",
       "ok": false,
       "y": "Forgot the two."
      }
     ],
     "sol": [
      {
       "p": "Find cosine first."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 ? | side 4,3 4,0 3 | side 0,0 4,3 5 | ang 0,0 4,0 4,3 θ]]",
       "c": "The missing leg gives the cosine."
      },
      {
       "w": "$2\\sin\\theta\\cos\\theta = \\dfrac{24}{25}$",
       "r": "Use $\\cos\\theta = \\tfrac45$.",
       "rules": [
        [
         "Double angle identities",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         ""
        ]
       ],
       "y": "Put $a = b = \\theta$ in the sum identities."
      },
      {
       "k": "The value is below one as required."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p12-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Which is equivalent to $\\dfrac{\\sin 2x}{2\\cos x}$ where $\\cos x \\ne 0$?",
     "opts": [
      {
       "t": "$\\tan x$",
       "fb": "Cosine cancels rather than dividing.",
       "ok": false,
       "y": "Divided the wrong part."
      },
      {
       "t": "$\\cos x$",
       "fb": "That would need $\\sin 2x = 2\\cos^2 x$.",
       "ok": false,
       "y": "Misapplied the double angle."
      },
      {
       "t": "$\\sin x$",
       "fb": "The $\\cos x$ cancels.",
       "ok": true
      },
      {
       "t": "$\\sin 2x$",
       "fb": "The denominator cannot be ignored.",
       "ok": false,
       "y": "Dropped the denominator."
      }
     ],
     "sol": [
      {
       "p": "Expand the double angle."
      },
      {
       "w": "$\\dfrac{2\\sin x\\cos x}{2\\cos x} = \\sin x$",
       "r": "Cancel the common factor.",
       "rules": [
        [
         "Double angle identities",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         ""
        ]
       ],
       "y": "Put $a = b = \\theta$ in the sum identities."
      },
      {
       "k": "At $x = \\tfrac\\pi6$ both equal one half."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Exact values from sums",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the exact value of $\\cos 15^\\circ$.",
       "sol": [
        {
         "p": "Write $15^\\circ$ as a difference of special angles."
        },
        {
         "w": "$15^\\circ = 45^\\circ - 30^\\circ$",
         "r": "Choose the angles.",
         "m": "M1"
        },
        {
         "w": "$\\cos 45^\\circ\\cos 30^\\circ + \\sin 45^\\circ\\sin 30^\\circ$",
         "r": "Apply the difference identity.",
         "m": "M1",
         "rules": [
          [
           "Sum and difference identities",
           "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
           ""
          ]
         ],
         "y": "They give the coordinates after turning by one angle and then another."
        },
        {
         "w": "$\\dfrac{\\sqrt6 + \\sqrt2}{4}$",
         "r": "Put in the values.",
         "m": "A1"
        },
        {
         "k": "The decimal is about $0.966$, near one."
        }
       ],
       "ans": "$\\dfrac{\\sqrt6 + \\sqrt2}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\cos 2\\theta$ if $\\cos\\theta = \\dfrac13$.",
       "sol": [
        {
         "p": "Choose the form that uses only cosine."
        },
        {
         "f": "[[geo auto 140 190 | poly 0,0 1,0 1,2.828 | rt 1,0 0,0 1,2.828 | side 1,0 0,0 1 | side 0,0 1,2.828 3 | ang 0,0 1,0 1,2.828 θ]]",
         "c": "The adjacent side is one third of the hypotenuse."
        },
        {
         "w": "$\\cos 2\\theta = 2\\cos^2\\theta - 1$",
         "r": "Pick the cosine form.",
         "m": "M1",
         "rules": [
          [
           "Double angle identities",
           "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
           ""
          ]
         ],
         "y": "Put $a = b = \\theta$ in the sum identities."
        },
        {
         "w": "$2\\cdot\\dfrac19 - 1 = -\\dfrac79$",
         "r": "Put the values in and evaluate.",
         "m": "A1"
        },
        {
         "k": "The answer is within $-1$ and $1$."
        }
       ],
       "ans": "$-\\dfrac79$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Prove an identity",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $(\\sin x + \\cos x)^2 = 1 + \\sin 2x$.",
       "sol": [
        {
         "p": "Expand, then collect the squared terms."
        },
        {
         "w": "$\\sin^2 x + 2\\sin x\\cos x + \\cos^2 x$",
         "r": "Expand the square.",
         "m": "M1"
        },
        {
         "w": "$= 1 + 2\\sin x\\cos x$",
         "r": "The squares add to one.",
         "m": "A1",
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
         "w": "$= 1 + \\sin 2x$",
         "r": "Rewrite the product as a double angle.",
         "m": "R1",
         "rules": [
          [
           "Double angle identities",
           "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
           ""
          ]
         ],
         "y": "Put $a = b = \\theta$ in the sum identities."
        },
        {
         "k": "At $x = \\tfrac\\pi4$ both sides equal two."
        }
       ],
       "ans": "Shown"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $\\dfrac{\\sin x}{1 - \\cos x} = \\dfrac{1 + \\cos x}{\\sin x}$ for $\\sin x \\ne 0$.",
       "sol": [
        {
         "p": "Multiply by the conjugate of the denominator."
        },
        {
         "w": "$\\dfrac{\\sin x(1 + \\cos x)}{1 - \\cos^2 x}$",
         "r": "Multiply top and bottom by $1 + \\cos x$.",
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
         "w": "$= \\dfrac{\\sin x(1 + \\cos x)}{\\sin^2 x}$",
         "r": "Use $1 - \\cos^2 x = \\sin^2 x$.",
         "m": "A1",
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
         "w": "$= \\dfrac{1 + \\cos x}{\\sin x}$",
         "r": "Cancel one sine.",
         "m": "A1"
        },
        {
         "k": "At $x = \\tfrac\\pi3$ both equal $\\sqrt3$."
        }
       ],
       "ans": "Shown"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p12-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Two angles",
     "stem": "Angles $a$ and $b$ are in quadrant I with $\\sin a = \\dfrac{4}{5}$ and $\\cos b = \\dfrac{5}{13}$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $\\cos a$ and $\\sin b$.",
       "sol": [
        {
         "p": "Use the unit circle for the missing values."
        },
        {
         "f": "[[geo auto 360 170 | poly 0,0 3,0 3,4 | rt 3,0 0,0 3,4 | side 3,0 0,0 3 | side 3,4 3,0 4 | side 0,0 3,4 5 | ang 0,0 3,0 3,4 a | poly 6,0 7.9,0 7.9,4.56 | rt 7.9,0 6,0 7.9,4.56 | side 7.9,0 6,0 5 | side 7.9,4.56 7.9,0 12 | side 6,0 7.9,4.56 13 | ang 6,0 7.9,0 7.9,4.56 b]]",
         "c": "Draw a right triangle for each angle and find its third side. Not to the same scale."
        },
        {
         "w": "$\\cos a = \\dfrac35$",
         "r": "The squares add to one.",
         "m": "A1"
        },
        {
         "w": "$\\sin b = \\dfrac{12}{13}$",
         "r": "Same method.",
         "m": "A1",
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
         "k": "Both are positive in the first quadrant."
        }
       ],
       "ans": "$\\dfrac35$, $\\dfrac{12}{13}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $\\sin(a + b)$ and $\\cos(a - b)$.",
       "sol": [
        {
         "p": "Use the sum and difference identities."
        },
        {
         "w": "$\\sin(a + b) = \\dfrac45\\cdot\\dfrac5{13} + \\dfrac35\\cdot\\dfrac{12}{13}$",
         "r": "Set up the sum.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{56}{65}$",
         "r": "Add the two products.",
         "m": "A1"
        },
        {
         "w": "$\\cos(a - b) = \\dfrac35\\cdot\\dfrac5{13} + \\dfrac45\\cdot\\dfrac{12}{13} = \\dfrac{63}{65}$",
         "r": "Apply the difference identity.",
         "m": "A1",
         "rules": [
          [
           "Sum and difference identities",
           "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
           ""
          ]
         ],
         "y": "They give the coordinates after turning by one angle and then another."
        },
        {
         "k": "Both results are less than one in size."
        }
       ],
       "ans": "$\\dfrac{56}{65}$, $\\dfrac{63}{65}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "In which quadrant is $a + b$? Justify.",
       "sol": [
        {
         "p": "Check the sign of the cosine of the sum."
        },
        {
         "w": "$\\cos(a + b) = \\dfrac35\\cdot\\dfrac5{13} - \\dfrac45\\cdot\\dfrac{12}{13} = -\\dfrac{33}{65}$",
         "r": "Find the other coordinate.",
         "m": "M1"
        },
        {
         "w": "Quadrant II, since sine is positive and cosine negative",
         "r": "Read the signs.",
         "m": "R1",
         "rules": [
          [
           "Sum and difference identities",
           "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
           ""
          ]
         ],
         "y": "They give the coordinates after turning by one angle and then another."
        },
        {
         "k": "The two angles are about $53^\\circ$ and $67^\\circ$, a total of $120^\\circ$."
        }
       ],
       "ans": "Quadrant II"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p12-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve using identities",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\cos 2x = \\sin x$ on $[0, 2\\pi)$.",
       "sol": [
        {
         "p": "Rewrite the double angle in terms of sine."
        },
        {
         "w": "$1 - 2\\sin^2 x = \\sin x$",
         "r": "Use the sine form of $\\cos 2x$.",
         "m": "M1",
         "rules": [
          [
           "Double angle identities",
           "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
           ""
          ]
         ],
         "y": "Put $a = b = \\theta$ in the sum identities."
        },
        {
         "w": "$(2\\sin x - 1)(\\sin x + 1) = 0$",
         "r": "Rearrange and factorise.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne ? | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw ? | dash -0.866,0.5 -0.866,0 | seg 0,0 0,-1 | pt 0,-1 se ?]]",
         "c": "Two points have the height $\\dfrac12$ and one has the height $-1$."
        },
        {
         "w": "$x = \\dfrac\\pi6, \\dfrac{5\\pi}{6}, \\dfrac{3\\pi}{2}$",
         "r": "Solve both cases.",
         "m": "A1"
        },
        {
         "k": "Each angle makes the two sides match."
        }
       ],
       "ans": "$\\dfrac\\pi6$, $\\dfrac{5\\pi}{6}$, $\\dfrac{3\\pi}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\sin x + \\cos x$ in the form $\\sqrt2\\sin(x + c)$ and find $c$.",
       "sol": [
        {
         "p": "Expand the sum identity and match the coefficients."
        },
        {
         "w": "$\\sqrt2\\sin(x + c) = \\sqrt2\\cos c\\,\\sin x + \\sqrt2\\sin c\\,\\cos x$, so $\\cos c = \\sin c = \\dfrac{1}{\\sqrt2}$",
         "r": "Match the two coefficients.",
         "m": "M1",
         "rules": [
          [
           "Sum and difference identities",
           "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
           ""
          ]
         ],
         "y": "They give the coordinates after turning by one angle and then another."
        },
        {
         "w": "$c = \\dfrac\\pi4$",
         "r": "The angle in quadrant I.",
         "m": "A1"
        },
        {
         "k": "At $x = 0$ both forms give one."
        }
       ],
       "ans": "$c = \\dfrac\\pi4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Hence find the maximum value of $\\sin x + \\cos x$ and where it first occurs for $x \\ge 0$.",
       "sol": [
        {
         "p": "A single sine wave is largest when its input is a quarter turn."
        },
        {
         "f": "[[plot -0.5 6.8 -2 2 | fn sin(x)+cos(x) ; 0 6.2832 | ha 1.4142 | pt 0.7854,1.4142 n (?, ?) | pix 2 | step 1 1]]",
         "c": "The graph of $y = \\sin x + \\cos x$ is a sine wave moved to the left."
        },
        {
         "w": "Maximum $\\sqrt2$",
         "r": "The amplitude of the single wave.",
         "m": "A1",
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
         "w": "At $x + \\dfrac\\pi4 = \\dfrac\\pi2$, so $x = \\dfrac\\pi4$",
         "r": "Solve for the angle.",
         "m": "A1"
        },
        {
         "k": "At that angle each term is about $0.707$."
        }
       ],
       "ans": "$\\sqrt2$ at $x = \\dfrac\\pi4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Trigonometry and polar coordinates",
   "skills": "3.13",
   "topic": "Polar coordinates",
   "uses": [],
   "goal": "Move between rectangular and polar forms, including several names for one point and complex numbers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p13-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the rectangular coordinates of the polar point $\\left(4, \\dfrac{2\\pi}{3}\\right)$?",
     "opts": [
      {
       "t": "$(2, 2\\sqrt3)$",
       "fb": "In quadrant II, $x$ is negative.",
       "ok": false,
       "y": "Dropped the sign of cosine."
      },
      {
       "t": "$(-2\\sqrt3, 2)$",
       "fb": "This mixes the two values.",
       "ok": false,
       "y": "Swapped sine and cosine."
      },
      {
       "t": "$(-2, 2\\sqrt3)$",
       "fb": "$x = r\\cos\\theta$ and $y = r\\sin\\theta$.",
       "ok": true
      },
      {
       "t": "$(2\\sqrt3, -2)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Used sine for $x$."
      }
     ],
     "sol": [
      {
       "p": "Multiply the unit circle values by $r$."
      },
      {
       "f": "[[plot -6.133 6.133 -4.6 4.6 | seg 0,0 -2,3.464 -- | pt -2,3.464 nw (4, 2π/3) | guide -2,0 -2,3.464 | guide 0,3.464 -2,3.464]]",
       "c": "Turn to the angle, then go out $4$. Read the $x$ and the $y$."
      },
      {
       "w": "$\\left(4\\cos\\dfrac{2\\pi}{3}, 4\\sin\\dfrac{2\\pi}{3}\\right)$",
       "r": "Scale by the radius.",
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
       "k": "The distance to the origin is $\\sqrt{4 + 12} = 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p13-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which polar coordinates name the same point as $\\left(3, \\dfrac\\pi4\\right)$?",
     "opts": [
      {
       "t": "$\\left(3, -\\dfrac\\pi4\\right)$",
       "fb": "That is the reflection.",
       "ok": false,
       "y": "Changed only the sign of the angle."
      },
      {
       "t": "$\\left(3, \\dfrac{5\\pi}{4}\\right)$",
       "fb": "That is across the origin.",
       "ok": false,
       "y": "Added a half turn only."
      },
      {
       "t": "$\\left(-3, \\dfrac{5\\pi}{4}\\right)$",
       "fb": "A negative $r$ and a half turn.",
       "ok": true
      },
      {
       "t": "$\\left(-3, \\dfrac\\pi4\\right)$",
       "fb": "That is the opposite point.",
       "ok": false,
       "y": "Changed only the sign of $r$."
      }
     ],
     "sol": [
      {
       "p": "A negative radius points the opposite way."
      },
      {
       "f": "[[plot -4.8 4.8 -3.6 3.6 | seg 0,0 2.121,2.121 -- | pt 2.121,2.121 ne (3, π/4) | seg 0,0 -2.121,-2.121 -- | pt -2.121,-2.121 sw π/4 + π]]",
       "c": "Turn to the opposite ray, then go backward $3$."
      },
      {
       "w": "$\\left(-3, \\dfrac\\pi4 + \\pi\\right)$",
       "r": "Reverse the radius and turn half way.",
       "rules": [
        [
         "Other names for a polar point",
         "$(r, \\theta) = (r, \\theta + 2\\pi n) = (-r, \\theta + \\pi)$",
         ""
        ]
       ],
       "y": "A full turn returns to the same ray, and a negative $r$ points the opposite way."
      },
      {
       "k": "Both give the same rectangular pair."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p13-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To convert $(-1, \\sqrt3)$ to polar form with $r > 0$, which angle should you use?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$\\dfrac{2\\pi}{3}$",
       "fb": "The point is in quadrant II.",
       "ok": true
      },
      {
       "t": "$\\dfrac{5\\pi}{3}$",
       "fb": "That points down to the right.",
       "ok": false,
       "y": "Chose the opposite quadrant."
      },
      {
       "t": "$\\dfrac\\pi3$",
       "fb": "That is in quadrant I.",
       "ok": false,
       "y": "Ignored the sign of $x$."
      },
      {
       "t": "$-\\dfrac\\pi3$",
       "fb": "That angle is in quadrant IV.",
       "ok": false,
       "y": "Used $\\arctan(y/x)$ directly."
      }
     ],
     "sol": [
      {
       "p": "Calculate the reference angle, then place the quadrant."
      },
      {
       "f": "[[geo auto 240 200 | arr -2.338,0 2.338,0 | arr 0,-2.338 0,2.338 | tag 2.338,0 e x | tag 0,2.338 n y | poly 0,0 -1,0 -1,1.732 | rt -1,0 0,0 -1,1.732 | dot -1,1.732 | name -0.5,-0.374 −1 | tag -1,0.866 w √3 | name -0.156,0.971 2]]",
       "c": "The point is in quadrant II."
      },
      {
       "w": "$\\tan\\theta = -\\sqrt3$ with $x < 0$, $y > 0$, so $\\theta = \\dfrac{2\\pi}{3}$",
       "r": "Choose the angle in quadrant II.",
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
       "k": "Its cosine is negative and sine positive."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is $r$ for the point $(5, -12)$?",
     "opts": [
      {
       "t": "$13$",
       "fb": "$\\sqrt{25 + 144}$.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "That adds the coordinates.",
       "ok": false,
       "y": "Subtracted instead of squaring."
      },
      {
       "t": "$-13$",
       "fb": "With $r > 0$ the radius is positive.",
       "ok": false,
       "y": "Took a sign from the point."
      },
      {
       "t": "$\\sqrt{119}$",
       "fb": "Both squares are added.",
       "ok": false,
       "y": "Subtracted the squares."
      }
     ],
     "sol": [
      {
       "p": "Use the distance from the origin."
      },
      {
       "f": "[[geo auto 230 200 | arr -15.6,0 15.65,0 | arr 0,-15.6 0,15.65 | tag 15.65,0 e x | tag 0,15.65 n y | poly 0,0 5,0 5,-12 | rt 5,0 0,0 5,-12 | dot 5,-12 | tag 2.5,0 n 5 | tag 5,-6 e −12 | tag 2.5,-6 sw r]]",
       "c": "The distance from the origin is the hypotenuse."
      },
      {
       "w": "$\\sqrt{5^2 + (-12)^2} = 13$",
       "r": "Apply the distance formula.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         ""
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "k": "Five, twelve and thirteen form a right triangle."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p13-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The complex number $1 + i$ in polar form is which of these?",
     "opts": [
      {
       "t": "$2\\left(\\cos\\dfrac\\pi4 + i\\sin\\dfrac\\pi4\\right)$",
       "fb": "The modulus is a square root.",
       "ok": false,
       "y": "Forgot the square root."
      },
      {
       "t": "$\\sqrt2\\left(\\cos\\dfrac\\pi4 + i\\sin\\dfrac\\pi4\\right)$",
       "fb": "Modulus $\\sqrt2$ and argument $\\tfrac\\pi4$.",
       "ok": true
      },
      {
       "t": "$\\sqrt2\\left(\\cos\\dfrac\\pi2 + i\\sin\\dfrac\\pi2\\right)$",
       "fb": "That is $\\sqrt2 i$.",
       "ok": false,
       "y": "Took the angle of the imaginary axis."
      },
      {
       "t": "$\\left(\\cos\\dfrac\\pi4 + i\\sin\\dfrac\\pi4\\right)$",
       "fb": "That has modulus one.",
       "ok": false,
       "y": "Left out the modulus."
      }
     ],
     "sol": [
      {
       "p": "Find the modulus and the argument."
      },
      {
       "f": "[[geo auto 230 230 | arr -1.35,0 1.35,0 | arr 0,-1.35 0,1.35 | tag 1.35,0 e Re | tag 0,1.35 n Im | arr 0,0 1,1 | dot 1,1 | tag 1,1 ne 1 + i | dash 1,0 1,1 | ang 0,0 1,0 1,1 θ | tag 0.5,0.5 nw r]]",
       "c": "Let $r$ be the modulus and let $\\theta$ be the argument."
      },
      {
       "w": "$r = \\sqrt2$ and $\\theta = \\dfrac\\pi4$",
       "r": "Read the point $(1, 1)$.",
       "rules": [
        [
         "Complex number in polar form",
         "$a + bi = r(\\cos\\theta + i\\sin\\theta)$ with $r = \\sqrt{a^2 + b^2}$",
         ""
        ]
       ],
       "y": "The point $(a, b)$ in the plane is $r$ away at angle $\\theta$."
      },
      {
       "k": "Expanding gives one plus $i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Convert both ways",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Convert the polar point $\\left(6, -\\dfrac\\pi6\\right)$ to rectangular form.",
       "sol": [
        {
         "p": "Multiply the radius by the cosine and sine."
        },
        {
         "f": "[[plot -6.667 6.667 -5 5 | seg 0,0 5.196,-3 -- | pt 5.196,-3 s (6, −π/6) | guide 5.196,0 5.196,-3 | guide 0,-3 5.196,-3]]",
         "c": "Turn $\\dfrac{\\pi}{6}$ clockwise, then go out $6$."
        },
        {
         "w": "$x = 6\\cos\\left(-\\dfrac\\pi6\\right) = 3\\sqrt3$",
         "r": "Find the horizontal part.",
         "m": "A1"
        },
        {
         "w": "$y = 6\\sin\\left(-\\dfrac\\pi6\\right) = -3$",
         "r": "Find the vertical part.",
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
         "k": "The point sits below the axis, to the right."
        }
       ],
       "ans": "$(3\\sqrt3, -3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Convert $(-4, -4)$ to polar form with $r > 0$ and $0 \\le \\theta < 2\\pi$.",
       "sol": [
        {
         "p": "Find the distance, then the angle in the correct quadrant."
        },
        {
         "w": "$r = \\sqrt{32} = 4\\sqrt2$",
         "r": "Use the distance.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           ""
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "f": "[[geo auto 230 200 | arr -5.2,0 5.25,0 | arr 0,-5.2 0,5.25 | tag 5.25,0 e x | tag 0,5.25 n y | poly 0,0 -4,0 -4,-4 | rt -4,0 0,0 -4,-4 | dot -4,-4 | tag -2,0 n 4 | tag -4,-2 w 4 | tag -2,-2 se r | ang 0,0 -4,0 -4,-4 π/4]]",
         "c": "The point is in quadrant III."
        },
        {
         "w": "Reference angle $\\dfrac\\pi4$ in quadrant III",
         "r": "Read the signs.",
         "m": "A1"
        },
        {
         "w": "$\\left(4\\sqrt2, \\dfrac{5\\pi}{4}\\right)$",
         "r": "Combine them.",
         "m": "A1"
        },
        {
         "k": "Both coordinates of $4\\sqrt2\\left(\\cos\\tfrac{5\\pi}{4}, \\sin\\tfrac{5\\pi}{4}\\right)$ come back as $-4$."
        }
       ],
       "ans": "$\\left(4\\sqrt2, \\dfrac{5\\pi}{4}\\right)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Plot and rename",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Plot the point $\\left(-2, \\dfrac\\pi3\\right)$ and give its rectangular coordinates.",
       "sol": [
        {
         "p": "A negative radius goes the opposite way from the angle."
        },
        {
         "w": "$\\left(-2\\cos\\dfrac\\pi3, -2\\sin\\dfrac\\pi3\\right) = (-1, -\\sqrt3)$",
         "r": "Use the conversion.",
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
         "w": "[[plot -4 4 -3 3 | dots -1,-1.732 | pt -1,-1.732 sw (-1, -√3) | step 1 1]]",
         "r": "Mark the point in quadrant III.",
         "m": "A1"
        },
        {
         "w": "It lies on the ray at $\\dfrac{4\\pi}{3}$",
         "r": "Name the direction.",
         "m": "A1",
         "rules": [
          [
           "Other names for a polar point",
           "$(r, \\theta) = (r, \\theta + 2\\pi n) = (-r, \\theta + \\pi)$",
           ""
          ]
         ],
         "y": "A full turn returns to the same ray, and a negative $r$ points the opposite way."
        },
        {
         "k": "The point is two units from the origin."
        }
       ],
       "ans": "$(-1, -\\sqrt3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Give two other polar names for it, one with $r > 0$.",
       "sol": [
        {
         "p": "Change the radius sign or add a full turn."
        },
        {
         "w": "$\\left(2, \\dfrac{4\\pi}{3}\\right)$",
         "r": "Reverse the radius and add $\\pi$.",
         "m": "A1"
        },
        {
         "w": "$\\left(-2, \\dfrac{7\\pi}{3}\\right)$",
         "r": "Add a full turn.",
         "m": "A1",
         "rules": [
          [
           "Other names for a polar point",
           "$(r, \\theta) = (r, \\theta + 2\\pi n) = (-r, \\theta + \\pi)$",
           ""
          ]
         ],
         "y": "A full turn returns to the same ray, and a negative $r$ points the opposite way."
        },
        {
         "k": "Both lead to the same rectangular point."
        }
       ],
       "ans": "$\\left(2, \\tfrac{4\\pi}{3}\\right)$, $\\left(-2, \\tfrac{7\\pi}{3}\\right)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p13-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Equations in both forms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $r = 4$ and $\\theta = \\dfrac\\pi3$ as rectangular equations.",
       "sol": [
        {
         "p": "Use the conversion relations."
        },
        {
         "f": "[[plot -6.667 6.667 -5 5 | polar 4 ; 0 6.283 | line 1.732,0 | dots 2,3.464]]",
         "c": "The circle is $r = 4$. The line is $\\theta = \\dfrac{\\pi}{3}$."
        },
        {
         "w": "$x^2 + y^2 = 16$",
         "r": "Square the radius.",
         "m": "A1"
        },
        {
         "w": "$y = \\sqrt3\\,x$",
         "r": "The line through the origin with slope $\\tan\\tfrac\\pi3$.",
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
         "k": "The circle has radius four."
        }
       ],
       "ans": "$x^2 + y^2 = 16$; $y = \\sqrt3x$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $r = 6\\cos\\theta$ is a circle and find its centre and radius.",
       "sol": [
        {
         "p": "Multiply by $r$ to make the conversions possible."
        },
        {
         "w": "$r^2 = 6r\\cos\\theta$",
         "r": "Multiply both sides by $r$.",
         "m": "M1"
        },
        {
         "w": "$x^2 + y^2 = 6x$",
         "r": "Replace with $x$ and $y$.",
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
         "w": "$(x - 3)^2 + y^2 = 9$, centre $(3, 0)$, radius $3$",
         "r": "Complete the square.",
         "m": "A1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           ""
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "f": "[[plot -6.667 6.667 -5 5 | polar 6*cos(x) ; 0 3.142 | pt 3,0 s (3, 0)]]",
         "c": "The circle passes through the pole. Its center is on the $x$-axis."
        },
        {
         "k": "The point at $\\theta = 0$ is $(6, 0)$, on the circle."
        }
       ],
       "ans": "Centre $(3, 0)$, radius $3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write the line $x = 2$ in polar form.",
       "sol": [
        {
         "p": "Replace $x$ with $r\\cos\\theta$."
        },
        {
         "f": "[[plot -5.333 5.333 -4 4 | seg 0,0 2,2.75 -- | pt 2,2.75 nw (r, θ) | vd 2 | guide 2,0 2,2.75 | tag 1,0 s 2]]",
         "c": "Every point of the line has the horizontal distance $2$."
        },
        {
         "w": "$r\\cos\\theta = 2$",
         "r": "Put the values in and evaluate.",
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
         "w": "$r = 2\\sec\\theta$",
         "r": "Divide by cosine.",
         "m": "A1"
        },
        {
         "k": "At $\\theta = 0$ the radius is two."
        }
       ],
       "ans": "$r = 2\\sec\\theta$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p13-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Complex numbers",
     "stem": "Let $z = -2 + 2\\sqrt3\\,i$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $z$ in the form $r(\\cos\\theta + i\\sin\\theta)$ with $0 \\le \\theta < 2\\pi$.",
       "sol": [
        {
         "p": "Treat $z$ as the point $(-2, 2\\sqrt3)$."
        },
        {
         "w": "$r = \\sqrt{4 + 12} = 4$",
         "r": "Find the modulus.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 230 230 | arr -4.676,0 4.676,0 | arr 0,-4.676 0,4.676 | tag 4.676,0 e Re | tag 0,4.676 n Im | arr 0,0 -2,3.464 | dot -2,3.464 | tag -2,3.464 nw z | dash -2,0 -2,3.464 | tag -2,1.7 w 2√3 | tag -1,0 s 2 | ang 0,0 -2,3.464 -2,0 π/3]]",
         "c": "The point is in quadrant II, so subtract the reference angle from $\\pi$."
        },
        {
         "w": "$\\theta = \\dfrac{2\\pi}{3}$",
         "r": "Quadrant II with reference $\\tfrac\\pi3$.",
         "m": "A1"
        },
        {
         "w": "$z = 4\\left(\\cos\\dfrac{2\\pi}{3} + i\\sin\\dfrac{2\\pi}{3}\\right)$",
         "r": "Assemble the form.",
         "m": "A1",
         "rules": [
          [
           "Complex number in polar form",
           "$a + bi = r(\\cos\\theta + i\\sin\\theta)$ with $r = \\sqrt{a^2 + b^2}$",
           ""
          ]
         ],
         "y": "The point $(a, b)$ in the plane is $r$ away at angle $\\theta$."
        },
        {
         "k": "Expanding returns the original number."
        }
       ],
       "ans": "$4\\left(\\cos\\tfrac{2\\pi}{3} + i\\sin\\tfrac{2\\pi}{3}\\right)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $-z$ has the same modulus and state its argument.",
       "sol": [
        {
         "p": "Negating moves the point through the origin."
        },
        {
         "w": "$-z = 2 - 2\\sqrt3\\,i$, with modulus $4$",
         "r": "The distance is unchanged.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 230 230 | arr -4.676,0 4.676,0 | arr 0,-4.676 0,4.676 | tag 4.676,0 e Re | tag 0,4.676 n Im | arr 0,0 -2,3.464 | dot -2,3.464 | tag -2,3.464 nw z | arr 0,0 2,-3.464 | dot 2,-3.464 | tag 2,-3.464 se −z]]",
         "c": "$-z$ is half a turn from $z$."
        },
        {
         "w": "Argument $\\dfrac{2\\pi}{3} + \\pi = \\dfrac{5\\pi}{3}$",
         "r": "A half turn.",
         "m": "A1",
         "rules": [
          [
           "Other names for a polar point",
           "$(r, \\theta) = (r, \\theta + 2\\pi n) = (-r, \\theta + \\pi)$",
           ""
          ]
         ],
         "y": "A full turn returns to the same ray, and a negative $r$ points the opposite way."
        },
        {
         "k": "It lies in quadrant IV."
        }
       ],
       "ans": "$4$; $\\dfrac{5\\pi}{3}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the distance between the polar points $\\left(4, \\dfrac{2\\pi}{3}\\right)$ and $\\left(4, \\dfrac{\\pi}{6}\\right)$.",
       "sol": [
        {
         "p": "Convert, or use the angle between the two rays."
        },
        {
         "w": "The angle between the rays is $\\dfrac\\pi2$",
         "r": "Subtract the angles.",
         "m": "M1"
        },
        {
         "f": "[[plot -6.133 6.133 -4.6 4.6 | seg 0,0 -2,3.464 -- | pt -2,3.464 nw (4, 2π/3) | seg 0,0 3.464,2 -- | pt 3.464,2 e (4, π/6) | seg -2,3.464 3.464,2 -- | tag 0.8,2.8 n ?]]",
         "c": "The two rays have length $4$ and meet at a right angle."
        },
        {
         "w": "The distance is $\\sqrt{4^2 + 4^2} = 4\\sqrt2$",
         "r": "A right isosceles triangle.",
         "m": "A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           ""
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "Converting gives $(-2, 2\\sqrt3)$ and $(2\\sqrt3, 2)$, the same distance",
         "r": "Confirm another way.",
         "m": "R1"
        },
        {
         "k": "The answer is less than the diameter eight."
        }
       ],
       "ans": "$4\\sqrt2$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Polar function graphs",
   "skills": "3.14",
   "topic": "Graphing in polar coordinates",
   "uses": [],
   "goal": "Recognise and sketch circles, roses, limaçons, cardioids and spirals from polar equations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p14-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many petals does $r = 2\\cos 3\\theta$ have?",
     "opts": [
      {
       "t": "$3$",
       "fb": "With odd $n$ there are $n$ petals.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "The graph has several loops.",
       "ok": false,
       "y": "Took it for a circle."
      },
      {
       "t": "$2$",
       "fb": "That is the petal length.",
       "ok": false,
       "y": "Read the coefficient in front."
      },
      {
       "t": "$6$",
       "fb": "That is for even $n$.",
       "ok": false,
       "y": "Doubled an odd number."
      }
     ],
     "sol": [
      {
       "p": "Check whether the multiplier of $\\theta$ is odd or even."
      },
      {
       "w": "$n = 3$ is odd, so $3$ petals",
       "r": "Apply the petal count.",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "f": "[[plot -3.2 3.2 -2.4 2.4 | polar 2*cos(3*x) ; 0 3.142]]",
       "c": "The graph is traced once between $0$ and $\\pi$."
      },
      {
       "k": "The petals each have length two."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p14-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which equation gives a cardioid?",
     "opts": [
      {
       "t": "$r = 3\\cos 2\\theta$",
       "fb": "That is a rose.",
       "ok": false,
       "y": "Confused the shapes."
      },
      {
       "t": "$r = 3 + 3\\cos\\theta$",
       "fb": "The constant equals the coefficient.",
       "ok": true
      },
      {
       "t": "$r = 3 + \\cos\\theta$",
       "fb": "That limaçon has no dimple at the pole.",
       "ok": false,
       "y": "Chose unequal values."
      },
      {
       "t": "$r = 1 + 3\\cos\\theta$",
       "fb": "That has an inner loop.",
       "ok": false,
       "y": "Chose a smaller constant."
      }
     ],
     "sol": [
      {
       "p": "A cardioid needs $a = b$."
      },
      {
       "w": "$3 = 3$",
       "r": "Compare the constant and the coefficient.",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "f": "[[plot -6.667 6.667 -5 5 | polar 3+3*cos(x) ; 0 6.283 | pt 6,0 se (6, 0)]]",
       "c": "$r = 3 + 3\\cos\\theta$ has a point at the pole."
      },
      {
       "k": "At $\\theta = \\pi$ the radius falls to zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p14-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to sketch $r = 1 + 2\\sin\\theta$?",
     "opts": [
      {
       "t": "Find the zeros of $1 + 2x$",
       "fb": "The angle is the input.",
       "ok": false,
       "y": "Solved the wrong equation."
      },
      {
       "t": "Tabulate $r$ at the quarter turns",
       "fb": "These fix the main points.",
       "ok": true
      },
      {
       "t": "Convert to $y = 1 + 2x$",
       "fb": "This is not a rectangular equation.",
       "ok": false,
       "y": "Read $\\theta$ as $x$."
      },
      {
       "t": "Draw a circle of radius $3$",
       "fb": "The radius changes with the angle.",
       "ok": false,
       "y": "Treated it as constant."
      }
     ],
     "sol": [
      {
       "p": "Sample the radius at easy angles."
      },
      {
       "w": "$r(0) = 1$, $r\\left(\\dfrac\\pi2\\right) = 3$, $r(\\pi) = 1$, $r\\left(\\dfrac{3\\pi}{2}\\right) = -1$",
       "r": "Evaluate at four angles.",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "f": "[[plot -4.8 4.8 -3.6 3.6 | polar 1+2*sin(x) ; 0 6.283 | pt 1,0 se r = 1 | pt 0,3 ne r = 3 | pt -1,0 sw r = 1]]",
       "c": "The points from the table show the shape. The inner loop is where $r$ is negative."
      },
      {
       "k": "The negative value shows an inner loop."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p14-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which graph shape has the equation $r = 4$?",
     "opts": [
      {
       "t": "A circle of radius $4$ centred at the pole",
       "fb": "Every angle has the same distance.",
       "ok": true
      },
      {
       "t": "A ray at angle $4$",
       "fb": "The angle is free.",
       "ok": false,
       "y": "Mixed up $r$ and $\\theta$."
      },
      {
       "t": "A horizontal line",
       "fb": "A fixed distance is not a fixed height.",
       "ok": false,
       "y": "Read $r$ as $y$."
      },
      {
       "t": "A circle through the pole",
       "fb": "The centre is the pole.",
       "ok": false,
       "y": "Placed the centre elsewhere."
      }
     ],
     "sol": [
      {
       "p": "$r$ is the distance from the pole."
      },
      {
       "w": "Every point is $4$ units away",
       "r": "A constant radius gives a circle.",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "f": "[[plot -6.667 6.667 -5 5 | polar 4 ; 0 6.283]]",
       "c": "A circle with its center at the pole."
      },
      {
       "k": "In rectangular form it reads as a sum of two squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p14-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Where does $r = 2 - 2\\sin\\theta$ pass through the pole?",
     "opts": [
      {
       "t": "$\\theta = \\dfrac{3\\pi}{2}$",
       "fb": "There $r = 4$.",
       "ok": false,
       "y": "Used the wrong extreme."
      },
      {
       "t": "$\\theta = \\pi$",
       "fb": "There $r = 2$.",
       "ok": false,
       "y": "Took a zero of sine."
      },
      {
       "t": "$\\theta = 0$",
       "fb": "There $r = 2$.",
       "ok": false,
       "y": "Took the start angle."
      },
      {
       "t": "$\\theta = \\dfrac\\pi2$",
       "fb": "There $\\sin\\theta = 1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Set the radius to zero."
      },
      {
       "w": "$2 - 2\\sin\\theta = 0$ gives $\\theta = \\dfrac\\pi2$",
       "r": "Solve for the angle.",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "f": "[[plot -6.667 6.667 -5 5 | polar 2-2*sin(x) ; 0 6.283 | dots 0,0]]",
       "c": "The curve comes in to the pole along the upward direction."
      },
      {
       "k": "The radius at $\\tfrac\\pi2$ vanishes."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Table and graph",
     "stem": "Let $r = 2 + 2\\cos\\theta$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Complete $r$ at $\\theta = 0, \\dfrac\\pi2, \\pi, \\dfrac{3\\pi}{2}$ and name the curve.",
       "sol": [
        {
         "p": "Evaluate the cosine at each angle."
        },
        {
         "w": "$4, 2$ at $0$ and $\\dfrac\\pi2$",
         "r": "Evaluate the first two angles.",
         "m": "A1"
        },
        {
         "w": "$0, 2$ at $\\pi$ and $\\dfrac{3\\pi}{2}$",
         "r": "Evaluate the last two angles.",
         "m": "A1"
        },
        {
         "w": "A cardioid",
         "r": "The constant equals the coefficient.",
         "m": "A1",
         "rules": [
          [
           "Polar graph shapes",
           "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
           ""
          ]
         ],
         "y": "The distance from the pole repeats as the angle turns."
        },
        {
         "k": "The radius vanishes at $\\pi$."
        }
       ],
       "ans": "$4, 2, 0, 2$; cardioid"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the curve.",
       "sol": [
        {
         "p": "Plot the four points and use the symmetry."
        },
        {
         "w": "[[plot -2 6 -3 3 | polar 2+2*cos(x) | dots 4,0 0,2 0,0 0,-2 | step 1 1]]",
         "r": "Plot the heart shaped curve.",
         "m": "A1"
        },
        {
         "w": "It is symmetric in the $x$-axis",
         "r": "Cosine is even.",
         "m": "A1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           ""
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "k": "The widest point is $(4, 0)$."
        }
       ],
       "ans": "A cardioid through $(4, 0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A rose",
     "stem": "Let $r = 3\\sin 2\\theta$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the number of petals and their length.",
       "sol": [
        {
         "p": "Read $n$ and the coefficient."
        },
        {
         "f": "[[plot -4.4 4.4 -3.3 3.3 | polar 3*sin(2x) | step 1 1]]",
         "c": "The graph of $r = 3\\sin 2\\theta$."
        },
        {
         "w": "$4$ petals",
         "r": "With even $n$ there are $2n$.",
         "m": "A1"
        },
        {
         "w": "Length $3$",
         "r": "The largest distance.",
         "m": "A1",
         "rules": [
          [
           "Polar graph shapes",
           "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
           ""
          ]
         ],
         "y": "The distance from the pole repeats as the angle turns."
        },
        {
         "k": "The radius is at most three."
        }
       ],
       "ans": "$4$; $3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the angles in $[0, 2\\pi)$ where $r = 3$ or $r = -3$.",
       "sol": [
        {
         "p": "The petal tips are where the sine is $\\pm1$."
        },
        {
         "w": "$2\\theta = \\dfrac\\pi2 + k\\pi$ for a whole number $k$",
         "r": "The sine reaches $\\pm1$.",
         "m": "M1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "w": "$\\theta = \\dfrac\\pi4, \\dfrac{3\\pi}{4}$",
         "r": "Halve the first two values.",
         "m": "A1"
        },
        {
         "w": "$\\theta = \\dfrac{5\\pi}{4}, \\dfrac{7\\pi}{4}$",
         "r": "Halve the next two values.",
         "m": "A1"
        },
        {
         "k": "There are four tips, one per petal."
        }
       ],
       "ans": "$\\tfrac\\pi4, \\tfrac{3\\pi}{4}, \\tfrac{5\\pi}{4}, \\tfrac{7\\pi}{4}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Why is the petal for $\\theta \\in \\left(\\dfrac\\pi2, \\pi\\right)$ drawn in quadrant IV?",
       "sol": [
        {
         "p": "Look at the sign of $r$ on that interval."
        },
        {
         "w": "$\\sin 2\\theta < 0$ there, so $r < 0$",
         "r": "Sine is negative for angles between $\\pi$ and $2\\pi$.",
         "m": "M1"
        },
        {
         "w": "A negative radius points opposite, into quadrant IV",
         "r": "Reverse the ray.",
         "m": "R1",
         "rules": [
          [
           "Other names for a polar point",
           "$(r, \\theta) = (r, \\theta + 2\\pi n) = (-r, \\theta + \\pi)$",
           ""
          ]
         ],
         "y": "A full turn returns to the same ray, and a negative $r$ points the opposite way."
        },
        {
         "k": "At $\\theta = \\tfrac{3\\pi}{4}$ the point is $(2.12, -2.12)$."
        }
       ],
       "ans": "Because $r < 0$ there"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p14-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A limaçon with a loop",
     "stem": "Let $r = 1 - 2\\cos\\theta$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the angles in $[0, 2\\pi)$ where $r = 0$.",
       "sol": [
        {
         "p": "Set the radius to zero and solve."
        },
        {
         "f": "[[plot -4 4 -3 3 | polar 1-2*cos(x) | dots 0,0 | step 1 1]]",
         "c": "The graph of $r = 1 - 2\\cos\\theta$."
        },
        {
         "w": "$\\cos\\theta = \\dfrac12$",
         "r": "Move the terms to isolate the unknown.",
         "m": "M1"
        },
        {
         "w": "$\\theta = \\dfrac\\pi3, \\dfrac{5\\pi}{3}$",
         "r": "Quadrants I and IV.",
         "m": "A1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "k": "Both make the radius vanish."
        }
       ],
       "ans": "$\\dfrac\\pi3$, $\\dfrac{5\\pi}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which angles is $r$ negative, and what does that part of the graph form?",
       "sol": [
        {
         "p": "The radius is negative when cosine is above one half."
        },
        {
         "w": "$-\\dfrac\\pi3 < \\theta < \\dfrac\\pi3$",
         "r": "Solve $\\cos\\theta > \\tfrac12$.",
         "m": "A1"
        },
        {
         "w": "The inner loop",
         "r": "Negative radii draw the small loop.",
         "m": "A1",
         "rules": [
          [
           "Polar graph shapes",
           "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
           ""
          ]
         ],
         "y": "The distance from the pole repeats as the angle turns."
        },
        {
         "k": "At $\\theta = 0$ the radius is $-1$."
        }
       ],
       "ans": "$\\left(-\\dfrac\\pi3, \\dfrac\\pi3\\right)$; the inner loop"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Give the maximum distance from the pole and where it occurs.",
       "sol": [
        {
         "p": "The distance is the size of $r$."
        },
        {
         "w": "$r = 3$ at $\\theta = \\pi$",
         "r": "Cosine equals $-1$.",
         "m": "A1"
        },
        {
         "w": "Point $(-3, 0)$",
         "r": "Convert.",
         "m": "A1",
         "rules": [
          [
           "Distance from the pole",
           "the distance is $|r|$; it grows when $r$ and its change have the same sign",
           ""
          ]
         ],
         "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
        },
        {
         "k": "No other angle gives a larger size."
        }
       ],
       "ans": "$3$ at $\\theta = \\pi$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p3-p14-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Intersections",
     "stem": "Consider $r = 2\\cos\\theta$ and $r = 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name both graphs.",
       "sol": [
        {
         "p": "Compare with the standard shapes."
        },
        {
         "w": "$r = 2\\cos\\theta$ is a circle through the pole, centre $(1, 0)$",
         "r": "Multiply by $r$ and complete the square.",
         "m": "A1"
        },
        {
         "w": "$r = 1$ is a circle of radius $1$ about the pole",
         "r": "Constant radius.",
         "m": "A1",
         "rules": [
          [
           "Polar graph shapes",
           "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
           ""
          ]
         ],
         "y": "The distance from the pole repeats as the angle turns."
        },
        {
         "k": "The first circle passes through $(2, 0)$."
        }
       ],
       "ans": "Two circles of radius $1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the intersection points.",
       "sol": [
        {
         "p": "Set the radii equal and check the pole separately."
        },
        {
         "w": "$2\\cos\\theta = 1$, so $\\theta = \\pm\\dfrac\\pi3$",
         "r": "Solve for the angle.",
         "m": "M1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "w": "$\\left(1, \\dfrac\\pi3\\right)$ and $\\left(1, -\\dfrac\\pi3\\right)$",
         "r": "Give polar coordinates.",
         "m": "A1"
        },
        {
         "w": "In rectangular form $\\left(\\dfrac12, \\pm\\dfrac{\\sqrt3}{2}\\right)$",
         "r": "Convert.",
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
         "k": "Each point is one unit from both centres."
        }
       ],
       "ans": "$\\left(\\tfrac12, \\pm\\tfrac{\\sqrt3}{2}\\right)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch both curves and shade the region inside both.",
       "sol": [
        {
         "p": "Draw the two circles and keep the overlap."
        },
        {
         "w": "[[plot -3 3 -2.25 2.25 | polar 1 | polar 2*cos(x) | dots 0.5,0.866 0.5,-0.866 | step 1 1]]",
         "r": "Draw both circles and mark the crossings.",
         "m": "M1"
        },
        {
         "w": "The overlap is the lens between the two points",
         "r": "Describe the region.",
         "m": "A1",
         "rules": [
          [
           "Polar graph shapes",
           "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
           ""
          ]
         ],
         "y": "The distance from the pole repeats as the angle turns."
        },
        {
         "k": "The lens is symmetric in the $x$-axis."
        }
       ],
       "ans": "The lens between $\\left(\\tfrac12, \\pm\\tfrac{\\sqrt3}{2}\\right)$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 15,
   "title": "Rates of change in polar functions",
   "skills": "3.15",
   "topic": "Distance and rate in polar graphs",
   "uses": [],
   "goal": "Say when a polar curve is moving toward or away from the pole, find extrema and use average rates.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p3-p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $r = f(\\theta)$ with $r > 0$ and $r$ increasing on an interval, the point is",
     "opts": [
      {
       "t": "moving toward the pole",
       "fb": "A rising positive radius goes out.",
       "ok": false,
       "y": "Reversed the direction."
      },
      {
       "t": "rotating clockwise",
       "fb": "The angle still increases.",
       "ok": false,
       "y": "Confused $r$ with $\\theta$."
      },
      {
       "t": "staying the same distance",
       "fb": "The radius changes.",
       "ok": false,
       "y": "Ignored the increase."
      },
      {
       "t": "moving away from the pole",
       "fb": "The distance is $|r| = r$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the sign of $r$ with its trend."
      },
      {
       "w": "Positive and increasing means $|r|$ grows",
       "r": "Read the distance as $|r|$.",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "k": "For example $r$ rising from one to two doubles the distance."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "If $r < 0$ and $r$ is increasing on an interval, the distance from the pole is",
     "opts": [
      {
       "t": "zero",
       "fb": "It is not at the pole.",
       "ok": false,
       "y": "Treated negative as zero."
      },
      {
       "t": "increasing",
       "fb": "A negative radius rising moves closer.",
       "ok": false,
       "y": "Read the increase of $r$ as distance."
      },
      {
       "t": "decreasing",
       "fb": "$|r|$ shrinks as $r$ climbs toward $0$.",
       "ok": true
      },
      {
       "t": "constant",
       "fb": "The radius is changing.",
       "ok": false,
       "y": "Ignored the trend."
      }
     ],
     "sol": [
      {
       "p": "Distance is the size of $r$."
      },
      {
       "w": "From $-5$ to $-2$, $|r|$ falls from $5$ to $2$",
       "r": "Test with numbers.",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "k": "The absolute values go from five down to two."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p15-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $r = 2 + 4\\cos\\theta$, the distance from the pole is decreasing at $\\theta = \\dfrac\\pi3$ because",
     "opts": [
      {
       "t": "$r < 0$ and $r$ is increasing",
       "fb": "At $\\tfrac\\pi3$ the value is $4$.",
       "ok": false,
       "y": "Took the wrong sign of $r$."
      },
      {
       "t": "$r > 0$ and $r$ is increasing",
       "fb": "Cosine decreases on $(0, \\pi)$.",
       "ok": false,
       "y": "Missed the trend."
      },
      {
       "t": "$r = 0$ there",
       "fb": "The value is $4$.",
       "ok": false,
       "y": "Confused with a zero."
      },
      {
       "t": "$r > 0$ and $r$ is decreasing",
       "fb": "Cosine falls there.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the sign of $r$ and the trend of $r$."
      },
      {
       "f": "[[plot -6.667 6.667 -5 5 | polar 2+4*cos(x) ; 0 6.283 | pt 2,3.464 ne θ = π/3 | seg 0,0 2,3.464 --]]",
       "c": "As the ray turns past $\\dfrac{\\pi}{3}$, the point comes closer to the pole."
      },
      {
       "w": "$r\\left(\\dfrac\\pi3\\right) = 4$, and $\\cos\\theta$ is decreasing",
       "r": "Check both.",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "k": "At $\\tfrac\\pi4$ the value is larger than at $\\tfrac\\pi3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p15-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The function $r = f(\\theta)$ changes from increasing to decreasing at $\\theta = c$ with $f(c) > 0$. Then at $c$ the point is",
     "opts": [
      {
       "t": "at a relative minimum distance",
       "fb": "The radius stops growing and shrinks.",
       "ok": false,
       "y": "Reversed the extremum."
      },
      {
       "t": "at a relative maximum distance from the pole",
       "fb": "$r$ peaks while positive.",
       "ok": true
      },
      {
       "t": "on the $x$-axis",
       "fb": "The angle does not say so.",
       "ok": false,
       "y": "Used the angle wrongly."
      },
      {
       "t": "at the pole",
       "fb": "$r$ is positive.",
       "ok": false,
       "y": "Took the peak for a zero."
      }
     ],
     "sol": [
      {
       "p": "A peak of positive $r$ is a farthest point nearby."
      },
      {
       "w": "$|r| = r$ has a relative maximum",
       "r": "Link $r$ to distance.",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "k": "On both sides the radius is smaller."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p15-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The average rate of change of $r = 1 + 2\\sin\\theta$ on $\\left[0, \\dfrac\\pi2\\right]$ is",
     "opts": [
      {
       "t": "$\\dfrac\\pi4$",
       "fb": "The fraction is inverted.",
       "ok": false,
       "y": "Took the reciprocal."
      },
      {
       "t": "$2$",
       "fb": "That is the change in $r$.",
       "ok": false,
       "y": "Did not divide by the change in angle."
      },
      {
       "t": "$\\dfrac4\\pi$",
       "fb": "$\\dfrac{3 - 1}{\\pi/2}$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{2}{\\pi}$",
       "fb": "The change in $r$ is $2$.",
       "ok": false,
       "y": "Divided the wrong change."
      }
     ],
     "sol": [
      {
       "p": "Change in $r$ over change in $\\theta$."
      },
      {
       "f": "[[plot -4.8 4.8 -3.6 3.6 | polar 1+2*sin(x) ; 0 1.571 | pt 1,0 se r = 1 | pt 0,3 ne r = 3 | polard 1+2*sin(x) ; 1.5708 6.2832]]",
       "c": "The solid part goes from $\\theta = 0$ to $\\theta = \\dfrac{\\pi}{2}$."
      },
      {
       "w": "$\\dfrac{3 - 1}{\\pi/2} = \\dfrac4\\pi$",
       "r": "Divide the changes.",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 0$, $q = \\tfrac\\pi2$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The radius goes from one to three."
      }
     ],
     "marks": 1
    },
    {
     "id": "p3-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Average rate",
     "stem": "Let $r = 3 + 2\\sin\\theta$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the average rate of change of $r$ on $\\left[0, \\dfrac\\pi2\\right]$.",
       "sol": [
        {
         "p": "Evaluate at both ends."
        },
        {
         "w": "$r(0) = 3$ and $r\\left(\\dfrac\\pi2\\right) = 5$",
         "r": "Compute the radii.",
         "m": "M1"
        },
        {
         "f": "[[plot -7.467 7.467 -5.6 5.6 | polar 3+2*sin(x) ; 0 1.571 | pt 3,0 se r = 3 | pt 0,5 ne r = 5 | polard 3+2*sin(x) ; 1.5708 6.2832]]",
         "c": "The solid part goes from $\\theta = 0$ to $\\theta = \\dfrac{\\pi}{2}$."
        },
        {
         "w": "$\\dfrac{2}{\\pi/2} = \\dfrac4\\pi$",
         "r": "Change in $r$ per radian.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = \\tfrac\\pi2$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "k": "The radius grows by two over a quarter turn."
        }
       ],
       "ans": "$\\dfrac4\\pi$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use it to estimate $r\\left(\\dfrac\\pi4\\right)$ and compare with the exact value.",
       "sol": [
        {
         "p": "Add the rate times the change in angle to the start."
        },
        {
         "w": "Estimate $3 + \\dfrac4\\pi\\cdot\\dfrac\\pi4 = 4$",
         "r": "Linear estimate.",
         "m": "M1"
        },
        {
         "w": "Exact $3 + \\sqrt2 \\approx 4.41$, higher than the estimate",
         "r": "Evaluate directly.",
         "m": "A1"
        },
        {
         "k": "The graph of sine bends above its chord here."
        }
       ],
       "ans": "$4$; exact $4.41$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p3-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Moving toward or away",
     "stem": "Let $r = 1 + 2\\cos\\theta$ for $0 \\le \\theta \\le \\pi$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find where $r > 0$, $r = 0$ and $r < 0$.",
       "sol": [
        {
         "p": "Solve for the zero first."
        },
        {
         "f": "[[plot -0.3 3.6 -2 4 | fn 1+2*cos(x) ; 0 3.1416 | dots 2.0944,0 | xl θ | yl r | pix 3 | step 1 1]]",
         "c": "This graph shows $r$ against $\\theta$. Find where it crosses the axis."
        },
        {
         "w": "$r = 0$ at $\\theta = \\dfrac{2\\pi}{3}$",
         "r": "Cosine equals $-\\tfrac12$.",
         "m": "M1",
         "rules": [
          [
           "General solutions",
           "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
           ""
          ]
         ],
         "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
        },
        {
         "w": "$r > 0$ on $\\left[0, \\dfrac{2\\pi}{3}\\right)$",
         "r": "Test a value.",
         "m": "A1"
        },
        {
         "w": "$r < 0$ on $\\left(\\dfrac{2\\pi}{3}, \\pi\\right]$",
         "r": "Test $\\theta = \\pi$.",
         "m": "A1"
        },
        {
         "k": "At the start the radius is three and at the end $-1$."
        }
       ],
       "ans": "zero at $\\tfrac{2\\pi}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "On which intervals is the point moving away from the pole?",
       "sol": [
        {
         "p": "Combine the sign of $r$ with its trend."
        },
        {
         "w": "$r$ decreases on the whole interval",
         "r": "Cosine falls on $(0, \\pi)$.",
         "m": "M1"
        },
        {
         "f": "[[plot -3.6 3.6 -2.7 2.7 | polar 1+2*cos(x) ; 2.094 3.142 | pt 3,0 se start | polard 1+2*cos(x) ; 0 2.0944]]",
         "c": "Dashed: $r > 0$, moving in. Solid: $r < 0$, moving out on the opposite side."
        },
        {
         "w": "Away only where $r < 0$: $\\left(\\dfrac{2\\pi}{3}, \\pi\\right)$",
         "r": "A falling negative radius grows in size.",
         "m": "A1",
         "rules": [
          [
           "Distance from the pole",
           "the distance is $|r|$; it grows when $r$ and its change have the same sign",
           ""
          ]
         ],
         "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
        },
        {
         "k": "The distance goes from zero up to one there."
        }
       ],
       "ans": "$\\left(\\dfrac{2\\pi}{3}, \\pi\\right)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the average rate of change of $r$ on $\\left[\\dfrac{2\\pi}{3}, \\pi\\right]$ and interpret it.",
       "sol": [
        {
         "p": "Use the two end radii."
        },
        {
         "w": "$\\dfrac{-1 - 0}{\\pi/3} = -\\dfrac3\\pi$",
         "r": "Change over change.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = \\tfrac{2\\pi}{3}$, $q = \\pi$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "The radius falls about $0.95$ units per radian while the distance grows",
         "r": "State the meaning.",
         "m": "R1"
        },
        {
         "k": "A third of $\\pi$ is just over one radian."
        }
       ],
       "ans": "$-\\dfrac3\\pi$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p3-p15-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Extreme points",
     "stem": "Let $r = 4 - 3\\sin\\theta$ for $0 \\le \\theta \\le 2\\pi$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the largest and smallest distance from the pole.",
       "sol": [
        {
         "p": "$r$ is always positive, so distance equals $r$."
        },
        {
         "f": "[[plot -10.667 10.667 -8 8 | polar 4-3*sin(x) ; 0 6.283 | pt 0,1 ne r = 1 | pt 0,-7 se r = 7]]",
         "c": "The curve is closest at the top and farthest at the bottom."
        },
        {
         "w": "Smallest $r = 1$ at $\\theta = \\dfrac\\pi2$",
         "r": "Sine is one.",
         "m": "A1"
        },
        {
         "w": "Largest $r = 7$ at $\\theta = \\dfrac{3\\pi}{2}$",
         "r": "Sine is $-1$.",
         "m": "A1"
        },
        {
         "w": "Since $-1 \\le \\sin\\theta \\le 1$, $r$ is never zero or negative",
         "r": "Justify using the range of sine.",
         "m": "R1",
         "rules": [
          [
           "Distance from the pole",
           "the distance is $|r|$; it grows when $r$ and its change have the same sign",
           ""
          ]
         ],
         "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
        },
        {
         "k": "The two values are three above and below four."
        }
       ],
       "ans": "$1$ and $7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Where is the distance increasing?",
       "sol": [
        {
         "p": "The distance rises where sine falls."
        },
        {
         "f": "[[plot -10.667 10.667 -8 8 | polar 4-3*sin(x) ; 1.571 4.712 | pt 0,1 ne θ = π/2 | pt 0,-7 se θ = 3π/2 | polard 4-3*sin(x) ; 4.7124 7.854]]",
         "c": "On the solid part the curve moves away from the pole."
        },
        {
         "w": "$r$ increases where $\\sin\\theta$ decreases",
         "r": "The minus sign reverses the trend.",
         "m": "M1"
        },
        {
         "w": "$\\left(\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right)$",
         "r": "The falling part of sine.",
         "m": "A1",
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
         "k": "From $\\tfrac\\pi2$ to $\\tfrac{3\\pi}{2}$ the radius climbs from one to seven."
        }
       ],
       "ans": "$\\left(\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p3-p15-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A spiral and a rose",
     "stem": "Let $p(\\theta) = \\dfrac{\\theta}{2}$ and $q(\\theta) = 2\\cos 2\\theta$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the distance from the pole on the graph of $p$ for $\\theta > 0$.",
       "sol": [
        {
         "p": "The radius grows steadily with the angle."
        },
        {
         "f": "[[plot -9.333 9.333 -7 7 | polar x/2 ; 0 12.566 | pt 3.142,0 se π | pt 6.283,0 se 2π]]",
         "c": "Two turns of the spiral. The labels show the distance after each turn."
        },
        {
         "w": "The distance $\\dfrac{\\theta}{2}$ always increases",
         "r": "Positive and increasing.",
         "m": "A1"
        },
        {
         "w": "Each full turn moves $\\pi$ farther out",
         "r": "Add $2\\pi$ to the angle.",
         "m": "A1",
         "rules": [
          [
           "Distance from the pole",
           "the distance is $|r|$; it grows when $r$ and its change have the same sign",
           ""
          ]
         ],
         "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
        },
        {
         "k": "After one turn the radius is $\\pi$."
        }
       ],
       "ans": "Increasing by $\\pi$ each turn"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "On $\\left[0, \\dfrac\\pi2\\right]$ find where $q = 0$ and where the distance for $q$ is increasing.",
       "sol": [
        {
         "p": "Track the sign and trend of $2\\cos 2\\theta$."
        },
        {
         "w": "$q = 0$ at $\\theta = \\dfrac\\pi4$",
         "r": "Cosine of $\\tfrac\\pi2$.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.2 1.9 -3 3 | fn 2*cos(2*x) ; 0 1.5708 | dots 0.7854,0 | xl θ | yl r | pix 4 | step 1 1]]",
         "c": "This graph shows $r$ against $\\theta$. The distance is the size of $r$."
        },
        {
         "w": "$q$ decreases from $2$ to $-2$ on the interval",
         "r": "Cosine falls on $(0, \\pi)$.",
         "m": "A1"
        },
        {
         "w": "Distance increases on $\\left(\\dfrac\\pi4, \\dfrac\\pi2\\right)$",
         "r": "Negative and falling.",
         "m": "A1",
         "rules": [
          [
           "Distance from the pole",
           "the distance is $|r|$; it grows when $r$ and its change have the same sign",
           ""
          ]
         ],
         "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
        },
        {
         "k": "The distance at $\\tfrac\\pi2$ is two again."
        }
       ],
       "ans": "$\\left(\\dfrac\\pi4, \\dfrac\\pi2\\right)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Using a calculator, find the first $\\theta > 0$ where $p(\\theta) = q(\\theta)$ and give the point in rectangular form.",
       "sol": [
        {
         "p": "Solve the equation numerically."
        },
        {
         "w": "Graph $y = \\dfrac x2$ and $y = 2\\cos 2x$",
         "r": "Set up the intersection.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.2 1.9 -3 3 | fn x/2 | fd 2*cos(2*x) ; 0 1.8 | pt 0.698,0.349 ne (?, ?) | xl θ | yl r | step 0.5 1]]",
         "c": "Solid: $p$. Dashed: $q$. They meet once here."
        },
        {
         "w": "$\\theta \\approx 0.698$, $r \\approx 0.349$",
         "r": "Read the crossing.",
         "m": "A1"
        },
        {
         "w": "$(x, y) = (r\\cos\\theta, r\\sin\\theta) \\approx (0.267, 0.224)$",
         "r": "Convert.",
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
         "k": "Both formulas give about $0.349$ at that angle."
        }
       ],
       "ans": "$\\theta \\approx 0.698$; $(0.267, 0.224)$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "p3-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A function $g$ has period $7$ and $g(3) = -4$. Which value must also equal $-4$?",
   "opts": [
    {
     "t": "$g(24)$",
     "fb": "$24 = 3 + 3 \\cdot 7$.",
     "ok": true
    },
    {
     "t": "$g(10.5)$",
     "fb": "That is not a whole number of periods away.",
     "ok": false,
     "y": "Added one and a half periods."
    },
    {
     "t": "$g(-3)$",
     "fb": "Reflection is not repetition.",
     "ok": false,
     "y": "Changed the sign of the input."
    },
    {
     "t": "$g(21)$",
     "fb": "That reduces to $g(0)$.",
     "ok": false,
     "y": "Used a multiple of the period as the input."
    }
   ],
   "sol": [
    {
     "p": "Look for an input that differs from $3$ by whole periods."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 0.429,-0.15 0.429,0.15 | seg 0.857,-0.15 0.857,0.15 | seg 1.286,-0.15 1.286,0.15 | seg 1.714,-0.15 1.714,0.15 | name 1.714,-0.65 4 | seg 2.143,-0.15 2.143,0.15 | seg 2.571,-0.15 2.571,0.15 | seg 3,-0.15 3,0.15 | seg 3.429,-0.15 3.429,0.15 | name 3.429,-0.65 8 | seg 3.857,-0.15 3.857,0.15 | seg 4.286,-0.15 4.286,0.15 | seg 4.714,-0.15 4.714,0.15 | seg 5.143,-0.15 5.143,0.15 | name 5.143,-0.65 12 | seg 5.571,-0.15 5.571,0.15 | seg 6,-0.15 6,0.15 | seg 6.429,-0.15 6.429,0.15 | seg 6.857,-0.15 6.857,0.15 | name 6.857,-0.65 16 | seg 7.286,-0.15 7.286,0.15 | seg 7.714,-0.15 7.714,0.15 | seg 8.143,-0.15 8.143,0.15 | seg 8.571,-0.15 8.571,0.15 | name 8.571,-0.65 20 | seg 9,-0.15 9,0.15 | seg 9.429,-0.15 9.429,0.15 | seg 9.857,-0.15 9.857,0.15 | seg 10.286,-0.15 10.286,0.15 | name 10.286,-0.65 24 | seg 10.714,-0.15 10.714,0.15 | seg 11.143,-0.15 11.143,0.15 | seg 11.571,-0.15 11.571,0.15 | seg 12,-0.15 12,0.15 | name 12,-0.65 28 | arr 1.286,0.75 4.286,0.75 | name 2.786,1.25 +7 | arr 4.286,1.9 7.286,1.9 | name 5.786,2.4 +7 | dash 4.286,0.75 4.286,1.9 | arr 7.286,3.05 10.286,3.05 | name 8.786,3.55 +7 | dash 7.286,1.9 7.286,3.05 | dot 1.286,0 | dot 10.286,0]]",
     "c": "Whole periods lead from $3$ to $24$."
    },
    {
     "w": "$24 - 3 = 21 = 3 \\cdot 7$",
     "r": "Count the periods.",
     "rules": [
      [
       "Periodic function",
       "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
       ""
      ]
     ],
     "y": "The outputs repeat in the same order after every $p$ units."
    },
    {
     "k": "Twenty-four less three periods lands on three."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "An arc of length $15$ cm on a circle subtends a central angle of $2.5$ radians. What is the radius?",
   "opts": [
    {
     "t": "$\\dfrac16$ cm",
     "fb": "The fraction is upside down.",
     "ok": false,
     "y": "Divided the angle by the arc."
    },
    {
     "t": "$37.5$ cm",
     "fb": "That multiplies the two.",
     "ok": false,
     "y": "Multiplied length by angle."
    },
    {
     "t": "$6$ cm",
     "fb": "Arc length divided by the angle.",
     "ok": true
    },
    {
     "t": "$12.5$ cm",
     "fb": "That subtracts.",
     "ok": false,
     "y": "Took a difference."
    }
   ],
   "sol": [
    {
     "p": "Radians count radii along the arc."
    },
    {
     "f": "[[geo auto 220 200 | poly 0,0 6,0 5.986,0.416 5.942,0.831 5.87,1.241 5.77,1.645 5.642,2.042 5.487,2.428 5.305,2.803 5.098,3.164 4.866,3.511 4.61,3.84 4.333,4.15 4.034,4.441 3.717,4.71 3.381,4.957 3.029,5.179 2.662,5.377 2.282,5.549 1.892,5.694 1.492,5.811 1.085,5.901 0.673,5.962 0.258,5.994 -0.159,5.998 -0.574,5.972 -0.987,5.918 -1.396,5.835 -1.797,5.725 -2.19,5.586 -2.572,5.421 -2.942,5.229 -3.298,5.012 -3.638,4.771 -3.96,4.507 -4.263,4.222 -4.546,3.916 -4.807,3.591 | side 6,0 0,0 ? | tag 1.892,5.694 ne 15 cm | ang 0,0 6,0 -4.807,3.591 2.5]]",
     "c": "The arc is $2.5$ times as long as the radius."
    },
    {
     "w": "Radius $= \\dfrac{15}{2.5} = 6$",
     "r": "Divide the length by the angle.",
     "rules": [
      [
       "Radian measure",
       "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
       ""
      ]
     ],
     "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
    },
    {
     "k": "Two and a half radii make fifteen."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is $\\cos\\dfrac{7\\pi}{6}$?",
   "opts": [
    {
     "t": "$\\dfrac12$",
     "fb": "Both the value and sign differ.",
     "ok": false,
     "y": "Used the sine and lost the sign."
    },
    {
     "t": "$-\\dfrac{\\sqrt3}{2}$",
     "fb": "Reference $\\dfrac\\pi6$ in quadrant III.",
     "ok": true
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "Cosine is negative there.",
     "ok": false,
     "y": "Dropped the sign."
    },
    {
     "t": "$-\\dfrac12$",
     "fb": "That is the sine.",
     "ok": false,
     "y": "Read the other coordinate."
    }
   ],
   "sol": [
    {
     "p": "Find the reference angle and the quadrant."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw 7π/6 | dash -0.866,-0.5 -0.866,0 | ang 0,0 -1,0 -0.866,-0.5 π/6]]",
     "c": "The $x$-coordinate is negative."
    },
    {
     "w": "$\\cos\\dfrac{7\\pi}{6} = -\\cos\\dfrac\\pi6$",
     "r": "Quadrant III changes the sign.",
     "rules": [
      [
       "Reference angle",
       "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
       ""
      ]
     ],
     "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
    },
    {
     "k": "The point lies left of and below the origin."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which interval shows $y = \\cos x$ both negative and increasing?",
   "opts": [
    {
     "t": "$\\left(0, \\dfrac\\pi2\\right)$",
     "fb": "It is positive and falling.",
     "ok": false,
     "y": "Took the first quarter."
    },
    {
     "t": "$\\left(\\dfrac\\pi2, \\pi\\right)$",
     "fb": "It is falling there.",
     "ok": false,
     "y": "Chose negative but decreasing."
    },
    {
     "t": "$\\left(\\pi, \\dfrac{3\\pi}{2}\\right)$",
     "fb": "Below the axis and climbing.",
     "ok": true
    },
    {
     "t": "$\\left(\\dfrac{3\\pi}{2}, 2\\pi\\right)$",
     "fb": "It is positive there.",
     "ok": false,
     "y": "Chose increasing but positive."
    }
   ],
   "sol": [
    {
     "p": "Test sign and direction separately."
    },
    {
     "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 3.141592653589793 4.71238898038469 | fd cos(x) ; 0 6.2832 | dots 3.1416,-1 4.7124,0 | pix 2 | step 1 1]]",
     "c": "The solid part is below the axis and goes up."
    },
    {
     "w": "After $\\pi$ cosine climbs but stays below zero until $\\dfrac{3\\pi}{2}$",
     "r": "Combine both conditions.",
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
     "k": "At $\\tfrac{5\\pi}{4}$ the value is about $-0.71$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "For $y = -2.5\\cos\\left(\\dfrac{\\pi x}{5}\\right) + 4$, what are the maximum value and period?",
   "opts": [
    {
     "t": "$6.5$ and $10$",
     "fb": "$4 + 2.5$ and $\\dfrac{2\\pi}{\\pi/5}$.",
     "ok": true
    },
    {
     "t": "$6.5$ and $5$",
     "fb": "The period is $\\dfrac{2\\pi}{\\pi/5}$.",
     "ok": false,
     "y": "Took the denominator as the period."
    },
    {
     "t": "$4$ and $\\dfrac\\pi5$",
     "fb": "Those are the midline and coefficient.",
     "ok": false,
     "y": "Read constants directly."
    },
    {
     "t": "$1.5$ and $10$",
     "fb": "That is the minimum.",
     "ok": false,
     "y": "Used the signed amplitude."
    }
   ],
   "sol": [
    {
     "p": "The amplitude is the size of the coefficient."
    },
    {
     "f": "[[plot -1 11.5 -1 8 | fn 4-2.5*cos(0.62832*x) ; 0 11 | ha 4 | dots 0,1.5 10,1.5 | pt 5,6.5 n maximum | step 1 1]]",
     "c": "The wave starts at a minimum, because the cosine is turned upside down."
    },
    {
     "w": "$4 + 2.5 = 6.5$ and $\\dfrac{2\\pi}{\\pi/5} = 10$",
     "r": "Read each feature.",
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
     "k": "At $x = 5$ the cosine is $-1$ and the value is $6.5$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation is $y = \\cos x$ shifted $\\dfrac\\pi6$ to the right and reflected in the $x$-axis?",
   "opts": [
    {
     "t": "$y = -\\cos x - \\dfrac\\pi6$",
     "fb": "That moves down.",
     "ok": false,
     "y": "Shifted the output."
    },
    {
     "t": "$y = -\\cos\\left(x + \\dfrac\\pi6\\right)$",
     "fb": "That moves left.",
     "ok": false,
     "y": "Reversed the shift."
    },
    {
     "t": "$y = -\\cos\\left(x - \\dfrac\\pi6\\right)$",
     "fb": "Minus inside moves right, minus outside reflects.",
     "ok": true
    },
    {
     "t": "$y = \\cos\\left(-x - \\dfrac\\pi6\\right)$",
     "fb": "That reflects the input.",
     "ok": false,
     "y": "Put the minus inside."
    }
   ],
   "sol": [
    {
     "p": "Apply the shift inside and the reflection outside."
    },
    {
     "w": "$y = -\\cos\\left(x - \\dfrac\\pi6\\right)$",
     "r": "Combine both changes.",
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
     "f": "[[plot -0.5 6.8 -1.5 1.5 | fn -cos(x-0.5236) ; 0 6.2832 | fd cos(x) ; 0 6.2832 | pix 6 | step 2 1]]",
     "c": "Dashed: $y = \\cos x$. Solid: the shifted and reflected wave."
    },
    {
     "k": "At $x = \\tfrac\\pi6$ the value is $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A buoy rises and falls between $1.2$ m and $3.0$ m every $6$ seconds, starting at its lowest point. Which model fits?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$h = -0.9\\cos\\left(\\dfrac{\\pi t}{3}\\right) + 2.1$",
     "fb": "Low at $t = 0$, period $6$.",
     "ok": true
    },
    {
     "t": "$h = -1.8\\cos\\left(\\dfrac{\\pi t}{3}\\right) + 2.1$",
     "fb": "The amplitude is half the range.",
     "ok": false,
     "y": "Used the full range."
    },
    {
     "t": "$h = -0.9\\cos(6t) + 2.1$",
     "fb": "That period is $\\dfrac\\pi3$.",
     "ok": false,
     "y": "Put the period inside."
    },
    {
     "t": "$h = 0.9\\cos\\left(\\dfrac{\\pi t}{3}\\right) + 2.1$",
     "fb": "That starts high.",
     "ok": false,
     "y": "Ignored the starting point."
    }
   ],
   "sol": [
    {
     "p": "Fit the start, amplitude, midline and period."
    },
    {
     "f": "[[plot 0 8 0 3.6 | fn 2.1-0.9cos(1.0472x) ; 0 8 | ha 2.1 | pt 0,1.2 e (0, 1.2) | pt 3,3 n (3, 3) | tag 5.6,2.5 n h = −a cos(b t) + d | xl t (s) | yl h (m)]]",
     "c": "The dashed line is halfway between the lowest and highest points. The graph starts low."
    },
    {
     "w": "Amplitude $0.9$, midline $2.1$, $b = \\dfrac\\pi3$",
     "r": "Read the features. Let $b$ be the number that sets the period, $\\frac{2\\pi}{b} = 6$.",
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
     "k": "The model gives $1.2$ at the start and $3$ after three seconds."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "p3-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the period of $y = 4\\tan\\left(\\dfrac{\\pi x}{6}\\right)$?",
   "opts": [
    {
     "t": "$12$",
     "fb": "That uses $2\\pi$.",
     "ok": false,
     "y": "Used the sine period."
    },
    {
     "t": "$6$",
     "fb": "$\\pi$ divided by $\\dfrac\\pi6$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "Half the true value.",
     "ok": false,
     "y": "Halved the period."
    },
    {
     "t": "$\\dfrac\\pi6$",
     "fb": "That is the coefficient.",
     "ok": false,
     "y": "Read the inner number."
    }
   ],
   "sol": [
    {
     "p": "Tangent has base period $\\pi$."
    },
    {
     "w": "$\\dfrac{\\pi}{\\pi/6} = 6$",
     "r": "Divide $\\pi$ by the coefficient.",
     "rules": [
      [
       "Tangent function",
       "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
       ""
      ]
     ],
     "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
    },
    {
     "f": "[[plot -4 10 -12 12 | fn 4*tan(0.5235988*x) ; -4 -3.616 | fn 4*tan(0.5235988*x) ; -2.384 2.384 | fn 4*tan(0.5235988*x) ; 3.616 8.384 | fn 4*tan(0.5235988*x) ; 9.616 10 | vd -3 | vd 3 | vd 9 | arr -3,10 3,10 | arr 3,10 -3,10 | tag 1.2,10 n period | step 1 4]]",
     "c": "The branches repeat every $6$."
    },
    {
     "k": "Inputs six apart differ by one half turn."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is $\\arccos\\left(-\\dfrac{\\sqrt3}{2}\\right)$?",
   "opts": [
    {
     "t": "$\\dfrac{5\\pi}{6}$",
     "fb": "In $[0, \\pi]$ with that cosine.",
     "ok": true
    },
    {
     "t": "$-\\dfrac\\pi6$",
     "fb": "Arccosine is not negative.",
     "ok": false,
     "y": "Used the arcsine range."
    },
    {
     "t": "$\\dfrac{7\\pi}{6}$",
     "fb": "It exceeds $\\pi$.",
     "ok": false,
     "y": "Chose quadrant III."
    },
    {
     "t": "$\\dfrac\\pi6$",
     "fb": "That cosine is positive.",
     "ok": false,
     "y": "Ignored the sign."
    }
   ],
   "sol": [
    {
     "p": "Arccosine answers lie between $0$ and $\\pi$."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw ? | dash -0.866,0.5 -0.866,0 | ang 0,0 -0.866,0.5 -1,0 π/6]]",
     "c": "Arccos gives the angle in the top half."
    },
    {
     "w": "$\\cos\\dfrac{5\\pi}{6} = -\\dfrac{\\sqrt3}{2}$",
     "r": "Find the matching angle.",
     "rules": [
      [
       "Inverse trig ranges",
       "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
       ""
      ]
     ],
     "y": "Each function is restricted to a piece where it takes every value only once."
    },
    {
     "k": "The angle is past a quarter turn, where cosine is negative."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m10",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "How many solutions does $2\\cos^2 x = \\cos x$ have on $[0, 2\\pi)$?",
   "opts": [
    {
     "t": "$3$",
     "fb": "Each value gives two angles.",
     "ok": false,
     "y": "Counted one value once."
    },
    {
     "t": "$2$",
     "fb": "Dividing by $\\cos x$ loses solutions.",
     "ok": false,
     "y": "Cancelled a factor."
    },
    {
     "t": "$1$",
     "fb": "Factoring gives two equations.",
     "ok": false,
     "y": "Solved one only."
    },
    {
     "t": "$4$",
     "fb": "$\\cos x = 0$ or $\\dfrac12$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Factor instead of dividing."
    },
    {
     "w": "$\\cos x(2\\cos x - 1) = 0$",
     "r": "Factor out the cosine.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       ""
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | ha 0.5 | dots 1.0472,0.5 1.5708,0 4.7124,0 5.236,0.5 | pix 2 | step 1 1]]",
     "c": "$\\cos x = 0$ twice and $\\cos x = \\dfrac12$ twice."
    },
    {
     "k": "The four answers are $\\tfrac\\pi3, \\tfrac\\pi2, \\tfrac{3\\pi}{2}, \\tfrac{5\\pi}{3}$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is $\\csc\\dfrac{4\\pi}{3}$?",
   "opts": [
    {
     "t": "$-\\dfrac{\\sqrt3}{2}$",
     "fb": "That is the sine.",
     "ok": false,
     "y": "Did not take the reciprocal."
    },
    {
     "t": "$\\dfrac{2\\sqrt3}{3}$",
     "fb": "Sine is negative there.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "$-\\dfrac{2\\sqrt3}{3}$",
     "fb": "The reciprocal of $-\\dfrac{\\sqrt3}{2}$.",
     "ok": true
    },
    {
     "t": "$-2$",
     "fb": "That is $\\sec\\dfrac{4\\pi}{3}$.",
     "ok": false,
     "y": "Used the cosine."
    }
   ],
   "sol": [
    {
     "p": "Cosecant is one over sine."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw 4π/3 | dash -0.5,-0.866 -0.5,0 | ang 0,0 -1,0 -0.5,-0.866 π/3]]",
     "c": "The sine is the height, which is negative."
    },
    {
     "w": "$\\dfrac{1}{-\\sqrt3/2} = -\\dfrac{2}{\\sqrt3}$",
     "r": "Take the reciprocal.",
     "rules": [
      [
       "Reciprocal trig functions",
       "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
       ""
      ]
     ],
     "y": "They are undefined exactly where the function below is $0$."
    },
    {
     "k": "Its size exceeds one, as cosecant must."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m12",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which expression is equivalent to $\\cos 2x$?",
   "opts": [
    {
     "t": "$2\\sin x\\cos x$",
     "fb": "That is $\\sin 2x$.",
     "ok": false,
     "y": "Used the sine identity."
    },
    {
     "t": "$2\\cos x$",
     "fb": "Cosine does not scale that way.",
     "ok": false,
     "y": "Moved the two outside."
    },
    {
     "t": "$\\cos^2 x + \\sin^2 x$",
     "fb": "That equals $1$.",
     "ok": false,
     "y": "Flipped the sign."
    },
    {
     "t": "$1 - 2\\sin^2 x$",
     "fb": "A double angle form.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Recall the three forms of the double angle."
    },
    {
     "w": "$\\cos 2x = 1 - 2\\sin^2 x$",
     "r": "Choose the sine form.",
     "rules": [
      [
       "Double angle identities",
       "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
       ""
      ]
     ],
     "y": "Put $a = b = \\theta$ in the sum identities."
    },
    {
     "k": "At $x = \\tfrac\\pi2$ both equal $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m13",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which polar coordinates name the rectangular point $(0, -5)$?",
   "opts": [
    {
     "t": "$\\left(5, \\dfrac{3\\pi}{2}\\right)$",
     "fb": "Five units downward.",
     "ok": true
    },
    {
     "t": "$(5, \\pi)$",
     "fb": "That points left.",
     "ok": false,
     "y": "Took the horizontal ray."
    },
    {
     "t": "$\\left(-5, \\dfrac{3\\pi}{2}\\right)$",
     "fb": "A negative radius flips it up.",
     "ok": false,
     "y": "Added a needless sign."
    },
    {
     "t": "$\\left(5, \\dfrac\\pi2\\right)$",
     "fb": "That points up.",
     "ok": false,
     "y": "Used the upward angle."
    }
   ],
   "sol": [
    {
     "p": "Find the direction and distance."
    },
    {
     "f": "[[plot -8 8 -6 6 | seg 0,0 0,-5 -- | pt 0,-5 se (0, −5)]]",
     "c": "The ray points straight down."
    },
    {
     "w": "The distance is $5$ and the direction is downward",
     "r": "Read the axis.",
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
     "k": "The angle of three quarter turns points down."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m14",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is the graph of $r = 5\\cos 2\\theta$?",
   "opts": [
    {
     "t": "A rose with $4$ petals",
     "fb": "Even $n$ gives $2n$ petals.",
     "ok": true
    },
    {
     "t": "A rose with $2$ petals",
     "fb": "That is the multiplier.",
     "ok": false,
     "y": "Used $n$ petals."
    },
    {
     "t": "A rose with $5$ petals",
     "fb": "That is the length.",
     "ok": false,
     "y": "Read the coefficient."
    },
    {
     "t": "A circle of radius $5$",
     "fb": "The radius changes.",
     "ok": false,
     "y": "Ignored the angle."
    }
   ],
   "sol": [
    {
     "p": "Read $n$ and decide odd or even."
    },
    {
     "w": "$n = 2$ is even, so $4$ petals",
     "r": "Count them.",
     "rules": [
      [
       "Polar graph shapes",
       "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
       ""
      ]
     ],
     "y": "The distance from the pole repeats as the angle turns."
    },
    {
     "f": "[[plot -7.467 7.467 -5.6 5.6 | polar 5*cos(2*x) ; 0 6.283]]",
     "c": "Each quarter turn starts a new petal."
    },
    {
     "k": "Each petal has length five."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-m15",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "For $r = 3\\cos\\theta$ on $\\left(\\dfrac\\pi2, \\pi\\right)$, the distance from the pole is",
   "opts": [
    {
     "t": "increasing",
     "fb": "$r < 0$ and $r$ is decreasing.",
     "ok": true
    },
    {
     "t": "decreasing",
     "fb": "The value of $r$ falls, but its size grows.",
     "ok": false,
     "y": "Read the trend of $r$ as distance."
    },
    {
     "t": "constant",
     "fb": "The radius changes.",
     "ok": false,
     "y": "Ignored the trend."
    },
    {
     "t": "zero",
     "fb": "It is zero only at $\\dfrac\\pi2$.",
     "ok": false,
     "y": "Used one point."
    }
   ],
   "sol": [
    {
     "p": "Check the sign of $r$ and its trend together."
    },
    {
     "f": "[[plot -3.2 3.2 -2.4 2.4 | polar 3*cos(x) ; 1.571 3.142 | polard 3*cos(x) ; 0 1.5708]]",
     "c": "The solid part starts at the pole and moves away from it. Here $r$ is negative."
    },
    {
     "w": "$r$ goes from $0$ to $-3$",
     "r": "Compute the ends.",
     "rules": [
      [
       "Distance from the pole",
       "the distance is $|r|$; it grows when $r$ and its change have the same sign",
       ""
      ]
     ],
     "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
    },
    {
     "k": "At $\\tfrac{3\\pi}{4}$ the size is about $2.1$."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p3-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Continue the pattern",
   "stem": "The function $f$ has period $5$, with $f(0) = 2$, $f(1) = 6$, $f(2) = 3$, $f(3) = -1$, $f(4) = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(13)$ and $f(27)$.",
     "sol": [
      {
       "p": "Remove whole periods."
      },
      {
       "f": "[[plot -1 28 -2 7 | dots 0,2 1,6 2,3 3,-1 4,0 5,2 6,6 7,3 8,-1 9,0 10,2 11,6 12,3 13,-1 14,0 15,2 16,6 17,3 18,-1 19,0 20,2 21,6 22,3 23,-1 24,0 25,2 26,6 27,3 | open 13,-1 27,3 | vd 5 | vd 10 | vd 15 | vd 20 | vd 25 | step 5 1]]",
       "c": "The five values repeat in every block. The open points are $f(13)$ and $f(27)$."
      },
      {
       "w": "$f(13) = f(3) = -1$",
       "r": "Subtract two periods.",
       "m": "A1"
      },
      {
       "w": "$f(27) = f(2) = 3$",
       "r": "Subtract five periods.",
       "m": "A1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "Thirteen is two fives and three more."
      }
     ],
     "ans": "$-1$, $3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the average rate of change of $f$ on $[10, 16]$.",
     "sol": [
      {
       "p": "Use values one period at a time."
      },
      {
       "w": "$f(10) = f(0) = 2$ and $f(16) = f(1) = 6$",
       "r": "Reduce both inputs.",
       "m": "M1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "w": "$\\dfrac{6 - 2}{16 - 10}$",
       "r": "Set up change in output over change in input.",
       "m": "A1"
      },
      {
       "w": "$= \\dfrac23$",
       "r": "Reduce the fraction.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 10$, $q = 16$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The rise of four spreads over six units."
      }
     ],
     "ans": "$\\dfrac23$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A point on a larger circle",
   "stem": "A point is on a circle of radius $10$ at angle $\\theta = \\dfrac{5\\pi}{6}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its coordinates.",
     "sol": [
      {
       "p": "Multiply the unit circle values by ten."
      },
      {
       "f": "[[geo auto 230 230 | circ 0,0 10 | arr -13,0 13.05,0 | arr 0,-13 0,13.05 | tag 13.05,0 e x | tag 0,13.05 n y | poly 0,0 -8.66,5 -8.66,0 | rt -8.66,0 -8.66,5 0,0 | dot -8.66,5 | tag -8.66,5 nw (x, y) | tag -4.33,2.5 ne 10 | tag -3.6,0.95 w π/6]]",
       "c": "The $x$-coordinate is negative and the $y$-coordinate is positive."
      },
      {
       "w": "$x = 10\\cos\\dfrac{5\\pi}{6} = -5\\sqrt3$",
       "r": "Horizontal coordinate.",
       "m": "A1"
      },
      {
       "w": "$y = 10\\sin\\dfrac{5\\pi}{6} = 5$",
       "r": "Vertical coordinate.",
       "m": "A1",
       "rules": [
        [
         "Point on a circle of radius r",
         "$(x, y) = (r\\cos\\theta, r\\sin\\theta)$",
         ""
        ]
       ],
       "y": "Scaling the unit circle by $r$ scales both coordinates."
      },
      {
       "k": "The squares add to one hundred."
      }
     ],
     "ans": "$(-5\\sqrt3, 5)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How far along the circle is it from $(10, 0)$, measured counterclockwise?",
     "sol": [
      {
       "p": "Arc length is angle times radius."
      },
      {
       "w": "Arc length $= \\dfrac{5\\pi}{6}\\cdot 10$",
       "r": "Multiply the angle by the radius.",
       "m": "M1"
      },
      {
       "w": "$= \\dfrac{25\\pi}{3}$",
       "r": "Simplify the product.",
       "m": "A1",
       "rules": [
        [
         "Radian measure",
         "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
         ""
        ]
       ],
       "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
      },
      {
       "k": "That is less than half the circumference of $20\\pi$."
      }
     ],
     "ans": "$\\dfrac{25\\pi}{3}$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Signs and values",
   "stem": "Angle $\\theta$ is in quadrant III with $\\cos\\theta = -\\dfrac{7}{25}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $\\sin\\theta$ and $\\tan\\theta$.",
     "sol": [
      {
       "p": "Use the unit circle relation and the quadrant."
      },
      {
       "f": "[[geo auto 300 300 | arr -31.2,0 31.25,0 | arr 0,-31.2 0,31.25 | tag 31.25,0 e x | tag 0,31.25 n y | poly 0,0 -7,0 -7,-24 | rt -7,0 0,0 -7,-24 | dot -7,-24 | tag -3.5,0 n 7 | tag -7,-12 w ? | tag -5.2,-20 e 25]]",
       "c": "Both coordinates are negative in quadrant III."
      },
      {
       "w": "$\\sin^2\\theta = 1 - \\dfrac{49}{625} = \\dfrac{576}{625}$",
       "r": "Rearrange the relation.",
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
       "w": "$\\sin\\theta = -\\dfrac{24}{25}$",
       "r": "Sine is negative in quadrant III.",
       "m": "A1"
      },
      {
       "w": "$\\tan\\theta = \\dfrac{24}{7}$",
       "r": "Divide the top by the bottom.",
       "m": "A1"
      },
      {
       "k": "Both coordinates are negative so their ratio is positive."
      }
     ],
     "ans": "$-\\dfrac{24}{25}$, $\\dfrac{24}{7}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Evaluate $\\sin(\\theta + \\pi)$.",
     "sol": [
      {
       "p": "A half turn reverses the point."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.28,-0.96 | pt -0.28,-0.96 sw θ | dash -0.28,-0.96 -0.28,0 | seg 0,0 0.28,0.96 | pt 0.28,0.96 ne θ + π | dash 0.28,0.96 0.28,0]]",
       "c": "Half a turn changes the sign of the height."
      },
      {
       "w": "$\\sin(\\theta + \\pi) = -\\sin\\theta$",
       "r": "A half turn changes the sign of sine.",
       "m": "A1"
      },
      {
       "w": "$= \\dfrac{24}{25}$",
       "r": "Put in the value of $\\sin\\theta$.",
       "m": "A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         ""
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "The new point is in quadrant I."
      }
     ],
     "ans": "$\\dfrac{24}{25}$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Where is it rising?",
   "stem": "Let $y = \\sin x$ for $0 \\le x \\le 4\\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "List every interval on which $y$ is decreasing.",
     "sol": [
      {
       "p": "Find where the wave falls in one period, then repeat."
      },
      {
       "f": "[[plot -0.5 13.2 -1.5 1.5 | fn sin(x) ; 1.5707963267948966 4.71238898038469 | fd sin(x) ; 0 12.5664 | fn sin(x) ; 7.854 10.9956 | dots 1.5708,1 4.7124,-1 7.854,1 10.9956,-1 | pix 2 | step 1 1]]",
       "c": "The solid parts go down from left to right."
      },
      {
       "w": "Falls on $\\left(\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right)$",
       "r": "First period.",
       "m": "M1"
      },
      {
       "w": "Add $2\\pi$ to both ends",
       "r": "Sine repeats after a full turn.",
       "m": "A1"
      },
      {
       "w": "Also $\\left(\\dfrac{5\\pi}{2}, \\dfrac{7\\pi}{2}\\right)$",
       "r": "Write the second interval.",
       "m": "A1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "Each falling stretch lasts half a period."
      }
     ],
     "ans": "$\\left(\\tfrac\\pi2, \\tfrac{3\\pi}{2}\\right)$, $\\left(\\tfrac{5\\pi}{2}, \\tfrac{7\\pi}{2}\\right)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "On $[0, 2\\pi]$, where is it concave up?",
     "sol": [
      {
       "p": "Look for the bowl shaped half."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 3.141592653589793 6.2832 | fd sin(x) ; 0 6.2832 | pix 2 | step 1 1]]",
       "c": "The solid part bends upward."
      },
      {
       "w": "Concave up where the curve is below the axis",
       "r": "The bowl shape is the lower half of the wave.",
       "m": "A1"
      },
      {
       "w": "$(\\pi, 2\\pi)$",
       "r": "Write that interval.",
       "m": "A1",
       "rules": [
        [
         "Concavity",
         "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
         ""
        ]
       ],
       "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
      },
      {
       "k": "The lowest point, at $\\tfrac{3\\pi}{2}$, sits inside it."
      }
     ],
     "ans": "$(\\pi, 2\\pi)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Constants from a graph",
   "stem": "The graph of $y = a\\sin(bx) + d$ with $a, b > 0$ is shown.\n\n[[plot -0.5 6.8 -3 5 | fn 3*sin(2*x)+1 ; 0 6.2832 | pix 2 | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $a$, $b$ and $d$.",
     "sol": [
      {
       "p": "Read the extremes and the period from the graph."
      },
      {
       "f": "[[plot -0.5 6.8 -3 5 | fn 3*sin(2*x)+1 ; 0 6.2832 | ha 4 | ha -2 | ha 1 | seg 0.7854,1 0.7854,4 -- | tag 0.85,2.5 e a | tag 5.3,1 n y = d | pix 2 | step 1 1]]",
       "c": "The midline is halfway between the top and the bottom."
      },
      {
       "w": "$a = \\dfrac{4 - (-2)}{2} = 3$",
       "r": "Half the spread.",
       "m": "A1"
      },
      {
       "w": "$d = \\dfrac{4 + (-2)}{2} = 1$",
       "r": "Average.",
       "m": "A1"
      },
      {
       "w": "Period $\\pi$ so $b = 2$",
       "r": "One cycle spans $\\pi$.",
       "m": "A1",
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
       "k": "The curve starts on its midline at one."
      }
     ],
     "ans": "$a = 3$, $b = 2$, $d = 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $y = 4$ for $0 \\le x \\le 2\\pi$.",
     "sol": [
      {
       "p": "The maximum is reached once per cycle."
      },
      {
       "f": "[[plot -0.5 6.8 -3 5 | fn 3*sin(2*x)+1 ; 0 6.2832 | ha 4 | dots 0.7854,4 3.927,4 | pix 2 | step 1 1]]",
       "c": "$y = 4$ is the top of the wave."
      },
      {
       "w": "$x = \\dfrac\\pi4$",
       "r": "A quarter period after the start.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{5\\pi}{4}$",
       "r": "Add one period.",
       "m": "A1",
       "rules": [
        [
         "Half period",
         "the time from a maximum to the next minimum is half the period",
         ""
        ]
       ],
       "y": "A full cycle goes down and back up."
      },
      {
       "k": "The two peaks are one period apart."
      }
     ],
     "ans": "$\\dfrac\\pi4$, $\\dfrac{5\\pi}{4}$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Shifted cosine",
   "stem": "Let $g(x) = 4\\cos\\left(3x - \\dfrac\\pi2\\right) - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the amplitude, period and phase shift.",
     "sol": [
      {
       "p": "Factor the coefficient out of the argument."
      },
      {
       "w": "Amplitude $4$",
       "r": "The size of the coefficient.",
       "m": "A1"
      },
      {
       "w": "Period $\\dfrac{2\\pi}{3}$",
       "r": "Divide a turn by three.",
       "m": "A1"
      },
      {
       "w": "$3x - \\dfrac\\pi2 = 3\\left(x - \\dfrac\\pi6\\right)$, so shift $\\dfrac\\pi6$ right",
       "r": "Factor the top and the bottom.",
       "m": "A1",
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
       "k": "At $x = \\tfrac\\pi6$ the argument is zero."
      }
     ],
     "ans": "$4$, $\\dfrac{2\\pi}{3}$, $\\dfrac\\pi6$ right"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the range.",
     "sol": [
      {
       "p": "Add and subtract the amplitude from the midline."
      },
      {
       "f": "[[plot -0.5 6.8 -6 4 | fn 4*cos(3*x-1.5708)-1 ; 0 6.2832 | ha -1 | ha 3 | ha -5 | pix 2 | step 1 1]]",
       "c": "The top and the bottom are $4$ from the midline."
      },
      {
       "w": "Lowest $-1 - 4 = -5$ and highest $-1 + 4 = 3$",
       "r": "Go one amplitude each way from the midline.",
       "m": "A1"
      },
      {
       "w": "$[-5, 3]$",
       "r": "Write the range.",
       "m": "A1",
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
       "k": "The ends average to negative one."
      }
     ],
     "ans": "$[-5, 3]$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Daylight model",
   "stem": "The hours of daylight $D$ on day $t$ of a year are $D(t) = 2.8\\sin\\left(\\dfrac{2\\pi}{365}(t - 81)\\right) + 12.2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the longest and shortest day lengths.",
     "sol": [
      {
       "p": "Add and subtract the amplitude."
      },
      {
       "w": "Longest $15$ hours",
       "r": "Midline plus amplitude.",
       "m": "A1"
      },
      {
       "w": "Shortest $9.4$ hours",
       "r": "Midline minus amplitude.",
       "m": "A1",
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
       "k": "The two average to $12.2$."
      }
     ],
     "ans": "$15$ h and $9.4$ h"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Using a calculator, find the days on which $D = 14$.",
     "sol": [
      {
       "p": "Solve where the sine equals a fixed value."
      },
      {
       "f": "[[plot -20 380 -2 18 | fn 12.2+2.8*sin(0.0172142*(x-81)) ; 0 365 | ha 14 | pt 121.6,14 nw ? | pt 222.9,14 ne ? | xl day t | yl hours D | step 40 2]]",
       "c": "The wave meets the height $14$ twice."
      },
      {
       "w": "$\\sin\\left(\\dfrac{2\\pi}{365}(t - 81)\\right) = \\dfrac{1.8}{2.8}$",
       "r": "Isolate the sine.",
       "m": "M1"
      },
      {
       "w": "$t \\approx 121.6$",
       "r": "First solution.",
       "m": "A1"
      },
      {
       "w": "$t \\approx 222.9$",
       "r": "Second solution by symmetry.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "The two days are placed evenly either side of the peak near day $172$."
      }
     ],
     "ans": "Days $\\approx 121.6$ and $222.9$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "p3-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A tangent with a shift",
   "stem": "Let $y = 2\\tan\\left(x + \\dfrac\\pi4\\right)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the asymptotes on $[0, 2\\pi]$.",
     "sol": [
      {
       "p": "Set the inside to odd multiples of a quarter turn."
      },
      {
       "w": "$x + \\dfrac\\pi4 = \\dfrac\\pi2 + k\\pi$",
       "r": "Write the condition.",
       "m": "M1",
       "rules": [
        [
         "Tangent function",
         "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
         ""
        ]
       ],
       "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
      },
      {
       "w": "$x = \\dfrac\\pi4, \\dfrac{5\\pi}{4}$",
       "r": "List them.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.5 6.8 -6 6 | fn 2*tan(x+0.785398) ; -0.5 0.461 | fn 2*tan(x+0.785398) ; 1.11 3.602 | fn 2*tan(x+0.785398) ; 4.252 6.8 | vd 0.785 | vd 3.927 | tag 2.4,4 n x = π/4 + kπ | pix 4 | step 2 2]]",
       "c": "Let $k$ be a whole number. The asymptotes are $\\pi$ apart."
      },
      {
       "k": "The two are a half turn apart."
      }
     ],
     "ans": "$\\dfrac\\pi4$, $\\dfrac{5\\pi}{4}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $2\\tan\\left(x + \\dfrac\\pi4\\right) = 2$ on $[0, 2\\pi]$.",
     "sol": [
      {
       "p": "Divide, then use the period of tangent."
      },
      {
       "w": "$\\tan\\left(x + \\dfrac\\pi4\\right) = 1$",
       "r": "Divide by two.",
       "m": "M1"
      },
      {
       "w": "$x + \\dfrac\\pi4 = \\dfrac\\pi4 + k\\pi$ for whole numbers $k$",
       "r": "Tangent is one at these angles.",
       "m": "A1"
      },
      {
       "w": "$x = 0, \\pi, 2\\pi$",
       "r": "Keep the values in the interval.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "f": "[[plot -0.5 6.8 -6 6 | fn 2*tan(x+0.785398) ; -0.5 0.461 | fn 2*tan(x+0.785398) ; 1.11 3.602 | fn 2*tan(x+0.785398) ; 4.252 6.8 | vd 0.785 | vd 3.927 | ha 2 | dots 0,2 3.1416,2 6.2832,2 | pix 4 | step 2 2]]",
       "c": "The dashed line meets three branches."
      },
      {
       "k": "Each value gives a tangent of one."
      }
     ],
     "ans": "$0, \\pi, 2\\pi$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Inverse values",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the exact values of $\\arcsin 1$, $\\arctan(-\\sqrt3)$ and $\\arccos 0$.",
     "sol": [
      {
       "p": "Each answer must lie in the range of its inverse."
      },
      {
       "w": "$\\dfrac\\pi2$",
       "r": "Sine equals one there.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se ? | dash 0.5,-0.866 0.5,0]]",
       "c": "Arctan gives an angle in the right half. The coordinates have opposite signs."
      },
      {
       "w": "$-\\dfrac\\pi3$",
       "r": "Tangent is $-\\sqrt3$.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac\\pi2$",
       "r": "Cosine is zero there.",
       "m": "A1",
       "rules": [
        [
         "Inverse trig ranges",
         "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
         ""
        ]
       ],
       "y": "Each function is restricted to a piece where it takes every value only once."
      },
      {
       "k": "Each angle returns the original number."
      }
     ],
     "ans": "$\\tfrac\\pi2$, $-\\tfrac\\pi3$, $\\tfrac\\pi2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\cos\\left(\\arctan\\dfrac{20}{21}\\right)$.",
     "sol": [
      {
       "p": "Draw a right triangle for the angle."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 21,0 21,20 | rt 21,0 0,0 21,20 | side 21,0 0,0 21 | side 21,20 21,0 20 | side 0,0 21,20 ? | ang 0,0 21,0 21,20 θ]]",
       "c": "Let $\\theta$ be the angle with $\\tan\\theta = \\dfrac{20}{21}$."
      },
      {
       "w": "Hypotenuse $\\sqrt{400 + 441} = 29$",
       "r": "Apply Pythagoras.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         ""
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$\\dfrac{21}{29}$",
       "r": "Adjacent over hypotenuse.",
       "m": "A1"
      },
      {
       "k": "Twenty, twenty-one and twenty-nine form a triple."
      }
     ],
     "ans": "$\\dfrac{21}{29}$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Solve and check",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $2\\sin^2 x - 3\\sin x + 1 = 0$ on $[0, 2\\pi)$.",
     "sol": [
      {
       "p": "Factor the quadratic in sine."
      },
      {
       "w": "$(2\\sin x - 1)(\\sin x - 1) = 0$",
       "r": "Factorise.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$\\sin x = \\dfrac12$ or $1$",
       "r": "Each factor.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne ? | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw ? | dash -0.866,0.5 -0.866,0 | seg 0,0 0,1 | pt 0,1 ne ?]]",
       "c": "Two points have the height $\\dfrac12$ and one has the height $1$."
      },
      {
       "w": "$x = \\dfrac\\pi6, \\dfrac{5\\pi}{6}, \\dfrac\\pi2$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "All three satisfy the equation."
      }
     ],
     "ans": "$\\dfrac\\pi6$, $\\dfrac\\pi2$, $\\dfrac{5\\pi}{6}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the general solution of $\\sin x = 1$.",
     "sol": [
      {
       "p": "Sine reaches one once per turn."
      },
      {
       "w": "On one turn $x = \\dfrac\\pi2$",
       "r": "Sine is one only at the top of the circle.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac\\pi2 + 2\\pi k$ for whole numbers $k$",
       "r": "Add whole turns.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "Adding $2\\pi$ keeps the height at one."
      }
     ],
     "ans": "$\\dfrac\\pi2 + 2\\pi k$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Reciprocal equations",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $\\sec x = 2$ on $[0, 2\\pi)$.",
     "sol": [
      {
       "p": "Convert to a cosine equation."
      },
      {
       "w": "$\\cos x = \\dfrac12$",
       "r": "Reciprocal.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne ? | dash 0.5,0.866 0.5,0 | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se ? | dash 0.5,-0.866 0.5,0]]",
       "c": "Two points have the $x$-coordinate $\\dfrac12$."
      },
      {
       "w": "$x = \\dfrac\\pi3, \\dfrac{5\\pi}{3}$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "The cosine of each is one half."
      }
     ],
     "ans": "$\\dfrac\\pi3$, $\\dfrac{5\\pi}{3}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "State the domain and range of $y = 3\\csc x$.",
     "sol": [
      {
       "p": "Undefined where sine vanishes, values from flipping sine."
      },
      {
       "w": "Domain: all $x \\ne k\\pi$, where $k$ is a whole number",
       "r": "Zeros of sine.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.5 6.8 -10 10 | fn 3/sin(x) ; -0.5 -0.307 | fn 3/sin(x) ; 0.307 2.835 | fn 3/sin(x) ; 3.448 5.977 | fn 3/sin(x) ; 6.59 6.8 | vd 0 | vd 3.142 | vd 6.283 | fd 3*sin(x) ; 0 6.2832 | tag 4.7,6 n x = kπ | pix 2 | step 1 2]]",
       "c": "The dashed wave is $3\\sin x$. No branch enters the band between $-3$ and $3$."
      },
      {
       "w": "The range of $\\csc x$ is $y \\le -1$ or $y \\ge 1$",
       "r": "Start from the basic function.",
       "m": "A1"
      },
      {
       "w": "Range: $y \\le -3$ or $y \\ge 3$",
       "r": "Stretch by three.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "k": "The smallest positive value is three."
      }
     ],
     "ans": "$x \\ne k\\pi$ for whole numbers $k$; $(-\\infty, -3] \\cup [3, \\infty)$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "An identity to prove",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $\\dfrac{\\cos 2x}{\\cos x + \\sin x} = \\cos x - \\sin x$ where $\\cos x + \\sin x \\ne 0$.",
     "sol": [
      {
       "p": "Factor the double angle as a difference of squares."
      },
      {
       "w": "$\\cos 2x = \\cos^2 x - \\sin^2 x$",
       "r": "Choose the form.",
       "m": "M1",
       "rules": [
        [
         "Double angle identities",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         ""
        ]
       ],
       "y": "Put $a = b = \\theta$ in the sum identities."
      },
      {
       "w": "$= (\\cos x - \\sin x)(\\cos x + \\sin x)$",
       "r": "Factor the top and the bottom.",
       "m": "A1",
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
       "w": "Cancel to leave $\\cos x - \\sin x$",
       "r": "The common factor is not zero.",
       "m": "R1"
      },
      {
       "k": "At $x = 0$ both sides equal one."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Hence find $\\dfrac{\\cos 2x}{\\cos x + \\sin x}$ at $x = \\dfrac\\pi2$.",
     "sol": [
      {
       "p": "Use the simpler side."
      },
      {
       "w": "$\\cos\\dfrac\\pi2 - \\sin\\dfrac\\pi2$",
       "r": "Put the angle into the simpler side.",
       "m": "A1"
      },
      {
       "w": "$= 0 - 1 = -1$",
       "r": "Use the quarter turn values.",
       "m": "A1",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         ""
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "The top equals $\\cos\\pi$ and the bottom equals one."
      }
     ],
     "ans": "$-1$"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Point and complex number",
   "stem": "",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $3 - 3i$ in the form $r(\\cos\\theta + i\\sin\\theta)$ with $0 \\le \\theta < 2\\pi$.",
     "sol": [
      {
       "p": "Find the modulus and the argument from the point."
      },
      {
       "f": "[[geo auto 240 200 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e x | tag 0,4.05 n y | poly 0,0 3,0 3,-3 | rt 3,0 0,0 3,-3 | dot 3,-3 | name 1.5,0.324 3 | tag 3,-1.5 e −3 | name 1.013,-2.051 r]]",
       "c": "Plot $3$ across and $-3$ up. The point is in quadrant IV, $45^\\circ$ below the axis."
      },
      {
       "w": "$r = \\sqrt{18} = 3\\sqrt2$",
       "r": "Modulus.",
       "m": "A1"
      },
      {
       "w": "$\\theta = \\dfrac{7\\pi}{4}$",
       "r": "Quadrant IV.",
       "m": "A1"
      },
      {
       "w": "$3\\sqrt2\\left(\\cos\\dfrac{7\\pi}{4} + i\\sin\\dfrac{7\\pi}{4}\\right)$",
       "r": "Assemble.",
       "m": "A1",
       "rules": [
        [
         "Complex number in polar form",
         "$a + bi = r(\\cos\\theta + i\\sin\\theta)$ with $r = \\sqrt{a^2 + b^2}$",
         ""
        ]
       ],
       "y": "The point $(a, b)$ in the plane is $r$ away at angle $\\theta$."
      },
      {
       "k": "Expanding returns three minus three $i$."
      }
     ],
     "ans": "$3\\sqrt2\\left(\\cos\\tfrac{7\\pi}{4} + i\\sin\\tfrac{7\\pi}{4}\\right)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give polar coordinates of the point $(3, -3)$ with a negative radius.",
     "sol": [
      {
       "p": "Flip the radius and turn half way."
      },
      {
       "f": "[[geo auto 230 200 | arr -3.8,0 3.8,0 | arr 0,-3.8 0,3.8 | tag 3.8,0 e x | tag 0,3.8 n y | arr 0,0 -3,3 | dash 0,0 3,-3 | dot 3,-3 | tag -3,3 nw 3π/4 | tag 3,-3 se (3, −3)]]",
       "c": "Face the opposite way, at $\\frac{3\\pi}{4}$, then go backward to reach the point."
      },
      {
       "w": "Change $r$ to $-3\\sqrt2$",
       "r": "A negative radius points the opposite way.",
       "m": "A1"
      },
      {
       "w": "$\\left(-3\\sqrt2, \\dfrac{3\\pi}{4}\\right)$",
       "r": "Subtract $\\pi$ from the angle.",
       "m": "A1",
       "rules": [
        [
         "Other names for a polar point",
         "$(r, \\theta) = (r, \\theta + 2\\pi n) = (-r, \\theta + \\pi)$",
         ""
        ]
       ],
       "y": "A full turn returns to the same ray, and a negative $r$ points the opposite way."
      },
      {
       "k": "It converts back to $(3, -3)$."
      }
     ],
     "ans": "$\\left(-3\\sqrt2, \\tfrac{3\\pi}{4}\\right)$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "A limaçon",
   "stem": "Let $r = 3 + 2\\cos\\theta$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $r$ at $\\theta = 0, \\dfrac\\pi2, \\pi$ and name the curve.",
     "sol": [
      {
       "p": "Evaluate the cosine at each angle."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | polar 3+2*cos(x) | dots 5,0 0,3 -1,0 | step 2 2]]",
       "c": "The graph of $r = 3 + 2\\cos\\theta$."
      },
      {
       "w": "$r(0) = 3 + 2 = 5$ and $r\\left(\\dfrac\\pi2\\right) = 3$",
       "r": "Put in the first two angles.",
       "m": "A1"
      },
      {
       "w": "$r(\\pi) = 3 - 2 = 1$",
       "r": "Put in the last angle.",
       "m": "A1"
      },
      {
       "w": "A dimpled limaçon with no inner loop",
       "r": "The constant exceeds the coefficient.",
       "m": "A1",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "k": "The radius is never zero."
      }
     ],
     "ans": "$5, 3, 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give the rectangular coordinates at $\\theta = \\dfrac\\pi2$.",
     "sol": [
      {
       "p": "Convert the point $(3, \\tfrac\\pi2)$."
      },
      {
       "w": "$x = 3\\cos\\dfrac\\pi2 = 0$",
       "r": "Find the horizontal coordinate.",
       "m": "A1"
      },
      {
       "w": "$y = 3\\sin\\dfrac\\pi2 = 3$, so $(0, 3)$",
       "r": "Find the vertical coordinate.",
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
       "k": "It sits three units above the pole."
      }
     ],
     "ans": "$(0, 3)$"
    }
   ],
   "marks": 5,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Distance on a curve",
   "stem": "Let $r = 2 + 4\\sin\\theta$ for $0 \\le \\theta \\le 2\\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the maximum distance from the pole and where it occurs.",
     "sol": [
      {
       "p": "The distance is the size of $r$."
      },
      {
       "f": "[[plot -8.8 8.8 -6.6 6.6 | polar 2+4*sin(x) ; 0 6.283 | pt 0,6 ne ? | pt 0,2 se inner loop]]",
       "c": "The farthest point is at the top."
      },
      {
       "w": "The largest sine is $1$, at $\\theta = \\dfrac\\pi2$",
       "r": "Find where $r$ is biggest.",
       "m": "A1"
      },
      {
       "w": "Maximum $r = 6$",
       "r": "Put that angle in.",
       "m": "A1"
      },
      {
       "w": "Minimum value $r = -2$ only has size $2$",
       "r": "Compare sizes.",
       "m": "R1",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "k": "Six beats two."
      }
     ],
     "ans": "$6$ at $\\theta = \\dfrac\\pi2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the average rate of change of $r$ on $\\left[0, \\dfrac\\pi2\\right]$.",
     "sol": [
      {
       "p": "Divide the change in radius by the change in angle."
      },
      {
       "f": "[[plot -8.8 8.8 -6.6 6.6 | polar 2+4*sin(x) ; 0 1.571 | pt 2,0 se r = 2 | pt 0,6 ne r = 6 | polard 2+4*sin(x) ; 1.5708 6.2832]]",
       "c": "The solid part goes from $\\theta = 0$ to $\\theta = \\dfrac{\\pi}{2}$."
      },
      {
       "w": "$r(0) = 2$ and $r\\left(\\dfrac\\pi2\\right) = 6$",
       "r": "Find both radii.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{6 - 2}{\\pi/2} = \\dfrac8\\pi$",
       "r": "Divide the change by the change in angle.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 0$, $q = \\tfrac\\pi2$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The radius gains four over a quarter turn."
      }
     ],
     "ans": "$\\dfrac8\\pi$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p3-a-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "A spinning flag",
   "stem": "A small flag is fixed to the end of a rotating arm. Its height above the ground, in metres, is $h(t) = 1.5\\sin\\left(\\dfrac{\\pi t}{4} - \\dfrac\\pi2\\right) + 2.5$, where $t$ is in seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the amplitude, midline and period.",
     "sol": [
      {
       "p": "Read the constants of the sinusoid."
      },
      {
       "w": "Amplitude $1.5$",
       "r": "Coefficient.",
       "m": "A1"
      },
      {
       "w": "Midline $h = 2.5$",
       "r": "Constant added.",
       "m": "A1"
      },
      {
       "w": "Period $8$ s",
       "r": "$2\\pi$ over $\\tfrac\\pi4$.",
       "m": "A1",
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
       "k": "The arm sweeps from one to four metres."
      }
     ],
     "ans": "$1.5$, $2.5$, $8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that $h(t) = 2.5 - 1.5\\cos\\left(\\dfrac{\\pi t}{4}\\right)$.",
     "sol": [
      {
       "p": "Use the shift that turns a sine into a negative cosine."
      },
      {
       "w": "Let $u$ be $\\dfrac{\\pi t}{4}$, so $\\sin\\left(u - \\dfrac\\pi2\\right) = -\\cos u$",
       "r": "Apply the difference identity.",
       "m": "M1",
       "rules": [
        [
         "Sum and difference identities",
         "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
         ""
        ]
       ],
       "y": "They give the coordinates after turning by one angle and then another."
      },
      {
       "w": "So $h(t) = 2.5 - 1.5\\cos\\left(\\dfrac{\\pi t}{4}\\right)$",
       "r": "Replace $u$ again.",
       "m": "R1"
      },
      {
       "k": "Both give one metre at $t = 0$."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the times in the first $8$ seconds at which the flag is at least $3.25$ m high.",
     "sol": [
      {
       "p": "Solve for the cosine and read the unit circle."
      },
      {
       "f": "[[plot -0.6 9 -0.6 5 | fd 2.5-1.5*cos(0.785398*x) ; 0 8 | fn 2.5-1.5*cos(0.785398*x) ; 2.6667 5.3333 | ha 3.25 | dots 2.6667,3.25 5.3333,3.25 | xl t (s) | yl h (m) | step 1 1]]",
       "c": "The solid part is at least $3.25$ m high."
      },
      {
       "w": "$-1.5\\cos\\left(\\dfrac{\\pi t}{4}\\right) \\ge 0.75$",
       "r": "Move the terms to isolate the unknown.",
       "m": "M1"
      },
      {
       "w": "$\\cos\\left(\\dfrac{\\pi t}{4}\\right) \\le -\\dfrac12$",
       "r": "Divide by a negative number.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac83 \\le t \\le \\dfrac{16}{3}$",
       "r": "Scale the angle interval.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "At four seconds the flag is at its peak of four metres."
      }
     ],
     "ans": "$\\dfrac83 \\le t \\le \\dfrac{16}{3}$"
    }
   ],
   "marks": 8,
   "pages": [
    5,
    6,
    7
   ],
   "calc": true
  },
  {
   "id": "p3-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "Double angle equation",
   "stem": "Let $\\theta$ be an angle with $\\sin\\theta = x$, where $0 < \\theta < \\dfrac\\pi2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Express $\\cos\\theta$ and $\\sin 2\\theta$ in terms of $x$.",
     "sol": [
      {
       "p": "Use the unit circle relation and the double angle."
      },
      {
       "f": "[[geo auto 220 170 | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 ? | side 4,3 4,0 x | side 0,0 4,3 1 | ang 0,0 4,0 4,3 θ]]",
       "c": "The hypotenuse is $1$, so the opposite side is $x$."
      },
      {
       "w": "$\\cos\\theta = \\sqrt{1 - x^2}$",
       "r": "The positive root in quadrant I.",
       "m": "A1",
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
       "w": "$\\sin 2\\theta = 2x\\sqrt{1 - x^2}$",
       "r": "Double angle.",
       "m": "A1",
       "rules": [
        [
         "Double angle identities",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         ""
        ]
       ],
       "y": "Put $a = b = \\theta$ in the sum identities."
      },
      {
       "k": "At $x = 0.6$ this gives $0.96$."
      }
     ],
     "ans": "$\\sqrt{1 - x^2}$; $2x\\sqrt{1 - x^2}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\sin 2\\theta = \\sin\\theta$ for $0 \\le \\theta < 2\\pi$.",
     "sol": [
      {
       "p": "Write the double angle and factor."
      },
      {
       "w": "$2\\sin\\theta\\cos\\theta - \\sin\\theta = 0$",
       "r": "Move everything left.",
       "m": "M1",
       "rules": [
        [
         "Double angle identities",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         ""
        ]
       ],
       "y": "Put $a = b = \\theta$ in the sum identities."
      },
      {
       "w": "$\\sin\\theta(2\\cos\\theta - 1) = 0$",
       "r": "Factor the top and the bottom.",
       "m": "A1"
      },
      {
       "w": "$\\theta = 0, \\dfrac\\pi3, \\pi, \\dfrac{5\\pi}{3}$",
       "r": "Solve each factor.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(2*x) ; 0 6.2832 | fd sin(x) ; 0 6.2832 | dots 0,0 1.0472,0.866 3.1416,0 5.236,-0.866 | pix 2 | step 1 1]]",
       "c": "Solid: $y = \\sin 2\\theta$. Dashed: $y = \\sin\\theta$. The last meeting point, $2\\pi$, is not in the interval."
      },
      {
       "k": "All four give equal sides."
      }
     ],
     "ans": "$0, \\tfrac\\pi3, \\pi, \\tfrac{5\\pi}{3}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For which $\\theta$ in $[0, 2\\pi)$ is $\\cos 2\\theta = \\cos\\theta$?",
     "sol": [
      {
       "p": "Use the cosine form and solve the quadratic."
      },
      {
       "w": "$2\\cos^2\\theta - \\cos\\theta - 1 = 0$",
       "r": "Put the values in and evaluate.",
       "m": "M1"
      },
      {
       "w": "$(2\\cos\\theta + 1)(\\cos\\theta - 1) = 0$",
       "r": "Factorise.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 1,0 | pt 1,0 ne ? | seg 0,0 -0.5,0.866 | pt -0.5,0.866 nw ? | dash -0.5,0.866 -0.5,0 | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw ? | dash -0.5,-0.866 -0.5,0]]",
       "c": "One point has the $x$-coordinate $1$ and two have $-\\dfrac12$."
      },
      {
       "w": "$\\theta = 0, \\dfrac{2\\pi}{3}, \\dfrac{4\\pi}{3}$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "Each value matches both sides."
      }
     ],
     "ans": "$0, \\tfrac{2\\pi}{3}, \\tfrac{4\\pi}{3}$"
    }
   ],
   "marks": 8,
   "pages": [
    3,
    10,
    12
   ],
   "calc": false
  },
  {
   "id": "p3-a-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "From point to curve",
   "stem": "Let $r = 4\\sin\\theta$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that the graph is a circle and give its centre and radius.",
     "sol": [
      {
       "p": "Multiply both sides by $r$ and convert."
      },
      {
       "f": "[[plot -4 4 -1 5 | polar 4*sin(x) ; 0 3.1416 | dots 0,0 0,4 | step 1 1]]",
       "c": "The graph of $r = 4\\sin\\theta$."
      },
      {
       "w": "$r^2 = 4r\\sin\\theta$ so $x^2 + y^2 = 4y$",
       "r": "Use the conversions.",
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
       "w": "$x^2 + (y - 2)^2 = 4$",
       "r": "Complete the square.",
       "m": "A1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         ""
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "Centre $(0, 2)$, radius $2$",
       "r": "Read the form.",
       "m": "A1"
      },
      {
       "k": "The pole satisfies the equation."
      }
     ],
     "ans": "Centre $(0, 2)$, radius $2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the rectangular coordinates of the point at $\\theta = \\dfrac\\pi6$.",
     "sol": [
      {
       "p": "Find $r$, then convert."
      },
      {
       "w": "$r = 2$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "w": "$(\\sqrt3, 1)$",
       "r": "Multiply by cosine and sine.",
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
       "k": "The point lies on the circle found above."
      }
     ],
     "ans": "$(\\sqrt3, 1)$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find where the distance from the pole is decreasing for $0 \\le \\theta \\le \\pi$ and the rate on $\\left[\\dfrac\\pi2, \\pi\\right]$.",
     "sol": [
      {
       "p": "Here $r$ is never negative, so distance equals $r$."
      },
      {
       "w": "Decreasing on $\\left(\\dfrac\\pi2, \\pi\\right)$",
       "r": "Sine falls.",
       "m": "A1",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "w": "$r\\left(\\dfrac\\pi2\\right) = 4$ and $r(\\pi) = 0$",
       "r": "Find both radii.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{0 - 4}{\\pi/2} = -\\dfrac8\\pi$",
       "r": "Change in $r$ over change in angle.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = \\tfrac\\pi2$, $q = \\pi$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The radius drops from four to zero."
      }
     ],
     "ans": "$\\left(\\tfrac\\pi2, \\pi\\right)$; $-\\tfrac8\\pi$"
    }
   ],
   "marks": 8,
   "pages": [
    13,
    14,
    15
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "p3-b-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A function has period $9$. It takes the value $5$ at $x = 2$ and nowhere else in $[0, 9)$. How many times does it equal $5$ on $[0, 30]$?",
   "opts": [
    {
     "t": "$5$",
     "fb": "$38$ is past the interval.",
     "ok": false,
     "y": "Counted one extra."
    },
    {
     "t": "$3$",
     "fb": "The last one also fits.",
     "ok": false,
     "y": "Stopped before $29$."
    },
    {
     "t": "$1$",
     "fb": "It repeats every period.",
     "ok": false,
     "y": "Ignored periodicity."
    },
    {
     "t": "$4$",
     "fb": "At $2, 11, 20, 29$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "List inputs a period apart."
    },
    {
     "f": "[[geo auto 340 120 | arr 0,0 12.6,0 | arr 0,0 -.6,0 | seg 0,-0.15 0,0.15 | name 0,-0.65 0 | seg 0.387,-0.15 0.387,0.15 | seg 0.774,-0.15 0.774,0.15 | seg 1.161,-0.15 1.161,0.15 | seg 1.548,-0.15 1.548,0.15 | seg 1.935,-0.15 1.935,0.15 | name 1.935,-0.65 5 | seg 2.323,-0.15 2.323,0.15 | seg 2.71,-0.15 2.71,0.15 | seg 3.097,-0.15 3.097,0.15 | seg 3.484,-0.15 3.484,0.15 | seg 3.871,-0.15 3.871,0.15 | name 3.871,-0.65 10 | seg 4.258,-0.15 4.258,0.15 | seg 4.645,-0.15 4.645,0.15 | seg 5.032,-0.15 5.032,0.15 | seg 5.419,-0.15 5.419,0.15 | seg 5.806,-0.15 5.806,0.15 | name 5.806,-0.65 15 | seg 6.194,-0.15 6.194,0.15 | seg 6.581,-0.15 6.581,0.15 | seg 6.968,-0.15 6.968,0.15 | seg 7.355,-0.15 7.355,0.15 | seg 7.742,-0.15 7.742,0.15 | name 7.742,-0.65 20 | seg 8.129,-0.15 8.129,0.15 | seg 8.516,-0.15 8.516,0.15 | seg 8.903,-0.15 8.903,0.15 | seg 9.29,-0.15 9.29,0.15 | seg 9.677,-0.15 9.677,0.15 | name 9.677,-0.65 25 | seg 10.065,-0.15 10.065,0.15 | seg 10.452,-0.15 10.452,0.15 | seg 10.839,-0.15 10.839,0.15 | seg 11.226,-0.15 11.226,0.15 | seg 11.613,-0.15 11.613,0.15 | name 11.613,-0.65 30 | seg 12,-0.15 12,0.15 | arr 0.774,0.75 4.258,0.75 | name 2.516,1.25 +9 | arr 4.258,1.9 7.742,1.9 | name 6,2.4 +9 | dash 4.258,0.75 4.258,1.9 | arr 7.742,3.05 11.226,3.05 | name 9.484,3.55 +9 | dash 7.742,1.9 7.742,3.05 | dot 0.774,0 | dot 4.258,0 | dot 7.742,0 | dot 11.226,0]]",
     "c": "Every value of $5$ is one period after the last."
    },
    {
     "w": "$2, 11, 20, 29$ are all at most $30$",
     "r": "Add nine repeatedly.",
     "rules": [
      [
       "Periodic function",
       "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
       ""
      ]
     ],
     "y": "The outputs repeat in the same order after every $p$ units."
    },
    {
     "k": "The next would be thirty-eight, which is too large."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The terminal side of $\\theta$ passes through $(5, -12)$. What is $\\sin\\theta$?",
   "opts": [
    {
     "t": "$\\dfrac{12}{13}$",
     "fb": "The point is below the axis.",
     "ok": false,
     "y": "Dropped the sign."
    },
    {
     "t": "$\\dfrac{5}{13}$",
     "fb": "That is cosine.",
     "ok": false,
     "y": "Used the $x$-coordinate."
    },
    {
     "t": "$-\\dfrac{12}{5}$",
     "fb": "That is tangent.",
     "ok": false,
     "y": "Divided the coordinates."
    },
    {
     "t": "$-\\dfrac{12}{13}$",
     "fb": "$y$ over the distance $13$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Divide $y$ by the distance."
    },
    {
     "f": "[[geo auto 230 200 | arr -15.6,0 15.65,0 | arr 0,-15.6 0,15.65 | tag 15.65,0 e x | tag 0,15.65 n y | poly 0,0 5,0 5,-12 | rt 5,0 0,0 5,-12 | dot 5,-12 | tag 2.5,0 n 5 | tag 5,-6 e −12 | tag 2.5,-6 sw r]]",
     "c": "Let $r$ be the distance from the origin."
    },
    {
     "w": "$r = 13$ so $\\sin\\theta = -\\dfrac{12}{13}$",
     "r": "Use the distance.",
     "rules": [
      [
       "Point on a circle of radius r",
       "$(x, y) = (r\\cos\\theta, r\\sin\\theta)$",
       ""
      ]
     ],
     "y": "Scaling the unit circle by $r$ scales both coordinates."
    },
    {
     "k": "A point below the axis has negative sine."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is $\\sin\\left(-\\dfrac{2\\pi}{3}\\right)$?",
   "opts": [
    {
     "t": "$\\dfrac12$",
     "fb": "Sine is negative there.",
     "ok": false,
     "y": "Used the wrong coordinate and sign."
    },
    {
     "t": "$\\dfrac{\\sqrt3}{2}$",
     "fb": "A negative turn ends below the axis.",
     "ok": false,
     "y": "Ignored the direction."
    },
    {
     "t": "$-\\dfrac12$",
     "fb": "That is the cosine.",
     "ok": false,
     "y": "Took the other coordinate."
    },
    {
     "t": "$-\\dfrac{\\sqrt3}{2}$",
     "fb": "Quadrant III with reference $\\dfrac\\pi3$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Turn clockwise and find the quadrant."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.5,-0.866 | pt -0.5,-0.866 sw −2π/3 | dash -0.5,-0.866 -0.5,0 | ang 0,0 -1,0 -0.5,-0.866 π/3]]",
     "c": "Turn clockwise. The height is negative."
    },
    {
     "w": "$\\sin\\left(-\\dfrac{2\\pi}{3}\\right) = -\\sin\\dfrac{2\\pi}{3} = -\\dfrac{\\sqrt3}{2}$",
     "r": "Use that sine is odd.",
     "rules": [
      [
       "Odd function",
       "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
       ""
      ]
     ],
     "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
    },
    {
     "k": "The point is in quadrant III."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which statement is true about $y = \\sin x$ on $\\left(\\dfrac{3\\pi}{2}, 2\\pi\\right)$?",
   "opts": [
    {
     "t": "It is positive and increasing",
     "fb": "The graph is below the axis.",
     "ok": false,
     "y": "Misread the sign."
    },
    {
     "t": "It is negative and increasing",
     "fb": "It climbs from $-1$ to $0$.",
     "ok": true
    },
    {
     "t": "It is negative and decreasing",
     "fb": "It is rising there.",
     "ok": false,
     "y": "Read the direction wrongly."
    },
    {
     "t": "It is positive and decreasing",
     "fb": "Both features differ.",
     "ok": false,
     "y": "Chose the second quarter."
    }
   ],
   "sol": [
    {
     "p": "Follow the last quarter of the wave."
    },
    {
     "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 4.71238898038469 6.2832 | fd sin(x) ; 0 6.2832 | dots 4.7124,-1 6.2832,0 | pix 2 | step 1 1]]",
     "c": "The solid part is below the axis and goes up."
    },
    {
     "w": "From $-1$ to $0$",
     "r": "Compare the ends.",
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
     "k": "The middle value near $\\tfrac{7\\pi}{4}$ is about $-0.71$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m5",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "A sinusoid has a maximum of $9$ at $x = 0$ and a minimum of $-3$ at $x = 4$. Which equation fits?",
   "opts": [
    {
     "t": "$y = 6\\cos\\left(\\dfrac{\\pi x}{2}\\right) + 3$",
     "fb": "That period is $4$.",
     "ok": false,
     "y": "Took the half period as the period."
    },
    {
     "t": "$y = 6\\cos\\left(\\dfrac{\\pi x}{4}\\right) + 3$",
     "fb": "Amplitude $6$, midline $3$, period $8$.",
     "ok": true
    },
    {
     "t": "$y = 6\\sin\\left(\\dfrac{\\pi x}{4}\\right) + 3$",
     "fb": "That starts on the midline.",
     "ok": false,
     "y": "Ignored where it starts."
    },
    {
     "t": "$y = 12\\cos\\left(\\dfrac{\\pi x}{4}\\right) - 3$",
     "fb": "The amplitude is half the range.",
     "ok": false,
     "y": "Used the range."
    }
   ],
   "sol": [
    {
     "p": "Find the four constants from the two points."
    },
    {
     "f": "[[plot -1 10 -5 11 | fn 3+6*cos(0.785398*x) ; 0 9 | ha 3 | pt 0,9 ne (0, 9) | pt 4,-3 s (4, −3) | step 1 2]]",
     "c": "From a maximum to the next minimum is half a period."
    },
    {
     "w": "Amplitude $6$, midline $3$, period $8$, so the inside coefficient is $\\dfrac\\pi4$",
     "r": "Read each feature.",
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
     "k": "At $x = 4$ it equals $-3$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the phase shift of $y = 2\\sin(3x + \\pi)$?",
   "opts": [
    {
     "t": "$3\\pi$ to the left",
     "fb": "Divide by three.",
     "ok": false,
     "y": "Multiplied instead."
    },
    {
     "t": "$\\dfrac\\pi3$ to the right",
     "fb": "A plus moves left.",
     "ok": false,
     "y": "Flipped the sign."
    },
    {
     "t": "$\\pi$ to the left",
     "fb": "Factor the $3$ first.",
     "ok": false,
     "y": "Read the shift without factoring."
    },
    {
     "t": "$\\dfrac\\pi3$ to the left",
     "fb": "$3\\left(x + \\dfrac\\pi3\\right)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Write the inside as $3(x - c)$."
    },
    {
     "w": "$3x + \\pi = 3\\left(x + \\dfrac\\pi3\\right)$",
     "r": "Factor out three.",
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
     "f": "[[plot -1.6 4.2 -3 3 | fn 2*sin(3*x+3.14159) ; -1.0472 3.141592653589793 | fd 2*sin(3*x) ; -1.0472 3.1416 | dots 0,0 -1.0472,0 | arr -0.1,0 -0.95,0 | pix 3 | step 1 1]]",
     "c": "Dashed: $y = 2\\sin 3x$. Its start moves to the left."
    },
    {
     "k": "At $x = -\\tfrac\\pi3$ the inside is zero."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "The height of a tidal marker is $h = 0.8\\sin\\left(\\dfrac{\\pi t}{6}\\right) + 2.4$. What is the first time of maximum height?",
   "opts": [
    {
     "t": "$t = 6$",
     "fb": "That is where it returns to the midline.",
     "ok": false,
     "y": "Used a half period."
    },
    {
     "t": "$t = 0.8$",
     "fb": "That is the amplitude.",
     "ok": false,
     "y": "Read the coefficient."
    },
    {
     "t": "$t = 3$",
     "fb": "A quarter of the $12$ period.",
     "ok": true
    },
    {
     "t": "$t = 12$",
     "fb": "That is a full period.",
     "ok": false,
     "y": "Used the whole period."
    }
   ],
   "sol": [
    {
     "p": "A sine peaks a quarter period in."
    },
    {
     "f": "[[plot -0.8 13 -0.5 4 | fn 2.4+0.8*sin(0.5236*x) ; 0 12 | ha 2.4 | pt 3,3.2 n first maximum | xl t (hours) | yl h | step 1 1]]",
     "c": "The wave starts at the midline and rises for a quarter of a period."
    },
    {
     "w": "$\\dfrac{12}{4} = 3$",
     "r": "Take a quarter of the period.",
     "rules": [
      [
       "Half period",
       "the time from a maximum to the next minimum is half the period",
       ""
      ]
     ],
     "y": "A full cycle goes down and back up."
    },
    {
     "k": "The value there is three point two."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "p3-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has vertical asymptotes at $x = 0$ and every $\\pi$ after?",
   "opts": [
    {
     "t": "$y = \\tan 2x$",
     "fb": "Asymptotes are at $\\dfrac\\pi4$.",
     "ok": false,
     "y": "Changed the period."
    },
    {
     "t": "$y = \\tan x$",
     "fb": "Its asymptotes are at odd multiples of $\\dfrac\\pi2$.",
     "ok": false,
     "y": "Forgot the shift."
    },
    {
     "t": "$y = \\tan\\left(x + \\pi\\right)$",
     "fb": "A full period shift changes nothing.",
     "ok": false,
     "y": "Shifted by a period."
    },
    {
     "t": "$y = \\tan\\left(x - \\dfrac\\pi2\\right)$",
     "fb": "The shift moves the asymptotes to $x = k\\pi$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find where the inside hits an asymptote angle."
    },
    {
     "w": "$x - \\dfrac\\pi2 = -\\dfrac\\pi2$ at $x = 0$",
     "r": "Solve the condition.",
     "rules": [
      [
       "Tangent function",
       "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
       ""
      ]
     ],
     "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
    },
    {
     "f": "[[plot -0.5 6.8 -5 5 | fn tan(x-1.570796) ; -0.5 -0.201 | fn tan(x-1.570796) ; 0.201 2.941 | fn tan(x-1.570796) ; 3.342 6.082 | fn tan(x-1.570796) ; 6.484 6.8 | vd 0 | vd 3.142 | vd 6.283 | pix 2 | step 1 1]]",
     "c": "The tangent moved $\\dfrac{\\pi}{2}$ to the right."
    },
    {
     "k": "The next asymptote is at $x = \\pi$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m9",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "What is $\\arcsin\\left(\\sin\\dfrac{7\\pi}{6}\\right)$?",
   "opts": [
    {
     "t": "$\\dfrac\\pi6$",
     "fb": "The sine there is positive.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "$\\dfrac{5\\pi}{6}$",
     "fb": "It is outside the range.",
     "ok": false,
     "y": "Used a supplementary angle."
    },
    {
     "t": "$-\\dfrac\\pi6$",
     "fb": "The sine is $-\\dfrac12$ and the range is $\\left[-\\tfrac\\pi2, \\tfrac\\pi2\\right]$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{7\\pi}{6}$",
     "fb": "It is outside the range.",
     "ok": false,
     "y": "Cancelled the functions."
    }
   ],
   "sol": [
    {
     "p": "Find the sine value, then invert."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.866,-0.5 | pt -0.866,-0.5 sw 7π/6 | dash -0.866,-0.5 -0.866,0 | seg 0,0 0.866,-0.5 | pt 0.866,-0.5 se ? | dash 0.866,-0.5 0.866,0]]",
     "c": "Both angles have the same height. Arcsin gives the one in the right half."
    },
    {
     "w": "$\\sin\\dfrac{7\\pi}{6} = -\\dfrac12$",
     "r": "Work from the inside out.",
     "rules": [
      [
       "Inverse trig ranges",
       "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
       ""
      ]
     ],
     "y": "Each function is restricted to a piece where it takes every value only once."
    },
    {
     "k": "The answer lies in quadrant IV."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m10",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is the general solution of $\\cos x = 0$?",
   "opts": [
    {
     "t": "$x = \\pi k$",
     "fb": "There cosine is $\\pm1$.",
     "ok": false,
     "y": "Took zeros of sine."
    },
    {
     "t": "$x = \\dfrac\\pi2 + 2\\pi k$",
     "fb": "That misses the bottom point.",
     "ok": false,
     "y": "Used a full turn only."
    },
    {
     "t": "$x = \\dfrac\\pi2 + \\pi k$ for whole numbers $k$",
     "fb": "Every half turn.",
     "ok": true
    },
    {
     "t": "$x = \\dfrac\\pi4 + \\pi k$",
     "fb": "Cosine is $\\pm\\tfrac{\\sqrt2}{2}$ there.",
     "ok": false,
     "y": "Used the wrong angle."
    }
   ],
   "sol": [
    {
     "p": "Find where the horizontal coordinate vanishes."
    },
    {
     "f": "[[plot -0.5 13.2 -1.5 1.5 | fn cos(x) ; 0 12.5664 | dots 1.5708,0 4.7124,0 7.854,0 10.9956,0 | pix 2 | step 1 1]]",
     "c": "The zeros are $\\pi$ apart."
    },
    {
     "w": "At $\\dfrac\\pi2$ and every $\\pi$ after",
     "r": "Read the unit circle.",
     "rules": [
      [
       "General solutions",
       "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
       ""
      ]
     ],
     "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
    },
    {
     "k": "The angle $\\tfrac{3\\pi}{2}$ is included."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\cot\\dfrac{3\\pi}{4}$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "That would need $\\cos = 0$.",
     "ok": false,
     "y": "Took a zero of cosine."
    },
    {
     "t": "$-1$",
     "fb": "The reciprocal of $\\tan\\tfrac{3\\pi}{4} = -1$.",
     "ok": true
    },
    {
     "t": "$-\\sqrt2$",
     "fb": "That is the secant.",
     "ok": false,
     "y": "Used the wrong reciprocal."
    },
    {
     "t": "$1$",
     "fb": "Tangent is negative in quadrant II.",
     "ok": false,
     "y": "Lost the sign."
    }
   ],
   "sol": [
    {
     "p": "Invert the tangent."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw 3π/4 | dash -0.707,0.707 -0.707,0 | ang 0,0 -0.707,0.707 -1,0 π/4]]",
     "c": "The coordinates are equal in size and opposite in sign."
    },
    {
     "w": "$\\dfrac{1}{-1} = -1$",
     "r": "Take the reciprocal.",
     "rules": [
      [
       "Reciprocal trig functions",
       "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
       ""
      ]
     ],
     "y": "They are undefined exactly where the function below is $0$."
    },
    {
     "k": "Cosine and sine are equal and opposite there."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m12",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which equals $\\sin(\\pi - x)$ for all $x$?",
   "opts": [
    {
     "t": "$\\sin x$",
     "fb": "From the difference identity.",
     "ok": true
    },
    {
     "t": "$\\cos x$",
     "fb": "That is for $\\tfrac\\pi2 - x$.",
     "ok": false,
     "y": "Mixed up the angle."
    },
    {
     "t": "$-\\sin x$",
     "fb": "That is $\\sin(\\pi + x)$.",
     "ok": false,
     "y": "Used the other identity."
    },
    {
     "t": "$-\\cos x$",
     "fb": "That is for $\\cos(\\pi - x)$.",
     "ok": false,
     "y": "Confused the functions."
    }
   ],
   "sol": [
    {
     "p": "Expand with the difference identity."
    },
    {
     "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.819,0.574 | pt 0.819,0.574 ne x | dash 0.819,0.574 0.819,0 | seg 0,0 -0.819,0.574 | pt -0.819,0.574 nw π − x | dash -0.819,0.574 -0.819,0]]",
     "c": "The two points have the same height."
    },
    {
     "w": "$\\sin\\pi\\cos x - \\cos\\pi\\sin x = \\sin x$",
     "r": "Apply the values at $\\pi$.",
     "rules": [
      [
       "Sum and difference identities",
       "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
       ""
      ]
     ],
     "y": "They give the coordinates after turning by one angle and then another."
    },
    {
     "k": "At $x = \\tfrac\\pi6$ both equal one half."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m13",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is $(2, -2\\sqrt3)$ in polar form with $r > 0$, $0 \\le \\theta < 2\\pi$?",
   "opts": [
    {
     "t": "$\\left(4, \\dfrac{2\\pi}{3}\\right)$",
     "fb": "That is quadrant II.",
     "ok": false,
     "y": "Reversed both signs."
    },
    {
     "t": "$\\left(4, \\dfrac\\pi3\\right)$",
     "fb": "The point is below the axis.",
     "ok": false,
     "y": "Lost the sign."
    },
    {
     "t": "$\\left(2\\sqrt2, \\dfrac{5\\pi}{3}\\right)$",
     "fb": "The distance is $\\sqrt{4 + 12}$.",
     "ok": false,
     "y": "Added wrongly."
    },
    {
     "t": "$\\left(4, \\dfrac{5\\pi}{3}\\right)$",
     "fb": "Distance $4$ in quadrant IV.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find $r$, then the quadrant of the angle."
    },
    {
     "f": "[[geo auto 230 200 | arr -4.503,0 4.553,0 | arr 0,-4.503 0,4.553 | tag 4.553,0 e x | tag 0,4.553 n y | poly 0,0 2,0 2,-3.464 | rt 2,0 0,0 2,-3.464 | dot 2,-3.464 | tag 1,0 n 2 | tag 2,-1.732 e −2√3 | tag 1,-1.732 sw r]]",
     "c": "The point is in quadrant IV."
    },
    {
     "w": "$r = 4$, $\\tan\\theta = -\\sqrt3$ in quadrant IV",
     "r": "Read the signs.",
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
     "k": "Converting back gives the point."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m14",
   "type": "mcq",
   "kind": "Exam style",
   "stem": "Which graph has an inner loop?",
   "opts": [
    {
     "t": "$r = 3\\sin\\theta$",
     "fb": "That is a circle.",
     "ok": false,
     "y": "Missed the constant."
    },
    {
     "t": "$r = 1 + 3\\sin\\theta$",
     "fb": "The coefficient exceeds the constant.",
     "ok": true
    },
    {
     "t": "$r = 3 + \\sin\\theta$",
     "fb": "It never reaches zero.",
     "ok": false,
     "y": "Chose a large constant."
    },
    {
     "t": "$r = 2 + 2\\sin\\theta$",
     "fb": "That is a cardioid.",
     "ok": false,
     "y": "Chose equal values."
    }
   ],
   "sol": [
    {
     "p": "An inner loop needs a change of sign in $r$."
    },
    {
     "w": "$1 - 3 < 0$",
     "r": "Check the smallest radius.",
     "rules": [
      [
       "Polar graph shapes",
       "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
       ""
      ]
     ],
     "y": "The distance from the pole repeats as the angle turns."
    },
    {
     "f": "[[plot -5.867 5.867 -4.4 4.4 | polar 1+3*cos(x) ; 0 6.283]]",
     "c": "One example, with the constant $1$ and the coefficient $3$. Where $r$ is negative, the curve makes the inner loop."
    },
    {
     "k": "The radius at $\\tfrac{3\\pi}{2}$ is negative."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-m15",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "On $(0, \\pi)$, $r = 5 + 2\\cos\\theta$. The distance from the pole is",
   "opts": [
    {
     "t": "constant",
     "fb": "It changes.",
     "ok": false,
     "y": "Ignored the variation."
    },
    {
     "t": "increasing",
     "fb": "The value goes from $7$ down to $3$.",
     "ok": false,
     "y": "Read the trend backwards."
    },
    {
     "t": "decreasing",
     "fb": "$r > 0$ and $r$ is falling.",
     "ok": true
    },
    {
     "t": "decreasing then increasing",
     "fb": "Cosine falls throughout.",
     "ok": false,
     "y": "Assumed a turn."
    }
   ],
   "sol": [
    {
     "p": "Check the sign of $r$ and its trend."
    },
    {
     "f": "[[plot -9.333 9.333 -7 7 | polar 5+2*cos(x) ; 0 3.142 | pt 7,0 se r = 7 | pt -3,0 sw r = 3]]",
     "c": "The curve comes closer to the pole all the way."
    },
    {
     "w": "$r$ is positive and falls from $7$ to $3$",
     "r": "Compute the ends.",
     "rules": [
      [
       "Distance from the pole",
       "the distance is $|r|$; it grows when $r$ and its change have the same sign",
       ""
      ]
     ],
     "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
    },
    {
     "k": "At $\\tfrac\\pi2$ the radius is five."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A periodic table",
   "stem": "A periodic function $p$ with period $6$ has $p(0) = 4$, $p(1) = 9$, $p(2) = 9$, $p(3) = 2$, $p(4) = -1$, $p(5) = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $p(20)$ and $p(-5)$.",
     "sol": [
      {
       "p": "Reduce by whole periods."
      },
      {
       "f": "[[plot -7 21 -2 10 | dots -6,4 -5,9 -4,9 -3,2 -2,-1 -1,0 0,4 1,9 2,9 3,2 4,-1 5,0 6,4 7,9 8,9 9,2 10,-1 11,0 12,4 13,9 14,9 15,2 16,-1 17,0 18,4 19,9 20,9 | open 20,9 -5,9 | vd -6 | vd 6 | vd 12 | vd 18 | step 6 2]]",
       "c": "The six values repeat in every block. The open points are $p(20)$ and $p(-5)$."
      },
      {
       "w": "$p(20) = p(2) = 9$",
       "r": "Subtract three periods.",
       "m": "A1"
      },
      {
       "w": "$p(-5) = p(1) = 9$",
       "r": "Add one period.",
       "m": "A1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "Twenty is three sixes plus two."
      }
     ],
     "ans": "$9$, $9$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many solutions does $p(x) = 9$ have for whole numbers $x$ with $0 \\le x \\le 18$?",
     "sol": [
      {
       "p": "Count in one period, then repeat."
      },
      {
       "f": "[[plot -1 19 -2 11 | dots 0,4 1,9 2,9 3,2 4,-1 5,0 6,4 7,9 8,9 9,2 10,-1 11,0 12,4 13,9 14,9 15,2 16,-1 17,0 18,4 | ha 9 | step 1 2]]",
       "c": "Count the points at the height $9$."
      },
      {
       "w": "In $[0, 6)$: $x = 1, 2$",
       "r": "Read the table.",
       "m": "M1"
      },
      {
       "w": "Then $7, 8$ and $13, 14$",
       "r": "Add the period.",
       "m": "A1"
      },
      {
       "w": "Six solutions",
       "r": "$x = 18$ gives $p(0) = 4$.",
       "m": "A1",
       "rules": [
        [
         "Periodic function",
         "$f(x + p) = f(x)$ for every $x$; the period is the smallest such $p > 0$",
         ""
        ]
       ],
       "y": "The outputs repeat in the same order after every $p$ units."
      },
      {
       "k": "Three full periods give two each."
      }
     ],
     "ans": "$6$"
    }
   ],
   "marks": 5,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "An arc and a sector",
   "stem": "A wheel of radius $0.35$ m turns through $5$ radians.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the distance travelled by a point on the rim.",
     "sol": [
      {
       "p": "Multiply the angle by the radius."
      },
      {
       "f": "[[geo auto 220 200 | poly 0,0 0.35,0 0.347,0.048 0.337,0.096 0.32,0.142 0.297,0.185 0.269,0.224 0.235,0.259 0.197,0.289 0.155,0.314 0.11,0.332 0.063,0.344 0.015,0.35 -0.034,0.348 -0.081,0.34 -0.128,0.326 -0.172,0.305 -0.212,0.278 -0.249,0.246 -0.28,0.209 -0.307,0.169 -0.327,0.125 -0.341,0.078 -0.349,0.03 -0.35,-0.018 -0.344,-0.067 -0.331,-0.114 -0.312,-0.158 -0.287,-0.2 -0.257,-0.238 -0.221,-0.271 -0.182,-0.299 -0.138,-0.321 -0.093,-0.338 -0.045,-0.347 0.003,-0.35 0.052,-0.346 0.099,-0.336 | tag -0.28,0.209 nw ? | tag 0.2,0 n 0.35 m | name -0.12,0.08 5 rad]]",
       "c": "The arc is $5$ times as long as the radius."
      },
      {
       "w": "Arc length $= 0.35 \\times 5$",
       "r": "Radians count radii.",
       "m": "M1"
      },
      {
       "w": "$= 1.75$ m",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Radian measure",
         "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
         ""
        ]
       ],
       "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
      },
      {
       "k": "The answer is under one full circumference of about $2.2$ m."
      }
     ],
     "ans": "$1.75$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Through how many degrees has the wheel turned, and in which quadrant is the point that started at angle $0$?",
     "sol": [
      {
       "p": "Convert with the half turn relation."
      },
      {
       "w": "$5 \\times \\dfrac{180}{\\pi} \\approx 286.5^\\circ$",
       "r": "Convert to degrees.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.284,-0.959 | pt 0.284,-0.959 se 286.5° | dash 0.284,-0.959 0.284,0]]",
       "c": "The point ends below the $x$-axis on the right."
      },
      {
       "w": "Between $270^\\circ$ and $360^\\circ$",
       "r": "Compare with quarter turns.",
       "m": "M1"
      },
      {
       "w": "Quadrant IV",
       "r": "State the answer.",
       "m": "A1",
       "rules": [
        [
         "Radian measure",
         "angle $= \\dfrac{\\text{arc length}}{\\text{radius}}$, and $\\pi$ radians $= 180^\\circ$",
         ""
        ]
       ],
       "y": "A full turn has arc length $2\\pi r$, which is $2\\pi$ radii."
      },
      {
       "k": "Five radians is between $1.5\\pi$ and $2\\pi$."
      }
     ],
     "ans": "$286.5^\\circ$, quadrant IV"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Values from a triangle",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $\\sin\\dfrac{5\\pi}{3}$ and $\\tan\\dfrac{5\\pi}{6}$.",
     "sol": [
      {
       "p": "Use the reference angle of each."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se 5π/3 | dash 0.5,-0.866 0.5,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 5π/6 | dash -0.866,0.5 -0.866,0]]",
       "c": "The sine is a height. The tangent is the height divided by the $x$-coordinate."
      },
      {
       "w": "$\\sin\\dfrac{5\\pi}{3} = -\\dfrac{\\sqrt3}{2}$",
       "r": "Quadrant IV.",
       "m": "A1"
      },
      {
       "w": "$\\tan\\dfrac{5\\pi}{6} = -\\dfrac{\\sqrt3}{3}$",
       "r": "Quadrant II.",
       "m": "A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         ""
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "Both are negative in their quadrants."
      }
     ],
     "ans": "$-\\tfrac{\\sqrt3}{2}$, $-\\tfrac{\\sqrt3}{3}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find all $\\theta$ in $[0, 2\\pi)$ with $\\cos\\theta = -\\dfrac{\\sqrt2}{2}$, and their sines.",
     "sol": [
      {
       "p": "Cosine is negative on the left side of the circle."
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 -0.707,0.707 | pt -0.707,0.707 nw ? | dash -0.707,0.707 -0.707,0 | seg 0,0 -0.707,-0.707 | pt -0.707,-0.707 sw ? | dash -0.707,-0.707 -0.707,0]]",
       "c": "Two points have this $x$-coordinate."
      },
      {
       "w": "$\\theta = \\dfrac{3\\pi}{4}, \\dfrac{5\\pi}{4}$",
       "r": "Two angles.",
       "m": "M1"
      },
      {
       "w": "At $\\dfrac{3\\pi}{4}$ the sine is $\\dfrac{\\sqrt2}{2}$",
       "r": "Read the height of the upper point.",
       "m": "A1"
      },
      {
       "w": "At $\\dfrac{5\\pi}{4}$ the sine is $-\\dfrac{\\sqrt2}{2}$",
       "r": "Read the height of the lower point.",
       "m": "A1",
       "rules": [
        [
         "Reference angle",
         "the values at $\\theta$ equal those of its reference angle, with the sign of the quadrant",
         ""
        ]
       ],
       "y": "The triangle drawn to the $x$-axis has the same side lengths, only the signs change."
      },
      {
       "k": "The two points mirror each other across the $x$-axis."
      }
     ],
     "ans": "$\\tfrac{3\\pi}{4}, \\tfrac{5\\pi}{4}$; $\\pm\\tfrac{\\sqrt2}{2}$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A wave and its pieces",
   "stem": "Let $y = \\cos x$ on $[0, 2\\pi]$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the average rate of change on $[0, \\pi]$.",
     "sol": [
      {
       "p": "Use the two end values."
      },
      {
       "w": "$\\cos 0 = 1$ and $\\cos\\pi = -1$",
       "r": "Find both end values.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 0 6.2832 | seg 0,1 3.1416,-1 -- | dots 0,1 3.1416,-1 | pix 2 | step 1 1]]",
       "c": "The rate is the slope of the straight line."
      },
      {
       "w": "$\\dfrac{-1 - 1}{\\pi - 0} = -\\dfrac2\\pi$",
       "r": "Divide the change in output by the change in input.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 0$, $q = \\pi$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The graph falls two units over $\\pi$."
      }
     ],
     "ans": "$-\\dfrac2\\pi$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "State where the graph is concave up, concave down, and give the inflection points.",
     "sol": [
      {
       "p": "Concavity changes where the curve crosses the midline."
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn cos(x) ; 1.5707963267948966 4.71238898038469 | fd cos(x) ; 0 6.2832 | dots 1.5708,0 4.7124,0 | pix 2 | step 1 1]]",
       "c": "The solid part bends upward. The dashed parts bend downward."
      },
      {
       "w": "Concave down on $\\left(0, \\dfrac\\pi2\\right)$ and $\\left(\\dfrac{3\\pi}{2}, 2\\pi\\right)$",
       "r": "Around the peaks.",
       "m": "A1"
      },
      {
       "w": "Concave up on $\\left(\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right)$",
       "r": "Around the trough.",
       "m": "A1"
      },
      {
       "w": "Inflections at $x = \\dfrac\\pi2, \\dfrac{3\\pi}{2}$",
       "r": "Where it changes.",
       "m": "A1",
       "rules": [
        [
         "Concavity",
         "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
         ""
        ]
       ],
       "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
      },
      {
       "k": "Each inflection has height zero."
      }
     ],
     "ans": "$\\left(\\tfrac\\pi2, \\tfrac{3\\pi}{2}\\right)$ up"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Frequency and midline",
   "stem": "Let $f(x) = 6\\sin(10\\pi x) - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the amplitude, midline and frequency.",
     "sol": [
      {
       "p": "Read the constants from the formula."
      },
      {
       "w": "Amplitude $6$",
       "r": "Coefficient.",
       "m": "A1"
      },
      {
       "w": "Midline $y = -1$",
       "r": "Constant.",
       "m": "A1"
      },
      {
       "w": "Frequency $5$",
       "r": "One cycle takes $\\tfrac15$.",
       "m": "A1",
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
       "k": "The period $\\tfrac{2\\pi}{10\\pi}$ equals one fifth."
      }
     ],
     "ans": "$6$, $y = -1$, $5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the maximum and the first $x > 0$ where it occurs.",
     "sol": [
      {
       "p": "The sine must equal one."
      },
      {
       "w": "Maximum $5$",
       "r": "Midline plus amplitude.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.02 0.44 -8 7 | fn 6*sin(31.4159*x)-1 ; 0 0.4 | ha -1 | pt 0.05,5 n (?, 5) | step 0.1 2]]",
       "c": "The first top is a quarter of a period after $0$."
      },
      {
       "w": "$10\\pi x = \\dfrac\\pi2$, so $x = \\dfrac1{20}$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1",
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
       "k": "One twentieth is a quarter of the period."
      }
     ],
     "ans": "$5$ at $x = \\tfrac1{20}$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Build a sine",
   "stem": "The function $y = a\\sin(b(x - c)) + d$ with $a, b > 0$ has midline $y = 4$, amplitude $2$, period $3\\pi$ and first rising midline crossing at $x = \\dfrac\\pi2$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation.",
     "sol": [
      {
       "p": "Each description gives one constant."
      },
      {
       "f": "[[plot 0 12 0 7 | pix 2 | fn 2sin((2/3)*(x-1.5708))+4 ; 0 11.5 | ha 4 | pt 1.5708,4 se start | arr 1.5708,1 10.9956,1 | tag 6.3,1 n period 3π]]",
       "c": "The curve starts each wave where it rises through the midline."
      },
      {
       "w": "$b = \\dfrac{2\\pi}{3\\pi} = \\dfrac23$",
       "r": "From the period.",
       "m": "A1"
      },
      {
       "w": "$y = 2\\sin\\left(\\dfrac23\\left(x - \\dfrac\\pi2\\right)\\right) + 4$",
       "r": "Put in the rest.",
       "m": "A1",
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
       "k": "At $x = \\tfrac\\pi2$ the value is four."
      }
     ],
     "ans": "$y = 2\\sin\\left(\\tfrac23\\left(x - \\tfrac\\pi2\\right)\\right) + 4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the first $x > 0$ where $y$ is largest.",
     "sol": [
      {
       "p": "The inside must equal a quarter turn."
      },
      {
       "f": "[[plot 0 12 0 7 | pix 2 | fn 2sin((2/3)*(x-1.5708))+4 ; 0 11.5 | ha 4 | pt 1.5708,4 se start | pt 3.927,6 n largest]]",
       "c": "The first peak is a quarter of a wave after the start."
      },
      {
       "w": "$\\dfrac23\\left(x - \\dfrac\\pi2\\right) = \\dfrac\\pi2$",
       "r": "Set up.",
       "m": "M1"
      },
      {
       "w": "$x - \\dfrac\\pi2 = \\dfrac{3\\pi}{4}$",
       "r": "Multiply by $\\tfrac32$.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{5\\pi}{4}$",
       "r": "Add the shift.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "At that input the value is six."
      }
     ],
     "ans": "$\\dfrac{5\\pi}{4}$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Blood pressure",
   "stem": "A person's blood pressure in mmHg is modelled by $P(t) = 20\\sin\\left(\\dfrac{5\\pi}{2}t\\right) + 100$, where $t$ is in seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the maximum, minimum and period.",
     "sol": [
      {
       "p": "Read the amplitude and midline."
      },
      {
       "w": "$120$ and $80$",
       "r": "Midline plus and minus amplitude.",
       "m": "A1"
      },
      {
       "w": "Period $\\dfrac45$ s",
       "r": "$2\\pi$ over $\\tfrac{5\\pi}{2}$.",
       "m": "A1",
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
       "k": "One heartbeat lasts under one second."
      }
     ],
     "ans": "$120$, $80$, $\\tfrac45$ s"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Using a calculator, find the first two times when $P(t) = 110$.",
     "sol": [
      {
       "p": "Solve for where the sine equals one half."
      },
      {
       "f": "[[plot -0.1 1.7 -10 135 | fn 100+20*sin(7.85398*x) ; 0 1.6 | ha 110 | pt 0.0667,110 nw ? | pt 0.3333,110 ne ? | xl t (s) | yl P (mmHg) | step 0.4 20]]",
       "c": "The wave meets the height $110$ on the way up and on the way down."
      },
      {
       "w": "$\\sin\\left(\\dfrac{5\\pi}{2}t\\right) = \\dfrac12$",
       "r": "Isolate.",
       "m": "M1"
      },
      {
       "w": "$t = \\dfrac1{15} \\approx 0.067$",
       "r": "First angle $\\tfrac\\pi6$.",
       "m": "A1"
      },
      {
       "w": "$t = \\dfrac13 \\approx 0.333$",
       "r": "Second angle $\\tfrac{5\\pi}{6}$.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "Both times are well inside one period."
      }
     ],
     "ans": "$0.067$ s, $0.333$ s"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "p3-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A stretched tangent",
   "stem": "Let $y = 3\\tan\\left(\\dfrac x2\\right) - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the period and the asymptotes on $(-2\\pi, 2\\pi)$.",
     "sol": [
      {
       "p": "Work out where the inside is an odd multiple of a quarter turn."
      },
      {
       "f": "[[plot -6.6 6.6 -10 10 | fn 3*tan(x/2)-1 ; -6.6 -3.676 | fn 3*tan(x/2)-1 ; -2.495 2.607 | fn 3*tan(x/2)-1 ; 3.788 6.6 | vd -3.142 | vd 3.142 | pix 1 | step 1 2]]",
       "c": "The branches repeat every $2\\pi$."
      },
      {
       "w": "Period $2\\pi$",
       "r": "$\\pi$ over $\\tfrac12$.",
       "m": "A1"
      },
      {
       "w": "Asymptotes $x = -\\pi, \\pi$",
       "r": "Solve $\\tfrac x2 = \\pm\\tfrac\\pi2$.",
       "m": "A1",
       "rules": [
        [
         "Tangent function",
         "$\\tan x$ has period $\\pi$ and vertical asymptotes $x = \\dfrac{\\pi}{2} + k\\pi$",
         ""
        ]
       ],
       "y": "$\\tan = \\dfrac{\\sin}{\\cos}$ and $\\cos x = 0$ at those inputs."
      },
      {
       "k": "The asymptotes are one period apart."
      }
     ],
     "ans": "$2\\pi$; $x = \\pm\\pi$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $y$ at $x = 0$ and $x = \\dfrac\\pi2$, and the $x$ with $y = 2$ in $(-\\pi, \\pi)$.",
     "sol": [
      {
       "p": "Evaluate, then invert."
      },
      {
       "w": "$y(0) = 3\\tan 0 - 1 = -1$",
       "r": "Tangent of zero is zero.",
       "m": "A1"
      },
      {
       "w": "$y\\left(\\dfrac\\pi2\\right) = 3\\tan\\dfrac\\pi4 - 1 = 2$",
       "r": "Tangent of a quarter of $\\pi$ is one.",
       "m": "A1"
      },
      {
       "w": "So $x = \\dfrac\\pi2$",
       "r": "The branch is one-to-one.",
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
       "k": "The value $2$ is reached only once on one branch."
      }
     ],
     "ans": "$-1$, $2$, $x = \\tfrac\\pi2$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Undo a function",
   "stem": "Let $f(x) = 2\\arccos x - \\dfrac\\pi3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the domain and range of $f$.",
     "sol": [
      {
       "p": "The domain follows arccosine and the range is stretched and shifted."
      },
      {
       "w": "Domain $[-1, 1]$",
       "r": "Same as arccosine.",
       "m": "A1"
      },
      {
       "w": "Range $\\left[-\\dfrac\\pi3, \\dfrac{5\\pi}{3}\\right]$",
       "r": "Double and subtract.",
       "m": "A1",
       "rules": [
        [
         "Inverse trig ranges",
         "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
         ""
        ]
       ],
       "y": "Each function is restricted to a piece where it takes every value only once."
      },
      {
       "f": "[[plot -1.6 1.6 -2 6 | fn 2*acos(x)-1.0472 ; -1 1 | pt -1,5.236 ne (−1, 5π/3) | pt 1,-1.0472 s (1, −π/3) | step 0.5 1]]",
       "c": "The graph starts and ends at these two points."
      },
      {
       "k": "At $x = 1$ the value is negative $\\tfrac\\pi3$."
      }
     ],
     "ans": "$[-1, 1]$; $\\left[-\\tfrac\\pi3, \\tfrac{5\\pi}{3}\\right]$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $f(x) = \\dfrac{\\pi}{3}$.",
     "sol": [
      {
       "p": "Isolate the arccosine, then take cosine."
      },
      {
       "w": "$2\\arccos x = \\dfrac{2\\pi}{3}$",
       "r": "Add $\\tfrac\\pi3$.",
       "m": "M1"
      },
      {
       "w": "$\\arccos x = \\dfrac\\pi3$",
       "r": "Halve.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac12$",
       "r": "Take the cosine.",
       "m": "A1",
       "rules": [
        [
         "Inverse trig ranges",
         "$\\arcsin x \\in \\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in \\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$",
         ""
        ]
       ],
       "y": "Each function is restricted to a piece where it takes every value only once."
      },
      {
       "k": "Substituting returns the required value."
      }
     ],
     "ans": "$\\dfrac12$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Trig inequality",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $2\\sin x - 1 \\ge 0$ on $[0, 2\\pi]$.",
     "sol": [
      {
       "p": "Isolate the sine and find the boundary angles."
      },
      {
       "w": "$\\sin x \\ge \\dfrac12$",
       "r": "Move the terms to isolate the unknown.",
       "m": "M1"
      },
      {
       "f": "[[plot -0.5 6.8 -1.5 1.5 | fn sin(x) ; 0.5235987755982988 2.6179938779914944 | fd sin(x) ; 0 6.2832 | ha 0.5 | dots 0.5236,0.5 2.618,0.5 | pix 6 | step 2 1]]",
       "c": "The solid part is on or above the height $\\dfrac12$."
      },
      {
       "w": "Boundaries $\\dfrac\\pi6, \\dfrac{5\\pi}{6}$",
       "r": "Solve equality.",
       "m": "A1"
      },
      {
       "w": "$\\left[\\dfrac\\pi6, \\dfrac{5\\pi}{6}\\right]$",
       "r": "The top part of the circle.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "At $\\tfrac\\pi2$ the left side is one."
      }
     ],
     "ans": "$\\left[\\tfrac\\pi6, \\tfrac{5\\pi}{6}\\right]$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $\\tan x = \\sqrt3$ and give the general solution.",
     "sol": [
      {
       "p": "One angle, repeated every half turn."
      },
      {
       "w": "$x = \\dfrac\\pi3$",
       "r": "First angle.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac\\pi3 + \\pi k$ for whole numbers $k$",
       "r": "Period $\\pi$.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "The angle $\\tfrac{4\\pi}{3}$ also works."
      }
     ],
     "ans": "$\\tfrac\\pi3 + \\pi k$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Secant graph",
   "stem": "Let $y = \\sec x - 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the asymptotes on $[0, 2\\pi]$ and the $x$-intercepts.",
     "sol": [
      {
       "p": "Asymptotes from cosine, intercepts where secant is one."
      },
      {
       "f": "[[plot -0.5 6.8 -6 5 | fn 1/cos(x)-1 ; -0.5 1.403 | fn 1/cos(x)-1 ; 1.775 4.508 | fn 1/cos(x)-1 ; 4.88 6.8 | vd 1.571 | vd 4.712 | dots 0,0 6.2832,0 | pix 2 | step 1 1]]",
       "c": "The graph touches the $x$-axis at both ends of the interval."
      },
      {
       "w": "Asymptotes $x = \\dfrac\\pi2, \\dfrac{3\\pi}{2}$",
       "r": "Zeros of cosine.",
       "m": "A1"
      },
      {
       "w": "Intercepts $x = 0, 2\\pi$",
       "r": "$\\sec x = 1$.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "k": "The value at $\\pi$ is negative two."
      }
     ],
     "ans": "$\\tfrac\\pi2, \\tfrac{3\\pi}{2}$; $0, 2\\pi$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\sec x - 1 = 1$ on $[0, 2\\pi]$.",
     "sol": [
      {
       "p": "Turn it into a cosine equation."
      },
      {
       "w": "$\\sec x = 2$",
       "r": "Add one.",
       "m": "M1"
      },
      {
       "w": "$\\cos x = \\dfrac12$",
       "r": "Reciprocal.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.5,0.866 | pt 0.5,0.866 ne ? | dash 0.5,0.866 0.5,0 | seg 0,0 0.5,-0.866 | pt 0.5,-0.866 se ? | dash 0.5,-0.866 0.5,0]]",
       "c": "Two points have the $x$-coordinate $\\dfrac12$."
      },
      {
       "w": "$x = \\dfrac\\pi3, \\dfrac{5\\pi}{3}$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1",
       "rules": [
        [
         "Reciprocal trig functions",
         "$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\sin\\theta}$, $\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}$",
         ""
        ]
       ],
       "y": "They are undefined exactly where the function below is $0$."
      },
      {
       "k": "Both angles give secant two."
      }
     ],
     "ans": "$\\tfrac\\pi3, \\tfrac{5\\pi}{3}$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Sum formulas",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the exact value of $\\sin\\dfrac{5\\pi}{12}$.",
     "sol": [
      {
       "p": "Split the angle into $\\dfrac\\pi4$ and $\\dfrac\\pi6$."
      },
      {
       "w": "$\\dfrac{5\\pi}{12} = \\dfrac\\pi4 + \\dfrac\\pi6$",
       "r": "Choose the split.",
       "m": "M1"
      },
      {
       "w": "$\\sin\\dfrac\\pi4\\cos\\dfrac\\pi6 + \\cos\\dfrac\\pi4\\sin\\dfrac\\pi6$",
       "r": "Multiply out the brackets.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{\\sqrt6 + \\sqrt2}{4}$",
       "r": "Put in values.",
       "m": "A1",
       "rules": [
        [
         "Sum and difference identities",
         "$\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$, $\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b$",
         ""
        ]
       ],
       "y": "They give the coordinates after turning by one angle and then another."
      },
      {
       "k": "The decimal is close to one."
      }
     ],
     "ans": "$\\dfrac{\\sqrt6 + \\sqrt2}{4}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "If $\\tan\\theta = 2$, find $\\sec^2\\theta$.",
     "sol": [
      {
       "p": "Use the identity relating tangent and secant."
      },
      {
       "f": "[[geo auto 140 190 | poly 0,0 1,0 1,2 | rt 1,0 0,0 1,2 | side 1,0 0,0 1 | side 1,2 1,0 2 | ang 0,0 1,0 1,2 θ]]",
       "c": "The opposite side is twice the adjacent side."
      },
      {
       "w": "$\\sec^2\\theta = 1 + \\tan^2\\theta$",
       "r": "Relate secant to tangent.",
       "m": "M1"
      },
      {
       "w": "$= 5$",
       "r": "Put in the value.",
       "m": "A1",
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
       "k": "Secant squared is at least one."
      }
     ],
     "ans": "$5$"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Two names",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Convert $\\left(8, \\dfrac{7\\pi}{6}\\right)$ to rectangular form, then give a name with a negative radius.",
     "sol": [
      {
       "p": "Convert, then flip the radius."
      },
      {
       "f": "[[plot -11.467 11.467 -8.6 8.6 | seg 0,0 -6.928,-4 -- | pt -6.928,-4 sw (8, 7π/6) | guide -6.928,0 -6.928,-4 | guide 0,-4 -6.928,-4]]",
       "c": "Turn to the angle, then go out $8$. Both coordinates are negative."
      },
      {
       "w": "$x = 8\\cos\\dfrac{7\\pi}{6} = -4\\sqrt3$",
       "r": "Find the horizontal coordinate.",
       "m": "A1"
      },
      {
       "w": "$y = 8\\sin\\dfrac{7\\pi}{6} = -4$",
       "r": "Find the vertical coordinate.",
       "m": "A1"
      },
      {
       "w": "$\\left(-8, \\dfrac\\pi6\\right)$",
       "r": "Subtract $\\pi$ and flip the sign.",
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
       "k": "The distance to the origin is eight."
      }
     ],
     "ans": "$(-4\\sqrt3, -4)$; $(-8, \\tfrac\\pi6)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $y = -x$ in polar form.",
     "sol": [
      {
       "p": "It is a line through the pole."
      },
      {
       "f": "[[plot -5.333 5.333 -4 4 | seg 0,0 -2.546,2.546 -- | pt -2.546,2.546 nw 3π/4 | line -1,0]]",
       "c": "Every point of the line $y = -x$ is on the direction $\\dfrac{3\\pi}{4}$ or its opposite."
      },
      {
       "w": "$\\tan\\theta = -1$",
       "r": "Divide by $x$.",
       "m": "M1"
      },
      {
       "w": "$\\theta = \\dfrac{3\\pi}{4}$",
       "r": "Any $r$ is allowed.",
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
       "k": "A negative radius covers the other half of the line."
      }
     ],
     "ans": "$\\theta = \\tfrac{3\\pi}{4}$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "A rose curve",
   "stem": "Let $r = 6\\cos 3\\theta$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the number of petals and their length.",
     "sol": [
      {
       "p": "Read the multiplier and coefficient."
      },
      {
       "f": "[[plot -8 8 -6 6 | polar 6*cos(3x) ; 0 3.1416 | step 2 2]]",
       "c": "The graph of $r = 6\\cos 3\\theta$."
      },
      {
       "w": "$3$ petals",
       "r": "Odd $n$.",
       "m": "A1"
      },
      {
       "w": "Length $6$",
       "r": "Largest distance.",
       "m": "A1",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "k": "The radius never exceeds six."
      }
     ],
     "ans": "$3$, $6$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the smallest positive $\\theta$ with $r = 0$, and describe what happens there.",
     "sol": [
      {
       "p": "Set the cosine to zero."
      },
      {
       "w": "$3\\theta = \\dfrac\\pi2$",
       "r": "First zero of cosine.",
       "m": "M1"
      },
      {
       "w": "$\\theta = \\dfrac\\pi6$",
       "r": "Divide the top by the bottom.",
       "m": "A1"
      },
      {
       "w": "The curve passes through the pole and the sign of $r$ changes",
       "r": "Describe.",
       "m": "R1",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "k": "Just after it, $r$ is negative."
      }
     ],
     "ans": "$\\tfrac\\pi6$"
    }
   ],
   "marks": 5,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Farthest point",
   "stem": "Let $r = 2 - 5\\cos\\theta$ for $0 \\le \\theta \\le \\pi$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the maximum distance from the pole and where it occurs.",
     "sol": [
      {
       "p": "Compare how far each extreme value of $r$ sits from the pole."
      },
      {
       "f": "[[plot -7.467 7.467 -5.6 5.6 | polar 2-5*cos(x) ; 0 3.142 | pt -3,0 nw r = −3 | pt -7,0 n r = 7]]",
       "c": "The two end points are on the same side of the pole."
      },
      {
       "w": "$r = -3$ at $\\theta = 0$ and $r = 7$ at $\\theta = \\pi$",
       "r": "Evaluate the ends.",
       "m": "M1"
      },
      {
       "w": "The sizes are $3$ and $7$",
       "r": "Take the size of each value of $r$.",
       "m": "A1"
      },
      {
       "w": "Maximum distance $7$ at $\\theta = \\pi$",
       "r": "Choose the larger.",
       "m": "A1",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "k": "Seven is larger than three."
      }
     ],
     "ans": "$7$ at $\\theta = \\pi$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find where the distance is zero.",
     "sol": [
      {
       "p": "Set $r$ to zero."
      },
      {
       "w": "$\\cos\\theta = \\dfrac25$",
       "r": "Move the terms to isolate the unknown.",
       "m": "M1"
      },
      {
       "w": "$\\theta \\approx 1.159$",
       "r": "Inverse cosine.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "The angle lies in quadrant I."
      }
     ],
     "ans": "$\\theta \\approx 1.159$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": true
  },
  {
   "id": "p3-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Rides of a rope",
   "stem": "A marker on a rope rises and falls. Its height in cm is $H(t) = 30\\cos\\left(\\dfrac{\\pi t}{2}\\right) + 50$ with $t$ in seconds.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the maximum, minimum and period.",
     "sol": [
      {
       "p": "Read the features of the model."
      },
      {
       "w": "Maximum $80$ cm",
       "r": "Midline plus amplitude.",
       "m": "A1"
      },
      {
       "w": "Minimum $20$ cm",
       "r": "Midline minus amplitude.",
       "m": "A1"
      },
      {
       "w": "Period $4$ s",
       "r": "$2\\pi$ over $\\tfrac\\pi2$.",
       "m": "A1",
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
       "k": "The marker starts at the top."
      }
     ],
     "ans": "$80$, $20$, $4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the average rate of change of $H$ on $[0, 1]$.",
     "sol": [
      {
       "p": "Use the values at both ends."
      },
      {
       "w": "$H(0) = 80$, $H(1) = 50$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "f": "[[plot -0.3 5 -10 95 | fn 50+30*cos(1.5708*x) ; 0 4.8 | seg 0,80 1,50 -- | pt 0,80 ne (0, 80) | pt 1,50 ne (1, 50) | xl t (s) | yl H (cm) | step 1 20]]",
       "c": "The rate is the slope of the straight line."
      },
      {
       "w": "$-30$ cm per second",
       "r": "Change over change.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 0$, $q = 1$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "The marker falls thirty centimetres in one second."
      }
     ],
     "ans": "$-30$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $H(t) = 65$ for $0 \\le t \\le 4$.",
     "sol": [
      {
       "p": "Isolate the cosine."
      },
      {
       "f": "[[plot -0.3 5 -10 95 | fn 50+30*cos(1.5708*x) ; 0 4 | ha 65 | pt 0.6667,65 ne ? | pt 3.3333,65 nw ? | xl t (s) | yl H (cm) | step 1 20]]",
       "c": "The marker passes $65$ cm twice in one period."
      },
      {
       "w": "$\\cos\\left(\\dfrac{\\pi t}{2}\\right) = \\dfrac12$",
       "r": "Move the terms to isolate the unknown.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{\\pi t}{2} = \\dfrac\\pi3, \\dfrac{5\\pi}{3}$",
       "r": "Read the circle.",
       "m": "A1"
      },
      {
       "w": "$t = \\dfrac23, \\dfrac{10}{3}$",
       "r": "Scale.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "The two times sit evenly either side of $t = 2$."
      }
     ],
     "ans": "$\\tfrac23$, $\\tfrac{10}{3}$"
    }
   ],
   "marks": 8,
   "pages": [
    5,
    6,
    7
   ],
   "calc": true
  },
  {
   "id": "p3-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "An identity and an equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $\\tan x + \\cot x = \\dfrac{2}{\\sin 2x}$ where both sides are defined.",
     "sol": [
      {
       "p": "Write both functions with sine and cosine."
      },
      {
       "w": "$\\dfrac{\\sin x}{\\cos x} + \\dfrac{\\cos x}{\\sin x} = \\dfrac{1}{\\sin x\\cos x}$",
       "r": "Add over a common denominator.",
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
       "w": "$\\dfrac{1}{\\sin x\\cos x} = \\dfrac{2}{\\sin 2x}$",
       "r": "Use the double angle.",
       "m": "R1",
       "rules": [
        [
         "Double angle identities",
         "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$, $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta$",
         ""
        ]
       ],
       "y": "Put $a = b = \\theta$ in the sum identities."
      },
      {
       "k": "At $x = \\tfrac\\pi4$ both sides equal two."
      }
     ],
     "ans": "Shown"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $\\tan x + \\cot x = 4$ on $[0, \\pi]$.",
     "sol": [
      {
       "p": "Use the simpler form."
      },
      {
       "w": "$\\sin 2x = \\dfrac12$",
       "r": "Move the terms to isolate the unknown.",
       "m": "M1"
      },
      {
       "f": "[[geo auto 250 250 | circ 0,0 1 | arr -1.35,0 1.4,0 | arr 0,-1.35 0,1.4 | tag 1.4,0 e x | tag 0,1.4 n y | seg 0,0 0.866,0.5 | pt 0.866,0.5 ne 2x | dash 0.866,0.5 0.866,0 | seg 0,0 -0.866,0.5 | pt -0.866,0.5 nw 2x | dash -0.866,0.5 -0.866,0]]",
       "c": "The double angle $2x$ has the sine $\\dfrac12$ at two points."
      },
      {
       "w": "$2x = \\dfrac\\pi6, \\dfrac{5\\pi}{6}$",
       "r": "Within one turn.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac\\pi{12}, \\dfrac{5\\pi}{12}$",
       "r": "Halve.",
       "m": "A1",
       "rules": [
        [
         "General solutions",
         "$\\sin\\theta = k$: $\\theta = \\alpha + 2\\pi n$ or $\\pi - \\alpha + 2\\pi n$; $\\cos\\theta = k$: $\\pm\\alpha + 2\\pi n$; $\\tan\\theta = k$: $\\alpha + \\pi n$",
         ""
        ]
       ],
       "y": "Each value recurs after a full turn, and sine and cosine reach it twice per turn."
      },
      {
       "k": "Both give a positive tangent."
      }
     ],
     "ans": "$\\tfrac\\pi{12}, \\tfrac{5\\pi}{12}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Explain why $\\tan x + \\cot x = 1$ has no solution.",
     "sol": [
      {
       "p": "Ask what the sine would have to be."
      },
      {
       "w": "It needs $\\sin 2x = 2$",
       "r": "Move the terms to isolate the unknown.",
       "m": "M1"
      },
      {
       "w": "Sine never exceeds one",
       "r": "State the bound.",
       "m": "R1"
      },
      {
       "w": "So there is no solution on any interval",
       "r": "Conclude.",
       "m": "A1",
       "rules": [
        [
         "Unit circle",
         "the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$, and $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$",
         ""
        ]
       ],
       "y": "On a circle of radius $1$ the ratios of the triangle are its sides."
      },
      {
       "k": "The smallest positive value of $\\tfrac{2}{\\sin 2x}$ is two."
      }
     ],
     "ans": "No solution"
    }
   ],
   "marks": 8,
   "pages": [
    9,
    10,
    12
   ],
   "calc": false
  },
  {
   "id": "p3-b-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "Cardioid study",
   "stem": "Let $r = 3 - 3\\sin\\theta$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Name the curve and state where it passes through the pole.",
     "sol": [
      {
       "p": "Compare constant and coefficient, then solve $r = 0$."
      },
      {
       "f": "[[plot -8 8 -8 4 | polar 3-3*sin(x) | dots 0,0 0,-6 | step 2 2]]",
       "c": "The graph of $r = 3 - 3\\sin\\theta$."
      },
      {
       "w": "A cardioid",
       "r": "Equal constant and coefficient.",
       "m": "A1"
      },
      {
       "w": "At $\\theta = \\dfrac\\pi2$",
       "r": "$\\sin\\theta = 1$.",
       "m": "A1",
       "rules": [
        [
         "Polar graph shapes",
         "$r = a$ is a circle; $r = a\\cos n\\theta$ is a rose with $n$ petals if $n$ is odd and $2n$ if even; $r = a \\pm b\\cos\\theta$ is a limaçon, a cardioid when $a = b$",
         ""
        ]
       ],
       "y": "The distance from the pole repeats as the angle turns."
      },
      {
       "k": "The radius is never negative."
      }
     ],
     "ans": "Cardioid; $\\tfrac\\pi2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the rectangular coordinates of the point farthest from the pole.",
     "sol": [
      {
       "p": "The distance is largest where sine is smallest."
      },
      {
       "w": "Largest $r = 6$ at $\\theta = \\dfrac{3\\pi}{2}$",
       "r": "$\\sin\\theta = -1$.",
       "m": "M1"
      },
      {
       "w": "$x = 6\\cos\\dfrac{3\\pi}{2} = 0$",
       "r": "Find the horizontal coordinate.",
       "m": "A1"
      },
      {
       "w": "$y = 6\\sin\\dfrac{3\\pi}{2} = -6$, so $(0, -6)$",
       "r": "Find the vertical coordinate.",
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
       "k": "It lies directly below the pole."
      }
     ],
     "ans": "$(0, -6)$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the average rate of change of $r$ on $\\left[\\dfrac\\pi2, \\dfrac{3\\pi}{2}\\right]$ and say what it shows.",
     "sol": [
      {
       "p": "Divide the change in radius by the change in angle."
      },
      {
       "w": "$\\dfrac{6 - 0}{\\pi} = \\dfrac6\\pi$",
       "r": "Change over change.",
       "m": "A1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = \\tfrac\\pi2$, $q = \\tfrac{3\\pi}{2}$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "w": "The distance grows on average $1.91$ units per radian",
       "r": "Interpret.",
       "m": "R1"
      },
      {
       "w": "It moves away from the pole all the way, since $r > 0$ and rising",
       "r": "Give the reason.",
       "m": "R1",
       "rules": [
        [
         "Distance from the pole",
         "the distance is $|r|$; it grows when $r$ and its change have the same sign",
         ""
        ]
       ],
       "y": "A positive $r$ that rises, or a negative one that falls, moves away from the origin."
      },
      {
       "k": "Six over $\\pi$ is about $1.91$."
      }
     ],
     "ans": "$\\tfrac6\\pi$"
    }
   ],
   "marks": 8,
   "pages": [
    13,
    14,
    15
   ],
   "calc": true
  }
 ]
};
