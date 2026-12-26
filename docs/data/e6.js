window.UNITS=window.UNITS||{};
window.UNITS.e6={
 "id": "e6",
 "no": 6,
 "title": "Functions",
 "pages": [
  {
   "n": 1,
   "title": "Relations and functions",
   "skills": "Relations and functions",
   "topic": "Functions",
   "uses": [],
   "goal": "Decide whether a set of pairs, a table or a diagram is a function.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e6-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A relation is a function when",
     "opts": [
      {
       "t": "each input has exactly one output",
       "fb": "No input is paired with two outputs.",
       "ok": true
      },
      {
       "t": "its graph is a straight line",
       "fb": "Many functions are curves.",
       "ok": false,
       "y": "Confused a function with a linear function."
      },
      {
       "t": "the inputs are all different numbers from the outputs",
       "fb": "Inputs and outputs may be equal.",
       "ok": false,
       "y": "Thought inputs and outputs must be two separate sets of numbers."
      },
      {
       "t": "each output has exactly one input",
       "fb": "Two inputs may share an output.",
       "ok": false,
       "y": "Swapped the two roles: the condition is on the inputs."
      }
     ],
     "sol": [
      {
       "p": "Recall which side of a pairing is restricted: what goes in, or what comes out."
      },
      {
       "f": "[[map 1 2 3 | 4 5 | 1>4 2>4 3>5 | Input ; Output]]",
       "c": "One arrow leaves each input. Two inputs may share an output."
      },
      {
       "w": "Each input gives one output",
       "r": "Recall the definition of a function.",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "one input, one output"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "Test it on squaring: $2$ and $-2$ share the output $4$, and that is still a function."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which set of pairs is not a function?",
     "opts": [
      {
       "t": "$(1,2), (2,2), (3,2)$",
       "fb": "Outputs may repeat.",
       "ok": false,
       "y": "Saw a repeated output, which does no harm."
      },
      {
       "t": "$(0,0), (1,1), (2,4)$",
       "fb": "Each input appears once.",
       "ok": false,
       "y": "Looked for a pattern, but every input here appears only once."
      },
      {
       "t": "$(1,2), (1,3), (2,4)$",
       "fb": "The input $1$ has two outputs.",
       "ok": true
      },
      {
       "t": "$(5,1), (6,0), (7,-1)$",
       "fb": "Each input appears once.",
       "ok": false,
       "y": "Falling outputs look unusual, yet no input repeats."
      }
     ],
     "sol": [
      {
       "p": "Scan the first number of each pair. A repeated input with two different outputs breaks a function."
      },
      {
       "f": "[[map 1 2 | 2 3 4 | 1>2 1>3 2>4 | Input ; Output]]",
       "c": "The input 1 has two arrows, so it has two outputs."
      },
      {
       "w": "The input $1$ is paired with $2$ and $3$",
       "r": "Look for a repeated input.",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "input $1$ has two outputs"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "The other three lists never use the same first number twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $(2,5), (3,5), (4,5)$ is not a function because $5$ repeats. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Each input still has one output.",
       "ok": false,
       "y": "Accepted the student's claim without testing the inputs."
      },
      {
       "t": "The pairs must be in order",
       "fb": "Order does not matter.",
       "ok": false,
       "y": "The order pairs are listed in has no effect on the relation."
      },
      {
       "t": "The outputs must be different",
       "fb": "That is not the rule.",
       "ok": false,
       "y": "Turned the condition around and applied it to outputs."
      },
      {
       "t": "Repeated outputs are allowed",
       "fb": "Only repeated inputs break a function.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask what the definition restricts, then look at the inputs $2$, $3$ and $4$."
      },
      {
       "f": "[[map 2 3 4 | 5 | 2>5 3>5 4>5 | Input ; Output]]",
       "c": "Each input has only one arrow, so this is a function."
      },
      {
       "w": "Inputs $2, 3, 4$ are all different",
       "r": "Check the inputs.",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "several inputs may share the output $5$"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "A horizontal line $y = 5$ does the same thing, and it is a function."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Mapping diagram",
     "stem": "A mapping diagram sends $1 \\to 4$, $2 \\to 6$, $3 \\to 8$ and $4 \\to 6$.\n\n[[map 1 2 3 4 | 4 6 8 | 1>4 2>6 3>8 4>6 | Input ; Output]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "List the ordered pairs.",
       "sol": [
        {
         "p": "Each arrow is one pair, written with the input first."
        },
        {
         "w": "$(1,4), (2,6), (3,8), (4,6)$",
         "r": "Write each arrow as (input, output).",
         "m": "A1"
        },
        {
         "k": "There are four arrows and four pairs."
        }
       ],
       "ans": "$(1,4), (2,6), (3,8), (4,6)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is this a function? Explain.",
       "sol": [
        {
         "p": "Look at the inputs only. Each must have a single arrow leaving it."
        },
        {
         "w": "Each input has one output",
         "r": "Check that no input repeats.",
         "m": "M1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "one arrow leaves each input"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "w": "Yes, even though $6$ appears twice",
         "r": "A repeated output is allowed.",
         "m": "R1"
        },
        {
         "k": "Inputs $2$ and $4$ both point to $6$, and two arrows arriving is fine."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 3
    },
    {
     "id": "e6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A rule",
     "stem": "The rule is \"triple the input, then subtract $2$\".",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Make a table for inputs $0, 2, 5$.",
       "sol": [
        {
         "p": "Put each input through the two operations in order: times $3$, then minus $2$."
        },
        {
         "w": "$3(0) - 2 = -2$ and $3(2) - 2 = 4$",
         "r": "Apply the rule to each input.",
         "m": "M1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "each input gives one value of $3x - 2$"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "w": "$3(5) - 2 = 13$",
         "r": "Do the same for $5$.",
         "m": "A1"
        },
        {
         "f": "[[map 0 2 5 | -2 4 13 | 0>-2 2>4 5>13 | Input ; Output]]",
         "c": ""
        },
        {
         "k": "From input $2$ to $5$ is $3$ steps, and the output rises $9$, which is $3$ per step."
        }
       ],
       "ans": "$-2, 4, 13$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Which input gives the output $19$?",
       "sol": [
        {
         "p": "This time the output is known. Write an equation and undo the operations in reverse order."
        },
        {
         "w": "$3x - 2 = 19$",
         "r": "Set the rule equal to $19$.",
         "m": "M1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "the output $19$ equals $3x - 2$"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "w": "$x = 7$",
         "r": "Add $2$, then divide by $3$.",
         "m": "A1"
        },
        {
         "k": "Tripling $7$ gives $21$, and taking $2$ leaves $19$."
        }
       ],
       "ans": "$7$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Is it always a function",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is the relation from a student's age to their height a function? Explain.",
       "sol": [
        {
         "p": "To show something is not a function, one input with two outputs is enough."
        },
        {
         "f": "[[map 13 14 | 150 158 163 | 13>150 13>158 14>163 | Age ; Height (cm)]]",
         "c": "For example, two arrows leave the age $13$."
        },
        {
         "w": "Two students aged $13$ can have different heights",
         "r": "Find one input with two outputs.",
         "m": "M1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "age $13$ can give two heights"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "w": "Not a function",
         "r": "One input has more than one output.",
         "m": "R1"
        },
        {
         "k": "Knowing only an age does not let you say the height."
        }
       ],
       "ans": "Not a function"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is the relation from a student's ID number to their height a function?",
       "sol": [
        {
         "p": "Decide whether knowing the ID number settles the height completely."
        },
        {
         "w": "Each ID belongs to one student with one height at a given time",
         "r": "Check the inputs.",
         "m": "M1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "one ID gives one height"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "w": "Yes, a function",
         "r": "Every input has one output.",
         "m": "R1"
        },
        {
         "k": "Two students may be equally tall, which is only a repeated output."
        }
       ],
       "ans": "A function"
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
   "title": "Linear functions",
   "skills": "Linear functions; representations of functions",
   "topic": "Functions",
   "uses": [
    1,
    "e4.6"
   ],
   "goal": "Write and use linear functions from words, tables and graphs.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e6-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A linear function has $f$ values $7$ at $x = 0$ and $13$ at $x = 3$. What is its rate of change?",
     "opts": [
      {
       "t": "$3$",
       "fb": "This is the change in $x$.",
       "ok": false,
       "y": "Gave the change in $x$ instead of the rate."
      },
      {
       "t": "$7$",
       "fb": "This is the starting value.",
       "ok": false,
       "y": "Gave the value at $x = 0$, not how fast it grows."
      },
      {
       "t": "$6$",
       "fb": "Divide the change in $y$ by the change in $x$.",
       "ok": false,
       "y": "Stopped at the change in $y$ without dividing."
      },
      {
       "t": "$2$",
       "fb": "$\\dfrac{13 - 7}{3} = 2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Rate of change says how much $f$ grows for each step of $1$ in $x$."
      },
      {
       "f": "[[plot -1 5 -2 17 | grid | fn 2*x+7 | slope 0,7 3,13 | pt 0,7 nw (0, 7) | pt 3,13 nw (3, 13)]]",
       "c": "The rate of change is the rise divided by the run."
      },
      {
       "w": "$\\dfrac{13 - 7}{3 - 0} = 2$",
       "r": "Divide the change in $f$ by the change in $x$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(0, 7)$ and $(3, 13)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "Three steps of $2$ from $7$ land on $13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p2-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "For a linear function written as $y = mx + b$, the starting value is",
     "opts": [
      {
       "t": "$b$, the value when $x = 0$",
       "fb": "The graph crosses the $y$-axis at $b$.",
       "ok": true
      },
      {
       "t": "the first value listed in a table",
       "fb": "It is the start only when $x = 0$.",
       "ok": false,
       "y": "Assumed every table begins at $x = 0$."
      },
      {
       "t": "$m$, the rate of change",
       "fb": "That is the slope.",
       "ok": false,
       "y": "Named the slope instead of the starting value."
      },
      {
       "t": "the value of $x$ when $y = 0$",
       "fb": "That is the $x$-intercept.",
       "ok": false,
       "y": "Described where the line meets the other axis."
      }
     ],
     "sol": [
      {
       "p": "\"Starting\" refers to the moment before $x$ has changed at all."
      },
      {
       "w": "$x = 0$ gives $y = b$",
       "r": "Put zero in for $x$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "at $x = 0$ the $mx$ term vanishes"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "In $y = 4x + 9$, putting $x = 0$ leaves $9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write a linear function from the table $x = 2, 3, 4$ and $y = 9, 13, 17$, what should you find first?",
     "opts": [
      {
       "t": "The sum of the $y$ values",
       "fb": "A sum is not used.",
       "ok": false,
       "y": "Added the outputs, which tells nothing about the rate."
      },
      {
       "t": "The change in $y$ for each step of $x$",
       "fb": "This is the slope $4$.",
       "ok": true
      },
      {
       "t": "The average of the $x$ values",
       "fb": "It is not needed.",
       "ok": false,
       "y": "Averaged the inputs, which a linear rule never needs."
      },
      {
       "t": "The $y$ value at $x = 2$ as the intercept",
       "fb": "$x = 2$ is not $0$.",
       "ok": false,
       "y": "Read a value at $x = 2$ as if it were at $x = 0$."
      }
     ],
     "sol": [
      {
       "p": "A linear rule needs a slope and a starting value. Ask which one the table shows directly."
      },
      {
       "f": "[[plot -1 5 -2 19 | grid | fn 4*x+1 | slope 2,9 3,13 | pt 2,9 nw (2, 9) | pt 3,13 nw (3, 13)]]",
       "c": "One step across goes up $4$."
      },
      {
       "w": "$13 - 9 = 4$, so $m = 4$",
       "r": "Find the slope from one step of $1$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise $4$ over a step of $1$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$9 = 4(2) + b$, so $b = 1$",
       "r": "Then use one point to find the intercept.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$y = 9$ when $x = 2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "The rule $y = 4x + 1$ gives $9$, $13$ and $17$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Write the rule",
     "stem": "The table shows a linear function.\n\n| $x$ ¦ 0 ¦ 1 ¦ 2 ¦ 3\n| $y$ ¦ 5 ¦ 8 ¦ 11 ¦ 14",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the function.",
       "sol": [
        {
         "p": "Find how much $y$ grows per step, then find where it starts."
        },
        {
         "w": "Change in $y$: $3$ each step",
         "r": "Find the rate of change.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "rise $3$ over a step of $1$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$b = 5$",
         "r": "Let $b$ be the value of $y$ at $x = 0$, and read it from the table.",
         "m": "A1"
        },
        {
         "w": "$y = 3x + 5$",
         "r": "Put both numbers into the form of a line.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 3$, $b = 5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot 0 4 0 16 | dots 0,5 1,8 2,11 3,14 | fd 3*x+5 | pt 0,5 se b = 5]]",
         "c": ""
        },
        {
         "k": "At the last column, $3(3) + 5 = 14$."
        }
       ],
       "ans": "$y = 3x + 5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "e6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a graph",
     "stem": "The graph shows the water $w$ liters in a tank after $t$ minutes.\n\n[[plot 0 8 0 100 | -10,80 | @ 0,80 6,20]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $w$ as a function of $t$.",
       "sol": [
        {
         "p": "Read the starting amount on the vertical axis, then find how fast the water level falls."
        },
        {
         "f": "[[plot 0 9 0 100 | fn -10*x+80 | slope 0,80 6,20 | pt 0,80 ne (0, 80) | pt 6,20 ne (6, 20) | xl time (min) | yl water (L)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{20 - 80}{6 - 0} = -10$, start $80$",
         "r": "Read two points and find the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(0, 80)$ and $(6, 20)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$w = 80 - 10t$",
         "r": "Put the start value and the rate in.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -10$, $b = 80$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $t = 6$ this gives $20$ liters, matching the second point."
        }
       ],
       "ans": "$w = 80 - 10t$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When is the tank empty?",
       "sol": [
        {
         "p": "An empty tank holds no water. Put that into the function and solve for the time."
        },
        {
         "f": "[[plot 0 9 0 100 | fn 80-10*x ; 0 8 | pt 8,0 ne (?, 0) | xl time (min) | yl water (L)]]",
         "c": "The tank is empty where the line meets the time axis."
        },
        {
         "w": "$0 = 80 - 10t$",
         "r": "Set $w = 0$.",
         "m": "M1"
        },
        {
         "w": "$t = 8$ minutes",
         "r": "Add $10t$ to both sides, then divide.",
         "m": "A1"
        },
        {
         "k": "Losing $10$ liters a minute, $80$ liters last $8$ minutes."
        }
       ],
       "ans": "$8$ minutes"
      }
     ],
     "marks": 4
    },
    {
     "id": "e6-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Saving up",
     "stem": "Mai has $350$ baht and saves $120$ baht each week.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the function for the savings $S$ after $w$ weeks.",
       "sol": [
        {
         "p": "Find the amount she starts with and the amount added each week."
        },
        {
         "w": "Start $350$, rate $120$",
         "r": "The start is the value at $w = 0$.",
         "m": "M1"
        },
        {
         "w": "$S = 120w + 350$",
         "r": "Write $S = mw + b$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 120$ and $b = 350$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "After one week the function gives $470$ baht, which is $350 + 120$."
        }
       ],
       "ans": "$S = 120w + 350$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "After how many whole weeks does she have at least $1500$ baht?",
       "sol": [
        {
         "p": "Find when the savings reach $1500$, then think about whole weeks."
        },
        {
         "w": "$120w + 350 = 1500$ gives $w = 9.58\\ldots$",
         "r": "Set $S = 1500$.",
         "m": "M1"
        },
        {
         "w": "$10$ weeks",
         "r": "Round up, because $9$ weeks is not enough.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 1800 | dots 0,350 1,470 2,590 3,710 4,830 5,950 6,1070 7,1190 8,1310 9,1430 10,1550 11,1670 12,1790 | ha 1500 | xl weeks | yl savings (baht)]]",
         "c": "The points first reach the dashed line at 1500 baht when w = 10."
        },
        {
         "k": "She has $1430$ baht after $9$ weeks and $1550$ after $10$."
        }
       ],
       "ans": "$10$ weeks"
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
   "title": "Linear or nonlinear",
   "skills": "Comparing linear and nonlinear functions",
   "topic": "Functions",
   "uses": [
    2
   ],
   "goal": "Tell linear from nonlinear functions from an equation, a table or a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e6-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is a nonlinear function?",
     "opts": [
      {
       "t": "$y = 3x - 7$",
       "fb": "This has the form $mx + b$.",
       "ok": false,
       "y": "Took a fraction in front of $x$ to mean the graph bends."
      },
      {
       "t": "$y = x^2 + 1$",
       "fb": "The power of $x$ is $2$.",
       "ok": true
      },
      {
       "t": "$2x + y = 9$",
       "fb": "This is $y = -2x + 9$.",
       "ok": false,
       "y": "Missed that this is already in the form of a line."
      },
      {
       "t": "$y = \\dfrac{x}{4} + 2$",
       "fb": "This has slope $\\tfrac14$.",
       "ok": false,
       "y": "Treated any equation not starting with $y =$ as nonlinear."
      }
     ],
     "sol": [
      {
       "p": "Look at the power of $x$ in each equation. A line needs $x$ to the first power only."
      },
      {
       "f": "[[plot -3 3 -1 8 | fn x^2+1]]",
       "c": "The graph of y = x² + 1 is a curve."
      },
      {
       "w": "$x^2$ gives a curve",
       "r": "Find the equation where $x$ is squared.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "the form every linear function can be written in"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "From $x = 0$ to $1$ this $y$ rises by $1$, but from $1$ to $2$ it rises by $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A table has $y$ values $2, 5, 8, 11$ for $x = 1, 2, 3, 4$. The function is",
     "opts": [
      {
       "t": "nonlinear, because $y$ does not start at $0$",
       "fb": "A line can start anywhere.",
       "ok": false,
       "y": "Thought that a line must pass through zero."
      },
      {
       "t": "linear, because $x$ goes up by $1$",
       "fb": "The change in $y$ must be constant too.",
       "ok": false,
       "y": "Looked at $x$ alone, without watching how $y$ changes."
      },
      {
       "t": "linear, because $y$ goes up by $3$ each time",
       "fb": "A constant rate of change.",
       "ok": true
      },
      {
       "t": "nonlinear, because $y$ is not equal to $x$",
       "fb": "Linear does not mean $y = x$.",
       "ok": false,
       "y": "Thought that a linear function must be $y = x$."
      }
     ],
     "sol": [
      {
       "p": "A function is linear when $y$ changes by the same amount for equal steps in $x$."
      },
      {
       "f": "[[plot 0 6 0 14 | dots 1,2 2,5 3,8 4,11 | dash 3,-1]]",
       "c": "The points are on one line."
      },
      {
       "w": "$5 - 2 = 8 - 5 = 11 - 8 = 3$",
       "r": "Subtract each $y$ value from the next one."
      },
      {
       "k": "Plotted, the four points fall on one straight line."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A table has $x = 1, 2, 4$ and $y = 4, 7, 13$. A student says it is nonlinear because $y$ goes up by $3$ then $6$. What is wrong?",
     "opts": [
      {
       "t": "Only the first two rows matter",
       "fb": "All rows must fit.",
       "ok": false,
       "y": "Judged the whole table from part of it."
      },
      {
       "t": "The changes in $x$ are not equal, so compare rates",
       "fb": "$\\dfrac{3}{1} = \\dfrac{6}{2} = 3$, so it is linear.",
       "ok": true
      },
      {
       "t": "The changes in $y$ should be multiplied",
       "fb": "Rate is change in $y$ over change in $x$.",
       "ok": false,
       "y": "Multiplied changes where a rate needs a division."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The rate is constant.",
       "ok": false,
       "y": "Compared changes in $y$ without checking the steps in $x$."
      }
     ],
     "sol": [
      {
       "p": "The steps in $x$ are not all the same size. Compare each change in $y$ with its own step."
      },
      {
       "f": "[[plot 0 6 0 16 | dots 1,4 2,7 4,13 | dash 3,1]]",
       "c": "All three points are on one line, with slope 3."
      },
      {
       "w": "$\\dfrac{7 - 4}{2 - 1} = 3$ and $\\dfrac{13 - 7}{4 - 2} = 3$",
       "r": "Divide each change in $y$ by its change in $x$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "first $(1, 4)$ to $(2, 7)$, then $(2, 7)$ to $(4, 13)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "The line $y = 3x + 1$ passes through all three points."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Linear or not",
     "stem": "Say whether each is linear.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$y = 5 - 2x$",
       "sol": [
        {
         "p": "Compare the equation with the shape every line can take."
        },
        {
         "w": "$y = -2x + 5$",
         "r": "Rearrange so that the $x$ term comes first.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$, $b = 5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "Linear",
         "r": "The power of $x$ is $1$.",
         "m": "A1"
        },
        {
         "k": "The values $5, 3, 1$ at $x = 0, 1, 2$ drop by the same amount."
        }
       ],
       "ans": "Linear"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$x = 1, 2, 3$ and $y = 1, 4, 9$",
       "sol": [
        {
         "p": "The $x$ values go up by $1$ each time, so the changes in $y$ can be compared directly."
        },
        {
         "w": "Changes in $y$: $3$, then $5$",
         "r": "Find the differences.",
         "m": "M1"
        },
        {
         "w": "Nonlinear",
         "r": "The changes are not equal.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 4 0 10 | dots 1,1 2,4 3,9 | fd x^2]]",
         "c": "The points do not lie on a line."
        },
        {
         "k": "A line through the first two points would reach $7$ at $x = 3$, not $9$."
        }
       ],
       "ans": "Nonlinear"
      }
     ],
     "marks": 4
    },
    {
     "id": "e6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Compare two plans",
     "stem": "Plan P: the cost is $c = 40 + 10n$. Plan Q: the cost is shown in the table.\n\n| $n$ ¦ 0 ¦ 2 ¦ 4 ¦ 6\n| Q cost ¦ 20 ¦ 50 ¦ 80 ¦ 110",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is Plan Q linear? Explain.",
       "sol": [
        {
         "p": "A plan is linear if its cost grows at a steady rate. Test each step in the table."
        },
        {
         "w": "Changes: $30$ for every $2$ months",
         "r": "Find the change in cost for each step of $n$.",
         "m": "M1"
        },
        {
         "w": "Linear, with rate $15$",
         "r": "Divide: $\\dfrac{30}{2} = 15$ at every step.",
         "m": "R1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "rise $30$ over a step of $2$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "k": "Starting at $20$, three steps of $30$ reach $110$, the last entry."
        }
       ],
       "ans": "Linear"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Which plan costs less for $n = 8$?",
       "sol": [
        {
         "p": "Write a cost equation for Plan Q, then work out both costs for the same number of months."
        },
        {
         "w": "Q: $c = 20 + 15n$",
         "r": "Use the start value $20$ and the rate $15$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 15$, $b = 20$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$P = 40 + 10(8) = 120$ and $Q = 20 + 15(8) = 140$",
         "r": "Let $P$ and $Q$ be the two costs, and substitute $n = 8$.",
         "m": "A1"
        },
        {
         "w": "Plan P is cheaper",
         "r": "Compare $120$ with $140$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 160 | fn 40+10*x | fd 20+15*x | pt 4,80 nw (4, 80) | tag 9,130 s P | tag 9,155 w Q | xl n | yl cost]]",
         "c": "Plan P is the solid line and Plan Q is the dashed line. After n = 4, Plan P is lower."
        },
        {
         "k": "The plans are equal at $n = 4$, and after that Q grows faster."
        }
       ],
       "ans": "Plan P"
      }
     ],
     "marks": 5
    },
    {
     "id": "e6-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Area and perimeter",
     "stem": "A square has side $s$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which is a linear function of $s$: the perimeter or the area? Explain using $s = 1, 2, 3$.",
       "sol": [
        {
         "p": "Work out both quantities for three sides in a row, then see which changes by a constant amount."
        },
        {
         "w": "Perimeter $4, 8, 12$, area $1, 4, 9$",
         "r": "Work out both for each side.",
         "m": "M1"
        },
        {
         "w": "Perimeter goes up by $4$ each time",
         "r": "Find the differences.",
         "m": "A1"
        },
        {
         "w": "Perimeter is linear, area is not",
         "r": "Only a constant change means linear.",
         "m": "R1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "perimeter rises by $4$, area by $3$ then $5$"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "f": "[[plot 0 5 0 18 | seg 0,0 4,16 | dots 1,4 2,8 3,12 | open 1,1 2,4 3,9 | fd x^2 | xl side s]]",
         "c": "The perimeter (filled points) lies on a line. The area (open points) curves."
        },
        {
         "k": "On the picture only the filled points can be joined with one ruler line."
        }
       ],
       "ans": "Perimeter is linear"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write each as a function.",
       "sol": [
        {
         "p": "A square has four equal sides, and its area is side times side."
        },
        {
         "w": "$P = 4s$ and $A = s^2$",
         "r": "Let $P$ be the perimeter and $A$ the area.",
         "m": "A1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "side $s$"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
        },
        {
         "k": "At $s = 3$ these give $12$ and $9$, the values found in (a)."
        }
       ],
       "ans": "$P = 4s$, $A = s^2$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Analyzing and sketching graphs",
   "skills": "Analyzing and sketching graphs",
   "topic": "Functions",
   "uses": [
    2
   ],
   "goal": "Read where a graph rises, falls or stays flat, and sketch graphs from stories.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e6-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A function is increasing on an interval when",
     "opts": [
      {
       "t": "the graph is above the $x$-axis",
       "fb": "That is about sign, not change.",
       "ok": false,
       "y": "Described position above the axis, not change."
      },
      {
       "t": "$y$ goes up as $x$ goes up",
       "fb": "The graph rises from left to right.",
       "ok": true
      },
      {
       "t": "$y$ is positive",
       "fb": "A positive graph can still fall.",
       "ok": false,
       "y": "Judged where the graph sits instead of which way it moves."
      },
      {
       "t": "$x$ goes up",
       "fb": "$x$ always goes up from left to right.",
       "ok": false,
       "y": "Described the input, which increases on every graph."
      }
     ],
     "sol": [
      {
       "p": "Increasing is about how $y$ changes while you move to the right."
      },
      {
       "f": "[[plot 0 8 0 8 | fn 1+0.12*x^2 ; 0 7 | pt 2,1.48 nw | pt 6,5.32 nw | noxt | noyt]]",
       "c": "Move to the right and the graph goes up."
      },
      {
       "w": "Increasing means rising to the right",
       "r": "Read the graph from left to right.",
       "rules": [
        [
         "Shape of a graph",
         "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
         "increasing is the rising case"
        ]
       ],
       "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
      },
      {
       "k": "The line $y = x - 10$ is below the axis at $x = 0$, yet it is increasing."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p4-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A distance-time graph is flat from $t = 3$ to $t = 6$. What happened?\n\n[[plot 0 10 0 10 | seg 0,0 3,5 | seg 3,5 6,5 | seg 6,5 9,9 | noyt | xl time t | yl distance]]",
     "opts": [
      {
       "t": "The object stopped",
       "fb": "Distance does not change.",
       "ok": true
      },
      {
       "t": "The object moved faster",
       "fb": "A faster speed is a steeper line.",
       "ok": false,
       "y": "Read a flat part as extra speed, when it means no change at all."
      },
      {
       "t": "The object went back",
       "fb": "That is a falling line.",
       "ok": false,
       "y": "Returning would bring the distance down."
      },
      {
       "t": "The object went uphill",
       "fb": "The graph shows distance, not height.",
       "ok": false,
       "y": "Read the graph as a picture of a hill."
      }
     ],
     "sol": [
      {
       "p": "A flat part means the quantity on the vertical axis is not changing."
      },
      {
       "w": "A flat line means the distance is constant",
       "r": "Read the change in $y$.",
       "rules": [
        [
         "Shape of a graph",
         "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
         "flat from $t = 3$ to $t = 6$"
        ]
       ],
       "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
      },
      {
       "k": "At $t = 3$ and at $t = 6$ the graph is at the same height."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says the steeper part of a distance-time graph means the object is higher up. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "The graph does not show height.",
       "ok": false,
       "y": "Took the graph as a picture of the object's height."
      },
      {
       "t": "Steepness shows distance",
       "fb": "The $y$-value shows distance.",
       "ok": false,
       "y": "Confused how high the graph is with how fast it climbs."
      },
      {
       "t": "Steepness shows time",
       "fb": "Time is on the $x$-axis.",
       "ok": false,
       "y": "Mixed up what steepness measures with the horizontal axis."
      },
      {
       "t": "Steepness shows speed",
       "fb": "A steeper line means more distance each second.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Steepness is slope, and slope compares the change up with the change across."
      },
      {
       "f": "[[plot 0 10 0 10 | seg 0,0 5,2 | seg 5,2 8,9 | noxt | noyt | xl time | yl distance]]",
       "c": "In the steeper part, more distance is covered in the same time, so the object is faster."
      },
      {
       "w": "Slope of distance-time $=$ speed",
       "r": "Read what the slope measures.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "change in distance over change in time"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "In the picture the second part climbs far more than the first in the same $5$ units of time."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the graph",
     "stem": "The graph shows the temperature over $8$ hours.\n\n[[plot 0 8 0 40 | xl time (hours) | yl temperature (°C) | seg 0,20 3,32 | seg 3,32 5,32 | seg 5,32 8,23 | @ 0,20 3,32 5,32 8,23]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "When is the temperature increasing, and when is it constant?",
       "sol": [
        {
         "p": "Read the graph from left to right and name what each part does."
        },
        {
         "w": "Increasing from $0$ to $3$ hours",
         "r": "The graph rises there.",
         "m": "A1"
        },
        {
         "w": "Constant from $3$ to $5$ hours",
         "r": "The graph is flat there.",
         "m": "A1",
         "rules": [
          [
           "Shape of a graph",
           "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
           "up, then level"
          ]
         ],
         "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
        },
        {
         "k": "The temperature is $20$ at the start and $32$ at both $3$ and $5$ hours."
        }
       ],
       "ans": "Increasing $0$ to $3$, constant $3$ to $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the rate of change from $5$ to $8$ hours.",
       "sol": [
        {
         "p": "Rate of change is the slope of that part, so use its two end points."
        },
        {
         "f": "[[plot 0 9 0 40 | seg 0,20 3,32 | seg 3,32 5,32 | seg 5,32 8,23 | slope 5,32 8,23 | pt 5,32 ne (5, 32) | pt 8,23 ne (8, 23) | xl time (hours) | yl temperature (°C)]]",
         "c": ""
        },
        {
         "w": "$\\dfrac{23 - 32}{8 - 5}$",
         "r": "Divide the change in temperature by the time.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "points $(5, 32)$ and $(8, 23)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$-3$ degrees per hour",
         "r": "Work out the quotient.",
         "m": "A1"
        },
        {
         "k": "Three hours at $3$ degrees down takes $32$ to $23$."
        }
       ],
       "ans": "$-3$ per hour"
      }
     ],
     "marks": 4
    },
    {
     "id": "e6-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A trip",
     "stem": "Ben walks $400$ m in $5$ minutes, waits $3$ minutes, then walks back home in $4$ minutes.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the shape of the distance-from-home graph.",
       "sol": [
        {
         "p": "Follow the distance from home through the walk, the wait and the return."
        },
        {
         "f": "[[plot 0 13 0 500 | seg 0,0 5,400 | seg 5,400 8,400 | seg 8,400 12,0 | xl time (minutes) | yl distance (m)]]",
         "c": "Draw one straight piece for each stage of the trip."
        },
        {
         "w": "A rising line, then a flat line",
         "r": "Distance rises, then stays.",
         "m": "A1",
         "rules": [
          [
           "Shape of a graph",
           "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
           "walking away rises, waiting is flat"
          ]
         ],
         "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
        },
        {
         "w": "Then a falling line back to $0$",
         "r": "Distance from home returns to zero.",
         "m": "A1",
         "rules": [
          [
           "Shape of a graph",
           "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
           "walking home falls"
          ]
         ],
         "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
        },
        {
         "k": "The graph starts and ends at distance $0$, because Ben starts and ends at home."
        }
       ],
       "ans": "Up, flat, down"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "In which direction did Ben walk faster?",
       "sol": [
        {
         "p": "Speed is distance divided by time. The distance is the same both ways."
        },
        {
         "w": "Out: $\\dfrac{400}{5} = 80$, back: $\\dfrac{400}{4} = 100$ m per minute",
         "r": "Find each speed.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "each speed is the steepness of one part"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Faster going back",
         "r": "Compare the speeds.",
         "m": "A1"
        },
        {
         "k": "The return took less time for the same $400$ m."
        }
       ],
       "ans": "Going back"
      }
     ],
     "marks": 4
    },
    {
     "id": "e6-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sketch and interpret",
     "stem": "A tank is filled for $6$ minutes at $20$ L per minute from empty. Then it is left for $4$ minutes, and then drained at $30$ L per minute until empty.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the largest amount of water in the tank?",
       "sol": [
        {
         "p": "The tank holds most at the moment filling stops."
        },
        {
         "f": "[[plot 0 16 0 140 | seg 0,0 6,120 | seg 6,120 10,120 | seg 10,120 14,0 | xl time (minutes) | yl water (L)]]",
         "c": "One straight piece for each stage. The highest point is where filling stops."
        },
        {
         "w": "$20 \\times 6$",
         "r": "Multiply the rate by the time.",
         "m": "M1"
        },
        {
         "w": "$120$ L",
         "r": "Work out the product.",
         "m": "A1"
        },
        {
         "k": "The top of the graph is at $120$ L."
        }
       ],
       "ans": "$120$ L"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How long is the whole process?",
       "sol": [
        {
         "p": "The process has three stages: fill, wait and drain. Only the draining time is missing."
        },
        {
         "w": "Draining takes $\\dfrac{120}{30} = 4$ minutes",
         "r": "Divide the amount by the drain rate.",
         "m": "M1"
        },
        {
         "w": "Total $6 + 4 + 4$",
         "r": "Add the three times.",
         "m": "M1"
        },
        {
         "w": "$14$ minutes",
         "r": "Work out the sum.",
         "m": "A1"
        },
        {
         "k": "Draining $30$ L a minute for $4$ minutes removes all $120$ L."
        }
       ],
       "ans": "$14$ minutes"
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
   "id": "e6-a-s-m1",
   "type": "mcq",
   "kind": "Is it a function",
   "stem": "Which mapping is **not** a function?\n\n[[map 1 2 3 | 4 5 6 | 1>4 1>5 2>5 3>6 | Input ; Output]]",
   "opts": [
    {
     "t": "It is a function",
     "fb": "Look at the input $1$.",
     "ok": false,
     "y": "Did not notice the two arrows leaving one input."
    },
    {
     "t": "This one, because $5$ is used twice",
     "fb": "Two inputs may share an output.",
     "ok": false,
     "y": "Two arrows arriving at one output is allowed."
    },
    {
     "t": "This one, because $6$ is bigger than $3$",
     "fb": "Size does not matter.",
     "ok": false,
     "y": "Compared the sizes of numbers, which the definition never mentions."
    },
    {
     "t": "This one, because the input $1$ has two outputs",
     "fb": "A function gives each input exactly one output.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Count the arrows leaving each input. More than one breaks the function."
    },
    {
     "w": "$1$ goes to $4$ and to $5$",
     "r": "Check the arrows from each input.",
     "rules": [
      [
       "Function",
       "each input has exactly one output",
       "input $1$ has two outputs"
      ]
     ],
     "y": "A function is something you can rely on: the same input must always give the same result."
    },
    {
     "k": "Inputs $2$ and $3$ have one arrow each, so only $1$ causes the problem."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-m2",
   "type": "mcq",
   "kind": "Read the rule",
   "stem": "A function has the rule $y = 3x - 4$. Which input gives the output $11$?",
   "opts": [
    {
     "t": "$\\dfrac73$",
     "fb": "Add $4$ to both sides first.",
     "ok": false,
     "y": "Subtracted $4$ where it has to be added."
    },
    {
     "t": "$5$",
     "fb": "$3(5) - 4 = 11$.",
     "ok": true
    },
    {
     "t": "$29$",
     "fb": "That puts $11$ into the input place.",
     "ok": false,
     "y": "Substituted $11$ for $x$ and found an output."
    },
    {
     "t": "$15$",
     "fb": "Divide by $3$ after adding $4$.",
     "ok": false,
     "y": "Added $4$ correctly but stopped before dividing by $3$."
    }
   ],
   "sol": [
    {
     "p": "The $11$ is the output $y$. Put it there and solve for $x$."
    },
    {
     "w": "$11 = 3x - 4$, so $x = 5$",
     "r": "Set the output equal to $11$ and solve.",
     "rules": [
      [
       "Function",
       "each input has exactly one output",
       "the output $11$ belongs to one input here"
      ]
     ],
     "y": "A function is something you can rely on: the same input must always give the same result."
    },
    {
     "k": "Three $5$s make $15$, and $4$ less is $11$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-m3",
   "type": "mcq",
   "kind": "Which is linear",
   "stem": "Which equation is a linear function?",
   "opts": [
    {
     "t": "$y = 7 - \\dfrac{x}{3}$",
     "fb": "It can be written as $y = -\\dfrac13 x + 7$.",
     "ok": true
    },
    {
     "t": "$y = x^2 + 1$",
     "fb": "The power of $x$ is $2$.",
     "ok": false,
     "y": "Missed that a squared $x$ makes a curve."
    },
    {
     "t": "$xy = 4$",
     "fb": "This gives $y = \\dfrac4x$.",
     "ok": false,
     "y": "Did not notice the product of the two variables."
    },
    {
     "t": "$y = \\dfrac{6}{x}$",
     "fb": "$x$ is in the bottom of a fraction.",
     "ok": false,
     "y": "Missed that dividing by $x$ is not the same as dividing $x$."
    }
   ],
   "sol": [
    {
     "p": "A linear function can be rearranged into $y = mx + b$. Test each one."
    },
    {
     "w": "$y = 7 - \\dfrac x3 = -\\dfrac13 x + 7$",
     "r": "Write the fraction as a multiple of $x$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = -1/3$, $b = 7$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "Its values at $x = 0, 3, 6$ are $7, 6, 5$, dropping evenly."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-m4",
   "type": "mcq",
   "kind": "Read a graph",
   "stem": "The graph shows the height of water in a bath. When is the water level going down?\n\n[[plot 0 10 0 40 | seg 0,0 3,30 | seg 3,30 6,30 | seg 6,30 9,0 | xl time (min) | yl height (cm)]]",
   "opts": [
    {
     "t": "from $6$ to $9$ minutes",
     "fb": "The line goes down.",
     "ok": true
    },
    {
     "t": "from $0$ to $3$ minutes",
     "fb": "The line goes up.",
     "ok": false,
     "y": "Picked the rising part."
    },
    {
     "t": "from $3$ to $6$ minutes",
     "fb": "The line is flat.",
     "ok": false,
     "y": "Picked the part where the level does not change."
    },
    {
     "t": "never",
     "fb": "The line goes down at the end.",
     "ok": false,
     "y": "Missed the last part of the graph."
    }
   ],
   "sol": [
    {
     "p": "Going down means the height gets smaller as time moves on."
    },
    {
     "w": "From minute $6$ to minute $9$ the graph falls",
     "r": "A falling line means a decreasing value.",
     "rules": [
      [
       "Shape of a graph",
       "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
       "falling after minute $6$"
      ]
     ],
     "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
    },
    {
     "k": "The height is $30$ cm at $6$ minutes and $0$ cm at $9$ minutes."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Ordered pairs",
   "stem": "A relation is $(2, 5)$, $(3, 7)$, $(4, 9)$, $(5, 11)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is it a function? Explain.",
     "sol": [
      {
       "p": "Compare the first numbers of the four pairs."
      },
      {
       "f": "[[map 2 3 4 5 | 5 7 9 11 | 2>5 3>7 4>9 5>11 | Input ; Output]]",
       "c": ""
      },
      {
       "w": "Each input has one output",
       "r": "Check that no input is repeated with a different output.",
       "m": "M1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "four inputs, one output each"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "Yes",
       "r": "$2$, $3$, $4$ and $5$ each appear once.",
       "m": "R1"
      },
      {
       "k": "The outputs go up by $2$ for each step, a clear one-to-one pattern."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Add one ordered pair so that it is no longer a function.",
     "sol": [
      {
       "p": "Breaking a function needs one input with two different outputs."
      },
      {
       "w": "Use an input already there with a new output",
       "r": "A repeated input with two outputs breaks the rule.",
       "m": "M1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "give one input a second output"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "For example, $(2, 8)$",
       "r": "$2$ would then have outputs $5$ and $8$.",
       "m": "A1"
      },
      {
       "f": "[[map 2 3 4 5 | 5 8 7 9 11 | 2>5 2>8 3>7 4>9 5>11 | Input ; Output]]",
       "c": "Now two arrows leave $2$."
      },
      {
       "k": "A new input such as $(6, 13)$ would not break it, so the input must be an old one."
      }
     ],
     "ans": "For example, $(2, 8)$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Water tank",
   "stem": "A tank starts with $40$ liters and gains $15$ liters each minute.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the volume $V$ as a function of the time $t$ in minutes.",
     "sol": [
      {
       "p": "Start with the amount already in the tank and add the amount for $t$ minutes."
      },
      {
       "w": "$V = 40 + 15t$",
       "r": "Start at $40$ and add $15$ for each minute.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$b = 40$ and $m = 15$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$V = 15t + 40$",
       "r": "Write in slope-intercept form.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $15$, intercept $40$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $t = 0$ the tank holds its starting $40$ liters."
      }
     ],
     "ans": "$V = 15t + 40$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When is the volume $160$ liters?",
     "sol": [
      {
       "p": "The volume is known, so solve for the time."
      },
      {
       "f": "[[plot 0 11 0 220 | fn 40+15*x | guide 8,0 8,160 | guide 0,160 8,160 | pt 8,160 nw (?, 160) | xl time (min) | yl volume (L)]]",
       "c": ""
      },
      {
       "w": "$160 = 15t + 40$",
       "r": "Set $V = 160$.",
       "m": "M1"
      },
      {
       "w": "$t = 8$ minutes",
       "r": "Divide to solve the equation.",
       "m": "A1"
      },
      {
       "k": "In $8$ minutes the tank gains $120$ liters on top of $40$."
      }
     ],
     "ans": "$8$ minutes"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two functions",
   "stem": "Function $A$ is $y = 4x - 1$. Function $B$ is given by the table.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ |\n| $y$ ¦ $1$ ¦ $2$ ¦ $5$ ¦ $10$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is function $B$ linear? Explain.",
     "sol": [
      {
       "p": "A function is linear when $y$ changes by the same amount for each step of $1$."
      },
      {
       "w": "The changes in $y$ are $1$, $3$, $5$",
       "r": "Subtract neighboring values.",
       "m": "M1"
      },
      {
       "w": "No",
       "r": "The change is not the same each time.",
       "m": "R1"
      },
      {
       "k": "A line starting $1, 2$ would continue with $3$, but the table shows $5$."
      }
     ],
     "ans": "No"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which function is greater when $x = 3$, and by how much?",
     "sol": [
      {
       "p": "Work out each function at the same input, then compare."
      },
      {
       "f": "[[plot -1 5 -2 14 | grid | fn 4*x-1 | dots 0,1 1,2 2,5 3,10 | pt 3,11 nw A | tag 3,10 e B]]",
       "c": "Function A is the line. Function B is the separate points."
      },
      {
       "w": "$A$: $4(3) - 1 = 11$. $B$: $10$.",
       "r": "Find both values at $x = 3$.",
       "m": "M1"
      },
      {
       "w": "$A$, by $1$",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "Adding $1$ to the value of $B$ gives $11$, the value of $A$."
      }
     ],
     "ans": "$A$, by $1$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A bike ride",
   "stem": "The graph shows Nok's distance from home.\n\n[[plot 0 14 0 8 | seg 0,0 4,6 | seg 4,6 7,6 | seg 7,6 13,0 | @ 4,6 7,6 13,0 | xl time (min) | yl distance (km)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find Nok's speed on the way out, in km per minute.",
     "sol": [
      {
       "p": "Speed on the way out is the slope of the first part."
      },
      {
       "w": "$\\dfrac{6 - 0}{4 - 0}$",
       "r": "Find the slope of the first part.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "points $(0, 0)$ and $(4, 6)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$1.5$ km per minute",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "Four minutes at $1.5$ km each covers $6$ km."
      }
     ],
     "ans": "$1.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe what happens from $4$ to $7$ and from $7$ to $13$ minutes.",
     "sol": [
      {
       "p": "Look at whether each part is flat or falling, then measure the fall."
      },
      {
       "w": "Nok stops for $3$ minutes",
       "r": "The graph is flat.",
       "m": "A1",
       "rules": [
        [
         "Shape of a graph",
         "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
         "level from $4$ to $7$"
        ]
       ],
       "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
      },
      {
       "w": "Nok rides home more slowly, at $1$ km per minute",
       "r": "The graph falls $6$ km in $6$ minutes.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the slope is $-1$ from $7$ to $13$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "The last part is less steep than the first, which agrees with a slower ride."
      }
     ],
     "ans": "stops, then rides home"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Choose a plan",
   "stem": "Gym A charges $500$ baht to join and $100$ baht a visit. Gym B charges $150$ baht a visit with no joining fee.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the cost $C$ of each as a function of the number of visits $v$.",
     "sol": [
      {
       "p": "Each cost is a fixed fee plus a price for every visit."
      },
      {
       "w": "$C_A = 100v + 500$",
       "r": "Let $C_A$ be the cost at gym $A$ after $v$ visits.",
       "m": "A1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "fee $500$, then $100$ a visit"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$C_B = 150v$",
       "r": "Let $C_B$ be the cost at gym $B$.",
       "m": "A1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "no fee, $150$ a visit"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "k": "One visit costs $600$ baht at A and $150$ baht at B."
      }
     ],
     "ans": "$C_A = 100v + 500$, $C_B = 150v$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For how many visits do they cost the same?",
     "sol": [
      {
       "p": "Equal cost means the two expressions have the same value."
      },
      {
       "f": "[[plot 0 16 0 2400 | step 2 400 | fn 500+100*x | fd 150*x | pt 10,1500 se (?, 1500) | tag 4,900 nw A | tag 4,600 se B | xl visits | yl cost (baht)]]",
       "c": "The costs are equal where the lines cross."
      },
      {
       "w": "$100v + 500 = 150v$",
       "r": "Set the costs equal.",
       "m": "M1"
      },
      {
       "w": "$v = 10$",
       "r": "Solve $50v = 500$.",
       "m": "A1"
      },
      {
       "k": "Ten visits cost $1500$ baht at each gym."
      }
     ],
     "ans": "$10$ visits"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Both functions are linear. Which one is also proportional? Explain.",
     "sol": [
      {
       "p": "Proportional means no fixed part, so zero visits must cost nothing."
      },
      {
       "w": "$C_B = 150v$ passes through $(0, 0)$",
       "r": "A proportional function has no fixed part.",
       "m": "M1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "$k = 150$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "w": "Only gym B",
       "r": "$C_A$ is $500$ when $v = 0$.",
       "m": "R1"
      },
      {
       "k": "Doubling the visits doubles the cost only at gym B."
      }
     ],
     "ans": "Gym B"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "e6-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A falling temperature",
   "stem": "The temperature of a cup of tea is recorded.\n\n| Time (min) ¦ $0$ ¦ $5$ ¦ $10$ ¦ $15$ |\n| Temperature (°C) ¦ $90$ ¦ $65$ ¦ $50$ ¦ $40$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is the temperature a function of the time? Explain.",
     "sol": [
      {
       "p": "For a function, each time may have only one temperature."
      },
      {
       "w": "Each time has one temperature",
       "r": "A thermometer reads one value at a time.",
       "m": "M1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "one time, one reading"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "Yes",
       "r": "No input has two outputs.",
       "m": "R1"
      },
      {
       "k": "The times $0$, $5$, $10$ and $15$ are all different."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe how the temperature changes over time.",
     "sol": [
      {
       "p": "Look at the direction of the values, then at the size of each drop."
      },
      {
       "w": "It decreases",
       "r": "The values go down.",
       "m": "A1",
       "rules": [
        [
         "Shape of a graph",
         "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
         "the values are falling"
        ]
       ],
       "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
      },
      {
       "w": "It falls more slowly as time passes",
       "r": "The falls are $25$, $15$ and $10$.",
       "m": "A1"
      },
      {
       "k": "The three drops add to $50$, which is $90 - 40$."
      }
     ],
     "ans": "decreasing, more slowly"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is the function linear? Explain.",
     "sol": [
      {
       "p": "The times are equally spaced, so a linear function would need equal drops."
      },
      {
       "w": "Changes over equal times are $-25$, $-15$, $-10$",
       "r": "Compare the changes.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "every $5$ minutes should give the same change"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "No",
       "r": "The changes are not equal.",
       "m": "R1"
      },
      {
       "k": "A drop of $25$ every time would reach $15$ degrees by minute $15$, not $40$."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "e6-b-s-m1",
   "type": "mcq",
   "kind": "Graph or not",
   "stem": "Which of these is **not** the graph of a function?",
   "opts": [
    {
     "t": "A V-shaped graph, such as $y = |x|$",
     "fb": "Every $x$ has one $y$.",
     "ok": false,
     "y": "The V shape repeats outputs, not inputs."
    },
    {
     "t": "A horizontal line, such as $y = 2$",
     "fb": "Every $x$ has one $y$.",
     "ok": false,
     "y": "Many inputs sharing one output is still allowed."
    },
    {
     "t": "A line that slopes down",
     "fb": "Every $x$ has one $y$.",
     "ok": false,
     "y": "A slanted line meets each vertical line only once."
    },
    {
     "t": "A vertical line, such as $x = 2$",
     "fb": "It has one input with many outputs.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Imagine a vertical line sweeping across each graph. A function is never met twice."
    },
    {
     "f": "[[plot -4 5 -4 5 | grid | vl 2 | tag 2,3.5 e x = 2]]",
     "c": "The line passes through many points with the same input."
    },
    {
     "w": "For $x = 2$ there are many values of $y$",
     "r": "A function gives each input exactly one output.",
     "rules": [
      [
       "Vertical line test",
       "a graph is a function if no vertical line meets it twice",
       "$x = 2$ lies along the test line itself"
      ]
     ],
     "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
    },
    {
     "k": "Both $(2, 0)$ and $(2, 1)$ are on it, one input with two outputs."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-m2",
   "type": "mcq",
   "kind": "From words",
   "stem": "A function takes a number, doubles it, then adds $7$. Which input gives the output $19$?",
   "opts": [
    {
     "t": "$13$",
     "fb": "Subtract $7$, then divide by $2$.",
     "ok": false,
     "y": "Divided without first removing the $7$."
    },
    {
     "t": "$26$",
     "fb": "Undo the addition before the doubling.",
     "ok": false,
     "y": "Added $7$ to $19$ instead of taking it away."
    },
    {
     "t": "$45$",
     "fb": "That puts $19$ in as the input.",
     "ok": false,
     "y": "Ran the machine forward on $19$."
    },
    {
     "t": "$6$",
     "fb": "$2(6) + 7 = 19$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Write the two actions as $2x + 7$, then work backwards from $19$."
    },
    {
     "w": "$2x + 7 = 19$, so $x = 6$",
     "r": "Write the rule as an equation and solve.",
     "rules": [
      [
       "Function",
       "each input has exactly one output",
       "the output $19$ equals $2x + 7$"
      ]
     ],
     "y": "A function is something you can rely on: the same input must always give the same result."
    },
    {
     "k": "Double $6$ is $12$, and $7$ more is $19$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-m3",
   "type": "mcq",
   "kind": "From a table",
   "stem": "Which table shows a function that is **not** linear?\n\n| Table ¦ $x = 1$ ¦ $x = 2$ ¦ $x = 3$ ¦ $x = 4$ |\n| P ¦ $3$ ¦ $6$ ¦ $12$ ¦ $24$ |\n| Q ¦ $9$ ¦ $7$ ¦ $5$ ¦ $3$ |\n| R ¦ $4$ ¦ $4$ ¦ $4$ ¦ $4$ |\n| S ¦ $2$ ¦ $7$ ¦ $12$ ¦ $17$ |",
   "opts": [
    {
     "t": "P",
     "fb": "The changes are $3$, $6$, $12$, which are not equal.",
     "ok": true
    },
    {
     "t": "S",
     "fb": "$y$ goes up by $5$ each time.",
     "ok": false,
     "y": "A steady rise is a constant change."
    },
    {
     "t": "R",
     "fb": "A constant function is linear.",
     "ok": false,
     "y": "A change of zero each time is constant."
    },
    {
     "t": "Q",
     "fb": "$y$ goes down by $2$ each time.",
     "ok": false,
     "y": "A steady fall is still a constant change."
    }
   ],
   "sol": [
    {
     "p": "Find the change in $y$ from column to column in each row. The row with uneven changes is the odd one."
    },
    {
     "w": "$6 - 3 = 3$, $12 - 6 = 6$",
     "r": "Subtract neighboring values in row P."
    },
    {
     "k": "Row P doubles each time, which is multiplying, not adding."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-m4",
   "type": "mcq",
   "kind": "Which story",
   "stem": "Which story fits the graph?\n\n[[plot 0 10 0 10 | seg 0,8 3,2 | seg 3,2 7,2 | seg 7,2 10,9 | noyt | xl time | yl distance from school]]",
   "opts": [
    {
     "t": "Walk away from school, wait, then return",
     "fb": "The distance would rise first.",
     "ok": false,
     "y": "Had the distance rising at the start."
    },
    {
     "t": "Walk toward school, wait, then walk back away",
     "fb": "The distance falls, stays the same, then rises.",
     "ok": true
    },
    {
     "t": "Walk toward school without stopping",
     "fb": "The flat part is a stop.",
     "ok": false,
     "y": "Ignored the level part in the middle."
    },
    {
     "t": "Walk up a hill, stop, walk down",
     "fb": "The graph shows distance from school, not height.",
     "ok": false,
     "y": "Took the vertical axis to be height above the ground."
    }
   ],
   "sol": [
    {
     "p": "Translate each part of the graph: down means closer to school, flat means stopped."
    },
    {
     "w": "Falls, then flat, then rises",
     "r": "A falling distance means getting closer to school.",
     "rules": [
      [
       "Shape of a graph",
       "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
       "down, level, up"
      ]
     ],
     "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
    },
    {
     "k": "The graph ends higher than it began, so the walker finishes farther from school."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A table of pairs",
   "stem": "The table shows ages of students and the number of pets they have.\n\n| Age ¦ $12$ ¦ $13$ ¦ $13$ ¦ $14$ |\n| Pets ¦ $1$ ¦ $0$ ¦ $2$ ¦ $1$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is the number of pets a function of age? Explain.",
     "sol": [
      {
       "p": "Age is the input here. Look for an age listed with two different numbers of pets."
      },
      {
       "w": "The input $13$ has outputs $0$ and $2$",
       "r": "Look for a repeated input.",
       "m": "M1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "age $13$ has two outputs"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "No",
       "r": "One input has two outputs.",
       "m": "R1"
      },
      {
       "k": "Knowing a student is $13$ does not fix the number of pets."
      }
     ],
     "ans": "No"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is age a function of the number of pets? Explain.",
     "sol": [
      {
       "p": "Swap the roles: the number of pets goes in and the age comes out."
      },
      {
       "w": "Turn the table around: the input $1$ gives ages $12$ and $14$",
       "r": "Now the number of pets is the input.",
       "m": "M1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "one pet goes with two ages"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "No",
       "r": "The input $1$ has two outputs.",
       "m": "R1"
      },
      {
       "k": "The two students with one pet each are different ages."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A candle",
   "stem": "A candle is $30$ cm tall and burns $4$ cm each hour.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the height $h$ as a function of time $t$ in hours.",
     "sol": [
      {
       "p": "The candle starts at full height and loses the same length each hour."
      },
      {
       "w": "$h = 30 - 4t$",
       "r": "Start at $30$ and take away $4$ each hour.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$b = 30$ and $m = -4$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$h = -4t + 30$",
       "r": "Write in slope-intercept form.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $-4$, intercept $30$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "After $1$ hour the height is $26$ cm, which is $4$ less than $30$."
      }
     ],
     "ans": "$h = -4t + 30$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "What inputs make sense in this story?",
     "sol": [
      {
       "p": "Time cannot be negative, and the height cannot drop below zero."
      },
      {
       "w": "$h = 0$ gives $t = 7.5$",
       "r": "The candle cannot be shorter than $0$.",
       "m": "M1"
      },
      {
       "f": "[[plot 0 9 0 36 | fn 30-4*x ; 0 7.5 | pt 0,30 ne (0, 30) | pt 7.5,0 ne (7.5, 0) | xl time (hours) | yl height (cm)]]",
       "c": "The graph stops when the candle has burned away."
      },
      {
       "w": "$0 \\le t \\le 7.5$",
       "r": "Time starts at $0$ and ends when the candle is gone.",
       "m": "A1"
      },
      {
       "k": "Burning $4$ cm an hour for $7.5$ hours uses the whole $30$ cm."
      }
     ],
     "ans": "$0 \\le t \\le 7.5$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A square and its sides",
   "stem": "The side of a square is $s$ cm.\n\n[[geo auto 160 150 | poly 0,0 5,0 5,5 0,5 | side 5,0 0,0 s]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the perimeter $P$ and the area $A$ as functions of $s$.",
     "sol": [
      {
       "p": "Perimeter adds the four sides. Area multiplies two sides."
      },
      {
       "w": "$P = 4s$",
       "r": "Add four equal sides.",
       "m": "A1"
      },
      {
       "w": "$A = s^2$",
       "r": "Multiply side by side.",
       "m": "A1"
      },
      {
       "k": "A square with side $3$ has perimeter $12$ and area $9$."
      }
     ],
     "ans": "$P = 4s$, $A = s^2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which is linear? Show how you know using $s = 1, 2, 3$.",
     "sol": [
      {
       "p": "A linear function goes up by the same amount for each step of $1$ in $s$."
      },
      {
       "w": "$P = 4, 8, 12$ and $A = 1, 4, 9$",
       "r": "Work out both for each side length.",
       "m": "M1"
      },
      {
       "f": "[[plot 0 5 0 18 | fn 4*x ; 0 4.4 | fd x^2 ; 0 4.2 | dots 1,4 2,8 3,12 1,1 2,4 3,9 | tag 2,8 nw P | tag 3,9 se A | xl s]]",
       "c": "The points for $P$ are on a straight line. The points for $A$ are on a curve."
      },
      {
       "w": "Only $P$ is linear",
       "r": "$P$ goes up by $4$ each time, but $A$ does not go up by the same amount.",
       "m": "R1"
      },
      {
       "k": "The changes in $A$ are $3$ and then $5$."
      }
     ],
     "ans": "the perimeter"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Sketch a story",
   "stem": "A kite rises quickly for $2$ minutes, stays at the same height for $3$ minutes, then falls slowly for $5$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Sketch a graph of the height against time.",
     "sol": [
      {
       "p": "Turn each phrase into a piece of graph: the direction from rise, stay or fall, and the steepness from quickly or slowly."
      },
      {
       "w": "A steep rising part from minute $0$ to minute $2$",
       "r": "Rising quickly means a steep slope.",
       "m": "A1",
       "rules": [
        [
         "Shape of a graph",
         "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
         "rising, and steeply"
        ]
       ],
       "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
      },
      {
       "w": "A flat part from minute $2$ to minute $5$",
       "r": "Height does not change.",
       "m": "A1",
       "rules": [
        [
         "Shape of a graph",
         "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
         "level"
        ]
       ],
       "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
      },
      {
       "w": "[[plot 0 11 0 10 | seg 0,0 2,8 | seg 2,8 5,8 | seg 5,8 10,0 | noyt | xl time (min) | yl height]]",
       "r": "A gentle falling part from minute $5$ to minute $10$.",
       "m": "A1"
      },
      {
       "k": "The three parts last $2$, $3$ and $5$ minutes, ending at minute $10$."
      }
     ],
     "ans": "graph shown"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "On which part is the rate of change negative?",
     "sol": [
      {
       "p": "A negative rate of change means the height is getting smaller."
      },
      {
       "w": "From $5$ to $10$ minutes",
       "r": "The graph falls there.",
       "m": "A1",
       "rules": [
        [
         "Shape of a graph",
         "rising: $y$ increases; flat: $y$ stays the same; falling: $y$ decreases",
         "only the last part falls"
        ]
       ],
       "y": "Reading from left to right, $x$ only moves forward, so the height alone shows the change."
      },
      {
       "k": "The first part has a positive rate and the middle part a rate of $0$."
      }
     ],
     "ans": "$5$ to $10$ minutes"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Two printers",
   "stem": "Printer A prints $12$ pages each minute. Printer B is described by the table.\n\n| Time (min) ¦ $1$ ¦ $2$ ¦ $3$ |\n| Pages ¦ $20$ ¦ $30$ ¦ $40$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for each, with $p$ pages after $t$ minutes.",
     "sol": [
      {
       "p": "Find the pages added each minute and the pages at time $0$ for each printer."
      },
      {
       "w": "$p_A = 12t$",
       "r": "Let $p_A$ be printer $A$'s pages: $12$ each minute from $0$.",
       "m": "A1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$m = 12$ and $b = 0$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "$p_B = 10t + 10$",
       "r": "Let $p_B$ be printer $B$'s pages: up $10$ a minute.",
       "m": "A1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$m = 10$ and $b = 10$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "k": "At $t = 2$ the second function gives $30$, as the table does."
      }
     ],
     "ans": "$p_A = 12t$, $p_B = 10t + 10$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "After how many minutes have they printed the same number of pages?",
     "sol": [
      {
       "p": "The same number of pages means the two expressions are equal."
      },
      {
       "f": "[[plot 0 9 0 110 | fn 12*x | fd 10+10*x | pt 5,60 se (?, 60) | tag 2,24 se A | tag 2,30 nw B | xl time (min) | yl pages]]",
       "c": ""
      },
      {
       "w": "$12t = 10t + 10$",
       "r": "Set the two equal.",
       "m": "M1"
      },
      {
       "w": "$t = 5$",
       "r": "Solve $2t = 10$.",
       "m": "A1"
      },
      {
       "k": "After $5$ minutes each has printed $60$ pages."
      }
     ],
     "ans": "$5$ minutes"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Are both functions linear and proportional? Explain.",
     "sol": [
      {
       "p": "Linear needs a constant rate. Proportional also needs zero pages at time zero."
      },
      {
       "w": "Both are linear",
       "r": "Each goes up by the same amount each minute.",
       "m": "A1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "constant rates $12$ and $10$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "Only $p_A$ is proportional",
       "r": "$p_B$ is $10$ when $t = 0$.",
       "m": "R1",
       "rules": [
        [
         "Proportional relationship",
         "$y = kx$, where $k$ is the constant rate",
         "only $p_A$ has the form $12t$"
        ]
       ],
       "y": "Every value of $y$ is the same multiple of $x$, and $x = 0$ gives $y = 0$, so the graph goes through the origin."
      },
      {
       "k": "Printer B's pages do not double when the time doubles from $1$ to $2$ minutes."
      }
     ],
     "ans": "both linear; only A proportional"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "e6-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A parking fee",
   "stem": "A car park charges $20$ baht for any part of the first hour, then $20$ baht for each extra hour or part of an hour.\n\n[[plot 0 5 0 100 | seg 0,20 1,20 oc | seg 1,40 2,40 oc | seg 2,60 3,60 oc | seg 3,80 4,80 oc | xl time (hours) | yl fee (baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is the fee a function of the time? Explain.",
     "sol": [
      {
       "p": "Ask whether any single time could have two different fees."
      },
      {
       "w": "Each time has one fee",
       "r": "The graph never has two heights at one time.",
       "m": "M1",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         "the open circles stop two fees at one hour mark"
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "w": "Yes",
       "r": "Open and filled circles show which value is used at each hour.",
       "m": "R1"
      },
      {
       "k": "At exactly $1$ hour only the filled circle, $20$ baht, counts."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the fee for $2.5$ hours and for exactly $3$ hours.",
     "sol": [
      {
       "p": "Find which step each time belongs to, taking care at the ends."
      },
      {
       "f": "[[plot 0 5 0 100 | seg 0,20 1,20 oc | seg 1,40 2,40 oc | seg 2,60 3,60 oc | seg 3,80 4,80 oc | guide 2.5,0 2.5,60 | pt 2.5,60 n 2.5 h | tag 3,60 e 3 h | xl time (hours) | yl fee (baht)]]",
       "c": "The filled end of a step belongs to it, so exactly $3$ hours is still on the third step."
      },
      {
       "w": "$2.5$ hours: $60$ baht",
       "r": "$2.5$ is in the third hour.",
       "m": "A1"
      },
      {
       "w": "$3$ hours: $60$ baht",
       "r": "The end at $3$ is included on the third step.",
       "m": "A1"
      },
      {
       "k": "Three hours or part hours at $20$ baht each make $60$."
      }
     ],
     "ans": "$60$ and $60$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is the fee a linear function of time? Explain.",
     "sol": [
      {
       "p": "A linear graph is a single straight line with one constant rate."
      },
      {
       "w": "The graph is made of flat steps",
       "r": "A linear function is one straight line.",
       "m": "M1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "the fee jumps and then stays level"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "No",
       "r": "The fee does not change at a constant rate.",
       "m": "R1"
      },
      {
       "k": "From $0.2$ to $0.8$ hours the fee does not change, but across $1$ hour it jumps."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    4
   ],
   "calc": true
  }
 ]
};
