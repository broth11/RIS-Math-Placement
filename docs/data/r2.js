window.UNITS=window.UNITS||{};
window.UNITS.r2={
 "id": "r2",
 "no": 2,
 "title": "Linear Functions",
 "pages": [
  {
   "n": 1,
   "title": "Relations and functions",
   "skills": "2.02",
   "topic": "Functions",
   "uses": [],
   "goal": "Decide if a set of points, a table, a graph or a rule gives a function.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What makes a relation a function?",
     "opts": [
      {
       "t": "Each output has exactly one input",
       "fb": "Two inputs may share an output. For example, $y = x^2$ is a function.",
       "ok": false,
       "y": "Turned the test round and limited how often an output may be used."
      },
      {
       "t": "Every number can be an input",
       "fb": "A function may have a limited set of inputs.",
       "ok": false,
       "y": "Mixed up the idea of a function with the size of its domain."
      },
      {
       "t": "Its graph is a straight line",
       "fb": "Curves and separate points can be functions too.",
       "ok": false,
       "y": "Thought that only straight-line graphs count."
      },
      {
       "t": "Each input has exactly one output",
       "fb": "No $x$-value may be paired with two different $y$-values.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A function is like a machine. Ask what it must never do with one input."
      },
      {
       "f": "[[map 1 2 3 | 4 6 | 1>4 2>4 3>6 | Input ; Output]]",
       "c": "Each input has one arrow. Two inputs may share an output."
      },
      {
       "w": "One input, one output",
       "r": "Read the rule of a function: the same input must always give the same result.",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "the input is the $x$-value"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "$(2, 5)$ and $(3, 5)$ can both belong to a function",
       "r": "Compare: different inputs may share an output."
      },
      {
       "w": "$(2, 5)$ and $(2, 7)$ cannot",
       "r": "Reject this pair, since the input $2$ would have two outputs."
      },
      {
       "k": "$y = x^2$ is a function although $x = 2$ and $x = -2$ share the output $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which table shows a relation that is **not** a function?",
     "opts": [
      {
       "t": "$x$: $0, 2, 4, 6$ and $y$: $1, 3, 1, 3$",
       "fb": "Outputs may repeat.",
       "ok": false,
       "y": "Saw outputs that repeat and treated them as repeated inputs."
      },
      {
       "t": "$x$: $1, 4, 4, 6$ and $y$: $2, 3, 5, 7$",
       "fb": "The input $4$ has two outputs, $3$ and $5$.",
       "ok": true
      },
      {
       "t": "$x$: $-1, 0, 1, 2$ and $y$: $5, 4, 3, 2$",
       "fb": "No input repeats, so this is a function.",
       "ok": false,
       "y": "Found no repeated input and still called it not a function."
      },
      {
       "t": "$x$: $1, 2, 3, 4$ and $y$: $6, 6, 6, 6$",
       "fb": "Every input has one output. They may all be equal.",
       "ok": false,
       "y": "Thought that equal outputs break the rule."
      }
     ],
     "sol": [
      {
       "p": "Only a repeated input can spoil a function, so scan the $x$-values of each table for a repeat."
      },
      {
       "f": "[[map 1 4 6 | 2 3 5 7 | 1>2 4>3 4>5 6>7 | x ; y]]",
       "c": "The input 4 has two arrows."
      },
      {
       "w": "Look for a repeated $x$-value",
       "r": "Check the top row of each table."
      },
      {
       "w": "$x = 4$ gives $y = 3$ and $y = 5$",
       "r": "Read the two outputs of the repeated input. This is not a function.",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "the input $4$ has two outputs"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "The other three tables have four different inputs each."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The vertical line $x = 2$ meets a graph at two points. What does this tell you?",
     "opts": [
      {
       "t": "The graph is not a function",
       "fb": "The input $2$ has two outputs.",
       "ok": true
      },
      {
       "t": "The graph is a parabola",
       "fb": "Other graphs, such as circles, do this too.",
       "ok": false,
       "y": "Named a shape, but two hits on a vertical line do not fix the shape."
      },
      {
       "t": "The graph is a function",
       "fb": "A function meets every vertical line at most once.",
       "ok": false,
       "y": "Missed that two points on one vertical line are two outputs for one input."
      },
      {
       "t": "You need to check more vertical lines before you can decide",
       "fb": "One failure is enough.",
       "ok": false,
       "y": "Thought that one failing line is not enough evidence."
      }
     ],
     "sol": [
      {
       "p": "Ask what all the points on the line $x = 2$ have in common."
      },
      {
       "f": "[[plot -2 7 -4 4 | grid | par 1,0,0 ; 1,0 ; -2.3 2.3 | va 2 | dots 2,1.414 2,-1.414]]",
       "c": "An example: the line x = 2 meets this graph at two points, so x = 2 has two outputs."
      },
      {
       "w": "Points on $x = 2$ all have the input $2$",
       "r": "Read what a vertical line collects."
      },
      {
       "w": "Two points means two outputs for $x = 2$",
       "r": "Count the outputs for that one input.",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         "the line $x = 2$ meets the graph twice"
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "k": "A circle is also met twice by a vertical line, and it is not a function."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Function or not?",
     "stem": "Say if each relation is a function. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\{(-4, 1), (-1, 6), (0, 1), (3, 8)\\}$",
       "sol": [
        {
         "p": "A set of points is a function unless two points share an $x$-value, so list the inputs."
        },
        {
         "f": "[[map -4 -1 0 3 | 1 6 8 | -4>1 -1>6 0>1 3>8 | x ; y]]",
         "c": ""
        },
        {
         "w": "Inputs: $-4$, $-1$, $0$, $3$",
         "r": "List the $x$-values and look for a repeat.",
         "m": "M1"
        },
        {
         "w": "It is a function",
         "r": "Conclude from the list. The output $1$ may appear twice.",
         "m": "R1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "each input has one output"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "k": "Four points and four different $x$-values: no input can have two outputs."
        }
       ],
       "ans": "Yes, it is a function."
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\{(5, 2), (3, 0), (5, -2), (1, 4)\\}$",
       "sol": [
        {
         "p": "Look first for an $x$-value that is used by two of the points."
        },
        {
         "f": "[[map 1 3 5 | -2 0 2 4 | 5>2 3>0 5>-2 1>4 | x ; y]]",
         "c": ""
        },
        {
         "w": "The input $5$ appears twice",
         "r": "Find where it is used: with $2$ and with $-2$.",
         "m": "M1"
        },
        {
         "w": "It is not a function",
         "r": "State that one input has two different outputs.",
         "m": "R1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "$(5, 2)$ and $(5, -2)$ have the same input"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "k": "In the map diagram, two arrows leave the $5$."
        }
       ],
       "ans": "No, it is not a function."
      }
     ],
     "marks": 4
    },
    {
     "id": "r2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use the vertical line test",
     "stem": "Say if each graph shows a function. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Graph A\n\n[[plot -8 8 -6 6 | grid | par 0.5,0,-4 ; 1,0 ; -5 5]]",
       "sol": [
        {
         "p": "For a graph, imagine vertical lines and look for one that hits the curve more than once."
        },
        {
         "w": "$x = 0$ meets the graph where $y$ is about $2.8$ and $-2.8$",
         "r": "Draw a vertical line, such as the $y$-axis.",
         "m": "M1"
        },
        {
         "w": "It is not a function",
         "r": "State that the input $0$ has two outputs.",
         "m": "R1",
         "rules": [
          [
           "Vertical line test",
           "a graph is a function if no vertical line meets it twice",
           "the line $x = 0$ meets graph A twice"
          ]
         ],
         "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
        },
        {
         "k": "The line $x = 4$ also meets the curve twice, once above and once below the axis."
        }
       ],
       "ans": "Not a function"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Graph B\n\n[[plot -8 8 -6 6 | grid | -0.5,0,4]]",
       "sol": [
        {
         "p": "A straight line that is not vertical can be crossed by each vertical line only one time."
        },
        {
         "w": "Every vertical line meets the graph once",
         "r": "Imagine a vertical line moving from left to right.",
         "m": "M1"
        },
        {
         "w": "It is a function",
         "r": "State that each input has one output.",
         "m": "R1",
         "rules": [
          [
           "Vertical line test",
           "a graph is a function if no vertical line meets it twice",
           "no vertical line meets graph B twice"
          ]
         ],
         "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
        },
        {
         "k": "The graph has the form $y = -\\tfrac12 x + 4$, which gives one $y$ for every $x$."
        }
       ],
       "ans": "A function"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write one point that could be added to $\\{(1, 3), (2, 5), (4, 5)\\}$ so that the new relation is **not** a function, and explain.",
       "sol": [
        {
         "p": "To break a function, give one of the old inputs a second, different output."
        },
        {
         "w": "Use an input that is there already, with a new output, such as $(2, 0)$",
         "r": "Pick a repeated input.",
         "m": "M1"
        },
        {
         "w": "$2$ would have the outputs $5$ and $0$",
         "r": "Explain why one input with two outputs is not allowed.",
         "m": "R1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "the input $2$ would be paired twice"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "k": "Compare: adding $(3, 0)$ instead would keep it a function, because $3$ is a new input."
        }
       ],
       "ans": "For example $(2, 0)$. Any point with $x = 1$, $2$ or $4$ and a new $y$-value works."
      }
     ],
     "marks": 6
    },
    {
     "id": "r2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Discrete or continuous",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "A shop sells pens for $15$ baht each. Is the cost a function of the number of pens? Is its graph discrete or continuous?",
       "sol": [
        {
         "p": "Ask what goes in, the number of pens, and whether fractions of it make sense."
        },
        {
         "w": "It is a function",
         "r": "Note that each number of pens has exactly one cost.",
         "m": "A1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "the input is the number of pens"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "w": "It is discrete",
         "r": "Note that only whole pens can be bought, so the graph is separate points.",
         "m": "R1",
         "rules": [
          [
           "Discrete or continuous",
           "separate values only: discrete; every value in an interval: continuous",
           "pens are counted"
          ]
         ],
         "y": "Ask whether a value halfway between two inputs would make sense."
        },
        {
         "f": "[[plot 0 6 0 80 | dots 0,0 1,15 2,30 3,45 4,60 5,75 | xl pens | yl cost (baht)]]",
         "c": ""
        },
        {
         "k": "Three pens cost exactly $45$ baht, but there is no such purchase as $2.5$ pens."
        }
       ],
       "ans": "A function, and discrete"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Water runs into a tank at $6$ liters per minute for $10$ minutes. Is the volume a discrete or a continuous function of time? Give a reason.",
       "sol": [
        {
         "p": "Time flows without jumps, so think about whether values between whole minutes mean something."
        },
        {
         "w": "Time can be any number from $0$ to $10$, such as $2.5$ minutes",
         "r": "Think about which inputs make sense.",
         "m": "M1"
        },
        {
         "w": "It is continuous",
         "r": "Note that the graph is a line segment with no gaps.",
         "m": "R1",
         "rules": [
          [
           "Discrete or continuous",
           "separate values only: discrete; every value in an interval: continuous",
           "the input is time, which is measured"
          ]
         ],
         "y": "Ask whether a value halfway between two inputs would make sense."
        },
        {
         "f": "[[plot 0 12 0 70 | seg 0,0 10,60 cc | xl time (minutes) | yl volume (L)]]",
         "c": ""
        },
        {
         "k": "At $2.5$ minutes the tank holds $15$ liters, so the point between $2$ and $3$ minutes is real."
        }
       ],
       "ans": "Continuous"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "For which value of $k$ is $\\{(k, 3), (4, 7), (2k - 6, 5)\\}$ certain to have a repeated input? Find every such $k$.",
       "sol": [
        {
         "p": "A repeated input means two first coordinates are equal. With three pairs there are three ways to match them."
        },
        {
         "w": "$k = 4$",
         "r": "Set the first input equal to the second.",
         "m": "A1"
        },
        {
         "w": "$2k - 6 = 4$, so $k = 5$",
         "r": "Set the third input equal to the second.",
         "m": "A1"
        },
        {
         "w": "$2k - 6 = k$, so $k = 6$",
         "r": "Set the third input equal to the first.",
         "m": "A1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "a repeated input with different outputs breaks it"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "k": "The inputs become $\\{4, 4, 2\\}$, $\\{5, 4, 4\\}$ and $\\{6, 4, 6\\}$, each with a repeat."
        },
        {
         "n": "For these values the relation is not a function, because the outputs $3$, $7$ and $5$ are all different."
        }
       ],
       "ans": "$k = 4$, $k = 5$ or $k = 6$"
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
   "title": "Function notation",
   "skills": "2.01, 2.03, 2.04",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Read, evaluate and solve with $f(x)$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p2-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $f(3) = 8$ mean?",
     "opts": [
      {
       "t": "$f$ equals $\\tfrac83$",
       "fb": "$f$ is the name of a function, not a number.",
       "ok": false,
       "y": "Treated the letter $f$ as a number to solve for."
      },
      {
       "t": "$f$ times $3$ equals $8$",
       "fb": "The brackets do not mean multiplication here.",
       "ok": false,
       "y": "Read the brackets as a multiplication."
      },
      {
       "t": "When the input is $8$, the output is $3$",
       "fb": "The number in the bracket is the input.",
       "ok": false,
       "y": "Swapped the input with the output."
      },
      {
       "t": "When the input is $3$, the output is $8$",
       "fb": "The point $(3, 8)$ is on the graph of $f$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the notation from the inside out: what is put in, and what comes out?"
      },
      {
       "w": "$f(\\text{input}) = \\text{output}$",
       "r": "Place the input inside the brackets.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = 3$, and the output is $8$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "f": "[[plot 0 6 0 11 | fn x^2/3+5 ; 0 5 | guide 3,0 3,8 | guide 0,8 3,8 | pt 3,8 nw (3, 8)]]",
       "c": "One function with this value. The input is on the $x$-axis and the output is on the $y$-axis."
      },
      {
       "w": "$x = 3$ and $y = 8$, so $(3, 8)$ is on the graph",
       "r": "Translate to a point, since $f(x)$ is another name for $y$."
      },
      {
       "k": "For $f(x) = 2x + 2$, putting in $3$ does give $8$, and $(3, 8)$ is on that line."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Let $g(x) = 7 - 2x$. What do you do first to solve $g(x) = 15$?",
     "opts": [
      {
       "t": "Work out $7 - 2(15)$",
       "fb": "That is $g(15)$, where $15$ is the input.",
       "ok": false,
       "y": "Put $15$ in as the input, but it is the output."
      },
      {
       "t": "Write $x = 15$",
       "fb": "$15$ is the output here.",
       "ok": false,
       "y": "Took the number on the right to be the value of $x$."
      },
      {
       "t": "Write $7 - 2x = 15$",
       "fb": "The output is $15$, so replace $g(x)$ with $15$.",
       "ok": true
      },
      {
       "t": "Write $g = 15x$",
       "fb": "The bracket does not mean multiply.",
       "ok": false,
       "y": "Read $g(x)$ as $g$ times $x$."
      }
     ],
     "sol": [
      {
       "p": "The $15$ sits where the output goes, so ask what expression stands for the output."
      },
      {
       "w": "$7 - 2x = 15$",
       "r": "Replace $g(x)$ by its expression and set it equal to $15$.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$g(x)$ is the output"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$-2x = 8$, so $x = -4$",
       "r": "Subtract $7$, then divide by $-2$."
      },
      {
       "f": "[[plot -7 4 -3 18 | grid | fn 7-2*x | ha 15 | pt -4,15 e (−4, 15)]]",
       "c": "The graph of $g$ has height $15$ at $x = -4$."
      },
      {
       "k": "Put the answer back: seven minus twice $-4$ is $7 + 8$, which gives the output $15$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Let $h(x) = x^2 - 3x$. A student writes $h(-2) = -4 + 6 = 2$. What is wrong?",
     "opts": [
      {
       "t": "$-3(-2)$ is $-6$",
       "fb": "A negative times a negative is positive.",
       "ok": false,
       "y": "Thought that multiplying two negative numbers gives a negative."
      },
      {
       "t": "They should multiply $h$ by $-2$",
       "fb": "$h(-2)$ means use $-2$ as the input.",
       "ok": false,
       "y": "Read $h(-2)$ as $h$ times $-2$."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(-2)^2 - 3(-2) = 10$.",
       "ok": false,
       "y": "Accepted the line without squaring $-2$ again."
      },
      {
       "t": "$(-2)^2$ is $4$, not $-4$",
       "fb": "Put the input in brackets before you square it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Redo the substitution with brackets round $-2$, then compare with the student's two numbers."
      },
      {
       "w": "$h(-2) = (-2)^2 - 3(-2)$",
       "r": "Replace every $x$ with $(-2)$, in brackets.",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = -2$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$h(-2) = 4 + 6 = 10$",
       "r": "Square first, then multiply, then add."
      },
      {
       "k": "Factored, $h(x) = x(x - 3)$, and $(-2)(-5) = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Input and output",
     "stem": "Let $f(x) = 6x - 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(4)$ and $f(-1)$.",
       "sol": [
        {
         "p": "Both questions give an input, so each one is a substitution into the same expression."
        },
        {
         "w": "$f(4) = 6(4) - 5 = 19$",
         "r": "Replace $x$ with $4$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 4$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$f(-1) = 6(-1) - 5 = -11$",
         "r": "Replace $x$ with $-1$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = -1$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "The inputs differ by $5$, so with slope $6$ the outputs should differ by $30$: $19 - (-11) = 30$."
        }
       ],
       "ans": "$f(4) = 19$ and $f(-1) = -11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $x$ if $f(x) = 13$.",
       "sol": [
        {
         "p": "This time the output, $13$, is given and the input is wanted."
        },
        {
         "f": "[[plot -3 5 -12 20 | fn 6*x-5 | guide 3,0 3,13 | guide 0,13 3,13 | pt 3,13 nw (?, 13)]]",
         "c": ""
        },
        {
         "w": "$6x - 5 = 13$",
         "r": "Set the expression for $f(x)$ equal to $13$.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(x) = 13$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$6x = 18$, so $x = 3$",
         "r": "Add $5$, then divide by $6$.",
         "m": "A1"
        },
        {
         "k": "Six lots of $3$ are $18$, and taking $5$ leaves $13$, the output asked for."
        }
       ],
       "ans": "$x = 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a graph",
     "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | seg -6,-2 -2,4 cc | seg -2,4 4,-2 -c]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(-2)$ and $f(4)$.",
       "sol": [
        {
         "p": "On a graph the input is read along the bottom and the output up the side."
        },
        {
         "w": "$f(-2) = 4$",
         "r": "Find $-2$ on the $x$-axis, go to the graph and read the height.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = -2$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$f(4) = -2$",
         "r": "Do the same with $4$.",
         "m": "A1"
        },
        {
         "k": "The graph's highest point is $(-2, 4)$ and its right end is $(4, -2)$."
        }
       ],
       "ans": "$f(-2) = 4$ and $f(4) = -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find all the values of $x$ with $f(x) = 1$.",
       "sol": [
        {
         "p": "$f(x) = 1$ fixes the height, so look for every point of the graph at that height."
        },
        {
         "w": "Draw the horizontal line $y = 1$",
         "r": "Look for points at height $1$, since $1$ is the output.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 1$, so the second graph is $y = 1$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = -4$ and $x = 1$",
         "r": "Read the two places where the line meets the graph.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | seg -6,-2 -2,4 cc | seg -2,4 4,-2 -c | ha 1 | pt -4,1 nw (−4, 1) | pt 1,1 ne (1, 1)]]",
         "c": ""
        },
        {
         "k": "From $(-6, -2)$, two steps across climb $3$ to $(-4, 1)$. From $(-2, 4)$, three steps drop $3$ to $(1, 1)$."
        }
       ],
       "ans": "$x = -4$ and $x = 1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The function $T(h)$ gives the temperature of an oven, in $^\\circ$C, $h$ minutes after it is turned on. Explain what $T(5) = 120$ and $T(0) = T(40)$ mean.",
       "sol": [
        {
         "p": "In $T(h)$ the number in the brackets is a time and the value is a temperature. Say each statement that way."
        },
        {
         "w": "$T(5) = 120$: after $5$ minutes the oven is at $120^\\circ$C",
         "r": "Read the input as time and the output as temperature.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 5$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$T(0) = T(40)$: the oven has the same temperature after $40$ minutes as at the start",
         "r": "Read the equal outputs for two different times.",
         "m": "A1"
        },
        {
         "k": "An oven that heats up and later cools can pass through its starting temperature again."
        }
       ],
       "ans": "After $5$ minutes it is $120^\\circ$C. After $40$ minutes it is back to its starting temperature."
      }
     ],
     "marks": 6
    },
    {
     "id": "r2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Inputs with letters",
     "stem": "Let $f(x) = 3x + 2$ and $g(x) = 10 - x$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find and simplify $f(a - 4)$.",
       "sol": [
        {
         "p": "The input is a whole expression. Put all of $a - 4$ wherever $x$ stood."
        },
        {
         "w": "$f(a - 4) = 3(a - 4) + 2$",
         "r": "Replace $x$ with the whole expression, in brackets.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the input is $a - 4$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$= 3a - 12 + 2 = 3a - 10$",
         "r": "Expand, then combine the numbers.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $a - 4$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "At $a = 6$ the input is $2$ and $f(2) = 8$, which matches $3(6) - 10$."
        }
       ],
       "ans": "$3a - 10$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the value of $x$ for which $f(x) = g(x)$, and the output there.",
       "sol": [
        {
         "p": "\"$f(x) = g(x)$\" asks where the two machines give the same output, so set them equal."
        },
        {
         "h": "Method 1: Algebra"
        },
        {
         "w": "$3x + 2 = 10 - x$",
         "r": "Set the two expressions equal.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = 3x + 2$ and $g(x) = 10 - x$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$4x = 8$, so $x = 2$",
         "r": "Add $x$ and subtract $2$, then divide by $4$.",
         "m": "A1"
        },
        {
         "w": "$f(2) = 3(2) + 2 = 8$",
         "r": "Put $x = 2$ into $f$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 2$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y_1 = 3x + 2$ and $y_2 = 10 - x$",
         "r": "Graph both functions.",
         "m": "M1"
        },
        {
         "w": "$(2, 8)$, so $x = 2$",
         "r": "Use G-Solv, then INTSECT.",
         "m": "A1"
        },
        {
         "w": "The output is $8$",
         "r": "Read the $y$-coordinate.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -4 12 | grid | line 3,2 | dash -1,10 | pt 2,8 e (2, 8)]]",
         "c": ""
        },
        {
         "h": "Then"
        },
        {
         "k": "The other function agrees: $g(2) = 10 - 2 = 8$."
        }
       ],
       "ans": "$x = 2$, and the output is $8$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $f(x + 1) - f(x)$ and say what it tells you about the graph.",
       "sol": [
        {
         "p": "Subtracting the output at $x$ from the output one step later shows how much each step adds."
        },
        {
         "w": "$f(x + 1) - f(x) = 3(x + 1) + 2 - (3x + 2) = 3$",
         "r": "Expand and combine like terms.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the inputs are $x + 1$ and $x$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "Each step of $1$ to the right goes up $3$, so $3$ is the slope",
         "r": "Interpret: the difference does not depend on $x$.",
         "m": "R1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "$m = 3$"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "k": "With numbers: $f(5) - f(4) = 17 - 14 = 3$."
        }
       ],
       "ans": "$3$, which is the slope"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Domain and range",
   "skills": "2.09, 2.10",
   "topic": "Functions",
   "uses": [
    1,
    2
   ],
   "goal": "Give all the inputs and all the outputs of a relation, as a list, an inequality or an interval.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the range of $\\{(1, 4), (2, 6), (5, 4)\\}$?",
     "opts": [
      {
       "t": "$4 \\le y \\le 6$",
       "fb": "The outputs are only $4$ and $6$, not the numbers between them.",
       "ok": false,
       "y": "Filled in the numbers between the two outputs, which never occur."
      },
      {
       "t": "$\\{1, 2, 5\\}$",
       "fb": "These are the inputs, which make the domain.",
       "ok": false,
       "y": "Listed the inputs, which form the domain."
      },
      {
       "t": "$\\{4, 6, 4\\}$",
       "fb": "A repeated value is written only once in a set.",
       "ok": false,
       "y": "Listed every output, repeat included, instead of each value once."
      },
      {
       "t": "$\\{4, 6\\}$",
       "fb": "The range is the set of outputs. Write each one once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The range is what comes out, so collect the second number of each pair."
      },
      {
       "f": "[[plot 0 7 0 8 | grid | dots 1,4 2,6 5,4 | guide 0,4 5,4 | guide 0,6 2,6]]",
       "c": "The points use only the heights 4 and 6."
      },
      {
       "w": "Outputs: $4$, $6$, $4$",
       "r": "Read the second coordinate of each point."
      },
      {
       "w": "$\\{4, 6\\}$",
       "r": "List each value once, in order.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the range is asked"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "Three points give at most three outputs, and two of these are the same."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which direction do you look along to find the domain of a graph?",
     "opts": [
      {
       "t": "Bottom to top, along the $y$-axis",
       "fb": "This gives the range.",
       "ok": false,
       "y": "Looked up and down, which finds the range."
      },
      {
       "t": "Left to right, along the $x$-axis",
       "fb": "The domain is the set of $x$-values that the graph covers.",
       "ok": true
      },
      {
       "t": "Only at the points where the graph crosses the axes",
       "fb": "These are the intercepts.",
       "ok": false,
       "y": "Read the intercepts only and ignored the rest of the graph."
      },
      {
       "t": "Along the graph, from one end to the other",
       "fb": "The length of the graph does not matter.",
       "ok": false,
       "y": "Measured the length of the graph instead of the inputs it covers."
      }
     ],
     "sol": [
      {
       "p": "The domain is a set of $x$-values, so think about which way $x$ changes on a graph."
      },
      {
       "f": "[[plot -4 6 -2 7 | grid | seg -2,2 4,5 cc | guide -2,0 -2,2 | guide 4,0 4,5 | guide 0,2 -2,2 | guide 0,5 4,5 | seg -2,0 4,0 cc | seg 0,2 0,5 cc | tag 1.6,0 s domain | tag 0,3.6 e range]]",
       "c": "The domain is the shadow on the $x$-axis. The range is the shadow on the $y$-axis."
      },
      {
       "w": "Domain: $x$-values",
       "r": "Look at how far left and how far right the graph goes.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "domain first"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Range: $y$-values",
       "r": "Look at the lowest and highest points."
      },
      {
       "k": "For the segment from $(1, 2)$ to $(5, 3)$, the inputs $1$ to $5$ are read along the bottom."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A graph has a lowest point at $(2, -5)$ and goes up forever on both sides. What is its range?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$(-\\infty, \\infty)$",
       "fb": "This is the domain.",
       "ok": false,
       "y": "Gave all the inputs, which is the domain."
      },
      {
       "t": "$[2, \\infty)$",
       "fb": "$2$ is the $x$-coordinate of the lowest point.",
       "ok": false,
       "y": "Used the $x$-coordinate of the lowest point."
      },
      {
       "t": "$[-5, \\infty)$",
       "fb": "The lowest $y$-value is $-5$, and it is included.",
       "ok": true
      },
      {
       "t": "$(-5, \\infty)$",
       "fb": "The graph reaches $-5$, so it is included.",
       "ok": false,
       "y": "Left out $-5$, although the graph reaches it."
      }
     ],
     "sol": [
      {
       "p": "The range is about heights, so find the lowest height and see whether there is a highest one."
      },
      {
       "f": "[[plot -3 7 -7 7 | grid | fn (x-2)^2-5 | pt 2,-5 s (2, −5)]]",
       "c": "An example. The graph uses −5 and every height above it."
      },
      {
       "w": "Lowest $y$-value: $-5$",
       "r": "Use the $y$-coordinate of the lowest point."
      },
      {
       "w": "$y \\ge -5$, or $[-5, \\infty)$",
       "r": "Include every greater height, since there is no highest value.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the outputs start at $-5$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "A height of $-6$ lies below the whole graph, while $-5$ and $100$ are both reached."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Lists and tables",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the domain and range of $\\{(-3, 7), (0, 2), (4, 2), (6, -1)\\}$.",
       "sol": [
        {
         "p": "A set of points has its domain and range written in the coordinates: firsts and seconds."
        },
        {
         "w": "Domain: $\\{-3, 0, 4, 6\\}$",
         "r": "List the $x$-coordinates.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the four first coordinates"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $\\{-1, 2, 7\\}$",
         "r": "List the $y$-coordinates once each, in order.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -3 9 | grid | dots -3,7 0,2 4,2 6,-1]]",
         "c": ""
        },
        {
         "k": "There are four points and only three outputs, because $(0, 2)$ and $(4, 2)$ share the height $2$."
        }
       ],
       "ans": "Domain $\\{-3, 0, 4, 6\\}$, range $\\{-1, 2, 7\\}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The domain of $f(x) = 2x + 3$ is $\\{-1, 0, 5\\}$. Find the range.",
       "sol": [
        {
         "p": "The domain says which inputs are allowed, so put just those three into the function."
        },
        {
         "w": "$f(-1) = 1$, $\\; f(0) = 3$, $\\; f(5) = 13$",
         "r": "Put each input into the function.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = -1$, $0$ and $5$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "Range: $\\{1, 3, 13\\}$",
         "r": "Collect the outputs.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the outputs form the range"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "Undo each output: subtracting $3$ and halving gives back $-1$, $0$ and $5$."
        }
       ],
       "ans": "$\\{1, 3, 13\\}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read it from the graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the domain and range. Write each as an inequality and as an interval.\n\n[[plot -8 8 -6 6 | grid | seg -5,-3 3,5 co]]",
       "sol": [
        {
         "p": "Read the two ends of the segment: a filled end counts and an open end does not."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | seg -5,-3 3,5 co | guide -5,0 -5,-3 | guide 3,0 3,5 | guide 0,-3 -5,-3 | guide 0,5 3,5]]",
         "c": "The dashed lines show the first and last values of x and y."
        },
        {
         "w": "$-5 \\le x < 3$",
         "r": "Look from left to right.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the inputs run from $-5$ to $3$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$[-5, 3)$",
         "r": "Use $[$ for the closed end and $)$ for the open end.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "$-5$ included and $3$ left out"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "w": "$-3 \\le y < 5$",
         "r": "Look from bottom to top.",
         "m": "A1"
        },
        {
         "w": "$[-3, 5)$",
         "r": "Use the same kinds of bracket for the outputs.",
         "m": "A1"
        },
        {
         "k": "The segment rises, so the closed left end is also the lowest point: both square brackets go with it."
        }
       ],
       "ans": "Domain $-5 \\le x < 3$, $[-5, 3)$. Range $-3 \\le y < 5$, $[-3, 5)$."
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the domain and range of this graph, which continues in the directions shown.\n\n[[plot -8 8 -6 6 | grid | -1,-2,3 | @ -1,4]]",
       "sol": [
        {
         "p": "Arrows mean the curve carries on, so only a turning point can limit the values."
        },
        {
         "w": "Domain: $(-\\infty, \\infty)$",
         "r": "Note that the graph spreads left and right without end.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the inputs never stop"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $(-\\infty, 4]$",
         "r": "Take the highest point, $y = 4$, which is included.",
         "m": "A1",
         "rules": [
          [
           "Interval notation",
           "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
           "no lower end, and $4$ included"
          ]
         ],
         "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
        },
        {
         "k": "No point of the curve is above height $4$, and going down it passes every lower height."
        }
       ],
       "ans": "Domain $(-\\infty, \\infty)$, range $(-\\infty, 4]$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Domains that make sense",
     "stem": "A candle is $18$ cm tall. It gets $1.5$ cm shorter each hour until it is gone. Its height after $t$ hours is $h(t) = 18 - 1.5t$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the domain of $h$ in this situation.",
       "sol": [
        {
         "p": "The candle's story limits time at both ends: when it is lit and when nothing is left."
        },
        {
         "w": "$t \\ge 0$",
         "r": "Start counting when the candle is lit.",
         "m": "A1"
        },
        {
         "w": "$18 - 1.5t = 0$, so $t = 12$",
         "r": "Set the height equal to $0$ to find when it is gone.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$h(t) = 0$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$0 \\le t \\le 12$, or $[0, 12]$",
         "r": "Put the two limits together.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the inputs that make sense"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "Burning $1.5$ cm each hour for $12$ hours uses $18$ cm, the whole candle."
        }
       ],
       "ans": "$0 \\le t \\le 12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the range.",
       "sol": [
        {
         "p": "The height only goes down, so the first and last moments give the biggest and smallest heights."
        },
        {
         "w": "$h(0) = 18$ and $h(12) = 0$",
         "r": "Find the heights at the two ends of the domain.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$a = 0$ and $a = 12$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$0 \\le h \\le 18$, or $[0, 18]$",
         "r": "Write the smaller number first.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the outputs are heights"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "f": "[[plot 0 14 0 20 | seg 0,18 12,0 cc | tag 0,18 ne (0, 18) | tag 12,0 ne (12, 0) | xl time t (hours) | yl height (cm)]]",
         "c": ""
        },
        {
         "k": "No height can be negative, and the candle never grows beyond its first $18$ cm."
        }
       ],
       "ans": "$0 \\le h \\le 18$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A relation is given by $x = |y| - 3$. Find its domain and range, and say if it is a function.",
       "sol": [
        {
         "p": "Here $y$ is inside the bars, so ask which $y$-values can be used and which $x$-values come out."
        },
        {
         "w": "$|y| \\ge 0$, so $x \\ge -3$: the domain is $[-3, \\infty)$",
         "r": "Find the least $x$. An absolute value is never negative.",
         "m": "A1",
         "rules": [
          [
           "Absolute value is never negative",
           "$|A| \\ge 0$",
           "$A = y$"
          ]
         ],
         "y": "It is a distance from $0$, and a distance cannot be less than $0$."
        },
        {
         "w": "The range is $(-\\infty, \\infty)$",
         "r": "Note that any $y$-value can be used.",
         "m": "A1"
        },
        {
         "w": "Not a function: $x = 0$ gives $y = 3$ and $y = -3$",
         "r": "Find one input with two outputs.",
         "m": "R1",
         "rules": [
          [
           "Function",
           "each input has exactly one output",
           "the input $0$ has two outputs"
          ]
         ],
         "y": "A function is something you can rely on: the same input must always give the same result."
        },
        {
         "f": "[[plot -5 5 -5 5 | grid | seg -3,0 2,5 | seg -3,0 2,-5 | va 0]]",
         "c": "A vertical line such as x = 0 meets the graph twice."
        },
        {
         "k": "The points $(0, 3)$ and $(0, -3)$ both satisfy $x = |y| - 3$."
        }
       ],
       "ans": "Domain $[-3, \\infty)$, range $(-\\infty, \\infty)$, not a function"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Slope",
   "skills": "2.05",
   "topic": "Slope and graphs",
   "uses": [
    2
   ],
   "goal": "Find the slope from two points, a graph, a table or an equation, and say what it means.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the slope of a horizontal line?",
     "opts": [
      {
       "t": "Undefined",
       "fb": "This is the slope of a vertical line, where the run is $0$.",
       "ok": false,
       "y": "Swapped a horizontal line with a vertical one."
      },
      {
       "t": "$1$",
       "fb": "A slope of $1$ goes up $1$ for each $1$ to the right.",
       "ok": false,
       "y": "Guessed that a flat line has slope $1$."
      },
      {
       "t": "$0$",
       "fb": "The height does not change, so the rise is $0$.",
       "ok": true
      },
      {
       "t": "It has no slope at all",
       "fb": "$0$ is a slope.",
       "ok": false,
       "y": "Took a slope of zero to mean that there is no slope."
      }
     ],
     "sol": [
      {
       "p": "Slope measures how much the height changes. Picture two points on a flat line."
      },
      {
       "f": "[[plot -5 5 -3 5 | grid | line 0,2 | pt -3,2 n | pt 4,2 n]]",
       "c": "The line does not go up or down: the rise is 0."
      },
      {
       "w": "Slope $= \\dfrac{0}{\\text{run}} = 0$",
       "r": "Put in a rise of $0$, because the heights are equal.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the two $y$-values are equal"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "A flat road climbs nothing however far you walk along it."
      },
      {
       "n": "On a vertical line the $x$-values are equal. The bottom is $0$, so the slope is undefined."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the slope through $(1, 7)$ and $(4, 1)$ as $\\dfrac{7 - 1}{4 - 1} = 2$. What is wrong?",
     "opts": [
      {
       "t": "The points are subtracted in different orders",
       "fb": "The top uses first minus second, but the bottom uses second minus first.",
       "ok": true
      },
      {
       "t": "The fraction is upside down",
       "fb": "The change in $y$ is on top, which is right.",
       "ok": false,
       "y": "Thought the fraction had been flipped, but the change in $y$ belongs on top."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The line goes down from left to right, so its slope is negative.",
       "ok": false,
       "y": "Missed that the line falls, so the slope cannot be positive."
      },
      {
       "t": "They should add the coordinates",
       "fb": "Slope uses differences.",
       "ok": false,
       "y": "Thought that slope adds coordinates rather than taking differences."
      }
     ],
     "sol": [
      {
       "p": "Picture the two points: going right, does the line go up or down? Then check the order of subtraction."
      },
      {
       "f": "[[plot -1 7 -1 9 | grid | line -2,9 | slope 1,7 4,1 | pt 1,7 sw (1, 7) | pt 4,1 ne]]",
       "c": "The line falls 6 while it runs 3, so the slope is −2."
      },
      {
       "w": "Slope $= \\dfrac{1 - 7}{4 - 1}$",
       "r": "Take second minus first on the top **and** the bottom.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(1, 7)$ and $(4, 1)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope $= \\dfrac{-6}{3} = -2$",
       "r": "Work out both differences."
      },
      {
       "k": "From $(1, 7)$, going $3$ right and $6$ down lands on $(4, 1)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A line gives the cost, $C$ baht, of a taxi ride of $d$ km. Its slope is $6.5$. What does this mean?",
     "opts": [
      {
       "t": "The ride costs $6.5$ baht before it starts",
       "fb": "That is the $C$-intercept.",
       "ok": false,
       "y": "Described the starting charge, which is where the line meets the $C$-axis."
      },
      {
       "t": "The ride is $6.5$ km long",
       "fb": "The slope is a rate, not a distance.",
       "ok": false,
       "y": "Read a rate as a length of ride."
      },
      {
       "t": "One baht pays for $6.5$ km",
       "fb": "The rate is the other way around.",
       "ok": false,
       "y": "Turned the rate upside down."
      },
      {
       "t": "Each extra kilometer costs $6.5$ baht",
       "fb": "Slope is the change in $C$ for each $1$ km.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A slope is a change up divided by a change across. Attach the units of this graph to each."
      },
      {
       "f": "[[plot 0 5 0 75 | fn 6.5*x+35 | slope 2,48 3,54.5 | dots 2,48 3,54.5 | xl distance d (km) | yl cost C (baht)]]",
       "c": "For example, a ride with this rate. Each extra kilometer adds $6.5$ baht."
      },
      {
       "w": "Slope $= \\dfrac{\\text{change in } C}{\\text{change in } d}$",
       "r": "Divide the vertical change by the horizontal change.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$C$ is on the vertical axis and $d$ on the horizontal one"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$6.5$ baht per km",
       "r": "Read the units: baht for each kilometer."
      },
      {
       "k": "Riding $2$ km farther would add $13$ baht."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two points and a table",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the slope of the line through $(-2, 5)$ and $(6, 1)$.",
       "sol": [
        {
         "p": "Two points are enough for a slope: the change in $y$ over the change in $x$."
        },
        {
         "f": "[[plot -4 8 -2 8 | grid | line -0.5,4 | slope -2,5 6,1 | pt -2,5 sw (−2, 5) | pt 6,1 e (6, 1)]]",
         "c": ""
        },
        {
         "w": "Slope $= \\dfrac{1 - 5}{6 - (-2)}$",
         "r": "Subtract in the same order on top and bottom.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(x_1, y_1) = (-2, 5)$ and $(x_2, y_2) = (6, 1)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Slope $= \\dfrac{-4}{8} = -\\dfrac{1}{2}$",
         "r": "Work out the top and the bottom, then reduce.",
         "m": "A1"
        },
        {
         "k": "From $(-2, 5)$, $8$ steps right at $-\\tfrac12$ each drop $4$, landing at height $1$."
        }
       ],
       "ans": "$-\\dfrac{1}{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The table shows a linear function. Find its slope.\n\n| $x$ ¦ 2 ¦ 5 ¦ 8 ¦ 11 |\n| $y$ ¦ -1 ¦ 6 ¦ 13 ¦ 20 |",
       "sol": [
        {
         "p": "Any two columns of a linear table give the slope, but the $x$-gap may not be $1$."
        },
        {
         "w": "$m = \\dfrac{6 - (-1)}{5 - 2}$",
         "r": "Choose two columns and divide the change in $y$ by the change in $x$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(2, -1)$ and $(5, 6)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$m = \\dfrac{7}{3}$",
         "r": "Work out both differences.",
         "m": "A1"
        },
        {
         "k": "The first and last columns agree: $\\tfrac{20 - (-1)}{11 - 2} = \\tfrac{21}{9} = \\tfrac73$."
        },
        {
         "n": "The answer is not $7$. The $x$-values go up by $3$, not by $1$."
        }
       ],
       "ans": "$\\dfrac{7}{3}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Lines on a grid",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the slope of each line, $A$ and $B$.\n\n[[plot -8 8 -6 6 | grid | line 0.6666666667,1 | line -3,-4 | name 6,3.6 A | name -3.7,4.5 B]]",
       "sol": [
        {
         "p": "For each line, pick two points that sit exactly on grid corners, then count rise and run."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | line 0.667,1 | line -3,-4 | slope -3,-1 3,3 | slope -3,5 -2,2 | name 6,3.6 A | name -4.6,4.5 B]]",
         "c": ""
        },
        {
         "w": "$A$ passes through $(0, 1)$ and $(3, 3)$",
         "r": "Choose two clear points on $A$.",
         "m": "M1"
        },
        {
         "w": "Slope of $A = \\dfrac{3 - 1}{3 - 0} = \\dfrac{2}{3}$",
         "r": "Count up $2$ and right $3$.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(0, 1)$ and $(3, 3)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$B$ passes through $(-2, 2)$ and $(0, -4)$",
         "r": "Choose two clear points on $B$.",
         "m": "M1"
        },
        {
         "w": "Slope of $B = \\dfrac{-4 - 2}{0 - (-2)} = \\dfrac{-6}{2} = -3$",
         "r": "Keep the minus sign, since the line falls.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(-2, 2)$ and $(0, -4)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "k": "$A$ goes up to the right and is gentle. $B$ goes down and is steep. The signs and sizes agree."
        }
       ],
       "ans": "$m_A = \\dfrac{2}{3}$ and $m_B = -3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the slope of $5x - 2y = 8$.",
       "sol": [
        {
         "p": "The slope can be read off once $y$ stands alone, so solve the equation for $y$."
        },
        {
         "w": "$-2y = -5x + 8$",
         "r": "Subtract $5x$ from both sides to start freeing $y$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{5}{2}x - 4$, so $m = \\dfrac{5}{2}$",
         "r": "Divide every term by $-2$ and read the number in front of $x$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac52$ and $b = -4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The intercepts $(0, -4)$ and $\\left(\\tfrac85, 0\\right)$ rise $4$ over $\\tfrac85$, which is $\\tfrac52$."
        }
       ],
       "ans": "$\\dfrac{5}{2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the missing number",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The line through $(3, k)$ and $(-1, 6)$ has slope $\\dfrac{3}{4}$. Find $k$.",
       "sol": [
        {
         "p": "The slope is known and one coordinate is not, so write the slope with $k$ in it and solve."
        },
        {
         "w": "$\\dfrac{6 - k}{-1 - 3} = \\dfrac{3}{4}$",
         "r": "Put the points into the slope formula.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(3, k)$ and $(-1, 6)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$6 - k = -3$",
         "r": "Multiply both sides by $-4$.",
         "m": "A1"
        },
        {
         "w": "$k = 9$",
         "r": "Subtract $6$, then multiply by $-1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 6 -1 11 | grid | line 0.75,6.75 | pt -1,6 nw (−1, 6) | pt 3,9 nw (3, 9)]]",
         "c": ""
        },
        {
         "k": "From $(-1, 6)$, going $4$ right at slope $\\tfrac34$ climbs $3$, to the point $(3, 9)$."
        }
       ],
       "ans": "$k = 9$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The line $2x + ky = 10$ has slope $-\\dfrac{4}{7}$. Find $k$.",
       "sol": [
        {
         "p": "The unknown is a coefficient, so solve for $y$ and match the number in front of $x$."
        },
        {
         "w": "$ky = -2x + 10$, so $y = -\\dfrac{2}{k}x + \\dfrac{10}{k}$",
         "r": "Solve for $y$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\tfrac{2}{k}$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$-\\dfrac{2}{k} = -\\dfrac{4}{7}$",
         "r": "Set the slope equal to the one given.",
         "m": "M1"
        },
        {
         "w": "$4k = 14$, so $k = \\dfrac{7}{2}$",
         "r": "Cross multiply, then divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$\\tfrac{2}{k} = \\tfrac47$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "k": "With $k = 3.5$ the line is $y = -\\tfrac47 x + \\tfrac{20}{7}$, so the slope is right."
        }
       ],
       "ans": "$k = \\dfrac{7}{2}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Do $(0, 2)$, $(4, 5)$ and $(12, 11)$ lie on one line? Explain.",
       "sol": [
        {
         "p": "Points on one line must give the same slope between any two of them."
        },
        {
         "w": "$\\dfrac{5 - 2}{4 - 0} = \\dfrac{3}{4}$ and $\\dfrac{11 - 5}{12 - 4} = \\dfrac{6}{8} = \\dfrac{3}{4}$",
         "r": "Find the slope of each of the two pieces.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the pairs $(0, 2), (4, 5)$ and $(4, 5), (12, 11)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Yes",
         "r": "Note that the slopes are equal and the middle point is shared.",
         "m": "R1",
         "rules": [
          [
           "Points on one line",
           "equal slopes through a shared point put all the points on one line",
           "the shared point is $(4, 5)$"
          ]
         ],
         "y": "Leaving the shared point with the same steepness, both pieces follow the same path."
        },
        {
         "f": "[[plot 0 14 0 13 | grid | line 0.75,2 | dots 0,2 4,5 12,11]]",
         "c": ""
        },
        {
         "k": "The line $y = \\tfrac34 x + 2$ gives $2$, $5$ and $11$ at $x = 0$, $4$ and $12$."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Graphing lines from slope and a point",
   "skills": "2.06, 2.07",
   "topic": "Slope and graphs",
   "uses": [
    4
   ],
   "goal": "Graph lines in slope-intercept form, $y = mx + b$, and in point-slope form, $y - y_1 = m(x - x_1)$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you start to graph $y = -\\dfrac{2}{3}x + 4$?",
     "opts": [
      {
       "t": "Plot $(-2, 3)$",
       "fb": "The slope is not a point.",
       "ok": false,
       "y": "Plotted the two parts of the slope as a point."
      },
      {
       "t": "Plot $(4, 0)$",
       "fb": "The $4$ is the value of $y$ when $x = 0$.",
       "ok": false,
       "y": "Put the intercept on the $x$-axis."
      },
      {
       "t": "Plot $\\left(0, -\\tfrac23\\right)$",
       "fb": "$-\\tfrac23$ is the slope, not the intercept.",
       "ok": false,
       "y": "Used the slope as the intercept."
      },
      {
       "t": "Plot $(0, 4)$",
       "fb": "This is the $y$-intercept. Then use the slope to find another point.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "In $y = mx + b$ one number is a ready-made point and the other is a direction. Start with the point."
      },
      {
       "f": "[[plot -3 8 -2 6 | grid | line -0.667,4 | pt 0,4 nw (0, 4) | slope 0,4 3,2]]",
       "c": "Start at (0, 4), then go 3 right and 2 down."
      },
      {
       "w": "The $y$-intercept is $4$, so plot $(0, 4)$",
       "r": "Plot the point on the $y$-axis first.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\tfrac23$ and $b = 4$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "Go right $3$ and down $2$ to $(3, 2)$",
       "r": "Use the slope, rise over run, to step to a second point."
      },
      {
       "w": "Draw the line through $(0, 4)$ and $(3, 2)$",
       "r": "Join the two points, which fix the line."
      },
      {
       "k": "The second point fits: $-\\tfrac23(3) + 4 = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point and slope do you read from $y + 2 = 5(x - 3)$?",
     "opts": [
      {
       "t": "$(3, -2)$ and slope $5$",
       "fb": "$y + 2 = y - (-2)$, so $y_1 = -2$.",
       "ok": true
      },
      {
       "t": "$(-3, 2)$ and slope $5$",
       "fb": "The signs change: $x - 3$ gives $x_1 = 3$.",
       "ok": false,
       "y": "Flipped both signs of the point."
      },
      {
       "t": "$(3, -2)$ and slope $-5$",
       "fb": "The slope is the number in front of the bracket, $5$.",
       "ok": false,
       "y": "Put a minus sign on the slope that is not there."
      },
      {
       "t": "$(3, 2)$ and slope $5$",
       "fb": "$y + 2$ means $y_1 = -2$.",
       "ok": false,
       "y": "Missed that $y + 2$ means $y - (-2)$."
      }
     ],
     "sol": [
      {
       "p": "Match the equation with point-slope form, where both coordinates appear after a minus sign."
      },
      {
       "f": "[[plot -1 7 -7 6 | grid | line 5,-17 | pt 3,-2 e (3, −2)]]",
       "c": ""
      },
      {
       "w": "$y - (-2) = 5(x - 3)$",
       "r": "Rewrite $y + 2$ as a subtraction.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 5$, $x_1 = 3$ and $y_1 = -2$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "Point $(3, -2)$, slope $5$",
       "r": "Read the values."
      },
      {
       "k": "At $x = 3$ and $y = -2$ both sides are $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs a line with slope $-\\dfrac{1}{4}$ by going down $1$ and **left** $4$ from a point. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "The line would go up from left to right.",
       "ok": false,
       "y": "Did not notice that two negative moves make a positive slope."
      },
      {
       "t": "Going down and left gives a positive slope",
       "fb": "$\\dfrac{-1}{-4} = \\dfrac14$. Go down $1$ and right $4$ instead.",
       "ok": true
      },
      {
       "t": "They should go down $4$ and right $1$",
       "fb": "That gives a slope of $-4$.",
       "ok": false,
       "y": "Swapped which number is the rise and which is the run."
      },
      {
       "t": "They should start at $(0, 0)$",
       "fb": "You can start at any known point on the line.",
       "ok": false,
       "y": "Thought a slope move must begin at the origin."
      }
     ],
     "sol": [
      {
       "p": "A slope is one fraction, so test what sign you get when both moves are negative."
      },
      {
       "f": "[[plot -6 6 -4 4 | grid | line -0.25,0 | dash 0.25,0 | pt 0,0 se | pt -4,-1 s | pt 4,-1 s]]",
       "c": "Down 1 and left 4 leads to the dashed line, with a positive slope. Down 1 and right 4 stays on the solid line."
      },
      {
       "w": "$-\\dfrac{1}{4} = \\dfrac{-1}{4}$",
       "r": "Put the minus on the rise: down $1$ and right $4$.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise $= -1$ and run $= 4$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$-\\dfrac{1}{4} = \\dfrac{1}{-4}$",
       "r": "Put the minus on the run instead: up $1$ and left $4$ also works."
      },
      {
       "k": "The student's move gives $\\tfrac{-1}{-4} = +\\tfrac14$, a line that rises."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Slope-intercept form",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Graph $y = \\dfrac{3}{2}x - 5$.",
       "sol": [
        {
         "p": "The equation hands over one point, the intercept, and a direction, the slope."
        },
        {
         "w": "Plot $(0, -5)$. Go right $2$ and up $3$ to $(2, -2)$.",
         "r": "Start at the $y$-intercept and use the slope $\\tfrac32$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac32$ and $b = -5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | line 1.5,-5 | slope 0,-5 2,-2 | pt 0,-5 w (0, −5) | pt 2,-2 nw (2, −2)]]",
         "r": "Draw a straight line through both points.",
         "m": "A1"
        },
        {
         "k": "At $x = 4$ the equation gives $6 - 5 = 1$, and the line passes through $(4, 1)$."
        }
       ],
       "ans": "A line through $(0, -5)$ and $(2, -2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation of this line in slope-intercept form.\n\n[[plot -8 8 -6 6 | grid | line -0.5,3]]",
       "sol": [
        {
         "p": "Read the two things the equation needs: where the line crosses the $y$-axis and how steeply."
        },
        {
         "w": "The line crosses the $y$-axis at $3$, so the $y$-intercept is $3$",
         "r": "Read the crossing point.",
         "m": "A1"
        },
        {
         "w": "From $(0, 3)$ to $(2, 2)$: slope $= \\dfrac{-1}{2}$, so $y = -\\dfrac{1}{2}x + 3$",
         "r": "Count: down $1$ for each $2$ to the right.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $-\\tfrac12$ and intercept $3$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $x = 6$ the equation gives $0$, and the line does cross the $x$-axis at $6$."
        }
       ],
       "ans": "$y = -\\dfrac{1}{2}x + 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Point-slope form",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Graph $y - 1 = -2(x + 3)$.",
       "sol": [
        {
         "p": "The equation is already in point-slope form, so it names a point and a slope."
        },
        {
         "w": "Plot $(-3, 1)$. Go right $1$ and down $2$ to $(-2, -1)$.",
         "r": "Read the point and the slope from the equation.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -2$, $x_1 = -3$ and $y_1 = 1$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | line -2,-5 | pt -3,1 e (−3, 1) | pt -2,-1 e (−2, −1)]]",
         "r": "Draw a straight line through both points.",
         "m": "A1"
        },
        {
         "k": "Both points fit: $-2(-3 + 3) + 1 = 1$ and $-2(-2 + 3) + 1 = -1$."
        }
       ],
       "ans": "A line through $(-3, 1)$ and $(-2, -1)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation from part (a) in slope-intercept form.",
       "sol": [
        {
         "p": "Slope-intercept form has $y$ alone, so remove the bracket and then the $-1$."
        },
        {
         "w": "$y - 1 = -2x - 6$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies $x + 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = -2x - 5$",
         "r": "Add $1$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$ and $b = -5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The point $(-3, 1)$ still fits: $-2(-3) - 5 = 1$."
        }
       ],
       "ans": "$y = -2x - 5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write an equation of the line through $(4, -7)$ with slope $\\dfrac{1}{3}$ in point-slope form.",
       "sol": [
        {
         "p": "A point and a slope are exactly what point-slope form asks for."
        },
        {
         "w": "$y - y_1 = m(x - x_1)$ with $m = \\dfrac{1}{3}$, $x_1 = 4$ and $y_1 = -7$",
         "r": "Write the form and match the numbers.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = \\tfrac13$ through $(4, -7)$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y + 7 = \\dfrac{1}{3}(x - 4)$",
         "r": "Change $y - (-7)$ to $y + 7$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 10 -11 2 | grid | line 0.333,-8.333 | pt 4,-7 nw (4, −7)]]",
         "c": ""
        },
        {
         "k": "At $x = 4$ the right side is $0$, so $y = -7$, the given point."
        }
       ],
       "ans": "$y + 7 = \\dfrac{1}{3}(x - 4)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r2-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Filling a pool",
     "stem": "A pool already holds some water. A pump adds water at a steady rate. After $3$ hours there are $34$ m$^3$ in the pool, and after $8$ hours there are $64$ m$^3$.\n\n[[plot 0 16 0 120 | dots 3,34 8,64 | xl time t (hours) | yl volume V (m³)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the rate, in m$^3$ per hour.",
       "sol": [
        {
         "p": "A steady rate is a slope. Here the two points are (time, volume)."
        },
        {
         "w": "Rate $= \\dfrac{64 - 34}{8 - 3}$",
         "r": "Divide the change in volume by the change in time.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(3, 34)$ and $(8, 64)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Rate $= \\dfrac{30}{5} = 6$ m$^3$ per hour",
         "r": "Work out both differences.",
         "m": "A1"
        },
        {
         "k": "Five hours at $6$ m$^3$ each adds $30$ m$^3$, taking $34$ to $64$."
        }
       ],
       "ans": "$6$ m$^3$ per hour"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the volume, $V$, after $t$ hours in slope-intercept form.",
       "sol": [
        {
         "p": "The rate from part (a) is the slope. One data point then fixes the starting volume."
        },
        {
         "h": "Method 1: Point-slope form"
        },
        {
         "w": "$V - 34 = 6(t - 3)$",
         "r": "Use the point $(3, 34)$ and the slope $6$.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$t$ and $V$ take the places of $x$ and $y$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$V - 34 = 6t - 18$",
         "r": "Expand the bracket.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$6$ multiplies $t - 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$V = 6t + 16$",
         "r": "Add $34$ to both sides.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the intercept"
        },
        {
         "f": "[[plot 0 16 0 120 | dots 3,34 8,64 | line 6,16 | pt 0,16 se (0, b) | xl time t (hours) | yl volume V (m³)]]",
         "c": "Let $b$ be the volume at the start, where the line meets the $V$-axis."
        },
        {
         "w": "$V = 6t + b$, so $34 = 6(3) + b$",
         "r": "Put in the point $(3, 34)$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $6$ and intercept $b$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$b = 34 - 18 = 16$",
         "r": "Subtract $18$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$V = 6t + 16$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The other data point fits: $6(8) + 16 = 64$."
        }
       ],
       "ans": "$V = 6t + 16$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Explain the meaning of the $V$-intercept, and find when the pool holds $100$ m$^3$.",
       "sol": [
        {
         "p": "The $V$-intercept is the moment $t = 0$. For the second question the volume is given and time is wanted."
        },
        {
         "w": "The pool held $16$ m$^3$ when the pump started",
         "r": "Read the value of $V$ at $t = 0$.",
         "m": "R1"
        },
        {
         "w": "$6t + 16 = 100$",
         "r": "Set $V$ equal to $100$.",
         "m": "M1"
        },
        {
         "w": "$6t = 84$, so $t = 14$ hours",
         "r": "Subtract $16$, then divide by $6$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$V = 6t + 16$, with $V = 100$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot 0 16 0 120 | fn 6x+16 | pt 0,16 se (0, 16) | pt 14,100 nw (14, 100) | xl time t (hours) | yl volume V (m³)]]",
         "c": ""
        },
        {
         "k": "From $64$ m$^3$ at $8$ hours, six more hours add $36$ m$^3$, giving $100$ at $14$ hours."
        }
       ],
       "ans": "$16$ m$^3$ at the start; after $14$ hours"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Lines in standard form",
   "skills": "2.08",
   "topic": "Slope and graphs",
   "uses": [
    4,
    5
   ],
   "goal": "Graph $Ax + By = C$ with its intercepts, or by changing it to slope-intercept form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you find the $x$-intercept of $4x - 3y = 24$?",
     "opts": [
      {
       "t": "Read the number in front of $x$",
       "fb": "The $4$ is not an intercept.",
       "ok": false,
       "y": "Read a coefficient as if it were an intercept."
      },
      {
       "t": "Put $x = 0$ and solve for $y$",
       "fb": "This gives the $y$-intercept.",
       "ok": false,
       "y": "Found where the line meets the $y$-axis instead."
      },
      {
       "t": "Put $x = 24$",
       "fb": "$24$ is the constant, not a coordinate.",
       "ok": false,
       "y": "Used the constant as a value of $x$."
      },
      {
       "t": "Put $y = 0$ and solve for $x$",
       "fb": "Every point on the $x$-axis has $y = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An $x$-intercept lies on the $x$-axis, so ask what is special about $y$ there."
      },
      {
       "f": "[[plot -3 9 -10 3 | grid | line 1.333,-8 | pt 6,0 nw (6, 0)]]",
       "c": "On the x-axis, y = 0."
      },
      {
       "w": "$4x - 3(0) = 24$",
       "r": "Put $y = 0$.",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $x$-axis $y = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$x = 6$, so the $x$-intercept is $(6, 0)$",
       "r": "Divide both sides by $4$."
      },
      {
       "k": "The point $(6, 0)$ is on the $x$-axis and satisfies the line, since four sixes make $24$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want to write $6x + 2y = 10$ in slope-intercept form. Which first step is correct?",
     "opts": [
      {
       "t": "Put $x = 0$",
       "fb": "This finds the $y$-intercept, not the whole equation.",
       "ok": false,
       "y": "Found one point only, instead of changing the form."
      },
      {
       "t": "Subtract $6x$ from both sides",
       "fb": "This leaves $2y$ alone on the left.",
       "ok": true
      },
      {
       "t": "Add $6x$ to both sides",
       "fb": "This gives $12x + 2y$, which does not isolate $y$.",
       "ok": false,
       "y": "Added a term that was already positive, so it did not leave the left side."
      },
      {
       "t": "Divide only the $2y$ by $2$",
       "fb": "Every term must be divided.",
       "ok": false,
       "y": "Divided one term by $2$ and left the other two."
      }
     ],
     "sol": [
      {
       "p": "Slope-intercept form has $y$ alone, so first remove whatever is added to the $y$-term."
      },
      {
       "w": "$2y = -6x + 10$",
       "r": "Subtract $6x$ from both sides."
      },
      {
       "w": "$y = -3x + 5$",
       "r": "Divide every term by $2$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -3$ and $b = 5$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "Take the pair with $x = 1$, which makes $y = 2$. It satisfies $6x + 2y = 10$ too."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What does the graph of $x = -3$ look like?",
     "opts": [
      {
       "t": "A vertical line through $(-3, 0)$",
       "fb": "Every point has the $x$-coordinate $-3$.",
       "ok": true
      },
      {
       "t": "A single point",
       "fb": "$y$ can be any number.",
       "ok": false,
       "y": "Thought that one letter gives one point only."
      },
      {
       "t": "A horizontal line through $(0, -3)$",
       "fb": "This is $y = -3$.",
       "ok": false,
       "y": "Swapped the two axes: fixing $y$ gives a flat line."
      },
      {
       "t": "A line with slope $-3$",
       "fb": "There is no $y$ in the equation, so the slope is undefined.",
       "ok": false,
       "y": "Read the number as a slope."
      }
     ],
     "sol": [
      {
       "p": "The equation says nothing about $y$. List a few points that obey it and see where they lie."
      },
      {
       "f": "[[plot -6 3 -4 4 | grid | vl -3 | pt -3,0 ne (−3, 0)]]",
       "c": ""
      },
      {
       "w": "$(-3, 0)$, $(-3, 2)$ and $(-3, -5)$ all satisfy $x = -3$",
       "r": "Choose any $y$, since only $x$ is fixed."
      },
      {
       "w": "These points make a vertical line",
       "r": "Join them.",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "$c = -3$"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "The point $(-3, 100)$ is on it, and $(0, -3)$ is not."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph with intercepts",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the intercepts of $3x + 4y = 12$ and draw the graph.",
       "sol": [
        {
         "p": "With both letters on one side, each intercept takes one step: make the other letter zero."
        },
        {
         "w": "$y = 0$: $\\; 3x = 12$, so $x = 4$",
         "r": "Find the $x$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis $y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 0$: $\\; 4y = 12$, so $y = 3$",
         "r": "Find the $y$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "[[plot -3 7 -3 5 | grid | line -0.75,3 | pt 4,0 ne (4, 0) | pt 0,3 ne (0, 3)]]",
         "r": "Draw the line through the two intercepts.",
         "m": "A1"
        },
        {
         "k": "The point halfway between, $(2, 1.5)$, fits: $3(2) + 4(1.5) = 12$."
        }
       ],
       "ans": "$(4, 0)$ and $(0, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $5x - y = 7$ in slope-intercept form.",
       "sol": [
        {
         "p": "Get $y$ alone. It has a minus sign, so one more move is needed at the end."
        },
        {
         "w": "$-y = -5x + 7$",
         "r": "Subtract $5x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = 5x - 7$",
         "r": "Multiply every term by $-1$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 5$ and $b = -7$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The pair $(2, 3)$ lies on $y = 5x - 7$, and it satisfies the first equation: $10 - 3 = 7$."
        }
       ],
       "ans": "$y = 5x - 7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r2-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Both ways",
     "stem": "A line has the equation $2x - 5y = -10$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write it in slope-intercept form and state its slope.",
       "sol": [
        {
         "p": "The slope shows once $y$ is alone, so solve for $y$ and watch the negative coefficient."
        },
        {
         "w": "$-5y = -2x - 10$",
         "r": "Subtract $2x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{2}{5}x + 2$, with slope $\\dfrac{2}{5}$",
         "r": "Divide every term by $-5$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac25$ and $b = 2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "The point $(5, 4)$ from the new form also works in $2x - 5y = -10$."
        }
       ],
       "ans": "$y = \\dfrac{2}{5}x + 2$, slope $\\dfrac{2}{5}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find both intercepts.",
       "sol": [
        {
         "p": "Intercepts come fastest from the original equation, one letter at a time."
        },
        {
         "w": "$y = 0$: $\\; 2x = -10$, so $(-5, 0)$",
         "r": "Put $y = 0$ into the original equation.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis $y = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$x = 0$: $\\; -5y = -10$, so $(0, 2)$",
         "r": "Put $x = 0$ into the original equation.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "f": "[[plot -8 4 -3 5 | grid | line 0.4,2 | pt -5,0 nw (−5, 0) | pt 0,2 nw (0, 2)]]",
         "c": ""
        },
        {
         "k": "The slope between them is $\\tfrac{2 - 0}{0 - (-5)} = \\tfrac25$, matching part (a)."
        }
       ],
       "ans": "$(-5, 0)$ and $(0, 2)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Write $y = \\dfrac{3}{4}x - 2$ in the form $Ax + By = C$ with whole numbers and $A > 0$.",
       "sol": [
        {
         "p": "The target form has whole numbers and both letters on the left, so clear the fraction first."
        },
        {
         "w": "$4y = 3x - 8$",
         "r": "Multiply every term by $4$ to clear the fraction.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "every term is multiplied by $4$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$-3x + 4y = -8$",
         "r": "Subtract $3x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$3x - 4y = 8$",
         "r": "Multiply every term by $-1$, so that $A$ is positive.",
         "m": "A1",
         "rules": [
          [
           "Standard form of a line",
           "$Ax + By = C$",
           "$A = 3$, $B = -4$ and $C = 8$"
          ]
         ],
         "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
        },
        {
         "k": "The point $(4, 1)$ is on the first line, and $3(4) - 4(1) = 8$."
        }
       ],
       "ans": "$3x - 4y = 8$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r2-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "The area between lines",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The line $3x + 2y = 18$ and the axes make a triangle. Find its area.",
       "sol": [
        {
         "p": "The axes meet at a right angle, so the two intercepts give the base and height of the triangle."
        },
        {
         "f": "[[plot -2 9 -2 11 | grid | tri 0,0 6,0 0,9 | line -1.5,9 | pt 6,0 ne (6, 0) | pt 0,9 ne (0, 9)]]",
         "c": "The line meets the axes to make a right triangle."
        },
        {
         "w": "$(6, 0)$ and $(0, 9)$",
         "r": "Put $y = 0$, then $x = 0$, to find the intercepts.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "one letter is $0$ on each axis"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "Base $6$ and height $9$",
         "r": "Read the lengths along the axes.",
         "m": "A1"
        },
        {
         "w": "Area $= \\dfrac{1}{2}(6)(9) = 27$ square units",
         "r": "Take half of base times height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 6$ and $h = 9$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "The rectangle $6$ by $9$ has area $54$, and the triangle is half of it."
        }
       ],
       "ans": "$27$ square units"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the area enclosed by $x = 2$, $y = -1$ and $x + y = 7$.",
       "sol": [
        {
         "p": "Three lines make three corners. Two of the lines are upright and flat, so there is a right angle."
        },
        {
         "f": "[[plot -1 10 -3 7 | grid | tri 2,-1 8,-1 2,5 | vl 2 | line 0,-1 | line -1,7 | pt 2,-1 sw (2, −1) | pt 8,-1 ne (8, −1) | pt 2,5 ne (2, 5)]]",
         "c": ""
        },
        {
         "w": "$x = 2$ and $y = -1$ meet at $(2, -1)$",
         "r": "Find the corner with the right angle.",
         "m": "A1",
         "rules": [
          [
           "Vertical and horizontal lines",
           "$x = c$ is vertical, and $y = c$ is horizontal",
           "$x = 2$ is vertical and $y = -1$ is horizontal"
          ]
         ],
         "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
        },
        {
         "w": "$x = 2$: $\\; y = 5$, so $(2, 5)$",
         "r": "Put $x = 2$ into $x + y = 7$.",
         "m": "A1"
        },
        {
         "w": "$y = -1$: $\\; x = 8$, so $(8, -1)$",
         "r": "Put $y = -1$ into $x + y = 7$.",
         "m": "A1"
        },
        {
         "w": "Area $= \\dfrac{1}{2}(8 - 2)(5 - (-1)) = \\dfrac{1}{2}(6)(6) = 18$ square units",
         "r": "Use the two sides at the right angle as base and height.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 6$ and $h = 6$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "The sloped side runs $6$ across and $6$ down, half of a $6$ by $6$ square."
        }
       ],
       "ans": "$18$ square units"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The line $3x + 2y = c$ and the axes make a triangle with area $12$, where $c > 0$. Find $c$.",
       "sol": [
        {
         "p": "Write both intercepts with $c$, then set the triangle's area equal to $12$."
        },
        {
         "w": "$\\dfrac{1}{2} \\cdot \\dfrac{c}{3} \\cdot \\dfrac{c}{2} = 12$, so $c^2 = 144$",
         "r": "Use the intercepts $\\tfrac{c}{3}$ and $\\tfrac{c}{2}$ as base and height.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = \\tfrac{c}{3}$ and $h = \\tfrac{c}{2}$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$c = 12$",
         "r": "Take the positive square root, because $c > 0$.",
         "m": "A1",
         "rules": [
          [
           "Solving with even powers",
           "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
           "$n = 2$ and $k = 144$"
          ]
         ],
         "y": "An even power removes the sign, so a positive and a negative number both give $k$."
        },
        {
         "k": "With $c = 12$ the intercepts are $4$ and $6$, and half of $4 \\times 6$ is $12$."
        }
       ],
       "ans": "$c = 12$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Writing the equation of a line",
   "skills": "2.01, 2.05, 2.07",
   "topic": "Equations of lines",
   "uses": [
    5,
    6
   ],
   "goal": "Find the equation of a line from a slope and a point, from two points, or from a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know two points on a line. What do you find first?",
     "opts": [
      {
       "t": "The slope",
       "fb": "Every form that you need uses the slope and a point.",
       "ok": true
      },
      {
       "t": "The $y$-intercept",
       "fb": "You can find it after you know the slope.",
       "ok": false,
       "y": "Started with the intercept, which needs the slope first."
      },
      {
       "t": "The $x$-intercept",
       "fb": "It is not needed to write the equation.",
       "ok": false,
       "y": "Looked for a crossing point that the equation does not require."
      },
      {
       "t": "The distance between the points",
       "fb": "Distance does not give the direction of the line.",
       "ok": false,
       "y": "Found a length, which says nothing about direction."
      }
     ],
     "sol": [
      {
       "p": "Think about what every line equation needs besides a point."
      },
      {
       "f": "[[plot 0 8 0 8 | grid | noxt | noyt | fn x/2+2 | guide 2,3 6,3 | guide 6,3 6,5 | tag 4,3 s run | tag 6,4 e rise | pt 2,3 nw (x₁, y₁) | pt 6,5 nw (x₂, y₂) | tag 7.4,6.4 nw slope m]]",
       "c": "Let $m$ be the slope. It is the rise over the run."
      },
      {
       "w": "Slope $= \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "r": "Use both points to find the slope.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the two known points"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y - y_1 = m(x - x_1)$",
       "r": "Then use that slope with either point.",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "either known point can be $(x_1, y_1)$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "With one point and no slope, many lines would still fit."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is a line with slope $4$ through $(0, -9)$?",
     "opts": [
      {
       "t": "$y = 4(x - 9)$",
       "fb": "At $x = 0$ this gives $-36$.",
       "ok": false,
       "y": "Put the $9$ inside the bracket, where it moves the line sideways."
      },
      {
       "t": "$y = 4x - 9$",
       "fb": "$(0, -9)$ is the $y$-intercept, so $b = -9$.",
       "ok": true
      },
      {
       "t": "$y = 4x + 9$",
       "fb": "The intercept is $-9$.",
       "ok": false,
       "y": "Gave the intercept the wrong sign."
      },
      {
       "t": "$y = -9x + 4$",
       "fb": "The slope and the intercept are swapped.",
       "ok": false,
       "y": "Swapped the slope with the intercept."
      }
     ],
     "sol": [
      {
       "p": "The given point has $x = 0$. That tells you which number in $y = mx + b$ it is."
      },
      {
       "f": "[[plot -3 5 -13 5 | grid | line 4,-9 | pt 0,-9 e (0, −9)]]",
       "c": ""
      },
      {
       "w": "Slope $4$ and $y$-intercept $-9$",
       "r": "Read the two numbers from the question."
      },
      {
       "w": "$y = 4x - 9$",
       "r": "Put them into the form.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 4$ and $b = -9$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 0$: $y = -9$. At $x = 1$: $y = -5$, which is $4$ higher."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line has slope $2$ and passes through $(5, 3)$. A student writes $y = 2x + 3$. What is wrong?",
     "opts": [
      {
       "t": "The $3$ is the height at $x = 5$, not at $x = 0$",
       "fb": "$b$ must be the $y$-intercept.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 5$ this gives $13$, not $3$.",
       "ok": false,
       "y": "Accepted the equation without testing the point $(5, 3)$."
      },
      {
       "t": "It should be $y = 5x + 3$",
       "fb": "$5$ is an $x$-coordinate, not the slope.",
       "ok": false,
       "y": "Used an $x$-coordinate as the slope."
      },
      {
       "t": "The slope should be $3$",
       "fb": "The slope is given as $2$.",
       "ok": false,
       "y": "Thought the given slope was wrong."
      }
     ],
     "sol": [
      {
       "p": "Test the student's equation at the given point, then ask which point has height $3$ in it."
      },
      {
       "f": "[[plot -2 8 -8 6 | grid | line 2,-7 | pt 5,3 e (5, 3) | pt 0,-7 e (0, b)]]",
       "c": "Let $b$ be the $y$-intercept, the height where the line crosses the $y$-axis."
      },
      {
       "w": "$3 = 2(5) + b$",
       "r": "Put in the point to find $b$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$b = 3 - 10 = -7$",
       "r": "Subtract $10$ from both sides."
      },
      {
       "w": "$y = 2x - 7$",
       "r": "Write the equation."
      },
      {
       "k": "At $x = 5$ the corrected equation gives $3$, while the student's gives $13$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Slope and a point",
     "stem": "Write each equation in slope-intercept form.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Slope $-3$, through $(2, 4)$",
       "sol": [
        {
         "p": "One point and a slope: either find the intercept, or go straight to point-slope form."
        },
        {
         "h": "Method 1: Find the intercept"
        },
        {
         "f": "[[plot -2 6 -4 11 | grid | line -3,10 | pt 2,4 ne (2, 4) | pt 0,10 ne (0, b)]]",
         "c": "Let $b$ be the $y$-intercept, where the line crosses the $y$-axis."
        },
        {
         "w": "$4 = -3(2) + b$",
         "r": "Put the slope and the point into $y = mx + b$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -3$ at $(2, 4)$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$b = 10$, so $y = -3x + 10$",
         "r": "Add $6$ to both sides.",
         "m": "A1"
        },
        {
         "h": "Method 2: Point-slope form"
        },
        {
         "w": "$y - 4 = -3(x - 2)$",
         "r": "Put the values into $y - y_1 = m(x - x_1)$.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -3$, $x_1 = 2$ and $y_1 = 4$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y = -3x + 6 + 4 = -3x + 10$",
         "r": "Expand, then add $4$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-3$ multiplies $x - 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "h": "Then"
        },
        {
         "k": "At $x = 2$ the equation gives $-6 + 10 = 4$."
        }
       ],
       "ans": "$y = -3x + 10$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Through $(1, -2)$ and $(5, 10)$",
       "sol": [
        {
         "p": "Two points and no slope, so the slope comes first. Then one point fixes the intercept."
        },
        {
         "w": "Slope $= \\dfrac{10 - (-2)}{5 - 1} = \\dfrac{12}{4} = 3$",
         "r": "Find the slope.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(1, -2)$ and $(5, 10)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "f": "[[plot -2 7 -6 12 | grid | line 3,-5 | pt 1,-2 e (1, −2) | pt 5,10 w (5, 10) | pt 0,-5 w (0, b)]]",
         "c": "Let $b$ be the $y$-intercept, where the line crosses the $y$-axis."
        },
        {
         "w": "$-2 = 3(1) + b$, so $b = -5$",
         "r": "Put in the point $(1, -2)$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 3$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y = 3x - 5$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "The point not used fits too: $3(5) - 5 = 10$."
        }
       ],
       "ans": "$y = 3x - 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r2-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Three forms",
     "stem": "A line passes through $(-4, 7)$ and $(2, -5)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its slope.",
       "sol": [
        {
         "p": "Subtract the coordinates of the two points in the same order."
        },
        {
         "f": "[[plot -7 6 -7 9 | grid | line -2,-1 | slope -4,7 2,-5 | pt -4,7 w (−4, 7) | pt 2,-5 e (2, −5)]]",
         "c": ""
        },
        {
         "w": "Slope $= \\dfrac{-5 - 7}{2 - (-4)}$",
         "r": "Put both points into the fraction.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(-4, 7)$ and $(2, -5)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Slope $= \\dfrac{-12}{6} = -2$",
         "r": "Work out the top and the bottom.",
         "m": "A1"
        },
        {
         "k": "From $(-4, 7)$, $6$ steps right at $-2$ each drop $12$, landing on $-5$."
        }
       ],
       "ans": "$-2$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write an equation in point-slope form.",
       "sol": [
        {
         "p": "Point-slope form needs only the slope just found and one of the two points."
        },
        {
         "w": "$y - 7 = -2(x + 4)$",
         "r": "Use the point $(-4, 7)$. With the other point it is $y + 5 = -2(x - 2)$.",
         "m": "A1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -2$, $x_1 = -4$ and $y_1 = 7$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "k": "The other point fits: at $x = 2$, $-2(6) = -12$ and $-5 - 7 = -12$."
        }
       ],
       "ans": "$y - 7 = -2(x + 4)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write it in slope-intercept form as a function, $f(x)$.",
       "sol": [
        {
         "p": "$f(x)$ is just a name for $y$, so solve the point-slope equation for $y$."
        },
        {
         "w": "$y - 7 = -2x - 8$",
         "r": "Expand the bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies $x + 4$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$f(x) = -2x - 1$",
         "r": "Add $7$ to both sides and write $f(x)$ for $y$.",
         "m": "A1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(x)$ replaces $y$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "k": "$f(-4) = 7$ and $f(2) = -5$, the two given points."
        }
       ],
       "ans": "$f(x) = -2x - 1$"
      },
      {
       "label": "d",
       "marks": 2,
       "text": "Is $(50, -101)$ on this line?",
       "sol": [
        {
         "p": "A point is on the line only if its $x$ gives exactly its $y$."
        },
        {
         "w": "$f(50) = -2(50) - 1$",
         "r": "Put $x = 50$ into the function.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "test $(50, -101)$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$f(50) = -101$, so yes",
         "r": "Compare with the $y$-coordinate.",
         "m": "A1"
        },
        {
         "k": "From $(2, -5)$, going $48$ right at $-2$ each drops $96$, to $-101$."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 7
    },
    {
     "id": "r2-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A linear model",
     "stem": "Water boils at $100^\\circ$C at sea level and at $95^\\circ$C at a height of $1500$ m. Suppose the boiling point, $B$, is a linear function of the height, $h$ meters.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $B$ as a function of $h$.",
       "sol": [
        {
         "p": "A linear model is a line. The two facts are two points, and sea level is height zero."
        },
        {
         "w": "$m = \\dfrac{95 - 100}{1500 - 0} = -\\dfrac{1}{300}$",
         "r": "Find the slope from $(0, 100)$ and $(1500, 95)$.",
         "m": "M1A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the points $(0, 100)$ and $(1500, 95)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$B(h) = -\\dfrac{1}{300}h + 100$",
         "r": "Use $100$ as the intercept, because $h = 0$ at sea level.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\tfrac{1}{300}$ and $b = 100$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "$B(1500) = -5 + 100 = 95$, the second fact."
        }
       ],
       "ans": "$B(h) = -\\dfrac{1}{300}h + 100$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Predict the boiling point at the top of Doi Inthanon, $2565$ m high.",
       "sol": [
        {
         "p": "The height is given, so this is a substitution into the model."
        },
        {
         "w": "$B(2565) = -\\dfrac{2565}{300} + 100$",
         "r": "Put in $h = 2565$.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the input is $2565$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$B = 91.5$ $(91.45)$, so about $91.5^\\circ$C",
         "r": "Divide, then subtract from $100$.",
         "m": "A1"
        },
        {
         "k": "Each $300$ m takes off one degree, and $2565$ m is a little over $8.5$ lots of $300$."
        }
       ],
       "ans": "About $91.5^\\circ$C"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A climber finds that water boils at $88^\\circ$C. Estimate the height.",
       "sol": [
        {
         "p": "Now the boiling point is known and the height is wanted, so set the model equal to it."
        },
        {
         "w": "$-\\dfrac{1}{300}h + 100 = 88$",
         "r": "Set $B$ equal to $88$.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac{1}{300}h = -12$",
         "r": "Subtract $100$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$h = 3600$ m",
         "r": "Multiply both sides by $-300$.",
         "m": "A1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "both sides are multiplied by $-300$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "f": "[[plot 0 4000 80 102 | fn 100-x/300 | pt 1500,95 ne (1500, 95) | pt 3600,88 sw (3600, 88) | xl height h (m) | yl boiling point (°C)]]",
         "c": ""
        },
        {
         "k": "The drop is $12$ degrees, at $300$ m each, and $12 \\times 300 = 3600$ m."
        }
       ],
       "ans": "$3600$ m"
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
   "title": "Parallel and perpendicular lines",
   "skills": "2.11, 2.12, 2.13, 2.14",
   "topic": "Equations of lines",
   "uses": [
    7
   ],
   "goal": "Use slopes to recognize parallel and perpendicular lines and to write their equations.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line has slope $\\dfrac{2}{5}$. What is the slope of a line perpendicular to it?",
     "opts": [
      {
       "t": "$-\\dfrac{2}{5}$",
       "fb": "The fraction must be turned upside down too.",
       "ok": false,
       "y": "Changed the sign but did not flip the fraction."
      },
      {
       "t": "$\\dfrac{2}{5}$",
       "fb": "This is the slope of a parallel line.",
       "ok": false,
       "y": "Gave the slope of a parallel line."
      },
      {
       "t": "$\\dfrac{5}{2}$",
       "fb": "The sign must change too.",
       "ok": false,
       "y": "Flipped the fraction but kept the sign."
      },
      {
       "t": "$-\\dfrac{5}{2}$",
       "fb": "Turn the fraction upside down and change the sign.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Perpendicular slopes are linked by two changes. Find the number that makes the product right."
      },
      {
       "f": "[[plot -6 6 -5 5 | grid | line 0.4,0 | dash -2.5,0]]",
       "c": "The lines meet at a right angle."
      },
      {
       "w": "$\\dfrac{2}{5} \\times \\left(-\\dfrac{5}{2}\\right) = -1$",
       "r": "Flip the fraction, change its sign, and multiply to test.",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac25$, so $m_2 = -\\tfrac52$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "The first line goes $5$ right and $2$ up. Turned a quarter turn, that is $2$ right and $5$ down."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p8-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How are $y = 3x + 1$ and $6x - 2y = 7$ related?",
     "opts": [
      {
       "t": "Parallel",
       "fb": "Both have slope $3$, and their $y$-intercepts are different.",
       "ok": true
      },
      {
       "t": "The same line",
       "fb": "The $y$-intercepts are $1$ and $-\\tfrac72$.",
       "ok": false,
       "y": "Matched the slopes and forgot to compare the intercepts."
      },
      {
       "t": "They cross, but not at a right angle",
       "fb": "Lines with equal slopes do not cross.",
       "ok": false,
       "y": "Expected two lines with equal slopes to cross."
      },
      {
       "t": "Perpendicular",
       "fb": "Their slopes would have to multiply to $-1$.",
       "ok": false,
       "y": "Saw related numbers and assumed a right angle."
      }
     ],
     "sol": [
      {
       "p": "Put the second equation into the same form as the first, then compare slopes and intercepts."
      },
      {
       "f": "[[plot -4 5 -7 7 | grid | line 3,1 | dash 3,-3.5]]",
       "c": "The lines have the same slope and different y-intercepts."
      },
      {
       "w": "$-2y = -6x + 7$, so $y = 3x - \\dfrac{7}{2}$",
       "r": "Solve the second equation for $y$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 3$ and $b = -\\tfrac72$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$3 = 3$ and $1 \\ne -\\dfrac{7}{2}$",
       "r": "Compare the slopes, then the intercepts.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes are $3$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "At $x = 0$ the heights are $1$ and $-3.5$, and they stay $4.5$ apart everywhere."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that the line perpendicular to $y = 4$ through $(3, 1)$ is $y = 1$. What should it be?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$y = 1$",
       "fb": "This is horizontal, so it is parallel to $y = 4$.",
       "ok": false,
       "y": "Kept the line flat, which makes it parallel to $y = 4$."
      },
      {
       "t": "$x = 1$",
       "fb": "This is vertical, but it does not pass through $(3, 1)$.",
       "ok": false,
       "y": "Chose a vertical line with the point's $y$-value."
      },
      {
       "t": "$y = -\\dfrac{1}{4}x$",
       "fb": "The $4$ is a height, not a slope.",
       "ok": false,
       "y": "Read the height $4$ as a slope."
      },
      {
       "t": "$x = 3$",
       "fb": "$y = 4$ is horizontal, so the perpendicular line is vertical.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Picture $y = 4$. A line at right angles to it points the other way."
      },
      {
       "f": "[[plot -2 7 -2 6 | grid | line 0,4 | vl 3 | pt 3,1 e (3, 1)]]",
       "c": ""
      },
      {
       "w": "$y = 4$ has slope $0$",
       "r": "Read it as a horizontal line."
      },
      {
       "w": "$x = 3$",
       "r": "Draw the vertical line through $(3, 1)$, using its $x$-coordinate.",
       "rules": [
        [
         "Vertical and horizontal lines",
         "$x = c$ is vertical, and $y = c$ is horizontal",
         "the perpendicular is $x = c$ with $c = 3$"
        ]
       ],
       "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
      },
      {
       "k": "The point $(3, 1)$ satisfies $x = 3$, and a vertical line meets a flat one at $90^\\circ$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Compare slopes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Decide if $y = \\dfrac{1}{3}x - 2$ and $3x + y = 5$ are parallel, perpendicular or neither.",
       "sol": [
        {
         "p": "The relationship is decided by the two slopes, so find the one that is hidden."
        },
        {
         "w": "$y = -3x + 5$",
         "r": "Subtract $3x$ to write the second line in slope-intercept form.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -3$ and $b = 5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$\\dfrac{1}{3} \\times (-3) = -1$",
         "r": "Multiply the slopes.",
         "m": "A1"
        },
        {
         "w": "Perpendicular",
         "r": "Conclude from the product.",
         "m": "R1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$m_1 = \\tfrac13$ and $m_2 = -3$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "f": "[[plot -5 7 -5 6 | grid | line 0.333,-2 | dash -3,5]]",
         "c": ""
        },
        {
         "k": "One line climbs $1$ in $3$ across, and the other drops $3$ in $1$ across: a quarter turn."
        }
       ],
       "ans": "Perpendicular"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation of the line parallel to $y = -5x + 2$ through $(0, 8)$.",
       "sol": [
        {
         "p": "Parallel means the same slope, and the given point is on the $y$-axis."
        },
        {
         "w": "$m = -5$",
         "r": "Copy the slope.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$m_1 = -5$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$y = -5x + 8$",
         "r": "Use $(0, 8)$ as the $y$-intercept.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -5$ and $b = 8$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot -4 5 -4 10 | grid | line -5,2 | dash -5,8 | pt 0,8 ne (0, 8)]]",
         "c": ""
        },
        {
         "k": "The two lines are always $6$ apart in height, so they never meet."
        }
       ],
       "ans": "$y = -5x + 8$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r2-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Through a point",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the equation of the line parallel to $y = \\dfrac{3}{2}x + 5$ through $(4, -1)$.",
       "sol": [
        {
         "p": "Take the slope from the parallel line, then let the point decide the intercept."
        },
        {
         "w": "Slope $= \\dfrac{3}{2}$",
         "r": "Copy the slope.",
         "m": "M1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "the given slope is $\\tfrac32$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "f": "[[plot -5 8 -8 7 | grid | line 1.5,5 | dash 1.5,-7 | pt 4,-1 e (4, −1) | pt 0,-7 w (0, b)]]",
         "c": "Let $b$ be the $y$-intercept of the new line, which is dashed."
        },
        {
         "w": "$-1 = \\dfrac{3}{2}(4) + b$, so $b = -7$",
         "r": "Put in the point, then subtract $6$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac32$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y = \\dfrac{3}{2}x - 7$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "At $x = 4$: $6 - 7 = -1$, so the line passes through the point."
        }
       ],
       "ans": "$y = \\dfrac{3}{2}x - 7$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the equation of the line perpendicular to $x - 2y = 6$ through $(-3, 5)$.",
       "sol": [
        {
         "p": "Find the slope of the given line, turn it into the perpendicular slope, then use the point."
        },
        {
         "w": "$y = \\dfrac{1}{2}x - 3$",
         "r": "Write the given line in slope-intercept form.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac12$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "Perpendicular slope $= -2$",
         "r": "Take the negative reciprocal of $\\tfrac12$.",
         "m": "A1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$\\tfrac12 \\times (-2) = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$y - 5 = -2(x + 3)$",
         "r": "Use the point $(-3, 5)$.",
         "m": "M1",
         "rules": [
          [
           "Point-slope form",
           "$y - y_1 = m(x - x_1)$",
           "$m = -2$, $x_1 = -3$ and $y_1 = 5$"
          ]
         ],
         "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
        },
        {
         "w": "$y = -2x - 1$",
         "r": "Expand to $-2x - 6$, then add $5$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies $x + 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "f": "[[plot -7 8 -6 7 | grid | line 0.5,-3 | dash -2,-1 | pt -3,5 e (−3, 5)]]",
         "c": ""
        },
        {
         "k": "At $x = -3$: $6 - 1 = 5$, so the line passes through the point."
        }
       ],
       "ans": "$y = -2x - 1$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r2-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "What shape is it?",
     "stem": "The points are $A(-2, 1)$, $B(2, 3)$, $C(4, -1)$ and $D(0, -3)$.\n\n[[plot -5 7 -5 5 | grid | poly -2,1 2,3 4,-1 0,-3 | pt -2,1 nw A(−2, 1) | pt 2,3 n B(2, 3) | pt 4,-1 e C(4, −1) | pt 0,-3 s D(0, −3)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $ABCD$ is a parallelogram.",
       "sol": [
        {
         "p": "A parallelogram has both pairs of opposite sides parallel, so compare slopes side by side."
        },
        {
         "f": "[[plot -5 7 -5 5 | grid | poly -2,1 2,3 4,-1 0,-3 | slope -2,1 2,3 | slope 0,-3 4,-1 | pt -2,1 nw A | pt 2,3 n B | pt 4,-1 e C | pt 0,-3 s D]]",
         "c": "$AB$ and $DC$ each go up $2$ for $4$ across."
        },
        {
         "w": "Slope of $AB = \\dfrac{3 - 1}{2 - (-2)} = \\dfrac{1}{2}$ and slope of $DC = \\dfrac{-1 - (-3)}{4 - 0} = \\dfrac{1}{2}$",
         "r": "Find the slopes of one pair of opposite sides.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the sides $AB$ and $DC$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Slope of $BC = \\dfrac{-1 - 3}{4 - 2} = -2$ and slope of $AD = \\dfrac{-3 - 1}{0 - (-2)} = -2$",
         "r": "Find the slopes of the other pair.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "the sides $BC$ and $AD$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Both pairs of opposite sides are parallel, so $ABCD$ is a parallelogram",
         "r": "Conclude from the equal slopes.",
         "m": "R1",
         "rules": [
          [
           "Parallelogram test",
           "if both pairs of opposite sides are parallel, the shape is a parallelogram",
           "$AB \\parallel DC$ and $BC \\parallel AD$"
          ]
         ],
         "y": "This is what the word parallelogram means: a four-sided shape whose opposite sides run the same way."
        },
        {
         "k": "From $A$ to $B$ is $4$ right and $2$ up, and from $D$ to $C$ is the same move."
        }
       ],
       "ans": "Both pairs of opposite sides are parallel (AG)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that it is a rectangle.",
       "sol": [
        {
         "p": "A parallelogram becomes a rectangle with just one right angle, so test one corner."
        },
        {
         "w": "Slope of $AB \\times$ slope of $BC = \\dfrac{1}{2} \\times (-2) = -1$",
         "r": "Multiply the slopes of two sides that meet.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "the slopes are $\\tfrac12$ and $-2$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$AB$ and $BC$ are perpendicular, so the parallelogram is a rectangle",
         "r": "Conclude: one right angle is enough.",
         "m": "R1",
         "rules": [
          [
           "Rectangle test",
           "a parallelogram with one right angle is a rectangle",
           "the right angle is at $B$"
          ]
         ],
         "y": "Opposite angles of a parallelogram are equal and neighbors add to $180^\\circ$, so all four become $90^\\circ$."
        },
        {
         "k": "The diagonals agree: $AC^2 = 6^2 + 2^2 = 40$ and $BD^2 = 2^2 + 6^2 = 40$."
        }
       ],
       "ans": "$AB \\perp BC$ (AG)"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The line $kx + 3y = 6$ is perpendicular to $AB$. Find $k$.",
       "sol": [
        {
         "p": "The unknown line must turn a quarter turn from $AB$, which fixes its slope."
        },
        {
         "w": "$y = -\\dfrac{k}{3}x + 2$",
         "r": "Solve the equation for $y$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\tfrac{k}{3}$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$-\\dfrac{k}{3} = -2$",
         "r": "Set the slope equal to the perpendicular of $\\tfrac12$.",
         "m": "M1",
         "rules": [
          [
           "Perpendicular lines",
           "$m_1 \\times m_2 = -1$",
           "$\\tfrac12 \\times (-2) = -1$"
          ]
         ],
         "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
        },
        {
         "w": "$k = 6$",
         "r": "Multiply both sides by $-3$.",
         "m": "A1"
        },
        {
         "k": "With $k = 6$ the line is $y = -2x + 2$, parallel to side $BC$, which is at right angles to $AB$."
        }
       ],
       "ans": "$k = 6$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Midpoint and distance",
   "skills": "2.15, 2.16, 2.17, 2.18",
   "topic": "Midpoint and distance",
   "uses": [
    4
   ],
   "goal": "Find the middle of a segment and its length from the coordinates of its ends.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p9-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you find the midpoint of a segment?",
     "opts": [
      {
       "t": "Find the mean of the $x$-coordinates and the mean of the $y$-coordinates",
       "fb": "The midpoint is halfway in both directions.",
       "ok": true
      },
      {
       "t": "Take the square root of the sum of the squares",
       "fb": "This is part of the distance formula.",
       "ok": false,
       "y": "Used the tool for length instead of position."
      },
      {
       "t": "Add all four coordinates and divide by $4$",
       "fb": "A point needs two separate coordinates.",
       "ok": false,
       "y": "Mixed the two directions into a single number."
      },
      {
       "t": "Subtract the coordinates and divide by $2$",
       "fb": "This gives half of the change, not a position.",
       "ok": false,
       "y": "Took differences, which measure how far apart the ends are."
      }
     ],
     "sol": [
      {
       "p": "The midpoint is halfway across and halfway up, so treat the two directions separately."
      },
      {
       "f": "[[plot 0 9 0 7 | grid | seg 1,2 7,6 cc | pt 4,4 nw M | tag 1,2 w A | tag 7,6 e B]]",
       "c": "M is halfway across and halfway up."
      },
      {
       "w": "Midpoint $= \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "r": "Halve the sum of each coordinate.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "the ends are $(x_1, y_1)$ and $(x_2, y_2)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "k": "From $(1, 2)$ to $(7, 6)$ this gives $(4, 4)$, three across and two up from each end."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the distance from $(1, 2)$ to $(4, 6)$ as $\\sqrt{3^2 + 4^2} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "The squares should be subtracted",
       "fb": "The Pythagorean theorem adds the squares.",
       "ok": false,
       "y": "Subtracted the squares, although the legs add in a right triangle."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The straight path must be shorter than going $3$ across and $4$ up.",
       "ok": false,
       "y": "Thought the straight path is as long as going round the corner."
      },
      {
       "t": "The differences should be $5$ and $8$",
       "fb": "Distance uses differences: $4 - 1 = 3$ and $6 - 2 = 4$.",
       "ok": false,
       "y": "Misread the differences as sums of the coordinates."
      },
      {
       "t": "$\\sqrt{9 + 16}$ is $\\sqrt{25}$, not $3 + 4$",
       "fb": "Add first, then take the root.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Look at the last step: the root was taken of each square separately. Is that allowed?"
      },
      {
       "f": "[[plot 0 6 0 7 | grid | seg 1,2 4,6 cc | slope 1,2 4,6 | name 2.1,4.4 5]]",
       "c": "The distance is the hypotenuse of a right triangle with legs 3 and 4."
      },
      {
       "w": "Distance $= \\sqrt{(4 - 1)^2 + (6 - 2)^2} = \\sqrt{9 + 16}$",
       "r": "Put the two points in.",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $(1, 2)$ to $(4, 6)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "Distance $= \\sqrt{25} = 5$",
       "r": "Add under the root before you take the square root."
      },
      {
       "k": "$5$ is longer than each leg and shorter than $3 + 4 = 7$, as a straight path should be."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p9-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$M(2, 5)$ is the midpoint of $AB$, and $A$ is $(-1, 3)$. Which equation finds the $x$-coordinate of $B$?\n\n[[plot -3 7 0 9 | grid | seg -1,3 2,5 | pt -1,3 w A(−1, 3) | pt 2,5 se M(2, 5)]]",
     "opts": [
      {
       "t": "$-1 + x = 2$",
       "fb": "The sum must be divided by $2$.",
       "ok": false,
       "y": "Added the ends but did not halve."
      },
      {
       "t": "$\\dfrac{-1 + x}{2} = 5$",
       "fb": "$5$ is the $y$-coordinate of $M$.",
       "ok": false,
       "y": "Set the mean of the $x$-values equal to a $y$-value."
      },
      {
       "t": "$\\dfrac{-1 + x}{2} = 2$",
       "fb": "The mean of the two $x$-coordinates is $2$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{-1 + 2}{2} = x$",
       "fb": "This finds the midpoint of $A$ and $M$.",
       "ok": false,
       "y": "Found the point halfway between $A$ and $M$, but $M$ is already the middle."
      }
     ],
     "sol": [
      {
       "p": "$M$ is the mean of $A$ and $B$. Write that sentence for the $x$-coordinates only."
      },
      {
       "f": "[[plot -3 7 0 9 | grid | seg -1,3 5,7 cc | pt -1,3 w A(−1, 3) | pt 2,5 se M(2, 5) | pt 5,7 ne B(x, ?)]]",
       "c": "$M$ is halfway, so $B$ is as far past $M$ as $A$ is before it."
      },
      {
       "w": "$\\dfrac{-1 + x}{2} = 2$",
       "r": "Let $x$ be the unknown coordinate of $B$ and write the mean of the two ends.",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$x_1 = -1$, $x_2 = x$, and the middle is $2$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$-1 + x = 4$, so $x = 5$",
       "r": "Multiply both sides by $2$, then add $1$."
      },
      {
       "k": "From $-1$ to $2$ is $3$ steps, and $3$ more steps reach $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the formulas",
     "stem": "$P$ is $(-3, 8)$ and $Q$ is $(5, 2)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the midpoint of $PQ$.",
       "sol": [
        {
         "p": "Halfway between two points means taking the mean of the $x$-values and the mean of the $y$-values."
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | pt 1,5 ne midpoint | tag -3,8 w P | tag 5,2 e Q]]",
         "c": "The midpoint is halfway along $PQ$."
        },
        {
         "w": "Midpoint $= \\left(\\dfrac{-3 + 5}{2}, \\dfrac{8 + 2}{2}\\right)$",
         "r": "Put the two ends in.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$P(-3, 8)$ and $Q(5, 2)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "Midpoint $= (1, 5)$",
         "r": "Work out each mean.",
         "m": "A1"
        },
        {
         "k": "Both steps match: $P$ to the middle is $4$ right and $3$ down, and so is the middle to $Q$."
        }
       ],
       "ans": "$(1, 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the length of $PQ$.",
       "sol": [
        {
         "p": "The length is the hypotenuse of the right triangle made by the change across and the change up."
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | slope -3,8 5,2 | tag -3,8 w P | tag 5,2 e Q]]",
         "c": "Draw the right triangle. The length of $PQ$ is its hypotenuse."
        },
        {
         "w": "Length $PQ = \\sqrt{(5 - (-3))^2 + (2 - 8)^2}$",
         "r": "Put the two ends in.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "$(x_1, y_1) = (-3, 8)$ and $(x_2, y_2) = (5, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Length $PQ = \\sqrt{64 + 36}$",
         "r": "Square $8$ and $-6$. Both squares are positive.",
         "m": "A1"
        },
        {
         "w": "Length $PQ = \\sqrt{100} = 10$",
         "r": "Add, then take the square root.",
         "m": "A1"
        },
        {
         "k": "The legs $8$ and $6$ are twice $4$ and $3$, so the hypotenuse is twice $5$."
        }
       ],
       "ans": "$10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r2-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact lengths",
     "stem": "",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance from $(-2, -1)$ to $(4, 2)$. Give an exact answer and a value to $3$ significant figures.",
       "sol": [
        {
         "p": "Find the two legs from the coordinates, then keep the root exact before rounding."
        },
        {
         "f": "[[plot -4 7 -3 4 | grid | seg -2,-1 4,2 cc | slope -2,-1 4,2]]",
         "c": "Draw the right triangle. The distance is its hypotenuse, and the legs are $6$ and $3$."
        },
        {
         "w": "Distance $= \\sqrt{(4 - (-2))^2 + (2 - (-1))^2} = \\sqrt{6^2 + 3^2}$",
         "r": "Put the two points in.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $(-2, -1)$ to $(4, 2)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Distance $= \\sqrt{45} = \\sqrt{9 \\times 5} = 3\\sqrt{5}$",
         "r": "Take out the square factor, $9$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$ and $b = 5$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "Distance $= 6.71$ $(6.7082\\ldots)$",
         "r": "Work out the decimal and round to $3$ figures.",
         "m": "A1"
        },
        {
         "k": "The answer must lie between the longer leg, $6$, and the two legs together, $9$."
        }
       ],
       "ans": "$3\\sqrt{5} \\approx 6.71$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$M(3, -2)$ is the midpoint of $CD$. $C$ is $(7, 1)$. Find $D$.",
       "sol": [
        {
         "p": "The midpoint is known and one end is missing, so write a mean for each coordinate and solve."
        },
        {
         "f": "[[plot -4 10 -7 3 | grid | seg 3,-2 7,1 cc | guide 3,-2 -1,-5 -o | tag 3,-2 se M(3, −2) | tag 7,1 nw C(7, 1) | tag -1,-5 w D(x, y)]]",
         "c": "$D$ is as far from $M$ as $C$ is, on the other side."
        },
        {
         "w": "$\\dfrac{7 + x}{2} = 3$ and $\\dfrac{1 + y}{2} = -2$",
         "r": "Let $D$ be $(x, y)$ and write one equation for each coordinate.",
         "m": "M1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$C(7, 1)$ and the middle $(3, -2)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$7 + x = 6$, so $x = -1$",
         "r": "Multiply by $2$, then subtract $7$.",
         "m": "A1"
        },
        {
         "w": "$1 + y = -4$, so $y = -5$ and $D$ is $(-1, -5)$",
         "r": "Multiply by $2$, then subtract $1$.",
         "m": "A1"
        },
        {
         "k": "From $C$ to $M$ is $4$ left and $3$ down. The same step again reaches $(-1, -5)$."
        }
       ],
       "ans": "$(-1, -5)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r2-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A circle and a triangle",
     "stem": "$AB$ is a diameter of a circle, with $A(-4, 1)$ and $B(2, 9)$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the center and the radius.",
       "sol": [
        {
         "p": "The center of a circle is the middle of any diameter, and the radius is half its length."
        },
        {
         "w": "Center $= \\left(\\dfrac{-4 + 2}{2}, \\dfrac{1 + 9}{2}\\right) = (-1, 5)$",
         "r": "Find the middle of $AB$.",
         "m": "M1A1",
         "rules": [
          [
           "Midpoint formula",
           "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
           "$A(-4, 1)$ and $B(2, 9)$"
          ]
         ],
         "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
        },
        {
         "w": "$AB = \\sqrt{(2 + 4)^2 + (9 - 1)^2} = \\sqrt{36 + 64} = 10$",
         "r": "Find the length of the diameter.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $A$ to $B$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Radius $= 5$",
         "r": "Halve the diameter.",
         "m": "A1",
         "rules": [
          [
           "Diameter and radius",
           "$r = \\dfrac{d}{2}$, where $d$ is the diameter",
           "$d = 10$"
          ]
         ],
         "y": "A diameter runs right across through the center, so it is two radii end to end."
        },
        {
         "k": "From the center to $A$: $\\sqrt{9 + 16} = 5$, the radius."
        }
       ],
       "ans": "Center $(-1, 5)$, radius $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $P(3, 8)$ on the circle?",
       "sol": [
        {
         "p": "A point is on the circle exactly when it is one radius from the center, so measure that distance."
        },
        {
         "f": "[[geo auto | circ -1,5 5 | seg -4,1 2,9 | seg -1,5 3,8 | dot -1,5 -4,1 2,9 3,8 | tag -4,1 sw A(−4, 1) | tag 2,9 ne B(2, 9) | tag 3,8 e P(3, 8) | tag -1,5 nw C(−1, 5)]]",
         "c": ""
        },
        {
         "w": "Distance from the center: $\\sqrt{(3 + 1)^2 + (8 - 5)^2} = \\sqrt{16 + 9} = 5$",
         "r": "Measure from $(-1, 5)$ to $P$.",
         "m": "M1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $(-1, 5)$ to $P(3, 8)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Yes, because the distance equals the radius",
         "r": "Compare: $5 = 5$.",
         "m": "R1",
         "rules": [
          [
           "Points on a circle",
           "a point is on a circle when its distance from the center equals the radius",
           "the radius is $5$"
          ]
         ],
         "y": "A circle is made of all the points at one fixed distance from its center."
        },
        {
         "k": "The step from the center is $4$ across and $3$ up, a $3$, $4$, $5$ triangle."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the area of triangle $APB$. You may use the fact that the angle at $P$ is $90^\\circ$.",
       "sol": [
        {
         "p": "With the right angle at $P$, the two sides that meet there are a base and a height."
        },
        {
         "f": "[[geo auto | circ -1,5 5 | part -4,1 3,8 2,9 | rt 3,8 2,9 -4,1 | tag -4,1 sw A | tag 2,9 ne B | tag 3,8 e P]]",
         "c": "The angle at P is a right angle, so AP and BP are the base and height."
        },
        {
         "w": "$AP = \\sqrt{(3 + 4)^2 + (8 - 1)^2} = \\sqrt{98} = 7\\sqrt{2}$",
         "r": "Find one side next to the right angle.",
         "m": "A1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $A(-4, 1)$ to $P(3, 8)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "$PB = \\sqrt{(2 - 3)^2 + (9 - 8)^2} = \\sqrt{2}$",
         "r": "Find the other side next to the right angle.",
         "m": "A1",
         "rules": [
          [
           "Distance formula",
           "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
           "from $P(3, 8)$ to $B(2, 9)$"
          ]
         ],
         "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
        },
        {
         "w": "Area $= \\dfrac{1}{2} \\times 7\\sqrt{2} \\times \\sqrt{2} = \\dfrac{1}{2}(14) = 7$",
         "r": "Take half of the product of the two sides.",
         "m": "A1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = 7\\sqrt2$ and $h = \\sqrt2$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "k": "Pythagoras agrees: $AP^2 + PB^2 = 98 + 2 = 100$, the square of the diameter."
        }
       ],
       "ans": "$7$ square units"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Absolute value functions",
   "skills": "2.26",
   "topic": "Absolute value functions",
   "uses": [
    3,
    5
   ],
   "goal": "Graph $y = a|x - h| + k$ and describe how it is moved from $y = |x|$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r2-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the vertex of $y = |x + 4| - 1$?",
     "opts": [
      {
       "t": "$(-1, -4)$",
       "fb": "The $x$-coordinate comes from inside the bars.",
       "ok": false,
       "y": "Wrote the two coordinates the wrong way round."
      },
      {
       "t": "$(-4, -1)$",
       "fb": "$|x + 4|$ is $0$ when $x = -4$, and then $y = -1$.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The $-1$ moves the graph down.",
       "ok": false,
       "y": "Gave the number outside the bars the wrong sign."
      },
      {
       "t": "$(4, -1)$",
       "fb": "$x + 4 = 0$ gives $x = -4$.",
       "ok": false,
       "y": "Kept the sign of the number inside the bars."
      }
     ],
     "sol": [
      {
       "p": "The vertex is where the inside of the bars is zero, because the bars cannot go lower."
      },
      {
       "f": "[[plot -9 3 -3 6 | grid | fn abs(x+4)-1 | pt -4,-1 s (−4, −1)]]",
       "c": ""
      },
      {
       "w": "$y = |x - (-4)| + (-1)$",
       "r": "Rewrite the equation to match the general form.",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$h = -4$ and $k = -1$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "w": "Vertex $(-4, -1)$",
       "r": "Read the vertex."
      },
      {
       "k": "At $x = -4$ the height is $-1$, and at $x = -3$ or $-5$ it is higher, $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p10-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How is $y = -2|x|$ different from $y = |x|$?",
     "opts": [
      {
       "t": "It moves left $2$",
       "fb": "That would be $y = |x + 2|$.",
       "ok": false,
       "y": "Read the $2$ as a sideways move."
      },
      {
       "t": "It opens downward and is narrower",
       "fb": "The minus sign flips the graph and the $2$ stretches it vertically.",
       "ok": true
      },
      {
       "t": "It moves down $2$",
       "fb": "That would be $y = |x| - 2$.",
       "ok": false,
       "y": "Read the $-2$ as a move downward, but it multiplies the bars."
      },
      {
       "t": "It opens downward and is wider",
       "fb": "A stretch by $2$ makes the sides steeper.",
       "ok": false,
       "y": "Thought a bigger multiplier spreads the graph out."
      }
     ],
     "sol": [
      {
       "p": "Compare the two heights at one value of $x$: what does the $-2$ do to each one?"
      },
      {
       "f": "[[plot -5 5 -6 5 | grid | abs -2,0,0 | fd abs(x)]]",
       "c": "The dashed graph is y = |x|."
      },
      {
       "w": "$x = 1$: $\\; |1| = 1$, but $-2|1| = -2$",
       "r": "Test one input."
      },
      {
       "w": "Reflected in the $x$-axis and stretched vertically by $2$",
       "r": "Read off the two effects: the sign flips and the size doubles.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$a = -2$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "k": "The sides have slopes $-2$ and $2$ in place of $1$ and $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that $y = |x - 3|$ is $y = |x|$ moved $3$ to the left. What is the correct move?",
     "opts": [
      {
       "t": "$3$ down",
       "fb": "This is $y = |x| - 3$.",
       "ok": false,
       "y": "Read the minus sign as a move down."
      },
      {
       "t": "$3$ to the left",
       "fb": "This is $y = |x + 3|$.",
       "ok": false,
       "y": "Took the minus sign inside as a move to the left."
      },
      {
       "t": "$3$ to the right",
       "fb": "The vertex is where $x - 3 = 0$, which is $x = 3$.",
       "ok": true
      },
      {
       "t": "$3$ up",
       "fb": "This is $y = |x| + 3$.",
       "ok": false,
       "y": "Read a change inside the bars as a move up."
      }
     ],
     "sol": [
      {
       "p": "Ask where the new vertex is: the input that makes the inside zero."
      },
      {
       "f": "[[plot -5 8 -1 6 | grid | abs 1,3,0 | fd abs(x) | pt 3,0 se (3, 0)]]",
       "c": "The dashed graph is y = |x|."
      },
      {
       "w": "$x - 3 = 0$, so $x = 3$",
       "r": "Find where the expression inside is $0$."
      },
      {
       "w": "The vertex moves from $(0, 0)$ to $(3, 0)$",
       "r": "Compare with the vertex of $y = |x|$.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 3$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "At $x = 3$ the new graph is $0$, the value the old one had at $x = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph and describe",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Graph $y = |x - 2| + 1$ and describe the transformations of $y = |x|$.",
       "sol": [
        {
         "p": "The equation is in vertex form, so the two shifts can be read straight from it."
        },
        {
         "w": "Vertex $(2, 1)$",
         "r": "Compare with the general form.",
         "m": "A1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "$a = 1$, $h = 2$ and $k = 1$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "w": "[[plot -4 8 -1 7 | grid | abs 1,2,1 | fd abs(x) | pt 2,1 s (2, 1) | pt 0,3 nw (0, 3)]]",
         "r": "Go up $1$ for each $1$ to the left or right of the vertex. The dashed graph is $y = |x|$.",
         "m": "A1"
        },
        {
         "w": "Right $2$ and up $1$",
         "r": "Describe how the vertex moved from $(0, 0)$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$h = 2$ and $k = 1$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "k": "At $x = 0$ and $x = 4$, two steps each side of the vertex, the height is $3$."
        }
       ],
       "ans": "Vertex $(2, 1)$. Shift right $2$ and up $1$."
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $y$-intercept.",
       "sol": [
        {
         "p": "The $y$-axis is where $x = 0$."
        },
        {
         "w": "$y = |0 - 2| + 1$",
         "r": "Put $x = 0$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $y$-axis $x = 0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$y = 2 + 1 = 3$",
         "r": "Note that $|-2| = 2$.",
         "m": "A1"
        },
        {
         "k": "The graph falls by $1$ per step from $(0, 3)$ to the vertex $(2, 1)$, two steps."
        }
       ],
       "ans": "$(0, 3)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r2-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Stretch and reflect",
     "stem": "Let $f(x) = -\\dfrac{1}{2}|x + 1| + 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Describe the transformations from $y = |x|$.",
       "sol": [
        {
         "p": "Compare each number in $f$ with the general form: one in front, one inside, one outside."
        },
        {
         "w": "Reflection in the $x$-axis and a vertical compression by a factor of $\\tfrac12$",
         "r": "Read the number in front, $-\\tfrac12$.",
         "m": "A1A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "$a = -\\tfrac12$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "Shift left $1$ and up $4$",
         "r": "Read $h = -1$ and $k = 4$.",
         "m": "A1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "$h = -1$ and $k = 4$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "k": "$f(-1) = 4$ is the moved vertex, and two steps on, $f(1) = 3$: the height falls only half as fast as the input rises."
        }
       ],
       "ans": "Reflect in the $x$-axis, compress vertically by $\\tfrac12$, shift left $1$ and up $4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Graph $f$, and state its range.",
       "sol": [
        {
         "p": "Plot the vertex first, then use the slope $\\tfrac12$ downward on each side."
        },
        {
         "w": "Vertex $(-1, 4)$ and points $(3, 2)$ and $(-5, 2)$",
         "r": "Go down $\\tfrac12$ for each $1$ from the vertex, so down $2$ after $4$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "vertex $(-1, 4)$ and $a = -\\tfrac12$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "w": "[[plot -11 9 -3 6 | grid | abs -0.5,-1,4 | pt -1,4 nw (−1, 4) | pt 7,0 ne (7, 0) | pt -9,0 nw (−9, 0)]]",
         "r": "Draw two straight sides from the vertex.",
         "m": "A1"
        },
        {
         "w": "Range: $y \\le 4$, or $(-\\infty, 4]$",
         "r": "Read the highest value, at the vertex.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the outputs go no higher than $4$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "$f(7) = -\\tfrac12(8) + 4 = 0$, and the graph does cross the axis at $(7, 0)$."
        }
       ],
       "ans": "Range $(-\\infty, 4]$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Solve $f(x) = 0$.",
       "sol": [
        {
         "p": "\"$f(x) = 0$\" asks for the $x$-intercepts. Get the bars alone before splitting."
        },
        {
         "w": "$-\\dfrac{1}{2}|x + 1| = -4$, so $|x + 1| = 8$",
         "r": "Subtract $4$, then multiply by $-2$.",
         "m": "M1"
        },
        {
         "w": "$x + 1 = 8$ or $x + 1 = -8$",
         "r": "Split into two equations.",
         "m": "M1",
         "rules": [
          [
           "Absolute value equation",
           "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
           "$A = x + 1$ and $k = 8$"
          ]
         ],
         "y": "Two numbers are $k$ units from zero, one on each side."
        },
        {
         "w": "$x = 7$ or $x = -9$",
         "r": "Subtract $1$ in each.",
         "m": "A1"
        },
        {
         "k": "Both answers are $8$ from $-1$, and half of $8$ takes the height from $4$ to $0$."
        }
       ],
       "ans": "$x = 7$ or $x = -9$"
      }
     ],
     "marks": 9
    },
    {
     "id": "r2-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the rule",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the equation of this graph in the form $y = a|x - h| + k$.\n\n[[plot -8 8 -6 6 | grid | abs 2,-3,-4 | @ -3,-4 0,2]]",
       "sol": [
        {
         "p": "The graph shows the vertex, which gives $h$ and $k$. One more point then gives $a$."
        },
        {
         "w": "$y = a|x + 3| - 4$",
         "r": "Put in the vertex $(-3, -4)$.",
         "m": "M1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "$h = -3$ and $k = -4$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "w": "$2 = a|0 + 3| - 4$",
         "r": "Put in the point $(0, 2)$.",
         "m": "M1"
        },
        {
         "w": "$3a = 6$, so $a = 2$ and $y = 2|x + 3| - 4$",
         "r": "Add $4$, then divide by $3$.",
         "m": "A1"
        },
        {
         "k": "The arms rise $2$ for each step: from $(-3, -4)$, two steps left reach $(-5, 0)$."
        }
       ],
       "ans": "$y = 2|x + 3| - 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For which values of $x$ is $2|x + 3| - 4 < 0$?",
       "sol": [
        {
         "p": "\"Less than zero\" means below the $x$-axis. Solve for the bars, or read the graph."
        },
        {
         "h": "Method 1: Algebra"
        },
        {
         "w": "$|x + 3| < 2$",
         "r": "Add $4$, then divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$-2 < x + 3 < 2$",
         "r": "Write the chain for \"less than\".",
         "m": "M1",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = x + 3$ and $k = 2$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$-5 < x < -1$",
         "r": "Subtract $3$ from all three parts.",
         "m": "A1"
        },
        {
         "h": "Method 2: Use the graph"
        },
        {
         "w": "The graph meets the $x$-axis at $x = -5$ and $x = -1$",
         "r": "Climb $4$ from the vertex on each side, which takes $2$ steps.",
         "m": "M1A1"
        },
        {
         "w": "$-5 < x < -1$",
         "r": "Keep the values where the graph is below the axis.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | abs 2,-3,-4 | pt -5,0 sw (−5, 0) | pt -1,0 se (−1, 0)]]",
         "c": "The graph is below the x-axis between x = −5 and x = −1."
        },
        {
         "h": "Then"
        },
        {
         "k": "At the middle, $x = -3$, the value is $-4 < 0$. At $x = 0$ it is $2$, not below zero."
        }
       ],
       "ans": "$-5 < x < -1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The graph is moved right $5$ and up $1$. Write the new equation.",
       "sol": [
        {
         "p": "Moving a graph moves its vertex and leaves its shape alone."
        },
        {
         "w": "New vertex: $(-3 + 5, -4 + 1) = (2, -3)$",
         "r": "Move the vertex $5$ right and $1$ up.",
         "m": "M1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "right $5$ and up $1$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$y = 2|x - 2| - 3$",
         "r": "Keep $a = 2$ and use the new vertex.",
         "m": "A1",
         "rules": [
          [
           "Absolute value graph",
           "$y = a|x - h| + k$ has vertex $(h, k)$",
           "$h = 2$ and $k = -3$"
          ]
         ],
         "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
        },
        {
         "k": "The old point $(0, 2)$ moves to $(5, 3)$, and $2|5 - 2| - 3 = 3$."
        }
       ],
       "ans": "$y = 2|x - 2| - 3$"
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
   "id": "r2-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which point can be added to $\\{(0, 4), (1, 6), (2, 8)\\}$ so that the relation is still a function?",
   "opts": [
    {
     "t": "$(3, 4)$",
     "fb": "$3$ is a new input. An output may repeat.",
     "ok": true
    },
    {
     "t": "$(0, 5)$",
     "fb": "The input $0$ would have two outputs.",
     "ok": false,
     "y": "Gave the input $0$ a second output."
    },
    {
     "t": "$(1, 8)$",
     "fb": "The input $1$ would have two outputs.",
     "ok": false,
     "y": "Gave the input $1$ a second output."
    },
    {
     "t": "$(2, 6)$",
     "fb": "The input $2$ would have two outputs.",
     "ok": false,
     "y": "Gave the input $2$ a second output."
    }
   ],
   "sol": [
    {
     "p": "A function stays a function if the new point does not give an old input a different output."
    },
    {
     "f": "[[map 0 1 2 3 | 4 6 8 | 0>4 1>6 2>8 3>4 | Input ; Output]]",
     "c": "Each input still has one output."
    },
    {
     "w": "Inputs already used: $0$, $1$, $2$",
     "r": "List the inputs that are taken."
    },
    {
     "w": "$(3, 4)$",
     "r": "Choose the point whose input, $3$, is new.",
     "rules": [
      [
       "Function",
       "each input has exactly one output",
       "each input keeps one output"
      ]
     ],
     "y": "A function is something you can rely on: the same input must always give the same result."
    },
    {
     "k": "The output $4$ now appears twice, at $x = 0$ and $x = 3$, which is allowed."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Let $f(x) = 5 - x$. A student says $f(x + 2) = 7 - x$. What is correct?",
   "opts": [
    {
     "t": "$f(x + 2) = 10 - 2x$",
     "fb": "This multiplies the function by $2$.",
     "ok": false,
     "y": "Doubled the whole function instead of changing its input."
    },
    {
     "t": "$f(x + 2) = 5 - 2x$",
     "fb": "The input is $x + 2$, not $2x$.",
     "ok": false,
     "y": "Turned the input $x + 2$ into $2x$."
    },
    {
     "t": "$f(x + 2) = 3 - x$",
     "fb": "$5 - (x + 2) = 5 - x - 2$.",
     "ok": true
    },
    {
     "t": "$f(x + 2) = 7 - x$",
     "fb": "The minus sign applies to the $2$ as well.",
     "ok": false,
     "y": "Put the minus sign on the $x$ only, so the $2$ was added."
    }
   ],
   "sol": [
    {
     "p": "The input is now $x + 2$, so the whole of it is subtracted from $5$."
    },
    {
     "w": "$f(x + 2) = 5 - (x + 2)$",
     "r": "Replace $x$ with the whole input, in brackets.",
     "rules": [
      [
       "Function notation",
       "$f(a)$ is the output when the input is $a$",
       "the input is $x + 2$"
      ]
     ],
     "y": "The brackets name what goes into the rule."
    },
    {
     "w": "$= 5 - x - 2 = 3 - x$",
     "r": "Change both signs in the bracket, then combine."
    },
    {
     "k": "At $x = 1$: $f(3) = 2$, and $3 - 1 = 2$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-m3",
   "type": "mcq",
   "kind": "Definition",
   "stem": "What is the domain of this graph?\n\n[[plot -8 8 -6 6 | grid | seg -4,3 6,-2 oc]]",
   "opts": [
    {
     "t": "$(-4, 6]$",
     "fb": "The open end at $-4$ is not included and the closed end at $6$ is.",
     "ok": true
    },
    {
     "t": "$[-2, 3)$",
     "fb": "This is the range.",
     "ok": false,
     "y": "Read the heights, which give the range."
    },
    {
     "t": "$(-4, 6)$",
     "fb": "The closed circle shows that $6$ is included.",
     "ok": false,
     "y": "Left out $6$, although its circle is filled."
    },
    {
     "t": "$[-4, 6)$",
     "fb": "The open and closed ends are the wrong way around.",
     "ok": false,
     "y": "Put the open and closed ends the wrong way round."
    }
   ],
   "sol": [
    {
     "p": "The domain is read along the $x$-axis, from the leftmost point of the graph to the rightmost."
    },
    {
     "f": "[[plot -8 8 -6 6 | grid | seg -4,3 6,-2 oc | guide -4,3 -4,0 | guide 6,-2 6,0 | seg -4,0 6,0 oc]]",
     "c": "The domain is the shadow of the graph on the $x$-axis."
    },
    {
     "w": "The graph goes from $x = -4$ to $x = 6$",
     "r": "Find the $x$-values at the two ends."
    },
    {
     "w": "$-4 < x \\le 6$, or $(-4, 6]$",
     "r": "Give the open circle $($ and the closed circle $]$.",
     "rules": [
      [
       "Interval notation",
       "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
       "$-4$ left out and $6$ included"
      ]
     ],
     "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
    },
    {
     "k": "The input $6$ has the point $(6, -2)$ on the graph, while at $x = -4$ there is only a hole."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A line passes through $(2, 7)$ and $(2, -3)$. What is true about it?",
   "opts": [
    {
     "t": "Its slope is undefined",
     "fb": "The $x$-values are equal, so the run is $0$.",
     "ok": true
    },
    {
     "t": "It is a function",
     "fb": "The input $2$ has many outputs.",
     "ok": false,
     "y": "Missed that one input has two outputs here."
    },
    {
     "t": "Its slope is $0$",
     "fb": "That is a horizontal line.",
     "ok": false,
     "y": "Swapped the slopes of vertical and horizontal lines."
    },
    {
     "t": "Its slope is $-10$",
     "fb": "$-10$ is only the rise.",
     "ok": false,
     "y": "Gave the rise alone, without dividing by the run."
    }
   ],
   "sol": [
    {
     "p": "Look at the two $x$-values before doing any arithmetic."
    },
    {
     "f": "[[plot -3 6 -5 8 | grid | vl 2 | pt 2,7 e (2, 7) | pt 2,-3 e (2, −3)]]",
     "c": ""
    },
    {
     "w": "Slope $= \\dfrac{-3 - 7}{2 - 2} = \\dfrac{-10}{0}$",
     "r": "Try the slope: dividing by $0$ is not possible.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "the points $(2, 7)$ and $(2, -3)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "The line is $x = 2$, which is vertical",
     "r": "Name the line. Its slope is undefined.",
     "rules": [
      [
       "Vertical and horizontal lines",
       "$x = c$ is vertical, and $y = c$ is horizontal",
       "$c = 2$"
      ]
     ],
     "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
    },
    {
     "k": "The line also passes through $(2, 0)$ and $(2, 100)$: it runs straight up."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which two points are quickest to find to graph $5x + 2y = 20$?",
   "opts": [
    {
     "t": "$(5, 0)$ and $(0, 2)$",
     "fb": "The coefficients are not the intercepts.",
     "ok": false,
     "y": "Read the two coefficients as intercepts."
    },
    {
     "t": "$(0, 0)$ and $(4, 10)$",
     "fb": "Neither point satisfies the equation.",
     "ok": false,
     "y": "Chose points without testing them in the equation."
    },
    {
     "t": "The intercepts, $(4, 0)$ and $(0, 10)$",
     "fb": "Putting $0$ for one letter leaves a one-step equation.",
     "ok": true
    },
    {
     "t": "$(1, 7.5)$ and $(3, 2.5)$",
     "fb": "These are on the line, but decimals are hard to plot.",
     "ok": false,
     "y": "Chose true points that have awkward decimals."
    }
   ],
   "sol": [
    {
     "p": "In $Ax + By = C$ making one letter zero removes a whole term."
    },
    {
     "f": "[[plot -1 7 -2 12 | grid | line -2.5,10 | pt 4,0 ne (4, 0) | pt 0,10 ne (0, 10)]]",
     "c": ""
    },
    {
     "w": "$y = 0$: $\\; 5x = 20$, so $x = 4$",
     "r": "Find the $x$-intercept.",
     "rules": [
      [
       "Intercepts",
       "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
       "on the $x$-axis $y = 0$"
      ]
     ],
     "y": "Every point on an axis has no distance from that axis."
    },
    {
     "w": "$x = 0$: $\\; 2y = 20$, so $y = 10$",
     "r": "Find the $y$-intercept.",
     "rules": [
      [
       "Intercepts",
       "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
       "on the $y$-axis $x = 0$"
      ]
     ],
     "y": "Every point on an axis has no distance from that axis."
    },
    {
     "k": "A third point fits the same line: $(2, 5)$ gives $10 + 10 = 20$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line is perpendicular to $y = -4x + 3$?",
   "opts": [
    {
     "t": "$y = -4x - 6$",
     "fb": "Equal slopes give a parallel line.",
     "ok": false,
     "y": "Copied the slope, which gives a parallel line."
    },
    {
     "t": "$y = \\dfrac{1}{4}x - 6$",
     "fb": "$-4 \\times \\dfrac14 = -1$.",
     "ok": true
    },
    {
     "t": "$y = 4x + 3$",
     "fb": "The slope must be turned upside down too.",
     "ok": false,
     "y": "Changed the sign of the slope without flipping it."
    },
    {
     "t": "$y = -\\dfrac{1}{4}x + 3$",
     "fb": "The sign must change.",
     "ok": false,
     "y": "Flipped the slope but kept its sign."
    }
   ],
   "sol": [
    {
     "p": "Only the slope decides the angle, so find the slope that goes with $-4$."
    },
    {
     "f": "[[plot -6 6 -8 6 | grid | line -4,3 | dash 0.25,-6]]",
     "c": ""
    },
    {
     "w": "Perpendicular slope $= \\dfrac{1}{4}$",
     "r": "Take the negative reciprocal of $-4$.",
     "rules": [
      [
       "Perpendicular lines",
       "$m_1 \\times m_2 = -1$",
       "$m_1 = -4$"
      ]
     ],
     "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
    },
    {
     "w": "$y = \\dfrac{1}{4}x - 6$",
     "r": "Pick the line with that slope. The $y$-intercept does not matter."
    },
    {
     "k": "The first line drops $4$ for each step across. A quarter turn makes that $1$ up for $4$ across."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student finds the midpoint of $(2, 9)$ and $(8, 1)$ as $(3, -4)$. What did they do wrong?",
   "opts": [
    {
     "t": "They forgot to halve",
     "fb": "$3$ is half of $8 - 2 = 6$.",
     "ok": false,
     "y": "Found half the gap between the $x$-values, not a position halfway."
    },
    {
     "t": "Nothing is wrong",
     "fb": "A midpoint must be between the ends, and $-4$ is not between $9$ and $1$.",
     "ok": false,
     "y": "Did not notice that $-4$ lies outside the two heights."
    },
    {
     "t": "They swapped $x$ and $y$",
     "fb": "The order is right, but the operation is not.",
     "ok": false,
     "y": "Changed the order of the coordinates rather than the operation."
    },
    {
     "t": "They subtracted the coordinates before halving",
     "fb": "Add them, then halve: $(5, 5)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A midpoint has to lie between the two ends. Test the student's point, then find the right one."
    },
    {
     "f": "[[plot 0 10 0 11 | grid | seg 2,9 8,1 cc | pt 5,5 ne (5, 5) | tag 2,9 ne (2, 9) | tag 8,1 ne (8, 1)]]",
     "c": "The midpoint must be between the two points."
    },
    {
     "w": "$\\left(\\dfrac{2 + 8}{2}, \\dfrac{9 + 1}{2}\\right)$",
     "r": "Use the **sum** of the coordinates.",
     "rules": [
      [
       "Midpoint formula",
       "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "$(2, 9)$ and $(8, 1)$"
      ]
     ],
     "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
    },
    {
     "w": "$(5, 5)$",
     "r": "Work out each mean."
    },
    {
     "k": "From $(2, 9)$, $3$ right and $4$ down reaches $(5, 5)$, and the same move again reaches $(8, 1)$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has a graph that opens downward with its vertex at $(0, 6)$?",
   "opts": [
    {
     "t": "$y = -6|x|$",
     "fb": "The vertex is $(0, 0)$.",
     "ok": false,
     "y": "Stretched the graph but left the vertex at the origin."
    },
    {
     "t": "$y = -|x + 6|$",
     "fb": "The vertex is $(-6, 0)$.",
     "ok": false,
     "y": "Moved the vertex sideways instead of up."
    },
    {
     "t": "$y = |x| - 6$",
     "fb": "This opens upward from $(0, -6)$.",
     "ok": false,
     "y": "Kept the arms pointing up and moved the graph down."
    },
    {
     "t": "$y = -|x| + 6$",
     "fb": "The minus sign flips the graph, and $+6$ moves it up.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "\"Opens downward\" fixes the sign in front, and the vertex fixes the two shifts."
    },
    {
     "f": "[[plot -7 7 -2 8 | grid | abs -1,0,6 | pt 0,6 ne (0, 6)]]",
     "c": ""
    },
    {
     "w": "A negative number in front",
     "r": "Choose this so that the graph opens downward.",
     "rules": [
      [
       "Absolute value graph",
       "$y = a|x - h| + k$ has vertex $(h, k)$",
       "$a$ is negative here"
      ]
     ],
     "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
    },
    {
     "w": "Vertex $(0, 6)$, so $y = -|x| + 6$",
     "r": "Put in the vertex."
    },
    {
     "k": "At $x = 0$ the value is $6$, and at $x = \\pm2$ it is $4$, which is lower."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Two relations",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is $\\{(2, 9), (3, 9), (4, 9)\\}$ a function? Explain.",
     "sol": [
      {
       "p": "For a function only the inputs need checking, so ignore that the outputs repeat."
      },
      {
       "f": "[[map 2 3 4 | 9 | 2>9 3>9 4>9 | Input ; Output]]",
       "c": "One arrow leaves each input."
      },
      {
       "w": "The inputs $2$, $3$ and $4$ are all different",
       "r": "Check the inputs only.",
       "m": "M1"
      },
      {
       "w": "It is a function",
       "r": "Conclude: each input has one output, even though the outputs are equal.",
       "m": "R1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "three different inputs"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "On a graph these three points sit on a flat line, which each vertical line meets once."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A relation pairs each student in a class with the days of the week on which they have a club. Is it always a function? Explain.",
     "sol": [
      {
       "p": "The input is a student. Ask whether one student could be given two different days."
      },
      {
       "f": "[[map Ann Ben | Mon Thu | Ann>Mon Ann>Thu Ben>Thu | Student ; Day]]",
       "c": "For example, two arrows leave Ann."
      },
      {
       "w": "A student may have clubs on Monday and on Thursday",
       "r": "Look for one input that can have two outputs.",
       "m": "M1"
      },
      {
       "w": "It is not always a function",
       "r": "State that such a student would have two outputs.",
       "m": "R1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "the input is the student"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "It would be a function only if nobody had clubs on two different days."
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
   "id": "r2-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A phone battery",
   "stem": "The battery level of a phone, in percent, after $t$ hours is $B(t) = 96 - 8t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $B(5)$ and explain what it means.",
     "sol": [
      {
       "p": "The $5$ is a time in hours, so put it into the function and read the result as a percent."
      },
      {
       "w": "$B(5) = 96 - 8(5) = 56$",
       "r": "Put in $t = 5$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is $t = 5$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "After $5$ hours the battery is at $56\\%$",
       "r": "Say it in words: time goes in, level comes out.",
       "m": "A1"
      },
      {
       "k": "Losing $8$ points an hour for $5$ hours takes $40$ from $96$."
      }
     ],
     "ans": "$56$; the battery is at $56\\%$ after $5$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $B(t) = 20$.",
     "sol": [
      {
       "p": "This time the level is given and the time is unknown."
      },
      {
       "w": "$96 - 8t = 20$",
       "r": "Set the level equal to $20$.",
       "m": "M1"
      },
      {
       "w": "$-8t = -76$, so $t = 9.5$ hours",
       "r": "Subtract $96$, then divide by $-8$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$B(t) = 20$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "f": "[[plot 0 14 0 110 | fn 96-8x ; 0 12 | pt 5,56 ne (5, 56) | pt 9.5,20 ne (9.5, 20) | xl time (hours) | yl battery (%)]]",
       "c": ""
      },
      {
       "k": "The battery must fall $76$ points, and $76 \\div 8 = 9.5$."
      }
     ],
     "ans": "$t = 9.5$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Domain and range of a parabola",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the domain and the range of this function.\n\n[[plot -8 8 -6 6 | grid | 0.5,-2,-3 | @ 2,-5]]",
     "sol": [
      {
       "p": "The curve continues sideways for ever, so only its lowest point limits it."
      },
      {
       "w": "Domain: $(-\\infty, \\infty)$",
       "r": "Note that the graph continues to the left and the right.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | fn 0.5*x^2-2*x-3 | ha -5 | pt 2,-5 se (2, −5)]]",
       "c": "No part of the graph is below the dashed line."
      },
      {
       "w": "The lowest point is $(2, -5)$",
       "r": "Look for the least $y$-value.",
       "m": "M1"
      },
      {
       "w": "Range: $[-5, \\infty)$",
       "r": "Include $-5$, with no highest value.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the outputs start at $-5$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The curve is symmetric about $x = 2$, and both sides rise from $-5$."
      }
     ],
     "ans": "Domain $(-\\infty, \\infty)$, range $[-5, \\infty)$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Which is steeper?",
   "stem": "Line $A$ passes through $(-1, -4)$ and $(3, 6)$. Line $B$ is $7x + 3y = 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of line $A$.",
     "sol": [
      {
       "p": "Two points give the slope directly."
      },
      {
       "w": "$m = \\dfrac{6 - (-4)}{3 - (-1)}$",
       "r": "Put both points into the fraction.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(-1, -4)$ and $(3, 6)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$m = \\dfrac{10}{4} = \\dfrac{5}{2}$",
       "r": "Reduce the fraction.",
       "m": "A1"
      },
      {
       "k": "From $(-1, -4)$, four steps right at $\\tfrac52$ each climb $10$, to height $6$."
      }
     ],
     "ans": "$\\dfrac{5}{2}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Which line is steeper?",
     "sol": [
      {
       "p": "Find the slope of line $B$, then compare the sizes of the two slopes and ignore the signs."
      },
      {
       "w": "$3y = -7x + 9$, so $y = -\\dfrac{7}{3}x + 3$",
       "r": "Write line $B$ in slope-intercept form.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\tfrac73$ and $b = 3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$\\left|\\dfrac{5}{2}\\right| = 2.5$ and $\\left|-\\dfrac{7}{3}\\right| = 2.33\\ldots$",
       "r": "Compare the sizes of the two slopes.",
       "m": "A1"
      },
      {
       "w": "Line $A$ is steeper",
       "r": "Conclude, since $2.5 > 2.33\\ldots$",
       "m": "R1",
       "rules": [
        [
         "Steepness of a line",
         "the line with the greater $|m|$ is steeper",
         "$\\tfrac52$ and $\\tfrac73$"
        ]
       ],
       "y": "The size of the slope is the rise for each step across. The sign only says whether the line goes up or down."
      },
      {
       "f": "[[plot -5 6 -7 7 | grid | line 2.5,-1.5 | dash -2.3333,3]]",
       "c": "Line A is solid and line B is dashed."
      },
      {
       "k": "Over $6$ steps across, $A$ changes by $15$ and $B$ by $14$."
      }
     ],
     "ans": "Line $A$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Graph from a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Graph the line $y + 3 = \\dfrac{4}{3}(x + 2)$.",
     "sol": [
      {
       "p": "The equation is in point-slope form, so it shows where to start and how to move."
      },
      {
       "w": "Plot $(-2, -3)$. Go right $3$ and up $4$ to $(1, 1)$.",
       "r": "Read the point and the slope.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = \\tfrac43$, $x_1 = -2$ and $y_1 = -3$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "[[plot -6 5 -5 5 | grid | line 1.333,-0.333 | pt -2,-3 w (−2, −3) | pt 1,1 e (1, 1)]]",
       "r": "Draw the line through both points.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$: $\\tfrac43(3) = 4$, and $y + 3 = 4$ gives $y = 1$."
      }
     ],
     "ans": "A line through $(-2, -3)$ and $(1, 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its $y$-intercept.",
     "sol": [
      {
       "p": "The $y$-intercept is the height at $x = 0$."
      },
      {
       "w": "$y + 3 = \\dfrac{4}{3}(0 + 2) = \\dfrac{8}{3}$",
       "r": "Put $x = 0$.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis $x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$y = \\dfrac{8}{3} - 3 = -\\dfrac{1}{3}$",
       "r": "Subtract $3$ from both sides.",
       "m": "A1"
      },
      {
       "k": "From $(-2, -3)$, two steps right at $\\tfrac43$ each climb $\\tfrac83$, to $-\\tfrac13$."
      }
     ],
     "ans": "$\\left(0, -\\dfrac{1}{3}\\right)$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A budget line",
   "stem": "A student spends exactly $240$ baht on juice at $30$ baht each and snacks at $20$ baht each. The equation is $30j + 20s = 240$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find both intercepts and say what they mean.",
     "sol": [
      {
       "p": "An intercept means spending all the money on one thing, so set the other amount to zero."
      },
      {
       "w": "$s = 0$: $\\; j = 8$. The student can buy $8$ juices and no snacks.",
       "r": "Put $s = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "one amount is $0$ at each intercept"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$j = 0$: $\\; s = 12$. The student can buy $12$ snacks and no juice.",
       "r": "Put $j = 0$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 0 14 | seg 0,12 8,0 | pt 0,12 ne (0, 12) | pt 8,0 ne (8, 0) | xl juices j | yl snacks s]]",
       "c": ""
      },
      {
       "k": "$8$ juices cost $8 \\times 30 = 240$ baht, and $12$ snacks cost $12 \\times 20 = 240$ baht."
      }
     ],
     "ans": "$8$ juices with no snacks, or $12$ snacks with no juice"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve the equation for $s$, and explain the slope.",
     "sol": [
      {
       "p": "Get $s$ alone. The number in front of $j$ then says how snacks change when juices change."
      },
      {
       "w": "$20s = -30j + 240$, so $s = -\\dfrac{3}{2}j + 12$",
       "r": "Subtract $30j$, then divide by $20$.",
       "m": "A1"
      },
      {
       "w": "For every $2$ extra juices, the student buys $3$ fewer snacks",
       "r": "Read the slope $-\\tfrac32$ as down $3$ for each $2$ across.",
       "m": "R1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\tfrac32$ and $b = 12$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "Two juices cost $60$ baht, exactly the price of three snacks."
      }
     ],
     "ans": "$s = -\\dfrac{3}{2}j + 12$; $2$ more juices means $3$ fewer snacks"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "From two points",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the equation of the line through $(-6, 1)$ and $(3, 7)$ in slope-intercept form.",
     "sol": [
      {
       "p": "Two points: find the slope first, then use one of them to fix the intercept."
      },
      {
       "w": "Slope $= \\dfrac{7 - 1}{3 - (-6)} = \\dfrac{6}{9} = \\dfrac{2}{3}$",
       "r": "Find the slope and reduce it.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(-6, 1)$ and $(3, 7)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$7 = \\dfrac{2}{3}(3) + b$, so $b = 5$",
       "r": "Put in the point $(3, 7)$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\tfrac23$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = \\dfrac{2}{3}x + 5$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -9 6 -2 9 | grid | line 0.667,5 | pt -6,1 nw (−6, 1) | pt 3,7 nw (3, 7) | pt 0,5 se (0, b)]]",
       "c": "Let $b$ be the $y$-intercept, where the line crosses the $y$-axis."
      },
      {
       "k": "The point not used fits too: $\\tfrac23(-6) + 5 = 1$."
      }
     ],
     "ans": "$y = \\dfrac{2}{3}x + 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write it in the form $Ax + By = C$ with whole numbers.",
     "sol": [
      {
       "p": "Whole numbers need the fraction gone, so multiply through by the denominator."
      },
      {
       "w": "$3y = 2x + 15$",
       "r": "Multiply every term by $3$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "every term is multiplied by $3$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$2x - 3y = -15$",
       "r": "Move the variables to one side.",
       "m": "A1",
       "rules": [
        [
         "Standard form of a line",
         "$Ax + By = C$",
         "$A = 2$, $B = -3$ and $C = -15$"
        ]
       ],
       "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
      },
      {
       "k": "The point $(3, 7)$ gives $6 - 21 = -15$."
      }
     ],
     "ans": "$2x - 3y = -15$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Two lines through one point",
   "stem": "Both lines pass through $(6, 2)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the equation of the line parallel to $y = -\\dfrac{1}{3}x + 9$.",
     "sol": [
      {
       "p": "A parallel line copies the slope, and the point then decides the intercept."
      },
      {
       "w": "$2 = -\\dfrac{1}{3}(6) + b$",
       "r": "Use the same slope and put in the point.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = -\\tfrac13$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "$b = 4$, so $y = -\\dfrac{1}{3}x + 4$",
       "r": "Add $2$ to both sides.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\tfrac13$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 6$: $-2 + 4 = 2$, so it passes through $(6, 2)$."
      }
     ],
     "ans": "$y = -\\dfrac{1}{3}x + 4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the equation of the line perpendicular to $y = -\\dfrac{1}{3}x + 9$.",
     "sol": [
      {
       "p": "Turn the given slope into the perpendicular one, then make the line pass through the point."
      },
      {
       "w": "Perpendicular slope $= 3$",
       "r": "Take the negative reciprocal of $-\\tfrac13$.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$-\\tfrac13 \\times 3 = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "f": "[[plot -3 11 -18 8 | grid | line -0.333,4 | dash 3,-16 | pt 6,2 sw (6, 2) | pt 0,-16 e (0, b)]]",
       "c": "Let $b$ be the $y$-intercept of the perpendicular line, which is dashed."
      },
      {
       "w": "$2 = 3(6) + b$",
       "r": "Put in the point.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$b = -16$, so $y = 3x - 16$",
       "r": "Subtract $18$ from both sides.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$: $18 - 16 = 2$, the given point."
      }
     ],
     "ans": "$y = 3x - 16$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Meeting halfway",
   "stem": "On a map with units in kilometers, Ann's house is at $(-5, 2)$ and Bo's house is at $(3, 6)$.\n\n[[plot -8 6 -1 8 | grid | pt -5,2 s Ann (−5, 2) | pt 3,6 n Bo (3, 6)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "They meet halfway. Where do they meet?",
     "sol": [
      {
       "p": "\"Halfway\" between two places on a map is the midpoint."
      },
      {
       "w": "$\\left(\\dfrac{-5 + 3}{2}, \\dfrac{2 + 6}{2}\\right)$",
       "r": "Put in the two houses.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "Ann $(-5, 2)$ and Bo $(3, 6)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$(-1, 4)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "From Ann's house it is $4$ across and $2$ up, and the same again to Bo's."
      }
     ],
     "ans": "$(-1, 4)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How far does each of them travel in a straight line?",
     "sol": [
      {
       "p": "Each travels from home to the meeting point, so measure one of those two equal distances."
      },
      {
       "w": "$\\sqrt{(-1 - (-5))^2 + (4 - 2)^2} = \\sqrt{16 + 4}$",
       "r": "Find the distance from Ann's house to the midpoint.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $(-5, 2)$ to $(-1, 4)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$\\sqrt{20} = 2\\sqrt{5}$",
       "r": "Take out the square factor, $4$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 4$ and $b = 5$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$4.47$ $(4.4721\\ldots)$ km",
       "r": "Work out the decimal and give units. Bo travels the same distance.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 6 -1 8 | grid | seg -5,2 3,6 cc | pt -1,4 nw (−1, 4) | tag -5,2 s Ann | tag 3,6 n Bo]]",
       "c": ""
      },
      {
       "k": "The house-to-house distance is $\\sqrt{64 + 16} = \\sqrt{80}$, about $8.94$ km, twice the answer."
      }
     ],
     "ans": "$2\\sqrt{5} \\approx 4.47$ km"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A V-shaped path",
   "stem": "Let $g(x) = 3|x - 1| - 6$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the vertex and the range.",
     "sol": [
      {
       "p": "The function is in vertex form, and the sign of the number in front says which way it opens."
      },
      {
       "w": "Vertex $(1, -6)$",
       "r": "Read $h = 1$ and $k = -6$.",
       "m": "A1",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$a = 3$, $h = 1$ and $k = -6$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "w": "Range: $y \\ge -6$, or $[-6, \\infty)$",
       "r": "Since $a = 3$ is positive, the vertex is the lowest point.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the outputs start at $-6$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "At $x = 0$ and $x = 2$ the value is $-3$, above $-6$."
      }
     ],
     "ans": "$(1, -6)$ and $[-6, \\infty)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the $x$-intercepts.",
     "sol": [
      {
       "p": "$x$-intercepts are where $g(x) = 0$. Get the bars alone, then split."
      },
      {
       "w": "$3|x - 1| = 6$, so $|x - 1| = 2$",
       "r": "Set $g(x) = 0$, add $6$ and divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$x - 1 = 2$ or $x - 1 = -2$",
       "r": "Split into two equations.",
       "m": "M1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x - 1$ and $k = 2$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$(3, 0)$ and $(-1, 0)$",
       "r": "Add $1$ in each.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 6 -7 5 | grid | abs 3,1,-6 | pt 1,-6 e (1, −6) | pt 3,0 se (3, 0) | pt -1,0 sw (−1, 0)]]",
       "c": ""
      },
      {
       "k": "The two intercepts are each $2$ from the vertex line $x = 1$, and $3 \\times 2 = 6$ lifts $-6$ to $0$."
      }
     ],
     "ans": "$(3, 0)$ and $(-1, 0)$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "The perpendicular bisector",
   "stem": "$A$ is $(-1, 6)$ and $B$ is $(7, 2)$.\n\n[[plot -3 10 -1 9 | grid | seg -1,6 7,2 cc | tag -1,6 w A | tag 7,2 e B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the midpoint, $M$, of $AB$.",
     "sol": [
      {
       "p": "The midpoint averages the two ends in each direction."
      },
      {
       "w": "Midpoint $= \\left(\\dfrac{-1 + 7}{2}, \\dfrac{6 + 2}{2}\\right)$",
       "r": "Put in the two ends.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$A(-1, 6)$ and $B(7, 2)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$M = (3, 4)$",
       "r": "Work out each mean.",
       "m": "A1"
      },
      {
       "k": "From $A$ to $M$ is $4$ right and $2$ down, and so is $M$ to $B$."
      }
     ],
     "ans": "$(3, 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the slope of $AB$.",
     "sol": [
      {
       "p": "Slope is the change in height over the change across, from $A$ to $B$."
      },
      {
       "w": "Slope of $AB = \\dfrac{2 - 6}{7 - (-1)}$",
       "r": "Put in both points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$A(-1, 6)$ and $B(7, 2)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope of $AB = \\dfrac{-4}{8} = -\\dfrac{1}{2}$",
       "r": "Reduce the fraction.",
       "m": "A1"
      },
      {
       "k": "The segment falls as it goes right, so a negative slope fits."
      }
     ],
     "ans": "$-\\dfrac{1}{2}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the equation of the line through $M$ that is perpendicular to $AB$.",
     "sol": [
      {
       "p": "The line wanted is at right angles to $AB$ and passes through the middle found in part (a)."
      },
      {
       "w": "Perpendicular slope $= 2$",
       "r": "Take the negative reciprocal of $-\\tfrac12$.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$-\\tfrac12 \\times 2 = -1$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "w": "$y - 4 = 2(x - 3)$",
       "r": "Use the point $M(3, 4)$.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = 2$, $x_1 = 3$ and $y_1 = 4$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = 2x - 2$",
       "r": "Expand, then add $4$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies $x - 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 3$ the equation gives $4$, so it passes through $M$."
      }
     ],
     "ans": "$y = 2x - 2$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "$C(5, 8)$ is on this line. Show that $C$ is the same distance from $A$ and $B$.",
     "sol": [
      {
       "p": "\"The same distance\" is a claim about two lengths, so work out both and compare."
      },
      {
       "w": "$CA = \\sqrt{(5 + 1)^2 + (8 - 6)^2} = \\sqrt{36 + 4} = \\sqrt{40}$",
       "r": "Find the distance to $A$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $C(5, 8)$ to $A(-1, 6)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$CB = \\sqrt{(5 - 7)^2 + (8 - 2)^2} = \\sqrt{4 + 36} = \\sqrt{40}$",
       "r": "Do the same with $B$.",
       "m": "A1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "from $C(5, 8)$ to $B(7, 2)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$CA = CB$",
       "r": "Compare: both distances are $\\sqrt{40}$.",
       "m": "R1"
      },
      {
       "f": "[[plot -3 10 -2 10 | grid | seg -1,6 7,2 cc | dash 2,-2 | seg -1,6 5,8 | seg 5,8 7,2 | pt 3,4 sw M | pt 5,8 e C | tag -1,6 w A | tag 7,2 e B]]",
       "c": "The dashed line is the perpendicular bisector."
      },
      {
       "k": "The steps from $C$ are $6$ across, $2$ down and $2$ across, $6$ down: the same two numbers swapped."
      }
     ],
     "ans": "$CA = CB = \\sqrt{40}$ (AG)"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    7,
    8,
    9
   ],
   "calc": true
  },
  {
   "id": "r2-a-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "Renting a bike",
   "stem": "The cost of renting a bike is a linear function of time. It costs $95$ baht for $2$ hours and $185$ baht for $5$ hours. A bike can be rented for up to $10$ hours.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope and say what it means.",
     "sol": [
      {
       "p": "The two rentals are two points, (hours, baht). A rate is the slope between them."
      },
      {
       "w": "$m = \\dfrac{185 - 95}{5 - 2} = 30$",
       "r": "Use the points $(2, 95)$ and $(5, 185)$.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the change is $90$ baht over $3$ hours"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Each extra hour costs $30$ baht",
       "r": "Interpret the slope as a rate of change.",
       "m": "R1"
      },
      {
       "k": "From $95$ baht, three more hours at $30$ baht make $185$ baht."
      }
     ],
     "ans": "$30$ baht per hour"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the cost as a function, $C(t)$.",
     "sol": [
      {
       "p": "With the slope known, one of the two points gives the starting charge."
      },
      {
       "w": "$95 = 30(2) + b$",
       "r": "Put in the slope and one point.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 30$ at $(2, 95)$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$b = 35$, so $C(t) = 30t + 35$",
       "r": "Subtract $60$ from both sides.",
       "m": "A1"
      },
      {
       "k": "$C(5) = 150 + 35 = 185$, the other price."
      }
     ],
     "ans": "$C(t) = 30t + 35$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the domain and the range of $C$ in this situation.",
     "sol": [
      {
       "p": "The story limits the time. The range then follows from the costs at the ends."
      },
      {
       "w": "Domain: $0 < t \\le 10$",
       "r": "Time is positive, and at most $10$ hours.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the inputs that make sense"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$C(0) = 35$ and $C(10) = 335$",
       "r": "Find the costs at the ends of the domain.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$a = 0$ and $a = 10$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "Range: $35 < C \\le 335$",
       "r": "Note that the cost goes up all the time.",
       "m": "A1"
      },
      {
       "k": "The dearest rental is $35$ baht plus $10$ hours at $30$ baht, which is $335$."
      },
      {
       "n": "$0 \\le t \\le 10$ with $35 \\le C \\le 335$ is also accepted."
      }
     ],
     "ans": "Domain $(0, 10]$, range $(35, 335]$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Solve $C(t) = 260$ and explain the answer.",
     "sol": [
      {
       "p": "A cost is given and the time is wanted, so solve for the input."
      },
      {
       "w": "$30t + 35 = 260$, so $t = 7.5$",
       "r": "Subtract $35$, then divide by $30$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$C(t) = 260$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$260$ baht pays for $7.5$ hours",
       "r": "Explain the number: the input is time in hours.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 12 0 400 | seg 0,35 10,335 oc | pt 7.5,260 nw (7.5, 260) | xl hours t | yl cost (baht)]]",
       "c": ""
      },
      {
       "k": "After the $35$ baht charge, $225$ baht remain, and $225 \\div 30 = 7.5$."
      }
     ],
     "ans": "$t = 7.5$; $260$ baht pays for $7.5$ hours"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    3,
    5,
    7
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "r2-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The relation $\\{(1, 5), (2, 3), (2, 8), (4, 5)\\}$ is not a function. Which point can you remove to make it a function?",
   "opts": [
    {
     "t": "$(2, 8)$",
     "fb": "Then every input appears once.",
     "ok": true
    },
    {
     "t": "$(1, 5)$",
     "fb": "The input $2$ still has two outputs.",
     "ok": false,
     "y": "Looked at the output $5$, which appears twice. Outputs may repeat."
    },
    {
     "t": "It cannot be made a function",
     "fb": "Look for the input that repeats.",
     "ok": false,
     "y": "One input causes the problem, so removing one of its two points is enough."
    },
    {
     "t": "$(4, 5)$",
     "fb": "The input $2$ still has two outputs.",
     "ok": false,
     "y": "Looked at the output $5$, which appears twice. Only a repeated input breaks the rule."
    }
   ],
   "sol": [
    {
     "p": "Something breaks the rule for a function here. Look down the $x$-values for the one that causes it."
    },
    {
     "f": "[[map 1 2 4 | 3 5 8 | 1>5 2>3 2>8 4>5 | Input ; Output]]",
     "c": "Two arrows leave the input $2$. One of them has to go."
    },
    {
     "w": "The input $2$ goes to $3$ and to $8$",
     "r": "Find the input that has two outputs.",
     "rules": [
      [
       "Function",
       "each input has exactly one output",
       "the input $2$ has two outputs"
      ]
     ],
     "y": "A function is something you can rely on: the same input must always give the same result."
    },
    {
     "w": "$\\{(1, 5), (2, 3), (4, 5)\\}$",
     "r": "Remove one of the two points with $x = 2$."
    },
    {
     "k": "The inputs left are $1$, $2$ and $4$, each used once."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "For which function is $f(x + 1) = 2x + 5$?",
   "opts": [
    {
     "t": "$f(x) = 2x + 3$",
     "fb": "$2(x + 1) + 3 = 2x + 5$.",
     "ok": true
    },
    {
     "t": "$f(x) = 2x + 5$",
     "fb": "Here the input is $x$, not $x + 1$.",
     "ok": false,
     "y": "Kept the same expression, but a different input should change it."
    },
    {
     "t": "$f(x) = 2x + 7$",
     "fb": "Work out $f(x + 1)$ for this function.",
     "ok": false,
     "y": "Found the expression for the next input again, instead of going back."
    },
    {
     "t": "$f(x) = 2x + 4$",
     "fb": "Work out $f(x + 1)$ for this function.",
     "ok": false,
     "y": "Subtracted $1$ from the constant. The $1$ is inside the bracket, so the $2$ multiplies it."
    }
   ],
   "sol": [
    {
     "p": "Each option can be tested: put $x + 1$ where $x$ stands and compare with the target."
    },
    {
     "w": "$f(x + 1) = 2(x + 1) + 3$",
     "r": "Test $f(x) = 2x + 3$ by replacing $x$ with $x + 1$.",
     "rules": [
      [
       "Function notation",
       "$f(a)$ is the output when the input is $a$",
       "the input is $x + 1$"
      ]
     ],
     "y": "The brackets name what goes into the rule."
    },
    {
     "w": "$= 2x + 2 + 3 = 2x + 5$",
     "r": "Expand the bracket and add the constants.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$2$ multiplies $x + 1$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "Use one number: for $x = 0$ the target is $5$, and $f(1) = 2 + 3 = 5$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The range of $f(x) = 4 - x$ is $\\{1, 3, 6\\}$. What is its domain?",
   "opts": [
    {
     "t": "$\\{-3, -1, 2\\}$",
     "fb": "Work out $f(-3)$.",
     "ok": false,
     "y": "Subtracted the wrong way round, output minus $4$, so every sign is changed."
    },
    {
     "t": "$\\{-2, 1, 4\\}$",
     "fb": "Work out $f(4)$.",
     "ok": false,
     "y": "Two of these are right, but $f(4) = 0$, which is not in the range."
    },
    {
     "t": "$\\{-2, 1, 3\\}$",
     "fb": "$f(-2) = 6$, $f(1) = 3$ and $f(3) = 1$.",
     "ok": true
    },
    {
     "t": "$\\{1, 3, 6\\}$",
     "fb": "Those are the outputs.",
     "ok": false,
     "y": "Repeated the range. The domain holds the inputs."
    }
   ],
   "sol": [
    {
     "p": "The outputs are known, so work backwards: set the rule equal to each number in the range."
    },
    {
     "w": "$4 - x = 1$, $4 - x = 3$ and $4 - x = 6$",
     "r": "Write one equation for each output.",
     "rules": [
      [
       "Domain and range",
       "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
       "the range gives the outputs, and the domain is wanted"
      ]
     ],
     "y": "The domain is read along the horizontal axis and the range along the vertical one."
    },
    {
     "w": "$x = 3$, $x = 1$ and $x = -2$",
     "r": "Solve each one: $x$ is $4$ minus the output."
    },
    {
     "k": "Three different outputs of a line need three different inputs, and there are three."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which pair of points lies on a line with slope $0$?",
   "opts": [
    {
     "t": "$(3, -3)$ and $(8, -8)$",
     "fb": "Work out the rise.",
     "ok": false,
     "y": "The rise is $-5$ and the run is $5$, so the slope is $-1$."
    },
    {
     "t": "$(0, 0)$ and $(5, 5)$",
     "fb": "Passing through the origin does not make a slope zero.",
     "ok": false,
     "y": "This line rises $5$ for $5$ across, so its slope is $1$."
    },
    {
     "t": "$(-2, 3)$ and $(-2, 8)$",
     "fb": "Work out the run.",
     "ok": false,
     "y": "The run is $0$ here, so this line is vertical and its slope is undefined."
    },
    {
     "t": "$(3, -2)$ and $(8, -2)$",
     "fb": "The height does not change.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A fraction is $0$ when its top is $0$. For slope, the top is the change in $y$."
    },
    {
     "f": "[[plot -1 10 -5 3 | grid | fn 0*x-2 | pt 3,-2 n (3, −2) | pt 8,-2 n (8, −2) | tag 5.5,-2 s slope m]]",
     "c": "Let $m$ be the slope. There is no rise between the points."
    },
    {
     "w": "$m = \\dfrac{-2 - (-2)}{8 - 3} = \\dfrac{0}{5} = 0$",
     "r": "Find the slope through $(3, -2)$ and $(8, -2)$.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "the rise is $0$ and the run is $5$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "k": "Both points are at height $-2$, so the line through them is horizontal."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line has the intercepts $(6, 0)$ and $(0, -4)$?",
   "opts": [
    {
     "t": "$2x + 3y = 12$",
     "fb": "Test $(0, -4)$.",
     "ok": false,
     "y": "Its $y$-intercept is $(0, 4)$. The sign of the $y$-term is wrong."
    },
    {
     "t": "$6x - 4y = 0$",
     "fb": "Test $(6, 0)$.",
     "ok": false,
     "y": "Used the intercepts as coefficients. This line goes through the origin."
    },
    {
     "t": "$3x - 2y = 12$",
     "fb": "Test $(6, 0)$.",
     "ok": false,
     "y": "The coefficients are swapped, so the intercepts are $(4, 0)$ and $(0, -6)$."
    },
    {
     "t": "$2x - 3y = 12$",
     "fb": "Both points make it true.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "You do not need to draw the lines. A point is on a line when it makes the equation true, so test both points."
    },
    {
     "f": "[[plot -2 8 -6 3 | grid | fn 2*x/3-4 | pt 6,0 nw (6, 0) | pt 0,-4 e (0, −4)]]",
     "c": "Both points have to fit the equation."
    },
    {
     "w": "$2(6) - 3(0) = 12$",
     "r": "Test $(6, 0)$ in $2x - 3y = 12$.",
     "rules": [
      [
       "Point on a line",
       "a point is on a line when its coordinates make the equation true",
       "$x = 6$, $y = 0$"
      ]
     ],
     "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
    },
    {
     "w": "$2(0) - 3(-4) = 12$",
     "r": "Test $(0, -4)$ in the same equation.",
     "rules": [
      [
       "Intercepts",
       "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
       "$y = 0$ at the first point and $x = 0$ at the second"
      ]
     ],
     "y": "Every point on an axis has no distance from that axis."
    },
    {
     "k": "In the form $y = \\tfrac23x - 4$ the line starts at $-4$ and climbs $4$ in $6$ steps, so it reaches $0$ at $x = 6$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Line $p$ passes through $(0, 1)$ and $(3, 7)$. Which line is parallel to $p$?",
   "opts": [
    {
     "t": "$y = 2x - 5$",
     "fb": "Both slopes are $2$.",
     "ok": true
    },
    {
     "t": "$y = -\\dfrac{1}{2}x + 1$",
     "fb": "Compare the slopes.",
     "ok": false,
     "y": "This slope makes a right angle with $p$, because $2 \\times \\left(-\\tfrac12\\right) = -1$."
    },
    {
     "t": "$y = 6x + 1$",
     "fb": "The rise of $6$ happens over $3$ steps.",
     "ok": false,
     "y": "Used the rise, $6$, as the slope and forgot to divide by the run."
    },
    {
     "t": "$y = \\dfrac{1}{2}x - 5$",
     "fb": "Slope is rise over run.",
     "ok": false,
     "y": "Divided the run by the rise when finding the slope of $p$."
    }
   ],
   "sol": [
    {
     "p": "Parallel is about slope only, so find the slope of $p$ first and ignore the intercepts."
    },
    {
     "f": "[[plot -3 6 -2 9 | grid | fn 2*x+1 | slope 0,1 3,7 | pt 0,1 nw (0, 1) | pt 3,7 nw (3, 7) | tag 1.2,3.6 nw slope m]]",
     "c": "Let $m$ be the slope of $p$."
    },
    {
     "w": "$m = \\dfrac{7 - 1}{3 - 0} = 2$",
     "r": "Find the slope of $p$.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "$(x_1, y_1) = (0, 1)$ and $(x_2, y_2) = (3, 7)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "$y = 2x - 5$ also has slope $2$",
     "r": "Look for the same slope.",
     "rules": [
      [
       "Parallel lines",
       "$m_2 = m_1$",
       "$m_1 = 2$ and $m_2 = 2$"
      ]
     ],
     "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
    },
    {
     "k": "The two lines have the $y$-intercepts $1$ and $-5$, so they are different lines that never meet."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which point is $5$ units from $(1, 2)$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$(6, 7)$",
     "fb": "Use the distance formula.",
     "ok": false,
     "y": "Moved $5$ across and $5$ up. The straight distance is $\\sqrt{50}$, about $7.07$."
    },
    {
     "t": "$(5, 3)$",
     "fb": "The two changes are not added.",
     "ok": false,
     "y": "The changes $4$ and $1$ add to $5$, but the straight distance is $\\sqrt{17}$."
    },
    {
     "t": "$(-2, 6)$",
     "fb": "The changes are $-3$ and $4$, and $\\sqrt{9 + 16} = 5$.",
     "ok": true
    },
    {
     "t": "$(3, 5)$",
     "fb": "The two changes are not added.",
     "ok": false,
     "y": "The changes $2$ and $3$ add to $5$, but the straight distance is $\\sqrt{13}$."
    }
   ],
   "sol": [
    {
     "p": "The changes in $x$ and $y$ are the legs of a right triangle, and the distance is its hypotenuse. Test that, not their sum."
    },
    {
     "f": "[[plot -4 4 0 8 | grid | seg 1,2 -2,6 cc | guide 1,2 -2,2 | guide -2,2 -2,6 | tag 1,2 e (1, 2) | tag -2,6 w (−2, 6) | name -0.2,4.6 d | tag -0.5,2 s 3 | tag -2,4 w 4]]",
     "c": ""
    },
    {
     "w": "$d = \\sqrt{(-2 - 1)^2 + (6 - 2)^2}$",
     "r": "Let $d$ be the distance. Substitute $(1, 2)$ and $(-2, 6)$.",
     "rules": [
      [
       "Distance formula",
       "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
       "$(x_1, y_1) = (1, 2)$, $(x_2, y_2) = (-2, 6)$"
      ]
     ],
     "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
    },
    {
     "w": "$= \\sqrt{9 + 16} = \\sqrt{25} = 5$",
     "r": "Square the changes, add, then take the root."
    },
    {
     "k": "The legs $3$ and $4$ belong to the well-known right triangle with sides $3$, $4$ and $5$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has this graph?\n\n[[plot -5 9 -7 5 | grid | abs -1,3,2 | pt 3,2 n (3, 2)]]",
   "opts": [
    {
     "t": "$y = |x - 3| + 2$",
     "fb": "Look at which way the graph opens.",
     "ok": false,
     "y": "This has the right vertex but opens upward."
    },
    {
     "t": "$y = -|x - 2| + 3$",
     "fb": "Which coordinate belongs inside the bars?",
     "ok": false,
     "y": "Swapped the two coordinates of the vertex."
    },
    {
     "t": "$y = -|x + 3| + 2$",
     "fb": "Find the $x$-value that makes the bars $0$.",
     "ok": false,
     "y": "This vertex is at $(-3, 2)$. The sign inside the bars is the opposite of the coordinate."
    },
    {
     "t": "$y = -|x - 3| + 2$",
     "fb": "It opens downward from $(3, 2)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Read two things from the graph: the vertex and the direction it opens."
    },
    {
     "w": "The vertex is $(3, 2)$, so the ending is $|x - 3| + 2$",
     "r": "Subtract the $x$-coordinate inside the bars and add the $y$-coordinate outside.",
     "rules": [
      [
       "Absolute value graph",
       "$y = a|x - h| + k$ has vertex $(h, k)$",
       "$h = 3$, $k = 2$"
      ]
     ],
     "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
    },
    {
     "w": "$y = -|x - 3| + 2$",
     "r": "Put a minus sign in front, because the graph falls $1$ for each step away from the vertex.",
     "rules": [
      [
       "Reflection in the x-axis",
       "$y = -f(x)$",
       "the opening is turned downward"
      ]
     ],
     "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
    },
    {
     "k": "At $x = 5$ the graph is at height $0$, and $-|5 - 3| + 2 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Arrows and cars",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Does this mapping diagram show a function? Explain.\n\n[[map 1 2 3 | 4 5 | 1>4 1>5 2>5 3>4 | Input ; Output]]",
     "sol": [
      {
       "p": "Follow the arrows that leave each input. The arrows that arrive at an output do not matter."
      },
      {
       "w": "Two arrows leave the input $1$, to $4$ and to $5$",
       "r": "Count the arrows from each input.",
       "m": "M1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "the input $1$ has two outputs"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "It is not a function.",
       "r": "Give the conclusion with this reason.",
       "m": "R1"
      },
      {
       "k": "Without the arrow from $1$ to $5$, each input would have one arrow, so that arrow is the problem."
      }
     ],
     "ans": "No"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A relation pairs each car in a parking lot with its number of doors. Is it always a function? Explain.",
     "sol": [
      {
       "p": "Decide what the input is, then ask if one input could ever have two different outputs."
      },
      {
       "f": "[[map A B C | 2 4 | A>4 B>4 C>2 | Car ; Doors]]",
       "c": "For example, one arrow leaves each car."
      },
      {
       "w": "The input is a car, and the output is its number of doors",
       "r": "Name the input and the output.",
       "m": "M1"
      },
      {
       "w": "Each car has exactly one number of doors, so it is a function.",
       "r": "Give the reason and the conclusion.",
       "m": "R1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "one car, one number of doors"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "k": "Many cars have $4$ doors, but that only repeats an output, which is allowed."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Filling a fish tank",
   "stem": "The depth of the water in a fish tank, in centimeters, after $t$ minutes is $D(t) = 15 + 2.5t$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $D(t) = 40$ and explain what the answer means.",
     "sol": [
      {
       "p": "The number $40$ stands where the output is, so it is a depth. The time is what you are looking for."
      },
      {
       "f": "[[plot 0 16 0 60 | fn 2.5*x+15 ; 0 16 | guide 10,0 10,40 | guide 0,40 10,40 | pt 10,40 nw (?, 40) | xl time t (min) | yl depth D (cm)]]",
       "c": ""
      },
      {
       "w": "$15 + 2.5t = 40$, so $2.5t = 25$",
       "r": "Write the rule equal to $40$. Subtract $15$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the output is $40$ and the input is wanted"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$t = 10$. The water is $40$ cm deep after $10$ minutes.",
       "r": "Divide by $2.5$ and use the units.",
       "m": "A1"
      },
      {
       "k": "In $10$ minutes the depth grows by $25$ cm, from $15$ cm to $40$ cm."
      }
     ],
     "ans": "$t = 10$; the water is $40$ cm deep after $10$ minutes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $D(12) - D(8)$ and explain what it means.",
     "sol": [
      {
       "p": "Each value is a depth at one time, so their difference tells how the depth changed between the two times."
      },
      {
       "f": "[[plot 0 16 0 60 | fn 2.5*x+15 ; 0 16 | slope 8,35 12,45 | pt 8,35 nw (8, 35) | pt 12,45 nw (12, 45) | xl time t (min) | yl depth D (cm)]]",
       "c": "$D(12) - D(8)$ is the height of the triangle."
      },
      {
       "w": "$D(12) - D(8) = 45 - 35 = 10$",
       "r": "Put in $t = 12$ and $t = 8$, then subtract.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$D(12) = 15 + 30$ and $D(8) = 15 + 20$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "The water rises $10$ cm from minute $8$ to minute $12$.",
       "r": "Say what the difference measures.",
       "m": "R1"
      },
      {
       "k": "The depth grows $2.5$ cm each minute, and $4 \\times 2.5 = 10$."
      }
     ],
     "ans": "$10$; the water rises $10$ cm between $8$ and $12$ minutes"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A curve with two ends",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "The whole graph of a function is shown. Find its domain and its range.\n\n[[plot -6 5 -6 6 | grid | fn -0.5*(x+1)^2+4 ; -4 3 | open -4,-0.5 | pt 3,-4 e (3, −4) | tag -1,4 n (−1, 4) | tag -4,-0.5 w (−4, −0.5)]]",
     "sol": [
      {
       "p": "Look across for the domain and up for the range. The ends give the domain, but the greatest height is not at an end."
      },
      {
       "f": "[[plot -6 5 -6 6 | grid | fn -0.5*(x+1)^2+4 ; -4 3 | guide -4,-0.5 -4,0 | guide 3,-4 3,0 | open -4,-0.5 | pt 3,-4 e (3, −4) | seg -4,0 3,0 oc]]",
       "c": "The domain is the shadow on the $x$-axis."
      },
      {
       "w": "Domain: $(-4, 3]$",
       "r": "Read across from the open circle at $x = -4$ to the closed point at $x = 3$.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the inputs run from $-4$ to $3$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "f": "[[plot -6 5 -6 6 | grid | fn -0.5*(x+1)^2+4 ; -4 3 | guide 3,-4 0,-4 | guide -1,4 0,4 | open -4,-0.5 | pt 3,-4 e | pt -1,4 nw | seg 0,-4 0,4 cc]]",
       "c": "The range is the shadow on the $y$-axis."
      },
      {
       "w": "The lowest height is $-4$ and the highest is $4$",
       "r": "Look for the lowest and highest points of the whole graph.",
       "m": "M1"
      },
      {
       "w": "Range: $[-4, 4]$",
       "r": "Include both heights, because the graph reaches each of them.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "both $-4$ and $4$ are reached"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "The height $-0.5$ at the open end is no problem for the range, because the curve passes that height again near $x = 2$."
      },
      {
       "n": "The range does not come from the two ends. The top of the curve is higher than both."
      }
     ],
     "ans": "Domain $(-4, 3]$, range $[-4, 4]$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two trails",
   "stem": "The height of a trail, $y$ meters, depends on the distance walked across the map, $x$ meters. Trail $A$ is a line through $(200, 140)$ and $(800, 230)$. Trail $B$ is the line $3x - 25y = -2000$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of trail $A$ and say what it means.",
     "sol": [
      {
       "p": "Two points are given, so compare the change in height with the change in distance."
      },
      {
       "f": "[[plot 0 1000 0 280 | fn 0.15*x+110 | slope 200,140 800,230 | pt 200,140 nw | pt 800,230 nw | tag 420,175 nw slope m | xl distance x (m) | yl height y (m)]]",
       "c": "Let $m$ be the slope. The two scales are different, so the trail looks steeper than it is."
      },
      {
       "w": "$m = \\dfrac{230 - 140}{800 - 200} = \\dfrac{90}{600} = 0.15$",
       "r": "Substitute the two points.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (200, 140)$, $(x_2, y_2) = (800, 230)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "The trail climbs $0.15$ m for each meter across.",
       "r": "Use the units: meters up for each meter across.",
       "m": "R1"
      },
      {
       "k": "In $600$ m across, the climb is $600 \\times 0.15 = 90$ m."
      }
     ],
     "ans": "$0.15$; the trail rises $0.15$ m for every $1$ m across"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Which trail is steeper?",
     "sol": [
      {
       "p": "The equation of $B$ hides its slope. Get $y$ alone, then compare the two slopes."
      },
      {
       "w": "$-25y = -3x - 2000$",
       "r": "Subtract $3x$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$y = \\dfrac{3}{25}x + 80$, so the slope of $B$ is $0.12$",
       "r": "Divide every term by $-25$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\tfrac{3}{25} = 0.12$ and $b = 80$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$0.15 > 0.12$, so trail $A$ is steeper",
       "r": "Compare the sizes of the slopes.",
       "m": "R1",
       "rules": [
        [
         "Steepness of a line",
         "the line with the greater $|m|$ is steeper",
         "$0.15$ and $0.12$"
        ]
       ],
       "y": "The size of the slope is the rise for each step across. The sign only says whether the line goes up or down."
      },
      {
       "f": "[[plot 0 1000 0 280 | fn 0.15*x+110 | fd 0.12*x+80 | tag 700,215 nw A | tag 700,164 se B | xl distance x (m) | yl height y (m)]]",
       "c": "Trail A climbs a little faster."
      },
      {
       "k": "Over $100$ m across, trail $A$ climbs $15$ m and trail $B$ climbs only $12$ m."
      }
     ],
     "ans": "Trail $A$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "From a graph to an equation",
   "stem": "The graph shows a line with two marked points.\n\n[[plot -5 7 -3 7 | grid | line -0.6667,3.3333 | pt -1,4 ne (−1, 4) | pt 2,2 ne (2, 2)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation of the line in point-slope form.",
     "sol": [
      {
       "p": "Point-slope form needs one point and the slope. Count the slope from one marked point to the other."
      },
      {
       "f": "[[plot -5 7 -3 7 | grid | fn -0.66667*x+3.33333 | slope -1,4 2,2 | pt -1,4 ne | pt 2,2 ne]]",
       "c": ""
      },
      {
       "w": "Slope: $\\dfrac{2 - 4}{2 - (-1)} = -\\dfrac{2}{3}$",
       "r": "Go down $2$ and right $3$ from $(-1, 4)$ to $(2, 2)$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (-1, 4)$, $(x_2, y_2) = (2, 2)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y - 4 = -\\dfrac{2}{3}(x + 1)$",
       "r": "Put the slope and the point $(-1, 4)$ into the form.",
       "m": "A1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = -\\tfrac23$, $x_1 = -1$, $y_1 = 4$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "k": "At $x = 2$ the right side is $-2$, so $y = 2$, the other marked point."
      },
      {
       "n": "Using the other point gives $y - 2 = -\\dfrac{2}{3}(x - 2)$, which is the same line."
      }
     ],
     "ans": "$y - 4 = -\\dfrac{2}{3}(x + 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the $x$-intercept of the line.",
     "sol": [
      {
       "p": "The line meets the $x$-axis where the height is $0$."
      },
      {
       "f": "[[plot -5 7 -3 7 | grid | fn -0.66667*x+3.33333 | pt -1,4 ne | pt 5,0 ne (?, 0)]]",
       "c": ""
      },
      {
       "w": "$0 - 4 = -\\dfrac{2}{3}(x + 1)$",
       "r": "Put $y = 0$ into the equation.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $x$-axis $y = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$x + 1 = 6$, so $x = 5$",
       "r": "Multiply both sides by $-\\tfrac32$, then subtract $1$.",
       "m": "A1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "$-4 \\times \\left(-\\tfrac32\\right) = 6$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "k": "From $(2, 2)$, one more move of right $3$ and down $2$ lands on $(5, 0)$."
      }
     ],
     "ans": "$(5, 0)$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Intercepts and a missing coordinate",
   "stem": "A line has the equation $4x - 5y = -20$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find both intercepts and draw the line.",
     "sol": [
      {
       "p": "In standard form each intercept takes one short step, and two points are enough to draw a line."
      },
      {
       "w": "$y = 0$ gives $x = -5$, and $x = 0$ gives $y = 4$",
       "r": "Put each variable equal to $0$ in turn.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$4x = -20$ and $-5y = -20$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "[[plot -8 4 -3 8 | grid | line 0.8,4 | pt -5,0 se (−5, 0) | pt 0,4 se (0, 4)]]",
       "r": "Draw the line through both intercepts.",
       "m": "A1"
      },
      {
       "k": "The slope from the drawing is $\\tfrac45$, and $y = \\tfrac45x + 4$ has the same slope."
      }
     ],
     "ans": "$(-5, 0)$ and $(0, 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The point $(k, 8)$ is on the line. Find $k$.",
     "sol": [
      {
       "p": "The coordinates of a point on the line fit its equation, so put both of them in."
      },
      {
       "w": "$4k - 5(8) = -20$",
       "r": "Substitute $x = k$ and $y = 8$.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = k$, $y = 8$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$4k = 20$, so $k = 5$",
       "r": "Add $40$ to both sides, then divide by $4$.",
       "m": "A1"
      },
      {
       "k": "From $(0, 4)$, going right $5$ at slope $\\tfrac45$ climbs $4$, to height $8$."
      }
     ],
     "ans": "$k = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "An intercept and a point",
   "stem": "A line has the $x$-intercept $6$ and passes through $(-2, 4)$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its equation in slope-intercept form.",
     "sol": [
      {
       "p": "An $x$-intercept is a point as well, so two points are known."
      },
      {
       "f": "[[plot -4 9 -3 7 | grid | fn -0.5*x+3 | slope -2,4 6,0 | pt -2,4 ne | pt 6,0 ne | pt 0,3 sw (0, b) | tag 7.5,-0.8 ne slope m]]",
       "c": "Let $m$ be the slope and $b$ the $y$-intercept."
      },
      {
       "w": "$m = \\dfrac{4 - 0}{-2 - 6} = -\\dfrac{1}{2}$",
       "r": "Use the points $(6, 0)$ and $(-2, 4)$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (6, 0)$, $(x_2, y_2) = (-2, 4)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$0 = -\\dfrac{1}{2}(6) + b$, so $b = 3$",
       "r": "Put $(6, 0)$ into $y = mx + b$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\tfrac12$, $x = 6$, $y = 0$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = -\\dfrac{1}{2}x + 3$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "k": "The other point fits too: $-\\tfrac12(-2) + 3 = 4$."
      }
     ],
     "ans": "$y = -\\dfrac{1}{2}x + 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The point $(c, -5)$ is on this line. Find $c$.",
     "sol": [
      {
       "p": "The height is given and the $x$-value is missing, so put $-5$ in place of $y$ and solve."
      },
      {
       "f": "[[plot -4 20 -8 7 | grid | fn -0.5*x+3 | guide 0,-5 16,-5 | guide 16,0 16,-5 | pt 16,-5 ne (c, −5) | pt 6,0 ne]]",
       "c": ""
      },
      {
       "w": "$-5 = -\\dfrac{1}{2}c + 3$",
       "r": "Substitute $x = c$ and $y = -5$.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = c$, $y = -5$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$-8 = -\\dfrac{1}{2}c$, so $c = 16$",
       "r": "Subtract $3$, then multiply both sides by $-2$.",
       "m": "A1"
      },
      {
       "k": "From $(6, 0)$ to $(16, -5)$ the line goes right $10$ and down $5$, which is slope $-\\tfrac12$."
      }
     ],
     "ans": "$c = 16$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Compare, then write",
   "stem": "Line $p$ is $y = \\dfrac{2}{5}x + 1$, and line $q$ is $5x + 2y = 8$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $p$ and $q$ are perpendicular.",
     "sol": [
      {
       "p": "Perpendicular lines are recognized by their slopes. The slope of $p$ can be read, and $q$ needs $y$ alone."
      },
      {
       "w": "$2y = -5x + 8$, so $y = -\\dfrac{5}{2}x + 4$",
       "r": "Subtract $5x$, then divide every term by $2$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "the slope of $q$ is $-\\tfrac52$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$\\dfrac{2}{5} \\times \\left(-\\dfrac{5}{2}\\right) = -1$, so $p \\perp q$",
       "r": "Multiply the slopes.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac25$, $m_2 = -\\tfrac52$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "f": "[[plot -5 8 -5 7 | grid | fn 0.4*x+1 | fd -2.5*x+4 | tag 5.5,3.3 nw p | tag 2.6,-3 e q]]",
       "c": "The two lines meet at a right angle."
      },
      {
       "k": "The rise and run are swapped, $2$ over $5$ and $5$ over $2$, and one sign is different."
      }
     ],
     "ans": "The product of the slopes is $-1$ (AG)"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the equation of the line parallel to $q$ through $(4, -3)$.",
     "sol": [
      {
       "p": "Parallel to $q$ means that the slope is copied. The point then fixes the height."
      },
      {
       "f": "[[plot -3 9 -6 8 | grid | fd -2.5*x+4 | fn -2.5*x+7 | pt 4,-3 ne (4, −3) | pt 0,7 ne (0, b) | tag 1.3,0.6 w q | tag 2.4,1.2 ne slope m]]",
       "c": "Let $m$ be the slope and $b$ the $y$-intercept. The new line is parallel to the dashed line $q$."
      },
      {
       "w": "Slope of $q$: $-\\dfrac{5}{2}$, so $m = -\\dfrac{5}{2}$",
       "r": "Use the same slope as $5x + 2y = 8$, which is $y = -\\tfrac52x + 4$.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = m_2 = -\\tfrac52$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "$-3 = -\\dfrac{5}{2}(4) + b$",
       "r": "Put $(4, -3)$ into $y = mx + b$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$x = 4$, $y = -3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$b = 7$, so $y = -\\dfrac{5}{2}x + 7$",
       "r": "Add $10$ to both sides.",
       "m": "A1"
      },
      {
       "k": "In the form of $q$ this is $5x + 2y = 14$, and $5(4) + 2(-3) = 14$."
      }
     ],
     "ans": "$y = -\\dfrac{5}{2}x + 7$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A path with a fountain",
   "stem": "A straight path goes from $P(-5, 6)$ to $Q$. A fountain, $M(1, -2)$, is exactly in the middle of the path. The units are meters.\n\n[[plot -8 10 -12 8 | seg -5,6 1,-2 cc | pt -5,6 ne P(−5, 6) | pt 1,-2 ne M(1, −2) | step 2 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the coordinates of $Q$.",
     "sol": [
      {
       "p": "From $P$ to $M$ is half of the path, so the same move again leads from $M$ to $Q$."
      },
      {
       "w": "From $P$ to $M$: right $6$ and down $8$",
       "r": "Subtract the coordinates of $P$ from those of $M$.",
       "m": "M1"
      },
      {
       "w": "$Q = (1 + 6, -2 - 8) = (7, -10)$",
       "r": "Make the same move from $M$.",
       "m": "A1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$M = (1, -2)$ is the mean of $P$ and $Q$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "k": "The means are $\\dfrac{-5 + 7}{2} = 1$ and $\\dfrac{6 + (-10)}{2} = -2$."
      }
     ],
     "ans": "$Q(7, -10)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the length of the whole path.",
     "sol": [
      {
       "p": "It is enough to measure the half from $P$ to $M$ and double it."
      },
      {
       "w": "$PM = \\sqrt{(1 - (-5))^2 + (-2 - 6)^2}$",
       "r": "Substitute $P$ and $M$.",
       "m": "M1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(x_1, y_1) = (-5, 6)$, $(x_2, y_2) = (1, -2)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "w": "$PM = \\sqrt{36 + 64} = 10$",
       "r": "Square, add and take the root.",
       "m": "A1"
      },
      {
       "w": "$2 \\times 10 = 20$ m",
       "r": "Double it, because $M$ is the middle.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 10 -12 8 | seg -5,6 7,-10 cc | pt -5,6 ne P(−5, 6) | pt 1,-2 ne M(1, −2) | pt 7,-10 ne Q(7, −10) | step 2 2]]",
       "c": ""
      },
      {
       "k": "Directly from $P$ to $Q$ the changes are $12$ and $-16$, and $\\sqrt{144 + 256} = 20$."
      }
     ],
     "ans": "$20$ m"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Find the stretch",
   "stem": "The graph of $y = a|x + 2| + 3$ passes through $(0, -1)$.\n\n[[plot -7 3 -6 5 | grid | abs -2,-2,3 | pt 0,-1 e (0, −1)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$.",
     "sol": [
      {
       "p": "The point must fit the equation, and then $a$ is the only letter left."
      },
      {
       "w": "$-1 = a|0 + 2| + 3$",
       "r": "Substitute $x = 0$ and $y = -1$.",
       "m": "M1",
       "rules": [
        [
         "Absolute value graph",
         "$y = a|x - h| + k$ has vertex $(h, k)$",
         "$h = -2$, $k = 3$"
        ]
       ],
       "y": "The bars are smallest, $0$, when $x = h$, and there $y = k$."
      },
      {
       "w": "$2a = -4$, so $a = -2$",
       "r": "Subtract $3$, then divide by $2$.",
       "m": "A1"
      },
      {
       "k": "The graph falls $4$ in the $2$ steps from the vertex to $(0, -1)$, which is $2$ for each step."
      }
     ],
     "ans": "$a = -2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the $x$-intercepts of the graph of $y = -2|x + 2| + 3$.",
     "sol": [
      {
       "p": "Put $y = 0$ and get the bars alone. The graph shows that there are two answers, one on each side of the vertex."
      },
      {
       "f": "[[plot -7 3 -6 5 | grid | abs -2,-2,3 | pt -3.5,0 nw (?, 0) | pt -0.5,0 ne (?, 0)]]",
       "c": "There is one $x$-intercept on each side of the vertex."
      },
      {
       "w": "$2|x + 2| = 3$, so $|x + 2| = \\dfrac{3}{2}$",
       "r": "Put $y = 0$, add $2|x + 2|$ to both sides, then divide by $2$.",
       "m": "M1"
      },
      {
       "w": "$x + 2 = \\dfrac{3}{2}$ gives $x = -\\dfrac{1}{2}$",
       "r": "Solve the positive case.",
       "m": "A1",
       "rules": [
        [
         "Absolute value equation",
         "$|A| = k$ with $k > 0$ gives $A = k$ or $A = -k$, for any expression $A$",
         "$A = x + 2$, $k = \\tfrac32$"
        ]
       ],
       "y": "Two numbers are $k$ units from zero, one on each side."
      },
      {
       "w": "$x + 2 = -\\dfrac{3}{2}$ gives $x = -\\dfrac{7}{2}$",
       "r": "Solve the negative case.",
       "m": "A1"
      },
      {
       "k": "Halfway between the two answers is $-2$, the line of symmetry of the graph."
      }
     ],
     "ans": "$\\left(-\\dfrac{1}{2}, 0\\right)$ and $\\left(-\\dfrac{7}{2}, 0\\right)$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A right triangle on a grid",
   "stem": "A triangle has the corners $A(-3, 1)$, $B(5, 5)$ and $C(7, 1)$.\n\n[[plot -5 9 -2 7 | grid | poly -3,1 7,1 5,5 | tag -3,1 w A | tag 7,1 e C | tag 5,5 n B]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of $AB$.",
     "sol": [
      {
       "p": "Both points are known, so compare the rise with the run."
      },
      {
       "w": "Slope of $AB$: $\\dfrac{5 - 1}{5 - (-3)} = \\dfrac{4}{8}$",
       "r": "Substitute $A$ and $B$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (-3, 1)$, $(x_2, y_2) = (5, 5)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$\\dfrac{4}{8} = \\dfrac{1}{2}$",
       "r": "Divide top and bottom by $4$.",
       "m": "A1"
      },
      {
       "k": "On the grid, $AB$ climbs $1$ square for every $2$ across."
      }
     ],
     "ans": "$\\dfrac{1}{2}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that the angle at $B$ is a right angle.",
     "sol": [
      {
       "p": "A right angle means that the two sides meeting at $B$ are perpendicular, so compare their slopes."
      },
      {
       "w": "Slope of $BC$: $\\dfrac{1 - 5}{7 - 5} = -2$",
       "r": "Find the slope of the other side at $B$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (5, 5)$, $(x_2, y_2) = (7, 1)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$\\dfrac{1}{2} \\times (-2) = -1$, so $AB \\perp BC$",
       "r": "Multiply the slopes of the two sides.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = \\tfrac12$, $m_2 = -2$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "The squared lengths agree: $AB^2 + BC^2 = 80 + 20 = 100$, and $AC^2 = 10^2$."
      }
     ],
     "ans": "$AB$ and $BC$ are perpendicular (AG)"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "$M$ is the midpoint of $AC$. Show that $M$ is the same distance from $A$ and from $B$.",
     "sol": [
      {
       "p": "Find $M$ first. $A$ and $M$ are at the same height, so only $MB$ needs the distance formula."
      },
      {
       "f": "[[plot -5 9 -2 7 | grid | poly -3,1 7,1 5,5 | seg 2,1 5,5 cc | tag -3,1 w A | tag 7,1 e C | tag 5,5 n B | tag 2,1 s M]]",
       "c": "Mark $M$ halfway along $AC$, then join it to $B$."
      },
      {
       "w": "$M = \\left(\\dfrac{-3 + 7}{2}, \\dfrac{1 + 1}{2}\\right) = (2, 1)$",
       "r": "Take the means of the coordinates of $A$ and $C$.",
       "m": "M1",
       "rules": [
        [
         "Midpoint formula",
         "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
         "$(x_1, y_1) = (-3, 1)$, $(x_2, y_2) = (7, 1)$"
        ]
       ],
       "y": "The midpoint is halfway across and halfway up, so each of its coordinates is the mean of the two ends."
      },
      {
       "w": "$MA = 2 - (-3) = 5$",
       "r": "Subtract the $x$-coordinates, because $MA$ is horizontal.",
       "m": "A1"
      },
      {
       "w": "$MB = \\sqrt{(5 - 2)^2 + (5 - 1)^2} = \\sqrt{25} = 5$",
       "r": "Substitute $M$ and $B$.",
       "m": "A1",
       "rules": [
        [
         "Distance formula",
         "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
         "$(x_1, y_1) = (2, 1)$, $(x_2, y_2) = (5, 5)$"
        ]
       ],
       "y": "The two differences are the legs of a right triangle, and the distance is its hypotenuse."
      },
      {
       "k": "$M$ is also $5$ from $C$, so a circle with center $M$ passes through all three corners."
      }
     ],
     "ans": "$MA = MB = 5$ (AG)"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Find the equation of the line through $C$ that is parallel to $AB$.",
     "sol": [
      {
       "p": "Copy the slope of $AB$, then use $C$ to place the line."
      },
      {
       "w": "$y - 1 = \\dfrac{1}{2}(x - 7)$",
       "r": "Use slope $\\tfrac12$ and the point $C(7, 1)$.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = m_2 = \\tfrac12$"
        ],
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$m = \\tfrac12$, $x_1 = 7$, $y_1 = 1$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart.\nThe slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = \\dfrac{1}{2}x - \\dfrac{7}{2} + 1$",
       "r": "Expand the bracket and add $1$ to both sides.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\tfrac12$ multiplies $x - 7$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = \\dfrac{1}{2}x - \\dfrac{5}{2}$",
       "r": "Combine the constants.",
       "m": "A1"
      },
      {
       "k": "At $x = 7$ the height is $\\tfrac72 - \\tfrac52 = 1$, which is $C$."
      }
     ],
     "ans": "$y = \\dfrac{1}{2}x - \\dfrac{5}{2}$"
    }
   ],
   "marks": 10,
   "pages": [
    4,
    7,
    8,
    9
   ],
   "calc": true
  },
  {
   "id": "r2-b-s-f12",
   "type": "frq",
   "level": "Multistage",
   "title": "A plane comes down",
   "stem": "The height of a plane is a linear function of time, from the start of its descent until it lands. After $4$ minutes it is at $8400$ m, and after $10$ minutes it is at $4800$ m.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope and say what it means.",
     "sol": [
      {
       "p": "Each piece of information is a pair (time, height), so there are two points on the line."
      },
      {
       "w": "$m = \\dfrac{4800 - 8400}{10 - 4} = -600$",
       "r": "Use $(4, 8400)$ and $(10, 4800)$.",
       "m": "A1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the change in height is $-3600$ m in $6$ minutes"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "The plane goes down $600$ m each minute.",
       "r": "Explain the minus sign and the units.",
       "m": "R1"
      },
      {
       "k": "Six minutes at $600$ m each make $3600$ m, the drop from $8400$ to $4800$."
      }
     ],
     "ans": "$-600$; it goes down $600$ m each minute"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the height as a function, $H(t)$, of the time $t$ in minutes.",
     "sol": [
      {
       "p": "The rate is known. The height at the start, $t = 0$, is still missing."
      },
      {
       "w": "$8400 = -600(4) + b$, so $b = 10\\,800$",
       "r": "Put $(4, 8400)$ into $y = mx + b$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -600$, $x = 4$, $y = 8400$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$H(t) = -600t + 10\\,800$",
       "r": "Use the letters of the situation, $H$ and $t$.",
       "m": "A1"
      },
      {
       "k": "$H(10) = -6000 + 10\\,800 = 4800$, as given."
      }
     ],
     "ans": "$H(t) = -600t + 10\\,800$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the domain and the range of $H$ in this situation.",
     "sol": [
      {
       "p": "The situation starts at $t = 0$ and stops when the plane is on the ground, so find that time."
      },
      {
       "w": "$-600t + 10\\,800 = 0$, so $t = 18$",
       "r": "Find when the height is $0$.",
       "m": "M1"
      },
      {
       "w": "Domain: $[0, 18]$",
       "r": "List the times from the start to the landing.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the inputs are times in minutes"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Range: $[0, 10\\,800]$",
       "r": "List the heights from the ground to the start.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "the plane reaches both end values"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "f": "[[plot 0 20 0 12000 | seg 0,10800 18,0 cc | step 4 2000 | xl t (min) | yl H (m)]]",
       "c": ""
      },
      {
       "k": "From $10\\,800$ m at $600$ m a minute, the plane needs $10\\,800 \\div 600 = 18$ minutes."
      }
     ],
     "ans": "Domain $[0, 18]$, range $[0, 10\\,800]$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Solve $H(t) = 3000$ and explain the answer.",
     "sol": [
      {
       "p": "Now a height is given and the time is wanted."
      },
      {
       "w": "$-600t + 10\\,800 = 3000$, so $t = 13$",
       "r": "Subtract $10\\,800$, then divide by $-600$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the output is $3000$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "The plane is $3000$ m high $13$ minutes after it starts to come down.",
       "r": "Use the units of $t$ and $H$.",
       "m": "R1"
      },
      {
       "k": "There are $5$ minutes left until $t = 18$, and $5 \\times 600 = 3000$."
      }
     ],
     "ans": "$t = 13$; it is at $3000$ m after $13$ minutes"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    3,
    5,
    7
   ],
   "calc": true
  }
 ]
};
