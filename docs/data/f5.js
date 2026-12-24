window.UNITS=window.UNITS||{};
window.UNITS.f5={
 "id": "f5",
 "no": 5,
 "title": "Linear Functions",
 "pages": [
  {
   "n": 1,
   "title": "Domain and range",
   "skills": "Domain and range of a function",
   "topic": "Functions",
   "uses": [],
   "goal": "Find the set of inputs and the set of outputs of a function from pairs, a graph or a context.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f5-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The domain of a function is the set of all",
     "opts": [
      {
       "t": "slopes",
       "fb": "A slope is not an input.",
       "ok": false
      },
      {
       "t": "points on the graph",
       "fb": "The domain holds only the $x$-values.",
       "ok": false
      },
      {
       "t": "inputs",
       "fb": "These are the values that $x$ can take.",
       "ok": true
      },
      {
       "t": "outputs",
       "fb": "That is the range.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Domain $=$ inputs, range $=$ outputs",
       "r": "Recall the two words."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the range of $\\{(-1, 4), (0, 4), (2, 7)\\}$?",
     "opts": [
      {
       "t": "$4 \\le y \\le 7$",
       "fb": "Only two values occur.",
       "ok": false
      },
      {
       "t": "$\\{-1, 0, 2\\}$",
       "fb": "That is the domain.",
       "ok": false
      },
      {
       "t": "$\\{4, 7\\}$",
       "fb": "List each output once.",
       "ok": true
      },
      {
       "t": "$\\{4, 4, 7\\}$",
       "fb": "A set does not repeat values.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Outputs: $4, 4, 7$",
       "r": "Collect the $y$-values and remove repeats."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A segment runs from $(-2, 1)$ to $(3, 6)$. A student writes the domain as $1 \\le x \\le 6$. What is wrong?\n\n[[plot -4 5 -1 8 | grid | seg -2,1 3,6 cc | tag -2,1 w (−2, 1) | tag 3,6 e (3, 6)]]",
     "opts": [
      {
       "t": "The domain is $-2$ and $3$ only",
       "fb": "The segment fills every value between.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The $x$-values of the endpoints are $-2$ and $3$.",
       "ok": false
      },
      {
       "t": "$1$ to $6$ is the range; the domain is $-2 \\le x \\le 3$",
       "fb": "Domain reads along the $x$-axis.",
       "ok": true
      },
      {
       "t": "The domain is all real numbers",
       "fb": "The segment has ends.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Domain: $-2 \\le x \\le 3$",
       "r": "Read the leftmost and rightmost points."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From a table",
     "stem": "| $x$ ¦ -2 ¦ 0 ¦ 3 ¦ 5\n| $y$ ¦ 7 ¦ 3 ¦ -3 ¦ -7",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain and the range.",
       "sol": [
        {
         "w": "Domain $\\{-2, 0, 3, 5\\}$",
         "r": "List the $x$-values.",
         "m": "A1"
        },
        {
         "w": "Range $\\{-7, -3, 3, 7\\}$",
         "r": "List the $y$-values.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 7 -9 9 | dots -2,7 0,3 3,-3 5,-7]]",
         "c": ""
        }
       ],
       "ans": "Domain $\\{-2,0,3,5\\}$, range $\\{-7,-3,3,7\\}$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From an equation",
     "stem": "The function is $y = -2x + 5$ with domain $\\{-1, 0, 2, 4\\}$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the range.",
       "sol": [
        {
         "w": "$y(-1) = 7$ and $y(0) = 5$",
         "r": "Put each input into the rule.",
         "m": "M1"
        },
        {
         "w": "$y(2) = 1$ and $y(4) = -3$",
         "r": "Do the same for the others.",
         "m": "A1"
        },
        {
         "w": "Range $\\{-3, 1, 5, 7\\}$",
         "r": "List the outputs.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 6 -5 9 | dots -1,7 0,5 2,1 4,-3]]",
         "c": "Four inputs give four separate points."
        }
       ],
       "ans": "$\\{-3, 1, 5, 7\\}$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Restricted line",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The function $y = \\dfrac{2}{3}x - 1$ has domain $-3 \\le x \\le 9$. Find the range.",
       "sol": [
        {
         "w": "$y(-3) = -3$",
         "r": "Find the output at the left end.",
         "m": "M1"
        },
        {
         "w": "$y(9) = 5$",
         "r": "Find the output at the right end.",
         "m": "A1"
        },
        {
         "w": "$-3 \\le y \\le 5$",
         "r": "The line increases, so the ends give the range.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 11 -5 7 | grid | seg -3,-3 9,5 cc | tag -3,-3 w (−3, −3) | tag 9,5 n (9, 5)]]",
         "c": ""
        }
       ],
       "ans": "$-3 \\le y \\le 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which $x$ is $y = 1$?",
       "sol": [
        {
         "w": "$\\dfrac23 x - 1 = 1$",
         "r": "Set the rule equal to $1$.",
         "m": "M1"
        },
        {
         "w": "$x = 3$",
         "r": "Add $1$ and multiply by $\\dfrac32$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 3$"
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
   "title": "Discrete and continuous domains",
   "skills": "Discrete and continuous domains",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Decide whether the inputs are separate values or a whole interval.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f5-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A discrete domain",
     "opts": [
      {
       "t": "includes every number in an interval",
       "fb": "That is continuous.",
       "ok": false
      },
      {
       "t": "has no values",
       "fb": "A domain holds the inputs.",
       "ok": false
      },
      {
       "t": "is always negative",
       "fb": "The type does not depend on sign.",
       "ok": false
      },
      {
       "t": "has separate values with gaps between them",
       "fb": "Such as counting numbers.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Separate values, so the graph is dots",
       "r": "Recall the two types."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which situation has a continuous domain?",
     "opts": [
      {
       "t": "The number of tickets sold",
       "fb": "Tickets are counted.",
       "ok": false
      },
      {
       "t": "The time a candle burns",
       "fb": "Time can take any value in an interval.",
       "ok": true
      },
      {
       "t": "The number of students on a bus",
       "fb": "People are counted.",
       "ok": false
      },
      {
       "t": "The number of goals in a match",
       "fb": "Goals are counted.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Measured quantities are usually continuous",
       "r": "Ask whether in-between values make sense."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student draws a line through the graph of the cost of $n$ movie tickets. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "The line suggests parts of tickets.",
       "ok": false
      },
      {
       "t": "The line should be curved",
       "fb": "The points are linear.",
       "ok": false
      },
      {
       "t": "The graph should start at a negative value",
       "fb": "A count cannot be negative.",
       "ok": false
      },
      {
       "t": "Only whole numbers of tickets make sense, so plot separate points",
       "fb": "You cannot buy $2.5$ tickets.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 6 0 1000 | dots 0,0 1,160 2,320 3,480 4,640 5,800 | xl tickets n | yl cost (baht)]]",
       "c": "An example with tickets at 160 baht. There is no point at n = 1.5."
      },
      {
       "w": "Domain: $\\{0, 1, 2, \\ldots\\}$",
       "r": "The inputs are counts."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Classify",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A rental costs $40x$ baht for $x$ bikes. Is the domain discrete or continuous? Explain.",
       "sol": [
        {
         "w": "$x$ counts bikes",
         "r": "Ask what $x$ measures.",
         "m": "M1"
        },
        {
         "w": "Discrete",
         "r": "Bikes come in whole numbers.",
         "m": "A1"
        }
       ],
       "ans": "Discrete"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A tap fills $7x$ liters after $x$ minutes. Is the domain discrete or continuous?",
       "sol": [
        {
         "w": "$x$ measures time",
         "r": "Ask what $x$ measures.",
         "m": "M1"
        },
        {
         "w": "Continuous",
         "r": "Time takes every value in an interval.",
         "m": "A1"
        }
       ],
       "ans": "Continuous"
      }
     ],
     "marks": 4
    },
    {
     "id": "f5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Domain and range",
     "stem": "A baker sells boxes of $6$ cakes. She has $5$ boxes. Let $y$ be the cakes sold when $x$ boxes are sold.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the function, the domain and the range.",
       "sol": [
        {
         "w": "$y = 6x$",
         "r": "Each box holds $6$ cakes.",
         "m": "A1"
        },
        {
         "w": "Domain $\\{0, 1, 2, 3, 4, 5\\}$",
         "r": "She sells a whole number of boxes.",
         "m": "A1"
        },
        {
         "w": "Range $\\{0, 6, 12, 18, 24, 30\\}$",
         "r": "Apply the rule to each input.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 6 0 34 | dots 0,0 1,6 2,12 3,18 4,24 5,30 | xl boxes x | yl cakes y]]",
         "c": ""
        }
       ],
       "ans": "$y = 6x$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A tank",
     "stem": "A tank holds $90$ L and drains at $7.5$ L per minute.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the volume $V$ after $t$ minutes and state the domain.",
       "sol": [
        {
         "w": "$V = 90 - 7.5t$",
         "r": "Start at $90$ and subtract the rate times time.",
         "m": "A1"
        },
        {
         "w": "$0 \\le t \\le 12$",
         "r": "The tank is empty when $V = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 14 0 100 | seg 0,90 12,0 cc | xl time t (minutes) | yl volume V (L)]]",
         "c": ""
        }
       ],
       "ans": "$V = 90 - 7.5t$, $0 \\le t \\le 12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the range and say whether the domain is discrete or continuous.",
       "sol": [
        {
         "w": "$0 \\le V \\le 90$",
         "r": "Read the volume at the two ends.",
         "m": "A1"
        },
        {
         "w": "Continuous, since time runs through every value",
         "r": "Explain the type.",
         "m": "R1"
        }
       ],
       "ans": "$0 \\le V \\le 90$, continuous"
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
   "title": "Function notation",
   "skills": "Function notation",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Read and use $f(x)$, and compare the graphs of linear functions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f5-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$f(4) = 9$ means",
     "opts": [
      {
       "t": "$f$ times $4$ is $9$",
       "fb": "$f(4)$ is not a product.",
       "ok": false
      },
      {
       "t": "the slope is $\\dfrac94$",
       "fb": "One value does not give a slope.",
       "ok": false
      },
      {
       "t": "the input $4$ gives the output $9$",
       "fb": "The point $(4, 9)$ is on the graph.",
       "ok": true
      },
      {
       "t": "the input $9$ gives the output $4$",
       "fb": "The input is inside the brackets.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x, f(x)) = (4, 9)$",
       "r": "Read input and output."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How does the graph of $g(x) = 4x + 7$ compare with $f(x) = 4x$?",
     "opts": [
      {
       "t": "It is moved $7$ units up",
       "fb": "Every output is $7$ more.",
       "ok": true
      },
      {
       "t": "It is steeper",
       "fb": "Both slopes are $4$.",
       "ok": false
      },
      {
       "t": "It is moved $7$ units left",
       "fb": "The change is to the output.",
       "ok": false
      },
      {
       "t": "It is moved $7$ units down",
       "fb": "Adding raises the graph.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 4 -6 14 | line 4,0 | dash 4,7 | arr 0,0 0,6.7 | tag 0,3.5 e 7]]",
       "c": "Every point moves 7 units up."
      },
      {
       "w": "$g(x) = f(x) + 7$",
       "r": "Compare the two rules."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $f(x) = 2x + 1$, a student says $f(x + 3) = f(x) + 3$. What is true?",
     "opts": [
      {
       "t": "$f(x + 3) = 2x + 7$, which is $f(x) + 6$",
       "fb": "The whole input is multiplied by $2$.",
       "ok": true
      },
      {
       "t": "They are equal",
       "fb": "$2(x+3) + 1$ is not $2x + 4$.",
       "ok": false
      },
      {
       "t": "$f(x + 3) = 5x + 1$",
       "fb": "The input is substituted for $x$.",
       "ok": false
      },
      {
       "t": "$f(x + 3) = 2x + 4$",
       "fb": "The bracket must be multiplied by $2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$f(x+3) = 2(x+3) + 1 = 2x + 7$",
       "r": "Substitute the whole input."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate",
     "stem": "Let $f(x) = x + 13$ and $g(x) = -x + 9$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(-4)$ and $g(8)$.",
       "sol": [
        {
         "w": "$f(-4) = 9$",
         "r": "Put $-4$ into $f$.",
         "m": "A1"
        },
        {
         "w": "$g(8) = 1$",
         "r": "Put $8$ into $g$.",
         "m": "A1"
        }
       ],
       "ans": "$9$ and $1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $g(x) = 0$.",
       "sol": [
        {
         "w": "$-x + 9 = 0$",
         "r": "Set the rule equal to $0$.",
         "m": "M1"
        },
        {
         "w": "$x = 9$",
         "r": "Add $x$ to both sides.",
         "m": "A1"
        }
       ],
       "ans": "$x = 9$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A context",
     "stem": "The function $P(h) = 45h + 20$ gives pay in baht for $h$ hours of work.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $P(6)$ and say what it means.",
       "sol": [
        {
         "w": "$P(6) = 45(6) + 20 = 290$",
         "r": "Substitute $h = 6$.",
         "m": "M1"
        },
        {
         "w": "$6$ hours of work pays $290$ baht",
         "r": "Say it in words.",
         "m": "A1"
        }
       ],
       "ans": "$290$ baht"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $P(h) = 470$.",
       "sol": [
        {
         "w": "$45h + 20 = 470$",
         "r": "Set the pay equal to $470$.",
         "m": "M1"
        },
        {
         "w": "$h = 10$",
         "r": "Subtract $20$ and divide by $45$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 600 | fn 45x+20 | ha 470 | pt 10,470 nw (10, 470) | xl hours h | yl pay (baht)]]",
         "c": ""
        }
       ],
       "ans": "$10$ hours"
      }
     ],
     "marks": 4
    },
    {
     "id": "f5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Transform",
     "stem": "Let $f(x) = \\dfrac12 x - 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $g(x) = f(x) + 4$ and describe the change in the graph.",
       "sol": [
        {
         "w": "$g(x) = \\dfrac12 x + 1$",
         "r": "Add $4$ to the rule.",
         "m": "A1"
        },
        {
         "w": "Shifted up $4$ units",
         "r": "Compare the $y$-intercepts.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -6 5 | grid | line 0.5,-3 | dash 0.5,1 | arr 2,-2 2,1.8]]",
         "c": "Every point moves 4 units up."
        }
       ],
       "ans": "Up $4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $h(x) = f(x - 2)$ and describe the change.",
       "sol": [
        {
         "w": "$h(x) = \\dfrac12 (x - 2) - 3$",
         "r": "Replace $x$ with $x - 2$.",
         "m": "M1"
        },
        {
         "w": "$h(x) = \\dfrac12 x - 4$",
         "r": "Multiply out.",
         "m": "A1"
        },
        {
         "w": "Shifted $2$ units right",
         "r": "Every point has the same output $2$ units later.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 10 -7 4 | grid | line 0.5,-3 | dash 0.5,-4 | arr 2,-2 3.9,-2]]",
         "c": "Every point moves 2 units right."
        }
       ],
       "ans": "$h(x) = \\dfrac12 x - 4$"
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
   "title": "Linear function patterns",
   "skills": "Linear function patterns",
   "topic": "Functions",
   "uses": [
    3,
    "f2.5"
   ],
   "goal": "Find the rule of a linear function from a table, graph or pattern.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f5-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A linear function has $f$ values $7$ at $x = 0$ and $13$ at $x = 3$. What is its rate of change?",
     "opts": [
      {
       "t": "$7$",
       "fb": "This is the starting value.",
       "ok": false,
       "y": "Gave the value at $x = 0$, not how fast it grows."
      },
      {
       "t": "$3$",
       "fb": "This is the change in $x$.",
       "ok": false,
       "y": "Gave the change in $x$ instead of the rate."
      },
      {
       "t": "$2$",
       "fb": "$\\dfrac{13 - 7}{3} = 2$.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "Divide the change in $y$ by the change in $x$.",
       "ok": false,
       "y": "Stopped at the change in $y$ without dividing."
      }
     ],
     "sol": [
      {
       "p": "Rate of change says how much $f$ grows for each step of $1$ in $x$."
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
     "id": "f5-p4-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "For a linear function written as $y = mx + b$, the starting value is",
     "opts": [
      {
       "t": "the first value listed in a table",
       "fb": "It is the start only when $x = 0$.",
       "ok": false,
       "y": "Assumed every table begins at $x = 0$."
      },
      {
       "t": "the value of $x$ when $y = 0$",
       "fb": "That is the $x$-intercept.",
       "ok": false,
       "y": "Described where the line meets the other axis."
      },
      {
       "t": "$m$, the rate of change",
       "fb": "That is the slope.",
       "ok": false,
       "y": "Named the slope instead of the starting value."
      },
      {
       "t": "$b$, the value when $x = 0$",
       "fb": "The graph crosses the $y$-axis at $b$.",
       "ok": true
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
     "id": "f5-p4-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write a linear function from the table $x = 2, 3, 4$ and $y = 9, 13, 17$, what should you find first?",
     "opts": [
      {
       "t": "The $y$ value at $x = 2$ as the intercept",
       "fb": "$x = 2$ is not $0$.",
       "ok": false,
       "y": "Read a value at $x = 2$ as if it were at $x = 0$."
      },
      {
       "t": "The sum of the $y$ values",
       "fb": "A sum is not used.",
       "ok": false,
       "y": "Added the outputs, which tells nothing about the rate."
      },
      {
       "t": "The average of the $x$ values",
       "fb": "It is not needed.",
       "ok": false,
       "y": "Averaged the inputs, which a linear rule never needs."
      },
      {
       "t": "The change in $y$ for each step of $x$",
       "fb": "This is the slope $4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A linear rule needs a slope and a starting value. Ask which one the table shows directly."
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
     "id": "f5-p4-f1",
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
     "id": "f5-p4-f2",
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
     "id": "f5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction steps",
     "stem": "A linear function has $f(2) = 5$ and $f(8) = 9$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $f(x)$.",
       "sol": [
        {
         "w": "$m = \\dfrac{9 - 5}{8 - 2} = \\dfrac23$",
         "r": "Find the slope from the two points.",
         "m": "M1"
        },
        {
         "w": "$5 = \\dfrac23 (2) + b$, so $b = \\dfrac{11}{3}$",
         "r": "Substitute a point.",
         "m": "M1"
        },
        {
         "w": "$f(x) = \\dfrac23 x + \\dfrac{11}{3}$",
         "r": "Write the rule.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 10 -1 12 | line 0.667,3.667 | slope 2,5 8,9 | pt 2,5 nw (2, 5) | pt 8,9 nw (8, 9)]]",
         "c": ""
        }
       ],
       "ans": "$f(x) = \\dfrac23 x + \\dfrac{11}{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $x$ when $f(x) = 17$.",
       "sol": [
        {
         "w": "$\\dfrac23 x + \\dfrac{11}{3} = 17$",
         "r": "Set the rule equal to $17$.",
         "m": "M1"
        },
        {
         "w": "$x = 20$",
         "r": "Multiply by $3$, subtract $11$, halve.",
         "m": "A1"
        }
       ],
       "ans": "$20$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Linear and nonlinear functions",
   "skills": "Comparing linear and nonlinear functions",
   "topic": "Functions",
   "uses": [
    4
   ],
   "goal": "Use differences and ratios to tell linear functions from others.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f5-p5-m1",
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
       "t": "$y = \\dfrac{x}{4} + 2$",
       "fb": "This has slope $\\tfrac14$.",
       "ok": false,
       "y": "Treated any equation not starting with $y =$ as nonlinear."
      },
      {
       "t": "$2x + y = 9$",
       "fb": "This is $y = -2x + 9$.",
       "ok": false,
       "y": "Missed that this is already in the form of a line."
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
     "id": "f5-p5-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A table has $y$ values $2, 5, 8, 11$ for $x = 1, 2, 3, 4$. The function is",
     "opts": [
      {
       "t": "linear, because $y$ goes up by $3$ each time",
       "fb": "A constant rate of change.",
       "ok": true
      },
      {
       "t": "linear, because $x$ goes up by $1$",
       "fb": "The change in $y$ must be constant too.",
       "ok": false,
       "y": "Looked at $x$ alone, without watching how $y$ changes."
      },
      {
       "t": "nonlinear, because $y$ is not equal to $x$",
       "fb": "Linear does not mean $y = x$.",
       "ok": false,
       "y": "Thought that a linear function must be $y = x$."
      },
      {
       "t": "nonlinear, because $y$ does not start at $0$",
       "fb": "A line can start anywhere.",
       "ok": false,
       "y": "Thought that a line must pass through zero."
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
     "id": "f5-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A table has $x = 1, 2, 4$ and $y = 4, 7, 13$. A student says it is nonlinear because $y$ goes up by $3$ then $6$. What is wrong?",
     "opts": [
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
      },
      {
       "t": "The changes in $x$ are not equal, so compare rates",
       "fb": "$\\dfrac{3}{1} = \\dfrac{6}{2} = 3$, so it is linear.",
       "ok": true
      },
      {
       "t": "Only the first two rows matter",
       "fb": "All rows must fit.",
       "ok": false,
       "y": "Judged the whole table from part of it."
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
     "id": "f5-p5-f1",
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
     "id": "f5-p5-f2",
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
     "id": "f5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two plans",
     "stem": "Plan A pays $100d$ baht after $d$ days. Plan B pays $2^d$ baht on day $d$, added up: $2, 6, 14, 30, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which plan is linear? Explain using differences.",
       "sol": [
        {
         "w": "A: $100, 200, 300$ with constant difference $100$",
         "r": "Work out successive values.",
         "m": "M1"
        },
        {
         "w": "B: differences $4, 8, 16$",
         "r": "Find the differences for plan B.",
         "m": "A1"
        },
        {
         "w": "A is linear, B is not",
         "r": "Only a constant difference is linear.",
         "m": "R1"
        }
       ],
       "ans": "Plan A"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "On which day does plan B's total first pass plan A's total?",
       "sol": [
        {
         "w": "B totals $2^{d+1} - 2$: day $9$ gives $1022 > 900$, day $8$ gives $510 < 800$",
         "r": "Compare the totals day by day.",
         "m": "M1"
        },
        {
         "w": "Day $9$",
         "r": "First day with B larger.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 10 0 1200 | dots 1,100 2,200 3,300 4,400 5,500 6,600 7,700 8,800 9,900 10,1000 | open 1,2 2,6 3,14 4,30 5,62 6,126 7,254 8,510 9,1022 | xl day | yl total (baht)]]",
         "c": "Plan A (filled) stays on a line. Plan B (open) curves up and passes it on day 9."
        }
       ],
       "ans": "Day $9$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Arithmetic sequences",
   "skills": "Arithmetic sequences",
   "topic": "Sequences",
   "uses": [
    4
   ],
   "goal": "A sequence with a common difference behaves like a linear function of the term number.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f5-p6-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A sequence is arithmetic when",
     "opts": [
      {
       "t": "each term is the previous one times the same number",
       "fb": "That is geometric.",
       "ok": false
      },
      {
       "t": "each term differs from the previous one by the same amount",
       "fb": "That amount is the common difference.",
       "ok": true
      },
      {
       "t": "the terms are all positive",
       "fb": "Terms may be negative.",
       "ok": false
      },
      {
       "t": "the terms get larger",
       "fb": "A negative difference makes them smaller.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$a_{n} - a_{n-1} = d$",
       "r": "Recall the definition."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find the $n$th term of $9, 17, 25, \\ldots$, first find",
     "opts": [
      {
       "t": "the sum of the terms",
       "fb": "The sum is not needed.",
       "ok": false
      },
      {
       "t": "the common difference $8$",
       "fb": "Then use $a_n = a_1 + (n - 1)d$.",
       "ok": true
      },
      {
       "t": "the largest term",
       "fb": "There is no largest term.",
       "ok": false
      },
      {
       "t": "the ratio $\\dfrac{17}{9}$",
       "fb": "The sequence adds, it does not multiply.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$17 - 9 = 25 - 17 = 8$",
       "r": "Subtract consecutive terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "For $5, 9, 13, \\ldots$ a student writes $a_n = 4n + 5$. What is wrong?",
     "opts": [
      {
       "t": "The rule should use $n^2$",
       "fb": "The differences are constant.",
       "ok": false
      },
      {
       "t": "The difference is $5$",
       "fb": "The difference is $4$.",
       "ok": false
      },
      {
       "t": "Then $a_1 = 9$; it should be $a_n = 4n + 1$",
       "fb": "Use $a_1 + 4(n - 1)$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "Test $n = 1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 5 0 20 | dots 1,5 2,9 3,13 | open 0,1 | fd 4x+1]]",
       "c": "Going back one step from 5 gives 1, not 5, so the rule is 4n + 1."
      },
      {
       "w": "$a_n = 5 + 4(n - 1) = 4n + 1$",
       "r": "Use the first term and difference."
      }
     ],
     "marks": 1
    },
    {
     "id": "f5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Next terms",
     "stem": "The sequence is $2, -5, -12, -19, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Find the common difference.",
       "sol": [
        {
         "w": "$d = -5 - 2 = -7$",
         "r": "Subtract consecutive terms.",
         "m": "A1"
        }
       ],
       "ans": "$-7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the next two terms.",
       "sol": [
        {
         "w": "$-19 - 7 = -26$",
         "r": "Add the difference once.",
         "m": "A1"
        },
        {
         "w": "$-26 - 7 = -33$",
         "r": "Add it again.",
         "m": "A1"
        }
       ],
       "ans": "$-26, -33$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "The nth term",
     "stem": "The sequence is $7, 13, 19, 25, \\ldots$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $a_n$ and find $a_{30}$.",
       "sol": [
        {
         "w": "$d = 6$",
         "r": "Subtract consecutive terms.",
         "m": "A1"
        },
        {
         "w": "$a_n = 7 + 6(n - 1) = 6n + 1$",
         "r": "Use $a_1 + (n - 1)d$.",
         "m": "M1"
        },
        {
         "w": "$a_{30} = 181$",
         "r": "Put $n = 30$ into the rule.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 6 0 32 | dots 1,7 2,13 3,19 4,25 | fd 6x+1 | xl n | yl term]]",
         "c": "The terms lie on a line with slope 6."
        }
       ],
       "ans": "$a_n = 6n + 1$, $181$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the terms",
     "stem": "An arithmetic sequence has $a_4 = 2$ and $a_{10} = -13$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $d$ and $a_1$.",
       "sol": [
        {
         "w": "$6d = -13 - 2 = -15$",
         "r": "From term $4$ to term $10$ there are $6$ steps.",
         "m": "M1"
        },
        {
         "w": "$d = -\\dfrac52$",
         "r": "Divide by $6$.",
         "m": "A1"
        },
        {
         "w": "$a_1 = 2 - 3d = \\dfrac{19}{2}$",
         "r": "Step back three times.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 -16 12 | dots 1,9.5 2,7 3,4.5 4,2 5,-0.5 6,-3 7,-5.5 8,-8 9,-10.5 10,-13 | pt 4,2 ne (4, 2) | pt 10,-13 ne (10, −13)]]",
         "c": "From term 4 to term 10 there are 6 equal steps."
        }
       ],
       "ans": "$d = -2.5$, $a_1 = 9.5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $-58$ a term?",
       "sol": [
        {
         "w": "$-58 = \\dfrac{19}{2} - \\dfrac52 (n - 1)$",
         "r": "Set the rule equal to $-58$.",
         "m": "M1"
        },
        {
         "w": "$n = 28$, so yes",
         "r": "Solve; $n$ is a whole number.",
         "m": "A1"
        }
       ],
       "ans": "Yes, term $28$"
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
   "id": "f5-a-s-m1",
   "type": "mcq",
   "kind": "Range",
   "stem": "The graph of a function is shown. What is its range?\n\n[[plot -4 6 -3 6 | grid | seg -2,-1 4,5 cc | @ -2,-1 4,5]]",
   "opts": [
    {
     "t": "$-2 \\le x \\le 4$",
     "fb": "That is the domain.",
     "ok": false
    },
    {
     "t": "$-1 \\le y \\le 5$",
     "fb": "The $y$ values go from $-1$ to $5$.",
     "ok": true
    },
    {
     "t": "$-1 \\le x \\le 5$",
     "fb": "The range uses $y$ values.",
     "ok": false
    },
    {
     "t": "$y \\ge -1$",
     "fb": "The graph stops at $y = 5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Lowest point has $y = -1$, highest has $y = 5$",
     "r": "Read the $y$ values at the ends of the segment."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-m2",
   "type": "mcq",
   "kind": "Discrete or continuous",
   "stem": "Which function has a discrete domain?",
   "opts": [
    {
     "t": "cost of $n$ movie tickets",
     "fb": "You can only buy a whole number of tickets.",
     "ok": true
    },
    {
     "t": "height of a plant after $d$ days, measured at any time",
     "fb": "Time can be any value.",
     "ok": false
    },
    {
     "t": "volume of water after $t$ seconds",
     "fb": "Time can be any value.",
     "ok": false
    },
    {
     "t": "distance run after $t$ minutes",
     "fb": "Time can be any value.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Ticket numbers are $0, 1, 2, \\ldots$",
     "r": "A discrete domain has separate values only."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-m3",
   "type": "mcq",
   "kind": "Evaluate",
   "stem": "If $f(x) = 3x - 7$, what is $f(-2)$?",
   "opts": [
    {
     "t": "$-15$",
     "fb": "Multiply before subtracting.",
     "ok": false
    },
    {
     "t": "$-1$",
     "fb": "That is $-6 + 5$.",
     "ok": false
    },
    {
     "t": "$-13$",
     "fb": "$3(-2) - 7 = -13$.",
     "ok": true
    },
    {
     "t": "$1$",
     "fb": "Watch the sign of $3(-2)$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$f(-2) = 3(-2) - 7 = -13$",
     "r": "Put $-2$ in place of $x$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-m4",
   "type": "mcq",
   "kind": "Pattern to rule",
   "stem": "The pattern $5, 9, 13, 17$ for $x = 1, 2, 3, 4$ is given by",
   "opts": [
    {
     "t": "$y = 4x + 5$",
     "fb": "This gives $9$ when $x = 1$.",
     "ok": false
    },
    {
     "t": "$y = 5x$",
     "fb": "This gives $10$ when $x = 2$.",
     "ok": false
    },
    {
     "t": "$y = x + 4$",
     "fb": "This goes up by $1$ each time.",
     "ok": false
    },
    {
     "t": "$y = 4x + 1$",
     "fb": "It goes up by $4$, and $y = 5$ when $x = 1$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "Change $4$, and $4(1) + 1 = 5$",
     "r": "The rate of change is the slope. Then find the start value."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-m5",
   "type": "mcq",
   "kind": "Which is linear",
   "stem": "Which equation is a linear function?",
   "opts": [
    {
     "t": "$y = \\dfrac{6}{x}$",
     "fb": "$x$ is in the bottom of a fraction.",
     "ok": false,
     "y": "Missed that dividing by $x$ is not the same as dividing $x$."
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
     "t": "$y = 7 - \\dfrac{x}{3}$",
     "fb": "It can be written as $y = -\\dfrac13 x + 7$.",
     "ok": true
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
    5
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-m6",
   "type": "mcq",
   "kind": "Common difference",
   "stem": "Which sequence is arithmetic?",
   "opts": [
    {
     "t": "$1, 1, 2, 3$",
     "fb": "The differences are $0, 1, 1$.",
     "ok": false
    },
    {
     "t": "$10, 7, 4, 1$",
     "fb": "It goes down by $3$ each time.",
     "ok": true
    },
    {
     "t": "$1, 4, 9, 16$",
     "fb": "The differences are not equal.",
     "ok": false
    },
    {
     "t": "$2, 4, 8, 16$",
     "fb": "It doubles each time.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$7 - 10 = 4 - 7 = 1 - 4 = -3$",
     "r": "An arithmetic sequence has a common difference."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Domain and range",
   "stem": "The function $y = 2x + 1$ has domain $-3, 0, 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the range.",
     "sol": [
      {
       "w": "$2(-3) + 1 = -5$, $2(0) + 1 = 1$, $2(2) + 1 = 5$",
       "r": "Put each input into the rule.",
       "m": "M1"
      },
      {
       "w": "range $-5, 1, 5$",
       "r": "List the outputs.",
       "m": "A1"
      }
     ],
     "ans": "$-5, 1, 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the input that gives the output $11$.",
     "sol": [
      {
       "w": "$2x + 1 = 11$",
       "r": "Set the output equal to $11$.",
       "m": "M1"
      },
      {
       "w": "$x = 5$",
       "r": "Solve the equation.",
       "m": "A1"
      }
     ],
     "ans": "$x = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Water or cups",
   "stem": "A tap fills a bucket at $3$ liters each minute, up to $12$ liters.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the function and its domain.",
     "sol": [
      {
       "w": "$V = 3t$",
       "r": "$3$ liters for each minute.",
       "m": "M1"
      },
      {
       "w": "$0 \\le t \\le 4$",
       "r": "The bucket is full after $4$ minutes.",
       "m": "A1"
      }
     ],
     "ans": "$V = 3t$, $0 \\le t \\le 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the domain discrete or continuous? Explain.",
     "sol": [
      {
       "w": "Continuous",
       "r": "Time can take any value from $0$ to $4$.",
       "m": "A1"
      },
      {
       "w": "The graph is a segment, not separate points",
       "r": "Fractions of a minute make sense.",
       "m": "R1"
      }
     ],
     "ans": "continuous"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Use function notation",
   "stem": "$f(x) = -2x + 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $f(4)$ and $f(-1)$.",
     "sol": [
      {
       "w": "$f(4) = -2(4) + 9 = 1$",
       "r": "Substitute $x = 4$.",
       "m": "A1"
      },
      {
       "w": "$f(-1) = -2(-1) + 9 = 11$",
       "r": "Substitute $x = -1$.",
       "m": "A1"
      }
     ],
     "ans": "$1$ and $11$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $f(x) = -5$.",
     "sol": [
      {
       "w": "$-2x + 9 = -5$",
       "r": "Set the rule equal to $-5$.",
       "m": "M1"
      },
      {
       "w": "$x = 7$",
       "r": "Subtract $9$, then divide by $-2$.",
       "m": "A1"
      }
     ],
     "ans": "$x = 7$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Tile pattern",
   "stem": "A pattern uses $7$ tiles in step $1$, $10$ in step $2$ and $13$ in step $3$.\n\n[[plot 0 6 0 24 | dots 1,7 2,10 3,13 | xl step n | yl tiles T]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the tiles $T$ in step $n$.",
     "sol": [
      {
       "w": "The number goes up by $3$ each step, so $T = 3n + b$",
       "r": "Find the rate of change.",
       "m": "M1"
      },
      {
       "w": "$T = 3n + 4$",
       "r": "Use $7 = 3(1) + b$.",
       "m": "A1"
      }
     ],
     "ans": "$T = 3n + 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which step uses $40$ tiles?",
     "sol": [
      {
       "w": "$3n + 4 = 40$",
       "r": "Set $T = 40$.",
       "m": "M1"
      },
      {
       "w": "$n = 12$",
       "r": "Solve the equation.",
       "m": "A1"
      }
     ],
     "ans": "step $12$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A sequence",
   "stem": "An arithmetic sequence starts $6, 11, 16, 21, \\ldots$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a rule for the $n$th term.",
     "sol": [
      {
       "w": "$a_n = a_1 + (n - 1)d$ with $a_1 = 6$, $d = 5$",
       "r": "Use the arithmetic sequence formula.",
       "m": "M1"
      },
      {
       "w": "$a_n = 5n + 1$",
       "r": "Multiply out and collect $6 + 5(n - 1)$.",
       "m": "A1"
      }
     ],
     "ans": "$a_n = 5n + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $30$th term.",
     "sol": [
      {
       "w": "$a_{30} = 5(30) + 1$",
       "r": "Put $n = 30$.",
       "m": "M1"
      },
      {
       "w": "$151$",
       "r": "Work out the value.",
       "m": "A1"
      }
     ],
     "ans": "$151$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A function on a graph",
   "stem": "The function $f$ is shown.\n\n[[plot -3 6 -4 6 | grid | seg -2,5 4,-1 cc | @ -2,5 4,-1]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the domain and range.",
     "sol": [
      {
       "w": "Domain $-2 \\le x \\le 4$",
       "r": "Read the $x$ values at the ends.",
       "m": "A1"
      },
      {
       "w": "Range $-1 \\le y \\le 5$",
       "r": "Read the $y$ values at the ends.",
       "m": "A1"
      }
     ],
     "ans": "$-2 \\le x \\le 4$, $-1 \\le y \\le 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $f(x)$ in the form $mx + b$.",
     "sol": [
      {
       "w": "$m = \\dfrac{-1 - 5}{4 - (-2)} = -1$",
       "r": "Use the two ends.",
       "m": "M1"
      },
      {
       "w": "$f(x) = -x + 3$",
       "r": "Put $(-2, 5)$ into $y = -x + b$.",
       "m": "A1"
      }
     ],
     "ans": "$f(x) = -x + 3$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "For which $x$ is $f(x) = 0$, and is $x = 5$ allowed?",
     "sol": [
      {
       "w": "$x = 3$",
       "r": "Solve $-x + 3 = 0$.",
       "m": "A1"
      },
      {
       "w": "$x = 5$ is not in the domain",
       "r": "The segment stops at $x = 4$.",
       "m": "A1"
      }
     ],
     "ans": "$x = 3$; no"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "f5-a-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Rows of seats",
   "stem": "A hall has $14$ seats in the first row and $3$ more seats in each row after that.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the seats $s$ in row $n$.",
     "sol": [
      {
       "w": "$s = 14 + 3(n - 1)$",
       "r": "Start with $14$ and add $3$ for each row after the first.",
       "m": "M1"
      },
      {
       "w": "$s = 3n + 11$",
       "r": "Multiply out and collect the terms.",
       "m": "A1"
      }
     ],
     "ans": "$s = 3n + 11$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which row has $50$ seats?",
     "sol": [
      {
       "w": "$3n + 11 = 50$",
       "r": "Set $s = 50$.",
       "m": "M1"
      },
      {
       "w": "$n = 13$",
       "r": "Solve the equation.",
       "m": "A1"
      }
     ],
     "ans": "row $13$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is the number of seats a linear function of the row number? Is the domain discrete?",
     "sol": [
      {
       "w": "Linear, because it goes up by $3$ each row",
       "r": "A constant change means linear.",
       "m": "A1"
      },
      {
       "w": "Discrete, because $n$ is a whole number",
       "r": "There is no row $1.5$.",
       "m": "A1"
      }
     ],
     "ans": "linear and discrete"
    }
   ],
   "marks": 6,
   "pages": [
    6,
    4
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f5-b-s-m1",
   "type": "mcq",
   "kind": "Domain",
   "stem": "The function $y = x^2$ takes only the inputs $-2, -1, 0, 1, 2$. Its range is",
   "opts": [
    {
     "t": "$-4, -1, 0, 1, 4$",
     "fb": "Squares are never negative.",
     "ok": false
    },
    {
     "t": "$0, 1, 4$",
     "fb": "Each output is listed once.",
     "ok": true
    },
    {
     "t": "$0 \\le y \\le 4$",
     "fb": "Only five inputs are used.",
     "ok": false
    },
    {
     "t": "$-2, -1, 0, 1, 2$",
     "fb": "That is the domain.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(-2)^2 = 4$, $(-1)^2 = 1$, $0^2 = 0$",
     "r": "Square each input, and write each value once."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-m2",
   "type": "mcq",
   "kind": "Graph type",
   "stem": "Which graph should be drawn as separate points?",
   "opts": [
    {
     "t": "the temperature over a day",
     "fb": "Time is continuous.",
     "ok": false
    },
    {
     "t": "the number of eggs in $n$ boxes",
     "fb": "Only whole boxes exist.",
     "ok": true
    },
    {
     "t": "the distance walked in $t$ seconds",
     "fb": "Time is continuous.",
     "ok": false
    },
    {
     "t": "the height of a balloon over time",
     "fb": "Time is continuous.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$n = 0, 1, 2, \\ldots$ only",
     "r": "Separate points show a discrete domain."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-m3",
   "type": "mcq",
   "kind": "Find the input",
   "stem": "If $g(x) = \\dfrac{x}{2} + 5$ and $g(x) = 9$, then $x$ is",
   "opts": [
    {
     "t": "$28$",
     "fb": "Subtract $5$ before doubling.",
     "ok": false
    },
    {
     "t": "$8$",
     "fb": "$\\dfrac{8}{2} + 5 = 9$.",
     "ok": true
    },
    {
     "t": "$9.5$",
     "fb": "That is $g(9)$.",
     "ok": false
    },
    {
     "t": "$2$",
     "fb": "$\\dfrac x2 = 4$, so $x = 8$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac x2 = 4$, so $x = 8$",
     "r": "Set the rule equal to $9$ and solve."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-m4",
   "type": "mcq",
   "kind": "Table to rule",
   "stem": "Which rule fits the table?\n\n| $x$ ¦ $0$ ¦ $2$ ¦ $4$ |\n| $y$ ¦ $12$ ¦ $8$ ¦ $4$ |",
   "opts": [
    {
     "t": "$y = -4x + 12$",
     "fb": "The change is $4$ for every $2$ in $x$, so the slope is $-2$.",
     "ok": false
    },
    {
     "t": "$y = 2x + 12$",
     "fb": "$y$ is going down.",
     "ok": false
    },
    {
     "t": "$y = -2x + 12$",
     "fb": "$y$ falls $4$ when $x$ rises $2$.",
     "ok": true
    },
    {
     "t": "$y = 12x - 2$",
     "fb": "This gives $-2$ when $x = 0$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$m = \\dfrac{8 - 12}{2} = -2$ and $b = 12$",
     "r": "Divide the change in $y$ by the change in $x$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-m5",
   "type": "mcq",
   "kind": "From a table",
   "stem": "Which table shows a function that is **not** linear?\n\n| Table ¦ $x = 1$ ¦ $x = 2$ ¦ $x = 3$ ¦ $x = 4$ |\n| P ¦ $3$ ¦ $6$ ¦ $12$ ¦ $24$ |\n| Q ¦ $9$ ¦ $7$ ¦ $5$ ¦ $3$ |\n| R ¦ $4$ ¦ $4$ ¦ $4$ ¦ $4$ |\n| S ¦ $2$ ¦ $7$ ¦ $12$ ¦ $17$ |",
   "opts": [
    {
     "t": "R",
     "fb": "A constant function is linear.",
     "ok": false,
     "y": "A change of zero each time is constant."
    },
    {
     "t": "S",
     "fb": "$y$ goes up by $5$ each time.",
     "ok": false,
     "y": "A steady rise is a constant change."
    },
    {
     "t": "P",
     "fb": "The changes are $3$, $6$, $12$, which are not equal.",
     "ok": true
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
    5
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-m6",
   "type": "mcq",
   "kind": "Term",
   "stem": "An arithmetic sequence has first term $20$ and common difference $-4$. The $6$th term is",
   "opts": [
    {
     "t": "$-4$",
     "fb": "Only five differences are added to the first term.",
     "ok": false
    },
    {
     "t": "$4$",
     "fb": "That is the $5$th term.",
     "ok": false
    },
    {
     "t": "$44$",
     "fb": "The difference is negative.",
     "ok": false
    },
    {
     "t": "$0$",
     "fb": "$20 + 5(-4) = 0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$a_6 = 20 + (6 - 1)(-4) = 0$",
     "r": "Add $d$ five times to $a_1$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "From the range",
   "stem": "The function $y = 3x - 2$ has range $-8, 1, 13$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the domain.",
     "sol": [
      {
       "w": "Solve $3x - 2 = -8$, $1$ and $13$",
       "r": "Set the rule equal to each output.",
       "m": "M1"
      },
      {
       "w": "$-2, 1, 5$",
       "r": "Solve each equation.",
       "m": "A1"
      }
     ],
     "ans": "$-2, 1, 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is $3x - 2 = 7$ possible for this domain?",
     "sol": [
      {
       "w": "$3x - 2 = 7$ gives $x = 3$",
       "r": "Solve the equation.",
       "m": "M1"
      },
      {
       "w": "No",
       "r": "$3$ is not in the domain.",
       "m": "R1"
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
   "id": "f5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Buying pens",
   "stem": "Each pen costs $15$ baht and you have $80$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the cost function and its domain.",
     "sol": [
      {
       "w": "$C = 15n$",
       "r": "$15$ baht for each pen.",
       "m": "M1"
      },
      {
       "w": "$n = 0, 1, 2, 3, 4, 5$",
       "r": "Six pens would cost $90$ baht.",
       "m": "A1"
      }
     ],
     "ans": "$C = 15n$; $n = 0$ to $5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the domain discrete or continuous? Explain.",
     "sol": [
      {
       "w": "Discrete",
       "r": "Only whole pens can be bought.",
       "m": "A1"
      },
      {
       "w": "The graph is six separate points",
       "r": "There is no $2.5$ pens.",
       "m": "R1"
      }
     ],
     "ans": "discrete"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Two functions",
   "stem": "$p(x) = 4x - 3$ and $q(x) = -x + 12$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $p(2) + q(2)$.",
     "sol": [
      {
       "w": "$p(2) = 5$ and $q(2) = 10$",
       "r": "Substitute $x = 2$ into both.",
       "m": "M1"
      },
      {
       "w": "$15$",
       "r": "Add the values.",
       "m": "A1"
      }
     ],
     "ans": "$15$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $p(x) = q(x)$.",
     "sol": [
      {
       "w": "$4x - 3 = -x + 12$",
       "r": "Set the rules equal.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Add $x$, add $3$, divide by $5$.",
       "m": "A1"
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Saving table",
   "stem": "A table shows savings of $250$, $400$ and $550$ baht after $1$, $2$ and $3$ weeks.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the savings $S$ after $w$ weeks.",
     "sol": [
      {
       "w": "The savings rise $150$ each week, so $S = 150w + b$",
       "r": "Find the rate of change.",
       "m": "M1"
      },
      {
       "w": "$S = 150w + 100$",
       "r": "Use $250 = 150(1) + b$.",
       "m": "A1"
      }
     ],
     "ans": "$S = 150w + 100$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How much was there at the start, and after $10$ weeks?",
     "sol": [
      {
       "w": "Start: $100$ baht",
       "r": "Put $w = 0$.",
       "m": "A1"
      },
      {
       "w": "$150(10) + 100 = 1600$ baht",
       "r": "Put $w = 10$.",
       "m": "A1"
      }
     ],
     "ans": "$100$ baht; $1600$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-f5",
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
    5
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A missing term",
   "stem": "An arithmetic sequence has $a_3 = 17$ and $a_7 = 41$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the common difference.",
     "sol": [
      {
       "w": "$41 - 17 = 4d$",
       "r": "There are four steps from the $3$rd term to the $7$th.",
       "m": "M1"
      },
      {
       "w": "$d = 6$",
       "r": "Divide by $4$.",
       "m": "A1"
      }
     ],
     "ans": "$d = 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the first term and a rule for $a_n$.",
     "sol": [
      {
       "w": "$a_1 = 17 - 2(6) = 5$",
       "r": "Go back two steps from $a_3$.",
       "m": "M1"
      },
      {
       "w": "$a_n = 6n - 1$",
       "r": "Multiply out and collect $5 + 6(n - 1)$.",
       "m": "A1"
      }
     ],
     "ans": "$a_1 = 5$, $a_n = 6n - 1$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Machine",
   "stem": "A machine has the rule $f(x) = 10 - 2x$ with domain $0 \\le x \\le 5$.\n\n[[plot -1 7 -2 12 | grid | seg 0,10 5,0 cc | @ 0,10 5,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the range.",
     "sol": [
      {
       "w": "$f(0) = 10$ and $f(5) = 0$",
       "r": "Find the values at the ends.",
       "m": "M1"
      },
      {
       "w": "$0 \\le y \\le 10$",
       "r": "The line falls, so these are the limits.",
       "m": "A1"
      }
     ],
     "ans": "$0 \\le y \\le 10$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $f(x) = 4$.",
     "sol": [
      {
       "w": "$10 - 2x = 4$",
       "r": "Set the rule equal to $4$.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Solve the equation.",
       "m": "A1"
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "For which $x$ is $f(x) > 6$?",
     "sol": [
      {
       "w": "$10 - 2x > 6$ gives $x < 2$",
       "r": "Subtract $10$, then divide by $-2$ and turn the sign.",
       "m": "M1"
      },
      {
       "w": "$0 \\le x < 2$",
       "r": "Keep the domain.",
       "m": "A1"
      }
     ],
     "ans": "$0 \\le x < 2$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "f5-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Matchstick squares",
   "stem": "A row of squares is made from matches: $4$ for one square, $7$ for two, $10$ for three.\n\n[[geo auto 260 90 | poly 0,0 3,0 3,3 0,3 | poly 3,0 6,0 6,3 3,3 | poly 6,0 9,0 9,3 6,3]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a function for the matches $m$ for $s$ squares.",
     "sol": [
      {
       "w": "Each new square needs $3$ more",
       "r": "Find the common difference.",
       "m": "M1"
      },
      {
       "w": "$m = 3s + 1$",
       "r": "Use $4 = 3(1) + 1$.",
       "m": "A1"
      }
     ],
     "ans": "$m = 3s + 1$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many squares can be made with $100$ matches?",
     "sol": [
      {
       "w": "$3s + 1 = 100$",
       "r": "Set $m = 100$.",
       "m": "M1"
      },
      {
       "w": "$s = 33$",
       "r": "Solve the equation.",
       "m": "A1"
      }
     ],
     "ans": "$33$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many matches are left over if $150$ are used to make as many squares as possible?",
     "sol": [
      {
       "w": "$3s + 1 \\le 150$ gives $s \\le 49.\\overline6$",
       "r": "Solve the inequality.",
       "m": "M1"
      },
      {
       "w": "$49$ squares use $148$, leaving $2$",
       "r": "Use a whole number of squares.",
       "m": "A1"
      }
     ],
     "ans": "$2$"
    }
   ],
   "marks": 6,
   "pages": [
    6,
    4
   ],
   "calc": true
  }
 ]
};
