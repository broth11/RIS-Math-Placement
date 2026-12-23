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
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "This is the change in $x$.",
       "ok": false
      },
      {
       "t": "$2$",
       "fb": "$\\dfrac{13 - 7}{3} = 2$.",
       "ok": true
      },
      {
       "t": "$6$",
       "fb": "Divide the change in $y$ by the change in $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{13 - 7}{3 - 0} = 2$",
       "r": "Use change in $y$ over change in $x$."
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
       "ok": false
      },
      {
       "t": "the value of $x$ when $y = 0$",
       "fb": "That is the $x$-intercept.",
       "ok": false
      },
      {
       "t": "$m$, the rate of change",
       "fb": "That is the slope.",
       "ok": false
      },
      {
       "t": "$b$, the value when $x = 0$",
       "fb": "The graph crosses the $y$-axis at $b$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x = 0$ gives $y = b$",
       "r": "Read the value at zero."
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
       "ok": false
      },
      {
       "t": "The sum of the $y$ values",
       "fb": "A sum is not used.",
       "ok": false
      },
      {
       "t": "The average of the $x$ values",
       "fb": "It is not needed.",
       "ok": false
      },
      {
       "t": "The change in $y$ for each step of $x$",
       "fb": "This is the slope $4$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$13 - 9 = 4$, so $m = 4$",
       "r": "Find the slope."
      },
      {
       "w": "$9 = 4(2) + b$, so $b = 1$",
       "r": "Then find the intercept."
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
         "w": "Change in $y$: $3$ each step",
         "r": "Find the rate of change.",
         "m": "M1"
        },
        {
         "w": "$b = 5$",
         "r": "Read $y$ at $x = 0$.",
         "m": "A1"
        },
        {
         "w": "$y = 3x + 5$",
         "r": "Write the function.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 4 0 16 | dots 0,5 1,8 2,11 3,14 | fd 3*x+5]]",
         "c": ""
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
         "w": "Start $80$, rate $\\dfrac{20 - 80}{6 - 0} = -10$",
         "r": "Read two points and find the slope.",
         "m": "M1"
        },
        {
         "w": "$w = 80 - 10t$",
         "r": "Put the start value and the rate in.",
         "m": "A1"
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
         "w": "$0 = 80 - 10t$",
         "r": "Set $w = 0$.",
         "m": "M1"
        },
        {
         "w": "$t = 8$ minutes",
         "r": "Add $10t$ to both sides, then divide.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y = x^2 + 1$",
       "fb": "The power of $x$ is $2$.",
       "ok": true
      },
      {
       "t": "$y = \\dfrac{x}{4} + 2$",
       "fb": "This has slope $\\tfrac14$.",
       "ok": false
      },
      {
       "t": "$2x + y = 9$",
       "fb": "This is $y = -2x + 9$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 3 -1 8 | fn x^2+1]]",
       "c": "The graph of y = x² + 1 is a curve."
      },
      {
       "w": "$x^2$ gives a curve",
       "r": "A linear function has $x$ to the first power only."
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
       "ok": false
      },
      {
       "t": "nonlinear, because $y$ is not equal to $x$",
       "fb": "Linear does not mean $y = x$.",
       "ok": false
      },
      {
       "t": "nonlinear, because $y$ does not start at $0$",
       "fb": "A line can start anywhere.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 6 0 14 | dots 1,2 2,5 3,8 4,11 | dash 3,-1]]",
       "c": "The points are on one line."
      },
      {
       "w": "$5 - 2 = 8 - 5 = 11 - 8 = 3$",
       "r": "Check the change in $y$."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The rate is constant.",
       "ok": false
      },
      {
       "t": "The changes in $x$ are not equal, so compare rates",
       "fb": "$\\dfrac{3}{1} = \\dfrac{6}{2} = 3$, so it is linear.",
       "ok": true
      },
      {
       "t": "Only the first two rows matter",
       "fb": "All rows must fit.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 6 0 16 | dots 1,4 2,7 4,13 | dash 3,1]]",
       "c": "All three points are on one line, with slope 3."
      },
      {
       "w": "$\\dfrac{7 - 4}{2 - 1} = 3$ and $\\dfrac{13 - 7}{4 - 2} = 3$",
       "r": "Divide each change in $y$ by the change in $x$."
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
         "w": "It has the form $y = mx + b$ with $m = -2$",
         "r": "Rewrite as $y = -2x + 5$.",
         "m": "M1"
        },
        {
         "w": "Linear",
         "r": "The power of $x$ is $1$.",
         "m": "A1"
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
         "w": "Changes: $30$ for every $2$ months",
         "r": "Find the change in cost for each step of $n$.",
         "m": "M1"
        },
        {
         "w": "Linear, with rate $15$",
         "r": "The rate of change is constant.",
         "m": "R1"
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
         "w": "Q: $c = 20 + 15n$",
         "r": "The rate is $15$ and the start is $20$.",
         "m": "M1"
        },
        {
         "w": "$P = 40 + 10(8) = 120$ and $Q = 20 + 15(8) = 140$",
         "r": "Substitute $n = 8$ into each.",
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
   "id": "f5-s-m1",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which set of pairs is **not** a function?",
   "opts": [
    {
     "t": "$(1, 4), (2, 4), (3, 4)$",
     "fb": "Outputs may repeat.",
     "ok": false
    },
    {
     "t": "$(5, 2), (6, 2), (7, 9)$",
     "fb": "Each input has one output.",
     "ok": false
    },
    {
     "t": "$(2, 5), (2, 6), (3, 7)$",
     "fb": "The input $2$ has two outputs.",
     "ok": true
    },
    {
     "t": "$(0, 0), (1, 1), (2, 4)$",
     "fb": "Each input has one output.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Each input needs exactly one output",
     "r": "Look for a repeated input."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f5-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A linear model",
   "stem": "A candle is $24$ cm tall. It burns down $1.5$ cm every hour.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its height $h$ as a function of the time $t$ in hours.",
     "sol": [
      {
       "w": "Start $24$, rate $-1.5$",
       "r": "Find the start value and the rate.",
       "m": "M1"
      },
      {
       "w": "$h = 24 - 1.5t$",
       "r": "Write the linear rule.",
       "m": "A1"
      }
     ],
     "ans": "$h = 24 - 1.5t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When is the candle $9$ cm tall?",
     "sol": [
      {
       "w": "$9 = 24 - 1.5t$",
       "r": "Put the height into the rule.",
       "m": "M1"
      },
      {
       "w": "$t = 10$ hours",
       "r": "Solve for the time.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 18 0 28 | fn 24-1.5*x ; 0 16 | ha 9 | pt 10,9 ne (10, 9) | xl time (hours) | yl height (cm)]]",
       "c": ""
      }
     ],
     "ans": "$10$ hours"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f5-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which situation has a discrete domain?",
   "opts": [
    {
     "t": "the number of tickets sold",
     "fb": "Only whole numbers make sense.",
     "ok": true
    },
    {
     "t": "the time of a race",
     "fb": "Any value in an interval works.",
     "ok": false
    },
    {
     "t": "the mass of water in a tank",
     "fb": "Any amount is possible.",
     "ok": false
    },
    {
     "t": "the height of a growing plant",
     "fb": "Height changes smoothly.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Counting gives separate values",
     "r": "Ask if values between are possible."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f5-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A table has $x = 1, 2, 4$ and $y = 3, 5, 9$. A student says it is not linear because the $y$ differences are $2$ and $4$. What is right?",
   "opts": [
    {
     "t": "It is linear: the rate is $2$ each time",
     "fb": "Divide each difference by the change in $x$.",
     "ok": true
    },
    {
     "t": "The data cannot be compared",
     "fb": "Rates of change can be.",
     "ok": false
    },
    {
     "t": "The rate is $4$",
     "fb": "Divide $4$ by $2$.",
     "ok": false
    },
    {
     "t": "It is not linear",
     "fb": "The $x$ steps are unequal, so differences are not enough.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot 0 6 0 12 | dots 1,3 2,5 4,9 | dash 2,1]]",
     "c": "The three points are on one line."
    },
    {
     "w": "$\\dfrac{5-3}{2-1} = 2$ and $\\dfrac{9-5}{4-2} = 2$",
     "r": "Compare the rates of change."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f5-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Function notation",
   "stem": "Let $g(x) = 5 - 2x$ with domain $-1 \\le x \\le 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $g(-1)$ and $g(4)$.",
     "sol": [
      {
       "w": "$g(-1) = 7$",
       "r": "Put $-1$ into the rule.",
       "m": "A1"
      },
      {
       "w": "$g(4) = -3$",
       "r": "Put $4$ into the rule.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 6 -5 9 | grid | seg -1,7 4,-3 cc | tag -1,7 w (−1, 7) | tag 4,-3 w (4, −3)]]",
       "c": ""
      }
     ],
     "ans": "$7$ and $-3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range.",
     "sol": [
      {
       "w": "The graph falls from $7$ to $-3$",
       "r": "Use the end values.",
       "m": "M1"
      },
      {
       "w": "$-3 \\le g(x) \\le 7$",
       "r": "Write the range.",
       "m": "A1"
      }
     ],
     "ans": "$-3 \\le g(x) \\le 7$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "f5-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "A sequence",
   "stem": "An arithmetic sequence starts $7, 12, 17, \\ldots$",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a rule for the $n$th term.",
     "sol": [
      {
       "w": "$a_n = 7 + 5(n - 1)$",
       "r": "Use the first term and the difference.",
       "m": "M1"
      },
      {
       "w": "$a_n = 5n + 2$",
       "r": "Simplify the rule.",
       "m": "A1"
      }
     ],
     "ans": "$a_n = 5n + 2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which term equals $97$?",
     "sol": [
      {
       "w": "$5n + 2 = 97$",
       "r": "Set the rule equal to the value.",
       "m": "M1"
      },
      {
       "w": "$n = 19$",
       "r": "Solve for the term number.",
       "m": "A1"
      }
     ],
     "ans": "$19$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  }
 ]
};
