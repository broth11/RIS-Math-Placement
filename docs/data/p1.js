window.UNITS=window.UNITS||{};
window.UNITS.p1={
 "id": "p1",
 "no": 1,
 "title": "Polynomial and Rational Functions",
 "pages": [
  {
   "n": 1,
   "title": "Change in tandem",
   "skills": "1.1",
   "topic": "How quantities change",
   "uses": [],
   "goal": "Describe how the output of a function changes as the input changes: increasing, decreasing and concavity, from graphs, tables and situations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "As $x$ increases, the values of $f(x)$ increase and the rate of change of $f$ decreases. Which describes the graph of $f$?",
     "opts": [
      {
       "t": "Decreasing and concave up",
       "fb": "Neither word fits.",
       "ok": false,
       "y": "Swapped both ideas: the values rise, and the rises get smaller."
      },
      {
       "t": "Increasing and concave down",
       "fb": "The outputs rise, but by less each time.",
       "ok": true
      },
      {
       "t": "Decreasing and concave down",
       "fb": "The outputs rise, so $f$ is not decreasing.",
       "ok": false,
       "y": "Read \"the rate of change decreases\" as \"the function decreases\"."
      },
      {
       "t": "Increasing and concave up",
       "fb": "Concave up needs a rate of change that grows.",
       "ok": false,
       "y": "Matched a shrinking rate with concave up. A shrinking rate of change bends the graph downward."
      }
     ],
     "sol": [
      {
       "p": "There are two separate facts: what the values do, and what the rate of change does. The first gives increasing or decreasing, the second gives the concavity."
      },
      {
       "f": "[[plot -1 9 -1 5 | fn sqrt(2x) ; 0 8 | noxt | noyt]]",
       "c": "A curve that rises by less and less."
      },
      {
       "w": "Values increase, so $f$ is increasing. Rate of change decreases, so the graph is concave down.",
       "r": "Take the two facts one at a time.",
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
       "k": "$\\sqrt{x}$ rises from $0$ to $1$ to $1.41$ on equal steps: up, by less each time."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The graph of $f$ is shown, with turning points at $x = -1$ and $x = 3$. On which interval is $f$ decreasing?\n\n[[plot -4 6 -5 4 | fn (x^3/3-x^2-3x)/3]]",
     "opts": [
      {
       "t": "$(-1, 3)$",
       "fb": "The graph falls between the two turning points.",
       "ok": true
      },
      {
       "t": "$(1, \\infty)$",
       "fb": "This is about where the graph is concave up.",
       "ok": false,
       "y": "Confused decreasing with the way the graph bends."
      },
      {
       "t": "$(3, \\infty)$",
       "fb": "The graph rises after $x = 3$.",
       "ok": false,
       "y": "Looked at where the graph is low, not at whether it is falling."
      },
      {
       "t": "$(-\\infty, -1)$",
       "fb": "The graph rises there.",
       "ok": false,
       "y": "Picked an interval where the graph climbs from left to right."
      }
     ],
     "sol": [
      {
       "p": "Read the graph from left to right. Decreasing is about the direction of travel, not about height or bending."
      },
      {
       "f": "[[plot -4 6 -5 4 | fd (x^3/3-x^2-3*x)/3 | fn (x^3/3-x^2-3*x)/3 ; -1 3 | dots -1,0.556 3,-3]]",
       "c": "The solid part goes down from left to right."
      },
      {
       "w": "The graph falls from $x = -1$ to $x = 3$.",
       "r": "Follow the curve between the turning points.",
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
       "w": "$(-1, 3)$",
       "r": "Give the answer as an interval of $x$-values."
      },
      {
       "k": "The point at $x = -1$ is higher than the point at $x = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p1-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "The table gives values of $f$. Which best describes $f$ on $0 \\le x \\le 8$?\n\n$\\begin{array}{c|ccccc} x & 0 & 2 & 4 & 6 & 8 \\\\ \\hline f(x) & 5 & 9 & 12 & 14 & 15 \\end{array}$",
     "opts": [
      {
       "t": "Increasing at a constant rate",
       "fb": "The changes are not equal.",
       "ok": false,
       "y": "Did not subtract neighboring values to compare the changes."
      },
      {
       "t": "Decreasing at a decreasing rate",
       "fb": "The values go up.",
       "ok": false,
       "y": "Read the shrinking changes as a shrinking function."
      },
      {
       "t": "Increasing at an increasing rate",
       "fb": "The changes get smaller, not bigger.",
       "ok": false,
       "y": "Looked at the values, which grow, instead of the changes between them."
      },
      {
       "t": "Increasing at a decreasing rate",
       "fb": "The changes are $4, 3, 2, 1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The inputs are equally spaced, so subtract neighboring outputs. The signs give the direction and the sizes give the concavity."
      },
      {
       "f": "[[plot -1 9 -2 17 | dots 0,5 2,9 4,12 6,14 8,15 | seg 0,5 2,9 -- | seg 2,9 4,12 -- | seg 4,12 6,14 -- | seg 6,14 8,15 -- | step 1 2]]",
       "c": "Every piece rises, and each piece is less steep than the one before."
      },
      {
       "w": "$9 - 5 = 4$, $12 - 9 = 3$, $14 - 12 = 2$, $15 - 14 = 1$",
       "r": "Subtract each value from the next one."
      },
      {
       "w": "All changes are positive and each is smaller than the last.",
       "r": "Describe the signs, then the sizes.",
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
       "k": "The rate over each step is half the change: $2, 1.5, 1, 0.5$, which is falling."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Water flows at a constant rate into a vase that is narrow at the bottom and gets wider toward the top. Let $h(t)$ be the height of the water at time $t$. Which describes the graph of $h$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "Increasing and concave up",
       "fb": "That needs a vase that gets narrower.",
       "ok": false,
       "y": "Thought that a wider vase makes the water climb faster."
      },
      {
       "t": "Decreasing and concave up",
       "fb": "The water is being added.",
       "ok": false,
       "y": "Read \"wider\" as something getting smaller."
      },
      {
       "t": "Increasing and concave down",
       "fb": "The level rises, more slowly as the vase widens.",
       "ok": true
      },
      {
       "t": "Increasing and linear",
       "fb": "The width changes, so the speed of rise changes.",
       "ok": false,
       "y": "Used the constant flow of water as if it were a constant rise in height."
      }
     ],
     "sol": [
      {
       "p": "The same volume of water arrives each second. Ask how much height that volume makes when the vase is wider."
      },
      {
       "f": "[[geo auto 340 170 | poly 0,0 1.2,0 2.6,4 -1.4,4 | dash -0.35,1 1.55,1 | dash -0.7,2 1.9,2 | dash -1.05,3 2.25,3 | arr 5,0 9.6,0 | arr 5,0 5,4.4 | bold 5,0 5.35,1 | bold 5.35,1 6,2 | bold 6,2 7.2,3 | bold 7.2,3 9,4 | tag 9.6,0 s t | tag 5,4.4 w h]]",
       "c": "Each dashed level is the same height above the last, but it takes more water, so it takes longer."
      },
      {
       "w": "A wider part needs more water for each centimeter of height.",
       "r": "Compare the bottom of the vase with the top."
      },
      {
       "w": "So the height increases, more and more slowly.",
       "r": "Turn that into a statement about the rate of change of $h$.",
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
       "k": "A cylinder would give a straight line, so a shape that widens must bend the line downward."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p1-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph shows the temperature $T$, in degrees, of a drink $t$ minutes after it is poured. Which statement is correct?\n\n[[plot -1 16 -2 26 | fn 4+18*0.8^x ; 0 15 | step 5 5 | xl t | yl T]]",
     "opts": [
      {
       "t": "The temperature falls and later rises.",
       "fb": "The curve never goes up.",
       "ok": false,
       "y": "Took the flat part for a turn upward."
      },
      {
       "t": "The temperature falls at a constant rate.",
       "fb": "The graph is not a straight line.",
       "ok": false,
       "y": "Treated any decreasing graph as linear."
      },
      {
       "t": "The temperature always falls, and it falls more slowly as time passes.",
       "fb": "The curve goes down and flattens out.",
       "ok": true
      },
      {
       "t": "The temperature always falls, and it falls faster as time passes.",
       "fb": "The curve gets flatter, not steeper.",
       "ok": false,
       "y": "Mixed up a flattening curve with a steepening one."
      }
     ],
     "sol": [
      {
       "p": "Check the direction first, then compare how steep the curve is at the start and at the end."
      },
      {
       "w": "The curve falls everywhere on $0 \\le t \\le 15$.",
       "r": "Read the direction from left to right."
      },
      {
       "w": "It is steep near $t = 0$ and almost flat near $t = 15$, so the fall slows down.",
       "r": "Compare the steepness at the two ends.",
       "rules": [
        [
         "Concavity",
         "concave up: the rate of change is increasing; concave down: the rate of change is decreasing",
         "the rate of change rises toward $0$, so the graph is concave up"
        ]
       ],
       "y": "The graph bends upward when each step up is bigger than the one before it, and downward when each step up is smaller."
      },
      {
       "k": "In the first $5$ minutes the drop is much larger than in the last $5$ minutes."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read a graph",
     "stem": "The graph of $g$ is made of three line segments.\n\n[[plot -5 5 -4 5 | seg -4,-2 -1,3 cc | seg -1,3 2,-1 cc | seg 2,-1 4,1 cc]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain and the range of $g$.",
       "sol": [
        {
         "p": "The domain is how far the graph reaches from left to right. The range is how far it reaches from bottom to top."
        },
        {
         "w": "Domain $[-4, 4]$",
         "r": "Read the smallest and largest $x$-values on the graph.",
         "m": "A1"
        },
        {
         "w": "Range $[-2, 3]$",
         "r": "Read the lowest and highest $y$-values on the graph.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The lowest point is the left end, $(-4, -2)$, and the highest is the corner $(-1, 3)$."
        }
       ],
       "ans": "Domain $[-4, 4]$, range $[-2, 3]$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the intervals where $g$ is increasing and where $g$ is decreasing.",
       "sol": [
        {
         "p": "Each segment has one direction, so follow the graph segment by segment from left to right."
        },
        {
         "f": "[[plot -5 5 -4 5 | seg -4,-2 -1,3 cc | guide -1,3 2,-1 | seg 2,-1 4,1 cc]]",
         "c": "The solid pieces rise. The dashed piece falls."
        },
        {
         "w": "Increasing on $(-4, -1)$ and $(2, 4)$",
         "r": "List the $x$-intervals of the segments that go up.",
         "m": "A1"
        },
        {
         "w": "Decreasing on $(-1, 2)$",
         "r": "List the $x$-interval of the segment that goes down.",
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
         "k": "The three intervals join end to end and cover the whole domain."
        }
       ],
       "ans": "Increasing on $(-4, -1)$ and $(2, 4)$, decreasing on $(-1, 2)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read a table",
     "stem": "A tank is draining. The table gives the volume $V(t)$, in liters, after $t$ minutes.\n\n$\\begin{array}{c|ccccc} t & 0 & 1 & 2 & 3 & 4 \\\\ \\hline V(t) & 200 & 170 & 146 & 128 & 116 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $V$ increasing or decreasing on $0 \\le t \\le 4$? Give a reason.",
       "sol": [
        {
         "p": "Subtract neighboring values. Their signs tell you the direction."
        },
        {
         "w": "Changes: $-30, -24, -18, -12$",
         "r": "Subtract each volume from the next one.",
         "m": "M1"
        },
        {
         "w": "$V$ is decreasing, because every change is negative.",
         "r": "State the direction with its reason.",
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
         "k": "The last volume, $116$, is well below the first, $200$."
        }
       ],
       "ans": "Decreasing, since all the changes are negative"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the table suggest that the graph of $V$ is concave up or concave down? Give a reason.",
       "sol": [
        {
         "p": "Concavity is about how the rate of change itself changes, so compare the changes with each other."
        },
        {
         "w": "$-30 < -24 < -18 < -12$",
         "r": "Put the changes over equal time steps in order.",
         "m": "M1"
        },
        {
         "w": "Concave up, because the rate of change is increasing.",
         "r": "Name the concavity and give the reason.",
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
         "f": "[[plot -0.4 4.6 -20 220 | dots 0,200 1,170 2,146 3,128 4,116 | seg 0,200 1,170 -- | seg 1,170 2,146 -- | seg 2,146 3,128 -- | seg 3,128 4,116 -- | xl t | yl V (liters) | step 1 40]]",
         "c": "Each piece falls less steeply than the one before, so the shape bends upward."
        },
        {
         "k": "The differences of the changes are $6, 6, 6$, all positive."
        }
       ],
       "ans": "Concave up, since the rate of change is increasing"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Describe in context what your answers to parts (a) and (b) mean.",
       "sol": [
        {
         "p": "Turn \"decreasing\" and \"concave up\" into words about water and time."
        },
        {
         "w": "The tank is losing water, and it drains more slowly as time passes.",
         "r": "Say what happens to the volume and to the speed of draining.",
         "m": "R1"
        },
        {
         "k": "In the first minute $30$ liters leave, and in the fourth minute only $12$."
        }
       ],
       "ans": "The volume falls, and it falls more slowly over time"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p1-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Describe and sketch a journey",
     "stem": "Nok rides from school to a shop. She speeds up for the first $5$ minutes and has then gone $1$ km. She rides at a steady speed for the next $5$ minutes and has then gone $3$ km. She slows down for the last $5$ minutes and stops at the shop, $4$ km from school. Let $d(t)$ be her distance from school after $t$ minutes.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For each of the three time intervals, state whether the graph of $d$ is concave up, linear or concave down.",
       "sol": [
        {
         "p": "Speed is the rate of change of the distance. So ask whether the speed is rising, staying the same or falling."
        },
        {
         "w": "$0 < t < 5$: concave up",
         "r": "Her speed is increasing.",
         "m": "A1"
        },
        {
         "w": "$5 < t < 10$: linear",
         "r": "Her speed is constant.",
         "m": "A1"
        },
        {
         "w": "$10 < t < 15$: concave down",
         "r": "Her speed is decreasing.",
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
         "k": "The distance grows on all three intervals, so only the bending differs."
        }
       ],
       "ans": "Concave up, then linear, then concave down"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch the graph of $d$ for $0 \\le t \\le 15$.",
       "sol": [
        {
         "p": "Plot the three known points first, then join them with the shapes from the speeds."
        },
        {
         "w": "[[plot -1 16 -0.5 5 | fn 0.04x^2 ; 0 5 | fn 1+0.4(x-5) ; 5 10 | fn 3+0.4(x-10)-0.04(x-10)^2 ; 10 15 | pt 5,1 nw (5, 1) | pt 10,3 nw (10, 3) | pt 15,4 n (15, 4) | step 5 1 | xl t | yl d]]",
         "r": "Mark the three points and draw a curve that bends up, then a line, then a curve that bends down.",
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
         "w": "The graph starts at $(0, 0)$, never falls, and is flat at $t = 15$.",
         "r": "Check the start and the end of the ride.",
         "m": "A1"
        },
        {
         "k": "She is at rest at the start and at the end, so the curve is flat at both ends."
        }
       ],
       "ans": "A curve bending up to $(5, 1)$, a line to $(10, 3)$, and a curve bending down to $(15, 4)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p1-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Direction, bending and sign",
     "stem": "The graph of $f$ is shown for $0 \\le x \\le 4$. Its turning points are at $x = 1$ and $x = 3$, and it changes concavity at $x = 2$.\n\n[[plot -1 5 -3 3 | fn x^3-6x^2+9x-2 ; 0 4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the intervals where $f$ is increasing and where it is decreasing.",
       "sol": [
        {
         "p": "The turning points cut the domain into three pieces, and each piece has one direction."
        },
        {
         "w": "Increasing on $(0, 1)$ and $(3, 4)$",
         "r": "Read the pieces where the graph goes up.",
         "m": "A1"
        },
        {
         "w": "Decreasing on $(1, 3)$",
         "r": "Read the piece where the graph goes down.",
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
         "k": "$f(1)$ is above $f(3)$, which fits a fall between them."
        }
       ],
       "ans": "Increasing on $(0, 1)$ and $(3, 4)$, decreasing on $(1, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "On which interval is $f$ both increasing and concave up? Explain.",
       "sol": [
        {
         "p": "Find where each property holds, then look for the overlap."
        },
        {
         "w": "Concave up on $(2, 4)$",
         "r": "The graph bends upward to the right of $x = 2$.",
         "m": "M1",
         "rules": [
          [
           "Point of inflection",
           "a point where the graph changes from concave up to concave down, or the reverse",
           ""
          ]
         ],
         "y": "The rate of change stops increasing and starts decreasing there, or the reverse."
        },
        {
         "f": "[[plot -1 5 -3 3 | fd x^3-6*x^2+9*x-2 ; 0 4 | fn x^3-6*x^2+9*x-2 ; 3 4 | dots 2,0]]",
         "c": "On the solid part the graph rises and bends upward. The bending changes at $x = 2$."
        },
        {
         "w": "Both hold on $(3, 4)$, where $f$ also increases.",
         "r": "Take the overlap with the increasing intervals.",
         "m": "A1"
        },
        {
         "k": "On $(3, 4)$ the graph rises and gets steeper."
        }
       ],
       "ans": "$(3, 4)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student says that $f$ is decreasing wherever $f(x)$ is negative. Use the graph to show that the student is wrong.",
       "sol": [
        {
         "p": "One input where $f$ is negative but rising is enough. Look for a part of the graph below the axis that goes up."
        },
        {
         "f": "[[plot -1 5 -3 3 | fd x^3-6*x^2+9*x-2 ; 0 4 | fn x^3-6*x^2+9*x-2 ; 0 0.268 | dots 0,-2]]",
         "c": "The solid part is below the axis and still rises."
        },
        {
         "w": "Just to the right of $x = 0$ the graph is below the $x$-axis: $f(0) = -2$.",
         "r": "Find a part of the graph with negative values.",
         "m": "M1"
        },
        {
         "w": "There $f$ is increasing, so negative values do not mean that $f$ is decreasing.",
         "r": "State what this shows.",
         "m": "R1"
        },
        {
         "k": "The sign of $f$ is about height, and decreasing is about direction. They are separate facts."
        }
       ],
       "ans": "On the first part of the graph $f$ is negative and increasing"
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
   "title": "Rates of change",
   "skills": "1.2",
   "topic": "How quantities change",
   "uses": [
    1
   ],
   "goal": "Find average rates of change, estimate the rate of change at a point, and say what they mean.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "$f(x) = x^2 + 3x$. What is the average rate of change of $f$ from $x = 1$ to $x = 4$?",
     "opts": [
      {
       "t": "$8$",
       "fb": "$\\dfrac{28 - 4}{3} = 8$.",
       "ok": true
      },
      {
       "t": "$24$",
       "fb": "That is only the change in the output.",
       "ok": false,
       "y": "Found the change in $f$ and did not divide by the change in $x$."
      },
      {
       "t": "$16$",
       "fb": "That is the mean of the two outputs.",
       "ok": false,
       "y": "Averaged the two function values instead of finding a rate."
      },
      {
       "t": "$5$",
       "fb": "That is the rate at one kind of midpoint estimate, not this calculation.",
       "ok": false,
       "y": "Put a single input into an expression such as $2x$ instead of using both ends."
      }
     ],
     "sol": [
      {
       "p": "An average rate of change compares two points: change in output divided by change in input."
      },
      {
       "w": "$f(1) = 4$ and $f(4) = 28$",
       "r": "Work out the output at each end."
      },
      {
       "f": "[[plot -1 5 -4 32 | fn x^2+3*x | seg 1,4 4,28 -- | guide 1,4 4,4 | guide 4,4 4,28 | pt 1,4 se (1, 4) | pt 4,28 nw (4, 28) | tag 2.5,4 s 3 | tag 4,16 e 24 | step 1 4]]",
       "c": "The average rate of change is the slope between the two points."
      },
      {
       "w": "$\\dfrac{28 - 4}{4 - 1} = 8$",
       "r": "Divide the change in output by the change in input.",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 1$, $q = 4$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "k": "A line from $(1, 4)$ rising $8$ for each of $3$ steps ends at $4 + 24 = 28$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The average rate of change of $f$ on $[2, 6]$ is negative. What must be true?",
     "opts": [
      {
       "t": "$f(6) < f(2)$",
       "fb": "The rate has a positive bottom, so the change in $f$ is negative.",
       "ok": true
      },
      {
       "t": "$f$ is decreasing on all of $[2, 6]$",
       "fb": "Only the two ends are compared.",
       "ok": false,
       "y": "Took a fact about two points to be true at every point between them."
      },
      {
       "t": "$f(6) < 0$",
       "fb": "The value can be positive and still smaller.",
       "ok": false,
       "y": "Read \"smaller than before\" as \"below zero\"."
      },
      {
       "t": "$f(x)$ is negative on $[2, 6]$",
       "fb": "A rate says nothing about the sign of the values.",
       "ok": false,
       "y": "Mixed up a negative rate with negative values."
      }
     ],
     "sol": [
      {
       "p": "Write the rate as a fraction and look at which part can be negative."
      },
      {
       "w": "$\\dfrac{f(6) - f(2)}{6 - 2} < 0$",
       "r": "Write what the sentence says.",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 2$, $q = 6$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "f": "[[plot -1 8 -1 7 | dots 2,5 6,2 | seg 2,5 6,2 -- | pt 2,5 n (2, f(2)) | pt 6,2 e (6, f(6))]]",
       "c": "A negative rate means the second point is lower."
      },
      {
       "w": "$f(6) - f(2) < 0$, so $f(6) < f(2)$",
       "r": "The bottom is $4$, which is positive, so the top must be negative."
      },
      {
       "k": "A graph can rise and then fall further, so it need not decrease the whole way."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A ball's height in meters after $t$ seconds is $h(t) = 1 + 20t - 4.9t^2$. What is the average rate of change of $h$ from $t = 1$ to $t = 3$?",
     "opts": [
      {
       "t": "$-0.4$ m/s",
       "fb": "The height at $3$ s is larger than at $1$ s.",
       "ok": false,
       "y": "Subtracted the outputs and inputs in opposite orders."
      },
      {
       "t": "$16.5$ m/s",
       "fb": "That is the mean of the two heights.",
       "ok": false,
       "y": "Averaged the two heights."
      },
      {
       "t": "$0.4$ m/s",
       "fb": "$\\dfrac{16.9 - 16.1}{2} = 0.4$.",
       "ok": true
      },
      {
       "t": "$0.8$ m/s",
       "fb": "That is the change in height, in meters.",
       "ok": false,
       "y": "Stopped before dividing by the $2$ seconds."
      }
     ],
     "sol": [
      {
       "p": "Find the two heights, then divide their difference by the time between them."
      },
      {
       "w": "$h(1) = 16.1$ and $h(3) = 16.9$",
       "r": "Substitute both times."
      },
      {
       "f": "[[plot -0.3 4.4 -2 24 | fn 1+20*x-4.9*x^2 ; 0 4.13 | seg 1,16.1 3,16.9 -- | guide 1,16.1 3,16.1 | guide 3,16.1 3,16.9 | pt 1,16.1 nw (1, 16.1) | pt 3,16.9 ne (3, 16.9) | xl t (s) | yl h (m) | step 1 4]]",
       "c": "The ball goes up and comes down between the two points, so the slope between them is small."
      },
      {
       "w": "$\\dfrac{16.9 - 16.1}{3 - 1} = 0.4$",
       "r": "Divide the change in height by the change in time.",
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
       "k": "The ball goes up and comes back down between these times, so a small net rate is sensible."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The table gives values of $g$. Which calculation gives the best estimate of the rate of change of $g$ at $x = 3$?\n\n$\\begin{array}{c|ccccc} x & 2 & 2.9 & 3 & 3.1 & 4 \\\\ \\hline g(x) & 4 & 8.41 & 9 & 9.61 & 16 \\end{array}$",
     "opts": [
      {
       "t": "$\\dfrac{g(3)}{3}$",
       "fb": "This is not a rate of change.",
       "ok": false,
       "y": "Divided one value by one input."
      },
      {
       "t": "$\\dfrac{g(4) - g(3)}{4 - 3}$",
       "fb": "The interval is long and only on one side.",
       "ok": false,
       "y": "Took the first neighbor to the right without looking for a closer one."
      },
      {
       "t": "$\\dfrac{g(4) - g(2)}{4 - 2}$",
       "fb": "These points are far from $3$.",
       "ok": false,
       "y": "Used a wide interval, which describes a larger part of the graph."
      },
      {
       "t": "$\\dfrac{g(3.1) - g(2.9)}{3.1 - 2.9}$",
       "fb": "It uses the closest points on both sides of $3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The rate at a point is approximated by average rates over short intervals around it."
      },
      {
       "f": "[[plot 1.5 4.5 0 18 | fn x^2 | pt 3,9 nw (3, 9)]]",
       "c": "A short interval around x = 3 is nearly straight."
      },
      {
       "w": "$\\dfrac{9.61 - 8.41}{0.2} = 6$",
       "r": "Use the two inputs closest to $3$.",
       "rules": [
        [
         "Rate of change at a point",
         "average rates of change over smaller and smaller intervals around the point",
         ""
        ]
       ],
       "y": "A very short piece of a smooth curve is almost a straight line, so the slope across it is close to the slope at the point."
      },
      {
       "k": "The one-sided rates, $5.9$ and $6.1$, sit on either side of $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p2-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph of $f$ is shown with four points marked. At which point is the rate of change of $f$ greatest?\n\n[[plot -4 5 -8 8 | fn 4x-x^3/3 ; -3.5 4 | pt -2,-5.33 sw A | pt 0,0 nw B | pt 1.5,4.875 nw C | pt 3,3 ne D]]",
     "opts": [
      {
       "t": "$D$",
       "fb": "The graph is falling at $D$.",
       "ok": false,
       "y": "Ignored the direction: the rate there is negative."
      },
      {
       "t": "$C$",
       "fb": "$C$ is high, but the graph is flatter there.",
       "ok": false,
       "y": "Chose a large value instead of a steep slope."
      },
      {
       "t": "$B$",
       "fb": "The graph climbs most steeply there.",
       "ok": true
      },
      {
       "t": "$A$",
       "fb": "The graph is flat at $A$.",
       "ok": false,
       "y": "Chose a turning point, where the rate of change is $0$."
      }
     ],
     "sol": [
      {
       "p": "Rate of change is steepness with a sign. Compare how fast the graph climbs at each point."
      },
      {
       "f": "[[plot -4 5 -8 8 | fd 4*x-x^3/3 ; -3.5 4 | seg -3,-5.33 -1,-5.33 -- | seg -0.8,-3.2 0.8,3.2 -- | seg 0.7,3.475 2.3,6.275 -- | seg 2.5,5.5 3.5,0.5 -- | pt -2,-5.33 sw A | pt 0,0 nw B | pt 1.5,4.875 nw C | pt 3,3 ne D]]",
       "c": "The short lines show the slope at each point."
      },
      {
       "w": "At $A$ the graph is flat, at $B$ it rises steeply, at $C$ it rises gently and at $D$ it falls.",
       "r": "Read the steepness and direction at each point."
      },
      {
       "w": "$B$",
       "r": "Choose the steepest rise.",
       "rules": [
        [
         "Rate of change at a point",
         "average rates of change over smaller and smaller intervals around the point",
         ""
        ]
       ],
       "y": "A very short piece of a smooth curve is almost a straight line, so the slope across it is close to the slope at the point."
      },
      {
       "k": "Over $[-0.1, 0.1]$ the rate is about $4$, and over $[1.4, 1.6]$ it is about $1.7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Rates from a table",
     "stem": "The table gives the population $P$ of a town $t$ years after $2010$.\n\n$\\begin{array}{c|cccc} t & 0 & 5 & 10 & 15 \\\\ \\hline P(t) & 1200 & 1450 & 1800 & 2300 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the average rate of change of $P$ from $t = 0$ to $t = 10$. Give units.",
       "sol": [
        {
         "p": "Pick out the two columns named in the question and compare them."
        },
        {
         "w": "$\\dfrac{1800 - 1200}{10 - 0}$",
         "r": "Divide the change in population by the change in years.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = 10$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$60$ people per year",
         "r": "Work out the fraction and give its units.",
         "m": "A1"
        },
        {
         "k": "Sixty a year for ten years adds $600$, which takes $1200$ to $1800$."
        }
       ],
       "ans": "$60$ people per year"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the average rate of change from $t = 10$ to $t = 15$, and compare it with your answer to part (a).",
       "sol": [
        {
         "p": "Use the last two columns, then set the two rates side by side."
        },
        {
         "f": "[[plot -1 17 -200 2600 | dots 0,1200 5,1450 10,1800 15,2300 | seg 0,1200 5,1450 -- | seg 5,1450 10,1800 -- | seg 10,1800 15,2300 -- | xl t (years) | yl P | step 5 400]]",
         "c": "The last piece is the steepest."
        },
        {
         "w": "$\\dfrac{2300 - 1800}{15 - 10} = 100$",
         "r": "Divide the change in population by the change in years.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 10$, $q = 15$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$100$ people per year, so the town grows faster than in the first ten years.",
         "r": "Compare with $60$ people per year.",
         "m": "A1"
        },
        {
         "k": "The last five years add $500$, almost as much as the first ten."
        }
       ],
       "ans": "$100$ people per year, a faster growth"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Closing in on a point",
     "stem": "$f(x) = x^3 - 3x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the average rate of change of $f$ on $[1.9, 2]$ and on $[2, 2.1]$.",
       "sol": [
        {
         "p": "Each rate needs the outputs at both ends. Keep three decimal places."
        },
        {
         "w": "$\\dfrac{2 - 1.159}{0.1} = 8.41$",
         "r": "Use $f(1.9) = 1.159$ and $f(2) = 2$.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 1.9$, $q = 2$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$\\dfrac{2.961 - 2}{0.1} = 9.61$",
         "r": "Use $f(2.1) = 2.961$ and $f(2) = 2$.",
         "m": "A1"
        },
        {
         "k": "A larger rate on the right fits a graph that is getting steeper."
        }
       ],
       "ans": "$8.41$ and $9.61$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use your two rates to estimate the rate of change of $f$ at $x = 2$.",
       "sol": [
        {
         "p": "The rate at $2$ lies between the rates just before and just after it."
        },
        {
         "w": "$\\dfrac{8.41 + 9.61}{2}$",
         "r": "Take the mean of the two rates.",
         "m": "M1",
         "rules": [
          [
           "Rate of change at a point",
           "average rates of change over smaller and smaller intervals around the point",
           ""
          ]
         ],
         "y": "A very short piece of a smooth curve is almost a straight line, so the slope across it is close to the slope at the point."
        },
        {
         "w": "About $9$",
         "r": "Round the mean, $9.01$.",
         "m": "A1"
        },
        {
         "k": "Over $[1.99, 2.01]$ the rate is $9.0001$."
        }
       ],
       "ans": "About $9$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Decide whether the rate of change of $f$ is increasing or decreasing near $x = 2$, and state what this says about the graph.",
       "sol": [
        {
         "p": "Compare the rate to the left of $2$ with the rate to the right of $2$."
        },
        {
         "w": "The rate goes from $8.41$ to $9.61$, so it is increasing.",
         "r": "Compare the two rates from left to right.",
         "m": "R1"
        },
        {
         "w": "The graph is concave up near $x = 2$.",
         "r": "Link a growing rate of change to the shape.",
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
         "k": "The graph of $x^3 - 3x$ bends upward for every positive $x$."
        }
       ],
       "ans": "Increasing, so the graph is concave up there"
      }
     ],
     "marks": 6
    },
    {
     "id": "p1-p2-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Cooling tea",
     "stem": "The temperature of a cup of tea, in degrees Celsius, $t$ minutes after it is poured is $T(t) = 20 + 65(0.9)^t$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the average rate of change of $T$ from $t = 0$ to $t = 5$, to three decimal places.",
       "sol": [
        {
         "p": "Find the two temperatures with the calculator, then divide their difference by the time."
        },
        {
         "w": "$T(0) = 85$ and $T(5) = 58.38185$",
         "r": "Substitute both times into $T$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{58.38185 - 85}{5} = -5.324$ degrees per minute",
         "r": "Divide the change in temperature by the change in time.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = 5$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "k": "Five minutes at about $5.3$ degrees per minute is a drop of about $27$ degrees, from $85$ to $58$."
        }
       ],
       "ans": "$-5.324$ degrees per minute"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the average rate of change from $t = 5$ to $t = 10$, to three decimal places.",
       "sol": [
        {
         "p": "The same calculation on the next five minutes."
        },
        {
         "w": "$T(10) = 42.66410\\ldots$",
         "r": "Substitute $t = 10$.",
         "m": "M1"
        },
        {
         "f": "[[plot -0.6 12 -8 96 | fn 20+65*0.9^x ; 0 12 | seg 0,85 5,58.38 -- | seg 5,58.38 10,42.66 -- | dots 0,85 5,58.38 10,42.66 | xl t (min) | yl T (°C) | step 1 20]]",
         "c": "The second secant line is less steep than the first."
        },
        {
         "w": "$\\dfrac{42.66410 - 58.38185}{5} = -3.144$ degrees per minute",
         "r": "Divide the change in temperature by $5$ minutes.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 5$, $q = 10$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "k": "The second drop is smaller, as expected when tea gets closer to room temperature."
        }
       ],
       "ans": "$-3.144$ degrees per minute"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Interpret your two answers in context.",
       "sol": [
        {
         "p": "Say what the sign means, then what the change in size means."
        },
        {
         "w": "Both rates are negative, so the tea is cooling.",
         "r": "Explain the sign.",
         "m": "R1"
        },
        {
         "w": "It cools more slowly in the second five minutes than in the first.",
         "r": "Compare $5.324$ with $3.144$.",
         "m": "R1"
        },
        {
         "k": "A cup cannot cool below the room, so slower cooling is what we expect."
        }
       ],
       "ans": "The tea cools, and it cools more slowly as time passes"
      }
     ],
     "marks": 6
    },
    {
     "id": "p1-p2-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown endpoint",
     "stem": "$g(x) = x^2 - 4x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The average rate of change of $g$ from $x = 1$ to $x = k$, where $k > 1$, is $3$. Find $k$.",
       "sol": [
        {
         "p": "Write the average rate with $k$ as the right endpoint, then solve the equation."
        },
        {
         "f": "[[plot -1 7 -5 14 | fn x^2-4*x | seg 1,-3 6,12 -- | pt 1,-3 sw (1, −3) | pt 6,12 nw (k, k² − 4k) | step 1 2]]",
         "c": "The line between the two points has the slope $3$."
        },
        {
         "w": "$\\dfrac{(k^2 - 4k) - (-3)}{k - 1} = 3$",
         "r": "Use $g(1) = -3$ and $g(k) = k^2 - 4k$.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 1$, $q = k$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$\\dfrac{(k - 1)(k - 3)}{k - 1} = 3$",
         "r": "Factor the top, $k^2 - 4k + 3$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -1$, $q = -3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$k - 3 = 3$, so $k = 6$",
         "r": "Cancel $k - 1$, which is not $0$ because $k > 1$.",
         "m": "A1"
        },
        {
         "k": "Going back, $g(6) = 12$ gives a rate of $\\dfrac{12 - (-3)}{5} = 3$, as given."
        }
       ],
       "ans": "$k = 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that the average rate of change of $g$ from $x = a$ to $x = a + h$, where $h \\ne 0$, is $2a - 4 + h$.",
       "sol": [
        {
         "p": "Put both inputs into $g$, subtract, and look for a factor of $h$."
        },
        {
         "w": "$\\dfrac{((a + h)^2 - 4(a + h)) - (a^2 - 4a)}{h}$",
         "r": "Write the rate with endpoints $a$ and $a + h$.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = a$, $q = a + h$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$\\dfrac{2ah + h^2 - 4h}{h}$",
         "r": "Expand and cancel the terms that appear twice.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$(a + h)^2 = a^2 + 2ah + h^2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$2a - 4 + h$",
         "r": "Divide each term by $h$.",
         "m": "AG"
        },
        {
         "k": "With $a = 1$ and $h = 5$ it gives $3$, the rate from $x = 1$ to $x = 6$."
        }
       ],
       "ans": "$2a - 4 + h$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Use part (b) to state the rate of change of $g$ at $x = a$.",
       "sol": [
        {
         "p": "The rate at a point is what the average rate approaches as the interval shrinks."
        },
        {
         "w": "As $h$ gets close to $0$, the rate gets close to $2a - 4$.",
         "r": "Let the length of the interval shrink.",
         "m": "R1",
         "rules": [
          [
           "Rate of change at a point",
           "average rates of change over smaller and smaller intervals around the point",
           ""
          ]
         ],
         "y": "A very short piece of a smooth curve is almost a straight line, so the slope across it is close to the slope at the point."
        },
        {
         "k": "At the vertex, $x = 2$, this gives $0$, and the graph is flat there."
        }
       ],
       "ans": "$2a - 4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p1-p2-f5",
     "type": "frq",
     "level": "Advanced",
     "title": "Put the rates in order",
     "stem": "The graph of $f$ is shown for $0 \\le x \\le 5$.\n\n[[plot -1 6 -6 5 | grid | fn 4x-x^2 ; 0 5 | dots 0,0 1,3 2,4 3,3 4,0 5,-5]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value of $c$, with $0 < c \\le 5$, for which the average rate of change of $f$ on $[0, c]$ is $0$.",
       "sol": [
        {
         "p": "An average rate of $0$ means no overall change. Look for a second point at the same height as the start."
        },
        {
         "w": "$f(c) = f(0) = 0$",
         "r": "Set the top of the fraction equal to zero.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = c$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$c = 4$",
         "r": "Read where the curve comes back to height $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 6 -6 5 | grid | fn 4x-x^2 ; 0 5 | seg 0,0 4,0 -- | pt 0,0 nw | pt 4,0 ne c]]",
         "c": "The line that joins the two points is horizontal."
        },
        {
         "k": "The curve rises $4$ and then falls $4$ between these inputs, so the total change is $0$."
        }
       ],
       "ans": "$c = 4$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Order these from least to greatest: the average rate on $[1, 2]$, the average rate on $[3, 5]$, the rate of change at $x = 2$, and the rate of change at $x = 3$.",
       "sol": [
        {
         "p": "Each rate is a slope: of a line through two points, or of the curve at one point. Signs will separate most of them."
        },
        {
         "w": "On $[1, 2]$: $\\dfrac{4 - 3}{2 - 1} = 1$",
         "r": "Read $f(1) = 3$ and $f(2) = 4$.",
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
         "w": "On $[3, 5]$: $\\dfrac{-5 - 3}{5 - 3} = -4$",
         "r": "Read $f(3) = 3$ and $f(5) = -5$.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 3$, $q = 5$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "At $x = 2$ the rate is $0$, and at $x = 3$ it is about $\\dfrac{f(4) - f(2)}{4 - 2} = \\dfrac{0 - 4}{2} = -2$",
         "r": "The curve is level at its highest point. For $x = 3$, use a small interval with $3$ in the middle.",
         "m": "M1",
         "rules": [
          [
           "Rate of change at a point",
           "average rates of change over smaller and smaller intervals around the point",
           ""
          ]
         ],
         "y": "A very short piece of a smooth curve is almost a straight line, so the slope across it is close to the slope at the point."
        },
        {
         "f": "[[plot -1 6 -6 5 | grid | fn 4x-x^2 ; 0 5 | segd 1,3 2,4 | segd 3,3 5,-5 | segd 1.2,4 2.8,4 | segd 2.3,4.4 4.2,0.6 | dots 1,3 2,4 3,3 5,-5]]",
         "c": "The dashed line on the right is the steepest downhill."
        },
        {
         "w": "Average rate on $[3, 5]$, rate at $x = 3$, rate at $x = 2$, average rate on $[1, 2]$",
         "r": "Order $-4 < -2 < 0 < 1$.",
         "m": "A1"
        },
        {
         "k": "The graph bends downward everywhere, so the rates must fall from left to right, and they do."
        },
        {
         "n": "$-4$ is less than $-2$. A steep fall is the least rate, even though it is the steepest line."
        }
       ],
       "ans": "$[3, 5]$, then $x = 3$, then $x = 2$, then $[1, 2]$"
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
   "title": "Rates of change in linear and quadratic functions",
   "skills": "1.3",
   "topic": "How quantities change",
   "uses": [
    2
   ],
   "goal": "Use rates of change to tell linear from quadratic functions, and to find missing values.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which table could come from a linear function?",
     "opts": [
      {
       "t": "$x$: $1, 2, 3, 4$ and $f(x)$: $1, 4, 9, 16$",
       "fb": "The changes are $3, 5, 7$.",
       "ok": false,
       "y": "Saw a pattern in the values without checking that the changes are equal."
      },
      {
       "t": "$x$: $1, 2, 3, 4$ and $f(x)$: $2, 4, 8, 16$",
       "fb": "The changes are $2, 4, 8$.",
       "ok": false,
       "y": "Took repeated doubling for a constant change."
      },
      {
       "t": "$x$: $1, 2, 3, 4$ and $f(x)$: $3, 7, 11, 15$",
       "fb": "Every step of $1$ adds $4$.",
       "ok": true
      },
      {
       "t": "$x$: $1, 2, 3, 4$ and $f(x)$: $5, 6, 8, 11$",
       "fb": "The changes are $1, 2, 3$.",
       "ok": false,
       "y": "Took changes that grow by the same amount for a linear pattern."
      }
     ],
     "sol": [
      {
       "p": "A linear function has the same average rate of change over every interval. The inputs are equally spaced, so compare the changes."
      },
      {
       "w": "$7 - 3 = 11 - 7 = 15 - 11 = 4$",
       "r": "Subtract neighboring outputs in the first table.",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         ""
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "k": "The points fit $f(x) = 4x - 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$q$ is a quadratic function. Its average rate of change on $[0, 1]$ is $2$, and on $[1, 2]$ it is $5$. What is its average rate of change on $[2, 3]$?",
     "opts": [
      {
       "t": "$7$",
       "fb": "The rates rise by $3$, not $2$.",
       "ok": false,
       "y": "Added the first rate again instead of the difference between the rates."
      },
      {
       "t": "$12.5$",
       "fb": "The rates do not multiply.",
       "ok": false,
       "y": "Treated the rates as a geometric pattern."
      },
      {
       "t": "$8$",
       "fb": "The rates rise by $3$ each time.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "That would make the function linear from $x = 1$.",
       "ok": false,
       "y": "Assumed the rate stays the same, which is true only for a line."
      }
     ],
     "sol": [
      {
       "p": "For a quadratic the rates over equal intervals change by a constant amount. Find that amount."
      },
      {
       "w": "$5 - 2 = 3$",
       "r": "Find how much the rate changed from one interval to the next.",
       "rules": [
        [
         "Quadratic rates of change",
         "over equal intervals, the average rates of change of a quadratic change by the same amount each time",
         ""
        ]
       ],
       "y": "For $x^2$ the rates over unit steps are $1$, $3$, $5$: they rise by $2$ every time."
      },
      {
       "w": "$5 + 3 = 8$",
       "r": "Add the same amount again."
      },
      {
       "k": "A quadratic with these rates is $1.5x^2 + 0.5x$: $q(3) - q(2) = 15 - 7 = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The table gives a function $f$. Which statement is correct?\n\n$\\begin{array}{c|cccc} x & 0 & 2 & 4 & 6 \\\\ \\hline f(x) & 1 & 5 & 13 & 25 \\end{array}$",
     "opts": [
      {
       "t": "$f$ could be quadratic, with a graph that is concave up",
       "fb": "The changes $4, 8, 12$ rise by $4$ each time.",
       "ok": true
      },
      {
       "t": "$f$ is exponential, because the values grow quickly",
       "fb": "The values are not multiplied by a constant.",
       "ok": false,
       "y": "Judged the type from fast growth alone."
      },
      {
       "t": "$f$ is linear, because the inputs rise by $2$",
       "fb": "Equal inputs alone do not make a function linear.",
       "ok": false,
       "y": "Looked at the inputs and not at the changes in the outputs."
      },
      {
       "t": "$f$ could be quadratic, with a graph that is concave down",
       "fb": "The rate of change is rising.",
       "ok": false,
       "y": "Mixed up the direction of concavity."
      }
     ],
     "sol": [
      {
       "p": "Take first differences, then differences of those."
      },
      {
       "f": "[[geo auto 330 130 | name 0,2 1 | name 3,2 5 | name 6,2 13 | name 9,2 25 | name 1.5,1 4 | name 4.5,1 8 | name 7.5,1 12 | seg 0.3,1.75 1.15,1.28 | seg 2.7,1.75 1.85,1.28 | seg 3.3,1.75 4.15,1.28 | seg 5.7,1.75 4.85,1.28 | seg 6.3,1.75 7.15,1.28 | seg 8.7,1.75 7.85,1.28 | name 3,0 4 | name 6,0 4 | seg 1.8,0.75 2.65,0.28 | seg 4.2,0.75 3.35,0.28 | seg 4.8,0.75 5.65,0.28 | seg 7.2,0.75 6.35,0.28]]",
       "c": "First differences in the middle row, second differences in the bottom row."
      },
      {
       "w": "First differences: $4, 8, 12$",
       "r": "Subtract neighboring values."
      },
      {
       "w": "Second differences: $4, 4$",
       "r": "Subtract the first differences.",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         ""
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "w": "The rate of change is increasing, so the graph is concave up.",
       "r": "Read the sign of the second differences.",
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
       "k": "The formula $f(x) = 0.5x^2 + x + 1$ reproduces the listed outputs $1, 5, 13, 25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the average rate of change of $q(x) = 2x^2 - x$ from $x = 1$ to $x = 3$?",
     "opts": [
      {
       "t": "$8$",
       "fb": "That is the mean of $q(1)$ and $q(3)$.",
       "ok": false,
       "y": "Averaged the outputs."
      },
      {
       "t": "$14$",
       "fb": "That is the change in $q$.",
       "ok": false,
       "y": "Did not divide by the length of the interval."
      },
      {
       "t": "$3$",
       "fb": "That is the rate at $x = 1$.",
       "ok": false,
       "y": "Used the rate at one end for the whole interval."
      },
      {
       "t": "$7$",
       "fb": "$\\dfrac{15 - 1}{2} = 7$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the outputs at the two ends."
      },
      {
       "w": "$q(1) = 1$ and $q(3) = 15$",
       "r": "Substitute the endpoints."
      },
      {
       "f": "[[plot -1 4 -3 18 | fn 2*x^2-x | seg 1,1 3,15 -- | guide 1,1 3,1 | guide 3,1 3,15 | pt 1,1 nw (1, 1) | pt 3,15 nw (3, 15) | tag 2.2,1 n 2 | tag 3,8 e 14 | step 1 3]]",
       "c": "Rise over run between the two points."
      },
      {
       "w": "$\\dfrac{15 - 1}{3 - 1} = 7$",
       "r": "Divide the change in output by the change in input.",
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
       "k": "For a quadratic the rate over an interval equals the rate at its middle: at $x = 2$ it is $4(2) - 1 = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p3-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A quadratic function has average rates of change $10$, $6$ and $2$ on three equal intervals in order. What is its average rate of change on the next interval, and how is its graph curved?",
     "opts": [
      {
       "t": "$-2$, concave down",
       "fb": "The rate drops by $4$ each time.",
       "ok": true
      },
      {
       "t": "$0$, concave down",
       "fb": "The rate drops by $4$, not by $2$.",
       "ok": false,
       "y": "Used half of the common difference."
      },
      {
       "t": "$-2$, concave up",
       "fb": "A falling rate bends the graph downward.",
       "ok": false,
       "y": "Attached the wrong concavity to a decreasing rate."
      },
      {
       "t": "$6$, linear",
       "fb": "The rates are not equal.",
       "ok": false,
       "y": "Treated the pattern as turning back."
      }
     ],
     "sol": [
      {
       "p": "Find the constant change between the rates, then read its sign."
      },
      {
       "w": "$6 - 10 = 2 - 6 = -4$",
       "r": "Subtract neighboring rates.",
       "rules": [
        [
         "Quadratic rates of change",
         "over equal intervals, the average rates of change of a quadratic change by the same amount each time",
         ""
        ]
       ],
       "y": "For $x^2$ the rates over unit steps are $1$, $3$, $5$: they rise by $2$ every time."
      },
      {
       "f": "[[plot -0.5 4.6 -2 22 | dots 0,0 1,10 2,16 3,18 4,16 | seg 0,0 1,10 -- | seg 1,10 2,16 -- | seg 2,16 3,18 -- | seg 3,18 4,16 -- | tag 0.5,5 e slope 10 | tag 1.5,13 e slope 6 | tag 2.5,17 n slope 2 | tag 3.6,17.2 ne slope ? | step 1 4]]",
       "c": "One example with intervals of width $1$. The slopes drop by $4$ each time."
      },
      {
       "w": "$2 - 4 = -2$",
       "r": "Continue the pattern."
      },
      {
       "w": "The rate of change is decreasing, so the graph is concave down.",
       "r": "Use the sign of the change.",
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
       "k": "The function still rose on the third interval and falls on the fourth, which is a turning point near the top of the curve."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Is it linear?",
     "stem": "The table gives values of a function $f$.\n\n$\\begin{array}{c|cccc} x & 2 & 5 & 8 & 11 \\\\ \\hline f(x) & 20 & 14 & 8 & 2 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use average rates of change to show that $f$ could be linear.",
       "sol": [
        {
         "p": "A linear function has one rate everywhere. Check the rate on each interval."
        },
        {
         "w": "$\\dfrac{14 - 20}{3} = \\dfrac{8 - 14}{3} = \\dfrac{2 - 8}{3} = -2$",
         "r": "Find the rate on each of the three intervals.",
         "m": "M1",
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
         "f": "[[plot -1 13 -2 24 | dots 2,20 5,14 8,8 11,2 | line -2,24 | step 1 4]]",
         "c": "All four points are on one line."
        },
        {
         "w": "The rate is the same on every interval, so $f$ could be linear.",
         "r": "State the conclusion.",
         "m": "R1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           ""
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "k": "The inputs rise by $3$ and the outputs fall by $6$ every time."
        }
       ],
       "ans": "All three rates are $-2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write an expression for $f(x)$.",
       "sol": [
        {
         "p": "The slope is the constant rate. One point then fixes the line."
        },
        {
         "w": "$f(x) - 20 = -2(x - 2)$",
         "r": "Use the slope $-2$ and the point $(2, 20)$.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -2$, $x_1 = 2$, $y_1 = 20$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$f(x) = 24 - 2x$",
         "r": "Expand and add $20$.",
         "m": "A1"
        },
        {
         "k": "$f(11) = 24 - 22 = 2$, the last entry in the table."
        }
       ],
       "ans": "$f(x) = 24 - 2x$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the quadratic",
     "stem": "The table gives values of a function $g$.\n\n$\\begin{array}{c|ccccc} x & 0 & 1 & 2 & 3 & 4 \\\\ \\hline g(x) & 3 & 4 & 9 & 18 & 31 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why $g$ could be quadratic.",
       "sol": [
        {
         "p": "Look for a constant second difference."
        },
        {
         "f": "[[geo auto 330 130 | name 0,2 3 | name 3,2 4 | name 6,2 9 | name 9,2 18 | name 12,2 31 | name 1.5,1 1 | name 4.5,1 5 | name 7.5,1 9 | name 10.5,1 13 | seg 0.3,1.75 1.15,1.28 | seg 2.7,1.75 1.85,1.28 | seg 3.3,1.75 4.15,1.28 | seg 5.7,1.75 4.85,1.28 | seg 6.3,1.75 7.15,1.28 | seg 8.7,1.75 7.85,1.28 | seg 9.3,1.75 10.15,1.28 | seg 11.7,1.75 10.85,1.28 | name 3,0 4 | name 6,0 4 | name 9,0 4 | seg 1.8,0.75 2.65,0.28 | seg 4.2,0.75 3.35,0.28 | seg 4.8,0.75 5.65,0.28 | seg 7.2,0.75 6.35,0.28 | seg 7.8,0.75 8.65,0.28 | seg 10.2,0.75 9.35,0.28]]",
         "c": "First differences in the middle row, second differences in the bottom row."
        },
        {
         "w": "First differences: $1, 5, 9, 13$",
         "r": "Subtract neighboring values.",
         "m": "M1"
        },
        {
         "w": "Second differences are all $4$, so $g$ could be quadratic.",
         "r": "Subtract again and state the conclusion.",
         "m": "R1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           ""
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "k": "The rate of change keeps rising, so the graph bends upward."
        }
       ],
       "ans": "The second differences are constant at $4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $g(x)$ in the form $ax^2 + bx + c$.",
       "sol": [
        {
         "p": "The second difference gives $a$, the value at $0$ gives $c$, and one more point gives $b$."
        },
        {
         "w": "$2a = 4$, so $a = 2$",
         "r": "For steps of $1$ the second difference is $2a$.",
         "m": "M1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           ""
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "w": "$c = g(0) = 3$ and $g(1) = 2 + b + 3 = 4$",
         "r": "Use the first two entries of the table.",
         "m": "M1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "$g(0) = c$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "$g(x) = 2x^2 - x + 3$",
         "r": "Solve $b = -1$ and write the function.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 5 -4 34 | dots 0,3 1,4 2,9 3,18 4,31 | fn 2*x^2-x+3 | step 1 4]]",
         "c": "The curve $y = 2x^2 - x + 3$ passes through every point of the table."
        },
        {
         "k": "$g(4) = 32 - 4 + 3 = 31$, the last entry."
        }
       ],
       "ans": "$g(x) = 2x^2 - x + 3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p3-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A missing value",
     "stem": "$h$ is a quadratic function. The table gives some of its values.\n\n$\\begin{array}{c|cccc} x & 1 & 3 & 5 & 7 \\\\ \\hline h(x) & 4 & 14 & 32 & w \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the value of $w$.",
       "sol": [
        {
         "p": "The inputs are equally spaced, so the changes in $h$ rise by a constant amount. Let $w$ be the missing output."
        },
        {
         "w": "$14 - 4 = 10$ and $32 - 14 = 18$",
         "r": "Find the known changes.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 320 130 | name 0,2 4 | name 3,2 14 | name 6,2 32 | name 9,2 w | name 1.5,1 10 | name 4.5,1 18 | name 7.5,1 ? | name 3,0 8 | name 6,0 8 | seg 0.3,1.75 1.15,1.28 | seg 2.6999999999999997,1.75 1.85,1.28 | seg 3.3,1.75 4.1499999999999995,1.28 | seg 5.699999999999999,1.75 4.85,1.28 | seg 6.3,1.75 7.1499999999999995,1.28 | seg 8.7,1.75 7.85,1.28 | seg 1.8,0.75 2.65,0.28 | seg 4.2,0.75 3.35,0.28 | seg 4.8,0.75 5.6499999999999995,0.28 | seg 7.199999999999999,0.75 6.35,0.28]]",
         "c": "The bottom row must stay constant, because $h$ is quadratic."
        },
        {
         "w": "$18 - 10 = 8$, so the next change is $18 + 8 = 26$",
         "r": "Continue the constant second difference.",
         "m": "M1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           ""
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "w": "$w = 32 + 26 = 58$",
         "r": "Add the next change to the last known value.",
         "m": "A1"
        },
        {
         "k": "The rates $5, 9, 13$ rise by $4$ each time."
        }
       ],
       "ans": "$w = 58$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is the graph of $h$ concave up or concave down? Use average rates of change to explain.",
       "sol": [
        {
         "p": "Divide each change by the length of its interval, then see whether the rates rise or fall."
        },
        {
         "w": "Rates: $5, 9, 13$",
         "r": "Divide the changes $10, 18, 26$ by $2$.",
         "m": "M1",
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
         "f": "[[plot -1 8 -6 64 | dots 1,4 3,14 5,32 7,58 | seg 1,4 3,14 -- | seg 3,14 5,32 -- | seg 5,32 7,58 -- | tag 2,9 se slope 5 | tag 4,23 se slope 9 | tag 6,45 se slope 13 | step 1 10]]",
         "c": "Each piece is steeper than the one before."
        },
        {
         "w": "Concave up, because the rate of change is increasing.",
         "r": "State the concavity with its reason.",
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
         "k": "A quadratic with a positive second difference opens upward."
        }
       ],
       "ans": "Concave up, since the rates $5, 9, 13$ increase"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p3-f5",
     "type": "frq",
     "level": "On-level",
     "title": "One rate everywhere",
     "stem": "$f$ is a linear function with $f(7) - f(3) = -10$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the rate of change of $f$.",
       "sol": [
        {
         "p": "The difference of two outputs is given. Compare it with the difference of their inputs."
        },
        {
         "w": "$\\dfrac{f(7) - f(3)}{7 - 3} = \\dfrac{-10}{4} = -2.5$",
         "r": "Divide the change in output by the change in input.",
         "m": "A1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 3$, $q = 7$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "k": "Four steps of $-2.5$ make a change of $-10$."
        }
       ],
       "ans": "$-2.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f(26) - f(20)$.",
       "sol": [
        {
         "p": "Neither output is known, and neither is needed. A linear function has the same rate on every interval."
        },
        {
         "w": "$26 - 20 = 6$",
         "r": "Find the length of the new interval.",
         "m": "M1",
         "rules": [
          [
           "Linear and exponential change",
           "over equal input steps a linear function adds a fixed amount and an exponential function multiplies by a fixed factor",
           "the change for each step of $1$ is $-2.5$"
          ]
         ],
         "y": "A constant slope adds the same rise each time, while $ab^x$ picks up one more factor of $b$ each time."
        },
        {
         "w": "$6 \\times (-2.5) = -15$",
         "r": "Multiply the length by the constant rate.",
         "m": "A1"
        },
        {
         "k": "The new interval is $1.5$ times as long as the first one, and $1.5 \\times (-10) = -15$."
        }
       ],
       "ans": "$-15$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Given that $f(3) = 8$, find $f(0)$.",
       "sol": [
        {
         "p": "Walk back from $x = 3$ to $x = 0$. Going left undoes the fall."
        },
        {
         "w": "$f(3) - f(0) = 3 \\times (-2.5) = -7.5$",
         "r": "Write the change from $0$ to $3$.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 0$, $q = 3$, and the rate is $-2.5$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$f(0) = 8 + 7.5 = 15.5$",
         "r": "Solve for the starting value.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -5 18 | fn 15.5-2.5x | pt 0,15.5 ne (0, 15.5) | pt 3,8 ne (3, 8) | pt 7,-2 ne (7, −2) | step 1 5]]",
         "c": "From $x = 3$ to $x = 7$ the line falls by $10$."
        },
        {
         "k": "The rule $f(x) = 15.5 - 2.5x$ gives $f(7) = -2$, which is $10$ less than $f(3) = 8$."
        }
       ],
       "ans": "$15.5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p3-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Build from two rates",
     "stem": "$f$ is a quadratic function with $f(0) = 5$. Its average rate of change on $[0, 2]$ is $1$, and on $[2, 4]$ it is $9$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find an expression for $f(x)$.",
       "sol": [
        {
         "p": "Write $f(x) = ax^2 + bx + 5$, then turn each rate into an equation in $a$ and $b$."
        },
        {
         "w": "$\\dfrac{(4a + 2b + 5) - 5}{2} = 2a + b = 1$",
         "r": "Use the rate on $[0, 2]$ for $f(x) = ax^2 + bx + 5$.",
         "m": "M1",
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
         "w": "$\\dfrac{(16a + 4b + 5) - (4a + 2b + 5)}{2} = 6a + b = 9$",
         "r": "Use the rate on $[2, 4]$.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 2$, $q = 4$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "$4a = 8$, so $a = 2$ and $b = -3$",
         "r": "Subtract the first equation from the second.",
         "m": "A1"
        },
        {
         "w": "$f(x) = 2x^2 - 3x + 5$",
         "r": "Put the values back into the form.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 5 -4 30 | fn 2*x^2-3*x+5 | seg 0,5 2,7 -- | seg 2,7 4,25 -- | dots 0,5 2,7 4,25 | tag 1,6 nw slope 1 | tag 3,16 nw slope 9 | step 1 5]]",
         "c": "The two secant lines have the slopes that were given."
        },
        {
         "k": "$f(2) = 7$ and $f(4) = 25$, so the rates are $1$ and $9$."
        }
       ],
       "ans": "$f(x) = 2x^2 - 3x + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Without using your expression for $f(x)$, find the average rate of change on $[4, 6]$.",
       "sol": [
        {
         "p": "The intervals have equal lengths, so the rates of a quadratic form a steady pattern."
        },
        {
         "w": "$9 - 1 = 8$",
         "r": "Find the change in the rate from one interval to the next.",
         "m": "M1",
         "rules": [
          [
           "Quadratic rates of change",
           "over equal intervals, the average rates of change of a quadratic change by the same amount each time",
           ""
          ]
         ],
         "y": "For $x^2$ the rates over unit steps are $1$, $3$, $5$: they rise by $2$ every time."
        },
        {
         "w": "$9 + 8 = 17$",
         "r": "Add the same change once more.",
         "m": "A1"
        },
        {
         "k": "With the expression, $f(6) - f(4) = 59 - 25 = 34$, and $34 \\div 2 = 17$."
        }
       ],
       "ans": "$17$"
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
   "title": "Polynomial functions and rates of change",
   "skills": "1.4",
   "topic": "Polynomials",
   "uses": [
    1,
    2
   ],
   "goal": "Find local and global extrema and points of inflection, and link them to how the function changes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which statement must be true for every polynomial of degree $4$?",
     "opts": [
      {
       "t": "It has a global maximum or a global minimum",
       "fb": "Both ends go the same way.",
       "ok": true
      },
      {
       "t": "It has three local extrema",
       "fb": "It can have only one.",
       "ok": false,
       "y": "Took the greatest possible number of turning points for the actual number."
      },
      {
       "t": "It has four real zeros",
       "fb": "It may have none.",
       "ok": false,
       "y": "Took the number of complex zeros to be the number of real zeros."
      },
      {
       "t": "It has two points of inflection",
       "fb": "$x^4$ has none.",
       "ok": false,
       "y": "Assumed that every quartic changes concavity."
      }
     ],
     "sol": [
      {
       "p": "Think about what an even degree does to the two ends of the graph."
      },
      {
       "f": "[[plot -3 3 -2 14 | fn x^4+2]]",
       "c": "A quartic with one extremum, no zeros and no inflection."
      },
      {
       "w": "The two ends both rise or both fall, so there is a lowest or a highest point.",
       "r": "Follow the end behavior.",
       "rules": [
        [
         "Even degree extremum",
         "a polynomial of even degree has a global maximum or a global minimum",
         ""
        ]
       ],
       "y": "Both ends go the same way, so the graph has a lowest point when they rise and a highest point when they fall."
      },
      {
       "k": "$x^4 + 2$ rules out the other three statements."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "At a point of inflection of a polynomial, which is true?",
     "opts": [
      {
       "t": "The rate of change is $0$",
       "fb": "It need not be.",
       "ok": false,
       "y": "Assumed that the graph is flat there."
      },
      {
       "t": "The function switches between increasing and decreasing",
       "fb": "That describes a local extremum.",
       "ok": false,
       "y": "Mixed up an inflection point with a turning point."
      },
      {
       "t": "The function is $0$",
       "fb": "Inflection has nothing to do with zeros.",
       "ok": false,
       "y": "Mixed up an inflection point with an $x$-intercept."
      },
      {
       "t": "The rate of change switches between increasing and decreasing",
       "fb": "That is where the concavity changes.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An inflection point is about concavity, and concavity is about the rate of change."
      },
      {
       "f": "[[plot -3 3 -6 6 | fn x^3-3x | pt 0,0 ne (0, 0)]]",
       "c": "The cubic changes from concave down to concave up at (0, 0)."
      },
      {
       "w": "The graph changes concavity, so its rate of change turns from falling to rising, or the reverse.",
       "r": "Translate concavity into the rate of change.",
       "rules": [
        [
         "Point of inflection",
         "a point where the graph changes from concave up to concave down, or the reverse",
         ""
        ]
       ],
       "y": "The rate of change stops increasing and starts decreasing there, or the reverse."
      },
      {
       "k": "At $(0, 0)$ on $y = x^3 - 3x$ the slope is $-3$, not $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A polynomial $p$ has zeros at $x = -2$ and $x = 5$, and it is not $0$ between them. What must be true on $(-2, 5)$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$p$ has a local maximum",
       "fb": "The graph might dip below the axis instead.",
       "ok": false,
       "y": "Assumed the graph goes above the axis."
      },
      {
       "t": "$p$ has a point of inflection",
       "fb": "A parabola has none.",
       "ok": false,
       "y": "Assumed every curve changes concavity."
      },
      {
       "t": "$p$ has a zero",
       "fb": "The question says it has none there.",
       "ok": false,
       "y": "Looked for a zero between zeros."
      },
      {
       "t": "$p$ has at least one local maximum or minimum",
       "fb": "It leaves the axis and has to come back.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Picture leaving the axis at one zero and returning at the other."
      },
      {
       "f": "[[plot -4 7 -14 6 | fn (x+2)(x-5) ; -3 6 | pt -2,0 sw −2 | pt 5,0 se 5]]",
       "c": "One example, dipping below the axis."
      },
      {
       "w": "The graph must turn around to return to $0$.",
       "r": "Follow the graph from one zero to the other.",
       "rules": [
        [
         "Extrema between zeros",
         "between two different real zeros, a polynomial has a local maximum or minimum",
         ""
        ]
       ],
       "y": "The graph leaves the axis at one zero and has to turn back to reach the next one."
      },
      {
       "k": "$(x + 2)(x - 5)$ has only a minimum, and its negative has only a maximum."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of the quartic $f(x) = \\dfrac{x^4}{4} - 2x^2$ is shown. Which statement is true?\n\n[[plot -4 4 -6 6 | fn x^4/4-2x^2]]",
     "opts": [
      {
       "t": "$f$ has only one global minimum, at $x = 2$",
       "fb": "The point at $x = -2$ is just as low.",
       "ok": false,
       "y": "Saw only one of two equal lowest points."
      },
      {
       "t": "$f$ has no local extrema",
       "fb": "The graph turns three times.",
       "ok": false,
       "y": "Looked only at the ends of the graph."
      },
      {
       "t": "$f$ has a global maximum at $x = 0$",
       "fb": "The graph goes higher at the ends.",
       "ok": false,
       "y": "Took a local maximum for the highest point of the whole graph."
      },
      {
       "t": "$f$ has a global minimum at two inputs, and a local maximum that is not global",
       "fb": "Both low points have the same height, $-4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Sort the turning points into highest and lowest, then compare them with the ends."
      },
      {
       "f": "[[plot -4 4 -6 6 | fn x^4/4-2x^2 | pt -2,-4 sw (−2, −4) | pt 0,0 n (0, 0) | pt 2,-4 se (2, −4)]]",
       "c": "The three turning points."
      },
      {
       "w": "Lowest value $-4$, reached at $x = \\pm 2$. The point $(0, 0)$ is only a local maximum.",
       "r": "Compare the turning points with the rest of the graph.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "$f(4) = 32$, which is far above $f(0) = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p4-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "Use a graphing calculator. $p(x) = x^3 - 4x^2 - 3x + 6$. Which is the local maximum point of $p$, to three decimal places?",
     "opts": [
      {
       "t": "$(6.519, -0.333)$",
       "fb": "The coordinates are the wrong way round.",
       "ok": false,
       "y": "Swapped input and output."
      },
      {
       "t": "$(1.333, -2.741)$",
       "fb": "That is the point of inflection.",
       "ok": false,
       "y": "Picked the middle of the curve, where it changes concavity."
      },
      {
       "t": "$(-0.333, 6.519)$",
       "fb": "The graph turns from rising to falling there.",
       "ok": true
      },
      {
       "t": "$(3, -12)$",
       "fb": "That is the local minimum.",
       "ok": false,
       "y": "Read the low turning point instead of the high one."
      }
     ],
     "sol": [
      {
       "p": "Graph the cubic and use the maximum command of the calculator."
      },
      {
       "f": "[[plot -3 6 -15 10 | fn x^3-4x^2-3x+6]]",
       "c": "The graph on the calculator."
      },
      {
       "w": "Maximum at $x = -0.333\\ldots$, $y = 6.5185\\ldots$",
       "r": "In Graph, choose G-Solv, then MAX.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "$p(-0.5) = 6.375$ and $p(0) = 6$ are both lower."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Turning points from a graph",
     "stem": "The graph of $f(x) = x^3 - 3x$ is shown for all real $x$. Its turning points are at $x = -1$ and $x = 1$.\n\n[[plot -3 3 -5 5 | fn x^3-3x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the coordinates of the local maximum and the local minimum.",
       "sol": [
        {
         "p": "Put each given $x$-value into $f$ to find the height."
        },
        {
         "f": "[[plot -3 3 -5 5 | fn x^3-3*x | pt -1,2 n (?, ?) | pt 1,-2 s (?, ?)]]",
         "c": "Read the highest and lowest points nearby."
        },
        {
         "w": "Local maximum $(-1, 2)$",
         "r": "Substitute $x = -1$.",
         "m": "A1"
        },
        {
         "w": "Local minimum $(1, -2)$",
         "r": "Substitute $x = 1$.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "k": "The graph shows a hill on the left and a valley on the right."
        }
       ],
       "ans": "Maximum $(-1, 2)$, minimum $(1, -2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why $f$ has no global maximum and no global minimum.",
       "sol": [
        {
         "p": "Look at what the graph does far to the left and far to the right."
        },
        {
         "w": "As $x$ increases without bound, $f(x)$ increases without bound, so there is no highest value.",
         "r": "Follow the right end.",
         "m": "R1"
        },
        {
         "w": "As $x$ decreases without bound, $f(x)$ decreases without bound, so there is no lowest value.",
         "r": "Follow the left end.",
         "m": "R1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$ is odd"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "k": "$f(10) = 970$ is already far above the local maximum."
        }
       ],
       "ans": "The values grow without bound at one end and fall without bound at the other"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Extrema on a closed domain",
     "stem": "Use a graphing calculator. $f(x) = -2x^3 + 3x^2 + 12x - 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of the local minimum and the local maximum.",
       "sol": [
        {
         "p": "Graph the cubic in a window that shows both turns, then use the calculator's commands."
        },
        {
         "f": "[[plot -3 4 -15 20 | fn -2x^3+3x^2+12x-4]]",
         "c": "Graph in a window that shows both turning points."
        },
        {
         "w": "Local minimum $(-1, -11)$",
         "r": "In Graph, choose G-Solv, then MIN.",
         "m": "A1"
        },
        {
         "w": "Local maximum $(2, 16)$",
         "r": "In Graph, choose G-Solv, then MAX.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "k": "The two heights the rate uses are $f(-1) = -11$ and $f(2) = 16$."
        }
       ],
       "ans": "Minimum $(-1, -11)$, maximum $(2, 16)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the intervals where $f$ is increasing and where it is decreasing.",
       "sol": [
        {
         "p": "The two turning points split the graph into three parts."
        },
        {
         "w": "Increasing on $(-1, 2)$",
         "r": "Read the part between the minimum and the maximum.",
         "m": "A1"
        },
        {
         "w": "Decreasing on $(-\\infty, -1)$ and $(2, \\infty)$",
         "r": "Read the parts outside the turning points.",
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
         "k": "A negative leading coefficient makes the right end fall, which matches."
        }
       ],
       "ans": "Increasing on $(-1, 2)$, decreasing on $(-\\infty, -1)$ and $(2, \\infty)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Now let the domain of $f$ be $-2 \\le x \\le 3$. Find the global maximum and global minimum values.",
       "sol": [
        {
         "p": "On a closed domain the extreme values are at turning points or at the ends. Compare all four."
        },
        {
         "w": "$f(-2) = 0$ and $f(3) = 5$",
         "r": "Work out the values at the two ends.",
         "m": "M1"
        },
        {
         "w": "Candidates: $0, -11, 16, 5$",
         "r": "List them with the turning point values.",
         "m": "M1"
        },
        {
         "w": "Global maximum $16$, global minimum $-11$",
         "r": "Choose the largest and the smallest.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "k": "Both extreme values happen at turning points here, not at the ends."
        }
       ],
       "ans": "Maximum $16$, minimum $-11$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p1-p4-f3",
     "type": "frq",
     "level": "On-level",
     "title": "The largest box",
     "stem": "Equal squares of side $x$ cm are cut from the corners of a $20$ cm by $14$ cm card, and the sides are folded up to make an open box.\n\n[[geo auto | poly 0,0 20,0 20,14 0,14 | dash 3,0 3,3 0,3 | dash 17,0 17,3 20,3 | dash 3,14 3,11 0,11 | dash 17,14 17,11 20,11 | dim 0,0 20,0 20 | dim 20,0 20,14 14 | side 0,0 3,0 x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the volume $V(x)$ of the box and state the domain that makes sense.",
       "sol": [
        {
         "p": "The height of the box is $x$. Each side of the base loses $x$ at both ends."
        },
        {
         "w": "$V(x) = x(20 - 2x)(14 - 2x)$",
         "r": "Multiply height, length and width.",
         "m": "M1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "length $20 - 2x$, width $14 - 2x$, height $x$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$0 < x < 7$",
         "r": "Every side length has to be positive.",
         "m": "A1"
        },
        {
         "k": "At $x = 7$ the width is $0$, so there is no box."
        }
       ],
       "ans": "$V(x) = x(20 - 2x)(14 - 2x)$, $0 < x < 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $x$ that gives the greatest volume, and that volume.",
       "sol": [
        {
         "p": "Graph $V$ on its domain and find the local maximum."
        },
        {
         "f": "[[plot -1 8 -50 380 | fn x(20-2x)(14-2x) ; 0 7 | step 1 100]]",
         "c": "The graph of V on its domain."
        },
        {
         "w": "$x = 2.704$ cm",
         "r": "In Graph, choose G-Solv, then MAX.",
         "m": "A1"
        },
        {
         "w": "$V = 339.02$ cm$^3$",
         "r": "Read the $y$-value at the maximum.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "k": "$V(2) = 320$ and $V(3) = 336$ are both a little smaller."
        }
       ],
       "ans": "$x = 2.704$ cm, $V = 339.02$ cm$^3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p4-f5",
     "type": "frq",
     "level": "On-level",
     "title": "What must be true?",
     "stem": "The table describes a polynomial $p$, whose domain is all real numbers.\n\n$\\begin{array}{c|c} x & p(x) \\\\ \\hline x < -3 & \\text{decreasing} \\\\ -3 & -1 \\\\ -3 < x < 1 & \\text{increasing} \\\\ 1 & 4 \\\\ 1 < x < 5 & \\text{increasing} \\\\ 5 & 9 \\\\ x > 5 & \\text{decreasing} \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the coordinates of each local extremum of $p$. Explain why there is none at $x = 1$.",
       "sol": [
        {
         "p": "A local extremum needs a switch between rising and falling. Read the words just before and just after each listed input."
        },
        {
         "w": "Local minimum $(-3, -1)$",
         "r": "$p$ falls before $-3$ and rises after it.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "w": "Local maximum $(5, 9)$",
         "r": "$p$ rises before $5$ and falls after it.",
         "m": "A1"
        },
        {
         "w": "$p$ is increasing on both sides of $x = 1$, so it does not turn there",
         "r": "Compare the two neighbors of $x = 1$.",
         "m": "R1"
        },
        {
         "k": "Nearby outputs settle it: just left of $1$ they are below $4$, and just right they are above $4$."
        }
       ],
       "ans": "Minimum $(-3, -1)$, maximum $(5, 9)$; $p$ keeps rising through $x = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is the degree of $p$ odd or even, and what is the sign of its leading coefficient?",
       "sol": [
        {
         "p": "The first and last rows describe the two ends. Think about where a polynomial goes when it is decreasing forever."
        },
        {
         "w": "As $x \\to -\\infty$, $p(x) \\to \\infty$, and as $x \\to \\infty$, $p(x) \\to -\\infty$",
         "r": "Read the first and last rows. A nonconstant polynomial cannot level off.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "Odd degree, negative leading coefficient",
         "r": "Match opposite ends with an odd degree. The right end falls, so the sign is negative.",
         "m": "A1"
        },
        {
         "k": "$y = -x^3$ has the same two ends, and it has degree $3$ and leading coefficient $-1$."
        }
       ],
       "ans": "Odd degree, negative leading coefficient"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "How many real zeros does $p$ have? Justify your answer.",
       "sol": [
        {
         "p": "Follow the height from left to right and count each time it must pass $0$."
        },
        {
         "w": "Before $x = -3$ the values fall from large positive numbers to $-1$, so there is one zero",
         "r": "Use the change of sign on a stretch where $p$ only falls.",
         "m": "R1",
         "rules": [
          [
           "Intermediate value theorem",
           "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
           "$k = 0$"
          ]
         ],
         "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
        },
        {
         "w": "From $-3$ to $1$ the values rise from $-1$ to $4$: one zero. From $1$ to $5$ they stay above $4$: none",
         "r": "Do the same on the two rising stretches.",
         "m": "R1"
        },
        {
         "w": "After $x = 5$ the values fall from $9$ to large negative numbers: one zero. The total is $3$",
         "r": "Add the zeros from all the stretches.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 11 -12 14 | fn 4+5*(48*(x-1)-(x-1)^3)/128 | pt -3,-1 s (−3, −1) | pt 1,4 se (1, 4) | pt 5,9 n (5, 9) | step 2 4]]",
         "c": "One polynomial that fits the table. It crosses the axis three times."
        },
        {
         "k": "On a stretch where $p$ only rises or only falls, no height can happen twice, so nothing was missed."
        }
       ],
       "ans": "$3$ real zeros"
      }
     ],
     "marks": 8
    },
    {
     "id": "p1-p4-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A claim about quartics",
     "stem": "Use a graphing calculator. $h(x) = x^4 - 8x^3 + 18x^2 - 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find all local extrema of $h$.",
       "sol": [
        {
         "p": "Graph $h$ and look for every place where the graph changes direction."
        },
        {
         "f": "[[plot -2 5 -10 30 | fn x^4-8x^3+18x^2-5 | step 1 5]]",
         "c": "The graph turns only once."
        },
        {
         "w": "The only turning point is at $x = 0$.",
         "r": "Look for places where falling changes to rising.",
         "m": "M1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "w": "Local minimum $(0, -5)$",
         "r": "Read the point with G-Solv, MIN.",
         "m": "A1"
        },
        {
         "k": "The graph only flattens near $x = 3$; it keeps rising on both sides."
        }
       ],
       "ans": "Local minimum $(0, -5)$ only"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does $h$ have a global maximum or a global minimum? Give a reason.",
       "sol": [
        {
         "p": "Use the degree and the sign of the leading coefficient for the two ends."
        },
        {
         "w": "Both ends of the graph rise, so there is no global maximum.",
         "r": "The degree is even and the leading coefficient is positive.",
         "m": "R1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "Global minimum $-5$ at $x = 0$",
         "r": "The only turning point is the lowest point.",
         "m": "A1",
         "rules": [
          [
           "Even degree extremum",
           "a polynomial of even degree has a global maximum or a global minimum",
           ""
          ]
         ],
         "y": "Both ends go the same way, so the graph has a lowest point when they rise and a highest point when they fall."
        },
        {
         "k": "Far out, $h(10) = 3795$ is far above $-5$."
        }
       ],
       "ans": "Global minimum $-5$, no global maximum"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A student says that every quartic has three local extrema, and that the point of $h$ at $x = 3$ must be one of them. Explain why the student is wrong.",
       "sol": [
        {
         "p": "Look at what the graph does on each side of $x = 3$."
        },
        {
         "w": "$h(2) = 19$, $h(3) = 22$, $h(4) = 27$",
         "r": "Compare values just before and after $x = 3$.",
         "m": "M1"
        },
        {
         "w": "$h$ increases on both sides of $x = 3$, so there is no maximum or minimum there.",
         "r": "State what the values show.",
         "m": "R1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "w": "A quartic can have one local extremum, and $h$ is an example.",
         "r": "Answer the claim.",
         "m": "R1"
        },
        {
         "k": "At $x = 3$ the graph is flat for a moment and changes concavity: it is a point of inflection."
        }
       ],
       "ans": "$h$ rises on both sides of $x = 3$, so it has only one local extremum"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Polynomial functions and complex zeros",
   "skills": "1.5",
   "topic": "Polynomials",
   "uses": [
    4
   ],
   "goal": "Link zeros, factors and multiplicity, use conjugate pairs, and build or solve polynomials with complex zeros.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A polynomial with real coefficients has zeros $2$ and $1 + 3i$. What is the least possible degree?",
     "opts": [
      {
       "t": "$4$",
       "fb": "The real zero does not need a partner.",
       "ok": false,
       "y": "Gave the real zero a conjugate partner too."
      },
      {
       "t": "$2$",
       "fb": "A non-real zero brings its conjugate.",
       "ok": false,
       "y": "Counted only the zeros that were listed."
      },
      {
       "t": "$3$",
       "fb": "The zeros are $2$, $1 + 3i$ and $1 - 3i$.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "Multiplicity is not needed here.",
       "ok": false,
       "y": "Counted the real and imaginary parts as separate zeros."
      }
     ],
     "sol": [
      {
       "p": "Count every zero that must be there, including partners that are not listed."
      },
      {
       "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 2,0 | dot 2,0 | tag 2,0 ne 2 | arr 0,0 1,3 | dot 1,3 | tag 1,3 e 1 + 3i | arr 0,0 1,-3 | dot 1,-3 | tag 1,-3 e 1 − 3i]]",
       "c": "Non-real zeros come in mirror pairs when the coefficients are real."
      },
      {
       "w": "$2$, $1 + 3i$, $1 - 3i$",
       "r": "Add the conjugate of the non-real zero.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 1$, $q = 3$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "k": "$(x - 2)(x^2 - 2x + 10)$ has real coefficients and degree $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$p(x) = (x + 4)^2(x - 1)^3$. How does the graph of $p$ behave at its zeros?",
     "opts": [
      {
       "t": "It crosses at $x = -4$ and touches at $x = 1$",
       "fb": "The powers are the other way round.",
       "ok": false,
       "y": "Matched even with crossing and odd with touching."
      },
      {
       "t": "It touches at $x = 4$ and crosses at $x = -1$",
       "fb": "The zeros have the opposite signs.",
       "ok": false,
       "y": "Read the zeros with the signs written inside the brackets."
      },
      {
       "t": "It crosses at both zeros",
       "fb": "An even multiplicity does not cross.",
       "ok": false,
       "y": "Ignored the multiplicities."
      },
      {
       "t": "It touches the $x$-axis at $x = -4$ and crosses it at $x = 1$",
       "fb": "An even power touches and an odd power crosses.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find each zero and its multiplicity, then use whether that multiplicity is even or odd."
      },
      {
       "f": "[[plot -6 3 -130 130 | fn (x+4)^2*(x-1)^3 | step 1 50]]",
       "c": "The graph near its two zeros."
      },
      {
       "w": "$x = -4$ has multiplicity $2$, and $x = 1$ has multiplicity $3$",
       "r": "Read the power on each factor.",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         ""
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "k": "Near $x = -4$ the factor $(x - 1)^3$ is negative and $(x + 4)^2$ is positive on both sides."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A polynomial of degree $5$ has real coefficients. What is the greatest number of non-real zeros it can have?",
     "opts": [
      {
       "t": "$1$",
       "fb": "One non-real zero cannot be alone.",
       "ok": false,
       "y": "Allowed a single non-real zero."
      },
      {
       "t": "$2$",
       "fb": "There can be two pairs.",
       "ok": false,
       "y": "Allowed only one conjugate pair."
      },
      {
       "t": "$5$",
       "fb": "An odd degree leaves at least one real zero.",
       "ok": false,
       "y": "Did not use the pairing of non-real zeros."
      },
      {
       "t": "$4$",
       "fb": "Non-real zeros come in pairs.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Non-real zeros of a real polynomial pair up, and the degree limits how many pairs fit."
      },
      {
       "w": "Two conjugate pairs give $4$ non-real zeros, leaving $1$ real zero.",
       "r": "Fit as many pairs as possible into $5$ zeros.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         ""
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "k": "Six non-real zeros would need degree $6$ at least."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The table gives values of a polynomial $f$ at equally spaced inputs. What is the degree of $f$?\n\n$\\begin{array}{c|cccccc} x & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline f(x) & 0 & 0 & 6 & 24 & 60 & 120 \\end{array}$",
     "opts": [
      {
       "t": "$2$",
       "fb": "The second differences are not constant.",
       "ok": false,
       "y": "Stopped one row of differences too early."
      },
      {
       "t": "$4$",
       "fb": "The third row is already constant.",
       "ok": false,
       "y": "Took one row of differences too many."
      },
      {
       "t": "$3$",
       "fb": "The third differences are constant.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "The number of points does not give the degree.",
       "ok": false,
       "y": "Used the number of steps in the table."
      }
     ],
     "sol": [
      {
       "p": "Subtract repeatedly until a row is constant. That row number is the degree."
      },
      {
       "f": "[[geo auto 340 170 | name 0,3 0 | name 3,3 0 | name 6,3 6 | name 9,3 24 | name 12,3 60 | name 15,3 120 | name 1.5,2 0 | name 4.5,2 6 | name 7.5,2 18 | name 10.5,2 36 | name 13.5,2 60 | seg 0.3,2.75 1.15,2.28 | seg 2.7,2.75 1.85,2.28 | seg 3.3,2.75 4.15,2.28 | seg 5.7,2.75 4.85,2.28 | seg 6.3,2.75 7.15,2.28 | seg 8.7,2.75 7.85,2.28 | seg 9.3,2.75 10.15,2.28 | seg 11.7,2.75 10.85,2.28 | seg 12.3,2.75 13.15,2.28 | seg 14.7,2.75 13.85,2.28 | name 3,1 6 | name 6,1 12 | name 9,1 18 | name 12,1 24 | seg 1.8,1.75 2.65,1.28 | seg 4.2,1.75 3.35,1.28 | seg 4.8,1.75 5.65,1.28 | seg 7.2,1.75 6.35,1.28 | seg 7.8,1.75 8.65,1.28 | seg 10.2,1.75 9.35,1.28 | seg 10.8,1.75 11.65,1.28 | seg 13.2,1.75 12.35,1.28 | name 4.5,0 6 | name 7.5,0 6 | name 10.5,0 6 | seg 3.3,0.75 4.15,0.28 | seg 5.7,0.75 4.85,0.28 | seg 6.3,0.75 7.15,0.28 | seg 8.7,0.75 7.85,0.28 | seg 9.3,0.75 10.15,0.28 | seg 11.7,0.75 10.85,0.28]]",
       "c": "Keep taking differences until a row is constant."
      },
      {
       "w": "First differences: $0, 6, 18, 36, 60$",
       "r": "Subtract neighboring values."
      },
      {
       "w": "Second: $6, 12, 18, 24$. Third: $6, 6, 6$",
       "r": "Subtract again, twice.",
       "rules": [
        [
         "Constant differences",
         "for equal steps in $x$, the degree is the number of the first difference row that is constant",
         ""
        ]
       ],
       "y": "Each round of subtracting lowers the degree by one, as $x^2$ gives odd numbers and then a constant $2$."
      },
      {
       "k": "For comparison, the cubic $x^3 - x$ has the outputs $0, 0, 6, 24, 60, 120$ with the same third differences."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p5-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$p(x) = (x + 2)^3(x - 7)(x^2 + kx + 4)$. For which value of $k$ is $-2$ a zero of multiplicity $5$?",
     "opts": [
      {
       "t": "$-4$",
       "fb": "That gives $(x - 2)^2$, whose zero is $2$.",
       "ok": false,
       "y": "Chose the square with the wrong sign."
      },
      {
       "t": "$4$",
       "fb": "$x^2 + 4x + 4 = (x + 2)^2$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "$x^2 + 4$ has no zero at $-2$.",
       "ok": false,
       "y": "Took the constant $4$ to be enough."
      },
      {
       "t": "$2$",
       "fb": "$x^2 + 2x + 4$ is not $0$ at $-2$.",
       "ok": false,
       "y": "Used the zero itself as the middle coefficient."
      }
     ],
     "sol": [
      {
       "p": "The first factor gives multiplicity $3$, so the quadratic must supply $2$ more copies of $x + 2$."
      },
      {
       "w": "$x^2 + kx + 4 = (x + 2)^2$",
       "r": "Require the quadratic to be the square of $x + 2$.",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         ""
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$(x + 2)^2 = x^2 + 4x + 4$, so $k = 4$",
       "r": "Expand and match the middle term.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "With $k = 4$ the powers of $x + 2$ are $3 + 2 = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Zeros and multiplicity",
     "stem": "$f(x) = 2x(x - 3)^2(x + 5)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the zeros of $f$ with their multiplicities.",
       "sol": [
        {
         "p": "Each factor gives a zero, and its power is the multiplicity."
        },
        {
         "w": "$0$ and $-5$ with multiplicity $1$",
         "r": "Read the single factors $2x$ and $x + 5$.",
         "m": "A1"
        },
        {
         "w": "$3$ with multiplicity $2$",
         "r": "Read the squared factor.",
         "m": "A1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           ""
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "k": "The multiplicities add to $4$, the degree of $f$."
        }
       ],
       "ans": "$0$ and $-5$ (multiplicity $1$), $3$ (multiplicity $2$)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "At which zeros does the graph cross the $x$-axis, and at which does it touch it?",
       "sol": [
        {
         "p": "Odd multiplicity means crossing, even multiplicity means touching."
        },
        {
         "w": "Crosses at $x = 0$ and $x = -5$",
         "r": "Pick the zeros with odd multiplicity.",
         "m": "A1"
        },
        {
         "w": "Touches at $x = 3$",
         "r": "Pick the zero with even multiplicity.",
         "m": "A1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           ""
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "f": "[[plot -6 5 -480 140 | fn 2x*(x-3)^2*(x+5) | step 1 100]]",
         "c": "The graph shows two crossings and one touch."
        },
        {
         "k": "Just left and right of $x = 3$ the value of $f$ is positive."
        }
       ],
       "ans": "Crosses at $0$ and $-5$, touches at $3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Build a polynomial",
     "stem": "A polynomial $m$ of degree $4$ has real coefficients and leading coefficient $2$. Its zeros include $-1$, with multiplicity $2$, and $2 + i$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "State the remaining zero.",
       "sol": [
        {
         "p": "Real coefficients mean non-real zeros come in conjugate pairs."
        },
        {
         "w": "$2 - i$",
         "r": "Take the conjugate of $2 + i$.",
         "m": "A1",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "$p = 2$, $q = 1$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "k": "Two copies of $-1$ and the pair $2 \\pm i$ make four zeros."
        }
       ],
       "ans": "$2 - i$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Write $m(x)$ in standard form.",
       "sol": [
        {
         "p": "Multiply the conjugate pair first, so that $i$ disappears, then bring in the rest."
        },
        {
         "w": "$(x - 2 - i)(x - 2 + i) = x^2 - 4x + 5$",
         "r": "Multiply the factors of the pair.",
         "m": "M1",
         "rules": [
          [
           "Conjugate product",
           "$(a + bi)(a - bi) = a^2 + b^2$",
           "$a = x - 2$, $b = 1$"
          ]
         ],
         "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
        },
        {
         "w": "$m(x) = 2(x + 1)^2(x^2 - 4x + 5)$",
         "r": "Write the leading coefficient and every factor.",
         "m": "A1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           ""
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$m(x) = 2(x^2 + 2x + 1)(x^2 - 4x + 5)$",
         "r": "Square $x + 1$.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 1$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$m(x) = 2x^4 - 4x^3 - 4x^2 + 12x + 10$",
         "r": "Expand and collect like terms.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 5 -10 60 | fn 2*(x+1)^2*(x^2-4*x+5) | pt -1,0 s (−1, 0) | step 1 10]]",
         "c": "The graph touches the $x$-axis at $-1$. The non-real zeros do not show."
        },
        {
         "k": "$m(0) = 10$, and the factored form gives $2 \\cdot 1 \\cdot 5 = 10$."
        }
       ],
       "ans": "$2x^4 - 4x^3 - 4x^2 + 12x + 10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p5-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Find all the zeros",
     "stem": "$f(x) = x^3 - 8x^2 + 22x - 20$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $x - 2$ is a factor of $f(x)$.",
       "sol": [
        {
         "p": "The factor theorem says to test the matching zero."
        },
        {
         "w": "$f(2) = 8 - 32 + 44 - 20$",
         "r": "Substitute $x = 2$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 2$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$f(2) = 0$, so $x - 2$ is a factor",
         "r": "Work out the sum and state the conclusion.",
         "m": "AG"
        },
        {
         "w": "$f(x) = (x - 2)(x^2 - 6x + 10)$",
         "r": "Divide by $x - 2$ to prepare for the next part.",
         "m": "A1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 2$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "k": "The constant terms multiply to $-20$."
        }
       ],
       "ans": "$f(2) = 0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the other two zeros.",
       "sol": [
        {
         "p": "After taking out $x - 2$, a quadratic remains. It may have non-real zeros."
        },
        {
         "w": "$x^2 - 6x + 10 = 0$",
         "r": "Set the quadratic factor equal to zero.",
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
         "w": "$x = \\dfrac{6 \\pm \\sqrt{36 - 40}}{2}$",
         "r": "Use the quadratic formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = -6$, $c = 10$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = 3 \\pm i$",
         "r": "Write $\\sqrt{-4} = 2i$ and divide both terms by $2$.",
         "m": "A1",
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
         "f": "[[plot -1 6 -12 12 | fn x^3-8*x^2+22*x-20 | pt 2,0 nw (2, 0) | step 1 4]]",
         "c": "The graph crosses the $x$-axis only once, so the other two zeros are not real."
        },
        {
         "k": "The two zeros are conjugates, and their sum with $2$ is $8$, as the $x^2$ coefficient says."
        }
       ],
       "ans": "$x = 3 + i$ and $x = 3 - i$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p5-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown coefficients",
     "stem": "$x + 1$ and $x - 3$ are factors of $f(x) = x^3 + ax^2 + bx + 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the values of $a$ and $b$.",
       "sol": [
        {
         "p": "Each factor gives a zero, and each zero gives one equation in $a$ and $b$."
        },
        {
         "w": "$f(-1) = -1 + a - b + 6 = 0$",
         "r": "Use the factor $x + 1$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = -1$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$f(3) = 27 + 9a + 3b + 6 = 0$",
         "r": "Use the factor $x - 3$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 3$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$a - b = -5$ and $3a + b = -11$",
         "r": "Simplify each equation.",
         "m": "A1"
        },
        {
         "w": "$a = -4$, $b = 1$",
         "r": "Add the equations, then substitute back.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           ""
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "k": "Substituting the found zero into $f$ gives $-1 - 4 - 1 + 6 = 0$."
        }
       ],
       "ans": "$a = -4$, $b = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the third zero of $f$.",
       "sol": [
        {
         "p": "The product of the known factors is a quadratic. What is left is one linear factor."
        },
        {
         "w": "$(x + 1)(x - 3)(x - r) = x^3 - 4x^2 + x + 6$",
         "r": "Let $r$ be the third zero, so that $x - r$ is its factor.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           ""
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$3r = 6$, so $r = 2$",
         "r": "Match the constant terms: $(1)(-3)(-r) = 3r$.",
         "m": "A1",
         "rules": [
          [
           "Equal polynomials",
           "two polynomials are equal for every $x$ only when the coefficients of each power are equal",
           ""
          ]
         ],
         "y": "A difference in even one coefficient would give two different values for almost every $x$."
        },
        {
         "f": "[[plot -3 5 -8 10 | fn x^3-4*x^2+x+6 | dots -1,0 2,0 3,0 | step 1 2]]",
         "c": "The graph crosses at all three zeros."
        },
        {
         "k": "The zero is confirmed by $f(2) = 8 - 16 + 2 + 6 = 0$."
        }
       ],
       "ans": "$x = 2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p1-p5-f5",
     "type": "frq",
     "level": "Advanced",
     "title": "Two real, two not",
     "stem": "$f(x) = x^4 - 3x^3 + 7x^2 + 21x - 26$ has zeros at $x = 1$ and $x = -2$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the other two zeros of $f$.",
       "sol": [
        {
         "p": "Two zeros give two factors. Divide them out together, and the quadratic that is left holds the other two zeros."
        },
        {
         "w": "$(x - 1)(x + 2) = x^2 + x - 2$",
         "r": "Turn the two zeros into factors and multiply them.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 1$ and $r = -2$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$f(x) = (x^2 + x - 2)(x^2 - 4x + 13)$",
         "r": "Divide $f(x)$ by $x^2 + x - 2$.",
         "m": "A1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           ""
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4(1)(13)}}{2(1)} = \\dfrac{4 \\pm \\sqrt{-36}}{2}$",
         "r": "Solve $x^2 - 4x + 13 = 0$.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = -4$, $c = 13$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = 2 + 3i$ and $x = 2 - 3i$",
         "r": "Write $\\sqrt{-36} = 6i$ and divide by $2$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$k = 36$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "k": "The two new zeros have sum $4$ and product $2^2 + 3^2 = 13$, as $x^2 - 4x + 13$ needs."
        }
       ],
       "ans": "$2 + 3i$ and $2 - 3i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "How many times does the graph of $f$ meet the $x$-axis? Explain why a quartic with real coefficients cannot have exactly one non-real zero.",
       "sol": [
        {
         "p": "The graph shows real inputs only. For the second part, remember what comes along with every non-real zero."
        },
        {
         "w": "Twice, at $x = 1$ and $x = -2$",
         "r": "Count only the real zeros.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           ""
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "Non-real zeros come in pairs, as $2 + 3i$ and $2 - 3i$ do, so their number is even",
         "r": "Use the fact that the coefficients are real.",
         "m": "R1",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "$2 + 3i$ brings $2 - 3i$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "f": "[[plot -4 5 -50 60 | fn x^4-3x^3+7x^2+21x-26 | pt -2,0 sw −2 | pt 1,0 se 1 | tag 3,40 e y = f(x) | step 1 10]]",
         "c": "The non-real zeros cannot be seen on the graph."
        },
        {
         "k": "The count works: $2$ real zeros and $2$ non-real zeros make $4$, the degree."
        }
       ],
       "ans": "Twice; non-real zeros come in conjugate pairs"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Polynomial inequalities",
   "skills": "1.5",
   "topic": "Polynomials",
   "uses": [
    5
   ],
   "goal": "Solve polynomial inequalities by finding the zeros and testing the sign between them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step for solving $x^2 > 5x + 14$?",
     "opts": [
      {
       "t": "Take the square root of both sides",
       "fb": "The right side still has $x$ in it.",
       "ok": false,
       "y": "Treated it like an equation with a single square term."
      },
      {
       "t": "Set $x^2 > 0$ and $5x + 14 > 0$",
       "fb": "This does not compare the two sides.",
       "ok": false,
       "y": "Split the inequality into two unrelated ones."
      },
      {
       "t": "Rewrite it as $x^2 - 5x - 14 > 0$",
       "fb": "Then the zeros show where the sign can change.",
       "ok": true
      },
      {
       "t": "Divide both sides by $x$",
       "fb": "The sign of $x$ is unknown, so the inequality could flip.",
       "ok": false,
       "y": "Divided by an expression that can be negative or zero."
      }
     ],
     "sol": [
      {
       "p": "Sign is only easy to read when one side is $0$."
      },
      {
       "w": "$x^2 - 5x - 14 > 0$",
       "r": "Subtract $5x + 14$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "k": "The solutions then come from the zeros $7$ and $-2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Solve $(x - 1)(x - 5) < 0$.",
     "opts": [
      {
       "t": "$x < 1$",
       "fb": "At $x = 0$ the product is $5$.",
       "ok": false,
       "y": "Solved each factor as if it were alone, keeping one."
      },
      {
       "t": "$(1, 5)$",
       "fb": "One factor is positive and the other negative there.",
       "ok": true
      },
      {
       "t": "$(-\\infty, 1) \\cup (5, \\infty)$",
       "fb": "There the product is positive.",
       "ok": false,
       "y": "Chose the outside of the zeros for a \"less than\" sign."
      },
      {
       "t": "$x < 5$",
       "fb": "At $x = 0$ the product is positive.",
       "ok": false,
       "y": "Used only one of the factors."
      }
     ],
     "sol": [
      {
       "p": "Mark the zeros, then decide the sign in each of the three pieces."
      },
      {
       "f": "[[plot -1 7 -6 8 | fn (x-1)(x-5)]]",
       "c": "The graph is below the axis between 1 and 5."
      },
      {
       "w": "The product is negative only between $1$ and $5$.",
       "r": "Test one input in each piece.",
       "rules": [
        [
         "Sign of a product",
         "a product is negative when it has an odd number of negative factors",
         ""
        ]
       ],
       "y": "Each pair of negative factors makes a positive."
      },
      {
       "k": "At $x = 3$ the product is $(2)(-2) = -4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Solve $(x + 2)^2(x - 3) \\le 0$.",
     "opts": [
      {
       "t": "$[3, \\infty)$",
       "fb": "There the product is positive or zero.",
       "ok": false,
       "y": "Read the inequality the wrong way round."
      },
      {
       "t": "$[-2, 3]$",
       "fb": "To the left of $-2$ the product is also negative.",
       "ok": false,
       "y": "Assumed that the sign changes at every zero."
      },
      {
       "t": "$(-\\infty, 3]$",
       "fb": "The square is never negative, so the sign follows $x - 3$, and $x = -2$ gives $0$.",
       "ok": true
      },
      {
       "t": "$(-\\infty, -2] \\cup [3, \\infty)$",
       "fb": "For $x > 3$ the product is positive.",
       "ok": false,
       "y": "Followed the pattern for two single zeros."
      }
     ],
     "sol": [
      {
       "p": "A squared factor cannot change the sign. Use the other factor, then check the zeros."
      },
      {
       "w": "$(x + 2)^2 \\ge 0$ for all $x$",
       "r": "Look at the squared factor.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x + 2$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "The product is $\\le 0$ when $x - 3 \\le 0$, so $x \\le 3$",
       "r": "Use the sign of the other factor."
      },
      {
       "f": "[[plot -5 5 -24 20 | fd (x+2)^2*(x-3) | fn (x+2)^2*(x-3) ; -5 3 | pt -2,0 n (−2, 0) | pt 3,0 se (3, 0) | step 1 4]]",
       "c": "The solid part is on or below the axis. At $x = -2$ the graph only touches it."
      },
      {
       "k": "A test input left of every zero, $-5$, gives $9 \\times (-8) = -72$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $f$ is shown, with zeros at $-3$, $0$ and $2$. On which set is $f(x) \\ge 0$?\n\n[[plot -4 3 -8 8 | fn x(x+3)(x-2)]]",
     "opts": [
      {
       "t": "$(-3, 0) \\cup (2, \\infty)$",
       "fb": "The zeros make $f(x) = 0$, which is allowed.",
       "ok": false,
       "y": "Left out the endpoints for $\\ge$."
      },
      {
       "t": "$(-\\infty, -3] \\cup [0, 2]$",
       "fb": "There the graph is on or below the axis.",
       "ok": false,
       "y": "Chose the intervals below the axis."
      },
      {
       "t": "$[-3, 2]$",
       "fb": "The graph dips below between $0$ and $2$.",
       "ok": false,
       "y": "Joined the first and last zeros into one interval."
      },
      {
       "t": "$[-3, 0] \\cup [2, \\infty)$",
       "fb": "The graph is on or above the axis there.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read where the graph is at or above the $x$-axis, and keep the zeros because of $\\ge$."
      },
      {
       "f": "[[plot -4 3 -8 8 | fd x*(x+3)*(x-2) | fn x*(x+3)*(x-2) ; -3 0 | fn x*(x+3)*(x-2) ; 2 3 | dots -3,0 0,0 2,0]]",
       "c": "The solid parts are on or above the $x$-axis."
      },
      {
       "w": "Above the axis on $(-3, 0)$ and $(2, \\infty)$",
       "r": "Follow the graph from left to right."
      },
      {
       "w": "$[-3, 0] \\cup [2, \\infty)$",
       "r": "Include the three zeros.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "$f(-1) = 6$ is positive and $f(1) = -4$ is not."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p6-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the solution set of $x^3 - 4x > 0$?",
     "opts": [
      {
       "t": "$(-2, 2)$",
       "fb": "Only part of this interval works.",
       "ok": false,
       "y": "Ignored the zero in the middle."
      },
      {
       "t": "$(2, \\infty)$",
       "fb": "The interval $(-2, 0)$ also works.",
       "ok": false,
       "y": "Divided by $x$ and lost the negative case."
      },
      {
       "t": "$(-\\infty, -2) \\cup (0, 2)$",
       "fb": "There the value is negative.",
       "ok": false,
       "y": "Picked the intervals where the expression is negative."
      },
      {
       "t": "$(-2, 0) \\cup (2, \\infty)$",
       "fb": "The sign changes at $-2$, $0$ and $2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Factor completely, then test the sign in each of the four pieces."
      },
      {
       "w": "$x(x - 2)(x + 2) > 0$",
       "r": "Take out $x$ and factor the difference of squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "f": "[[plot -3 3 -5 5 | fn x^3-4x]]",
       "c": "The graph is above the axis on two intervals."
      },
      {
       "w": "Positive on $(-2, 0)$ and $(2, \\infty)$",
       "r": "Test $-1$, $1$ and $3$.",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         ""
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "k": "A test value inside, $x = -1$, gives $3 > 0$, and one outside, $x = 1$, gives $-3 < 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A quadratic inequality",
     "stem": "$f(x) = x^2 - 2x - 15$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the zeros of $f$.",
       "sol": [
        {
         "p": "Factor the quadratic, then set each factor to zero."
        },
        {
         "w": "$(x - 5)(x + 3) = 0$",
         "r": "Factor the quadratic.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -5$, $q = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 5$ or $x = -3$",
         "r": "Set each factor equal to zero.",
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
         "k": "The zeros add to $2$, matching the middle term $-2x$."
        }
       ],
       "ans": "$-3$ and $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $f(x) \\le 0$.",
       "sol": [
        {
         "p": "The graph is an upward parabola, so it lies below the axis between its zeros."
        },
        {
         "f": "[[plot -5 7 -18 8 | fn x^2-2x-15 | step 1 5]]",
         "c": "Below the axis between -3 and 5."
        },
        {
         "w": "Negative between the zeros, zero at the zeros",
         "r": "Read the sign from the shape.",
         "m": "M1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "w": "$[-3, 5]$",
         "r": "Include the endpoints because the sign is $\\le$.",
         "m": "A1"
        },
        {
         "k": "Just below the answer $f(0) = -15$ fails, and above it $f(6) = 9$ works."
        }
       ],
       "ans": "$-3 \\le x \\le 5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Zero on one side",
     "stem": "Solve $2x^2 + 5x > 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Rewrite the inequality with $0$ on one side and factor.",
       "sol": [
        {
         "p": "Move the $3$ across, then look for two factors."
        },
        {
         "w": "$(2x - 1)(x + 3) > 0$",
         "r": "Subtract $3$ and factor $2x^2 + 5x - 3$.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 2$, $b = 5$, $c = -3$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "k": "Expanding gives $2x^2 + 5x - 3$."
        }
       ],
       "ans": "$(2x - 1)(x + 3) > 0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the solution in interval notation.",
       "sol": [
        {
         "p": "Find where the factors are zero, then decide where the product is positive."
        },
        {
         "w": "Zeros: $x = \\dfrac12$ and $x = -3$",
         "r": "Set each factor equal to zero.",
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
         "f": "[[plot -5 3 -8 10 | fd 2*x^2+5*x-3 ; -3 0.5 | fn 2*x^2+5*x-3 ; -5 -3 | fn 2*x^2+5*x-3 ; 0.5 3 | open -3,0 0.5,0 | step 1 2]]",
         "c": "$y = 2x^2 + 5x - 3$ is above the axis outside its zeros."
        },
        {
         "w": "Positive outside the zeros",
         "r": "The parabola opens upward.",
         "m": "M1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 2$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "w": "$(-\\infty, -3) \\cup \\left(\\dfrac12, \\infty\\right)$",
         "r": "Use round brackets because the sign is strict.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "$x = 0$ gives $0 > 3$, which is false, and $0$ is between the zeros."
        }
       ],
       "ans": "$(-\\infty, -3) \\cup (\\frac12, \\infty)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p6-f3",
     "type": "frq",
     "level": "On-level",
     "title": "A cubic inequality",
     "stem": "$g(x) = x^3 - 3x^2 - 4x + 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $g(x)$ completely.",
       "sol": [
        {
         "p": "With four terms, try grouping them in pairs."
        },
        {
         "w": "$x^2(x - 3) - 4(x - 3)$",
         "r": "Group the first two and the last two terms.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           ""
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$(x - 3)(x - 2)(x + 2)$",
         "r": "Take out $x - 3$, then factor the difference of squares.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "At $x = 0$ the product is $(-3)(-2)(2) = 12$."
        }
       ],
       "ans": "$(x - 3)(x - 2)(x + 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $g(x) \\ge 0$.",
       "sol": [
        {
         "p": "Three single zeros split the line into four parts where the sign alternates."
        },
        {
         "w": "Zeros: $-2$, $2$, $3$",
         "r": "Set each factor to zero.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 4 -6 16 | fn x^3-3x^2-4x+12 | step 1 4]]",
         "c": "The graph is above the axis on two stretches."
        },
        {
         "w": "Signs: negative, positive, negative, positive",
         "r": "Test one value in each part.",
         "m": "M1",
         "rules": [
          [
           "Sign between zeros",
           "a polynomial can only change sign at a zero",
           ""
          ]
         ],
         "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
        },
        {
         "w": "$[-2, 2] \\cup [3, \\infty)$",
         "r": "Keep the positive parts and the zeros.",
         "m": "A1"
        },
        {
         "k": "$g(0) = 12$ and $g(4) = 64 - 48 - 16 + 12 = 12$, while $g(2.5) < 0$."
        }
       ],
       "ans": "$[-2, 2] \\cup [3, \\infty)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p6-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "When is there a profit?",
     "stem": "A company sells $x$ hundred items, where $x \\ge 0$. Its profit, in thousands of dollars, is $P(x) = -x^3 + 9x^2 - 6x - 16$.",
     "hint": "units",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $x = 2$ is a zero of $P$, and factor $P(x)$ completely.",
       "sol": [
        {
         "p": "Test the given value, then divide out the matching factor."
        },
        {
         "w": "$P(2) = -8 + 36 - 12 - 16 = 0$",
         "r": "Substitute $x = 2$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 2$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$P(x) = (x - 2)(-x^2 + 7x + 8)$",
         "r": "Divide by $x - 2$.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 2$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$P(x) = -(x - 2)(x - 8)(x + 1)$",
         "r": "Take out $-1$ and factor the quadratic.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -8$, $q = 1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "At $x = 0$ the product gives $-(-2)(-8)(1) = -16$."
        }
       ],
       "ans": "$-(x - 2)(x - 8)(x + 1)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $P(x) > 0$ and say what your answer means for the company.",
       "sol": [
        {
         "p": "Only $x \\ge 0$ matters here, so test the parts of that range between the zeros."
        },
        {
         "w": "Zeros with $x \\ge 0$: $2$ and $8$",
         "r": "The zero $-1$ is outside the situation.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 10 -30 70 | fn -x^3+9x^2-6x-16 | step 1 20]]",
         "c": "Profit is positive between 2 and 8."
        },
        {
         "w": "$2 < x < 8$",
         "r": "Test $x = 5$: $P(5) = 54 > 0$.",
         "m": "M1",
         "rules": [
          [
           "Sign between zeros",
           "a polynomial can only change sign at a zero",
           ""
          ]
         ],
         "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
        },
        {
         "w": "Profit when more than $200$ and fewer than $800$ items are sold",
         "r": "Turn $x$ back into items.",
         "m": "A1"
        },
        {
         "k": "$x = 1$ and $x = 9$ give losses: $P(1) = -14$ and $P(9) = -70$."
        }
       ],
       "ans": "$2 < x < 8$: between $200$ and $800$ items"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Even and odd functions",
   "skills": "1.5",
   "topic": "Polynomials",
   "uses": [
    4
   ],
   "goal": "Decide whether a function is even, odd or neither, justify it, and use the symmetry.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A function is even. Which statement describes its graph?",
     "opts": [
      {
       "t": "It has even numbers for all its outputs",
       "fb": "\"Even\" describes symmetry, not the values.",
       "ok": false,
       "y": "Took \"even function\" to be about even numbers."
      },
      {
       "t": "It is symmetric about the $x$-axis",
       "fb": "That would give two outputs for one input.",
       "ok": false,
       "y": "Confused the two axes."
      },
      {
       "t": "It has half-turn symmetry about the origin",
       "fb": "That is an odd function.",
       "ok": false,
       "y": "Swapped the pictures for even and odd."
      },
      {
       "t": "It is symmetric about the $y$-axis",
       "fb": "Opposite inputs give equal outputs.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Even\" means $f(-x) = f(x)$. Turn that into a statement about points."
      },
      {
       "f": "[[plot -3 3 -2 8 | fn x^4-2x^2+1 | pt -1.6,2.43 nw | pt 1.6,2.43 ne]]",
       "c": "Points at x and -x sit at the same height."
      },
      {
       "w": "The points $(x, y)$ and $(-x, y)$ are both on the graph.",
       "r": "Read what $f(-x) = f(x)$ says.",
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
       "k": "$x^2$ is even, and its graph folds onto itself along the $y$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which function is odd?",
     "opts": [
      {
       "t": "$k(x) = x^2 + x$",
       "fb": "It has one odd and one even power.",
       "ok": false,
       "y": "Ignored the mix of powers."
      },
      {
       "t": "$h(x) = x^4 - 4x^2$",
       "fb": "This one is even.",
       "ok": false,
       "y": "Chose a function with even powers."
      },
      {
       "t": "$g(x) = x^3 + 1$",
       "fb": "The constant does not change sign.",
       "ok": false,
       "y": "Looked only at the power and ignored the constant."
      },
      {
       "t": "$f(x) = x^5 - 4x$",
       "fb": "$f(-x) = -x^5 + 4x = -f(x)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Replace $x$ by $-x$ and compare with the original and with its opposite."
      },
      {
       "w": "$f(-x) = (-x)^5 - 4(-x) = -x^5 + 4x$",
       "r": "Substitute $-x$."
      },
      {
       "w": "$f(-x) = -(x^5 - 4x) = -f(x)$",
       "r": "Take out $-1$.",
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
       "k": "Opposite inputs give opposite outputs: $f(1) = -3$ and $f(-1) = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f$ is even with $f(3) = 7$, and $g$ is odd with $g(3) = 4$. What is $f(-3) + g(-3)$?",
     "opts": [
      {
       "t": "$-3$",
       "fb": "The signs are the other way round.",
       "ok": false,
       "y": "Swapped the rules for even and odd."
      },
      {
       "t": "$11$",
       "fb": "An odd function changes sign.",
       "ok": false,
       "y": "Treated $g$ as even too."
      },
      {
       "t": "$3$",
       "fb": "$f(-3) = 7$ and $g(-3) = -4$.",
       "ok": true
      },
      {
       "t": "$-11$",
       "fb": "An even function keeps its sign.",
       "ok": false,
       "y": "Treated $f$ as odd too."
      }
     ],
     "sol": [
      {
       "p": "Use each symmetry on its own function."
      },
      {
       "f": "[[plot -5 5 -7 9 | pt 3,7 e (3, 7) | pt -3,7 w (−3, ?) | pt 3,4 e (3, 4) | pt -3,-4 w (−3, ?) | arr 2.7,7 -2.7,7 | arr 2.8,3.73 -2.8,-3.73 | step 1 2]]",
       "c": "Even: reflect in the $y$-axis. Odd: half a turn about the origin."
      },
      {
       "w": "$f(-3) = f(3) = 7$",
       "r": "Use the even property.",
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
       "w": "$g(-3) = -g(3) = -4$, so the sum is $3$",
       "r": "Use the odd property and add.",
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
       "k": "The graph of $g$ passes through $(3, 4)$ and $(-3, -4)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What kind of function is $p(x) = x^2 + x$?",
     "opts": [
      {
       "t": "Even",
       "fb": "$p(-1) \\ne p(1)$.",
       "ok": false,
       "y": "Looked only at the term with the even power."
      },
      {
       "t": "Neither even nor odd",
       "fb": "$p(-1) = 0$, which is not $p(1) = 2$ or $-p(1) = -2$.",
       "ok": true
      },
      {
       "t": "Both even and odd",
       "fb": "Only the zero function is both.",
       "ok": false,
       "y": "Took a mix of powers to give both properties."
      },
      {
       "t": "Odd",
       "fb": "$p(-1) \\ne -p(1)$.",
       "ok": false,
       "y": "Looked only at the term with the odd power."
      }
     ],
     "sol": [
      {
       "p": "One input that breaks each property is enough to rule it out."
      },
      {
       "w": "$p(1) = 2$ and $p(-1) = 0$",
       "r": "Test a pair of opposite inputs."
      },
      {
       "f": "[[plot -4 3 -2 8 | fn x^2+x | pt 1,2 se (1, 2) | pt -1,0 nw (−1, 0)]]",
       "c": "The two points are not mirror images, and not half a turn apart."
      },
      {
       "w": "$p(-1) \\ne p(1)$ and $p(-1) \\ne -p(1)$",
       "r": "Compare with both conditions.",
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
       "k": "$p(-x) = x^2 - x$ matches neither $x^2 + x$ nor $-x^2 - x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p7-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph of $f$ shown is symmetric about the origin. Which statement must be true?\n\n[[plot -3 3 -6 6 | fn x^3-3x]]",
     "opts": [
      {
       "t": "$f(-a) = f(a)$ for every $a$",
       "fb": "That is symmetry about the $y$-axis.",
       "ok": false,
       "y": "Matched origin symmetry to the even property."
      },
      {
       "t": "$f(-a) = -f(a)$ for every $a$, so $f$ is odd",
       "fb": "That is what half-turn symmetry says.",
       "ok": true
      },
      {
       "t": "$f(a) = 0$ only when $a = 0$",
       "fb": "The graph has three zeros.",
       "ok": false,
       "y": "Assumed an odd function has a single zero."
      },
      {
       "t": "$f$ is increasing everywhere",
       "fb": "The graph falls in the middle.",
       "ok": false,
       "y": "Took every odd function to be increasing."
      }
     ],
     "sol": [
      {
       "p": "Translate the symmetry of the picture into a statement about inputs and outputs."
      },
      {
       "f": "[[plot -3 3 -6 6 | fn x^3-3x | pt -2,-2 sw | pt 2,2 ne | guide -2,-2 2,2]]",
       "c": "A half turn about the origin swaps these two points."
      },
      {
       "w": "$(a, f(a))$ turns into $(-a, -f(a))$, so $f(-a) = -f(a)$",
       "r": "Give the half turn as coordinates.",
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
       "k": "A pair of points confirms the half turn: $f(2) = 2$, $f(-2) = -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Even or odd?",
     "stem": "$f(x) = x^4 - 3x^2 + 1$ and $g(x) = 2x^3 + x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $f$ is even.",
       "sol": [
        {
         "p": "Work out $f(-x)$ and show that it equals $f(x)$."
        },
        {
         "w": "$f(-x) = (-x)^4 - 3(-x)^2 + 1$",
         "r": "Replace $x$ by $-x$.",
         "m": "M1",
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
         "w": "$f(-x) = x^4 - 3x^2 + 1 = f(x)$",
         "r": "Even powers remove the minus signs.",
         "m": "AG",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           ""
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "w": "So $f$ is even.",
         "r": "State the conclusion.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 3 -3 7 | fn x^4-3*x^2+1]]",
         "c": "The graph is symmetric in the $y$-axis."
        },
        {
         "k": "The graph has equal heights on both sides of the $y$-axis, since $f(2) = f(-2) = 5$."
        }
       ],
       "ans": "$f(-x) = f(x)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $g$ is odd.",
       "sol": [
        {
         "p": "Work out $g(-x)$ and look for $-g(x)$."
        },
        {
         "w": "$g(-x) = 2(-x)^3 + (-x) = -2x^3 - x$",
         "r": "Replace $x$ by $-x$.",
         "m": "M1",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           ""
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "w": "$g(-x) = -g(x)$, so $g$ is odd",
         "r": "Take out $-1$.",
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
         "f": "[[plot -3 3 -8 8 | fn 2*x^3+x | pt 1,3 e (1, 3) | pt -1,-3 w (−1, −3) | step 1 2]]",
         "c": "Half a turn about the origin gives the same graph."
        },
        {
         "k": "Trying one input, $g(1) = 3$ while $g(-1) = -3$, so the signs flip."
        }
       ],
       "ans": "$g(-x) = -g(x)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Justify your choice",
     "stem": "$h(x) = x^3 + x^2$ and $k(x) = \\dfrac{x^2 - 1}{x}$, where $x \\ne 0$ for $k$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $h$ is neither even nor odd.",
       "sol": [
        {
         "p": "To prove that a property fails, one pair of inputs that breaks it is enough."
        },
        {
         "w": "$h(1) = 2$ and $h(-1) = 0$",
         "r": "Choose $x = 1$ and $x = -1$.",
         "m": "M1"
        },
        {
         "w": "$h(-1) \\ne h(1)$ and $h(-1) \\ne -h(1)$, so $h$ is neither",
         "r": "Compare with both definitions.",
         "m": "R1",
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
         "f": "[[plot -3 3 -6 8 | fn x^3+x^2 | pt 1,2 e (1, 2) | pt -1,0 n (−1, 0) | step 1 2]]",
         "c": "The graph has neither symmetry."
        },
        {
         "k": "The graph of $h$ has no symmetry about the $y$-axis or the origin."
        }
       ],
       "ans": "$h(-1) = 0$ differs from $h(1) = 2$ and from $-h(1) = -2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Decide whether $k$ is even, odd or neither. Justify your answer for all $x \\ne 0$.",
       "sol": [
        {
         "p": "A fraction can change sign through its top or its bottom. Put $-x$ in both."
        },
        {
         "w": "$k(-x) = \\dfrac{(-x)^2 - 1}{-x}$",
         "r": "Replace $x$ by $-x$.",
         "m": "M1"
        },
        {
         "w": "$k(-x) = -\\dfrac{x^2 - 1}{x}$",
         "r": "The square removes the sign on top, and the bottom keeps it.",
         "m": "A1",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           ""
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "w": "$k(-x) = -k(x)$, so $k$ is odd",
         "r": "Compare with $k(x)$.",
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
         "f": "[[plot -5 5 -6 6 | fn (x^2-1)/x ; -5 -0.165 | fn (x^2-1)/x ; 0.165 5 | vd 0 | step 1 2]]",
         "c": "Each branch is a half turn of the other."
        },
        {
         "k": "With $x = 2$ and $x = -2$ the outputs are $1.5$ and $-1.5$."
        }
       ],
       "ans": "Odd"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p7-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Use the symmetry",
     "stem": "The table gives some values of a function $f$ for positive inputs.\n\n$\\begin{array}{c|ccc} x & 1 & 2 & 4 \\\\ \\hline f(x) & 3 & 1 & -2 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "If $f$ is even, find $f(-1)$, $f(-2)$ and $f(-4)$.",
       "sol": [
        {
         "p": "An even function gives the same output at opposite inputs."
        },
        {
         "f": "[[plot -5 5 -4 5 | grid | dots 1,3 2,1 4,-2 | open -1,3 -2,1 -4,-2]]",
         "c": "Reflect each point in the $y$-axis. The open points are the images."
        },
        {
         "w": "$f(-x) = f(x)$",
         "r": "Write the even property.",
         "m": "M1",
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
         "w": "$f(-1) = 3$, $f(-2) = 1$, $f(-4) = -2$",
         "r": "Copy the outputs.",
         "m": "A1"
        },
        {
         "k": "The points are mirror images in the $y$-axis."
        }
       ],
       "ans": "$3$, $1$, $-2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "If instead $f$ is odd, find $f(-1)$, $f(-2)$ and $f(-4)$.",
       "sol": [
        {
         "p": "An odd function changes the sign of the output when the input changes sign."
        },
        {
         "f": "[[plot -5 5 -4 5 | grid | dots 1,3 2,1 4,-2 | open -1,-3 -2,-1 -4,2]]",
         "c": "Turn each point half a turn about the origin."
        },
        {
         "w": "$f(-x) = -f(x)$",
         "r": "Write the odd property.",
         "m": "M1",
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
         "w": "$f(-1) = -3$, $f(-2) = -1$, $f(-4) = 2$",
         "r": "Change the sign of each output.",
         "m": "A1"
        },
        {
         "k": "The last value changes from $-2$ to $+2$."
        }
       ],
       "ans": "$-3$, $-1$, $2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "An odd function is defined at $x = 0$. Explain what $f(0)$ must be.",
       "sol": [
        {
         "p": "Put $x = 0$ into the odd property."
        },
        {
         "w": "$f(-0) = -f(0)$, that is $f(0) = -f(0)$",
         "r": "Use the property at $0$.",
         "m": "M1",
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
         "w": "$2f(0) = 0$, so $f(0) = 0$",
         "r": "Add $f(0)$ to both sides and halve.",
         "m": "R1"
        },
        {
         "k": "$x^3$ and $x$ both pass through the origin."
        }
       ],
       "ans": "$f(0) = 0$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p1-p7-f5",
     "type": "frq",
     "level": "On-level",
     "title": "Degree and symmetry from a table",
     "stem": "The table gives values of a polynomial $f$ of the least possible degree.\n\n$\\begin{array}{c|ccccccc} x & -3 & -2 & -1 & 0 & 1 & 2 & 3 \\\\ \\hline f(x) & -39 & -6 & 3 & 0 & -3 & 6 & 39 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the degree of $f$.",
       "sol": [
        {
         "p": "The inputs go up in equal steps, so subtract neighbors again and again until a row is constant."
        },
        {
         "w": "First: $33, 9, -3, -3, 9, 33$. Second: $-24, -12, 0, 12, 24$",
         "r": "Subtract neighboring values, twice.",
         "m": "M1"
        },
        {
         "w": "Third: $12, 12, 12, 12$, so the degree is $3$",
         "r": "Subtract once more and count the rows.",
         "m": "A1",
         "rules": [
          [
           "Constant differences",
           "for equal steps in $x$, the degree is the number of the first difference row that is constant",
           "the third row is constant"
          ]
         ],
         "y": "Each round of subtracting lowers the degree by one, as $x^2$ gives odd numbers and then a constant $2$."
        },
        {
         "k": "The outer values go from very low to very high, so the ends point opposite ways, as an odd degree needs."
        }
       ],
       "ans": "Degree $3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $f$ even, odd or neither? Use the table to support your answer.",
       "sol": [
        {
         "p": "Compare the outputs at opposite inputs, such as $-2$ and $2$."
        },
        {
         "w": "$f(-1) = 3$ and $f(1) = -3$; $f(-2) = -6$ and $f(2) = 6$; $f(-3) = -39$ and $f(3) = 39$",
         "r": "Pair up the opposite inputs.",
         "m": "M1"
        },
        {
         "w": "Every pair has opposite outputs and $f(0) = 0$, so $f$ is odd",
         "r": "Compare the pairs with the definition. For a cubic, these pairs are enough to decide.",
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
         "k": "An even cubic is impossible, because an even polynomial has only even powers."
        }
       ],
       "ans": "Odd"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find an expression for $f(x)$.",
       "sol": [
        {
         "p": "Degree and symmetry together leave only two terms, so two points from the table are enough."
        },
        {
         "w": "$f(x) = ax^3 + bx$",
         "r": "Keep only odd powers. Let $a$ and $b$ be the two unknown coefficients.",
         "m": "M1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           "no $x^2$ term and no constant"
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "w": "$a + b = -3$ and $8a + 2b = 6$",
         "r": "Use $f(1) = -3$ and $f(2) = 6$.",
         "m": "M1"
        },
        {
         "w": "$a = 2$ and $b = -5$, so $f(x) = 2x^3 - 5x$",
         "r": "Take twice the first equation from the second to get $6a = 12$.",
         "m": "A1"
        },
        {
         "k": "The third point was not used, and it fits: $f(3) = 54 - 15 = 39$."
        }
       ],
       "ans": "$f(x) = 2x^3 - 5x$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p1-p7-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Parameters and products",
     "stem": "$p(x) = x^4 + (k - 3)x^3 + 2x^2$ and $q(x) = x^3 + (m + 1)x^2 - 5x + c$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value of $k$ for which $p$ is even.",
       "sol": [
        {
         "p": "An even polynomial has only even powers, so the odd power must vanish."
        },
        {
         "w": "$k - 3 = 0$",
         "r": "Set the coefficient of $x^3$ equal to zero.",
         "m": "M1",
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
         "w": "$k = 3$",
         "r": "Add $3$ to both sides.",
         "m": "A1"
        },
        {
         "k": "With $k = 3$ only $x^4$ and $x^2$ remain."
        }
       ],
       "ans": "$k = 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the values of $m$ and $c$ for which $q$ is odd.",
       "sol": [
        {
         "p": "An odd polynomial has only odd powers, so both the square term and the constant must vanish."
        },
        {
         "w": "$m + 1 = 0$, so $m = -1$",
         "r": "Remove the $x^2$ term.",
         "m": "M1",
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
         "w": "$c = 0$",
         "r": "Remove the constant, which is an even power $x^0$.",
         "m": "A1"
        },
        {
         "w": "$m = -1$, $c = 0$",
         "r": "State both values.",
         "m": "A1"
        },
        {
         "k": "With them, $q(x) = x^3 - 5x$, and $q(-x) = -q(x)$."
        }
       ],
       "ans": "$m = -1$, $c = 0$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$u$ and $v$ are both odd functions. Show that their product is even.",
       "sol": [
        {
         "p": "Put the opposite input into the product and use the odd property on each factor."
        },
        {
         "w": "$u(-x)\\,v(-x) = (-u(x))(-v(x))$",
         "r": "Use the odd property twice.",
         "m": "M1",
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
         "w": "$u(-x)\\,v(-x) = u(x)\\,v(x)$, so the product is even",
         "r": "The two minus signs cancel.",
         "m": "R1",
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
         "k": "$x \\cdot x^3 = x^4$, which is even."
        }
       ],
       "ans": "The product at $-x$ equals the product at $x$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Polynomial end behavior",
   "skills": "1.6",
   "topic": "Polynomials",
   "uses": [
    4
   ],
   "goal": "Describe what a polynomial does as the input grows without bound, in words and in limit notation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which term decides the end behavior of $p(x) = 4x^2 - 3x^5 + 100x^3 - 7$?",
     "opts": [
      {
       "t": "$100x^3$",
       "fb": "A large coefficient does not beat a higher power.",
       "ok": false,
       "y": "Chose the largest coefficient."
      },
      {
       "t": "$-7$",
       "fb": "A constant does not grow.",
       "ok": false,
       "y": "Took the constant term."
      },
      {
       "t": "$4x^2$",
       "fb": "It is only written first.",
       "ok": false,
       "y": "Took the first term as written."
      },
      {
       "t": "$-3x^5$",
       "fb": "It has the greatest power.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "For very large inputs the highest power grows fastest and decides the sign."
      },
      {
       "w": "$-3x^5$",
       "r": "Find the term with the greatest exponent.",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         ""
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
      },
      {
       "k": "At $x = 100$ it is $-3 \\times 10^{10}$, far bigger than $100x^3 = 10^8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For which function is $\\displaystyle\\lim_{x \\to -\\infty} p(x) = -\\infty$ and $\\displaystyle\\lim_{x \\to \\infty} p(x) = -\\infty$?",
     "opts": [
      {
       "t": "$p(x) = -2x^4 + x^3$",
       "fb": "Even degree with a negative leading coefficient.",
       "ok": true
      },
      {
       "t": "$p(x) = 2x^4 - x$",
       "fb": "Both ends rise.",
       "ok": false,
       "y": "Ignored the sign of the leading coefficient."
      },
      {
       "t": "$p(x) = -2x^3 + 5$",
       "fb": "The two ends go opposite ways.",
       "ok": false,
       "y": "Looked at the negative sign without the degree."
      },
      {
       "t": "$p(x) = x^3 - x^4 + x^5$",
       "fb": "The leading term is $x^5$.",
       "ok": false,
       "y": "Chose the negative term, which is not the leading one."
      }
     ],
     "sol": [
      {
       "p": "Both ends going the same way means an even degree. Both going down fixes the sign."
      },
      {
       "w": "The leading term is $-2x^4$: even degree and negative coefficient",
       "r": "Read the leading term.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "f": "[[plot -3 3 -10 4 | fn -2*x^4+3*x^2+1 | step 1 2]]",
       "c": "One graph with the leading term $-2x^4$. Both ends fall."
      },
      {
       "k": "Large inputs on each side give $p(10) = -19000$ and $p(-10) = -21000$, both far below zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$q(x) = (2 - x)(x + 1)^2(x - 4)$. What happens to $q(x)$ at the two ends?",
     "opts": [
      {
       "t": "Both ends fall",
       "fb": "The leading term is $-x^4$.",
       "ok": true
      },
      {
       "t": "The left end falls and the right end rises",
       "fb": "The degree is $4$.",
       "ok": false,
       "y": "Treated the degree as odd."
      },
      {
       "t": "The left end rises and the right end falls",
       "fb": "The degree is even.",
       "ok": false,
       "y": "Counted the factors, $3$, instead of the powers."
      },
      {
       "t": "Both ends rise",
       "fb": "The factor $2 - x$ carries a minus sign.",
       "ok": false,
       "y": "Read every factor as starting with $+x$."
      }
     ],
     "sol": [
      {
       "p": "Multiply only the leading terms of the factors to get the leading term of the product."
      },
      {
       "w": "$(-x)(x^2)(x) = -x^4$",
       "r": "Take the leading term of each factor.",
       "rules": [
        [
         "Degree of a product",
         "degrees add: $x^m \\cdot x^n = x^{m+n}$",
         "$1 + 2 + 1 = 4$"
        ]
       ],
       "y": "The highest power of the product comes from multiplying the highest power of each factor."
      },
      {
       "w": "Even degree with a negative coefficient: both ends fall",
       "r": "Read the end behavior.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "f": "[[plot -3 6 -30 40 | fn (2-x)*(x+1)^2*(x-4) | dots -1,0 2,0 4,0 | step 1 10]]",
       "c": "Both ends of the graph fall."
      },
      {
       "k": "At $x = 10$ the product is $(-8)(121)(6) < 0$, and at $x = -10$ it is $(12)(81)(-14) < 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polynomial $r$ has $\\displaystyle\\lim_{x \\to -\\infty} r(x) = \\infty$ and $\\displaystyle\\lim_{x \\to \\infty} r(x) = -\\infty$. What must be true?",
     "opts": [
      {
       "t": "The degree is even and the leading coefficient is positive",
       "fb": "Both ends would rise.",
       "ok": false,
       "y": "Read neither limit."
      },
      {
       "t": "The degree is odd and the leading coefficient is positive",
       "fb": "Then the right end would rise.",
       "ok": false,
       "y": "Matched the sign to the left end."
      },
      {
       "t": "The degree is odd and the leading coefficient is negative",
       "fb": "The ends go opposite ways and the right end falls.",
       "ok": true
      },
      {
       "t": "The degree is even and the leading coefficient is negative",
       "fb": "Then both ends would fall.",
       "ok": false,
       "y": "Kept the sign but chose the wrong parity."
      }
     ],
     "sol": [
      {
       "p": "Opposite ends tell you the parity, and the right end tells you the sign."
      },
      {
       "f": "[[plot -3 3 -6 6 | fn -x^3+x]]",
       "c": "An example: high on the left, low on the right."
      },
      {
       "w": "Odd degree, negative leading coefficient",
       "r": "Combine the two facts.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "$-x^3$ does exactly this."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p8-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$f(x) = ax^7 - 5x^2 + 1$, where $a < 0$. Which is $\\displaystyle\\lim_{x \\to -\\infty} f(x)$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "The constant does not matter at the ends.",
       "ok": false,
       "y": "Took the constant term for the limit."
      },
      {
       "t": "$0$",
       "fb": "A polynomial of degree $7$ does not level off.",
       "ok": false,
       "y": "Treated a polynomial as approaching $0$."
      },
      {
       "t": "$-\\infty$",
       "fb": "That is the other end.",
       "ok": false,
       "y": "Read the right end instead of the left."
      },
      {
       "t": "$\\infty$",
       "fb": "A negative number to the seventh power, times a negative, is positive.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Put a very large negative number into the leading term and follow the signs."
      },
      {
       "w": "As $x \\to -\\infty$, $x^7 \\to -\\infty$",
       "r": "An odd power keeps the sign.",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         ""
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "$ax^7 \\to \\infty$ because $a < 0$",
       "r": "A negative times a negative is positive.",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         ""
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
      },
      {
       "f": "[[plot -3 3 -10 10 | fn -x^7-5*x^2+1 | tag 2,6 n a = −1 | step 1 2]]",
       "c": "One example with $a = -1$. The left end rises."
      },
      {
       "k": "With $a = -1$, $f(-10) = 10^7 - 499$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Limits from a formula",
     "stem": "$f(x) = 5x^3 - 7x^2 + 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the leading term and the degree of $f$.",
       "sol": [
        {
         "p": "Look for the greatest power of $x$."
        },
        {
         "w": "Leading term $5x^3$",
         "r": "Pick the term with the greatest exponent.",
         "m": "A1"
        },
        {
         "w": "Degree $3$",
         "r": "Read that exponent.",
         "m": "A1",
         "rules": [
          [
           "Leading term",
           "for large $|x|$, a polynomial behaves like its leading term",
           ""
          ]
         ],
         "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
        },
        {
         "k": "The other powers, $2$ and $0$, are smaller."
        }
       ],
       "ans": "$5x^3$, degree $3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the end behavior of $f$ using limit notation.",
       "sol": [
        {
         "p": "Odd degree and a positive coefficient fix both ends."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to \\infty} f(x) = \\infty$",
         "r": "Follow the right end.",
         "m": "A1"
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to -\\infty} f(x) = -\\infty$",
         "r": "Follow the left end.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "f": "[[plot -3 4 -20 20 | fn 5*x^3-7*x^2+1 | step 1 5]]",
         "c": "The right end rises and the left end falls."
        },
        {
         "k": "Far out, $f(10) = 4301$ is positive and $f(-10) = -5699$ is negative."
        }
       ],
       "ans": "$\\infty$ on the right, $-\\infty$ on the left"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From factored form",
     "stem": "$g(x) = -2(x - 1)^2(x + 3)(x + 5)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the degree and leading term of $g$, and describe its end behavior with limits.",
       "sol": [
        {
         "p": "The leading term of a product is the product of the leading terms."
        },
        {
         "w": "Leading term $-2 \\cdot x^2 \\cdot x \\cdot x = -2x^4$, degree $4$",
         "r": "Multiply the leading terms.",
         "m": "M1",
         "rules": [
          [
           "Degree of a product",
           "degrees add: $x^m \\cdot x^n = x^{m+n}$",
           "$2 + 1 + 1 = 4$"
          ]
         ],
         "y": "The highest power of the product comes from multiplying the highest power of each factor."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to \\infty} g(x) = -\\infty$",
         "r": "Use the negative coefficient.",
         "m": "A1"
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to -\\infty} g(x) = -\\infty$",
         "r": "The degree is even, so both ends agree.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "k": "$g(10)$ and $g(-10)$ are both large and negative."
        }
       ],
       "ans": "Degree $4$, leading term $-2x^4$, both limits $-\\infty$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $y$-intercept and the zeros of $g$.",
       "sol": [
        {
         "p": "Put $x = 0$ for the intercept and set each factor to zero for the zeros."
        },
        {
         "w": "$g(0) = -2(1)(3)(5) = -30$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           ""
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "Zeros $1$, $-3$ and $-5$",
         "r": "Set each factor equal to zero.",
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
         "f": "[[plot -6 3 -140 60 | fn -2(x-1)^2(x+3)(x+5) | step 1 40]]",
         "c": "The graph falls at both ends."
        },
        {
         "k": "At $x = 1$ the graph only touches the axis."
        }
       ],
       "ans": "$y$-intercept $-30$, zeros $1$, $-3$, $-5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p8-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Read a graph",
     "stem": "The graph of a polynomial $p$ is shown. All its turning points are visible.\n\n[[plot -4 4 -9 10 | fn (x+3)(x+1)(x-1)(x-3)/2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is the degree of $p$ even or odd? Is the leading coefficient positive or negative? Give reasons.",
       "sol": [
        {
         "p": "Read what the two ends of the graph do."
        },
        {
         "w": "Even degree, because both ends go the same way",
         "r": "Compare the two ends.",
         "m": "R1"
        },
        {
         "w": "Positive leading coefficient, because both ends rise",
         "r": "Look at the direction.",
         "m": "R1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "k": "The graph crosses the axis $4$ times, which fits an even degree."
        }
       ],
       "ans": "Even degree, positive leading coefficient"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the least possible degree of $p$? Explain.",
       "sol": [
        {
         "p": "Count the zeros and the turning points that the graph shows."
        },
        {
         "f": "[[plot -4 4 -9 10 | fn (x+3)*(x+1)*(x-1)*(x-3)/2 | dots -3,0 -1,0 1,0 3,0 | open -2.236,-8 0,4.5 2.236,-8]]",
         "c": "Solid points are zeros. Open points are turning points."
        },
        {
         "w": "There are $4$ zeros and $3$ turning points.",
         "r": "Count them on the graph.",
         "m": "M1"
        },
        {
         "w": "The degree is at least $4$.",
         "r": "A polynomial of degree $n$ has at most $n$ zeros.",
         "m": "R1",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           ""
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "k": "A degree of $2$ would allow only one turn."
        }
       ],
       "ans": "At least $4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p8-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Ends and largest zero",
     "stem": "$r(x) = (k - 1)x^5 + 3x^4 - x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find all values of $k$ for which $\\displaystyle\\lim_{x \\to \\infty} r(x) = -\\infty$.",
       "sol": [
        {
         "p": "When the $x^5$ term is present it leads, and its sign decides the right end."
        },
        {
         "w": "$k - 1 < 0$",
         "r": "The right end falls only for a negative leading coefficient.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "$k < 1$",
         "r": "Add $1$ to both sides.",
         "m": "A1"
        },
        {
         "k": "With $k = 0$, $r(x) = -x^5 + 3x^4 - x$, which falls on the right."
        }
       ],
       "ans": "$k < 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When $k = 1$, describe the end behavior of $r$ with limits.",
       "sol": [
        {
         "p": "The $x^5$ term disappears, so a new term leads."
        },
        {
         "w": "$r(x) = 3x^4 - x$",
         "r": "Substitute $k = 1$.",
         "m": "M1",
         "rules": [
          [
           "Leading term",
           "for large $|x|$, a polynomial behaves like its leading term",
           "$3x^4$"
          ]
         ],
         "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to \\infty} r(x) = \\infty$ and $\\displaystyle\\lim_{x \\to -\\infty} r(x) = \\infty$",
         "r": "Even degree and positive coefficient.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "f": "[[plot -2 2 -1 8 | fn 3*x^4-x]]",
         "c": "The graph of $y = 3x^4 - x$ rises at both ends."
        },
        {
         "k": "A trial value on the far left, $r(-10) = 30010$, is large and positive."
        }
       ],
       "ans": "Both limits are $\\infty$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For $s(x) = x^3 - 100x^2$, find the greatest zero, and explain why $s(10) < 0$ does not contradict $\\displaystyle\\lim_{x \\to \\infty} s(x) = \\infty$.",
       "sol": [
        {
         "p": "Factor to find the zeros. The limit speaks only about very large inputs."
        },
        {
         "w": "$s(x) = x^2(x - 100)$, so the greatest zero is $100$",
         "r": "Take out $x^2$.",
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
         "f": "[[plot -30 130 -160000 200000 | fn x^3-100*x^2 | pt 100,0 nw (100, 0) | step 20 40000]]",
         "c": "The graph is far below the axis for a long way, and then it rises."
        },
        {
         "w": "$s(x) > 0$ for all $x > 100$, so the graph still rises without bound later",
         "r": "Behavior near $10$ says nothing about the far end.",
         "m": "R1"
        },
        {
         "k": "Already at $x = 200$ the output has reached $4\\,000\\,000$."
        }
       ],
       "ans": "Greatest zero $100$; the limit describes only large $x$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Rational end behavior",
   "skills": "1.7",
   "topic": "Rational functions",
   "uses": [
    8
   ],
   "goal": "Compare degrees and leading coefficients to find horizontal asymptotes and limits at the ends.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the horizontal asymptote of $f(x) = \\dfrac{3x^2 + 1}{x^2 - 4}$?",
     "opts": [
      {
       "t": "$x = 2$",
       "fb": "That is a vertical line, not a horizontal asymptote.",
       "ok": false,
       "y": "Gave a zero of the denominator."
      },
      {
       "t": "$y = 3$",
       "fb": "The degrees are equal, so divide the leading coefficients.",
       "ok": true
      },
      {
       "t": "$y = 0$",
       "fb": "That needs a smaller degree on top.",
       "ok": false,
       "y": "Used the rule for a smaller top degree."
      },
      {
       "t": "$y = -\\dfrac14$",
       "fb": "That is $f(0)$.",
       "ok": false,
       "y": "Used the constant terms."
      }
     ],
     "sol": [
      {
       "p": "Only the leading terms matter for very large $x$, so compare the degrees first."
      },
      {
       "w": "$\\dfrac{3x^2}{x^2} = 3$",
       "r": "Keep the leading term of the top and of the bottom.",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "equal degrees, ratio $\\dfrac31$"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "f": "[[plot -10 10 -10 14 | fn (3*x^2+1)/(x^2-4) ; -10 -2.28 | fn (3*x^2+1)/(x^2-4) ; -1.73 1.73 | fn (3*x^2+1)/(x^2-4) ; 2.28 10 | vd -2 | vd 2 | ha 3 | step 2 2]]",
       "c": "Both ends get close to $y = 3$."
      },
      {
       "k": "$f(100) = \\dfrac{30001}{9996}$, about $3.001$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\displaystyle\\lim_{x \\to \\infty} \\dfrac{2x + 5}{x^2 + 1}$?",
     "opts": [
      {
       "t": "$\\infty$",
       "fb": "The fraction gets smaller, not larger.",
       "ok": false,
       "y": "Thought a growing top makes the fraction grow."
      },
      {
       "t": "$2$",
       "fb": "The degrees are not equal.",
       "ok": false,
       "y": "Divided the leading coefficients without comparing degrees."
      },
      {
       "t": "$5$",
       "fb": "The constants stop mattering for large $x$.",
       "ok": false,
       "y": "Used the constant terms."
      },
      {
       "t": "$0$",
       "fb": "The bottom grows faster than the top.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare the degrees of the top and the bottom."
      },
      {
       "w": "Degree $1$ over degree $2$",
       "r": "Read the two degrees.",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "top smaller"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "f": "[[plot -8 14 -2 7 | fn (2*x+5)/(x^2+1) | step 2 1]]",
       "c": "Far to the right the graph gets close to the $x$-axis."
      },
      {
       "k": "At $x = 1000$ the fraction is about $0.002$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which describes the end behavior of $g(x) = \\dfrac{x^3 - 1}{x^2 + 2}$ as $x \\to \\infty$?",
     "opts": [
      {
       "t": "$g(x) \\to \\infty$, with no horizontal asymptote",
       "fb": "The top has the greater degree.",
       "ok": true
      },
      {
       "t": "$g(x) \\to 1$",
       "fb": "The leading coefficients are only compared when degrees are equal.",
       "ok": false,
       "y": "Divided the leading coefficients of unequal degrees."
      },
      {
       "t": "$g(x) \\to -\\dfrac12$",
       "fb": "That is $g(0)$.",
       "ok": false,
       "y": "Used the constant terms."
      },
      {
       "t": "$g(x) \\to 0$",
       "fb": "The top grows faster.",
       "ok": false,
       "y": "Reversed the rule about degrees."
      }
     ],
     "sol": [
      {
       "p": "The degree on top is one more than on the bottom, so the fraction behaves like $x$."
      },
      {
       "w": "$\\dfrac{x^3}{x^2} = x$",
       "r": "Divide the leading terms.",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "top larger"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "f": "[[plot -8 8 -8 8 | fn (x^3-1)/(x^2+2) | dash 1,0 | step 2 2]]",
       "c": "The graph follows the dashed line $y = x$."
      },
      {
       "k": "Evaluating far out, $g(100) \\approx 99.98$ keeps tracking the line."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is $\\displaystyle\\lim_{x \\to -\\infty} \\dfrac{4x^3 - x}{2x^2 + 7}$?",
     "opts": [
      {
       "t": "$\\infty$",
       "fb": "$2x$ is negative for negative $x$.",
       "ok": false,
       "y": "Ignored the sign of the input."
      },
      {
       "t": "$2$",
       "fb": "The degrees differ.",
       "ok": false,
       "y": "Divided the leading coefficients only."
      },
      {
       "t": "$-\\infty$",
       "fb": "It behaves like $2x$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The top has the higher degree.",
       "ok": false,
       "y": "Used the rule for a smaller top degree."
      }
     ],
     "sol": [
      {
       "p": "Divide the leading terms, then think about what that expression does for very negative inputs."
      },
      {
       "f": "[[plot -8 8 -16 16 | fn (4*x^3-x)/(2*x^2+7) | dash 2,0 | step 2 4]]",
       "c": "Far from the origin the graph follows the dashed line $y = 2x$."
      },
      {
       "w": "$\\dfrac{4x^3}{2x^2} = 2x$",
       "r": "Divide the leading terms.",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "top larger"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "w": "As $x \\to -\\infty$, $2x \\to -\\infty$",
       "r": "Follow the sign."
      },
      {
       "k": "At $x = -100$ the value is about $-200$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p9-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph of a rational function is shown, with a horizontal asymptote $y = -2$ and a vertical asymptote $x = 3$. Which function could it be?\n\n[[plot -5 11 -10 6 | fn (-2x+1)/(x-3) ; -5 2.9 | fn (-2x+1)/(x-3) ; 3.1 11 | va 3 | ha -2 | step 2 2]]",
     "opts": [
      {
       "t": "$f(x) = \\dfrac{2x + 1}{x - 3}$",
       "fb": "Its asymptote is $y = 2$.",
       "ok": false,
       "y": "Dropped the negative sign on the leading term."
      },
      {
       "t": "$f(x) = \\dfrac{x - 2}{x - 3}$",
       "fb": "Its asymptote is $y = 1$.",
       "ok": false,
       "y": "Took $-2$ from the top as the asymptote."
      },
      {
       "t": "$f(x) = \\dfrac{1 - 2x}{x - 3}$",
       "fb": "The leading terms give $-2$, and the bottom is $0$ at $3$.",
       "ok": true
      },
      {
       "t": "$f(x) = \\dfrac{1 - 2x}{x + 3}$",
       "fb": "Its vertical asymptote is $x = -3$.",
       "ok": false,
       "y": "Read the factor with the wrong sign."
      }
     ],
     "sol": [
      {
       "p": "Check the two asymptotes one at a time and remove the options that fail."
      },
      {
       "w": "$x = 3$ needs the factor $x - 3$ below.",
       "r": "Match the vertical asymptote.",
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
       "w": "$y = -2$ needs leading coefficients in the ratio $-2$.",
       "r": "Match the horizontal asymptote.",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "equal degrees, ratio $-2$"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "k": "At $x = 0$ the function gives $-\\tfrac13$, and the graph passes just below the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Leading terms",
     "stem": "$f(x) = \\dfrac{6x - 5}{2x + 1}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the equation of the horizontal asymptote.",
       "sol": [
        {
         "p": "The degrees match, so use the leading coefficients."
        },
        {
         "w": "$\\dfrac{6x}{2x} = 3$",
         "r": "Divide the leading terms.",
         "m": "M1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "equal degrees"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "w": "$y = 3$",
         "r": "Write the asymptote as an equation.",
         "m": "A1"
        },
        {
         "k": "$f(1000) = \\dfrac{5995}{2001}$, about $2.996$."
        }
       ],
       "ans": "$y = 3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write the end behavior of $f$ using limit notation.",
       "sol": [
        {
         "p": "Both ends approach the same asymptote."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to \\infty} f(x) = 3$ and $\\displaystyle\\lim_{x \\to -\\infty} f(x) = 3$",
         "r": "Write a limit for each end.",
         "m": "A1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "$y = 3$"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "f": "[[plot -8 8 -8 14 | fn (6*x-5)/(2*x+1) ; -8 -0.868 | fn (6*x-5)/(2*x+1) ; -0.132 8 | vd -0.5 | ha 3 | step 2 2]]",
         "c": "Both ends get close to $y = 3$."
        },
        {
         "k": "Far to the left the height is about $3.004$, near the asymptote."
        }
       ],
       "ans": "Both limits equal $3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "p1-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factored top and bottom",
     "stem": "$g(x) = \\dfrac{(2x - 1)(x + 4)}{(x - 3)(1 - 3x)}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the horizontal asymptote.",
       "sol": [
        {
         "p": "Multiply only the leading terms of the factors, with their signs."
        },
        {
         "w": "Top: $2x \\cdot x = 2x^2$",
         "r": "Take the leading term of each factor on top.",
         "m": "M1"
        },
        {
         "w": "Bottom: $x \\cdot (-3x) = -3x^2$",
         "r": "Take the leading term of each factor below.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac23$",
         "r": "Divide the leading coefficients.",
         "m": "A1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "equal degrees, $\\dfrac{2}{-3}$"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "k": "$g(100)$ is about $-0.71$, close to $-0.667$."
        }
       ],
       "ans": "$y = -\\frac23$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\displaystyle\\lim_{x \\to -\\infty} g(x)$ and explain what it says about the graph.",
       "sol": [
        {
         "p": "A horizontal asymptote is reached from both ends."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to -\\infty} g(x) = -\\dfrac23$",
         "r": "Use the same ratio for the left end.",
         "m": "A1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           ""
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "f": "[[plot -12 12 -8 8 | fn (2*x-1)*(x+4)/((x-3)*(1-3*x)) ; -12 0.297 | fn (2*x-1)*(x+4)/((x-3)*(1-3*x)) ; 0.357 2.496 | fn (2*x-1)*(x+4)/((x-3)*(1-3*x)) ; 3.612 12 | vd 0.333 | vd 3 | ha -0.6667 | step 2 2]]",
         "c": "Look at the far left of the graph."
        },
        {
         "w": "Far to the left the graph gets closer and closer to the line $y = -\\dfrac23$.",
         "r": "Describe the limit in words.",
         "m": "R1"
        },
        {
         "k": "A large negative input gives roughly $-0.62$."
        }
       ],
       "ans": "$-\\frac23$: the graph approaches the line $y = -\\frac23$ on the left"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p9-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Average cost",
     "stem": "A company's average cost per item, in baht, when it makes $n$ items is $A(n) = \\dfrac{1200 + 8n}{n}$, where $n > 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the horizontal asymptote of $A$ and interpret it in context.",
       "sol": [
        {
         "p": "Compare the degrees, then say what happens to the cost as more items are made."
        },
        {
         "w": "$\\dfrac{8n}{n} = 8$",
         "r": "Divide the leading terms.",
         "m": "M1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "equal degrees"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "w": "$y = 8$",
         "r": "State the asymptote.",
         "m": "A1"
        },
        {
         "w": "As more items are made, the average cost gets close to $8$ baht per item but stays above it.",
         "r": "Explain what the asymptote means.",
         "m": "R1"
        },
        {
         "k": "Very large inputs close in on $8$: $A(1000) = 9.20$, then $A(100000) = 8.012$."
        }
       ],
       "ans": "$y = 8$: the average cost approaches $8$ baht per item"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which values of $n$ is the average cost less than $10$ baht?",
       "sol": [
        {
         "p": "Set up the inequality. Since $n$ is positive, multiplying by it keeps the direction."
        },
        {
         "w": "$1200 + 8n < 10n$",
         "r": "Multiply both sides by $n > 0$.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a positive number",
           "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
           "$c = n$"
          ]
         ],
         "y": "A positive factor stretches the number line without turning it, so the order stays."
        },
        {
         "w": "$n > 600$",
         "r": "Subtract $8n$ and divide by $2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -60 1500 -3 30 | fn (1200+8*x)/x ; 55 1500 | ha 8 | guide 0,10 600,10 | guide 600,0 600,10 | pt 600,10 ne (600, 10) | xl items n | yl cost (baht) | step 200 5]]",
         "c": "To the right of $600$ the curve is below $10$, and it stays above $8$."
        },
        {
         "k": "$A(600) = 10$ exactly, and $A(700)$ is about $9.71$."
        }
       ],
       "ans": "$n > 600$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p9-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the constants",
     "stem": "$h(x) = \\dfrac{ax^2 + 3}{2x^2 - bx}$. The graph of $h$ has the horizontal asymptote $y = 4$ and a vertical asymptote $x = 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the value of $a$.",
       "sol": [
        {
         "p": "The horizontal asymptote gives the ratio of the leading coefficients."
        },
        {
         "w": "$\\dfrac{a}{2} = 4$",
         "r": "Set the ratio equal to $4$.",
         "m": "M1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "equal degrees"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "w": "$a = 8$",
         "r": "Multiply both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "Keeping only the leading terms leaves $\\dfrac{8x^2}{2x^2} = 4$."
        }
       ],
       "ans": "$a = 8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of $b$.",
       "sol": [
        {
         "p": "The vertical asymptote means the denominator is $0$ at $x = 3$."
        },
        {
         "w": "$2(9) - 3b = 0$",
         "r": "Put $x = 3$ into the denominator.",
         "m": "M1",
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
         "w": "$b = 6$",
         "r": "Solve the linear equation by subtracting and dividing.",
         "m": "A1"
        },
        {
         "k": "At $x = 3$ the top is $75$, not $0$, so it is an asymptote and not a hole."
        }
       ],
       "ans": "$b = 6$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find where the graph of $h$ crosses its horizontal asymptote.",
       "sol": [
        {
         "p": "A graph can cross a horizontal asymptote in the middle. Set $h(x)$ equal to $4$."
        },
        {
         "w": "$8x^2 + 3 = 4(2x^2 - 6x)$",
         "r": "Set $\\dfrac{8x^2 + 3}{2x^2 - 6x} = 4$ and multiply by the denominator.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           ""
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$3 = -24x$",
         "r": "Subtract $8x^2$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$\\left(-\\dfrac18, 4\\right)$",
         "r": "Divide by $-24$ and give the point.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 9 -8 16 | fn (8*x^2+3)/(2*x^2-6*x) ; -6 -0.037 | fn (8*x^2+3)/(2*x^2-6*x) ; 0.068 1.935 | fn (8*x^2+3)/(2*x^2-6*x) ; 4.035 9 | vd 0 | vd 3 | ha 4 | pt -0.125,4 nw (−⅛, 4) | step 1 4]]",
         "c": "The left branch crosses the dashed line close to the $y$-axis."
        },
        {
         "k": "$x = -\\tfrac18$ does not make the denominator $0$."
        }
       ],
       "ans": "$\\left(-\\frac18, 4\\right)$"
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
   "title": "Slant asymptotes",
   "skills": "1.7",
   "topic": "Rational functions",
   "uses": [
    9
   ],
   "goal": "Divide to find a slant asymptote and use it to describe the end behavior.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which function has a slant asymptote?",
     "opts": [
      {
       "t": "$\\dfrac{x - 2}{x^2 + 1}$",
       "fb": "A larger bottom degree gives $y = 0$.",
       "ok": false,
       "y": "Swapped the top and bottom degrees."
      },
      {
       "t": "$\\dfrac{x^2 + 1}{x - 2}$",
       "fb": "The top has degree one more than the bottom.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x^3 + 1}{x - 2}$",
       "fb": "The degrees differ by two.",
       "ok": false,
       "y": "Took any larger top degree to give a slant line."
      },
      {
       "t": "$\\dfrac{x + 1}{x - 2}$",
       "fb": "Equal degrees give a horizontal asymptote.",
       "ok": false,
       "y": "Did not compare the degrees."
      }
     ],
     "sol": [
      {
       "p": "A slant line needs the top to be exactly one degree higher than the bottom."
      },
      {
       "w": "Degrees $2$ and $1$",
       "r": "Compare the degrees in each option.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         ""
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "Dividing gives $x + 2 + \\dfrac{5}{x - 2}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the slant asymptote of $f(x) = \\dfrac{x^2 + 3x + 5}{x + 1}$?",
     "opts": [
      {
       "t": "$y = x + 2$",
       "fb": "The quotient is $x + 2$ and the remainder is $3$.",
       "ok": true
      },
      {
       "t": "$y = x + 4$",
       "fb": "The second term of the quotient has the wrong sign.",
       "ok": false,
       "y": "Added $1$ instead of subtracting it."
      },
      {
       "t": "$y = x + 3$",
       "fb": "That ignores the divisor's effect on the next term.",
       "ok": false,
       "y": "Kept the middle coefficient as the constant."
      },
      {
       "t": "$y = x$",
       "fb": "That keeps only the leading terms.",
       "ok": false,
       "y": "Stopped after the first step of the division."
      }
     ],
     "sol": [
      {
       "p": "The slant asymptote is the quotient from long division, without the remainder."
      },
      {
       "w": "$x^2 + 3x + 5 = (x + 1)(x + 2) + 3$",
       "r": "Divide the top by $x + 1$.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         ""
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "f": "[[plot -8 7 -10 12 | fn (x^2+3*x+5)/(x+1) ; -8 -1.285 | fn (x^2+3*x+5)/(x+1) ; -0.715 7 | vd -1 | dash 1,2 | step 1 2]]",
       "c": "The graph gets close to the dashed line $y = x + 2$."
      },
      {
       "k": "Both sides agree at $x = 1$, since $9 = 2 \\times 3 + 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "When $\\dfrac{2x^2 - x}{x + 3}$ is written as $2x - 7 + \\dfrac{21}{x + 3}$, what is the slant asymptote?",
     "opts": [
      {
       "t": "$y = 2x - 7$",
       "fb": "The fraction fades to $0$.",
       "ok": true
      },
      {
       "t": "$y = 2x$",
       "fb": "The constant belongs to the line.",
       "ok": false,
       "y": "Dropped the constant term."
      },
      {
       "t": "$y = \\dfrac{21}{x + 3}$",
       "fb": "That is the part that disappears.",
       "ok": false,
       "y": "Took the remainder term as the asymptote."
      },
      {
       "t": "$y = 2x + 14$",
       "fb": "The remainder is not part of the line.",
       "ok": false,
       "y": "Combined the remainder with the constant."
      }
     ],
     "sol": [
      {
       "p": "As $x$ grows, one part of this expression fades away. What remains is the line."
      },
      {
       "w": "$\\dfrac{21}{x + 3} \\to 0$",
       "r": "Look at the fraction for large $x$."
      },
      {
       "w": "$y = 2x - 7$",
       "r": "Keep the other terms.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         ""
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "f": "[[plot -14 12 -50 30 | fn (2*x^2-x)/(x+3) ; -14 -3.598 | fn (2*x^2-x)/(x+3) ; -2.493 12 | vd -3 | dash 2,-7 | step 2 10]]",
       "c": "The graph gets close to the dashed line $y = 2x - 7$."
      },
      {
       "k": "At $x = 997$ the function is $1987.021$, and the line gives $1987$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$g(x) = \\dfrac{x^2 - 4}{x - 1}$. Which is true?",
     "opts": [
      {
       "t": "$\\displaystyle\\lim_{x \\to \\infty} g(x) = \\infty$, and the graph approaches $y = x + 1$",
       "fb": "The quotient is $x + 1$ with remainder $-3$.",
       "ok": true
      },
      {
       "t": "$\\displaystyle\\lim_{x \\to \\infty} g(x) = 1$",
       "fb": "That is for equal degrees.",
       "ok": false,
       "y": "Took the ratio of leading coefficients."
      },
      {
       "t": "The graph approaches $y = x - 1$",
       "fb": "The sign of the constant is wrong.",
       "ok": false,
       "y": "Subtracted instead of adding when dividing."
      },
      {
       "t": "The graph approaches $y = x$",
       "fb": "The quotient has a constant term too.",
       "ok": false,
       "y": "Divided only the leading terms."
      }
     ],
     "sol": [
      {
       "p": "Divide to find the line, then read the line's end behavior."
      },
      {
       "w": "$x^2 - 4 = (x - 1)(x + 1) - 3$",
       "r": "Divide by $x - 1$.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         ""
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "f": "[[plot -7 9 -8 10 | fn (x^2-4)/(x-1) ; -7 0.64 | fn (x^2-4)/(x-1) ; 1.296 9 | vd 1 | dash 1,1 | step 1 2]]",
       "c": "The graph has a vertical asymptote and the slant asymptote $y = x + 1$."
      },
      {
       "k": "$g(101) = \\dfrac{10197}{100} = 101.97$, close to $102$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p10-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A rational function has the slant asymptote $y = 3x - 1$. What is $\\displaystyle\\lim_{x \\to -\\infty} f(x)$?",
     "opts": [
      {
       "t": "$\\infty$",
       "fb": "The line falls on the left.",
       "ok": false,
       "y": "Ignored the sign of $x$."
      },
      {
       "t": "$3$",
       "fb": "That is the slope of the line.",
       "ok": false,
       "y": "Took the slope as the limit."
      },
      {
       "t": "$-\\infty$",
       "fb": "The function follows the line, which falls on the left.",
       "ok": true
      },
      {
       "t": "$-1$",
       "fb": "The constant is only the intercept of the line.",
       "ok": false,
       "y": "Took the intercept of the asymptote."
      }
     ],
     "sol": [
      {
       "p": "The function stays close to its asymptote at the ends, so follow the line."
      },
      {
       "w": "$3x - 1 \\to -\\infty$ as $x \\to -\\infty$",
       "r": "Evaluate the line for very negative inputs.",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         ""
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "For $x = -1000$ the line is at $-3001$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Divide once",
     "stem": "$f(x) = \\dfrac{x^2 - 5x + 9}{x - 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the slant asymptote.",
       "sol": [
        {
         "p": "Divide the top by $x - 2$ and keep the quotient."
        },
        {
         "w": "$x^2 - 5x + 9 = (x - 2)(x - 3) + 3$",
         "r": "Divide, for example with synthetic division by $2$.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 2$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$f(x) = x - 3 + \\dfrac{3}{x - 2}$",
         "r": "Write the quotient plus remainder over divisor.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           ""
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$y = x - 3$",
         "r": "Drop the fraction, which fades to $0$.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "k": "The rewritten form and $f$ both give $-4.5$ at $x = 0$."
        }
       ],
       "ans": "$y = x - 3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the vertical asymptote of $f$.",
       "sol": [
        {
         "p": "The bottom is zero where the top is not."
        },
        {
         "w": "$x = 2$",
         "r": "Set the denominator equal to zero.",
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
         "f": "[[plot -7 11 -14 12 | fn (x^2-5*x+9)/(x-2) ; -7 1.757 | fn (x^2-5*x+9)/(x-2) ; 2.243 11 | vd 2 | dash 1,-3 | step 1 2]]",
         "c": "The two dashed lines are the asymptotes."
        },
        {
         "k": "The top at $2$ is $3$, so there is no hole."
        }
       ],
       "ans": "$x = 2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Divide and describe",
     "stem": "$g(x) = \\dfrac{3x^2 + 2x - 1}{x - 4}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $g(x)$ in the form $q(x) + \\dfrac{R}{x - 4}$ and state the slant asymptote.",
       "sol": [
        {
         "p": "Synthetic division by $4$ gives the quotient and remainder quickly."
        },
        {
         "w": "Coefficients after division: $3, 14$, remainder $55$",
         "r": "Divide using $r = 4$.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 4$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$g(x) = 3x + 14 + \\dfrac{55}{x - 4}$",
         "r": "Write the quotient and remainder.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           ""
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$y = 3x + 14$",
         "r": "Keep the polynomial part.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "k": "Multiplying back, $(3x + 14)(x - 4) + 55$ rebuilds $3x^2 + 2x - 1$."
        }
       ],
       "ans": "$3x + 14 + \\dfrac{55}{x - 4}$, asymptote $y = 3x + 14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the end behavior of $g$ with limits.",
       "sol": [
        {
         "p": "At the ends the function follows its slant asymptote."
        },
        {
         "f": "[[plot -12 20 -40 100 | fn (3*x^2+2*x-1)/(x-4) ; -12 3.12 | fn (3*x^2+2*x-1)/(x-4) ; 4.768 20 | vd 4 | dash 3,14 | step 4 20]]",
         "c": "Far from $x = 4$ the graph follows the dashed line $y = 3x + 14$."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to \\infty} g(x) = \\infty$",
         "r": "Follow the line on the right.",
         "m": "A1"
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to -\\infty} g(x) = -\\infty$",
         "r": "Follow the line on the left.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "k": "The slope $3$ is positive, so the line rises."
        }
       ],
       "ans": "$\\infty$ on the right, $-\\infty$ on the left"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p10-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Crossing a slant line",
     "stem": "$h(x) = \\dfrac{x^3 + 2x^2 - x + 1}{x^2 + 1}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the slant asymptote.",
       "sol": [
        {
         "p": "The bottom has degree $2$, so use long division."
        },
        {
         "w": "$x^3 + 2x^2 - x + 1 = (x^2 + 1)(x + 2) + (-2x - 1)$",
         "r": "Divide by $x^2 + 1$.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           ""
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$h(x) = x + 2 + \\dfrac{-2x - 1}{x^2 + 1}$",
         "r": "Write the quotient plus the remainder.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           ""
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$y = x + 2$",
         "r": "Keep the quotient.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "k": "Comparing at zero, $2 - 1 = 1 = h(0)$."
        }
       ],
       "ans": "$y = x + 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the point where the graph of $h$ crosses its slant asymptote.",
       "sol": [
        {
         "p": "The graph meets the line where the leftover fraction is $0$."
        },
        {
         "w": "$-2x - 1 = 0$",
         "r": "Set the top of the remainder fraction equal to zero.",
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
         "w": "$\\left(-\\dfrac12, \\dfrac32\\right)$",
         "r": "Solve, then put $x$ into the line.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -5 8 | fn (x^3+2*x^2-x+1)/(x^2+1) | dash 1,2 | pt -0.5,1.5 se (−½, 1½)]]",
         "c": "The curve crosses its slant asymptote once."
        },
        {
         "k": "$h(-\\tfrac12)$ is $1.875 \\div 1.25 = 1.5$."
        }
       ],
       "ans": "$\\left(-\\frac12, \\frac32\\right)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p10-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A missing coefficient",
     "stem": "The graph of $k(x) = \\dfrac{x^2 + ax + 1}{x - 2}$ has the slant asymptote $y = x + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the value of $a$.",
       "sol": [
        {
         "p": "Divide with $a$ as an unknown, then match the quotient with the given line."
        },
        {
         "w": "$x^2 + ax + 1 = (x - 2)(x + a + 2) + (2a + 5)$",
         "r": "Divide the top by $x - 2$.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 2$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$a + 2 = 5$",
         "r": "Match the constant term of the quotient with $x + 5$.",
         "m": "M1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "w": "$a = 3$",
         "r": "Subtract $2$ from both sides.",
         "m": "A1"
        },
        {
         "k": "Quotient times divisor plus remainder, $(x - 2)(x + 5) + 11$, returns $x^2 + 3x + 1$."
        }
       ],
       "ans": "$a = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For $x > 2$, is the graph of $k$ above or below its slant asymptote? Justify.",
       "sol": [
        {
         "p": "Compare the function with the line by looking at the difference between them."
        },
        {
         "w": "$k(x) - (x + 5) = \\dfrac{11}{x - 2}$",
         "r": "Subtract the line from the function.",
         "m": "M1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "f": "[[plot -10 14 -20 36 | fn (x^2+3*x+1)/(x-2) ; -10 1.58 | fn (x^2+3*x+1)/(x-2) ; 2.396 14 | vd 2 | dash 1,5 | step 2 4]]",
         "c": "Compare the right branch with the dashed line."
        },
        {
         "w": "The difference is positive for $x > 2$, so the graph is above the line.",
         "r": "Read the sign of the difference.",
         "m": "R1"
        },
        {
         "k": "$k(3) = 19$, while the line gives $8$."
        }
       ],
       "ans": "Above, since $k(x) - (x + 5) = \\dfrac{11}{x - 2} > 0$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Zeros of rational functions",
   "skills": "1.8",
   "topic": "Rational functions",
   "uses": [
    9
   ],
   "goal": "Find the zeros of a rational function and solve rational inequalities.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p11-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What are the zeros of $f(x) = \\dfrac{(x - 3)(x + 1)}{x - 5}$?",
     "opts": [
      {
       "t": "$x = 5$",
       "fb": "That makes the bottom zero.",
       "ok": false,
       "y": "Set the denominator equal to zero."
      },
      {
       "t": "$x = 3$, $x = -1$ and $x = 5$",
       "fb": "The function is not defined at $5$.",
       "ok": false,
       "y": "Included a value outside the domain."
      },
      {
       "t": "$x = 3$ and $x = -1$",
       "fb": "The top is zero there and the bottom is not.",
       "ok": true
      },
      {
       "t": "$x = -3$ and $x = 1$",
       "fb": "The signs are reversed.",
       "ok": false,
       "y": "Read the zeros with the signs written in the factors."
      }
     ],
     "sol": [
      {
       "p": "A fraction is $0$ only when its top is $0$ and its bottom is not."
      },
      {
       "w": "$(x - 3)(x + 1) = 0$ gives $x = 3$, $x = -1$",
       "r": "Set the numerator equal to zero.",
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
       "f": "[[plot -5 12 -12 28 | fn (x-3)*(x+1)/(x-5) ; -5 4.38 | fn (x-3)*(x+1)/(x-5) ; 5.62 12 | vd 5 | dots 3,0 -1,0 | step 1 4]]",
       "c": "The graph crosses the $x$-axis where the top is zero."
      },
      {
       "k": "The bottom at $3$ is $-2$ and at $-1$ is $-6$, neither zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What are the zeros of $g(x) = \\dfrac{x^2 - 4}{x - 2}$?",
     "opts": [
      {
       "t": "$x = 2$ and $x = -2$",
       "fb": "$x = 2$ makes the bottom zero too.",
       "ok": false,
       "y": "Kept a zero that also makes the denominator zero."
      },
      {
       "t": "$x = -2$ only",
       "fb": "At $x = 2$ the function is not defined.",
       "ok": true
      },
      {
       "t": "None",
       "fb": "$x = -2$ works.",
       "ok": false,
       "y": "Thought a common factor removes all zeros."
      },
      {
       "t": "$x = 2$ only",
       "fb": "That is the excluded value.",
       "ok": false,
       "y": "Chose the value where the function is not defined."
      }
     ],
     "sol": [
      {
       "p": "Find the zeros of the top, then check each one against the domain."
      },
      {
       "w": "$(x - 2)(x + 2) = 0$ gives $x = \\pm 2$",
       "r": "Factor the numerator.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "f": "[[plot -5 5 -3 7 | fn x+2 | open 2,4 | pt -2,0 nw (−2, 0)]]",
       "c": "At $x = 2$ there is a hole, not a zero."
      },
      {
       "w": "Reject $x = 2$, so $x = -2$",
       "r": "Remove the value that makes the denominator zero.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "The top vanishes while the bottom is $-4$, so the value at $-2$ really is $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p11-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Solve $\\dfrac{x - 1}{x + 2} \\le 0$.",
     "opts": [
      {
       "t": "$[-2, 1]$",
       "fb": "$x = -2$ is not in the domain.",
       "ok": false,
       "y": "Included a value where the function is not defined."
      },
      {
       "t": "$x \\le 1$",
       "fb": "At $x = -5$ the quotient is positive.",
       "ok": false,
       "y": "Multiplied by $x + 2$ as if it were always positive."
      },
      {
       "t": "$(-2, 1]$",
       "fb": "The quotient is negative between them, and $x = 1$ gives $0$.",
       "ok": true
      },
      {
       "t": "$(-\\infty, -2) \\cup [1, \\infty)$",
       "fb": "There the quotient is positive or zero.",
       "ok": false,
       "y": "Read the inequality the wrong way."
      }
     ],
     "sol": [
      {
       "p": "The sign can change only at a zero of the top or the bottom. Test each part."
      },
      {
       "w": "Critical values: $-2$ and $1$",
       "r": "Find where the top or the bottom is zero.",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "f": "[[nl -5 4 1 | (-2,1]]]",
       "c": "The solution on a number line."
      },
      {
       "w": "$(-2, 1]$",
       "r": "Keep the negative part and the zero.",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The $y$-intercept is $-\\tfrac12$, which lies in a region the answer describes correctly."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "On which set is $f(x) = \\dfrac{x + 3}{x^2 - 1}$ positive?",
     "opts": [
      {
       "t": "$(1, \\infty)$",
       "fb": "The part between $-3$ and $-1$ is also positive.",
       "ok": false,
       "y": "Missed the change of sign at $-3$."
      },
      {
       "t": "$(-3, -1) \\cup (1, \\infty)$",
       "fb": "Testing each part gives positive values there.",
       "ok": true
      },
      {
       "t": "$(-\\infty, -3) \\cup (-1, 1)$",
       "fb": "There the values are negative.",
       "ok": false,
       "y": "Chose the parts with negative signs."
      },
      {
       "t": "$(-3, \\infty)$",
       "fb": "Between $-1$ and $1$ the value is negative.",
       "ok": false,
       "y": "Looked only at the numerator."
      }
     ],
     "sol": [
      {
       "p": "Mark every zero of the top and bottom, then test one input in each part."
      },
      {
       "w": "Critical values: $-3$, $-1$, $1$",
       "r": "Factor $x^2 - 1 = (x - 1)(x + 1)$.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "f": "[[plot -7 5 -8 8 | fn (x+3)/(x^2-1) ; -7 -1.114 | fn (x+3)/(x^2-1) ; -0.85 0.73 | fn (x+3)/(x^2-1) ; 1.24 5 | vd -1 | vd 1 | pt -3,0 n (−3, 0) | step 1 2]]",
       "c": "Read the sign from the graph between the critical values."
      },
      {
       "w": "Signs: negative, positive, negative, positive",
       "r": "Test $-4$, $-2$, $0$, $2$.",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "k": "Plugging in gives $f(-2) = \\tfrac13$ and $f(0) = -3$, matching the signs found."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p11-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph of $r$ is shown, with a vertical asymptote $x = 1$. On which set is $r(x) \\ge 0$?\n\n[[plot -5 7 -6 8 | fn (x-3)/(x-1) ; -5 0.9 | fn (x-3)/(x-1) ; 1.1 7 | va 1 | step 1 2]]",
     "opts": [
      {
       "t": "$(-\\infty, 1) \\cup [3, \\infty)$",
       "fb": "The graph is on or above the axis there.",
       "ok": true
      },
      {
       "t": "$(-\\infty, 1] \\cup [3, \\infty)$",
       "fb": "$x = 1$ is not in the domain.",
       "ok": false,
       "y": "Included the asymptote."
      },
      {
       "t": "$(1, 3]$",
       "fb": "The graph is below the axis there.",
       "ok": false,
       "y": "Chose the part under the axis."
      },
      {
       "t": "$[3, \\infty)$",
       "fb": "The left branch is positive too.",
       "ok": false,
       "y": "Forgot the left branch of the graph."
      }
     ],
     "sol": [
      {
       "p": "Read where the graph is on or above the axis, and watch the break at the asymptote."
      },
      {
       "w": "The left branch is above the axis, and the right branch is on or above it from $x = 3$.",
       "r": "Follow both branches."
      },
      {
       "w": "$(-\\infty, 1) \\cup [3, \\infty)$",
       "r": "Leave out $x = 1$.",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "k": "The sign changes where expected, from $r(0) = 3$ to $r(2) = -1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Zeros and domain",
     "stem": "$r(x) = \\dfrac{x^2 - 9}{x^2 + x - 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the values of $x$ that are not in the domain of $r$.",
       "sol": [
        {
         "p": "The denominator cannot be $0$."
        },
        {
         "w": "$x^2 + x - 2 = (x + 2)(x - 1)$",
         "r": "Factor the denominator.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 2$, $q = -1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x \\ne -2$ and $x \\ne 1$",
         "r": "Set each factor equal to zero and exclude those values.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "Both values make the denominator $0$."
        }
       ],
       "ans": "$x = -2$ and $x = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the zeros of $r$.",
       "sol": [
        {
         "p": "Set the numerator to zero and keep only values in the domain."
        },
        {
         "w": "$x^2 - 9 = (x - 3)(x + 3) = 0$",
         "r": "Factor the numerator.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x = 3$ and $x = -3$",
         "r": "Neither is excluded.",
         "m": "A1",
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
         "f": "[[plot -8 8 -8 8 | fn (x^2-9)/(x^2+x-2) ; -8 -2.176 | fn (x^2-9)/(x^2+x-2) ; -1.72 0.576 | fn (x^2-9)/(x^2+x-2) ; 1.288 8 | vd -2 | vd 1 | dots 3,0 -3,0 | step 1 2]]",
         "c": "The graph crosses the $x$-axis at both zeros and has breaks at $-2$ and $1$."
        },
        {
         "k": "Both claimed zeros work, since $r(3) = 0$ and $r(-3) = 0$."
        }
       ],
       "ans": "$x = \\pm 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A rational inequality",
     "stem": "Solve $\\dfrac{x + 4}{x - 3} \\ge 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the critical values and say which is allowed in the solution.",
       "sol": [
        {
         "p": "Critical values come from the top and the bottom. Only the top can be part of the answer."
        },
        {
         "w": "$x + 4 = 0$ gives $-4$, and $x - 3 = 0$ gives $3$",
         "r": "Set each part equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Sign of a rational function",
           "a rational function can change sign only at a zero or where it is undefined",
           ""
          ]
         ],
         "y": "Between those inputs no factor on the top or the bottom changes sign."
        },
        {
         "w": "$-4$ is allowed and $3$ is not, because $3$ makes the denominator $0$.",
         "r": "Check each against the domain.",
         "m": "R1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "At $x = -4$ the fraction is $0$, which satisfies $\\ge 0$."
        }
       ],
       "ans": "$-4$ and $3$; only $-4$ is allowed"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve the inequality.",
       "sol": [
        {
         "p": "Test one value in each of the three parts."
        },
        {
         "w": "Signs: positive, negative, positive",
         "r": "Test $x = -5$, $0$ and $4$.",
         "m": "M1",
         "rules": [
          [
           "Sign of a rational function",
           "a rational function can change sign only at a zero or where it is undefined",
           ""
          ]
         ],
         "y": "Between those inputs no factor on the top or the bottom changes sign."
        },
        {
         "f": "[[nl -7 6 1 | (-oo,-4] U (3,oo)]]",
         "c": "The solution on a number line."
        },
        {
         "w": "$(-\\infty, -4] \\cup (3, \\infty)$",
         "r": "Keep the positive parts and include $-4$.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "w": "The bracket at $3$ is round and at $-4$ is square.",
         "r": "Check the ends.",
         "m": "A1"
        },
        {
         "k": "$x = 4$ gives $8$, which is positive."
        }
       ],
       "ans": "$(-\\infty, -4] \\cup (3, \\infty)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p11-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Three critical values",
     "stem": "Solve $\\dfrac{x^2 - x - 6}{x - 1} < 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor the numerator and list the critical values.",
       "sol": [
        {
         "p": "The sign can change at each zero of the top or bottom."
        },
        {
         "w": "$\\dfrac{(x - 3)(x + 2)}{x - 1}$",
         "r": "Factor $x^2 - x - 6$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -3$, $q = 2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "Critical values: $-2$, $1$, $3$",
         "r": "Set each factor equal to zero.",
         "m": "A1"
        },
        {
         "k": "The expression at $0$ is $\\dfrac{-6}{-1} = 6$."
        }
       ],
       "ans": "$-2$, $1$, $3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve the inequality.",
       "sol": [
        {
         "p": "Four parts come from three critical values. Test each one."
        },
        {
         "f": "[[plot -6 7 -12 12 | fn (x^2-x-6)/(x-1) ; -6 0.474 | fn (x^2-x-6)/(x-1) ; 1.448 7 | vd 1 | dots -2,0 3,0 | step 1 2]]",
         "c": "Look for the parts of the graph below the $x$-axis."
        },
        {
         "w": "Signs: negative, positive, negative, positive",
         "r": "Test $-3$, $0$, $2$ and $4$.",
         "m": "M1",
         "rules": [
          [
           "Sign of a rational function",
           "a rational function can change sign only at a zero or where it is undefined",
           ""
          ]
         ],
         "y": "Between those inputs no factor on the top or the bottom changes sign."
        },
        {
         "w": "$(-\\infty, -2) \\cup (1, 3)$",
         "r": "Keep the negative parts.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           ""
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "w": "No endpoint is included, because the inequality is strict and $x = 1$ is excluded.",
         "r": "Check the endpoints.",
         "m": "A1"
        },
        {
         "k": "$x = 2$ gives $-4$, which is negative."
        }
       ],
       "ans": "$(-\\infty, -2) \\cup (1, 3)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p11-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A cross-multiplying mistake",
     "stem": "A student solves $\\dfrac{3}{x - 2} > 1$ by writing $3 > x - 2$, so $x < 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show with a number that the student's answer is wrong.",
       "sol": [
        {
         "p": "Pick a number in the student's set that fails the inequality."
        },
        {
         "w": "At $x = 0$: $\\dfrac{3}{-2} = -1.5$",
         "r": "Choose a value less than $5$.",
         "m": "M1"
        },
        {
         "w": "$-1.5 > 1$ is false, although $0 < 5$, so the answer is wrong.",
         "r": "Compare with the inequality.",
         "m": "R1"
        },
        {
         "k": "The student multiplied by $x - 2$ without knowing its sign."
        }
       ],
       "ans": "$x = 0$ satisfies $x < 5$ but not the inequality"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve the inequality correctly.",
       "sol": [
        {
         "p": "Move everything to one side and combine into one fraction, then use a sign test."
        },
        {
         "w": "$\\dfrac{3}{x - 2} - 1 > 0$",
         "r": "Subtract $1$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           ""
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$\\dfrac{5 - x}{x - 2} > 0$",
         "r": "Write over the common denominator $x - 2$.",
         "m": "A1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           ""
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$(2, 5)$",
         "r": "Positive only between the critical values $2$ and $5$.",
         "m": "A1",
         "rules": [
          [
           "Sign of a rational function",
           "a rational function can change sign only at a zero or where it is undefined",
           ""
          ]
         ],
         "y": "Between those inputs no factor on the top or the bottom changes sign."
        },
        {
         "f": "[[plot -4 9 -6 8 | fn 3/(x-2) ; -4 1.5 | fn 3/(x-2) ; 2.377 9 | vd 2 | ha 1 | open 5,1 | step 1 2]]",
         "c": "The graph is above the dashed line only between $2$ and $5$."
        },
        {
         "k": "$x = 3$ gives $3 > 1$, which is true, and $x = 6$ gives $0.75$, which is false."
        }
       ],
       "ans": "$2 < x < 5$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Vertical asymptotes",
   "skills": "1.9",
   "topic": "Rational functions",
   "uses": [
    11
   ],
   "goal": "Find vertical asymptotes, use multiplicity, and write one-sided limits.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p12-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Where are the vertical asymptotes of $f(x) = \\dfrac{x + 1}{(x - 2)(x + 5)}$?",
     "opts": [
      {
       "t": "$x = -2$ and $x = 5$",
       "fb": "The signs are reversed.",
       "ok": false,
       "y": "Read the zeros with the signs written in the factors."
      },
      {
       "t": "$x = 2$ and $x = -5$",
       "fb": "The bottom is $0$ there and the top is not.",
       "ok": true
      },
      {
       "t": "$y = 0$",
       "fb": "That is a horizontal asymptote.",
       "ok": false,
       "y": "Gave the end behavior instead."
      },
      {
       "t": "$x = -1$",
       "fb": "That is a zero of the function.",
       "ok": false,
       "y": "Used the numerator."
      }
     ],
     "sol": [
      {
       "p": "An asymptote appears where the denominator is $0$ and nothing cancels."
      },
      {
       "w": "$(x - 2)(x + 5) = 0$",
       "r": "Set the denominator equal to zero.",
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
       "f": "[[plot -10 8 -4 4 | fn (x+1)/((x-2)*(x+5)) ; -10 -5.153 | fn (x+1)/((x-2)*(x+5)) ; -4.856 1.892 | fn (x+1)/((x-2)*(x+5)) ; 2.117 8 | vd -5 | vd 2 | step 2 1]]",
       "c": "The graph has a break at each zero of the bottom."
      },
      {
       "k": "At $x = 2$ and $x = -5$ the top is $3$ and $-4$, not $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p12-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $\\displaystyle\\lim_{x \\to 3^{+}} \\dfrac{1}{x - 3}$?",
     "opts": [
      {
       "t": "$-\\infty$",
       "fb": "That is from the left.",
       "ok": false,
       "y": "Took the left side instead of the right."
      },
      {
       "t": "$\\infty$",
       "fb": "The bottom is a small positive number.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The bottom shrinks, so the fraction grows.",
       "ok": false,
       "y": "Swapped a small denominator with a small fraction."
      },
      {
       "t": "$\\dfrac13$",
       "fb": "The input is near $3$, not $x - 3$.",
       "ok": false,
       "y": "Substituted $3$ into the wrong place."
      }
     ],
     "sol": [
      {
       "p": "$3^{+}$ means just above $3$, so decide the sign of $x - 3$ there."
      },
      {
       "f": "[[plot -1 7 -6 6 | fn 1/(x-3) ; -1 2.8 | fn 1/(x-3) ; 3.2 7 | va 3]]",
       "c": "The graph shoots up just to the right of 3."
      },
      {
       "w": "$x - 3$ is small and positive, so the fraction is large and positive.",
       "r": "Test $x = 3.001$.",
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
       "k": "Just to the right, at $3.001$, the function has already reached $1000$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Where does $g(x) = \\dfrac{x - 1}{(x - 1)^2}$ have a vertical asymptote?",
     "opts": [
      {
       "t": "Nowhere: the factor cancels",
       "fb": "One factor $x - 1$ remains below.",
       "ok": false,
       "y": "Cancelled the whole denominator."
      },
      {
       "t": "$x = 1$ and $x = 0$",
       "fb": "$0$ does not make the bottom zero.",
       "ok": false,
       "y": "Added a value with no reason."
      },
      {
       "t": "$x = 1$",
       "fb": "The factor cancels only partly, so one copy stays below.",
       "ok": true
      },
      {
       "t": "$x = -1$",
       "fb": "The zero of $x - 1$ is $1$.",
       "ok": false,
       "y": "Read the zero with the wrong sign."
      }
     ],
     "sol": [
      {
       "p": "Compare multiplicities: how many copies of each factor are on top and below?"
      },
      {
       "w": "$\\dfrac{x - 1}{(x - 1)^2} = \\dfrac{1}{x - 1}$ for $x \\ne 1$",
       "r": "Cancel one copy of $x - 1$.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         ""
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "A factor remains below, so $x = 1$ is an asymptote.",
       "r": "Check what is left in the denominator.",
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
       "f": "[[plot -4 6 -6 6 | fn 1/(x-1) ; -4 0.83 | fn 1/(x-1) ; 1.17 6 | vd 1 | step 1 2]]",
       "c": "The graph is $y = \\dfrac{1}{x - 1}$, which breaks at $x = 1$."
      },
      {
       "k": "The simplified graph is the reciprocal function shifted right by $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is $\\displaystyle\\lim_{x \\to 2^{-}} \\dfrac{x + 1}{x - 2}$?",
     "opts": [
      {
       "t": "$\\infty$",
       "fb": "The bottom is negative from the left.",
       "ok": false,
       "y": "Ignored the side of approach."
      },
      {
       "t": "$0$",
       "fb": "The bottom shrinks, so the size grows.",
       "ok": false,
       "y": "Confused a small denominator with a small value."
      },
      {
       "t": "$-\\infty$",
       "fb": "The top is about $3$ and the bottom is a small negative number.",
       "ok": true
      },
      {
       "t": "$3$",
       "fb": "The top is near $3$ but the bottom is near $0$.",
       "ok": false,
       "y": "Gave the value of the numerator."
      }
     ],
     "sol": [
      {
       "p": "Find the sign of top and bottom separately, just left of $2$."
      },
      {
       "f": "[[plot -5 9 -10 12 | fn (x+1)/(x-2) ; -5 1.727 | fn (x+1)/(x-2) ; 2.273 9 | vd 2 | step 1 2]]",
       "c": "Come to the dashed line from the left."
      },
      {
       "w": "Top near $3$, bottom near $0$ and negative",
       "r": "Test $x = 1.999$.",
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
       "w": "A positive number over a tiny negative one is large and negative.",
       "r": "Combine the signs."
      },
      {
       "k": "Just to the left, at $1.999$, the output is $-2999$, heading down."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p12-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph has a vertical asymptote $x = -1$ and goes up on both sides of it. Which could be the function?\n\n[[plot -6 4 -2 9 | fn 1/(x+1)^2 ; -6 -1.34 | fn 1/(x+1)^2 ; -0.66 4 | va -1]]",
     "opts": [
      {
       "t": "$\\dfrac{1}{(x + 1)^2}$",
       "fb": "An even power keeps the sign the same on both sides.",
       "ok": true
      },
      {
       "t": "$\\dfrac{-1}{(x + 1)^2}$",
       "fb": "It goes down on both sides.",
       "ok": false,
       "y": "Missed the negative sign."
      },
      {
       "t": "$\\dfrac{1}{(x - 1)^2}$",
       "fb": "Its asymptote is at $x = 1$.",
       "ok": false,
       "y": "Read the factor with the wrong sign."
      },
      {
       "t": "$\\dfrac{1}{x + 1}$",
       "fb": "Its two sides go opposite ways.",
       "ok": false,
       "y": "Ignored the even multiplicity."
      }
     ],
     "sol": [
      {
       "p": "\"Same direction on both sides\" points to an even multiplicity, and \"up\" fixes the sign."
      },
      {
       "w": "Even power of $(x + 1)$ with a positive numerator",
       "r": "Match both features.",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         ""
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "k": "On both sides of $-1$, at $-1.1$ and $-0.9$, the output is $100$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Both asymptotes",
     "stem": "$f(x) = \\dfrac{2x}{x^2 - 16}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the equations of the vertical asymptotes.",
       "sol": [
        {
         "p": "Factor the bottom and check that no factor cancels."
        },
        {
         "w": "$x^2 - 16 = (x - 4)(x + 4)$",
         "r": "Factor the denominator.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 4$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x = 4$ and $x = -4$",
         "r": "The numerator is not zero at either value.",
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
         "k": "$2x$ equals $\\pm 8$ there."
        }
       ],
       "ans": "$x = 4$ and $x = -4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\displaystyle\\lim_{x \\to 4^{-}} f(x)$ and $\\displaystyle\\lim_{x \\to 4^{+}} f(x)$.",
       "sol": [
        {
         "p": "Near $x = 4$ the top is about $8$, so the sign comes from the bottom."
        },
        {
         "f": "[[plot -10 10 -5 5 | fn 2*x/(x^2-16) ; -10 -4.21 | fn 2*x/(x^2-16) ; -3.8 3.8 | fn 2*x/(x^2-16) ; 4.21 10 | vd -4 | vd 4 | step 2 1]]",
         "c": "Look at the two sides of the line $x = 4$."
        },
        {
         "w": "Left limit: $-\\infty$, since $x^2 - 16 < 0$ just below $4$.",
         "r": "Test $x = 3.9$.",
         "m": "A1"
        },
        {
         "w": "Right limit: $\\infty$, since $x^2 - 16 > 0$ just above $4$.",
         "r": "Test $x = 4.1$.",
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
         "k": "Either side of the asymptote, $f(3.9) = -9.87$ and $f(4.1) = 10.12$."
        }
       ],
       "ans": "$-\\infty$ from the left, $\\infty$ from the right"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Even and odd multiplicity",
     "stem": "$g(x) = \\dfrac{x - 3}{(x + 2)^2(x - 1)}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the vertical asymptotes and the multiplicity of each denominator zero.",
       "sol": [
        {
         "p": "Read the denominator factor by factor."
        },
        {
         "w": "$x = -2$, multiplicity $2$",
         "r": "Read the squared factor.",
         "m": "A1"
        },
        {
         "w": "$x = 1$, multiplicity $1$",
         "r": "Read the single factor.",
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
         "k": "Neither zero makes $x - 3$ equal to $0$."
        }
       ],
       "ans": "$x = -2$ (multiplicity $2$) and $x = 1$ (multiplicity $1$)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $\\displaystyle\\lim_{x \\to -2} g(x)$.",
       "sol": [
        {
         "p": "The squared factor is positive on both sides, so decide the sign of the rest."
        },
        {
         "w": "Near $-2$: $x - 3 \\approx -5$ and $x - 1 \\approx -3$",
         "r": "Evaluate the factors that do not vanish.",
         "m": "M1"
        },
        {
         "f": "[[plot -5 0.6 -1 12 | fn (x-3)/((x+2)^2*(x-1)) ; -5 -2.367 | fn (x-3)/((x+2)^2*(x-1)) ; -1.616 0.6 | vd -2 | step 1 2]]",
         "c": "Both sides of $x = -2$ go the same way."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to -2} g(x) = \\infty$",
         "r": "A negative over a negative, divided by a small positive number, is large and positive.",
         "m": "A1",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           ""
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "k": "$g(-2.01)$ and $g(-1.99)$ are both large and positive."
        }
       ],
       "ans": "$\\infty$ from both sides"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $\\displaystyle\\lim_{x \\to 1^{-}} g(x)$ and $\\displaystyle\\lim_{x \\to 1^{+}} g(x)$.",
       "sol": [
        {
         "p": "At $x = 1$ the single factor changes sign, so the two sides differ."
        },
        {
         "f": "[[plot -0.5 5 -6 6 | fn (x-3)/((x+2)^2*(x-1)) ; -0.5 0.959 | fn (x-3)/((x+2)^2*(x-1)) ; 1.036 5 | vd 1 | step 1 2]]",
         "c": "The two sides of $x = 1$ go opposite ways."
        },
        {
         "w": "Left: $\\infty$",
         "r": "$x - 3 \\approx -2$, and $x - 1$ is a small negative number.",
         "m": "A1"
        },
        {
         "w": "Right: $-\\infty$",
         "r": "$x - 1$ is a small positive number.",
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
         "k": "$(x + 2)^2 = 9$ near $1$, which is positive."
        }
       ],
       "ans": "$\\infty$ from the left, $-\\infty$ from the right"
      }
     ],
     "marks": 6
    },
    {
     "id": "p1-p12-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Cancel before deciding",
     "stem": "$h(x) = \\dfrac{x^2 - 4}{x^2 - 5x + 6}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the vertical asymptotes of $h$ and justify your answer.",
       "sol": [
        {
         "p": "Factor both parts and see which factors cancel."
        },
        {
         "w": "$h(x) = \\dfrac{(x - 2)(x + 2)}{(x - 2)(x - 3)}$",
         "r": "Factor the top and the bottom.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$(x - 2)$ cancels, leaving $\\dfrac{x + 2}{x - 3}$",
         "r": "Cancel the common factor, keeping $x \\ne 2$.",
         "m": "M1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           ""
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "w": "Only $x = 3$, since $x = 2$ is a hole.",
         "r": "Read the remaining denominator.",
         "m": "R1",
         "rules": [
          [
           "Hole in a graph",
           "a factor that cancels leaves a hole where that factor is $0$",
           ""
          ]
         ],
         "y": "The original has no value there, but the simplified form agrees with it everywhere else."
        },
        {
         "k": "The simplified form at $2$ is $-4$, a finite value."
        }
       ],
       "ans": "$x = 3$ only"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the one-sided limits of $h$ at $x = 3$.",
       "sol": [
        {
         "p": "Use the simplified form, where the top is about $5$."
        },
        {
         "f": "[[plot -4 10 -10 12 | fn (x+2)/(x-3) ; -4 2.545 | fn (x+2)/(x-3) ; 3.455 10 | vd 3 | open 2,-4 | step 1 2]]",
         "c": "The open point is the hole. Look at the two sides of $x = 3$."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to 3^{-}} h(x) = -\\infty$",
         "r": "Just below $3$ the denominator is negative.",
         "m": "A1"
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to 3^{+}} h(x) = \\infty$",
         "r": "Just above $3$ it is positive.",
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
         "k": "Near the asymptote the output is already large, with $h(3.1) = 51$."
        }
       ],
       "ans": "$-\\infty$ from the left, $\\infty$ from the right"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p12-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Design a function",
     "stem": "A rational function $f$ has vertical asymptotes $x = -1$ and $x = 4$, its only zero is $x = 2$, and it has the horizontal asymptote $y = 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a possible expression for $f(x)$.",
       "sol": [
        {
         "p": "Build the denominator from the asymptotes, then choose a numerator with the right zero and degree."
        },
        {
         "w": "Denominator $(x + 1)(x - 4)$",
         "r": "Use one factor for each asymptote.",
         "m": "M1",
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
         "w": "Numerator $3(x - 2)^2$",
         "r": "A double zero at $2$ gives degree $2$ and leading coefficient $3$.",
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
         "w": "$f(x) = \\dfrac{3(x - 2)^2}{(x + 1)(x - 4)}$",
         "r": "Put them together.",
         "m": "A1"
        },
        {
         "k": "The leading terms give $\\dfrac{3x^2}{x^2} = 3$."
        }
       ],
       "ans": "$f(x) = \\dfrac{3(x - 2)^2}{(x + 1)(x - 4)}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For your function, find $\\displaystyle\\lim_{x \\to 4^{+}} f(x)$.",
       "sol": [
        {
         "p": "Decide the sign of every factor just to the right of $4$."
        },
        {
         "w": "Near $4$: top $3(2)^2 = 12 > 0$, $x + 1 > 0$, $x - 4$ small and positive",
         "r": "Test $x = 4.01$.",
         "m": "M1"
        },
        {
         "w": "$\\infty$",
         "r": "The quotient is large and positive.",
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
         "k": "$f(4.01)$ is large and positive."
        }
       ],
       "ans": "$\\infty$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Find the $y$-intercept of your function.",
       "sol": [
        {
         "p": "Put $x = 0$ into the expression."
        },
        {
         "w": "$f(0) = \\dfrac{12}{-4} = -3$",
         "r": "Substitute $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -10 13 -10 16 | fn 3*(x-2)^2/((x+1)*(x-4)) ; -10 -1.403 | fn 3*(x-2)^2/((x+1)*(x-4)) ; -0.563 3.793 | fn 3*(x-2)^2/((x+1)*(x-4)) ; 4.172 13 | vd -1 | vd 4 | ha 3 | pt 2,0 s (2, 0) | pt 0,-3 sw (0, −3) | step 2 2]]",
         "c": "The graph has every feature that was asked for."
        },
        {
         "k": "The graph is below the axis at $x = 0$."
        }
       ],
       "ans": "$-3$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Holes",
   "skills": "1.10",
   "topic": "Rational functions",
   "uses": [
    12
   ],
   "goal": "Find holes, give their coordinates with a limit, and tell them apart from vertical asymptotes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p13-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Where is the hole in the graph of $f(x) = \\dfrac{x^2 - 1}{x - 1}$?",
     "opts": [
      {
       "t": "$(-1, 0)$",
       "fb": "That is a zero of the function.",
       "ok": false,
       "y": "Confused the zero with the hole."
      },
      {
       "t": "$(1, 2)$",
       "fb": "Cancelling leaves $x + 1$, which is $2$ at $x = 1$.",
       "ok": true
      },
      {
       "t": "$(2, 1)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Swapped input and output."
      },
      {
       "t": "$(1, 0)$",
       "fb": "Substituting into the original gives $\\tfrac00$.",
       "ok": false,
       "y": "Put $1$ into the numerator only."
      }
     ],
     "sol": [
      {
       "p": "A factor that cancels marks a hole. The height comes from the simplified function."
      },
      {
       "w": "$\\dfrac{(x - 1)(x + 1)}{x - 1} = x + 1$ for $x \\ne 1$",
       "r": "Factor and cancel.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "f": "[[plot -4 4 -3 5 | fn x+1 | open 1,2 | guide 1,0 1,2 | guide 0,2 1,2]]",
       "c": "The graph is the line $y = x + 1$ with one point missing."
      },
      {
       "w": "At $x = 1$, $x + 1 = 2$, so the hole is $(1, 2)$",
       "r": "Use the simplified form for the height.",
       "rules": [
        [
         "Height of a hole",
         "the $y$-coordinate of a hole is the value of the simplified function there",
         ""
        ]
       ],
       "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
      },
      {
       "k": "The graph of $x + 1$ with one point removed."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p13-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$g(x) = \\dfrac{x - 2}{(x - 2)(x + 3)}$. Which describes the graph?",
     "opts": [
      {
       "t": "A hole at $x = 2$ and a vertical asymptote at $x = -3$",
       "fb": "The factor $x - 2$ cancels and $x + 3$ does not.",
       "ok": true
      },
      {
       "t": "Vertical asymptotes at $x = 2$ and $x = -3$",
       "fb": "A cancelled factor leaves a hole.",
       "ok": false,
       "y": "Treated every denominator zero as an asymptote."
      },
      {
       "t": "Holes at $x = 2$ and $x = -3$",
       "fb": "Only a factor that cancels gives a hole.",
       "ok": false,
       "y": "Treated every denominator zero as a hole."
      },
      {
       "t": "A hole at $x = -3$ and an asymptote at $x = 2$",
       "fb": "The two are swapped.",
       "ok": false,
       "y": "Swapped which factor cancels."
      }
     ],
     "sol": [
      {
       "p": "Sort each denominator zero by whether its factor cancels."
      },
      {
       "w": "$x - 2$ is on both top and bottom; $x + 3$ is only below",
       "r": "Compare the factors.",
       "rules": [
        [
         "Hole in a graph",
         "a factor that cancels leaves a hole where that factor is $0$",
         ""
        ]
       ],
       "y": "The original has no value there, but the simplified form agrees with it everywhere else."
      },
      {
       "f": "[[plot -8 6 -5 5 | fn 1/(x+3) ; -8 -3.203 | fn 1/(x+3) ; -2.797 6 | vd -3 | open 2,0.2 | tag 2,0.4 n hole | step 1 1]]",
       "c": "The factor that cancels leaves a hole. The factor that stays gives an asymptote."
      },
      {
       "k": "The simplified form is $\\dfrac{1}{x + 3}$, with a hole at $\\left(2, \\tfrac15\\right)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\displaystyle\\lim_{x \\to 5} \\dfrac{x^2 - 25}{x - 5}$?",
     "opts": [
      {
       "t": "$10$",
       "fb": "The simplified form is $x + 5$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "That is the input, not the limit.",
       "ok": false,
       "y": "Gave the value of $x$."
      },
      {
       "t": "$0$",
       "fb": "The top and bottom both tend to $0$, which does not give $0$.",
       "ok": false,
       "y": "Took $\\tfrac00$ to be $0$."
      },
      {
       "t": "It does not exist",
       "fb": "The values approach $10$ from both sides.",
       "ok": false,
       "y": "Decided that $\\tfrac00$ means there is no limit."
      }
     ],
     "sol": [
      {
       "p": "$\\tfrac00$ means that a common factor can be cancelled before taking the limit."
      },
      {
       "w": "$\\dfrac{(x - 5)(x + 5)}{x - 5} = x + 5$ for $x \\ne 5$",
       "r": "Factor and cancel.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 5$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "f": "[[plot -2 9 -2 14 | fn x+5 | open 5,10 | guide 5,0 5,10 | guide 0,10 5,10 | step 1 2]]",
       "c": "Both sides of the hole lead to the same height."
      },
      {
       "w": "$x + 5 \\to 10$",
       "r": "Let $x$ approach $5$."
      },
      {
       "k": "Close to the hole, $x = 5.001$ gives $10.001$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $h(x) = \\dfrac{(x - 3)(x + 1)}{(x - 3)(x - 5)}$ has a hole. What is its $y$-coordinate?",
     "opts": [
      {
       "t": "$-2$",
       "fb": "$\\dfrac{3 + 1}{3 - 5} = -2$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "Do not substitute into the original.",
       "ok": false,
       "y": "Took the $\\tfrac00$ form as $0$."
      },
      {
       "t": "$-\\dfrac15$",
       "fb": "That is $h(0)$.",
       "ok": false,
       "y": "Put $x = 0$ into the function."
      },
      {
       "t": "$2$",
       "fb": "The denominator is $3 - 5 = -2$.",
       "ok": false,
       "y": "Lost the sign of the denominator."
      }
     ],
     "sol": [
      {
       "p": "Cancel the common factor first, then substitute the input of the hole."
      },
      {
       "w": "$h(x) = \\dfrac{x + 1}{x - 5}$ for $x \\ne 3$",
       "r": "Cancel $x - 3$.",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         ""
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "f": "[[plot -6 14 -8 10 | fn (x+1)/(x-5) ; -6 4.33 | fn (x+1)/(x-5) ; 5.67 14 | vd 5 | open 3,-2 | tag 3,-2 w (3, ?) | step 2 2]]",
       "c": "Put $x = 3$ into the simplified rule."
      },
      {
       "w": "$\\dfrac{4}{-2} = -2$",
       "r": "Substitute $x = 3$.",
       "rules": [
        [
         "Height of a hole",
         "the $y$-coordinate of a hole is the value of the simplified function there",
         ""
        ]
       ],
       "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
      },
      {
       "k": "Near the break the value $h(3.01) \\approx -2.015$ approaches the hole."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p13-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "The graph of $k$ is a straight line with one open circle, as shown. Which could be $k(x)$?\n\n[[plot -5 5 -3 7 | fn x+2 ; -5 5 | open 1,3]]",
     "opts": [
      {
       "t": "$\\dfrac{x + 2}{x - 1}$",
       "fb": "That has a vertical asymptote.",
       "ok": false,
       "y": "Put the excluded value in the bottom only."
      },
      {
       "t": "$\\dfrac{(x + 1)(x + 2)}{x + 1}$",
       "fb": "Its hole is at $x = -1$.",
       "ok": false,
       "y": "Matched the line but put the hole at the wrong place."
      },
      {
       "t": "$\\dfrac{(x - 1)(x + 2)}{x - 1}$",
       "fb": "It equals $x + 2$ except at $x = 1$.",
       "ok": true
      },
      {
       "t": "$x + 2$",
       "fb": "It has no hole.",
       "ok": false,
       "y": "Ignored the open circle."
      }
     ],
     "sol": [
      {
       "p": "The line gives the simplified function and the open circle gives the cancelled factor."
      },
      {
       "w": "Line $y = x + 2$, missing point at $x = 1$",
       "r": "Read both from the graph.",
       "rules": [
        [
         "Hole in a graph",
         "a factor that cancels leaves a hole where that factor is $0$",
         ""
        ]
       ],
       "y": "The original has no value there, but the simplified form agrees with it everywhere else."
      },
      {
       "k": "At $x = 1$ the chosen function is $\\tfrac00$, so it is not defined."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Simplify and locate",
     "stem": "$f(x) = \\dfrac{x^2 - 9}{x - 3}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $f(x)$ and state its domain.",
       "sol": [
        {
         "p": "Factor the top, cancel, and keep the excluded value."
        },
        {
         "w": "$\\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$",
         "r": "Factor and cancel.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "Domain: all real $x$ except $3$",
         "r": "The original bottom is $0$ at $3$.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           ""
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "The line and the graph agree at the start, both giving $3$ at $x = 0$."
        }
       ],
       "ans": "$f(x) = x + 3$ for $x \\ne 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the coordinates of the hole.",
       "sol": [
        {
         "p": "The height of the hole is the value the graph approaches."
        },
        {
         "f": "[[plot -4 7 -2 10 | fn x+3 | open 3,6 | guide 3,0 3,6 | guide 0,6 3,6 | step 1 2]]",
         "c": "The graph is the line $y = x + 3$ with one point missing."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to 3} f(x) = 3 + 3 = 6$",
         "r": "Substitute into the simplified form.",
         "m": "M1",
         "rules": [
          [
           "Height of a hole",
           "the $y$-coordinate of a hole is the value of the simplified function there",
           ""
          ]
         ],
         "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
        },
        {
         "w": "$(3, 6)$",
         "r": "Write the point.",
         "m": "A1"
        },
        {
         "k": "An input just past the hole, $3.001$, gives $6.001$, close to the height found."
        }
       ],
       "ans": "$(3, 6)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Hole and asymptotes",
     "stem": "$g(x) = \\dfrac{x^2 - x - 6}{x^2 - 4x + 3}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the coordinates of the hole, using a limit.",
       "sol": [
        {
         "p": "Factor both parts, find the common factor, then take the limit of what is left."
        },
        {
         "w": "$g(x) = \\dfrac{(x - 3)(x + 2)}{(x - 3)(x - 1)}$",
         "r": "Factor the top and bottom.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -3$, $q = 2$ on top"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to 3} g(x) = \\dfrac{3 + 2}{3 - 1} = \\dfrac52$",
         "r": "Cancel $x - 3$ and substitute.",
         "m": "M1",
         "rules": [
          [
           "Height of a hole",
           "the $y$-coordinate of a hole is the value of the simplified function there",
           ""
          ]
         ],
         "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
        },
        {
         "w": "Hole at $\\left(3, \\dfrac52\\right)$",
         "r": "Write the point.",
         "m": "A1"
        },
        {
         "k": "The output at $3.001$ is close to $2.4992$, just under the limit."
        }
       ],
       "ans": "$\\left(3, \\frac52\\right)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the equations of the vertical and horizontal asymptotes.",
       "sol": [
        {
         "p": "Use the simplified function for the asymptotes."
        },
        {
         "w": "$x = 1$",
         "r": "The factor $x - 1$ does not cancel.",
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
         "w": "$y = 1$",
         "r": "Both degrees are equal with leading coefficients $1$.",
         "m": "A1",
         "rules": [
          [
           "End behavior of a rational function",
           "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
           "equal degrees"
          ]
         ],
         "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
        },
        {
         "f": "[[plot -6 9 -8 10 | fn (x+2)/(x-1) ; -6 0.663 | fn (x+2)/(x-1) ; 1.338 9 | vd 1 | ha 1 | open 3,2.5 | tag 3,2.7 ne hole | step 1 2]]",
         "c": "The graph has one hole and two asymptotes."
        },
        {
         "k": "Out at $x = 1000$ the graph has settled to about $1.003$."
        }
       ],
       "ans": "$x = 1$ and $y = 1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p13-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Between two integers",
     "stem": "$h(x) = \\dfrac{(x - 3)(x^2 + 4)}{(x - 3)(x + 4)}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The graph of $h$ has a hole at $(c, L)$. Find $c$ and $L$, and name consecutive integers $p$ and $q$ with $p < L < q$.",
       "sol": [
        {
         "p": "The cancelled factor gives $c$. The simplified function gives $L$."
        },
        {
         "w": "$c = 3$, because $x - 3$ cancels",
         "r": "Identify the common factor.",
         "m": "A1",
         "rules": [
          [
           "Hole in a graph",
           "a factor that cancels leaves a hole where that factor is $0$",
           ""
          ]
         ],
         "y": "The original has no value there, but the simplified form agrees with it everywhere else."
        },
        {
         "w": "$L = \\dfrac{3^2 + 4}{3 + 4} = \\dfrac{13}{7}$",
         "r": "Substitute into the simplified function.",
         "m": "M1",
         "rules": [
          [
           "Height of a hole",
           "the $y$-coordinate of a hole is the value of the simplified function there",
           ""
          ]
         ],
         "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
        },
        {
         "w": "$p = 1$ and $q = 2$, since $7 < 13 < 14$",
         "r": "Compare $13$ with multiples of $7$.",
         "m": "R1"
        },
        {
         "f": "[[plot -2 7 -1 5 | fn (x^2+4)/(x+4) | open 3,1.857 | ha 1 | ha 2 | tag 3,1.8 se (c, L)]]",
         "c": "The hole is between the heights $1$ and $2$."
        },
        {
         "k": "The exact height $\\dfrac{13}{7}$ is roughly $1.857$."
        }
       ],
       "ans": "$c = 3$, $L = \\frac{13}{7}$, $p = 1$, $q = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the graph of $h$ have a horizontal or a slant asymptote? Give the slope of any asymptote.",
       "sol": [
        {
         "p": "Compare the degrees after cancelling."
        },
        {
         "w": "The simplified top has degree $2$ and the bottom degree $1$.",
         "r": "Compare degrees.",
         "m": "M1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "w": "A slant asymptote with slope $1$, and no horizontal asymptote",
         "r": "Dividing gives $x - 4 + \\dfrac{20}{x + 4}$.",
         "m": "A1"
        },
        {
         "k": "Expanding $(x + 4)(x - 4) + 20$ recovers the numerator $x^2 + 4$."
        }
       ],
       "ans": "Slant asymptote of slope $1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p13-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Force a hole",
     "stem": "$k(x) = \\dfrac{x^2 + ax - 8}{x - 2}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the value of $a$ for which the graph of $k$ has a hole, and give its coordinates.",
       "sol": [
        {
         "p": "A hole needs the top to be $0$ where the bottom is $0$."
        },
        {
         "w": "$2^2 + 2a - 8 = 0$",
         "r": "Set the numerator equal to zero at $x = 2$.",
         "m": "M1",
         "rules": [
          [
           "Hole in a graph",
           "a factor that cancels leaves a hole where that factor is $0$",
           ""
          ]
         ],
         "y": "The original has no value there, but the simplified form agrees with it everywhere else."
        },
        {
         "w": "$a = 2$",
         "r": "Solve the linear equation.",
         "m": "A1"
        },
        {
         "w": "Hole at $(2, 6)$, because $k(x) = x + 4$ for $x \\ne 2$",
         "r": "Factor as $(x - 2)(x + 4)$ and substitute $2$.",
         "m": "A1",
         "rules": [
          [
           "Height of a hole",
           "the $y$-coordinate of a hole is the value of the simplified function there",
           ""
          ]
         ],
         "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
        },
        {
         "f": "[[plot -6 5 -3 9 | fn x+4 | open 2,6 | tag 2,6 nw (2, 6) | step 1 2]]",
         "c": "With $a = 2$ the graph is a line with a hole."
        },
        {
         "k": "A nearby output, $k(2.01) = 6.01$, is close to the hole height."
        }
       ],
       "ans": "$a = 2$, hole $(2, 6)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "When $a = 0$, describe the behavior of $k$ near $x = 2$.",
       "sol": [
        {
         "p": "Now the top is not zero at $2$, so there is an asymptote. Find the sign on each side."
        },
        {
         "f": "[[plot -5 9 -12 16 | fn (x^2-8)/(x-2) ; -5 1.671 | fn (x^2-8)/(x-2) ; 2.252 9 | vd 2 | step 1 4]]",
         "c": "With $a = 0$ nothing cancels, so the graph breaks at $x = 2$."
        },
        {
         "w": "Top: $4 - 8 = -4 \\ne 0$, so $x = 2$ is a vertical asymptote",
         "r": "Evaluate the top at $2$.",
         "m": "M1",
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
         "w": "$\\displaystyle\\lim_{x \\to 2^{-}} k(x) = \\infty$",
         "r": "A negative over a small negative.",
         "m": "A1"
        },
        {
         "w": "$\\displaystyle\\lim_{x \\to 2^{+}} k(x) = -\\infty$",
         "r": "A negative over a small positive.",
         "m": "A1"
        },
        {
         "k": "Close to the break the outputs are huge: $k(1.99) \\approx 404$, $k(2.01) \\approx -396$."
        }
       ],
       "ans": "Asymptote $x = 2$: up on the left, down on the right"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Equivalent forms, long division and the binomial theorem",
   "skills": "1.11",
   "topic": "Rewriting expressions",
   "uses": [
    13
   ],
   "goal": "Choose the form that shows a feature, divide polynomials, and expand powers of a binomial.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p14-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which form of a polynomial shows its zeros most directly?",
     "opts": [
      {
       "t": "The degree",
       "fb": "The degree counts zeros but does not give them.",
       "ok": false,
       "y": "Confused the number of zeros with their values."
      },
      {
       "t": "Standard form",
       "fb": "It shows the leading term, not the zeros.",
       "ok": false,
       "y": "Chose the form that shows end behavior."
      },
      {
       "t": "A table of values",
       "fb": "It may miss zeros between entries.",
       "ok": false,
       "y": "Took a sample of values to show all zeros."
      },
      {
       "t": "Factored form",
       "fb": "Each factor gives a zero.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think about what information each form lets you read without extra work."
      },
      {
       "w": "Factored form shows zeros through $(x - r)$",
       "r": "Read one zero per factor.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         ""
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "k": "$(x - 2)(x + 5)$ shows $2$ and $-5$ at once."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p14-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the quotient when $x^3 + 2x^2 - 5x - 6$ is divided by $x - 2$?",
     "opts": [
      {
       "t": "$x^2 + 4x + 3$",
       "fb": "Synthetic division gives $1, 4, 3$ with remainder $0$.",
       "ok": true
      },
      {
       "t": "$x^2 + 3$",
       "fb": "The coefficients are $1, 4, 3$.",
       "ok": false,
       "y": "Added the wrong column."
      },
      {
       "t": "$x^2 - 3$",
       "fb": "The middle term is missing.",
       "ok": false,
       "y": "Divided term by term without carrying the values."
      },
      {
       "t": "$x^2 + 4x - 3$",
       "fb": "The last coefficient is $3$.",
       "ok": false,
       "y": "Made a sign slip in the last step."
      }
     ],
     "sol": [
      {
       "p": "Divide by $x - 2$ with the matching zero $2$."
      },
      {
       "w": "Coefficients $1, 2, -5, -6$ with $r = 2$ give $1, 4, 3, 0$",
       "r": "Bring down, multiply by $2$ and add, column by column.",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = 2$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "k": "Long division is undone by expanding $(x - 2)(x^2 + 4x + 3)$, which returns the cubic."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p14-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the coefficient of $x^2$ in the expansion of $(x + 2)^4$?",
     "opts": [
      {
       "t": "$24$",
       "fb": "$\\dbinom42 x^2 \\cdot 2^2 = 6 \\cdot 4 x^2$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "The coefficient is $6$, not $3$.",
       "ok": false,
       "y": "Used a wrong row of Pascal's triangle."
      },
      {
       "t": "$6$",
       "fb": "The power of $2$ is missing.",
       "ok": false,
       "y": "Gave only the binomial coefficient."
      },
      {
       "t": "$4$",
       "fb": "That is $2^2$.",
       "ok": false,
       "y": "Gave the power of $2$ without the coefficient."
      }
     ],
     "sol": [
      {
       "p": "The $x^2$ term takes $x$ from two brackets and $2$ from the other two."
      },
      {
       "f": "[[geo auto 260 170 | poly -0.55,-0.4 0.55,-0.4 0.55,0.4 -0.55,0.4 | name 0,4 1 | name -1,3 1 | name 1,3 1 | name -2,2 1 | name 0,2 2 | name 2,2 1 | name -3,1 1 | name -1,1 3 | name 1,1 3 | name 3,1 1 | name -4,0 1 | name -2,0 4 | name 0,0 6 | name 2,0 4 | name 4,0 1]]",
       "c": "Row $4$ starts with $x^4$, so the third entry goes with $x^2$."
      },
      {
       "w": "$\\dbinom42 x^2 (2)^2 = 24x^2$",
       "r": "Write the term with $x^2$.",
       "rules": [
        [
         "Binomial theorem",
         "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
         "$a = x$, $b = 2$, $n = 4$, $r = 2$"
        ]
       ],
       "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
      },
      {
       "k": "The full row is $1, 4, 6, 4, 1$, and $6 \\times 4 = 24$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p14-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the remainder when $x^3 - 4x + 7$ is divided by $x + 2$?",
     "opts": [
      {
       "t": "$0$",
       "fb": "$x + 2$ is not a factor.",
       "ok": false,
       "y": "Assumed that the division is exact."
      },
      {
       "t": "$3$",
       "fb": "The substitution is at $-2$, not $2$.",
       "ok": false,
       "y": "Used $r = 2$ instead of $-2$."
      },
      {
       "t": "$7$",
       "fb": "$(-2)^3 - 4(-2) + 7 = 7$.",
       "ok": true
      },
      {
       "t": "$-9$",
       "fb": "That is $P(-2)$ with the wrong sign on $-4x$.",
       "ok": false,
       "y": "Lost the sign when substituting."
      }
     ],
     "sol": [
      {
       "p": "The remainder theorem finds the remainder without dividing."
      },
      {
       "w": "$P(-2) = -8 + 8 + 7 = 7$",
       "r": "Substitute $-2$.",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = -2$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "k": "Dividing gives $x^2 - 2x$ with remainder $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p14-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "What is the third term, in descending powers of $x$, of $(3x - y)^4$?",
     "opts": [
      {
       "t": "$6x^2y^2$",
       "fb": "The $3$ is squared too.",
       "ok": false,
       "y": "Left the coefficient $3$ out of the power."
      },
      {
       "t": "$-54x^2y^2$",
       "fb": "An even power of $-y$ is positive.",
       "ok": false,
       "y": "Kept the minus sign on an even power."
      },
      {
       "t": "$-108x^3y$",
       "fb": "That is the second term.",
       "ok": false,
       "y": "Took the term with the wrong value of $r$."
      },
      {
       "t": "$54x^2y^2$",
       "fb": "$\\dbinom42 (3x)^2 (-y)^2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The third term has $r = 2$, because counting starts at $r = 0$."
      },
      {
       "w": "$\\dbinom42 (3x)^2(-y)^2 = 54x^2y^2$",
       "r": "Substitute $r = 2$.",
       "rules": [
        [
         "Binomial theorem",
         "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
         "$a = 3x$, $b = -y$, $n = 4$"
        ]
       ],
       "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
      },
      {
       "k": "The first term is $81x^4$ and the second $-108x^3y$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand $(x + 3)^4$.",
       "sol": [
        {
         "p": "Use row $4$ of Pascal's triangle with the powers of $x$ going down and the powers of $3$ going up."
        },
        {
         "f": "[[geo auto 260 170 | poly -4.55,-0.4 -3.45,-0.4 -3.45,0.4 -4.55,0.4 | poly -2.55,-0.4 -1.45,-0.4 -1.45,0.4 -2.55,0.4 | poly -0.55,-0.4 0.55,-0.4 0.55,0.4 -0.55,0.4 | poly 1.45,-0.4 2.55,-0.4 2.55,0.4 1.45,0.4 | poly 3.45,-0.4 4.55,-0.4 4.55,0.4 3.45,0.4 | name 0,4 1 | name -1,3 1 | name 1,3 1 | name -2,2 1 | name 0,2 2 | name 2,2 1 | name -3,1 1 | name -1,1 3 | name 1,1 3 | name 3,1 1 | name -4,0 1 | name -2,0 4 | name 0,0 6 | name 2,0 4 | name 4,0 1]]",
         "c": "Row $4$ gives the coefficients."
        },
        {
         "w": "Coefficients: $1, 4, 6, 4, 1$",
         "r": "Read row $4$ of the triangle.",
         "m": "M1",
         "rules": [
          [
           "Pascal's triangle",
           "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
           "$n = 4$"
          ]
         ],
         "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
        },
        {
         "w": "$x^4 + 4(3)x^3 + 6(9)x^2 + 4(27)x + 81$",
         "r": "Attach the powers of $3$.",
         "m": "M1",
         "rules": [
          [
           "Binomial theorem",
           "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
        },
        {
         "w": "$x^4 + 12x^3 + 54x^2 + 108x + 81$",
         "r": "Multiply out each term.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ the sum is $256 = 4^4$."
        }
       ],
       "ans": "$x^4 + 12x^3 + 54x^2 + 108x + 81$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the value of the sum of all the coefficients.",
       "sol": [
        {
         "p": "Substituting $1$ adds the coefficients."
        },
        {
         "w": "$(1 + 3)^4 = 256$",
         "r": "Put $x = 1$.",
         "m": "A1",
         "rules": [
          [
           "Sum of the coefficients",
           "substitute $x = 1$ into the polynomial",
           ""
          ]
         ],
         "y": "Every power of $1$ is $1$, so only the coefficients are left to add."
        },
        {
         "k": "The terms $1, 12, 54, 108, 81$ add to $256 = 4^4$."
        }
       ],
       "ans": "$256$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Long division",
     "stem": "$P(x) = 2x^3 - 3x^2 + 4x - 5$ and $D(x) = x^2 + 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Divide $P(x)$ by $D(x)$ to find the quotient and remainder.",
       "sol": [
        {
         "p": "The divisor is quadratic, so use long division."
        },
        {
         "w": "$2x \\cdot (x^2 + 2) = 2x^3 + 4x$, subtract to get $-3x^2 - 5$",
         "r": "Divide the leading terms first.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           ""
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$-3 \\cdot (x^2 + 2) = -3x^2 - 6$, subtract to get $1$",
         "r": "Repeat with $-3$.",
         "m": "M1"
        },
        {
         "w": "Quotient $2x - 3$, remainder $1$",
         "r": "Read the results.",
         "m": "A1"
        },
        {
         "k": "Rebuilding $(x^2 + 2)(2x - 3) + 1$ gives the original polynomial."
        }
       ],
       "ans": "Quotient $2x - 3$, remainder $1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\dfrac{P(x)}{D(x)}$ as quotient plus a fraction, and state the slant asymptote.",
       "sol": [
        {
         "p": "Use the division statement."
        },
        {
         "w": "$\\dfrac{P(x)}{D(x)} = 2x - 3 + \\dfrac{1}{x^2 + 2}$",
         "r": "Divide the division statement by $D(x)$.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           ""
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$y = 2x - 3$",
         "r": "The fraction fades to $0$.",
         "m": "A1",
         "rules": [
          [
           "Slant asymptote",
           "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
           ""
          ]
         ],
         "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
        },
        {
         "f": "[[plot -4 5 -9 8 | fn (2*x^3-3*x^2+4*x-5)/(x^2+2) | dash 2,-3]]",
         "c": "The graph gets close to the dashed line $y = 2x - 3$."
        },
        {
         "k": "At $x = 100$ the fraction is about $0.0001$."
        }
       ],
       "ans": "$2x - 3 + \\dfrac{1}{x^2 + 2}$, asymptote $y = 2x - 3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p14-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Binomial terms",
     "stem": "Consider $(2x - 3)^5$ and $(1 - 2x)^4$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the term containing $x^3$ in $(2x - 3)^5$.",
       "sol": [
        {
         "p": "Find which $r$ gives the power $x^3$."
        },
        {
         "w": "$x^3$ needs $5 - r = 3$, so $r = 2$",
         "r": "Match the power of $x$.",
         "m": "M1",
         "rules": [
          [
           "Binomial theorem",
           "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
           "$a = 2x$, $b = -3$, $n = 5$"
          ]
         ],
         "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
        },
        {
         "f": "[[geo auto 280 190 | poly -1.55,-0.4 -0.45,-0.4 -0.45,0.4 -1.55,0.4 | name 0,5 1 | name -1,4 1 | name 1,4 1 | name -2,3 1 | name 0,3 2 | name 2,3 1 | name -3,2 1 | name -1,2 3 | name 1,2 3 | name 3,2 1 | name -4,1 1 | name -2,1 4 | name 0,1 6 | name 2,1 4 | name 4,1 1 | name -5,0 1 | name -3,0 5 | name -1,0 10 | name 1,0 10 | name 3,0 5 | name 5,0 1]]",
         "c": "The third entry of row $5$ goes with $r = 2$."
        },
        {
         "w": "$\\dbinom52 (2x)^3(-3)^2 = 10 \\cdot 8x^3 \\cdot 9$",
         "r": "Substitute into the term.",
         "m": "M1"
        },
        {
         "w": "$720x^3$",
         "r": "Multiply the numbers.",
         "m": "A1"
        },
        {
         "k": "$(-3)^2$ is positive, so the term is positive."
        }
       ],
       "ans": "$720x^3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Expand $(1 - 2x)^4$.",
       "sol": [
        {
         "p": "Use row $4$ with $a = 1$ and $b = -2x$."
        },
        {
         "w": "$1 + 4(-2x) + 6(4x^2) + 4(-8x^3) + 16x^4$",
         "r": "Apply each power of $-2x$.",
         "m": "M1",
         "rules": [
          [
           "Binomial theorem",
           "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
           "$a = 1$, $b = -2x$"
          ]
         ],
         "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
        },
        {
         "w": "$1 - 8x + 24x^2 - 32x^3 + 16x^4$",
         "r": "Multiply out.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ both the expansion and $(-1)^4$ give $1$."
        }
       ],
       "ans": "$1 - 8x + 24x^2 - 32x^3 + 16x^4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p14-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown constant",
     "stem": "In the expansion of $(x + k)^6$, where $k > 0$, the coefficient of $x^4$ is $135$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the value of $k$.",
       "sol": [
        {
         "p": "Write the $x^4$ term with $k$ in it and match the coefficient."
        },
        {
         "f": "[[geo auto 300 210 | poly -2.55,-0.4 -1.45,-0.4 -1.45,0.4 -2.55,0.4 | name 0,6 1 | name -1,5 1 | name 1,5 1 | name -2,4 1 | name 0,4 2 | name 2,4 1 | name -3,3 1 | name -1,3 3 | name 1,3 3 | name 3,3 1 | name -4,2 1 | name -2,2 4 | name 0,2 6 | name 2,2 4 | name 4,2 1 | name -5,1 1 | name -3,1 5 | name -1,1 10 | name 1,1 10 | name 3,1 5 | name 5,1 1 | name -6,0 1 | name -4,0 6 | name -2,0 15 | name 0,0 20 | name 2,0 15 | name 4,0 6 | name 6,0 1]]",
         "c": "The third entry of row $6$ goes with $r = 2$."
        },
        {
         "w": "$x^4$ needs $r = 2$: $\\dbinom62 x^4 k^2 = 15k^2x^4$",
         "r": "Write the term.",
         "m": "M1",
         "rules": [
          [
           "Binomial theorem",
           "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
           "$a = x$, $b = k$, $n = 6$, $r = 2$"
          ]
         ],
         "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
        },
        {
         "w": "$15k^2 = 135$",
         "r": "Set the coefficient equal to $135$.",
         "m": "M1"
        },
        {
         "w": "$k = 3$",
         "r": "Divide by $15$ and take the positive root.",
         "m": "A1"
        },
        {
         "k": "The product of the two numbers in that term is $15 \\times 9 = 135$."
        }
       ],
       "ans": "$k = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the coefficient of $x^3$.",
       "sol": [
        {
         "p": "Use the value of $k$ and the term with $r = 3$."
        },
        {
         "w": "$\\dbinom63 x^3 (3)^3 = 20 \\cdot 27 x^3$",
         "r": "Write the term with $r = 3$.",
         "m": "M1",
         "rules": [
          [
           "Binomial theorem",
           "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
           "$b = 3$, $r = 3$"
          ]
         ],
         "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
        },
        {
         "w": "$540$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "The expansion of $(x + 3)^6$ has $540x^3$."
        }
       ],
       "ans": "$540$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p14-f5",
     "type": "frq",
     "level": "Advanced",
     "title": "A variable in both parts",
     "stem": "Consider the expansion of $\\left(2x^2 - \\dfrac1x\\right)^7$, where $x \\ne 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the term that contains $x^5$.",
       "sol": [
        {
         "p": "Both parts of the bracket hold a power of $x$, so $r$ cannot be read straight off. Write the general term and collect its powers of $x$ first."
        },
        {
         "w": "$\\dbinom7r(2x^2)^{7 - r}\\left(-\\dfrac1x\\right)^r$",
         "r": "Write the general term. Let $r$ count how many brackets give $-\\dfrac1x$.",
         "m": "M1",
         "rules": [
          [
           "Binomial theorem",
           "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
           "$a = 2x^2$, $b = -\\dfrac1x$, $n = 7$"
          ]
         ],
         "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
        },
        {
         "w": "$x^{2(7 - r)} \\cdot x^{-r} = x^{14 - 3r}$",
         "r": "Collect the powers of $x$ only.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "the exponents are $14 - 2r$ and $-r$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$14 - 3r = 5$, so $r = 3$",
         "r": "Match the exponent with the one asked for.",
         "m": "M1"
        },
        {
         "w": "$\\dbinom73(2x^2)^4\\left(-\\dfrac1x\\right)^3 = 35 \\cdot 16x^8 \\cdot \\left(-\\dfrac{1}{x^3}\\right) = -560x^5$",
         "r": "Put $r = 3$ into the general term.",
         "m": "A1",
         "rules": [
          [
           "Combinations",
           "$\\dbinom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$",
           "$n = 7$, $r = 3$"
          ]
         ],
         "y": "$\\dfrac{n!}{(n - r)!}$ counts ordered choices. Each group of $r$ was counted $r!$ times, so divide by $r!$."
        },
        {
         "k": "The sign fits: three factors of $-\\dfrac1x$ make a negative term."
        },
        {
         "n": "The $2$ is raised to the power $4$ along with $x^2$. Writing $2x^8$ loses a factor of $8$."
        }
       ],
       "ans": "$-560x^5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the expansion have a constant term? Explain.",
       "sol": [
        {
         "p": "A constant term has $x^0$. See whether any whole number $r$ makes the exponent $0$."
        },
        {
         "w": "$14 - 3r = 0$ gives $r = \\dfrac{14}{3}$",
         "r": "Set the exponent equal to zero.",
         "m": "M1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           ""
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
        },
        {
         "w": "No, because $r$ must be a whole number from $0$ to $7$",
         "r": "Compare with the values that $r$ can take.",
         "m": "R1"
        },
        {
         "k": "The exponents that do appear are $14, 11, 8, 5, 2, -1, -4, -7$, and $0$ is not one of them."
        }
       ],
       "ans": "No: $r = \\dfrac{14}{3}$ is not a whole number"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 15,
   "title": "Transformations of functions",
   "skills": "1.12",
   "topic": "Transformations",
   "uses": [
    14
   ],
   "goal": "Apply translations, dilations and reflections to graphs, tables, domains, ranges and asymptotes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p15-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "The point $(1, 5)$ is on the graph of $f$. Which point is on the graph of $g(x) = f(x - 3) + 2$?",
     "opts": [
      {
       "t": "$(4, 3)$",
       "fb": "The outside $+2$ moves up.",
       "ok": false,
       "y": "Subtracted the outside constant."
      },
      {
       "t": "$(4, 7)$",
       "fb": "The graph moves $3$ right and $2$ up.",
       "ok": true
      },
      {
       "t": "$(-2, 3)$",
       "fb": "Both moves are reversed.",
       "ok": false,
       "y": "Reversed both shifts."
      },
      {
       "t": "$(-2, 7)$",
       "fb": "Inside the bracket the shift is opposite to the sign.",
       "ok": false,
       "y": "Moved left for $x - 3$."
      }
     ],
     "sol": [
      {
       "p": "An inside change acts on the input, in the opposite direction. An outside change acts on the output."
      },
      {
       "f": "[[plot -1 7 -1 9 | grid | pt 1,5 w (1, 5) | pt 4,7 e (?, ?) | arr 1,5 4,5 | arr 4,5 4,7 | tag 2.5,5 s 3 right | tag 4,5.9 e 2 up]]",
       "c": "The point moves $3$ right and $2$ up."
      },
      {
       "w": "Input: $x - 3 = 1$, so $x = 4$. Output: $5 + 2 = 7$.",
       "r": "Solve for the new input, then change the output.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "right $3$, up $2$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "Tracing the point through, $g(4) = f(1) + 2 = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p15-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How does the graph of $y = f(2x)$ compare with the graph of $y = f(x)$?",
     "opts": [
      {
       "t": "It is squeezed horizontally by the factor $\\dfrac12$",
       "fb": "Each input is reached twice as soon.",
       "ok": true
      },
      {
       "t": "It moves $2$ to the left",
       "fb": "That is a shift.",
       "ok": false,
       "y": "Confused a dilation with a translation."
      },
      {
       "t": "It is stretched horizontally by the factor $2$",
       "fb": "A factor inside works the opposite way.",
       "ok": false,
       "y": "Treated an inside factor like an outside one."
      },
      {
       "t": "It is stretched vertically by the factor $2$",
       "fb": "That would be $2f(x)$.",
       "ok": false,
       "y": "Moved the factor to the output."
      }
     ],
     "sol": [
      {
       "p": "A factor on $x$ changes how fast the inputs are used up."
      },
      {
       "f": "[[plot -1 7 -1 5 | fn 4-(x-3)^2*4/9 ; 0 6 | fd 4-(2*x-3)^2*4/9 ; 0 3 | pt 6,0 ne 6 | pt 3,0 s 3]]",
       "c": "One example. Solid: $y = f(x)$. Dashed: $y = f(2x)$, which is half as wide."
      },
      {
       "w": "$f(2x)$ at $x = 3$ uses the old value at $6$",
       "r": "Compare the inputs.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$b = 2$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "The point $(6, f(6))$ moves to $(3, f(6))$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p15-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f$ has domain $[0, 6]$. What is the domain of $g(x) = f(x + 2)$?",
     "opts": [
      {
       "t": "$[0, 4]$",
       "fb": "Both ends move.",
       "ok": false,
       "y": "Changed only the right end."
      },
      {
       "t": "$[-2, 4]$",
       "fb": "The input $x + 2$ must lie in $[0, 6]$.",
       "ok": true
      },
      {
       "t": "$[2, 8]$",
       "fb": "$x + 2$ moves the graph to the left.",
       "ok": false,
       "y": "Added $2$ to the domain endpoints."
      },
      {
       "t": "$[0, 6]$",
       "fb": "The graph has moved.",
       "ok": false,
       "y": "Thought a shift inside leaves the domain unchanged."
      }
     ],
     "sol": [
      {
       "p": "The new input has to give an allowed value inside $f$."
      },
      {
       "w": "$0 \\le x + 2 \\le 6$",
       "r": "Require the inside to be in the domain of $f$.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         ""
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$-2 \\le x \\le 4$",
       "r": "Subtract $2$ throughout."
      },
      {
       "f": "[[plot -3 7 -1 4 | fn 1+x*(6-x)/4.5 ; 0 6 | fd 1+(x+2)*(4-x)/4.5 ; -2 4 | dots 0,1 6,1 -2,1 4,1]]",
       "c": "One example. The whole graph moves $2$ to the left, and so does the domain."
      },
      {
       "k": "$g(-2) = f(0)$ is defined, but $g(-3) = f(-1)$ is not."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p15-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$f$ has a vertical asymptote $x = 1$ and a horizontal asymptote $y = 2$. What are the asymptotes of $g(x) = 3f(x) - 1$?",
     "opts": [
      {
       "t": "$x = 1$ and $y = 5$",
       "fb": "Only the output is changed: $3 \\times 2 - 1 = 5$.",
       "ok": true
      },
      {
       "t": "$x = 1$ and $y = 2$",
       "fb": "The output is stretched and moved.",
       "ok": false,
       "y": "Ignored the transformation."
      },
      {
       "t": "$x = 1$ and $y = 6$",
       "fb": "The $-1$ also applies.",
       "ok": false,
       "y": "Stretched but did not shift."
      },
      {
       "t": "$x = 3$ and $y = 5$",
       "fb": "The factor $3$ does not act on $x$.",
       "ok": false,
       "y": "Applied an outside change to the input."
      }
     ],
     "sol": [
      {
       "p": "Vertical changes affect only the $y$-values."
      },
      {
       "w": "Input unchanged, so $x = 1$ stays",
       "r": "Look for inside changes."
      },
      {
       "f": "[[plot -6 8 -8 16 | fn 1/(x-1)+2 ; -6 0.895 | fn 1/(x-1)+2 ; 1.077 8 | vd 1 | ha 2 | ha 5 | arr 6,2.4 6,4.6 | step 1 4]]",
       "c": "One example of $f$. The horizontal asymptote moves. The vertical one stays."
      },
      {
       "w": "$y = 3(2) - 1 = 5$",
       "r": "Apply the outside changes to the horizontal asymptote.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$a = 3$, $k = -1$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "Far out, $f$ is near $2$, so $g$ is near $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p15-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "$f$ has a zero at $x = 4$. At which value of $x$ does $g(x) = 5f\\!\\left(\\dfrac x2\\right)$ have a zero?",
     "opts": [
      {
       "t": "$x = 2$",
       "fb": "The factor inside works the opposite way.",
       "ok": false,
       "y": "Multiplied the zero by $\\tfrac12$."
      },
      {
       "t": "$x = 20$",
       "fb": "The outside $5$ does not move zeros.",
       "ok": false,
       "y": "Applied the output factor to the input."
      },
      {
       "t": "$x = 8$",
       "fb": "$\\dfrac x2 = 4$ gives $x = 8$.",
       "ok": true
      },
      {
       "t": "$x = 4$",
       "fb": "The inside factor changes the input.",
       "ok": false,
       "y": "Ignored the inside dilation."
      }
     ],
     "sol": [
      {
       "p": "$g$ is zero when the input of $f$ is its zero. The outside factor changes heights, not zeros."
      },
      {
       "f": "[[plot -1 11 -3 5 | fn 4-x ; 0 6 | fd 4-x/2 ; 0 10 | pt 4,0 sw 4 | pt 8,0 ne ?]]",
       "c": "One example. Stretching by $2$ from the $y$-axis moves the zero."
      },
      {
       "w": "$\\dfrac x2 = 4$, so $x = 8$",
       "r": "Set the inside equal to the zero of $f$.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$b = \\dfrac12$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "The new point lies on $g$ because $g(8) = 5f(4) = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Describe the changes",
     "stem": "$g(x) = -2(x - 1)^2 + 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe the transformations that turn $y = x^2$ into $y = g(x)$.",
       "sol": [
        {
         "p": "Read the inside change first, then the outside changes."
        },
        {
         "w": "Shift $1$ right",
         "r": "Read $x - 1$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           ""
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "Stretch vertically by $2$ and reflect in the $x$-axis",
         "r": "Read the factor $-2$.",
         "m": "A1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           ""
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "Shift $3$ up",
         "r": "Read the $+3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 4 -8 6 | fd x^2 | fn -2*(x-1)^2+3 | pt 1,3 e (1, 3) | step 1 2]]",
         "c": "Dashed: $y = x^2$. Solid: $y = g(x)$."
        },
        {
         "k": "The new vertex is $(1, 3)$ and the parabola opens downward."
        }
       ],
       "ans": "Right $1$, stretch by $2$, reflect in the $x$-axis, up $3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the vertex of the graph of $g$.",
       "sol": [
        {
         "p": "Move the old vertex $(0, 0)$ by the shifts."
        },
        {
         "w": "$(1, 3)$",
         "r": "Apply the shifts to the origin.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 1$, $k = 3$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "k": "Reading the moved graph at $x = 1$ gives $3$."
        }
       ],
       "ans": "$(1, 3)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Transform a table",
     "stem": "The table gives a function $f$, and $g(x) = 2f(3x) - 1$.\n\n$\\begin{array}{c|cccc} x & -3 & 0 & 3 & 6 \\\\ \\hline f(x) & 2 & -1 & 4 & 8 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the four points of $g$ that come from the table.",
       "sol": [
        {
         "p": "Divide each input by $3$, and double and lower each output by $1$."
        },
        {
         "w": "Inputs: $x = -1, 0, 1, 2$",
         "r": "Solve $3x = -3, 0, 3, 6$.",
         "m": "M1"
        },
        {
         "w": "Outputs: $3, -3, 7, 15$",
         "r": "Calculate $2f - 1$ for each.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = 2$, $b = 3$, $k = -1$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "$(-1, 3)$, $(0, -3)$, $(1, 7)$, $(2, 15)$",
         "r": "Pair each new input with its new output.",
         "m": "A1"
        },
        {
         "k": "Following the rule, $g(1) = 2f(3) - 1 = 7$."
        }
       ],
       "ans": "$(-1, 3)$, $(0, -3)$, $(1, 7)$, $(2, 15)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The function $f$ is defined on $[-3, 6]$ with range $[-1, 8]$. Find the domain and range of $g$.",
       "sol": [
        {
         "p": "The inside factor changes the domain, and the outside changes change the range."
        },
        {
         "w": "Domain $[-1, 2]$",
         "r": "Divide the domain of $f$ by $3$.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range $[-3, 15]$",
         "r": "Apply $2y - 1$ to the range of $f$.",
         "m": "A1"
        },
        {
         "k": "The ends of the new range come from the old ends: $2(-1) - 1 = -3$ and $2(8) - 1 = 15$."
        }
       ],
       "ans": "Domain $[-1, 2]$, range $[-3, 15]$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p15-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Domain and range",
     "stem": "The function $f$ has domain $[-4, 8]$ and range $[-1, 5]$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the domain and range of $h(x) = -f\\!\\left(\\dfrac x2\\right) + 4$.",
       "sol": [
        {
         "p": "Change the inputs for the domain, and reflect then shift for the range."
        },
        {
         "w": "Domain: $-4 \\le \\dfrac x2 \\le 8$, so $[-8, 16]$",
         "r": "Solve for $x$.",
         "m": "M1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range of $-f$: $[-5, 1]$",
         "r": "Reflect, which swaps the order of the ends.",
         "m": "M1"
        },
        {
         "w": "Range of $h$: $[-1, 5]$",
         "r": "Add $4$.",
         "m": "A1"
        },
        {
         "k": "$f = -1$ gives $h = 5$, and $f = 5$ gives $h = -1$."
        }
       ],
       "ans": "Domain $[-8, 16]$, range $[-1, 5]$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the domain and range of $k(x) = 3f(x - 2)$.",
       "sol": [
        {
         "p": "Shift the domain right and stretch the range."
        },
        {
         "w": "Domain $[-2, 10]$",
         "r": "Add $2$ to each end.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           ""
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "Range $[-3, 15]$",
         "r": "Multiply each end by $3$.",
         "m": "A1",
         "rules": [
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           ""
          ]
         ],
         "y": "Every height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "k": "A positive factor keeps the order of the ends."
        }
       ],
       "ans": "Domain $[-2, 10]$, range $[-3, 15]$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p15-f5",
     "type": "frq",
     "level": "On-level",
     "title": "From one graph to another",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "The graph of $f$ is shown. Sketch the graph of $g(x) = \\dfrac12f(x - 1) + 1$.\n\n[[plot -6 7 -4 6 | grid | seg -4,-2 -2,4 cc | seg -2,4 1,-2 cc | seg 1,-2 4,2 cc]]",
       "sol": [
        {
         "p": "The $-1$ is inside $f$, so it moves points sideways. The $\\dfrac12$ and the $+1$ are outside, so they act on heights, in that order."
        },
        {
         "w": "Each $(x, y)$ moves to $\\left(x + 1, \\dfrac12y + 1\\right)$",
         "r": "Turn the rule into a move for one point.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = \\dfrac12$, $b = 1$, $h = 1$, $k = 1$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "$(-4, -2) \\to (-3, 0)$ and $(-2, 4) \\to (-1, 3)$",
         "r": "Move the first two corners.",
         "m": "A1"
        },
        {
         "w": "$(1, -2) \\to (2, 0)$ and $(4, 2) \\to (5, 2)$",
         "r": "Move the other two corners.",
         "m": "A1"
        },
        {
         "w": "[[plot -6 7 -4 6 | grid | segd -4,-2 -2,4 | segd -2,4 1,-2 | segd 1,-2 4,2 | seg -3,0 -1,3 cc | seg -1,3 2,0 cc | seg 2,0 5,2 cc]]",
         "r": "Join the new points in the same order. The solid graph is $g$.",
         "m": "A1"
        },
        {
         "k": "The range of $f$ is $[-2, 4]$. Half of that is $[-1, 2]$, and up $1$ is $[0, 3]$, the heights of the new graph."
        }
       ],
       "ans": "Segments joining $(-3, 0)$, $(-1, 3)$, $(2, 0)$ and $(5, 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The solid graph is $y = p(x)$ and the dashed graph is $y = q(x)$. Write $q(x)$ in terms of $p$.\n\n[[plot -5 7 -4 5 | grid | seg 0,0 2,3 cc | seg 2,3 6,1 cc | segd -3,2 -1,-1 | segd -1,-1 3,1]]",
       "sol": [
        {
         "p": "Match corners. The peak of the solid graph has become the lowest point of the dashed one, so the graph has been turned over as well as moved."
        },
        {
         "w": "$(0, 0) \\to (-3, 2)$, $(2, 3) \\to (-1, -1)$ and $(6, 1) \\to (3, 1)$",
         "r": "Pair the corners in order.",
         "m": "M1"
        },
        {
         "w": "Every $x$ is $3$ less, so the inside is $p(x + 3)$",
         "r": "Compare the $x$-values.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$h = -3$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "The heights $0, 3, 1$ become $2, -1, 1$, so $q(x) = -p(x + 3) + 2$",
         "r": "Compare the heights: each new one is $2$ minus the old one.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = -1$, $k = 2$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "k": "At $x = 3$ the rule gives $-p(6) + 2 = -1 + 2 = 1$, the right-hand end of the dashed graph."
        }
       ],
       "ans": "$q(x) = -p(x + 3) + 2$"
      }
     ],
     "marks": 7
    },
    {
     "id": "p1-p15-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Move the vertex",
     "stem": "$f(x) = x^2 - 6x$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The graph of $g(x) = f(x + k) + m$ has its vertex at the origin. Find $k$ and $m$.",
       "sol": [
        {
         "p": "Find the vertex of $f$, then decide what moves it to the origin."
        },
        {
         "w": "$f(x) = (x - 3)^2 - 9$, with vertex $(3, -9)$",
         "r": "Complete the square.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "f": "[[plot -5 8 -11 8 | fn x^2-6*x | fd x^2 | arr 3,-9 0,0 | pt 3,-9 e (3, −9) | step 1 2]]",
         "c": "The whole graph moves so that the vertex goes to the origin."
        },
        {
         "w": "$f(x + k) + m$ has its vertex at $(3 - k, -9 + m)$",
         "r": "Apply the shifts to the vertex.",
         "m": "M1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           ""
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$k = 3$ and $m = 9$",
         "r": "Set both coordinates equal to zero.",
         "m": "A1"
        },
        {
         "k": "Undoing the shift, $f(x + 3) + 9$ simplifies to $x^2$."
        }
       ],
       "ans": "$k = 3$, $m = 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $h(x) = 2f(-x) + 1$ in standard form.",
       "sol": [
        {
         "p": "Reflect first by replacing $x$ with $-x$, then stretch and shift."
        },
        {
         "w": "$f(-x) = x^2 + 6x$",
         "r": "Substitute $-x$.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$b = -1$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "$h(x) = 2x^2 + 12x + 1$",
         "r": "Double and add $1$.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$: $2f(-1) + 1 = 15$, and the form gives $15$."
        }
       ],
       "ans": "$2x^2 + 12x + 1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p15-f6",
     "type": "frq",
     "level": "Advanced",
     "title": "Constants from matching values",
     "stem": "$g(x) = a f(2x) + c$, where $a$ and $c$ are constants. The table gives some values.\n\n$\\begin{array}{c|ccc} x & 2 & 6 & 8 \\\\ \\hline f(x) & 5 & -1 & 4 \\end{array}$ $\\qquad$ $\\begin{array}{c|cc} x & 1 & 3 \\\\ \\hline g(x) & 13 & -5 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the values of $a$ and $c$.",
       "sol": [
        {
         "p": "Put each known input into the rule for $g$. The $2x$ says which entry of the $f$ table to use."
        },
        {
         "w": "$g(1) = a f(2) + c$, so $5a + c = 13$",
         "r": "Substitute $x = 1$ and read $f(2) = 5$.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the input of $f$ is $2 \\times 1$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$g(3) = a f(6) + c$, so $-a + c = -5$",
         "r": "Substitute $x = 3$ and read $f(6) = -1$.",
         "m": "M1"
        },
        {
         "w": "$6a = 18$, so $a = 3$",
         "r": "Subtract the second equation from the first.",
         "m": "A1"
        },
        {
         "w": "$c = -5 + 3 = -2$",
         "r": "Put $a = 3$ into the second equation.",
         "m": "A1"
        },
        {
         "k": "Both values come back: $3(5) - 2 = 13$ and $3(-1) - 2 = -5$."
        }
       ],
       "ans": "$a = 3$, $c = -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $g(4)$, and describe the transformations that take the graph of $f$ to the graph of $g$.",
       "sol": [
        {
         "p": "Now every constant is known. Read each one as a move, inside for $x$ and outside for $y$."
        },
        {
         "w": "$g(4) = 3f(8) - 2 = 3(4) - 2 = 10$",
         "r": "Use $2 \\times 4 = 8$ as the input of $f$.",
         "m": "A1"
        },
        {
         "w": "Horizontal dilation by $\\dfrac12$, vertical dilation by $3$, then down $2$",
         "r": "Name the effect of $2$, of $3$ and of $-2$.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = 3$, $b = 2$, $h = 0$, $k = -2$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "k": "The point $(8, 4)$ goes to $(4, 12)$ after both dilations, and down $2$ makes it $(4, 10)$."
        }
       ],
       "ans": "$g(4) = 10$; horizontal dilation by $\\dfrac12$, vertical dilation by $3$, down $2$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 16,
   "title": "Choosing a function model and its assumptions",
   "skills": "1.13",
   "topic": "Modeling",
   "uses": [
    4
   ],
   "goal": "Pick a model type from a situation or data, and state its domain restrictions and assumptions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p16-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which type of function best models the area of a square as a function of its side length?",
     "opts": [
      {
       "t": "Cubic",
       "fb": "That is the volume of a cube.",
       "ok": false,
       "y": "Took area for volume."
      },
      {
       "t": "Quadratic",
       "fb": "The area is the side squared.",
       "ok": true
      },
      {
       "t": "Linear",
       "fb": "The area does not grow by the same amount each time.",
       "ok": false,
       "y": "Confused area with perimeter."
      },
      {
       "t": "Exponential",
       "fb": "The side is not in an exponent.",
       "ok": false,
       "y": "Took fast growth to mean exponential."
      }
     ],
     "sol": [
      {
       "p": "Write the relationship in words and look at how the variable appears."
      },
      {
       "f": "[[geo auto 130 130 | poly 0,0 3,0 3,3 0,3 | side 3,0 0,0 s | side 3,3 3,0 s | name 1.5,1.5 A]]",
       "c": "Let $s$ be the side length and let $A$ be the area."
      },
      {
       "w": "$A = s^2$",
       "r": "Write the formula for the area.",
       "rules": [
        [
         "Square",
         "$P = 4s$ and $A = s^2$",
         ""
        ]
       ],
       "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
      },
      {
       "k": "Doubling the side multiplies the area by $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p16-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A table with equally spaced inputs has a constant second difference. Which model fits best?",
     "opts": [
      {
       "t": "Quadratic",
       "fb": "Constant second differences point to degree $2$.",
       "ok": true
      },
      {
       "t": "Rational",
       "fb": "Differences do not point to a rational model.",
       "ok": false,
       "y": "Picked a model not linked to differences."
      },
      {
       "t": "Cubic",
       "fb": "Then the third differences would be constant.",
       "ok": false,
       "y": "Used the rule for degree $3$."
      },
      {
       "t": "Linear",
       "fb": "Then the first differences would be constant.",
       "ok": false,
       "y": "Used the rule for degree $1$."
      }
     ],
     "sol": [
      {
       "p": "Match the row of constant differences with a degree."
      },
      {
       "w": "Constant second differences mean degree $2$",
       "r": "Count the rows until constant.",
       "rules": [
        [
         "Constant differences",
         "for equal steps in $x$, the degree is the number of the first difference row that is constant",
         ""
        ]
       ],
       "y": "Each round of subtracting lowers the degree by one, as $x^2$ gives odd numbers and then a constant $2$."
      },
      {
       "k": "$x^2$ has values $0, 1, 4, 9$ and second differences $2, 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p16-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A car park charges $50$ baht for the first hour and $20$ baht for each extra hour or part of an hour. Which type of model fits the cost best?",
     "opts": [
      {
       "t": "A quadratic function",
       "fb": "The cost rises in equal steps.",
       "ok": false,
       "y": "Took stepping for curving."
      },
      {
       "t": "A rational function",
       "fb": "Nothing is divided by the time.",
       "ok": false,
       "y": "Chose a model unrelated to the pricing."
      },
      {
       "t": "A piecewise function",
       "fb": "The cost jumps in steps.",
       "ok": true
      },
      {
       "t": "A linear function",
       "fb": "The cost is flat within each hour.",
       "ok": false,
       "y": "Treated the price per extra hour as a continuous rate."
      }
     ],
     "sol": [
      {
       "p": "Think about how the cost behaves between whole hours."
      },
      {
       "f": "[[plot -0.4 5.4 -10 130 | seg 0,50 1,50 oc | seg 1,70 2,70 oc | seg 2,90 3,90 oc | seg 3,110 4,110 oc | xl hours | yl cost (baht) | step 1 20]]",
       "c": "The graph is flat and then jumps at each whole hour."
      },
      {
       "w": "The cost stays the same during each hour and then jumps.",
       "r": "Look at what happens inside an hour.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         ""
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "At $1.2$ and $1.9$ hours the cost is the same, $70$ baht."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p16-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A ball is dropped from $40$ m, and its height is modeled by $h(t) = 40 - 5t^2$. What domain makes sense?",
     "opts": [
      {
       "t": "$0 \\le t \\le 8$",
       "fb": "The height is $0$ when $t^2 = 8$.",
       "ok": false,
       "y": "Forgot to take the square root."
      },
      {
       "t": "All real numbers",
       "fb": "Time before the drop and after landing make no sense.",
       "ok": false,
       "y": "Ignored the situation."
      },
      {
       "t": "$0 \\le t \\le 2\\sqrt2$",
       "fb": "The ball lands when $h = 0$.",
       "ok": true
      },
      {
       "t": "$t \\ge 0$",
       "fb": "The ball stops at the ground.",
       "ok": false,
       "y": "Kept the lower end but not the upper end."
      }
     ],
     "sol": [
      {
       "p": "The model starts at the drop and ends when the ball reaches the ground."
      },
      {
       "f": "[[plot -0.4 3.6 -5 48 | fn 40-5*x^2 ; 0 2.828 | pt 0,40 ne (0, 40) | pt 2.828,0 ne (?, 0) | xl t (s) | yl h (m) | step 1 10]]",
       "c": "The model starts at the drop and ends at the ground."
      },
      {
       "w": "$40 - 5t^2 = 0$ gives $t = \\sqrt8 = 2\\sqrt2$",
       "r": "Solve for the landing time.",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "$n = 2$"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "k": "At the end of the domain the height is $40 - 40 = 0$, as a landing should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p16-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A linear model is used for the amount of water left in a leaking tank. Which assumption does it make?",
     "opts": [
      {
       "t": "The amount is halved every hour",
       "fb": "That is an exponential model.",
       "ok": false,
       "y": "Mixed up linear and exponential change."
      },
      {
       "t": "The water leaks at a constant rate",
       "fb": "A linear model has one rate.",
       "ok": true
      },
      {
       "t": "The water leaks faster as time passes",
       "fb": "That would bend the graph.",
       "ok": false,
       "y": "Attached a changing rate to a line."
      },
      {
       "t": "The tank is a cylinder",
       "fb": "The shape of the tank is not part of the model.",
       "ok": false,
       "y": "Confused the model with the geometry."
      }
     ],
     "sol": [
      {
       "p": "A linear model says one thing about the rate of change."
      },
      {
       "f": "[[plot -0.4 6 -10 110 | fn 100-18*x ; 0 5.55 | xl time | yl water | step 1 20]]",
       "c": "On a line, equal times give equal drops."
      },
      {
       "w": "The average rate of change is constant",
       "r": "State what linear means.",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         ""
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "k": "If the level falls faster when the tank is full, a line is a poor model."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p16-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Choose the type",
     "stem": "Name a suitable type of function model for each situation, and give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The volume of a cube as a function of its edge length.",
       "sol": [
        {
         "p": "Write the volume formula."
        },
        {
         "w": "Cubic",
         "r": "The volume is the edge cubed.",
         "m": "A1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           ""
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$V = e^3$, where $e$ is the edge length",
         "r": "Write the relationship.",
         "m": "R1"
        },
        {
         "k": "Doubling $e$ multiplies $V$ by $8$."
        }
       ],
       "ans": "Cubic"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The distance traveled at a steady speed as a function of time.",
       "sol": [
        {
         "p": "Think about how the distance changes each second."
        },
        {
         "w": "Linear",
         "r": "The distance rises by the same amount each second.",
         "m": "R1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           ""
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "$d = vt$, where $v$ is the steady speed",
         "r": "Let $d$ be the distance and let $t$ be the time.",
         "m": "A1"
        },
        {
         "k": "Doubling the time doubles the distance."
        }
       ],
       "ans": "Linear"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The time needed to travel a fixed distance as a function of speed.",
       "sol": [
        {
         "p": "The product of time and speed stays fixed."
        },
        {
         "w": "Rational (inverse proportion)",
         "r": "The time is the distance divided by the speed.",
         "m": "A1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           ""
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "f": "[[plot -8 130 -1 12 | fn 100/x ; 8.5 130 | xl speed v | yl time t | step 20 2]]",
         "c": "One example with $d = 100$. A faster speed gives a shorter time."
        },
        {
         "w": "$t = \\dfrac{d}{v}$, so a faster speed gives a shorter time",
         "r": "Write the relationship.",
         "m": "R1"
        },
        {
         "k": "Doubling the speed halves the time."
        }
       ],
       "ans": "Rational: $t = \\dfrac{d}{v}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "p1-p16-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read the data",
     "stem": "The table shows the height $h$, in cm, of a plant after $t$ weeks.\n\n$\\begin{array}{c|ccccc} t & 0 & 1 & 2 & 3 & 4 \\\\ \\hline h & 2 & 3 & 8 & 17 & 30 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which type of model fits these values? Give a reason.",
       "sol": [
        {
         "p": "Take differences until a row is constant."
        },
        {
         "w": "First differences $1, 5, 9, 13$",
         "r": "Subtract neighboring values.",
         "m": "M1"
        },
        {
         "f": "[[geo auto 330 130 | name 0,2 2 | name 3,2 3 | name 6,2 8 | name 9,2 17 | name 12,2 30 | name 1.5,1 1 | name 4.5,1 5 | name 7.5,1 9 | name 10.5,1 13 | seg 0.3,1.75 1.15,1.28 | seg 2.7,1.75 1.85,1.28 | seg 3.3,1.75 4.15,1.28 | seg 5.7,1.75 4.85,1.28 | seg 6.3,1.75 7.15,1.28 | seg 8.7,1.75 7.85,1.28 | seg 9.3,1.75 10.15,1.28 | seg 11.7,1.75 10.85,1.28 | name 3,0 4 | name 6,0 4 | name 9,0 4 | seg 1.8,0.75 2.65,0.28 | seg 4.2,0.75 3.35,0.28 | seg 4.8,0.75 5.65,0.28 | seg 7.2,0.75 6.35,0.28 | seg 7.8,0.75 8.65,0.28 | seg 10.2,0.75 9.35,0.28]]",
         "c": "First differences in the middle row, second differences in the bottom row."
        },
        {
         "w": "Quadratic, because the second differences are all $4$",
         "r": "Subtract again and name the model.",
         "m": "R1",
         "rules": [
          [
           "Constant differences",
           "for equal steps in $x$, the degree is the number of the first difference row that is constant",
           ""
          ]
         ],
         "y": "Each round of subtracting lowers the degree by one, as $x^2$ gives odd numbers and then a constant $2$."
        },
        {
         "k": "The fit $2t^2 - t + 2$ gives $2, 3, 8, 17, 30$."
        }
       ],
       "ans": "Quadratic"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State one assumption and one restriction on the domain if the model is used for this plant.",
       "sol": [
        {
         "p": "A model holds only where the story behind it holds."
        },
        {
         "w": "Assume the growth continues with the same pattern.",
         "r": "State what the model needs to be true.",
         "m": "R1"
        },
        {
         "w": "Use it for $t \\ge 0$ and only near the measured weeks, not forever.",
         "r": "State where it stops making sense.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           ""
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "A quadratic would give a huge height after $100$ weeks, which no plant reaches."
        }
       ],
       "ans": "Same growth pattern continues; $t \\ge 0$ and near the data"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p16-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Choose for a box",
     "stem": "Equal squares of side $x$ cm are cut from the corners of a square card of side $30$ cm, and the sides are folded up into an open box.\n\n[[geo auto | poly 0,0 30,0 30,30 0,30 | dash 5,0 5,5 0,5 | dash 25,0 25,5 30,5 | dash 5,30 5,25 0,25 | dash 25,30 25,25 30,25 | dim 0,0 30,0 30 | side 0,0 5,0 x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Name the type of function that gives the volume in terms of $x$, with a reason.",
       "sol": [
        {
         "p": "Write the volume as a product of its three lengths."
        },
        {
         "w": "$\\text{Volume} = x(30 - 2x)^2$",
         "r": "Multiply height, length and width.",
         "m": "M1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           ""
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "Cubic, because there are three factors with $x$",
         "r": "Read the degree.",
         "m": "R1",
         "rules": [
          [
           "Degree of a product",
           "degrees add: $x^m \\cdot x^n = x^{m+n}$",
           ""
          ]
         ],
         "y": "The highest power of the product comes from multiplying the highest power of each factor."
        },
        {
         "k": "The leading term is $4x^3$."
        }
       ],
       "ans": "Cubic"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain that makes sense.",
       "sol": [
        {
         "p": "Every length must be positive."
        },
        {
         "w": "$x > 0$ and $30 - 2x > 0$",
         "r": "Require each length to be positive.",
         "m": "M1"
        },
        {
         "w": "$0 < x < 15$",
         "r": "Solve the inequality.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           ""
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "f": "[[plot -1 17 -200 2300 | fn x*(30-2*x)^2 ; 0 15 | dots 0,0 15,0 | xl x (cm) | yl volume (cm³) | step 5 400]]",
         "c": "The volume is $0$ at both ends of the domain and positive between them."
        },
        {
         "k": "At $x = 15$ the base has no width."
        }
       ],
       "ans": "$0 < x < 15$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State one assumption the model makes about the card.",
       "sol": [
        {
         "p": "Think about what the formula ignores."
        },
        {
         "w": "The card has no thickness, so folding does not change the lengths.",
         "r": "Name a simplification.",
         "m": "R1"
        },
        {
         "k": "A thick card would give a slightly smaller box."
        }
       ],
       "ans": "The card is thin enough to ignore"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p16-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A piecewise story",
     "stem": "A pool holds $200$ liters. A hose adds $15$ liters per minute for $20$ minutes, then is turned off for $10$ minutes, and then the pool is drained at $25$ liters per minute until it is empty. Let $V(t)$ be the volume in liters after $t$ minutes.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a piecewise model for $V(t)$.",
       "sol": [
        {
         "p": "One rule for each stage, each starting from where the last one ended."
        },
        {
         "f": "[[plot 0 55 0 560 | seg 0,200 20,500 cc | seg 20,500 30,500 | seg 30,500 50,0 cc | pt 0,200 e 200 | xl t (min) | yl V (L)]]",
         "c": "Three stages, so three pieces: filling, waiting and draining."
        },
        {
         "w": "$V = 200 + 15t$ for $0 \\le t \\le 20$, ending at $500$",
         "r": "Fill at a steady rate.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           ""
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$V = 500$ for $20 < t \\le 30$",
         "r": "The volume does not change.",
         "m": "A1"
        },
        {
         "w": "$V = 500 - 25(t - 30)$ for $t > 30$, until $V = 0$",
         "r": "Drain from $500$.",
         "m": "A1"
        },
        {
         "k": "At $t = 30$ the second and third rules both give $500$."
        }
       ],
       "ans": "$200 + 15t$, then $500$, then $500 - 25(t - 30)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the domain and range of $V$.",
       "sol": [
        {
         "p": "Find when the pool is empty."
        },
        {
         "w": "$500 - 25(t - 30) = 0$ gives $t = 50$, so the domain is $[0, 50]$",
         "r": "Solve for the end time.",
         "m": "M1"
        },
        {
         "w": "Range $[0, 500]$",
         "r": "Read the smallest and largest volumes.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           ""
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "$V(0) = 200$ lies inside the range."
        }
       ],
       "ans": "Domain $[0, 50]$, range $[0, 500]$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State one assumption of the model.",
       "sol": [
        {
         "p": "Think about what the rates ignore."
        },
        {
         "w": "Water flows in and out at perfectly steady rates, with no splashing or leaks.",
         "r": "Name the simplification.",
         "m": "R1"
        },
        {
         "k": "A real drain often slows as the water gets low."
        }
       ],
       "ans": "Constant flow rates and no leaks"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 17,
   "title": "Building and applying a function model",
   "skills": "1.14",
   "topic": "Modeling",
   "uses": [
    16
   ],
   "goal": "Build models from features or data, use them to predict, and judge the prediction.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "p1-p17-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "The time $T$ to finish a journey is inversely proportional to the speed $v$. At $60$ km/h it takes $6$ hours. How long does it take at $90$ km/h?",
     "opts": [
      {
       "t": "$9$ hours",
       "fb": "A faster speed takes less time.",
       "ok": false,
       "y": "Used direct proportion."
      },
      {
       "t": "$6$ hours",
       "fb": "The time changes with the speed.",
       "ok": false,
       "y": "Kept the time unchanged."
      },
      {
       "t": "$3$ hours",
       "fb": "The distance is $360$ km, not $270$.",
       "ok": false,
       "y": "Guessed instead of using the constant."
      },
      {
       "t": "$4$ hours",
       "fb": "$T = \\dfrac{360}{90}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Find the constant product of speed and time first."
      },
      {
       "w": "$T = \\dfrac{k}{v}$ with $k = 6 \\times 60 = 360$",
       "r": "Use the given pair.",
       "rules": [
        [
         "Inverse variation",
         "$y = \\dfrac{k}{x}$, so $xy = k$",
         ""
        ]
       ],
       "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
      },
      {
       "f": "[[plot -8 150 -1 12 | fn 360/x ; 31 150 | pt 60,6 ne (60, 6) | pt 90,4 ne (90, ?) | xl v (km/h) | yl T (hours) | step 30 2]]",
       "c": "A faster speed gives a shorter time."
      },
      {
       "w": "$T(90) = \\dfrac{360}{90} = 4$",
       "r": "Substitute $v = 90$."
      },
      {
       "k": "The distance $360$ km at $90$ km/h takes $4$ hours."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p17-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A quadratic model has a maximum of $20$ at $t = 3$ and passes through $(0, 2)$. Which is it?",
     "opts": [
      {
       "t": "$y = -(t - 3)^2 + 20$",
       "fb": "At $t = 0$ this gives $11$.",
       "ok": false,
       "y": "Did not use the point to find the coefficient."
      },
      {
       "t": "$y = -2(t + 3)^2 + 20$",
       "fb": "The vertex is at $t = 3$.",
       "ok": false,
       "y": "Reversed the sign of the shift."
      },
      {
       "t": "$y = -2(t - 3)^2 + 20$",
       "fb": "It gives $-18 + 20 = 2$ at $t = 0$.",
       "ok": true
      },
      {
       "t": "$y = 2(t - 3)^2 + 20$",
       "fb": "A maximum needs a negative leading coefficient.",
       "ok": false,
       "y": "Opened the parabola upward."
      }
     ],
     "sol": [
      {
       "p": "Vertex form gives the maximum straight away. Use the point for the coefficient."
      },
      {
       "f": "[[plot -1 7 -4 24 | fn -2*(x-3)^2+20 | pt 3,20 n (3, 20) | pt 0,2 se (0, 2) | step 1 4]]",
       "c": "The vertex and one more point fix the parabola."
      },
      {
       "w": "$y = a(t - 3)^2 + 20$ with $y(0) = 2$: $9a + 20 = 2$, $a = -2$",
       "r": "Substitute the point.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 3$, $k = 20$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "At $t = 6$ the value is also $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p17-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A taxi charges $C(m) = 35$ if $0 < m \\le 2$, and $C(m) = 35 + 6(m - 2)$ if $m > 2$, in baht for $m$ km. What is $C(7)$?",
     "opts": [
      {
       "t": "$42$ baht",
       "fb": "The extra distance is $5$ km, charged at $6$ each.",
       "ok": false,
       "y": "Added the extra distance without the rate."
      },
      {
       "t": "$65$ baht",
       "fb": "$35 + 6(5)$.",
       "ok": true
      },
      {
       "t": "$77$ baht",
       "fb": "The first $2$ km are already in the $35$.",
       "ok": false,
       "y": "Charged $6$ baht for all $7$ km."
      },
      {
       "t": "$35$ baht",
       "fb": "That rule is only up to $2$ km.",
       "ok": false,
       "y": "Used the first rule for every distance."
      }
     ],
     "sol": [
      {
       "p": "Choose the rule that matches the input."
      },
      {
       "f": "[[plot -0.5 9 -8 80 | seg 0,35 2,35 oc | fn 35+6*(x-2) ; 2 9 | guide 7,0 7,65 | pt 7,65 nw (7, ?) | xl m (km) | yl C (baht) | step 1 10]]",
       "c": "At $m = 7$ the point is on the second piece."
      },
      {
       "w": "$7 > 2$, so use the second rule: $35 + 6(7 - 2) = 65$",
       "r": "Substitute $m = 7$.",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         ""
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "At $m = 2$ both rules give $35$."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p17-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Use a calculator. A quadratic regression for these points is used to predict $y$ at $x = 6$. Which is closest?\n\n$\\begin{array}{c|ccccc} x & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 3.1 & 6.8 & 9.2 & 9.9 & 9.1 \\end{array}$",
     "opts": [
      {
       "t": "$8.3$",
       "fb": "The fall is faster than the last step.",
       "ok": false,
       "y": "Continued with the last difference only."
      },
      {
       "t": "$6.8$",
       "fb": "The regression is $y = -0.764x^2 + 6.096x - 2.26$.",
       "ok": true
      },
      {
       "t": "$9.1$",
       "fb": "The curve is still falling after $x = 5$.",
       "ok": false,
       "y": "Repeated the last value."
      },
      {
       "t": "$11.0$",
       "fb": "A linear trend does not fit a curve that turns.",
       "ok": false,
       "y": "Extended the early rise in a straight line."
      }
     ],
     "sol": [
      {
       "p": "The values rise then fall, which suggests a quadratic. Fit it on the calculator, then substitute."
      },
      {
       "f": "[[plot -0.5 7 -1 12 | dots 1,3.1 2,6.8 3,9.2 4,9.9 5,9.1 | fn -0.764*x^2+6.096*x-2.26 | guide 6,0 6,6.8 | pt 6,6.8 ne (6, ?) | step 1 2]]",
       "c": "The curve follows the points and then continues to $x = 6$."
      },
      {
       "w": "$y = -0.764x^2 + 6.096x - 2.26$",
       "r": "Run quadratic regression in Statistics."
      },
      {
       "w": "At $x = 6$: $y \\approx 6.8$",
       "r": "Substitute $6$.",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         "$6$ is just outside the data"
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "The curve has its peak near $x = 4$, so a fall by $x = 6$ is expected."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p17-m5",
     "type": "mcq",
     "kind": "Exam style",
     "stem": "A model built from data for $0 \\le t \\le 5$ predicts a population at $t = 30$. Why should you be careful?",
     "opts": [
      {
       "t": "A calculator regression is always wrong",
       "fb": "It fits the data well inside its range.",
       "ok": false,
       "y": "Rejected regression altogether."
      },
      {
       "t": "The prediction is far outside the data, so the pattern may not continue",
       "fb": "That is extrapolation.",
       "ok": true
      },
      {
       "t": "The answer is not a whole number",
       "fb": "Rounding is not the problem.",
       "ok": false,
       "y": "Focused on the form of the answer."
      },
      {
       "t": "Time cannot be larger than the data",
       "fb": "Time keeps going.",
       "ok": false,
       "y": "Treated the domain as fixed by the data."
      }
     ],
     "sol": [
      {
       "p": "Ask whether the input is inside or outside the data used to build the model."
      },
      {
       "f": "[[nl 0 35 5 | [0,5] U {30}]]",
       "c": "The data cover only the short segment. The prediction is far outside it."
      },
      {
       "w": "$30$ is far outside $[0, 5]$",
       "r": "Compare the input with the data range.",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         ""
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "A quadratic fit to early growth can even turn down later."
      }
     ],
     "marks": 1
    },
    {
     "id": "p1-p17-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Vertex and a point",
     "stem": "A quadratic model passes through $(0, 5)$ and has its vertex at $(2, 1)$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the model in the form $y = a(x - 2)^2 + 1$.",
       "sol": [
        {
         "p": "Use the vertex for the form, then the other point for $a$."
        },
        {
         "w": "$y = a(x - 2)^2 + 1$",
         "r": "Write vertex form.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 2$, $k = 1$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$5 = a(0 - 2)^2 + 1$",
         "r": "Substitute $(0, 5)$.",
         "m": "M1"
        },
        {
         "w": "$a = 1$, so $y = (x - 2)^2 + 1$",
         "r": "Solve $4a = 4$.",
         "m": "A1"
        },
        {
         "k": "At $x = 4$ the value is $5$ again, by symmetry."
        }
       ],
       "ans": "$y = (x - 2)^2 + 1$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Use the model to predict $y$ when $x = 5$.",
       "sol": [
        {
         "p": "Substitute into the model."
        },
        {
         "w": "$y = (5 - 2)^2 + 1 = 10$",
         "r": "Put $x = 5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -1 12 | fn (x-2)^2+1 | pt 0,5 sw (0, 5) | pt 2,1 s (2, 1) | pt 5,10 nw (5, 10) | step 1 2]]",
         "c": "The model passes through both given points."
        },
        {
         "k": "$10$ is higher than $5$, as the parabola opens upward."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p17-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Cubic regression",
     "stem": "Use a calculator. The table gives a measurement $y$ at time $t$.\n\n$\\begin{array}{c|cccccc} t & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 4 & 9 & 12 & 19 & 34 & 59 \\end{array}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a cubic regression model, with coefficients to three decimal places.",
       "sol": [
        {
         "p": "Enter the two lists and choose cubic regression."
        },
        {
         "f": "[[plot -1 7 -10 70 | dots 0,4 1,9 2,12 3,19 4,34 5,59 | fn 0.667x^3-2.357x^2+6.119x+4.143 ; 0 5.5 | step 1 10]]",
         "c": "The data with a cubic curve through it."
        },
        {
         "w": "$y = 0.667t^3 - 2.357t^2 + 6.119t + 4.143$",
         "r": "In Statistics, choose CALC, then REG, then x^3.",
         "m": "A1"
        },
        {
         "w": "The curve passes close to all six points.",
         "r": "Check the fit on the graph.",
         "m": "R1"
        },
        {
         "k": "At $t = 2$ the model gives about $12.3$, near $12$."
        }
       ],
       "ans": "$y = 0.667t^3 - 2.357t^2 + 6.119t + 4.143$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Predict $y$ at $t = 6$ and comment on how much to trust it.",
       "sol": [
        {
         "p": "Substitute, then ask whether this input is inside the data."
        },
        {
         "w": "$y \\approx 100$",
         "r": "Substitute $t = 6$.",
         "m": "A1"
        },
        {
         "w": "Treat it with caution: $t = 6$ is outside the data, so it is extrapolation.",
         "r": "Judge the input.",
         "m": "R1",
         "rules": [
          [
           "Interpolation and extrapolation",
           "inside the data range: interpolation. Outside: extrapolation",
           ""
          ]
         ],
         "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
        },
        {
         "k": "A cubic with a positive leading coefficient rises steeply beyond $t = 5$."
        }
       ],
       "ans": "About $100$, but only as an extrapolation"
      }
     ],
     "marks": 4
    },
    {
     "id": "p1-p17-f3",
     "type": "frq",
     "level": "On-level",
     "title": "Light and distance",
     "stem": "The intensity $I$ of light is inversely proportional to the square of the distance $d$, in meters, from a lamp. At $d = 2$ the intensity is $80$ units.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a model for $I(d)$.",
       "sol": [
        {
         "p": "Write the inverse-square form and use the known value for the constant."
        },
        {
         "w": "$I = \\dfrac{k}{d^2}$, and $80 = \\dfrac{k}{4}$",
         "r": "Substitute $d = 2$.",
         "m": "M1",
         "rules": [
          [
           "Inverse variation",
           "$y = \\dfrac{k}{x}$, so $xy = k$",
           ""
          ]
         ],
         "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
        },
        {
         "w": "$I(d) = \\dfrac{320}{d^2}$",
         "r": "Solve $k = 320$.",
         "m": "A1"
        },
        {
         "k": "The model returns the measured value $80$ at $d = 2$."
        }
       ],
       "ans": "$I(d) = \\dfrac{320}{d^2}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the intensity at $5$ m.",
       "sol": [
        {
         "p": "Substitute."
        },
        {
         "w": "$I(5) = 12.8$",
         "r": "Put $d = 5$.",
         "m": "A1"
        },
        {
         "k": "The arithmetic $320 \\div 25$ gives $12.8$ again."
        }
       ],
       "ans": "$12.8$ units"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the average rate of change of $I$ from $d = 2$ to $d = 5$, and interpret it.",
       "sol": [
        {
         "p": "Use the two values and say what the sign means."
        },
        {
         "f": "[[plot -0.4 7 -10 110 | fn 320/x^2 ; 1.71 7 | seg 2,80 5,12.8 -- | pt 2,80 ne (2, 80) | pt 5,12.8 ne (5, 12.8) | xl d (m) | yl I | step 1 20]]",
         "c": "The rate is the slope between the two points."
        },
        {
         "w": "$\\dfrac{12.8 - 80}{5 - 2} = -22.4$",
         "r": "Divide the change in intensity by the change in distance.",
         "m": "M1",
         "rules": [
          [
           "Average rate of change",
           "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
           "$p = 2$, $q = 5$"
          ]
         ],
         "y": "It is the slope of the straight line that joins the two points of the graph."
        },
        {
         "w": "The intensity falls by $22.4$ units per meter on average between $2$ m and $5$ m.",
         "r": "State the meaning in context.",
         "m": "R1"
        },
        {
         "k": "The fall is steep near the lamp and gentle farther away."
        }
       ],
       "ans": "$-22.4$ units per meter"
      }
     ],
     "marks": 5
    },
    {
     "id": "p1-p17-f5",
     "type": "frq",
     "level": "On-level",
     "title": "Three pieces, one graph",
     "stem": "$f(x) = \\begin{cases} x + 4 & x < -2 \\\\ x^2 - 1 & -2 \\le x < 2 \\\\ 4 - x & x \\ge 2 \\end{cases}$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(-2)$ and $f(2)$.",
       "sol": [
        {
         "p": "Each input belongs to exactly one line. Check which inequality has the equals sign."
        },
        {
         "w": "$f(-2) = (-2)^2 - 1 = 3$",
         "r": "Use the middle rule, because $-2 \\le -2$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$-2$ is in the second part"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$f(2) = 4 - 2 = 2$",
         "r": "Use the last rule, because $2 \\ge 2$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           "$2$ is in the third part"
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "k": "The middle rule stops just before $x = 2$, so its value there, $3$, is not used."
        }
       ],
       "ans": "$f(-2) = 3$ and $f(2) = 2$"
      },
      {
       "label": "b",
       "marks": 5,
       "text": "Sketch the graph of $f$ for $-6 \\le x \\le 6$. Show open and closed circles.\n\n[[plot -7 7 -4 6 | grid]]",
       "sol": [
        {
         "p": "Draw each rule only on its own part of the axis. At each boundary, find where both neighbors end and decide which end is filled."
        },
        {
         "w": "Left piece: a line from $(-6, -2)$ up to an open circle at $(-2, 2)$",
         "r": "Put the end values into $x + 4$.",
         "m": "A1"
        },
        {
         "w": "Middle piece: a parabola from a closed circle at $(-2, 3)$, through $(0, -1)$, to an open circle at $(2, 3)$",
         "r": "Put $-2$, $0$ and $2$ into $x^2 - 1$.",
         "m": "A1A1"
        },
        {
         "w": "Right piece: a line from a closed circle at $(2, 2)$ down to $(6, -2)$",
         "r": "Put the end values into $4 - x$.",
         "m": "A1"
        },
        {
         "w": "[[plot -7 7 -4 6 | grid | fn x+4 ; -6 -2 | fn x^2-1 ; -2 2 | fn 4-x ; 2 6 | open -2,2 2,3 | dots -2,3 2,2]]",
         "r": "Draw all three pieces on the same axes.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           ""
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "k": "A vertical line at $x = -2$ or at $x = 2$ meets only one filled point, so the graph is a function."
        }
       ],
       "ans": "A line, a parabola and a line, with jumps at $x = -2$ and $x = 2$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the greatest value of $f$.",
       "sol": [
        {
         "p": "Compare the highest point of each piece, and check that it is really reached."
        },
        {
         "w": "$3$, at $x = -2$",
         "r": "Choose the closed circle at $(-2, 3)$.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           ""
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "k": "The left piece stays below $2$, and the right piece starts at $2$ and falls."
        }
       ],
       "ans": "$3$"
      }
     ],
     "marks": 8
    },
    {
     "id": "p1-p17-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "Build a piecewise model",
     "stem": "A function $f$ is defined by $f(x) = ax^2$ for $0 \\le x \\le 4$ and by $f(x) = mx + n$ for $x > 4$. The graph is continuous, $f(4) = 32$, and the line has slope $10$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $a$, $m$ and $n$, and write the model.",
       "sol": [
        {
         "p": "Use $f(4) = 32$ for the quadratic, then continuity for the line."
        },
        {
         "w": "$16a = 32$, so $a = 2$",
         "r": "Put $x = 4$ into $ax^2$.",
         "m": "M1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           ""
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "w": "$m = 10$",
         "r": "Read the slope.",
         "m": "A1"
        },
        {
         "w": "$10(4) + n = 32$, so $n = -8$",
         "r": "Match the two pieces at $x = 4$.",
         "m": "M1"
        },
        {
         "w": "$f(x) = 2x^2$ for $0 \\le x \\le 4$, and $10x - 8$ for $x > 4$",
         "r": "Write the model.",
         "m": "A1"
        },
        {
         "k": "Both pieces give $32$ at $x = 4$."
        }
       ],
       "ans": "$a = 2$, $m = 10$, $n = -8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $f(x) = 100$.",
       "sol": [
        {
         "p": "Decide which piece reaches $100$."
        },
        {
         "f": "[[plot -1 12.5 -10 120 | fn 2*x^2 ; 0 4 | fn 10*x-8 ; 4 12.5 | guide 0,100 10.8,100 | guide 10.8,0 10.8,100 | pt 4,32 se (4, 32) | pt 10.8,100 nw (?, 100) | step 1 20]]",
         "c": "The height $100$ is on the straight piece."
        },
        {
         "w": "$f(4) = 32 < 100$, so use the line: $10x - 8 = 100$",
         "r": "Choose the right piece.",
         "m": "M1"
        },
        {
         "w": "$x = 10.8$",
         "r": "Add $8$ and divide by $10$.",
         "m": "A1",
         "rules": [
          [
           "Piecewise function",
           "use the rule whose part of the domain contains the input",
           ""
          ]
         ],
         "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
        },
        {
         "k": "The total $10(10.8) - 8$ comes to $100$, the required amount."
        }
       ],
       "ans": "$x = 10.8$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "p1-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The table gives values of $f$. Which statement fits the data?\n\n$\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline f(x) & 50 & 38 & 29 & 23 \\end{array}$",
   "opts": [
    {
     "t": "$f$ is decreasing and its graph is concave up",
     "fb": "The changes $-12, -9, -6$ are increasing.",
     "ok": true
    },
    {
     "t": "$f$ is linear",
     "fb": "The changes are not equal.",
     "ok": false,
     "y": "Did not compare neighboring changes."
    },
    {
     "t": "$f$ is decreasing and its graph is concave down",
     "fb": "The changes are getting closer to $0$, so they increase.",
     "ok": false,
     "y": "Read smaller drops as a falling rate of change."
    },
    {
     "t": "$f$ is increasing and its graph is concave up",
     "fb": "The values go down.",
     "ok": false,
     "y": "Looked at the changes of the changes only."
    }
   ],
   "sol": [
    {
     "p": "Subtract neighboring values, then compare the changes."
    },
    {
     "f": "[[plot -0.4 5 -6 58 | dots 1,50 2,38 3,29 4,23 | seg 1,50 2,38 -- | seg 2,38 3,29 -- | seg 3,29 4,23 -- | step 1 10]]",
     "c": "Each piece falls less steeply than the one before."
    },
    {
     "w": "$-12, -9, -6$",
     "r": "Find the changes in $f(x)$.",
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
     "k": "The values are falling by less each time."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the average rate of change of $f(x) = 2^x$ on $[1, 4]$?",
   "opts": [
    {
     "t": "$9$",
     "fb": "That is the mean of $2$ and $16$.",
     "ok": false,
     "y": "Averaged the outputs."
    },
    {
     "t": "$14$",
     "fb": "Divide by the length of the interval.",
     "ok": false,
     "y": "Gave only the change in $f$."
    },
    {
     "t": "$\\dfrac{16}{3}$",
     "fb": "Subtract $f(1) = 2$ first.",
     "ok": false,
     "y": "Left out the starting value."
    },
    {
     "t": "$\\dfrac{14}{3}$",
     "fb": "$\\dfrac{16 - 2}{3}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare the two outputs, then divide by the change in input."
    },
    {
     "f": "[[plot -1 5 -2 20 | fn 2^x | seg 1,2 4,16 -- | guide 1,2 4,2 | guide 4,2 4,16 | pt 1,2 se (1, 2) | pt 4,16 nw (4, 16) | tag 2.5,2 s 3 | tag 4,9 e 14 | step 1 4]]",
     "c": "Rise over run between the two points."
    },
    {
     "w": "$\\dfrac{f(4) - f(1)}{3} = \\dfrac{16 - 2}{3} = \\dfrac{14}{3}$",
     "r": "Substitute the endpoints.",
     "rules": [
      [
       "Average rate of change",
       "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
       "$p = 1$, $q = 4$"
      ]
     ],
     "y": "It is the slope of the straight line that joins the two points of the graph."
    },
    {
     "k": "$\\tfrac{14}{3} \\times 3 = 14$, which takes $2$ to $16$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p1-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A quadratic function has the values $1$, $6$, $15$ at $x = 0, 1, 2$. What is its value at $x = 3$?",
   "opts": [
    {
     "t": "$36$",
     "fb": "The values are not squares.",
     "ok": false,
     "y": "Guessed a pattern from the numbers."
    },
    {
     "t": "$24$",
     "fb": "That repeats the last change.",
     "ok": false,
     "y": "Treated the function as linear after $x = 1$."
    },
    {
     "t": "$28$",
     "fb": "The changes are $5$, $9$, then $13$.",
     "ok": true
    },
    {
     "t": "$22$",
     "fb": "The change grows by $4$, not $-2$.",
     "ok": false,
     "y": "Added the wrong second difference."
    }
   ],
   "sol": [
    {
     "p": "For a quadratic the second differences are constant."
    },
    {
     "f": "[[geo auto 320 130 | name 0,2 1 | name 3,2 6 | name 6,2 15 | name 9,2 ? | name 1.5,1 5 | name 4.5,1 9 | name 7.5,1 ? | name 3,0 4 | name 6,0 4 | seg 0.3,1.75 1.15,1.28 | seg 2.6999999999999997,1.75 1.85,1.28 | seg 3.3,1.75 4.1499999999999995,1.28 | seg 5.699999999999999,1.75 4.85,1.28 | seg 6.3,1.75 7.1499999999999995,1.28 | seg 8.7,1.75 7.85,1.28 | seg 1.8,0.75 2.65,0.28 | seg 4.2,0.75 3.35,0.28 | seg 4.8,0.75 5.6499999999999995,0.28 | seg 7.199999999999999,0.75 6.35,0.28]]",
     "c": "The bottom row stays constant."
    },
    {
     "w": "Changes $5$, $9$, so the next change is $13$",
     "r": "Continue the second difference of $4$.",
     "rules": [
      [
       "Second differences",
       "for equal steps in $x$, constant second differences mean a quadratic",
       ""
      ]
     ],
     "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
    },
    {
     "w": "$15 + 13 = 28$",
     "r": "Add the next change."
    },
    {
     "k": "As a test, $2x^2 + 3x + 1$ produces $1, 6, 15, 28$, the table given."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which must be true for $p(x) = -x^4 + 3x^2$?",
   "opts": [
    {
     "t": "It is increasing for all $x$",
     "fb": "A quartic has to turn.",
     "ok": false,
     "y": "Treated an even degree like an odd degree."
    },
    {
     "t": "It has a global maximum",
     "fb": "Both ends fall.",
     "ok": true
    },
    {
     "t": "It has a global minimum",
     "fb": "Both ends go down without bound.",
     "ok": false,
     "y": "Took the ends to be bounded below."
    },
    {
     "t": "It has no local extrema",
     "fb": "The graph turns three times.",
     "ok": false,
     "y": "Looked only at the ends."
    }
   ],
   "sol": [
    {
     "p": "Look at the end behavior of an even-degree polynomial with a negative leading coefficient."
    },
    {
     "f": "[[plot -3 3 -6 4 | fn -x^4+3x^2]]",
     "c": "Both ends fall."
    },
    {
     "w": "A highest point exists",
     "r": "Follow the two ends down.",
     "rules": [
      [
       "Even degree extremum",
       "a polynomial of even degree has a global maximum or a global minimum",
       ""
      ]
     ],
     "y": "Both ends go the same way, so the graph has a lowest point when they rise and a highest point when they fall."
    },
    {
     "k": "One value of the cubic, $p(3) = -54$, has the expected sign."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "p1-a-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A polynomial with real coefficients touches the $x$-axis at $x = -1$ and crosses it at $x = 4$. What is its least possible degree?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$2$",
     "fb": "A touch counts twice.",
     "ok": false,
     "y": "Counted each zero once."
    },
    {
     "t": "$4$",
     "fb": "A crossing can have multiplicity $1$.",
     "ok": false,
     "y": "Gave the crossing zero multiplicity $2$."
    },
    {
     "t": "$3$",
     "fb": "A touch needs multiplicity $2$ and a crossing needs $1$.",
     "ok": true
    },
    {
     "t": "$1$",
     "fb": "There are two zeros.",
     "ok": false,
     "y": "Counted only one zero."
    }
   ],
   "sol": [
    {
     "p": "Turn each description into the smallest multiplicity."
    },
    {
     "f": "[[plot -3 6 -20 12 | noyt | fn (x+1)^2(x-4) | pt -1,0 n −1 | pt 4,0 nw 4]]",
     "c": "The graph turns back at $-1$ and passes through at $4$."
    },
    {
     "w": "Multiplicities $2$ and $1$",
     "r": "Even for touching, odd for crossing.",
     "rules": [
      [
       "Repeated factor",
       "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
       ""
      ]
     ],
     "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
    },
    {
     "w": "$2 + 1 = 3$",
     "r": "Add the multiplicities.",
     "rules": [
      [
       "Degree of a product",
       "degrees add: $x^m \\cdot x^n = x^{m+n}$",
       ""
      ]
     ],
     "y": "The highest power of the product comes from multiplying the highest power of each factor."
    },
    {
     "k": "$(x + 1)^2(x - 4)$ has degree $3$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the solution of $x^2 + x - 12 > 0$?",
   "opts": [
    {
     "t": "$(3, \\infty)$",
     "fb": "The left side also works.",
     "ok": false,
     "y": "Kept only the positive root."
    },
    {
     "t": "$(-\\infty, -4) \\cup (3, \\infty)$",
     "fb": "The parabola is above the axis outside its zeros.",
     "ok": true
    },
    {
     "t": "$(-4, 3)$",
     "fb": "There the value is negative.",
     "ok": false,
     "y": "Chose between the zeros."
    },
    {
     "t": "$(-\\infty, -3) \\cup (4, \\infty)$",
     "fb": "The zeros are $-4$ and $3$.",
     "ok": false,
     "y": "Read the factor signs as the zeros."
    }
   ],
   "sol": [
    {
     "p": "Factor, then decide where an upward parabola is positive."
    },
    {
     "w": "$(x + 4)(x - 3) > 0$",
     "r": "Factor the quadratic.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "$a = 1$"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "f": "[[plot -7 6 -15 14 | fd x^2+x-12 ; -4 3 | fn x^2+x-12 ; -7 -4 | fn x^2+x-12 ; 3 6 | open -4,0 3,0 | step 1 5]]",
     "c": "The solid parts are above the $x$-axis."
    },
    {
     "k": "$x = 0$ gives $-12 > 0$, which is false."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function is even?",
   "opts": [
    {
     "t": "$h(x) = (x + 1)^2$",
     "fb": "Its graph is symmetric about $x = -1$.",
     "ok": false,
     "y": "Took symmetry about any line to mean even."
    },
    {
     "t": "$g(x) = x^5 - 4x$",
     "fb": "That one is odd.",
     "ok": false,
     "y": "Chose an odd function."
    },
    {
     "t": "$f(x) = x^6 - 2x^2 + 5$",
     "fb": "Every power is even.",
     "ok": true
    },
    {
     "t": "$k(x) = x^2 + x$",
     "fb": "The odd term breaks it.",
     "ok": false,
     "y": "Looked only at the even term."
    }
   ],
   "sol": [
    {
     "p": "Substitute $-x$ and see which expression does not change."
    },
    {
     "w": "$f(-x) = x^6 - 2x^2 + 5 = f(x)$",
     "r": "Even powers remove the signs.",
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
     "f": "[[plot -3 3 -2 12 | fn x^6-2*x^2+5 | step 1 2]]",
     "c": "The graph is symmetric in the $y$-axis."
    },
    {
     "k": "The two outputs match, $f(1) = f(-1) = 4$, as even symmetry needs."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What are the limits of $p(x) = -x^5 + 4x^3$ at the ends?",
   "opts": [
    {
     "t": "$\\displaystyle\\lim_{x \\to -\\infty} p = -\\infty$ and $\\displaystyle\\lim_{x \\to \\infty} p = \\infty$",
     "fb": "The leading coefficient is negative.",
     "ok": false,
     "y": "Ignored the sign."
    },
    {
     "t": "Both limits are $-\\infty$",
     "fb": "An odd degree gives opposite ends.",
     "ok": false,
     "y": "Treated degree $5$ as even."
    },
    {
     "t": "$\\displaystyle\\lim_{x \\to -\\infty} p = \\infty$ and $\\displaystyle\\lim_{x \\to \\infty} p = -\\infty$",
     "fb": "Odd degree with a negative coefficient.",
     "ok": true
    },
    {
     "t": "Both limits are $\\infty$",
     "fb": "The leading term is $-x^5$.",
     "ok": false,
     "y": "Used the smaller term."
    }
   ],
   "sol": [
    {
     "p": "The leading term $-x^5$ decides both ends."
    },
    {
     "f": "[[plot -4 4 -14 14 | fn -x^5+4*x^3 | step 1 4]]",
     "c": "The left end rises and the right end falls."
    },
    {
     "w": "Right end falls and left end rises",
     "r": "Read the sign and the odd degree.",
     "rules": [
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       ""
      ]
     ],
     "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "k": "A large input gives $p(10) = -96\\,000$, so the right end falls."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the horizontal asymptote of $f(x) = \\dfrac{1 - 4x^2}{2x^2 + x}$?",
   "opts": [
    {
     "t": "$y = 0$",
     "fb": "The degrees are equal.",
     "ok": false,
     "y": "Used the rule for a smaller top."
    },
    {
     "t": "$y = 2$",
     "fb": "The leading coefficient on top is $-4$.",
     "ok": false,
     "y": "Dropped the minus sign."
    },
    {
     "t": "$y = \\dfrac12$",
     "fb": "Put the top coefficient on top.",
     "ok": false,
     "y": "Inverted the ratio."
    },
    {
     "t": "$y = -2$",
     "fb": "$\\dfrac{-4}{2}$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Compare the degrees, then use the leading coefficients."
    },
    {
     "w": "$\\dfrac{-4x^2}{2x^2} = -2$",
     "r": "Divide the leading terms.",
     "rules": [
      [
       "End behavior of a rational function",
       "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
       "equal degrees"
      ]
     ],
     "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
    },
    {
     "f": "[[plot -7 7 -10 8 | fn (1-4*x^2)/(2*x^2+x) ; -7 -0.126 | fn (1-4*x^2)/(2*x^2+x) ; 0.105 7 | vd 0 | ha -2 | open -0.5,-4 | step 1 2]]",
     "c": "Both ends get close to $y = -2$."
    },
    {
     "k": "Testing $x = 1000$ gives nearly $-2$, the horizontal asymptote."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m10",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the slant asymptote of $\\dfrac{x^2 - 3x + 4}{x - 1}$?",
   "opts": [
    {
     "t": "$y = x$",
     "fb": "There is a constant term too.",
     "ok": false,
     "y": "Divided only the leading terms."
    },
    {
     "t": "$y = x + 2$",
     "fb": "Watch the sign.",
     "ok": false,
     "y": "Made a sign slip."
    },
    {
     "t": "$y = x - 2$",
     "fb": "The quotient is $x - 2$ with remainder $2$.",
     "ok": true
    },
    {
     "t": "$y = x - 3$",
     "fb": "Subtract with the divisor.",
     "ok": false,
     "y": "Kept the middle coefficient."
    }
   ],
   "sol": [
    {
     "p": "Divide the top by $x - 1$."
    },
    {
     "w": "$x^2 - 3x + 4 = (x - 1)(x - 2) + 2$",
     "r": "Divide the top by the bottom.",
     "rules": [
      [
       "Slant asymptote",
       "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
       ""
      ]
     ],
     "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
    },
    {
     "f": "[[plot -7 9 -12 10 | fn (x^2-3*x+4)/(x-1) ; -7 0.808 | fn (x^2-3*x+4)/(x-1) ; 1.192 9 | vd 1 | dash 1,-2 | step 1 2]]",
     "c": "The graph gets close to the dashed line $y = x - 2$."
    },
    {
     "k": "Putting $x = 0$ into quotient form gives $(-1)(-2) + 2 = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m11",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What are the zeros of $\\dfrac{x^2 - 1}{x^2 + 3x + 2}$?",
   "opts": [
    {
     "t": "$x = 1$ and $x = -1$",
     "fb": "$x = -1$ makes the bottom $0$.",
     "ok": false,
     "y": "Kept a value that is excluded."
    },
    {
     "t": "$x = 1$ only",
     "fb": "$x = -1$ is not in the domain.",
     "ok": true
    },
    {
     "t": "None",
     "fb": "$x = 1$ works.",
     "ok": false,
     "y": "Thought a common factor removes all zeros."
    },
    {
     "t": "$x = -2$ and $x = -1$",
     "fb": "Those are zeros of the bottom.",
     "ok": false,
     "y": "Used the denominator."
    }
   ],
   "sol": [
    {
     "p": "Zeros of the top that are also zeros of the bottom are not allowed."
    },
    {
     "w": "$\\dfrac{(x - 1)(x + 1)}{(x + 1)(x + 2)}$",
     "r": "Factor the top and the bottom.",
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
     "f": "[[plot -8 6 -8 10 | fn (x-1)/(x+2) ; -8 -2.336 | fn (x-1)/(x+2) ; -1.664 6 | vd -2 | open -1,-2 | tag -1,-2.2 se hole | pt 1,0 ne (1, 0) | step 1 2]]",
     "c": "There is a hole at $x = -1$, and only one zero."
    },
    {
     "k": "At $x = 1$ the value is $0$, and at $x = -1$ the function is undefined."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m12",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Where is the vertical asymptote of $\\dfrac{x + 3}{x^2 - 9}$?",
   "opts": [
    {
     "t": "$y = 0$",
     "fb": "That is horizontal.",
     "ok": false,
     "y": "Gave the end behavior."
    },
    {
     "t": "$x = -3$ only",
     "fb": "That factor cancels.",
     "ok": false,
     "y": "Chose the hole."
    },
    {
     "t": "$x = 3$ and $x = -3$",
     "fb": "$x = -3$ is a hole.",
     "ok": false,
     "y": "Treated every denominator zero as an asymptote."
    },
    {
     "t": "$x = 3$ only",
     "fb": "The factor $x + 3$ cancels.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Factor the denominator and cancel first."
    },
    {
     "w": "$\\dfrac{x + 3}{(x - 3)(x + 3)} = \\dfrac{1}{x - 3}$ for $x \\ne -3$",
     "r": "Cancel the common factor.",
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
     "f": "[[plot -7 9 -5 5 | fn 1/(x-3) ; -7 2.8 | fn 1/(x-3) ; 3.2 9 | vd 3 | open -3,-0.1667 | tag -3,-0.5 s hole | step 1 1]]",
     "c": "The graph has a hole at $x = -3$ and breaks at $x = 3$."
    },
    {
     "k": "Near $x = -3$ the values approach $-\\tfrac16$."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m13",
   "type": "mcq",
   "kind": "First step",
   "stem": "Where is the hole of $\\dfrac{x^2 + 2x - 8}{x - 2}$?",
   "opts": [
    {
     "t": "$(2, 0)$",
     "fb": "Substitute into the simplified form.",
     "ok": false,
     "y": "Read $\\tfrac00$ as $0$."
    },
    {
     "t": "$(2, 6)$",
     "fb": "The simplified function is $x + 4$.",
     "ok": true
    },
    {
     "t": "$(2, -2)$",
     "fb": "The simplified form is $x + 4$.",
     "ok": false,
     "y": "Used the wrong factor."
    },
    {
     "t": "$(-4, 0)$",
     "fb": "That is the zero.",
     "ok": false,
     "y": "Confused the zero with the hole."
    }
   ],
   "sol": [
    {
     "p": "Factor and cancel, then substitute the value of the cancelled factor."
    },
    {
     "w": "$\\dfrac{(x - 2)(x + 4)}{x - 2} = x + 4$ for $x \\ne 2$",
     "r": "Factor and cancel.",
     "rules": [
      [
       "Height of a hole",
       "the $y$-coordinate of a hole is the value of the simplified function there",
       ""
      ]
     ],
     "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
    },
    {
     "f": "[[plot -6 5 -3 10 | fn x+4 | open 2,6 | tag 2,6 nw (2, 6) | step 1 2]]",
     "c": "The graph is the line $y = x + 4$ with one point missing."
    },
    {
     "k": "Just right of the hole, $f(2.001) = 6.001$ approaches the height."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m14",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the coefficient of $x^3$ in $(x + 4)^5$?",
   "opts": [
    {
     "t": "$40$",
     "fb": "$4$ is squared.",
     "ok": false,
     "y": "Used $4$ instead of $4^2$."
    },
    {
     "t": "$640$",
     "fb": "That is for $x^2$.",
     "ok": false,
     "y": "Used the wrong value of $r$."
    },
    {
     "t": "$10$",
     "fb": "The powers of $4$ are needed.",
     "ok": false,
     "y": "Gave only the binomial coefficient."
    },
    {
     "t": "$160$",
     "fb": "$\\dbinom52 \\cdot 4^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The $x^3$ term takes $4$ from two of the five brackets."
    },
    {
     "f": "[[geo auto 280 190 | poly -1.55,-0.4 -0.45,-0.4 -0.45,0.4 -1.55,0.4 | name 0,5 1 | name -1,4 1 | name 1,4 1 | name -2,3 1 | name 0,3 2 | name 2,3 1 | name -3,2 1 | name -1,2 3 | name 1,2 3 | name 3,2 1 | name -4,1 1 | name -2,1 4 | name 0,1 6 | name 2,1 4 | name 4,1 1 | name -5,0 1 | name -3,0 5 | name -1,0 10 | name 1,0 10 | name 3,0 5 | name 5,0 1]]",
     "c": "Row $5$ starts with $x^5$, so the third entry goes with $x^3$."
    },
    {
     "w": "$\\dbinom52 x^3 \\cdot 4^2 = 160x^3$",
     "r": "Substitute $r = 2$.",
     "rules": [
      [
       "Binomial theorem",
       "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
       "$n = 5$, $r = 2$"
      ]
     ],
     "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
    },
    {
     "k": "The coefficient is $\\dbinom52 = 10$, and then $10 \\times 16 = 160$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m15",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f$ has range $[1, 7]$. What is the range of $g(x) = -f(x) + 2$?",
   "opts": [
    {
     "t": "$[1, 7]$",
     "fb": "The graph is flipped and moved.",
     "ok": false,
     "y": "Ignored the reflection."
    },
    {
     "t": "$[-5, 1]$",
     "fb": "Reflect to get $[-7, -1]$, then add $2$.",
     "ok": true
    },
    {
     "t": "$[3, 9]$",
     "fb": "The minus sign must be applied first.",
     "ok": false,
     "y": "Added $2$ without reflecting."
    },
    {
     "t": "$[-9, -3]$",
     "fb": "Add $2$, not subtract.",
     "ok": false,
     "y": "Applied the shift in the wrong direction."
    }
   ],
   "sol": [
    {
     "p": "Reflect the range, then shift it."
    },
    {
     "f": "[[nl -8 8 1 | f: [1,7] | −f: [-7,-1] | g: [-5,1] ]]",
     "c": "Reflect the interval in $0$, then move it $2$ up."
    },
    {
     "w": "$-f$ has range $[-7, -1]$, then $g$ has range $[-5, 1]$",
     "r": "Apply the two changes in order.",
     "rules": [
      [
       "Transformations",
       "$y = a\\,f(b(x - h)) + k$",
       "$a = -1$, $k = 2$"
      ]
     ],
     "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
    },
    {
     "k": "$f = 1$ gives $g = 1$, and $f = 7$ gives $-5$."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m16",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which model best fits the height of a ball thrown upward, ignoring air resistance?",
   "opts": [
    {
     "t": "Rational",
     "fb": "Nothing is divided by time.",
     "ok": false,
     "y": "Picked an unrelated model."
    },
    {
     "t": "Quadratic",
     "fb": "The vertical speed changes at a steady rate.",
     "ok": true
    },
    {
     "t": "Exponential",
     "fb": "The height does not change by a constant factor.",
     "ok": false,
     "y": "Chose fast change to mean exponential."
    },
    {
     "t": "Linear",
     "fb": "The speed is not constant.",
     "ok": false,
     "y": "Ignored gravity."
    }
   ],
   "sol": [
    {
     "p": "Think about how the rate of change of the height behaves."
    },
    {
     "w": "The speed changes by the same amount each second, so the model is quadratic",
     "r": "Link gravity to the rate of change.",
     "rules": [
      [
       "Quadratic rates of change",
       "over equal intervals, the average rates of change of a quadratic change by the same amount each time",
       ""
      ]
     ],
     "y": "For $x^2$ the rates over unit steps are $1$, $3$, $5$: they rise by $2$ every time."
    },
    {
     "f": "[[plot -0.3 4.6 -2 24 | fn 1+20*x-4.9*x^2 ; 0 4.13 | xl time (s) | yl height (m) | step 1 5]]",
     "c": "One example. The height rises, slows and falls along a parabola."
    },
    {
     "k": "The path rises, turns and falls."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-m17",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$P(t) = 3t$ for $0 \\le t \\le 10$ and $P(t) = 30 + 5(t - 10)$ for $t > 10$. What is $P(14)$?",
   "opts": [
    {
     "t": "$30$",
     "fb": "The second rule adds more after $10$.",
     "ok": false,
     "y": "Stopped at the break point."
    },
    {
     "t": "$42$",
     "fb": "That uses the first rule.",
     "ok": false,
     "y": "Used the wrong piece."
    },
    {
     "t": "$100$",
     "fb": "The extra time is $4$, not $14$.",
     "ok": false,
     "y": "Charged $5$ for all $14$."
    },
    {
     "t": "$50$",
     "fb": "$30 + 5 \\times 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Pick the rule for $t = 14$."
    },
    {
     "f": "[[plot -1 17 -5 60 | fn 3*x ; 0 10 | fn 30+5*(x-10) ; 10 16 | guide 14,0 14,50 | pt 10,30 nw (10, 30) | pt 14,50 nw (14, ?) | xl t | yl P | step 2 10]]",
     "c": "At $t = 14$ the point is on the second piece."
    },
    {
     "w": "$14 > 10$, so $P = 30 + 5(4) = 50$",
     "r": "Substitute into the second rule.",
     "rules": [
      [
       "Piecewise function",
       "use the rule whose part of the domain contains the input",
       ""
      ]
     ],
     "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
    },
    {
     "k": "Both rules give $30$ at $t = 10$."
    }
   ],
   "marks": 1,
   "pages": [
    17
   ],
   "calc": true
  },
  {
   "id": "p1-a-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Read a temperature graph",
   "stem": "The graph shows the temperature $T$, in degrees, of an oven at time $t$ minutes.\n\n[[plot -1 14 -20 240 | seg 0,20 4,200 cc | seg 4,200 9,200 cc | seg 9,200 12,120 cc | step 2 40 | xl t | yl T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the intervals where the temperature is increasing and where it is decreasing.",
     "sol": [
      {
       "p": "Read the direction of each part from left to right."
      },
      {
       "w": "Increasing on $(0, 4)$",
       "r": "Read the rising segment.",
       "m": "A1"
      },
      {
       "w": "Decreasing on $(9, 12)$",
       "r": "Read the falling segment.",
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
       "k": "Between $4$ and $9$ the temperature stays at $200$."
      }
     ],
     "ans": "Increasing on $(0, 4)$, decreasing on $(9, 12)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the average rate of change of $T$ from $t = 0$ to $t = 12$, with units.",
     "sol": [
      {
       "p": "Use only the two end points."
      },
      {
       "f": "[[plot -1 14 -20 240 | guide 0,20 4,200 | guide 4,200 9,200 | guide 9,200 12,120 | seg 0,20 12,120 -- | pt 0,20 se (0, 20) | pt 12,120 e (12, 120) | step 2 40 | xl t | yl T]]",
       "c": "Only the two end points count. The solid line joins them."
      },
      {
       "w": "$\\dfrac{120 - 20}{12 - 0}$",
       "r": "Divide the change in temperature by the change in time.",
       "m": "M1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 0$, $q = 12$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "w": "$\\dfrac{25}{3} \\approx 8.33$ degrees per minute",
       "r": "Simplify and give units.",
       "m": "A1"
      },
      {
       "k": "Twelve times the average $8.33$ returns about $100$, the total."
      }
     ],
     "ans": "$\\frac{25}{3}$ degrees per minute"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Estimate a rate",
   "stem": "The table gives the distance $s$, in meters, of a car after $t$ seconds.\n\n$\\begin{array}{c|ccccc} t & 4 & 4.9 & 5 & 5.1 & 6 \\\\ \\hline s & 32 & 48.02 & 50 & 52.02 & 72 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the average rate of change of $s$ on $[4, 6]$, with units.",
     "sol": [
      {
       "p": "Compare the ends of the interval."
      },
      {
       "w": "$\\dfrac{72 - 32}{2} = 20$ m/s",
       "r": "Divide the change in distance by the time.",
       "m": "M1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = 4$, $q = 6$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "w": "The car averages $20$ meters each second.",
       "r": "Explain the meaning.",
       "m": "R1"
      },
      {
       "k": "Adding the change over $20$ units, $32 + 2(20) = 72$, agrees."
      }
     ],
     "ans": "$20$ m/s"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Estimate the rate of change of $s$ at $t = 5$.",
     "sol": [
      {
       "p": "Use the closest inputs on both sides of $5$."
      },
      {
       "w": "$\\dfrac{52.02 - 48.02}{5.1 - 4.9} = 20$",
       "r": "Use $t = 4.9$ and $t = 5.1$.",
       "m": "M1",
       "rules": [
        [
         "Rate of change at a point",
         "average rates of change over smaller and smaller intervals around the point",
         ""
        ]
       ],
       "y": "A very short piece of a smooth curve is almost a straight line, so the slope across it is close to the slope at the point."
      },
      {
       "w": "About $20$ m/s",
       "r": "State the estimate with units.",
       "m": "A1"
      },
      {
       "k": "The one-sided rates are $19.8$ and $20.2$."
      }
     ],
     "ans": "$20$ m/s"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Find the quadratic",
   "stem": "A quadratic function $q$ has $q(0) = 6$, $q(2) = 4$ and $q(4) = 10$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the average rates of change of $q$ on $[0, 2]$ and on $[2, 4]$.",
     "sol": [
      {
       "p": "Compare the outputs across each interval."
      },
      {
       "f": "[[plot -1 6 -1 12 | dots 0,6 2,4 4,10 | seg 0,6 2,4 -- | seg 2,4 4,10 -- | pt 0,6 ne (0, 6) | pt 2,4 s (2, 4) | pt 4,10 e (4, 10) | step 1 2]]",
       "c": "Each rate is the slope of one piece."
      },
      {
       "w": "$\\dfrac{4 - 6}{2} = -1$",
       "r": "Find the first rate.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{10 - 4}{2} = 3$",
       "r": "Find the second rate.",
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
       "k": "A rate that goes from $-1$ to $3$ rises, so the graph is concave up."
      }
     ],
     "ans": "$-1$ and $3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find $q(x)$ in the form $ax^2 + bx + c$.",
     "sol": [
      {
       "p": "The value at $0$ gives $c$. Use the two other points for $a$ and $b$."
      },
      {
       "w": "$c = 6$",
       "r": "Read $q(0)$.",
       "m": "A1",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         ""
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "w": "$4a + 2b + 6 = 4$ and $16a + 4b + 6 = 10$",
       "r": "Substitute $x = 2$ and $x = 4$.",
       "m": "M1"
      },
      {
       "w": "$a = 1$, $b = -3$, so $q(x) = x^2 - 3x + 6$",
       "r": "Solve the two equations.",
       "m": "A1"
      },
      {
       "k": "The table values $q(2) = 4$ and $q(4) = 10$ fit the formula."
      }
     ],
     "ans": "$x^2 - 3x + 6$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Turning points",
   "stem": "Use a graphing calculator. $f(x) = x^3 - 6x^2 + 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of the local maximum and local minimum.",
     "sol": [
      {
       "p": "Graph $f$ and use the maximum and minimum commands."
      },
      {
       "f": "[[plot -2 7 -30 12 | fn x^3-6x^2+5 | step 1 10]]",
       "c": "The graph shows a hill and a valley."
      },
      {
       "w": "Local maximum $(0, 5)$",
       "r": "In Graph, choose G-Solv, then MAX.",
       "m": "A1"
      },
      {
       "w": "Local minimum $(4, -27)$",
       "r": "Choose MIN.",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "The minimum value comes from $64 - 96 + 5 = -27$."
      }
     ],
     "ans": "Maximum $(0, 5)$, minimum $(4, -27)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the intervals where $f$ is decreasing and where it is increasing.",
     "sol": [
      {
       "p": "The turning points divide the graph."
      },
      {
       "w": "Decreasing on $(0, 4)$",
       "r": "Read the part between the two turns.",
       "m": "A1"
      },
      {
       "w": "Increasing on $(-\\infty, 0)$ and $(4, \\infty)$",
       "r": "Read the outer parts.",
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
       "k": "A positive leading coefficient makes the right end rise."
      }
     ],
     "ans": "Decreasing on $(0, 4)$, increasing elsewhere"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "p1-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Write from zeros",
   "stem": "A polynomial $p$ of degree $3$ has real coefficients, leading coefficient $1$, and zeros $-2$ and $1 + 2i$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "State the third zero.",
     "sol": [
      {
       "p": "Non-real zeros come in conjugate pairs."
      },
      {
       "f": "[[geo auto 230 230 | arr -2.7,0 2.7,0 | arr 0,-2.7 0,2.7 | tag 2.7,0 e Re | tag 0,2.7 n Im | arr 0,0 -2,0 | dot -2,0 | tag -2,0 nw −2 | arr 0,0 1,2 | dot 1,2 | tag 1,2 e 1 + 2i | arr 0,0 1,-2 | dot 1,-2 | tag 1,-2 e ?]]",
       "c": "With real coefficients, the non-real zeros are mirror images."
      },
      {
       "w": "$1 - 2i$",
       "r": "Take the conjugate.",
       "m": "A1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 1$, $q = 2$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "k": "There are three zeros for degree $3$."
      }
     ],
     "ans": "$1 - 2i$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $p(x)$ in standard form.",
     "sol": [
      {
       "p": "Multiply the conjugate pair first."
      },
      {
       "w": "$(x - 1 - 2i)(x - 1 + 2i) = x^2 - 2x + 5$",
       "r": "Multiply the pair.",
       "m": "M1",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = x - 1$, $b = 2$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "$p(x) = (x + 2)(x^2 - 2x + 5)$",
       "r": "Include the real zero.",
       "m": "M1"
      },
      {
       "w": "$p(x) = x^3 + x + 10$",
       "r": "Multiply out the brackets.",
       "m": "A1"
      },
      {
       "k": "Substituting $-2$ into the factor test gives $-8 - 2 + 10 = 0$."
      }
     ],
     "ans": "$x^3 + x + 10$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Solve by factoring",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $x^3 + 2x^2 - 8x$ completely.",
     "sol": [
      {
       "p": "Take out the common factor first."
      },
      {
       "w": "$x(x^2 + 2x - 8)$",
       "r": "Take out $x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         ""
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x(x + 4)(x - 2)$",
       "r": "Factor the trinomial.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 4$, $q = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "A second point, $x = 1$, gives $-5$ from both the factors and the expansion."
      }
     ],
     "ans": "$x(x + 4)(x - 2)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $x^3 + 2x^2 - 8x \\le 0$.",
     "sol": [
      {
       "p": "Three zeros split the line into four parts."
      },
      {
       "w": "Zeros: $-4$, $0$, $2$",
       "r": "Set each factor to zero.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 4 -14 20 | fd x^3+2*x^2-8*x | fn x^3+2*x^2-8*x ; -6 -4 | fn x^3+2*x^2-8*x ; 0 2 | dots -4,0 0,0 2,0 | step 1 4]]",
       "c": "The solid parts are on or below the $x$-axis."
      },
      {
       "w": "Signs: negative, positive, negative, positive",
       "r": "Test one value in each part.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         ""
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$(-\\infty, -4] \\cup [0, 2]$",
       "r": "Keep the negative parts and the zeros.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "$x = 1$ gives $-5$, which is $\\le 0$."
      }
     ],
     "ans": "$(-\\infty, -4] \\cup [0, 2]$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Symmetry",
   "stem": "$f(x) = 5x^3 - x$ and $g(x) = \\dfrac{x^2}{x^4 + 1}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Decide whether $f$ is even, odd or neither.",
     "sol": [
      {
       "p": "Work out $f(-x)$ and compare."
      },
      {
       "w": "$f(-x) = -5x^3 + x = -f(x)$",
       "r": "Replace $x$ by $-x$.",
       "m": "M1",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         ""
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "$f$ is odd",
       "r": "Name the property.",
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
       "f": "[[plot -2 2 -6 6 | fn 5*x^3-x | step 1 2]]",
       "c": "Half a turn about the origin gives the same graph."
      },
      {
       "k": "Symmetry holds at one pair: $f(1) = 4$ and $f(-1) = -4$."
      }
     ],
     "ans": "Odd"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Decide whether $g$ is even, odd or neither.",
     "sol": [
      {
       "p": "Both powers in $g$ are even, so test with $-x$."
      },
      {
       "w": "$g(-x) = \\dfrac{(-x)^2}{(-x)^4 + 1} = g(x)$",
       "r": "Replace $x$ by $-x$.",
       "m": "M1",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         ""
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "$g$ is even",
       "r": "Name the property.",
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
       "f": "[[plot -4 4 -0.2 0.8 | fn x^2/(x^4+1) | step 1 0.2]]",
       "c": "The graph is symmetric in the $y$-axis."
      },
      {
       "k": "Equal values at $2$ and $-2$, both $\\tfrac4{17}$, fit even symmetry."
      }
     ],
     "ans": "Even"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Ends and intercepts",
   "stem": "$p(x) = -(x + 2)^3(x - 5)^2$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "State the degree of $p$ and describe its end behavior with limits.",
     "sol": [
      {
       "p": "Multiply the leading terms with their signs."
      },
      {
       "w": "Leading term $-x^5$, so the degree is $5$",
       "r": "Multiply the leading terms of the factors.",
       "m": "M1",
       "rules": [
        [
         "Degree of a product",
         "degrees add: $x^m \\cdot x^n = x^{m+n}$",
         "$3 + 2 = 5$"
        ]
       ],
       "y": "The highest power of the product comes from multiplying the highest power of each factor."
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to \\infty} p(x) = -\\infty$",
       "r": "Follow the right end.",
       "m": "A1"
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to -\\infty} p(x) = \\infty$",
       "r": "Follow the left end.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "$p(10)$ is negative and $p(-10)$ is positive."
      }
     ],
     "ans": "Degree $5$; $-\\infty$ on the right and $\\infty$ on the left"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the zeros and whether the graph crosses or touches the axis at each.",
     "sol": [
      {
       "p": "Use the multiplicities."
      },
      {
       "w": "$-2$, multiplicity $3$: crosses",
       "r": "Odd multiplicity.",
       "m": "A1"
      },
      {
       "w": "$5$, multiplicity $2$: touches",
       "r": "Even multiplicity.",
       "m": "A1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         ""
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "f": "[[plot -4 7 -500 300 | fn -(x+2)^3*(x-5)^2 | pt -2,0 ne (−2, 0) | pt 5,0 n (5, 0) | step 1 100]]",
       "c": "The graph crosses at $-2$ and touches at $5$."
      },
      {
       "k": "The graph stays on one side near $5$."
      }
     ],
     "ans": "Crosses at $-2$, touches at $5$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A fish population",
   "stem": "The population of fish in a lake, in hundreds, after $t$ years is modeled by $N(t) = \\dfrac{60t + 20}{t + 4}$, where $t \\ge 0$.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the horizontal asymptote of $N$.",
     "sol": [
      {
       "p": "The degrees are equal, so use the leading coefficients."
      },
      {
       "w": "$\\dfrac{60t}{t} = 60$",
       "r": "Divide the leading terms.",
       "m": "M1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "equal degrees"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "w": "$y = 60$",
       "r": "Write the asymptote.",
       "m": "A1"
      },
      {
       "k": "After a long time the population is about $59.8$ hundred, still under the limit."
      }
     ],
     "ans": "$y = 60$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Interpret the asymptote and the value $N(0)$ in context.",
     "sol": [
      {
       "p": "Say what the model predicts at the start and far in the future."
      },
      {
       "w": "$N(0) = 5$, so there are $500$ fish at the start.",
       "r": "Substitute $t = 0$.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 60 -6 72 | fn (60*x+20)/(x+4) ; 0 60 | ha 60 | pt 0,5 e (0, 5) | xl t (years) | yl N (hundreds) | step 10 10]]",
       "c": "The curve climbs towards the dashed line but does not reach it."
      },
      {
       "w": "As time passes, the population approaches $6000$ fish but stays below it.",
       "r": "Explain the asymptote.",
       "m": "R1"
      },
      {
       "k": "$60$ hundreds is $6000$."
      }
     ],
     "ans": "Starts at $500$ fish and approaches $6000$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Slant asymptote",
   "stem": "$r(x) = \\dfrac{2x^2 + 7x + 1}{x + 2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the slant asymptote.",
     "sol": [
      {
       "p": "Divide by $x + 2$ using $r = -2$."
      },
      {
       "w": "$2x^2 + 7x + 1 = (x + 2)(2x + 3) - 5$",
       "r": "Divide the top by the bottom.",
       "m": "M1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = -2$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "$r(x) = 2x + 3 - \\dfrac{5}{x + 2}$",
       "r": "Write quotient and remainder.",
       "m": "A1",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         ""
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "w": "$y = 2x + 3$",
       "r": "Keep the line.",
       "m": "A1",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         ""
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "The two expressions for $r(0)$ agree on $0.5$."
      }
     ],
     "ans": "$y = 2x + 3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the vertical asymptote.",
     "sol": [
      {
       "p": "The denominator is zero there."
      },
      {
       "w": "$x = -2$",
       "r": "Set $x + 2 = 0$.",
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
       "f": "[[plot -9 6 -20 18 | fn (2*x^2+7*x+1)/(x+2) ; -9 -2.262 | fn (2*x^2+7*x+1)/(x+2) ; -1.737 6 | vd -2 | dash 2,3 | step 1 4]]",
       "c": "The two dashed lines are the asymptotes."
      },
      {
       "k": "The top at $-2$ is $-5$, not $0$."
      }
     ],
     "ans": "$x = -2$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Rational inequality",
   "stem": "Solve $\\dfrac{x + 1}{x - 4} > 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Rewrite the inequality as a single fraction compared with $0$.",
     "sol": [
      {
       "p": "Never multiply by an expression whose sign is unknown. Move everything to one side."
      },
      {
       "w": "$\\dfrac{x + 1}{x - 4} - 2 > 0$",
       "r": "Subtract $2$.",
       "m": "M1",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$\\dfrac{9 - x}{x - 4} > 0$",
       "r": "Combine with the common denominator.",
       "m": "A1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         ""
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "One input from the last region, $5$, makes the fraction $4$, which is positive."
      }
     ],
     "ans": "$\\dfrac{9 - x}{x - 4} > 0$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve it.",
     "sol": [
      {
       "p": "Test the parts between the critical values $4$ and $9$."
      },
      {
       "f": "[[plot -4 13 -8 12 | fn (x+1)/(x-4) ; -4 3.439 | fn (x+1)/(x-4) ; 4.459 13 | vd 4 | ha 2 | open 9,2 | step 1 2]]",
       "c": "The graph of $y = \\dfrac{x + 1}{x - 4}$ is above the dashed line $y = 2$ between $4$ and $9$."
      },
      {
       "w": "Positive only between $4$ and $9$",
       "r": "Test $x = 0$, $5$ and $10$.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "$(4, 9)$",
       "r": "Write the interval.",
       "m": "A1"
      },
      {
       "k": "$x = 5$ gives $6 > 2$, and $x = 10$ gives $1.83 > 2$, which is false."
      }
     ],
     "ans": "$(4, 9)$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "One asymptote or two?",
   "stem": "$s(x) = \\dfrac{x + 5}{x^2 - 2x - 15}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the vertical asymptotes.",
     "sol": [
      {
       "p": "Factor the denominator and check for common factors."
      },
      {
       "w": "$x^2 - 2x - 15 = (x - 5)(x + 3)$",
       "r": "Factor the top and the bottom.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -5$, $q = 3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 5$ and $x = -3$",
       "r": "Neither cancels with $x + 5$.",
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
       "k": "The top is $10$ at $5$ and $2$ at $-3$."
      }
     ],
     "ans": "$x = 5$ and $x = -3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the one-sided limits of $s$ at $x = 5$.",
     "sol": [
      {
       "p": "Near $5$ the top and $x + 3$ are positive."
      },
      {
       "f": "[[plot -8 11 -6 6 | fn (x+5)/(x^2-2*x-15) ; -8 -3.048 | fn (x+5)/(x^2-2*x-15) ; -2.952 4.781 | fn (x+5)/(x^2-2*x-15) ; 5.209 11 | vd -3 | vd 5 | step 2 2]]",
       "c": "Look at the two sides of $x = 5$."
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to 5^{-}} s(x) = -\\infty$",
       "r": "Just below $5$, $x - 5$ is negative.",
       "m": "A1"
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to 5^{+}} s(x) = \\infty$",
       "r": "Just above $5$, it is positive.",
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
       "k": "Using the model slightly past the point, $s(5.1) = 12.47$."
      }
     ],
     "ans": "$-\\infty$ from the left and $\\infty$ from the right"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Find the hole",
   "stem": "$h(x) = \\dfrac{2x^2 - 8}{x - 2}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Simplify $h(x)$ and state the excluded value.",
     "sol": [
      {
       "p": "Factor and cancel."
      },
      {
       "w": "$\\dfrac{2(x - 2)(x + 2)}{x - 2} = 2x + 4$",
       "r": "Factor and cancel.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x \\ne 2$",
       "r": "State the excluded value.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "The starting value $h(0) = 4$ matches the picture."
      }
     ],
     "ans": "$2x + 4$, $x \\ne 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the coordinates of the hole.",
     "sol": [
      {
       "p": "Substitute into the simplified form."
      },
      {
       "w": "$2(2) + 4 = 8$",
       "r": "Find the height.",
       "m": "M1",
       "rules": [
        [
         "Height of a hole",
         "the $y$-coordinate of a hole is the value of the simplified function there",
         ""
        ]
       ],
       "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
      },
      {
       "w": "$(2, 8)$",
       "r": "Write the point.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 5 -4 14 | fn 2*x+4 | open 2,8 | tag 2,8 nw (2, 8) | step 1 2]]",
       "c": "The graph is the line $y = 2x + 4$ with one point missing."
      },
      {
       "k": "Approaching the gap from the right, $h(2.001) = 8.002$."
      }
     ],
     "ans": "$(2, 8)$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Divide",
   "stem": "$P(x) = x^3 - 2x^2 + 3x + 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Divide $P(x)$ by $x - 3$, giving the quotient and remainder.",
     "sol": [
      {
       "p": "Use synthetic division with $3$."
      },
      {
       "w": "Quotient $x^2 + x + 6$",
       "r": "Carry out the division.",
       "m": "M1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = 3$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "Remainder $19$",
       "r": "Read the last number.",
       "m": "A1"
      },
      {
       "k": "Multiplying the quotient by $x - 3$ and adding $19$ rebuilds $P(x)$."
      }
     ],
     "ans": "Quotient $x^2 + x + 6$, remainder $19$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Without dividing again, find the remainder when $P(x)$ is divided by $x + 1$.",
     "sol": [
      {
       "p": "Use the remainder theorem."
      },
      {
       "w": "$P(-1) = -1 - 2 - 3 + 1$",
       "r": "Substitute $-1$.",
       "m": "M1",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = -1$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "$-5$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Each term was taken with the right sign."
      }
     ],
     "ans": "$-5$"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Move a graph",
   "stem": "The graph of $f$ has vertex $(2, 5)$, domain $[0, 6]$ and range $[-11, 5]$. Let $g(x) = f(x + 4) - 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the vertex of $g$.",
     "sol": [
      {
       "p": "An inside change moves left and an outside change moves down."
      },
      {
       "f": "[[plot -5 7 -15 8 | fn 5-(x-2)^2 ; 0 6 | fd 2-(x+2)^2 ; -4 2 | arr 2,5 -2,2 | pt 2,5 ne (2, 5) | pt -2,2 nw (?, ?) | step 1 3]]",
       "c": "One example of $f$. Every point moves $4$ left and $3$ down."
      },
      {
       "w": "$(2 - 4, 5 - 3)$",
       "r": "Apply both shifts.",
       "m": "M1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         ""
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "$(-2, 2)$",
       "r": "Collect the like terms.",
       "m": "A1"
      },
      {
       "k": "Applying the shift to a known point gives $g(-2) = f(2) - 3 = 2$."
      }
     ],
     "ans": "$(-2, 2)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the domain and range of $g$.",
     "sol": [
      {
       "p": "Shift the domain left and the range down."
      },
      {
       "w": "Domain $[-4, 2]$",
       "r": "Subtract $4$ from each end.",
       "m": "A1"
      },
      {
       "w": "Range $[-14, 2]$",
       "r": "Subtract $3$ from each end.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         ""
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The lengths of the domain and range do not change."
      }
     ],
     "ans": "Domain $[-4, 2]$, range $[-14, 2]$"
    }
   ],
   "marks": 4,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f16",
   "type": "frq",
   "level": "On-level",
   "title": "Which model?",
   "stem": "The table gives values of a function.\n\n$\\begin{array}{c|ccccc} x & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & 1 & 4 & 15 & 40 & 85 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the first, second and third differences.",
     "sol": [
      {
       "p": "Subtract neighboring values three times."
      },
      {
       "f": "[[geo auto 330 170 | name 0,3 1 | name 3,3 4 | name 6,3 15 | name 9,3 40 | name 12,3 85 | name 1.5,2 3 | name 4.5,2 11 | name 7.5,2 25 | name 10.5,2 45 | seg 0.3,2.75 1.15,2.28 | seg 2.7,2.75 1.85,2.28 | seg 3.3,2.75 4.15,2.28 | seg 5.7,2.75 4.85,2.28 | seg 6.3,2.75 7.15,2.28 | seg 8.7,2.75 7.85,2.28 | seg 9.3,2.75 10.15,2.28 | seg 11.7,2.75 10.85,2.28 | name 3,1 8 | name 6,1 14 | name 9,1 20 | seg 1.8,1.75 2.65,1.28 | seg 4.2,1.75 3.35,1.28 | seg 4.8,1.75 5.65,1.28 | seg 7.2,1.75 6.35,1.28 | seg 7.8,1.75 8.65,1.28 | seg 10.2,1.75 9.35,1.28 | name 4.5,0 6 | name 7.5,0 6 | seg 3.3,0.75 4.15,0.28 | seg 5.7,0.75 4.85,0.28 | seg 6.3,0.75 7.15,0.28 | seg 8.7,0.75 7.85,0.28]]",
       "c": "Keep taking differences until a row is constant."
      },
      {
       "w": "First: $3, 11, 25, 45$",
       "r": "Subtract the values.",
       "m": "A1",
       "rules": [
        [
         "Third differences",
         "for equal steps in $x$, constant third differences mean a cubic",
         ""
        ]
       ],
       "y": "In $ax^3 + bx^2 + cx + d$ with steps of $1$, the third difference is always $6a$."
      },
      {
       "w": "Second: $8, 14, 20$, and third: $6, 6$",
       "r": "Subtract twice more.",
       "m": "A1"
      },
      {
       "k": "The last row has two equal numbers."
      }
     ],
     "ans": "First $3, 11, 25, 45$; second $8, 14, 20$; third $6, 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Name the best model type and justify it.",
     "sol": [
      {
       "p": "The first row of constant differences gives the degree."
      },
      {
       "w": "Cubic",
       "r": "Constant third differences mean degree $3$.",
       "m": "A1",
       "rules": [
        [
         "Third differences",
         "for equal steps in $x$, constant third differences mean a cubic",
         ""
        ]
       ],
       "y": "In $ax^3 + bx^2 + cx + d$ with steps of $1$, the third difference is always $6a$."
      },
      {
       "w": "Because the third differences are both $6$",
       "r": "Give the reason.",
       "m": "R1"
      },
      {
       "k": "Evaluating $x^3 + x^2 + x + 1$ at $0$ to $4$ returns $1, 4, 15, 40, 85$."
      }
     ],
     "ans": "Cubic, since the third differences are constant"
    }
   ],
   "marks": 4,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f17",
   "type": "frq",
   "level": "On-level",
   "title": "A regression",
   "stem": "Use a calculator. The table gives a quantity $y$ at time $x$.\n\n$\\begin{array}{c|ccccc} x & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & 1.2 & 4.1 & 5.0 & 4.2 & 1.1 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find a quadratic regression model, with coefficients to three decimal places.",
     "sol": [
      {
       "p": "Enter the lists and choose quadratic regression."
      },
      {
       "w": "$y = -0.979x^2 + 3.904x + 1.183$",
       "r": "In Statistics, choose CALC, then REG, then x^2.",
       "m": "A1"
      },
      {
       "k": "At $x = 2$ the model gives about $5.08$, close to the recorded $5.0$."
      },
      {
       "w": "[[plot -1 5 -1 7 | dots 0,1.2 1,4.1 2,5.0 3,4.2 4,1.1 | fn -0.979x^2+3.904x+1.183 ; 0 4]]",
       "r": "The curve passes close to the points.",
       "m": "R1"
      }
     ],
     "ans": "$y = -0.979x^2 + 3.904x + 1.183$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Use the model to find the maximum value of $y$ and where it happens.",
     "sol": [
      {
       "p": "The model is a parabola opening down, so find its vertex."
      },
      {
       "w": "$x = -\\dfrac{3.904}{2(-0.979)} = 1.99$",
       "r": "Find the axis of symmetry.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -0.979$, $b = 3.904$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y \\approx 5.08$ at $x \\approx 1.99$",
       "r": "Substitute into the model.",
       "m": "A1"
      },
      {
       "k": "The data point $(2, 5.0)$ is close to the maximum."
      }
     ],
     "ans": "About $5.08$ at $x \\approx 1.99$"
    }
   ],
   "marks": 4,
   "pages": [
    17
   ],
   "calc": true
  },
  {
   "id": "p1-a-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "A cubic, three ways",
   "stem": "Use a graphing calculator where needed. $f(x) = -x^3 + 6x^2$ for $0 \\le x \\le 6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the average rate of change of $f$ on $[0, 3]$ and on $[3, 6]$.",
     "sol": [
      {
       "p": "Compare the values at the ends of each interval."
      },
      {
       "w": "$\\dfrac{f(3) - 0}{3} = \\dfrac{27}{3} = 9$",
       "r": "Use $f(3) = 27$.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{0 - 27}{3} = -9$",
       "r": "Use $f(6) = 0$.",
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
       "k": "The function rises then falls, so the rates have opposite signs."
      }
     ],
     "ans": "$9$ and $-9$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the global maximum of $f$ on its domain, with the value of $x$.",
     "sol": [
      {
       "p": "Compare the turning point with the two ends."
      },
      {
       "f": "[[plot -1 7 -5 40 | fn -x^3+6x^2 ; 0 6 | step 1 10]]",
       "c": "The curve rises to a hill and returns to 0."
      },
      {
       "w": "Local maximum at $x = 4$",
       "r": "Use MAX on the graph.",
       "m": "M1"
      },
      {
       "w": "$f(4) = -64 + 96 = 32$",
       "r": "Find the height.",
       "m": "A1"
      },
      {
       "w": "$32$ is larger than $f(0) = 0$ and $f(6) = 0$",
       "r": "Compare with the ends.",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "$f(3) = 27$ and $f(5) = 25$ are both smaller."
      }
     ],
     "ans": "Maximum $32$ at $x = 4$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The graph changes concavity at $x = 2$. State where $f$ is concave up and where it is concave down on the domain.",
     "sol": [
      {
       "p": "A positive-to-negative change of bending happens at the inflection point."
      },
      {
       "w": "Concave up on $(0, 2)$",
       "r": "Read the start of the graph.",
       "m": "A1"
      },
      {
       "w": "Concave down on $(2, 6)$",
       "r": "Read the rest of the graph.",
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
       "k": "Near $x = 0$ the graph gets steeper, and after $x = 2$ it gets less steep."
      }
     ],
     "ans": "Up on $(0, 2)$, down on $(2, 6)$"
    }
   ],
   "marks": 7,
   "pages": [
    1,
    4,
    2
   ],
   "calc": true
  },
  {
   "id": "p1-a-s-f19",
   "type": "frq",
   "level": "Multistage",
   "title": "A cubic from its zeros",
   "stem": "$p(x) = (x + 1)(x - 2)(x - 4)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $p(x)$ in standard form.",
     "sol": [
      {
       "p": "Multiply two factors first."
      },
      {
       "w": "$(x + 1)(x - 2) = x^2 - x - 2$",
       "r": "Multiply the first two factors.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$p(x) = x^3 - 5x^2 + 2x + 8$",
       "r": "Multiply by $x - 4$.",
       "m": "A1"
      },
      {
       "k": "The intercept agrees with the factors: $(1)(-2)(-4) = 8$."
      }
     ],
     "ans": "$x^3 - 5x^2 + 2x + 8$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $p(x) \\le 0$.",
     "sol": [
      {
       "p": "Three zeros split the line into four parts."
      },
      {
       "w": "Zeros: $-1$, $2$, $4$",
       "r": "Read them from the factors.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 5 -8 12 | fn (x+1)(x-2)(x-4) | step 1 4]]",
       "c": "The sign changes at each zero, because each one is crossed."
      },
      {
       "w": "Signs: negative, positive, negative, positive",
       "r": "Test one value in each part.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         ""
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$(-\\infty, -1] \\cup [2, 4]$",
       "r": "Keep the negative parts and the zeros.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "Reading two points back, $p(3) = -4$ and $p(0) = 8$."
      }
     ],
     "ans": "$(-\\infty, -1] \\cup [2, 4]$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Describe the end behavior of $p$ with limits.",
     "sol": [
      {
       "p": "Odd degree with a positive leading coefficient."
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to \\infty} p(x) = \\infty$",
       "r": "Follow the right end.",
       "m": "A1"
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to -\\infty} p(x) = -\\infty$",
       "r": "Follow the left end.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "The signs match the outer intervals found above."
      }
     ],
     "ans": "$\\infty$ on the right, $-\\infty$ on the left"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    6,
    8
   ],
   "calc": false
  },
  {
   "id": "p1-a-s-f20",
   "type": "frq",
   "level": "Multistage",
   "title": "A full rational function",
   "stem": "$r(x) = \\dfrac{(x - 1)(x + 2)}{(x - 1)(x - 3)}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of the hole.",
     "sol": [
      {
       "p": "Cancel the common factor, then substitute."
      },
      {
       "w": "$r(x) = \\dfrac{x + 2}{x - 3}$ for $x \\ne 1$",
       "r": "Cancel $x - 1$.",
       "m": "M1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         ""
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "Hole $\\left(1, -\\dfrac32\\right)$",
       "r": "Substitute $x = 1$.",
       "m": "A1",
       "rules": [
        [
         "Height of a hole",
         "the $y$-coordinate of a hole is the value of the simplified function there",
         ""
        ]
       ],
       "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
      },
      {
       "k": "Dividing the two signs gives $\\dfrac{3}{-2} = -1.5$, a negative number."
      }
     ],
     "ans": "$\\left(1, -\\frac32\\right)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the vertical and horizontal asymptotes.",
     "sol": [
      {
       "p": "Use the simplified function."
      },
      {
       "w": "$x = 3$",
       "r": "The factor $x - 3$ does not cancel.",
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
       "w": "$y = 1$",
       "r": "The degrees are equal.",
       "m": "A1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "equal degrees"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "k": "The graph has nearly reached its asymptote by $x = 1000$, with height $1.005$."
      }
     ],
     "ans": "$x = 3$ and $y = 1$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $r(x) \\le 0$.",
     "sol": [
      {
       "p": "Use the zeros and excluded values of the original function."
      },
      {
       "w": "Zero at $x = -2$; excluded $x = 1$ and $x = 3$",
       "r": "List the critical values.",
       "m": "A1"
      },
      {
       "f": "[[plot -7 11 -8 10 | fn (x+2)/(x-3) ; -7 2.442 | fn (x+2)/(x-3) ; 3.558 11 | vd 3 | ha 1 | open 1,-1.5 | pt -2,0 nw (−2, 0) | step 1 2]]",
       "c": "Look for the part on or below the $x$-axis. Leave out the hole."
      },
      {
       "w": "$\\dfrac{x + 2}{x - 3} \\le 0$ between $-2$ and $3$",
       "r": "Test the parts.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "$[-2, 1) \\cup (1, 3)$",
       "r": "Remove the hole at $x = 1$.",
       "m": "A1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         ""
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "The $y$-intercept $-\\tfrac23$ sits where the sketch crosses the axis."
      }
     ],
     "ans": "$[-2, 1) \\cup (1, 3)$"
    }
   ],
   "marks": 7,
   "pages": [
    9,
    11,
    12,
    13
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "p1-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A balloon is inflated so that the volume of air rises at a constant rate. Its radius $r(t)$ grows. Which describes the graph of $r$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "Increasing and concave down",
     "fb": "Each new cubic centimeter adds less to a larger radius.",
     "ok": true
    },
    {
     "t": "Increasing and linear",
     "fb": "The volume is linear, not the radius.",
     "ok": false,
     "y": "Gave the radius the volume's behavior."
    },
    {
     "t": "Decreasing and concave up",
     "fb": "The radius gets bigger.",
     "ok": false,
     "y": "Took slower growth for a decrease."
    },
    {
     "t": "Increasing and concave up",
     "fb": "A bigger balloon needs more air for the same growth.",
     "ok": false,
     "y": "Matched a constant inflow with a speeding radius."
    }
   ],
   "sol": [
    {
     "p": "Compare how much radius one unit of air adds when the balloon is small and when it is large."
    },
    {
     "f": "[[plot 0 10 0 3 | noxt | noyt | fn cbrt(x) ; 0 10 | xl t | yl r]]",
     "c": "The curve keeps rising, but it gets flatter."
    },
    {
     "w": "The same air adds less radius as the balloon grows",
     "r": "Compare a small and a large balloon.",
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
     "k": "Doubling the radius needs $8$ times the volume."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The average rate of change of $g$ on $[2, 5]$ is $-4$, and $g(2) = 10$. What is $g(5)$?",
   "opts": [
    {
     "t": "$14$",
     "fb": "Add three times the rate, with its sign.",
     "ok": false,
     "y": "Added the rate with the wrong sign once."
    },
    {
     "t": "$-2$",
     "fb": "$10 + 3(-4)$.",
     "ok": true
    },
    {
     "t": "$22$",
     "fb": "The rate is negative.",
     "ok": false,
     "y": "Ignored the negative sign."
    },
    {
     "t": "$6$",
     "fb": "The rate applies over $3$ units.",
     "ok": false,
     "y": "Added the rate once."
    }
   ],
   "sol": [
    {
     "p": "The change in output is the rate times the change in input."
    },
    {
     "f": "[[plot -1 7 -4 12 | seg 2,10 5,-2 -- | guide 2,10 5,10 | guide 5,10 5,-2 | pt 2,10 w (2, 10) | pt 5,-2 se (5, ?) | tag 3.5,10 n 3 | tag 5,4 e −4 × 3 | step 1 2]]",
     "c": "From the first point go $3$ across and $4 \\times 3$ down."
    },
    {
     "w": "$g(5) = 10 + (-4)(5 - 2) = -2$",
     "r": "Rearrange the rate formula.",
     "rules": [
      [
       "Average rate of change",
       "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
       "$p = 2$, $q = 5$"
      ]
     ],
     "y": "It is the slope of the straight line that joins the two points of the graph."
    },
    {
     "k": "Working backwards, $\\dfrac{-2 - 10}{3}$ returns the rate $-4$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p1-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which could be the graph of a function whose average rates of change on equal intervals rise by the same amount?",
   "opts": [
    {
     "t": "A straight line",
     "fb": "Its rates do not change.",
     "ok": false,
     "y": "Took \"steadily rising\" to mean a line."
    },
    {
     "t": "A horizontal line",
     "fb": "Its rates are all $0$.",
     "ok": false,
     "y": "Chose a constant function."
    },
    {
     "t": "A parabola that opens downward",
     "fb": "Its rates fall.",
     "ok": false,
     "y": "Mixed up the direction of the rates."
    },
    {
     "t": "A parabola that opens upward",
     "fb": "Its rate rises steadily.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Relate the change of the rates to the shape."
    },
    {
     "f": "[[plot -0.5 4.5 -1 11 | dots 0,1 1,1.5 2,3 3,5.5 4,9 | seg 0,1 1,1.5 -- | seg 1,1.5 2,3 -- | seg 2,3 3,5.5 -- | seg 3,5.5 4,9 -- | tag 0.5,1.2 n 0.5 | tag 1.5,2.3 nw 1.5 | tag 2.5,4.3 nw 2.5 | tag 3.5,7.3 nw 3.5 | step 1 2]]",
     "c": "One example. The slopes rise by the same amount each time."
    },
    {
     "w": "Rates that rise by a constant amount describe a quadratic with positive second difference",
     "r": "Name the model.",
     "rules": [
      [
       "Quadratic rates of change",
       "over equal intervals, the average rates of change of a quadratic change by the same amount each time",
       ""
      ]
     ],
     "y": "For $x^2$ the rates over unit steps are $1$, $3$, $5$: they rise by $2$ every time."
    },
    {
     "k": "$x^2$ has rates $1, 3, 5$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The graph of $f$ has one point of inflection at $x = 1$, is concave up on the left and concave down on the right. What happens to the rate of change of $f$ at $x = 1$?",
   "opts": [
    {
     "t": "It changes from increasing to decreasing",
     "fb": "That is what concavity says.",
     "ok": true
    },
    {
     "t": "It becomes negative",
     "fb": "The sign of the rate is a separate fact.",
     "ok": false,
     "y": "Mixed up increasing rate and positive rate."
    },
    {
     "t": "It changes from decreasing to increasing",
     "fb": "That is the reverse change.",
     "ok": false,
     "y": "Swapped the two concavities."
    },
    {
     "t": "It becomes $0$",
     "fb": "Inflection does not force a flat point.",
     "ok": false,
     "y": "Confused inflection with a turning point."
    }
   ],
   "sol": [
    {
     "p": "Translate concavity into the rate of change."
    },
    {
     "f": "[[plot -3 5 -5 5 | fn 3*(x-1)-(x-1)^3/3 | seg 0.2,-2.4 1.8,2.4 -- | pt 1,0 se x = 1 | step 1 1]]",
     "c": "One example. The slope grows up to $x = 1$ and then gets smaller."
    },
    {
     "w": "Concave up: rate increasing. Concave down: rate decreasing.",
     "r": "Apply to each side.",
     "rules": [
      [
       "Point of inflection",
       "a point where the graph changes from concave up to concave down, or the reverse",
       ""
      ]
     ],
     "y": "The rate of change stops increasing and starts decreasing there, or the reverse."
    },
    {
     "k": "$-x^3 + 3x^2$ behaves this way at $x = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "p1-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which could be a polynomial with real coefficients, degree $4$, and zeros $1$, $-1$ and $3i$?",
   "opts": [
    {
     "t": "$(x^2 - 1)(x - 3i)$",
     "fb": "That has non-real coefficients.",
     "ok": false,
     "y": "Used one non-real factor without its pair."
    },
    {
     "t": "$(x^2 + 1)(x^2 + 9)$",
     "fb": "$\\pm 1$ are not zeros.",
     "ok": false,
     "y": "Got the real factor wrong."
    },
    {
     "t": "$(x - 1)(x + 1)(x^2 - 9)$",
     "fb": "Its zeros are all real.",
     "ok": false,
     "y": "Used $3$ for $3i$."
    },
    {
     "t": "$(x^2 - 1)(x^2 + 9)$",
     "fb": "The zeros are $\\pm 1$ and $\\pm 3i$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Pair $3i$ with its conjugate and combine with the real zeros."
    },
    {
     "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 1,0 | dot 1,0 | tag 1,0 ne 1 | arr 0,0 -1,0 | dot -1,0 | tag -1,0 nw −1 | arr 0,0 0,3 | dot 0,3 | tag 0,3 e 3i | arr 0,0 0,-3 | dot 0,-3 | tag 0,-3 e −3i]]",
     "c": "The zero $3i$ brings its mirror image $-3i$."
    },
    {
     "w": "$(x - 1)(x + 1)(x - 3i)(x + 3i) = (x^2 - 1)(x^2 + 9)$",
     "r": "Multiply in pairs.",
     "rules": [
      [
       "Conjugate roots",
       "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
       "$p = 0$, $q = 3$"
      ]
     ],
     "y": "The quadratic formula adds and subtracts the same imaginary number."
    },
    {
     "k": "Both real zeros make the product vanish, at $1$ and at $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The solution of $p(x) \\le 0$ is $[-2, 5]$. Which could be $p(x)$?",
   "opts": [
    {
     "t": "$(x - 2)(x + 5)$",
     "fb": "Its zeros are $2$ and $-5$.",
     "ok": false,
     "y": "Read the signs of the zeros backwards."
    },
    {
     "t": "$-(x + 2)(x - 5)$",
     "fb": "It is positive between its zeros.",
     "ok": false,
     "y": "Ignored the negative sign."
    },
    {
     "t": "$(x + 2)(x - 5)$",
     "fb": "It is negative between its zeros.",
     "ok": true
    },
    {
     "t": "$(x + 2)^2(x - 5)^2$",
     "fb": "It is never negative.",
     "ok": false,
     "y": "Used squares, which cannot be below zero."
    }
   ],
   "sol": [
    {
     "p": "The zeros are the ends of the interval, and the sign tells the direction."
    },
    {
     "f": "[[plot -4 7 -14 8 | fn (x+2)(x-5) ; -3 6 | step 1 4]]",
     "c": "Below the axis between -2 and 5."
    },
    {
     "w": "Zeros $-2$, $5$ and an upward opening",
     "r": "Build the factors.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "$a = 1$"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "k": "Between the zeros, at the origin, the product is $-10$, so it is negative there."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "An odd function $f$ has $f(5) = -3$. Which point is on its graph?",
   "opts": [
    {
     "t": "$(-5, -3)$",
     "fb": "That is an even function.",
     "ok": false,
     "y": "Used even symmetry."
    },
    {
     "t": "$(5, 3)$",
     "fb": "Only the output was changed.",
     "ok": false,
     "y": "Changed one coordinate only."
    },
    {
     "t": "$(-5, 3)$",
     "fb": "An odd function turns both signs.",
     "ok": true
    },
    {
     "t": "$(3, -5)$",
     "fb": "The coordinates are swapped.",
     "ok": false,
     "y": "Swapped input and output."
    }
   ],
   "sol": [
    {
     "p": "Apply the odd property to the given point."
    },
    {
     "f": "[[plot -7 7 -5 5 | pt 5,-3 e (5, −3) | pt -5,3 w (−5, ?) | arr 4.7,-2.82 -4.7,2.82]]",
     "c": "An odd function is unchanged by half a turn about the origin."
    },
    {
     "w": "$f(-5) = -f(5) = 3$",
     "r": "Use $f(-x) = -f(x)$.",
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
     "k": "The half turn sends $(5, -3)$ to $(-5, 3)$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which polynomial has $\\displaystyle\\lim_{x \\to -\\infty} p(x) = -\\infty$ and $\\displaystyle\\lim_{x \\to \\infty} p(x) = -\\infty$?",
   "opts": [
    {
     "t": "$p(x) = -x^6 + x^7$",
     "fb": "The leading term is $x^7$.",
     "ok": false,
     "y": "Used the first term written."
    },
    {
     "t": "$p(x) = -x^5$",
     "fb": "The ends go opposite ways.",
     "ok": false,
     "y": "Ignored the parity."
    },
    {
     "t": "$p(x) = 7 - x^6$",
     "fb": "Even degree with a negative coefficient.",
     "ok": true
    },
    {
     "t": "$p(x) = x^6 - 7$",
     "fb": "Both ends rise.",
     "ok": false,
     "y": "Missed the negative sign."
    }
   ],
   "sol": [
    {
     "p": "Both ends down means an even degree and a negative leading coefficient."
    },
    {
     "w": "$7 - x^6$ has leading term $-x^6$",
     "r": "Read the leading term.",
     "rules": [
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       ""
      ]
     ],
     "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "f": "[[plot -2.5 2.5 -12 10 | fn 7-x^6 | step 1 2]]",
     "c": "Both ends of $y = 7 - x^6$ fall."
    },
    {
     "k": "Trying $x = 10$ gives $-999\\,993$, which is far below zero."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$f(x) = \\dfrac{kx - 1}{3x + 2}$ has the horizontal asymptote $y = 4$. What is $k$?",
   "opts": [
    {
     "t": "$4$",
     "fb": "Divide by the coefficient below.",
     "ok": false,
     "y": "Took the asymptote as the coefficient."
    },
    {
     "t": "$-2$",
     "fb": "That uses the constants.",
     "ok": false,
     "y": "Used the constant terms."
    },
    {
     "t": "$\\dfrac43$",
     "fb": "Multiply, do not divide.",
     "ok": false,
     "y": "Inverted the equation."
    },
    {
     "t": "$12$",
     "fb": "$\\dfrac k3 = 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The ratio of leading coefficients equals the asymptote."
    },
    {
     "w": "$\\dfrac k3 = 4$, so $k = 12$",
     "r": "Solve the linear equation for the unknown.",
     "rules": [
      [
       "End behavior of a rational function",
       "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
       "equal degrees"
      ]
     ],
     "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
    },
    {
     "k": "The leading terms alone give $\\dfrac{12x}{3x} = 4$, the asymptote required."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The graph of a rational function approaches the line $y = 2x + 1$ for large $|x|$. Which could it be?",
   "opts": [
    {
     "t": "$f(x) = 2x + \\dfrac{1}{x - 1}$",
     "fb": "Its line is $y = 2x$.",
     "ok": false,
     "y": "Dropped the constant."
    },
    {
     "t": "$f(x) = \\dfrac{2x + 1}{x - 1}$",
     "fb": "It approaches $y = 2$.",
     "ok": false,
     "y": "Read the line as a fraction."
    },
    {
     "t": "$f(x) = x + \\dfrac{1}{2x}$",
     "fb": "Its slope is $1$.",
     "ok": false,
     "y": "Lost the factor $2$."
    },
    {
     "t": "$f(x) = 2x + 1 + \\dfrac{3}{x - 1}$",
     "fb": "The fraction fades to $0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A slant asymptote is the polynomial part left when the fraction fades."
    },
    {
     "w": "$2x + 1 + \\dfrac{3}{x - 1} \\to 2x + 1$",
     "r": "Look at the fraction for large $x$.",
     "rules": [
      [
       "Slant asymptote",
       "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
       ""
      ]
     ],
     "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
    },
    {
     "f": "[[plot -7 9 -14 20 | fn 2*x+1+3/(x-1) ; -7 0.816 | fn 2*x+1+3/(x-1) ; 1.184 9 | vd 1 | dash 2,1 | step 1 4]]",
     "c": "The graph gets close to the dashed line $y = 2x + 1$."
    },
    {
     "k": "At $x = 1001$ the fraction is $0.003$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m11",
   "type": "mcq",
   "kind": "First step",
   "stem": "For which value of $x$ is $\\dfrac{x^2 - 4x}{x^2 - 16} = 0$?",
   "opts": [
    {
     "t": "$x = 0$",
     "fb": "The top is $0$ and the bottom is not.",
     "ok": true
    },
    {
     "t": "$x = -4$",
     "fb": "That is a zero of the bottom.",
     "ok": false,
     "y": "Used the denominator."
    },
    {
     "t": "$x = 0$ and $x = 4$",
     "fb": "At $4$ the function is undefined.",
     "ok": false,
     "y": "Did not check the domain."
    },
    {
     "t": "$x = 4$",
     "fb": "That makes the bottom $0$ too.",
     "ok": false,
     "y": "Kept an excluded value."
    }
   ],
   "sol": [
    {
     "p": "Zeros of the top must be checked against the domain."
    },
    {
     "w": "$x(x - 4) = 0$ gives $0$ and $4$; reject $4$",
     "r": "Factor and check.",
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
     "f": "[[plot -10 9 -6 8 | fn x/(x+4) ; -10 -4.58 | fn x/(x+4) ; -3.42 9 | vd -4 | open 4,0.5 | pt 0,0 se (0, 0) | tag 4,0.7 n hole | step 1 2]]",
     "c": "The graph crosses the axis only at $0$. At $x = 4$ there is a hole."
    },
    {
     "k": "The top is zero at the origin while the bottom is $-16$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m12",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which function has a vertical asymptote $x = 2$ with both sides going down?",
   "opts": [
    {
     "t": "$\\dfrac{-1}{x - 2}$",
     "fb": "The sides go opposite ways.",
     "ok": false,
     "y": "Ignored the multiplicity."
    },
    {
     "t": "$\\dfrac{1}{(x - 2)^2}$",
     "fb": "Both sides go up.",
     "ok": false,
     "y": "Ignored the negative sign."
    },
    {
     "t": "$\\dfrac{-1}{(x - 2)^2}$",
     "fb": "The even power keeps the sign, and it is negative.",
     "ok": true
    },
    {
     "t": "$\\dfrac{-1}{(x + 2)^2}$",
     "fb": "Its asymptote is $x = -2$.",
     "ok": false,
     "y": "Read the factor with the wrong sign."
    }
   ],
   "sol": [
    {
     "p": "Same direction means an even power, and \"down\" means a negative numerator."
    },
    {
     "w": "$\\dfrac{-1}{(x - 2)^2}$",
     "r": "Match both features.",
     "rules": [
      [
       "Sign of a power",
       "an even power of a negative number is positive, an odd power is negative",
       ""
      ]
     ],
     "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
    },
    {
     "f": "[[plot -3 7 -10 3 | fn -1/(x-2)^2 ; -3 1.68 | fn -1/(x-2)^2 ; 2.32 7 | vd 2 | step 1 2]]",
     "c": "The square keeps the sign the same on both sides."
    },
    {
     "k": "The values either side of $2$ are equal to $-100$, so both branches fall."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m13",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $f$ is $y = x - 1$ with an open circle at $x = 3$. Which could be $f(x)$?",
   "opts": [
    {
     "t": "$\\dfrac{(x - 1)(x - 3)}{x - 3}$",
     "fb": "It is $x - 1$ except at $x = 3$.",
     "ok": true
    },
    {
     "t": "$\\dfrac{(x - 1)(x + 3)}{x + 3}$",
     "fb": "Its hole is at $x = -3$.",
     "ok": false,
     "y": "Put the hole at the wrong value."
    },
    {
     "t": "$\\dfrac{x - 1}{x - 3}$",
     "fb": "That has an asymptote.",
     "ok": false,
     "y": "Did not cancel."
    },
    {
     "t": "$x - 1$",
     "fb": "It has no hole.",
     "ok": false,
     "y": "Ignored the circle."
    }
   ],
   "sol": [
    {
     "p": "The open circle comes from a cancelled factor."
    },
    {
     "f": "[[plot -3 6 -4 5 | fn x-1 | open 3,2]]",
     "c": "The factor $x - 3$ makes the hole."
    },
    {
     "w": "Factor $x - 3$ on top and bottom",
     "r": "Match the open circle.",
     "rules": [
      [
       "Hole in a graph",
       "a factor that cancels leaves a hole where that factor is $0$",
       ""
      ]
     ],
     "y": "The original has no value there, but the simplified form agrees with it everywhere else."
    },
    {
     "k": "The hole is at $(3, 2)$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m14",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is the fourth term, in descending powers of $x$, of $(x - 2)^5$?",
   "opts": [
    {
     "t": "$-80x^2$",
     "fb": "$\\dbinom53 x^2(-2)^3$.",
     "ok": true
    },
    {
     "t": "$80x^2$",
     "fb": "An odd power of $-2$ is negative.",
     "ok": false,
     "y": "Lost the minus sign."
    },
    {
     "t": "$-40x^2$",
     "fb": "$\\dbinom53 = 10$.",
     "ok": false,
     "y": "Used $\\dbinom{5}{3} = 5$."
    },
    {
     "t": "$40x^3$",
     "fb": "That is the third term.",
     "ok": false,
     "y": "Counted $r$ from $1$."
    }
   ],
   "sol": [
    {
     "p": "Term number four has $r = 3$."
    },
    {
     "f": "[[geo auto 280 190 | poly 0.45,-0.4 1.55,-0.4 1.55,0.4 0.45,0.4 | name 0,5 1 | name -1,4 1 | name 1,4 1 | name -2,3 1 | name 0,3 2 | name 2,3 1 | name -3,2 1 | name -1,2 3 | name 1,2 3 | name 3,2 1 | name -4,1 1 | name -2,1 4 | name 0,1 6 | name 2,1 4 | name 4,1 1 | name -5,0 1 | name -3,0 5 | name -1,0 10 | name 1,0 10 | name 3,0 5 | name 5,0 1]]",
     "c": "The fourth entry of row $5$ goes with the fourth term."
    },
    {
     "w": "$\\dbinom53 x^2 (-2)^3 = 10 \\cdot (-8)x^2$",
     "r": "Substitute $r = 3$.",
     "rules": [
      [
       "Binomial theorem",
       "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
       "$n = 5$, $r = 3$"
      ]
     ],
     "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
    },
    {
     "k": "$-80x^2$ appears when the bracket is expanded."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m15",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$f(2) = 9$. Which point must be on the graph of $g(x) = 2f(x - 1) + 1$?",
   "opts": [
    {
     "t": "$(3, 20)$",
     "fb": "Multiply before adding.",
     "ok": false,
     "y": "Added $1$ and then doubled."
    },
    {
     "t": "$(1, 19)$",
     "fb": "$x - 1$ moves right.",
     "ok": false,
     "y": "Moved left for $x - 1$."
    },
    {
     "t": "$(3, 10)$",
     "fb": "The factor $2$ is needed.",
     "ok": false,
     "y": "Ignored the stretch."
    },
    {
     "t": "$(3, 19)$",
     "fb": "The input moves right and the output is $2(9) + 1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Solve for the input, then apply the output changes in order."
    },
    {
     "f": "[[plot -1 6 -2 22 | grid | pt 2,9 w (2, 9) | pt 3,19 e (?, ?) | arr 2,9 3,9 | arr 3,9 3,19 | step 1 3]]",
     "c": "The input moves $1$ right. The output is doubled, then raised by $1$."
    },
    {
     "w": "$x - 1 = 2$ gives $x = 3$, and $2(9) + 1 = 19$",
     "r": "Find both coordinates.",
     "rules": [
      [
       "Transformations",
       "$y = a\\,f(b(x - h)) + k$",
       "$a = 2$, $h = 1$, $k = 1$"
      ]
     ],
     "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
    },
    {
     "k": "The point moves correctly because $g(3)$ equals $2f(2) + 1$."
    }
   ],
   "marks": 1,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m16",
   "type": "mcq",
   "kind": "First step",
   "stem": "A company's costs are $500$ baht plus $12$ baht per item. What type of model fits the cost per item as a function of the number of items?",
   "opts": [
    {
     "t": "Rational",
     "fb": "The total cost is divided by the number of items.",
     "ok": true
    },
    {
     "t": "Quadratic",
     "fb": "Nothing is squared.",
     "ok": false,
     "y": "Chose a model unrelated to the situation."
    },
    {
     "t": "Exponential",
     "fb": "The items do not multiply the cost.",
     "ok": false,
     "y": "Took a changing average for exponential."
    },
    {
     "t": "Linear",
     "fb": "That is the total cost.",
     "ok": false,
     "y": "Modeled the total rather than the cost per item."
    }
   ],
   "sol": [
    {
     "p": "Write the average cost as a fraction."
    },
    {
     "f": "[[plot -15 210 -5 80 | fn (500+12*x)/x ; 7.4 210 | ha 12 | tag 120,45 n A = cost per item | xl items n | yl A (baht) | step 50 10]]",
     "c": "The cost per item falls towards $12$ baht."
    },
    {
     "w": "$A(n) = \\dfrac{500 + 12n}{n}$",
     "r": "Let $n$ be the number of items and $A$ the cost per item: total divided by number.",
     "rules": [
      [
       "Inverse variation",
       "$y = \\dfrac{k}{x}$, so $xy = k$",
       "the $500$ is shared among $n$ items"
      ]
     ],
     "y": "Doubling $x$ halves $y$, so the product stays at the same number, $k$."
    },
    {
     "k": "Sharing over more items lowers the average: $A(100) = 17$ but $A(500) = 13$."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-m17",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A model $V(x) = x(10 - 2x)(8 - 2x)$ gives a box volume. Which domain makes sense?",
   "opts": [
    {
     "t": "$0 < x < 5$",
     "fb": "The side $8 - 2x$ is negative above $4$.",
     "ok": false,
     "y": "Checked one side only."
    },
    {
     "t": "$0 < x < 4$",
     "fb": "Every side length is positive.",
     "ok": true
    },
    {
     "t": "$x > 0$",
     "fb": "The sides become negative.",
     "ok": false,
     "y": "Kept only the height positive."
    },
    {
     "t": "All real $x$",
     "fb": "Lengths cannot be negative.",
     "ok": false,
     "y": "Ignored the situation."
    }
   ],
   "sol": [
    {
     "p": "Require each length to be positive."
    },
    {
     "f": "[[geo auto 230 190 | poly 0,0 10,0 10,8 0,8 | dash 2,0 2,2 0,2 | dash 8,0 8,2 10,2 | dash 2,8 2,6 0,6 | dash 8,8 8,6 10,6 | side 2,0 0,0 x | side 8,0 2,0 10 − 2x | side 10,6 10,2 8 − 2x]]",
     "c": "Every length must be positive."
    },
    {
     "w": "$x > 0$, $10 - 2x > 0$, $8 - 2x > 0$",
     "r": "Require all three.",
     "rules": [
      [
       "Words for inequalities",
       "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
       ""
      ]
     ],
     "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
    },
    {
     "k": "At $x = 4.5$ the side $8 - 2x$ is $-1$."
    }
   ],
   "marks": 1,
   "pages": [
    17
   ],
   "calc": true
  },
  {
   "id": "p1-b-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Draw from words",
   "stem": "A rider starts at rest, speeds up for $4$ seconds, keeps the same speed until $t = 8$, and then slows down to rest at $t = 12$. Let $d(t)$ be the distance traveled.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For which intervals of $t$ is the graph of $d$ concave up, and for which is it concave down?",
     "sol": [
      {
       "p": "Concavity follows the change in speed, which is the rate of change of $d$."
      },
      {
       "f": "[[plot 0 13 0 72 | noyt | fn x^2 ; 0 4 | seg 4,16 8,48 | fn 64-(x-12)^2 ; 8 12 | dots 4,16 8,48 | xl t (s) | yl d]]",
       "c": "The slope of $d$ is the speed. It grows, then stays the same, then shrinks."
      },
      {
       "w": "Concave up on $(0, 4)$",
       "r": "The speed is rising.",
       "m": "A1"
      },
      {
       "w": "Concave down on $(8, 12)$",
       "r": "The speed is falling.",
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
       "k": "Between $4$ and $8$ the graph is a straight line."
      }
     ],
     "ans": "Up on $(0, 4)$, down on $(8, 12)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Explain whether $d$ is ever decreasing on $0 \\le t \\le 12$.",
     "sol": [
      {
       "p": "Distance traveled only grows while the rider moves forward."
      },
      {
       "w": "$d$ is never decreasing",
       "r": "The distance traveled cannot get smaller.",
       "m": "A1"
      },
      {
       "w": "A falling speed makes $d$ rise more slowly, but still rise.",
       "r": "Separate speed from distance.",
       "m": "R1"
      },
      {
       "k": "At $t = 12$ the graph is flat but not falling."
      }
     ],
     "ans": "Never"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "From a graph",
   "stem": "The graph of $f$ is shown, with points at $x = -2$, $0$ and $2$.\n\n[[plot -4 4 -6 8 | fn x^2-x-2 ; -3 3.5 | pt -2,4 nw (−2, 4) | pt 0,-2 sw (0, −2) | pt 2,0 se (2, 0)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the average rate of change of $f$ on $[-2, 0]$ and on $[0, 2]$.",
     "sol": [
      {
       "p": "Read the three points and compare them in pairs."
      },
      {
       "w": "$\\dfrac{-2 - 4}{2} = -3$",
       "r": "Use the first two points.",
       "m": "A1"
      },
      {
       "w": "$\\dfrac{0 - (-2)}{2} = 1$",
       "r": "Use the last two points.",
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
       "k": "The rate goes from negative to positive."
      }
     ],
     "ans": "$-3$ and $1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What do these two rates suggest about the concavity of the graph?",
     "sol": [
      {
       "p": "Compare the two rates."
      },
      {
       "f": "[[plot -4 4 -6 8 | fd x^2-x-2 ; -3 3.5 | seg -2,4 0,-2 -- | seg 0,-2 2,0 -- | dots -2,4 0,-2 2,0 | tag -1,1 sw slope −3 | tag 1.1,-1.1 se slope 1]]",
       "c": "The slope goes up from the first piece to the second."
      },
      {
       "w": "The rate increases from $-3$ to $1$",
       "r": "Compare.",
       "m": "M1"
      },
      {
       "w": "The graph is concave up",
       "r": "Link a rising rate to the shape.",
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
       "k": "The picture bends upward."
      }
     ],
     "ans": "Concave up"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "p1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Linear or quadratic",
   "stem": "The table gives two functions $u$ and $v$.\n\n$\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline u(x) & 5 & 8 & 11 & 14 \\\\ v(x) & 2 & 7 & 14 & 23 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Which function is linear and which is quadratic? Give a reason.",
     "sol": [
      {
       "p": "Compare first and second differences."
      },
      {
       "w": "$u$ is linear: its first differences are all $3$",
       "r": "Check $u$.",
       "m": "A1"
      },
      {
       "f": "[[geo auto 330 130 | name 0,2 2 | name 3,2 7 | name 6,2 14 | name 9,2 23 | name 1.5,1 5 | name 4.5,1 7 | name 7.5,1 9 | seg 0.3,1.75 1.15,1.28 | seg 2.7,1.75 1.85,1.28 | seg 3.3,1.75 4.15,1.28 | seg 5.7,1.75 4.85,1.28 | seg 6.3,1.75 7.15,1.28 | seg 8.7,1.75 7.85,1.28 | name 3,0 2 | name 6,0 2 | seg 1.8,0.75 2.65,0.28 | seg 4.2,0.75 3.35,0.28 | seg 4.8,0.75 5.65,0.28 | seg 7.2,0.75 6.35,0.28]]",
       "c": "The differences of $v$."
      },
      {
       "w": "$v$ is quadratic: its second differences are all $2$",
       "r": "Check $v$.",
       "m": "A1",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         ""
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "k": "The differences of $v$ are $5, 7, 9$."
      }
     ],
     "ans": "$u$ linear, $v$ quadratic"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write expressions for $u(x)$ and $v(x)$.",
     "sol": [
      {
       "p": "Use the slope for $u$ and the second difference for $v$."
      },
      {
       "w": "$u(x) = 3x + 2$",
       "r": "Use slope $3$ with $u(1) = 5$.",
       "m": "A1",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         ""
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "w": "$v(x) = x^2 + 2x - 1$",
       "r": "Use $2a = 2$, then fit the first two values.",
       "m": "A1"
      },
      {
       "k": "The last column is reproduced: $u(4) = 14$ and $v(4) = 23$."
      }
     ],
     "ans": "$u(x) = 3x + 2$, $v(x) = x^2 + 2x - 1$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A box of turning points",
   "stem": "Use a graphing calculator. $f(x) = x^4 - 4x^3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find every local extremum of $f$.",
     "sol": [
      {
       "p": "Graph and look for changes of direction."
      },
      {
       "f": "[[plot -2 5 -35 20 | fn x^4-4x^3 | step 1 10]]",
       "c": "Only one low turning point."
      },
      {
       "w": "Local minimum $(3, -27)$",
       "r": "Use MIN.",
       "m": "A1"
      },
      {
       "w": "$(0, 0)$ is flat but not an extremum, since $f$ keeps decreasing through it",
       "r": "Check the graph near $0$.",
       "m": "R1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "$f(-1) = 5$, $f(0) = 0$, $f(1) = -3$: decreasing through $0$."
      }
     ],
     "ans": "Local minimum $(3, -27)$ only"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the global maximum and minimum, or explain why one does not exist.",
     "sol": [
      {
       "p": "Look at the end behavior."
      },
      {
       "w": "Global minimum $-27$",
       "r": "Both ends rise.",
       "m": "A1",
       "rules": [
        [
         "Even degree extremum",
         "a polynomial of even degree has a global maximum or a global minimum",
         ""
        ]
       ],
       "y": "Both ends go the same way, so the graph has a lowest point when they rise and a highest point when they fall."
      },
      {
       "w": "No global maximum, since $f(x) \\to \\infty$ at both ends",
       "r": "Explain.",
       "m": "R1"
      },
      {
       "k": "A far value, $f(10) = 6000$, shows that the graph keeps rising."
      }
     ],
     "ans": "Minimum $-27$, no maximum"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "p1-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "All the zeros",
   "stem": "$p(x) = x^3 - 7x^2 + 17x - 15$, and $p(3) = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $p(x)$ as a product of $x - 3$ and a quadratic.",
     "sol": [
      {
       "p": "Divide by the known factor."
      },
      {
       "w": "$p(x) = (x - 3)(x^2 - 4x + 5)$",
       "r": "Use synthetic division by $3$.",
       "m": "M1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = 3$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "The remainder is $0$, which confirms the factor",
       "r": "Check.",
       "m": "A1"
      },
      {
       "k": "The constant terms multiply correctly: $(-3)(5) = -15$."
      }
     ],
     "ans": "$(x - 3)(x^2 - 4x + 5)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find all the zeros of $p$.",
     "sol": [
      {
       "p": "Use the quadratic formula on the remaining factor."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{16 - 20}}{2}$",
       "r": "Apply the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = 5$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 2 \\pm i$",
       "r": "Simplify $\\sqrt{-4} = 2i$.",
       "m": "A1"
      },
      {
       "w": "Zeros $3$, $2 + i$, $2 - i$",
       "r": "List all three.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 6 -10 14 | fn x^3-7*x^2+17*x-15 | pt 3,0 se (3, 0) | step 1 4]]",
       "c": "The graph crosses the $x$-axis only at $3$, so the other zeros are not real."
      },
      {
       "k": "The sum of the zeros is $7$."
      }
     ],
     "ans": "$3$, $2 \\pm i$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Where is it positive?",
   "stem": "The polynomial $q(x) = -(x + 1)(x - 2)^2$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List the zeros and their multiplicities.",
     "sol": [
      {
       "p": "Read each factor."
      },
      {
       "w": "$-1$, multiplicity $1$",
       "r": "First factor.",
       "m": "A1"
      },
      {
       "w": "$2$, multiplicity $2$",
       "r": "Second factor.",
       "m": "A1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         ""
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "k": "The degree is $3$."
      }
     ],
     "ans": "$-1$ (1), $2$ (2)"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $q(x) > 0$.",
     "sol": [
      {
       "p": "The squared factor never changes sign, so follow $-(x + 1)$."
      },
      {
       "w": "$(x - 2)^2 \\ge 0$, and $0$ only at $2$",
       "r": "Look at the square.",
       "m": "M1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         ""
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "f": "[[plot -3 4 -12 12 | fn -(x+1)(x-2)^2 | under -(x+1)(x-2)^2 ; -3 -1 | pt -1,0 ne −1 | pt 2,0 n 2]]",
       "c": "The graph crosses the axis at $-1$ but only touches it at $2$."
      },
      {
       "w": "$q > 0$ when $-(x + 1) > 0$, so $x < -1$",
       "r": "Solve the other factor.",
       "m": "A1"
      },
      {
       "w": "$(-\\infty, -1)$",
       "r": "Write the interval.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "One value on each side of $-1$: $q(-2) = 16$ is positive and $q(0) = -4$ is not."
      }
     ],
     "ans": "$x < -1$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Complete the graph",
   "stem": "The graph of $f$ is shown for $x \\ge 0$. $f$ is even.\n\n[[plot -5 5 -3 5 | seg 0,1 2,4 cc | seg 2,4 4,-2 cc | step 1 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State $f(-2)$ and $f(-4)$.",
     "sol": [
      {
       "p": "Even symmetry reflects the graph in the $y$-axis."
      },
      {
       "w": "$f(-2) = f(2) = 4$",
       "r": "Read the point.",
       "m": "A1"
      },
      {
       "w": "$f(-4) = f(4) = -2$",
       "r": "Read the point.",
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
       "k": "The reflected points are at the same heights."
      }
     ],
     "ans": "$4$ and $-2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Sketch the graph of $f$ for $-4 \\le x \\le 4$.",
     "sol": [
      {
       "p": "Reflect each segment in the $y$-axis."
      },
      {
       "w": "[[plot -5 5 -3 5 | seg -4,-2 -2,4 cc | seg -2,4 0,1 cc | seg 0,1 2,4 cc | seg 2,4 4,-2 cc | step 1 1]]",
       "r": "Reflect the two segments.",
       "m": "A1"
      },
      {
       "w": "The picture is symmetric about the $y$-axis",
       "r": "Check the symmetry.",
       "m": "R1",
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
       "k": "Points at $\\pm x$ have equal height."
      }
     ],
     "ans": "Mirror image of the given graph in the $y$-axis"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A sketch from facts",
   "stem": "A polynomial $p$ of degree $4$ has a negative leading coefficient and zeros $-3$, $0$ (multiplicity $2$) and $4$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe the end behavior of $p$ with limits.",
     "sol": [
      {
       "p": "Even degree and negative coefficient."
      },
      {
       "f": "[[plot -4.5 5.5 -40 80 | noyt | fn -x^2(x+3)(x-4) | pt -3,0 nw −3 | pt 0,0 s | pt 4,0 ne 4]]",
       "c": "Both ends go down. The graph crosses at $-3$ and $4$, and touches at $0$."
      },
      {
       "w": "Both ends go the same way since the degree is even",
       "r": "Use parity.",
       "m": "M1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to \\infty} p(x) = -\\infty$",
       "r": "Right end.",
       "m": "A1"
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to -\\infty} p(x) = -\\infty$",
       "r": "Left end.",
       "m": "A1"
      },
      {
       "k": "$-x^4$ behaves this way."
      }
     ],
     "ans": "Both limits $-\\infty$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a possible expression for $p(x)$.",
     "sol": [
      {
       "p": "Build one factor per zero and put a minus sign in front."
      },
      {
       "w": "$p(x) = -x^2(x + 3)(x - 4)$",
       "r": "Use the factor theorem.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         ""
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "The degree is $4$ and the leading coefficient is $-1$",
       "r": "Check.",
       "m": "A1"
      },
      {
       "k": "Choosing $x = 1$ gives $p(1) = 12$, positive as a sketch between $0$ and $4$ should be."
      }
     ],
     "ans": "$-x^2(x + 3)(x - 4)$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Two asymptotes",
   "stem": "$f(x) = \\dfrac{(3x - 1)(x + 2)}{(x - 4)(x + 5)}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the horizontal asymptote.",
     "sol": [
      {
       "p": "Compare leading terms."
      },
      {
       "w": "$\\dfrac{3x \\cdot x}{x \\cdot x} = 3$",
       "r": "Divide the leading terms.",
       "m": "M1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "equal degrees"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "w": "$y = 3$",
       "r": "State it.",
       "m": "A1"
      },
      {
       "k": "The leading ratio is visible numerically: $f(1000) \\approx 3.00$."
      }
     ],
     "ans": "$y = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the vertical asymptotes.",
     "sol": [
      {
       "p": "Check that no factor cancels."
      },
      {
       "w": "$x = 4$ and $x = -5$",
       "r": "Zeros of the bottom that are not on top.",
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
       "w": "Neither $3x - 1$ nor $x + 2$ equals $x - 4$ or $x + 5$, so there are no holes",
       "r": "Justify.",
       "m": "R1"
      },
      {
       "f": "[[plot -14 14 -12 18 | fn (3*x-1)*(x+2)/((x-4)*(x+5)) ; -14 -5.35 | fn (3*x-1)*(x+2)/((x-4)*(x+5)) ; -4.622 3.482 | fn (3*x-1)*(x+2)/((x-4)*(x+5)) ; 4.476 14 | vd -5 | vd 4 | ha 3 | step 2 4]]",
       "c": "The graph has two vertical asymptotes and one horizontal asymptote."
      },
      {
       "k": "The top is $66$ at $x = 4$."
      }
     ],
     "ans": "$x = 4$ and $x = -5$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Line and remainder",
   "stem": "$g(x) = \\dfrac{x^2 + 6x + 2}{x + 1}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $g(x)$ as a linear expression plus a fraction, and give the slant asymptote.",
     "sol": [
      {
       "p": "Divide by $x + 1$."
      },
      {
       "w": "$x^2 + 6x + 2 = (x + 1)(x + 5) - 3$",
       "r": "Divide the top by the bottom.",
       "m": "M1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = -1$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "$g(x) = x + 5 - \\dfrac{3}{x + 1}$",
       "r": "Write it.",
       "m": "A1",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         ""
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "w": "$y = x + 5$",
       "r": "Keep the line.",
       "m": "A1",
       "rules": [
        [
         "Slant asymptote",
         "when the top has degree one more than the bottom, the quotient of the division is the slant asymptote",
         ""
        ]
       ],
       "y": "The division writes the function as a line plus a fraction that shrinks to $0$."
      },
      {
       "k": "The new form matches the old one at zero, where $5 - 3 = 2 = g(0)$."
      }
     ],
     "ans": "$y = x + 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For $x > -1$, is the graph above or below the line? Explain.",
     "sol": [
      {
       "p": "Look at the sign of the remainder fraction."
      },
      {
       "f": "[[plot -9 8 -10 16 | fn (x^2+6*x+2)/(x+1) ; -9 -1.246 | fn (x^2+6*x+2)/(x+1) ; -0.788 8 | vd -1 | dash 1,5 | step 1 2]]",
       "c": "Compare the right branch with the dashed line."
      },
      {
       "w": "$g(x) - (x + 5) = -\\dfrac{3}{x + 1} < 0$ for $x > -1$",
       "r": "Subtract the line.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "Below the line",
       "r": "Read the sign.",
       "m": "A1"
      },
      {
       "k": "$g(2) = 6$ and the line gives $7$."
      }
     ],
     "ans": "Below"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "A sign test",
   "stem": "$h(x) = \\dfrac{x - 2}{x^2 - 9}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "List the critical values, and say which are zeros and which are not in the domain.",
     "sol": [
      {
       "p": "Factor the bottom."
      },
      {
       "w": "$x^2 - 9 = (x - 3)(x + 3)$, so $\\pm 3$ are excluded",
       "r": "Find the excluded values.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 3$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$2$ is a zero",
       "r": "The top is $0$ there.",
       "m": "A1",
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
       "k": "The zero is real because the top vanishes at $2$."
      }
     ],
     "ans": "Zero $2$; excluded $-3$ and $3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $h(x) \\ge 0$.",
     "sol": [
      {
       "p": "Test the four parts."
      },
      {
       "f": "[[plot -7 8 -5 5 | fn (x-2)/(x^2-9) ; -7 -3.172 | fn (x-2)/(x^2-9) ; -2.828 2.963 | fn (x-2)/(x^2-9) ; 3.037 8 | vd -3 | vd 3 | pt 2,0 nw (2, 0) | step 1 1]]",
       "c": "Read the sign from the graph between the critical values."
      },
      {
       "w": "Signs: negative, positive, negative, positive",
       "r": "Test $-4$, $0$, $2.5$, $4$.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "$(-3, 2] \\cup (3, \\infty)$",
       "r": "Keep positive parts and the zero.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         ""
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "w": "$\\pm 3$ use round brackets because they are excluded",
       "r": "Check the ends.",
       "m": "A1"
      },
      {
       "k": "The middle region is positive, as $h(0) = \\tfrac29$ shows."
      }
     ],
     "ans": "$(-3, 2] \\cup (3, \\infty)$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Asymptote or not",
   "stem": "$k(x) = \\dfrac{x^2 - 3x - 10}{x^2 - 25}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the vertical asymptotes and show why one denominator zero is not one.",
     "sol": [
      {
       "p": "Factor top and bottom."
      },
      {
       "w": "$\\dfrac{(x - 5)(x + 2)}{(x - 5)(x + 5)}$",
       "r": "Factor the top and the bottom.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 5$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x = -5$ is a vertical asymptote",
       "r": "This factor stays.",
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
       "w": "$x = 5$ is not: the factor cancels, so there is a hole",
       "r": "Explain.",
       "m": "R1",
       "rules": [
        [
         "Hole in a graph",
         "a factor that cancels leaves a hole where that factor is $0$",
         ""
        ]
       ],
       "y": "The original has no value there, but the simplified form agrees with it everywhere else."
      },
      {
       "k": "The simplified form at $5$ is $\\dfrac{7}{10}$."
      }
     ],
     "ans": "Only $x = -5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $\\displaystyle\\lim_{x \\to -5^{+}} k(x)$.",
     "sol": [
      {
       "p": "Use the simplified form and the signs."
      },
      {
       "f": "[[plot -12 9 -10 12 | fn (x+2)/(x+5) ; -12 -5.273 | fn (x+2)/(x+5) ; -4.727 9 | vd -5 | open 5,0.7 | step 2 2]]",
       "c": "Come to $x = -5$ from the right. The open point is the hole."
      },
      {
       "w": "Top $\\approx -3$ and $x + 5$ small and positive",
       "r": "Evaluate signs.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "$-\\infty$",
       "r": "Combine the negative top with the positive bottom.",
       "m": "A1"
      },
      {
       "k": "Very close on the right, $k(-4.9) = -29$ is already large and negative."
      }
     ],
     "ans": "$-\\infty$"
    }
   ],
   "marks": 5,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Design with a hole",
   "stem": "A rational function has a hole at $(2, 5)$ and otherwise equals a linear function with slope $3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the linear function.",
     "sol": [
      {
       "p": "The line passes through the hole point."
      },
      {
       "f": "[[plot -2 5 -4 12 | fn 3*x-1 | open 2,5 | tag 2,5 se (2, 5) | step 1 2]]",
       "c": "The line has slope $3$ and passes through the hole."
      },
      {
       "w": "$y - 5 = 3(x - 2)$",
       "r": "Use point-slope form.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 3$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = 3x - 1$",
       "r": "Collect the like terms.",
       "m": "A1"
      },
      {
       "k": "The line passes through height $5$ when $x = 2$."
      }
     ],
     "ans": "$y = 3x - 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a rational function $f$ with these features.",
     "sol": [
      {
       "p": "Multiply the line by a fraction that equals $1$ except at $x = 2$."
      },
      {
       "w": "$f(x) = \\dfrac{(3x - 1)(x - 2)}{x - 2}$",
       "r": "Include the factor $x - 2$.",
       "m": "M1",
       "rules": [
        [
         "Hole in a graph",
         "a factor that cancels leaves a hole where that factor is $0$",
         ""
        ]
       ],
       "y": "The original has no value there, but the simplified form agrees with it everywhere else."
      },
      {
       "w": "Its domain excludes $2$ and it equals $3x - 1$ elsewhere",
       "r": "Check.",
       "m": "A1"
      },
      {
       "k": "The limit at the gap is $5$, the height of the required hole."
      }
     ],
     "ans": "$\\dfrac{(3x - 1)(x - 2)}{x - 2}$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "The binomial theorem",
   "stem": "Consider $(2 - x)^5$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Expand $(2 - x)^5$.",
     "sol": [
      {
       "p": "Row $5$ of Pascal's triangle with $2$ and $-x$."
      },
      {
       "f": "[[geo auto 280 190 | poly -5.55,-0.4 -4.45,-0.4 -4.45,0.4 -5.55,0.4 | poly -3.55,-0.4 -2.45,-0.4 -2.45,0.4 -3.55,0.4 | poly -1.55,-0.4 -0.45,-0.4 -0.45,0.4 -1.55,0.4 | poly 0.45,-0.4 1.55,-0.4 1.55,0.4 0.45,0.4 | poly 2.45,-0.4 3.55,-0.4 3.55,0.4 2.45,0.4 | poly 4.45,-0.4 5.55,-0.4 5.55,0.4 4.45,0.4 | name 0,5 1 | name -1,4 1 | name 1,4 1 | name -2,3 1 | name 0,3 2 | name 2,3 1 | name -3,2 1 | name -1,2 3 | name 1,2 3 | name 3,2 1 | name -4,1 1 | name -2,1 4 | name 0,1 6 | name 2,1 4 | name 4,1 1 | name -5,0 1 | name -3,0 5 | name -1,0 10 | name 1,0 10 | name 3,0 5 | name 5,0 1]]",
       "c": "Row $5$ gives the coefficients."
      },
      {
       "w": "Coefficients $1, 5, 10, 10, 5, 1$",
       "r": "Use the triangle.",
       "m": "M1",
       "rules": [
        [
         "Pascal's triangle",
         "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
         "$n = 5$"
        ]
       ],
       "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
      },
      {
       "w": "$32 - 5(16)x + 10(8)x^2 - 10(4)x^3 + 5(2)x^4 - x^5$",
       "r": "Apply the powers.",
       "m": "M1",
       "rules": [
        [
         "Binomial theorem",
         "$(a + b)^n$ has the terms $\\dbinom{n}{r}a^{n - r}b^r$ for $r = 0$ to $n$",
         "$a = 2$, $b = -x$"
        ]
       ],
       "y": "Each term comes from choosing $b$ from $r$ of the $n$ brackets, and there are $\\dbinom{n}{r}$ ways to choose them."
      },
      {
       "w": "$32 - 80x + 80x^2 - 40x^3 + 10x^4 - x^5$",
       "r": "Multiply out.",
       "m": "A1"
      },
      {
       "k": "Substituting $1$ makes each side equal to $1$."
      }
     ],
     "ans": "$32 - 80x + 80x^2 - 40x^3 + 10x^4 - x^5$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Use your expansion to find the value of $1.9^5$ to two decimal places.",
     "sol": [
      {
       "p": "Choose $x$ so that $2 - x = 1.9$."
      },
      {
       "w": "$x = 0.1$: $32 - 8 + 0.8 - 0.04 + 0.001 - 0.00001 = 24.76$",
       "r": "Put the value into the expansion.",
       "m": "A1"
      },
      {
       "k": "A calculator gives $24.76099$."
      }
     ],
     "ans": "$24.76$"
    }
   ],
   "marks": 4,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Find the transformation",
   "stem": "The graph of $g$ is a transformation of $f(x) = x^2$. It opens downward, has vertex $(1, 4)$ and passes through $(3, -4)$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $g(x)$ in the form $a(x - h)^2 + k$.",
     "sol": [
      {
       "p": "The vertex gives $h$ and $k$, and the point gives $a$."
      },
      {
       "f": "[[plot -3 5 -10 6 | fd x^2 | fn -2*(x-1)^2+4 | pt 1,4 ne (1, 4) | pt 3,-4 e (3, −4) | step 1 2]]",
       "c": "Dashed: $y = x^2$. Solid: $y = g(x)$."
      },
      {
       "w": "$g(x) = a(x - 1)^2 + 4$",
       "r": "Use the vertex.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 1$, $k = 4$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$-4 = 4a + 4$",
       "r": "Substitute the point.",
       "m": "M1"
      },
      {
       "w": "$a = -2$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "The given point is recovered: $-2(4) + 4 = -4$."
      }
     ],
     "ans": "$-2(x - 1)^2 + 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the transformations from $f$ to $g$.",
     "sol": [
      {
       "p": "Read them from the form."
      },
      {
       "w": "Stretch vertically by $2$, reflect in the $x$-axis",
       "r": "Factor $-2$.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         ""
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "w": "Shift right $1$ and up $4$",
       "r": "Read $h$ and $k$.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         ""
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The vertex moves from $(0, 0)$ to $(1, 4)$."
      }
     ],
     "ans": "Stretch $2$, reflect, right $1$, up $4$"
    }
   ],
   "marks": 5,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f16",
   "type": "frq",
   "level": "On-level",
   "title": "Choose and justify",
   "stem": "A taxi's fare is $40$ baht for up to $2$ km and then $7$ baht per km for each extra km.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Name a suitable type of model, with a reason.",
     "sol": [
      {
       "p": "The pricing rule changes at $2$ km."
      },
      {
       "f": "[[plot -0.5 9 -8 100 | seg 0,40 2,40 oc | fn 40+7*(x-2) ; 2 9 | pt 2,40 se (2, 40) | xl distance d (km) | yl fare (baht) | step 1 20]]",
       "c": "The graph is flat and then rises in a straight line."
      },
      {
       "w": "Piecewise linear",
       "r": "A different rule applies before and after $2$ km.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         ""
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "w": "The fare is constant up to $2$ km and rises steadily after",
       "r": "Explain.",
       "m": "R1"
      },
      {
       "k": "The graph is flat then sloped."
      }
     ],
     "ans": "Piecewise linear"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write the model $C(d)$ for distance $d > 0$.",
     "sol": [
      {
       "p": "One rule for each part, joined at $d = 2$."
      },
      {
       "w": "$C(d) = 40$ for $0 < d \\le 2$",
       "r": "First part.",
       "m": "A1"
      },
      {
       "w": "$C(d) = 40 + 7(d - 2)$ for $d > 2$",
       "r": "Second part.",
       "m": "M1"
      },
      {
       "w": "Both give $40$ at $d = 2$, so the graph is continuous",
       "r": "Check the join.",
       "m": "A1",
       "rules": [
        [
         "Piecewise function",
         "use the rule whose part of the domain contains the input",
         ""
        ]
       ],
       "y": "Each rule only describes the function on its own part, so the input decides which rule applies."
      },
      {
       "k": "A ride of $10$ km costs $96$ baht, which is $40$ plus $8$ extra km at $7$."
      }
     ],
     "ans": "$40$ for $0<d\\le2$, and $40 + 7(d - 2)$ for $d>2$"
    }
   ],
   "marks": 5,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f17",
   "type": "frq",
   "level": "On-level",
   "title": "Fit and predict",
   "stem": "Use a calculator. The table gives a quantity $y$ for several values of $x$.\n\n$\\begin{array}{c|cccccc} x & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline y & 2.1 & 3.9 & 8.2 & 13.8 & 22.1 & 32.0 \\end{array}$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find a quadratic regression model, with coefficients to three decimal places.",
     "sol": [
      {
       "p": "Use quadratic regression."
      },
      {
       "w": "$y = 1.009x^2 - 1.071x + 2.130$",
       "r": "In Statistics, choose REG, then x^2.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ the model gives about $32.0$, the last value in the table."
      },
      {
       "w": "The model is close to each point, with no clear pattern in the errors",
       "r": "Check the fit.",
       "m": "R1"
      }
     ],
     "ans": "$y = 1.009x^2 - 1.071x + 2.130$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Predict $y$ at $x = 8$ and comment on reliability.",
     "sol": [
      {
       "p": "Substitute, then compare $8$ with the data range."
      },
      {
       "f": "[[plot -0.6 9 -5 70 | dots 1,2.1 2,3.9 3,8.2 4,13.8 5,22.1 6,32 | fn 1.009*x^2-1.071*x+2.130 ; 0 9 | guide 8,0 8,58.1 | pt 8,58.1 nw (8, ?) | step 1 10]]",
       "c": "The points stop at $x = 6$. The curve is used beyond them."
      },
      {
       "w": "$y \\approx 58.1$",
       "r": "Substitute $x = 8$.",
       "m": "A1"
      },
      {
       "w": "Less reliable, since $8$ is outside the data range $1$ to $6$",
       "r": "Judge it.",
       "m": "R1",
       "rules": [
        [
         "Interpolation and extrapolation",
         "inside the data range: interpolation. Outside: extrapolation",
         ""
        ]
       ],
       "y": "The data only shows the pattern where it was measured, and nothing promises that it continues."
      },
      {
       "k": "The pattern is growing quickly, so $58$ is larger than the last value."
      }
     ],
     "ans": "About $58.1$, an extrapolation"
    }
   ],
   "marks": 4,
   "pages": [
    17
   ],
   "calc": true
  },
  {
   "id": "p1-b-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "A falling and rising curve",
   "stem": "The graph of $f(x) = x^3 - 3x^2 - 9x + 4$ is shown. Use a graphing calculator where needed.\n\n[[plot -4 6 -30 18 | fn x^3-3x^2-9x+4 | step 1 10]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the local maximum and local minimum.",
     "sol": [
      {
       "p": "Use the maximum and minimum commands."
      },
      {
       "w": "Maximum $(-1, 9)$",
       "r": "Use MAX.",
       "m": "A1"
      },
      {
       "w": "Minimum $(3, -23)$",
       "r": "Use MIN.",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         ""
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "Substituting both turning points gives $f(-1) = 9$ and $f(3) = -23$."
      }
     ],
     "ans": "$(-1, 9)$ and $(3, -23)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the average rate of change of $f$ between those two points.",
     "sol": [
      {
       "p": "Use the two points from part (a)."
      },
      {
       "f": "[[plot -4 6 -30 18 | fn x^3-3*x^2-9*x+4 | seg -1,9 3,-23 -- | pt -1,9 n (−1, 9) | pt 3,-23 s (3, −23) | step 1 10]]",
       "c": "The rate is the slope of the line between the two points."
      },
      {
       "w": "$\\dfrac{-23 - 9}{3 - (-1)}$",
       "r": "Set up the rate.",
       "m": "M1",
       "rules": [
        [
         "Average rate of change",
         "from $x = p$ to $x = q$: $\\dfrac{f(q) - f(p)}{q - p}$",
         "$p = -1$, $q = 3$"
        ]
       ],
       "y": "It is the slope of the straight line that joins the two points of the graph."
      },
      {
       "w": "$-8$",
       "r": "Collect the like terms.",
       "m": "A1"
      },
      {
       "k": "$-8 \\times 4 = -32$, from $9$ to $-23$."
      }
     ],
     "ans": "$-8$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The point of inflection is halfway between the two extrema. State where $f$ is concave up.",
     "sol": [
      {
       "p": "Find the midpoint of the $x$-values, then decide which side bends upward."
      },
      {
       "f": "[[plot -4 6 -30 18 | fd x^3-3*x^2-9*x+4 | fn x^3-3*x^2-9*x+4 ; 1 6 | pt 1,-7 ne (1, −7) | step 1 10]]",
       "c": "The solid part bends upward."
      },
      {
       "w": "Inflection at $x = 1$",
       "r": "Take the midpoint of $-1$ and $3$.",
       "m": "A1",
       "rules": [
        [
         "Point of inflection",
         "a point where the graph changes from concave up to concave down, or the reverse",
         ""
        ]
       ],
       "y": "The rate of change stops increasing and starts decreasing there, or the reverse."
      },
      {
       "w": "Concave up on $(1, \\infty)$",
       "r": "The graph bends upward to the right.",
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
       "k": "To the right of $1$ the graph turns up through the minimum."
      }
     ],
     "ans": "Concave up on $(1, \\infty)$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    2,
    4
   ],
   "calc": true
  },
  {
   "id": "p1-b-s-f19",
   "type": "frq",
   "level": "Multistage",
   "title": "From a graph to a formula",
   "stem": "The graph of a cubic polynomial $p$ is shown. It touches the $x$-axis at $x = -1$, crosses it at $x = 2$, and passes through $(0, -4)$.\n\n[[plot -3 4 -10 8 | fn 2(x+1)^2(x-2) ; -2.3 2.9 | pt 0,-4 se (0, −4) | step 1 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find an expression for $p(x)$, including its leading coefficient $a$.",
     "sol": [
      {
       "p": "The zeros and their behavior give the factors. The point gives the leading coefficient."
      },
      {
       "w": "$p(x) = a(x + 1)^2(x - 2)$",
       "r": "Write the factors with multiplicities.",
       "m": "M1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         ""
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$-4 = a(1)(-2)$",
       "r": "Substitute $(0, -4)$.",
       "m": "M1"
      },
      {
       "w": "$a = 2$",
       "r": "Solve the linear equation for the unknown.",
       "m": "A1"
      },
      {
       "k": "The given intercept is recovered from $2(1)(-2) = -4$."
      }
     ],
     "ans": "$2(x + 1)^2(x - 2)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve $p(x) \\ge 0$.",
     "sol": [
      {
       "p": "The squared factor is never negative."
      },
      {
       "w": "$(x + 1)^2 \\ge 0$, so the sign follows $x - 2$",
       "r": "Look at the square.",
       "m": "M1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         ""
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "f": "[[plot -3 4 -10 8 | fd 2*(x+1)^2*(x-2) ; -2.3 2 | fn 2*(x+1)^2*(x-2) ; 2 2.9 | dots -1,0 2,0 | step 1 2]]",
       "c": "The solid part and the point at $-1$ are on or above the axis."
      },
      {
       "w": "$x \\ge 2$ gives $p \\ge 0$, and $x = -1$ gives $p = 0$",
       "r": "Include both.",
       "m": "A1"
      },
      {
       "w": "$\\{-1\\} \\cup [2, \\infty)$",
       "r": "Write the set.",
       "m": "A1"
      },
      {
       "k": "A test point in the set, $p(3) = 32$, is positive, and $p(0) = -4$ is outside it."
      }
     ],
     "ans": "$x = -1$ or $x \\ge 2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write the end behavior of $p$ with limits.",
     "sol": [
      {
       "p": "Degree $3$ with a positive coefficient."
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to \\infty} p(x) = \\infty$",
       "r": "Right end.",
       "m": "A1"
      },
      {
       "w": "$\\displaystyle\\lim_{x \\to -\\infty} p(x) = -\\infty$",
       "r": "Left end.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "The picture rises to the right and falls to the left."
      }
     ],
     "ans": "$\\infty$ right, $-\\infty$ left"
    }
   ],
   "marks": 8,
   "pages": [
    5,
    6,
    8
   ],
   "calc": false
  },
  {
   "id": "p1-b-s-f20",
   "type": "frq",
   "level": "Multistage",
   "title": "A function with a gap",
   "stem": "$w(x) = \\dfrac{(x + 2)(x - 3)}{(x + 2)(x + 4)}$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the hole.",
     "sol": [
      {
       "p": "Cancel the common factor and substitute."
      },
      {
       "w": "$w(x) = \\dfrac{x - 3}{x + 4}$ for $x \\ne -2$",
       "r": "Cancel $x + 2$.",
       "m": "M1",
       "rules": [
        [
         "Cancelling a common factor",
         "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
         ""
        ]
       ],
       "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
      },
      {
       "w": "$\\left(-2, -\\dfrac52\\right)$",
       "r": "Substitute $x = -2$.",
       "m": "A1",
       "rules": [
        [
         "Height of a hole",
         "the $y$-coordinate of a hole is the value of the simplified function there",
         ""
        ]
       ],
       "y": "The simplified function matches the original everywhere except at that one input, so it shows where the graph is heading."
      },
      {
       "k": "The fraction $\\dfrac{-5}{2}$ is the same as $-2.5$."
      }
     ],
     "ans": "$\\left(-2, -\\frac52\\right)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give the asymptotes.",
     "sol": [
      {
       "p": "Use the simplified form."
      },
      {
       "w": "$x = -4$",
       "r": "Factor that stays below.",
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
       "w": "$y = 1$",
       "r": "Equal degrees.",
       "m": "A1",
       "rules": [
        [
         "End behavior of a rational function",
         "compare degrees: top smaller, $y = 0$; equal, the ratio of leading coefficients; top larger, no horizontal asymptote",
         "equal degrees"
        ]
       ],
       "y": "For very large $|x|$ only the leading terms matter, and their quotient shows what happens."
      },
      {
       "k": "At a large input the height is $0.99$, just below $1$."
      }
     ],
     "ans": "$x = -4$, $y = 1$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $w(x) > 0$.",
     "sol": [
      {
       "p": "Use zero $3$ and excluded values $-4$ and $-2$."
      },
      {
       "f": "[[plot -12 9 -10 12 | fn (x-3)/(x+4) ; -12 -4.641 | fn (x-3)/(x+4) ; -3.36 9 | vd -4 | ha 1 | open -2,-2.5 | pt 3,0 se (3, 0) | step 2 2]]",
       "c": "Look for the parts above the $x$-axis."
      },
      {
       "w": "$\\dfrac{x - 3}{x + 4} > 0$ outside $-4$ and $3$",
       "r": "Sign test.",
       "m": "M1",
       "rules": [
        [
         "Sign of a rational function",
         "a rational function can change sign only at a zero or where it is undefined",
         ""
        ]
       ],
       "y": "Between those inputs no factor on the top or the bottom changes sign."
      },
      {
       "w": "$x < -4$ or $x > 3$",
       "r": "Read the positive parts.",
       "m": "A1"
      },
      {
       "w": "$(-\\infty, -4) \\cup (3, \\infty)$; the hole at $-2$ lies where $w < 0$, so nothing else is removed",
       "r": "Check the hole.",
       "m": "A1"
      },
      {
       "k": "Testing the two regions, $w(-5) = 8 > 0$ and $w(0) = -\\tfrac34 < 0$."
      }
     ],
     "ans": "$(-\\infty, -4) \\cup (3, \\infty)$"
    }
   ],
   "marks": 7,
   "pages": [
    9,
    11,
    12,
    13
   ],
   "calc": false
  }
 ]
};
