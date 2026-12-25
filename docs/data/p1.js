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
         "m": "A1"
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
     "stem": "$f(x) = x^3 - 2x$.",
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
         "w": "$\\dfrac{4 - 3.059}{0.1} = 9.41$",
         "r": "Use $f(1.9) = 3.059$ and $f(2) = 4$.",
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
         "w": "$\\dfrac{5.061 - 4}{0.1} = 10.61$",
         "r": "Use $f(2.1) = 5.061$ and $f(2) = 4$.",
         "m": "A1"
        },
        {
         "k": "A larger rate on the right fits a graph that is getting steeper."
        }
       ],
       "ans": "$9.41$ and $10.61$"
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
         "w": "$\\dfrac{9.41 + 10.61}{2}$",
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
         "w": "About $10$",
         "r": "Round the mean, $10.01$.",
         "m": "A1"
        },
        {
         "k": "Over $[1.99, 2.01]$ the rate is $10.0001$."
        }
       ],
       "ans": "About $10$"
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
         "w": "The rate goes from $9.41$ to $10.61$, so it is increasing.",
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
         "k": "The graph of $x^3 - 2x$ bends upward for every positive $x$."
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
         "k": "$g(6) = 12$, and $\\dfrac{12 - (-3)}{5} = 3$."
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
       "k": "$f(x) = 0.5x^2 + x + 1$ gives $1, 5, 13, 25$."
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
         "k": "$f(-1) = 2 + 3 - 12 - 4 = -11$ and $f(2) = -16 + 12 + 24 - 4 = 16$."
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
         "k": "$h(10) = 1000 \\times 10 - 8000 + 1800 - 5 = 3795$, far above $-5$."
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
       "k": "$f(x) = x^3 - x$ gives $0, 0, 6, 24, 60, 120$."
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
         "f": "[[plot -6 5 -260 140 | fn 2x*(x-3)^2*(x+5) | step 1 50]]",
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
         "k": "$f(x) = x^3 - 4x^2 + x + 6$ gives $f(-1) = -1 - 4 - 1 + 6 = 0$."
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
         "k": "$f(2) = 8 - 16 + 2 + 6 = 0$."
        }
       ],
       "ans": "$x = 2$"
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
       "k": "At $x = -5$ the value is $9 \\times (-8) = -72$."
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
       "k": "$(-1)^3 - 4(-1) = 3 > 0$ and $1 - 4 < 0$."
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
         "k": "$f(0) = -15 \\le 0$ and $f(6) = 9 > 0$."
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
       "k": "$f(1) = -3$ and $f(-1) = 3$."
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
       "k": "$f(2) = 2$ and $f(-2) = -2$."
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
         "k": "$f(2) = 5$ and $f(-2) = 5$."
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
         "k": "$g(1) = 3$ and $g(-1) = -3$."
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
         "k": "$k(2) = 1.5$ and $k(-2) = -1.5$."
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
         "p": "Write the product at $-x$ and use the odd property on each factor."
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
       "k": "$p(10) = -19000$ and $p(-10) = -21000$."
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
         "k": "$f(10) = 4301$ and $f(-10) = -5699$."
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
         "f": "[[plot -6 3 -140 40 | fn -2(x-1)^2(x+3)(x+5) | step 1 40]]",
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
     "stem": "The graph of a polynomial $p$ is shown. All its turning points are visible.\n\n[[plot -4 4 -7 10 | fn (x+3)(x+1)(x-1)(x-3)/2]]",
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
         "k": "$r(-10) = 30010$."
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
         "w": "$s(x) > 0$ for all $x > 100$, so the graph still rises without bound later",
         "r": "Behavior near $10$ says nothing about the far end.",
         "m": "R1"
        },
        {
         "k": "$s(200) = 4\\,000\\,000$."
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
       "k": "$g(100)$ is about $99.98$."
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
         "k": "$f(-1000)$ is about $3.004$."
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
         "w": "Far to the left the graph gets closer and closer to the line $y = -\\dfrac23$.",
         "r": "Describe the limit in words.",
         "m": "R1"
        },
        {
         "k": "$g(-100)$ is about $-0.62$."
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
     "stem": "A company's average cost per item, in dollars, when it makes $n$ items is $A(n) = \\dfrac{1200 + 8n}{n}$, where $n > 0$.",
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
         "w": "As more items are made, the average cost gets close to $\\$8$ but stays above it.",
         "r": "Explain what the asymptote means.",
         "m": "R1"
        },
        {
         "k": "$A(1000) = 9.20$ and $A(100000) = 8.012$."
        }
       ],
       "ans": "$y = 8$: the average cost approaches $\\$8$ per item"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which values of $n$ is the average cost less than $\\$10$?",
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
         "k": "$\\dfrac{8x^2}{2x^2} = 4$."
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
       "k": "At $x = 1$: $9 = 2 \\times 3 + 3$."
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
         "k": "At $x = 0$: $-3 + \\dfrac{3}{-2} = -4.5$, and $f(0) = -4.5$."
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
         "k": "$(3x + 14)(x - 4) + 55 = 3x^2 + 2x - 1$."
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
         "k": "At $x = 0$: $2 - 1 = 1$, and $h(0) = 1$."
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
         "k": "$(x - 2)(x + 5) + 11 = x^2 + 3x + 1$."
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
       "k": "$g(-2) = \\dfrac{0}{-4} = 0$."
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
       "k": "At $x = 0$ the value is $-\\tfrac12$."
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
       "k": "$f(-2) = \\tfrac13$ and $f(0) = -3$."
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
       "k": "$r(0) = 3$ and $r(2) = -1$."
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
         "k": "$r(3) = 0$ and $r(-3) = 0$."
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
       "k": "At $x = 3.001$ the value is $1000$."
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
       "k": "At $x = 1.999$ the value is $-2999$."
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
       "k": "At $x = -1.1$ and $x = -0.9$ the value is $100$."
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
         "k": "$f(3.9) = -9.87$ and $f(4.1) = 10.12$."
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
         "k": "$h(3.1) = 51$."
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
       "w": "$x + 5 \\to 10$",
       "r": "Let $x$ approach $5$."
      },
      {
       "k": "At $x = 5.001$ the value is $10.001$."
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
       "k": "$h(3.01)$ is about $-2.015$."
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
         "k": "$f(0) = 3 = 0 + 3$."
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
         "k": "$f(3.001) = 6.001$."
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
         "k": "$g(3.001)$ is about $2.4992$."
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
         "k": "$g(1000)$ is about $1.003$."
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
         "k": "$\\dfrac{13}{7}$ is about $1.857$."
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
         "k": "$(x + 4)(x - 4) + 20 = x^2 + 4$."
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
         "k": "$k(2.01) = 6.01$."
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
         "k": "$k(1.99) \\approx 404$ and $k(2.01) \\approx -396$."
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
       "k": "$(x - 2)(x^2 + 4x + 3) = x^3 + 2x^2 - 5x - 6$."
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
         "k": "$1 + 12 + 54 + 108 + 81 = 256$."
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
         "k": "$(x^2 + 2)(2x - 3) + 1 = 2x^3 - 3x^2 + 4x - 5$."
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
         "k": "$15 \\times 9 = 135$."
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
       "k": "$g(4) = f(1) + 2 = 7$."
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
       "k": "$g(8) = 5f(4) = 0$."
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
         "k": "$g(1) = 3$."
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
         "k": "$g(1) = 2f(3) - 1 = 7$."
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
         "k": "$2(-1) - 1 = -3$ and $2(8) - 1 = 15$."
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
         "k": "$f(x + 3) + 9 = (x + 3)^2 - 6(x + 3) + 9 = x^2$."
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
       "k": "$h(2\\sqrt2) = 40 - 40 = 0$."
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
         "r": "Write the formula.",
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
         "r": "Write the formula.",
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
         "w": "$t = \\dfrac{d}{v}$, so a faster speed gives a shorter time",
         "r": "Write the formula.",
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
         "w": "$V = x(30 - 2x)^2$",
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
         "k": "$I(2) = 80$."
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
         "k": "$320 \\div 25 = 12.8$."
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
         "k": "$10(10.8) - 8 = 100$."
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
 "set": []
};
