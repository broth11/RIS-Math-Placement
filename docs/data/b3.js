window.UNITS=window.UNITS||{};
window.UNITS.b3={
 "id": "b3",
 "no": 3,
 "title": "Graphing Linear Functions",
 "pages": [
  {
   "n": 1,
   "title": "Is it a function?",
   "skills": "3.01",
   "topic": "Functions",
   "uses": [],
   "goal": "Decide from points or a graph whether each input has exactly one output.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What makes a relation a function?",
     "opts": [
      {
       "t": "Every number can be an input",
       "fb": "A function may have a limited set of inputs.",
       "ok": false,
       "y": "Mixed up the idea of a function with the size of its domain."
      },
      {
       "t": "Each output has exactly one input",
       "fb": "Two inputs may share an output. For example, $y = x^2$ is a function.",
       "ok": false,
       "y": "Turned the test round and limited how often an output may be used."
      },
      {
       "t": "Each input has exactly one output",
       "fb": "No $x$-value may be paired with two different $y$-values.",
       "ok": true
      },
      {
       "t": "Its graph is a straight line",
       "fb": "Curves and separate points can be functions too.",
       "ok": false,
       "y": "Thought that only straight-line graphs count."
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
     "id": "b3-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which table shows a relation that is **not** a function?",
     "opts": [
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
      },
      {
       "t": "$x$: $0, 2, 4, 6$ and $y$: $1, 3, 1, 3$",
       "fb": "Outputs may repeat.",
       "ok": false,
       "y": "Saw outputs that repeat and treated them as repeated inputs."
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
     "id": "b3-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The vertical line $x = 2$ meets a graph at two points. What does this tell you?",
     "opts": [
      {
       "t": "The graph is a parabola",
       "fb": "Other graphs, such as circles, do this too.",
       "ok": false,
       "y": "Named a shape, but two hits on a vertical line do not fix the shape."
      },
      {
       "t": "The graph is not a function",
       "fb": "The input $2$ has two outputs.",
       "ok": true
      },
      {
       "t": "You need to check more vertical lines before you can decide",
       "fb": "One failure is enough.",
       "ok": false,
       "y": "Thought that one failing line is not enough evidence."
      },
      {
       "t": "The graph is a function",
       "fb": "A function meets every vertical line at most once.",
       "ok": false,
       "y": "Missed that two points on one vertical line are two outputs for one input."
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
     "id": "b3-p1-f1",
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
     "id": "b3-p1-f2",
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
     "id": "b3-p1-f3",
     "type": "frq",
     "level": "Advanced",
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
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Linear or nonlinear?",
   "skills": "3.02",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Look for a constant rate of change in a table, an equation or a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which table shows a linear function?",
     "opts": [
      {
       "t": "$x$: $0, 1, 3, 6$ and $y$: $2, 4, 6, 8$",
       "fb": "The changes in $x$ are not equal, so compare the rates.",
       "ok": false,
       "y": "Looked at the changes in $y$ only."
      },
      {
       "t": "$x$: $0, 2, 4, 6$ and $y$: $1, 7, 13, 19$",
       "fb": "$y$ goes up by $6$ each time $x$ goes up by $2$.",
       "ok": true
      },
      {
       "t": "$x$: $0, 2, 4, 6$ and $y$: $0, 4, 16, 36$",
       "fb": "The changes in $y$ are $4$, $12$ and $20$.",
       "ok": false,
       "y": "Saw that $y$ always increases, and thought that was enough."
      },
      {
       "t": "$x$: $0, 2, 4, 6$ and $y$: $1, 3, 9, 27$",
       "fb": "Here $y$ is multiplied by $3$ each time.",
       "ok": false,
       "y": "Took a constant multiplier for a constant change."
      }
     ],
     "sol": [
      {
       "p": "In a linear function, equal steps in $x$ give equal changes in $y$. Look at both rows of each table."
      },
      {
       "w": "$7 - 1 = 6$, $\\; 13 - 7 = 6$, $\\; 19 - 13 = 6$",
       "r": "Find the changes in $y$ in the first table, where the steps in $x$ are all $2$.",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "each step of $2$ in $x$ adds $6$ to $y$"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "k": "The slope is $\\dfrac{6}{2} = 3$, and $y = 3x + 1$ gives $19$ at $x = 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b3-p2-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which equation is **not** linear?",
     "opts": [
      {
       "t": "$y = 6$",
       "fb": "This is a horizontal line.",
       "ok": false,
       "y": "Thought that a line must have an $x$ in its equation."
      },
      {
       "t": "$3x + y = 7$",
       "fb": "This is $y = -3x + 7$, which is a line.",
       "ok": false,
       "y": "Expected every line to start with $y =$."
      },
      {
       "t": "$y = \\dfrac{x}{4}$",
       "fb": "This is $y = \\tfrac14 x$, which is a line.",
       "ok": false,
       "y": "Thought that a fraction always makes a curve."
      },
      {
       "t": "$y = \\dfrac{4}{x}$",
       "fb": "$x$ is in the denominator, so the graph is a curve.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A linear equation can be written as $y = mx + b$. Try to write each one that way."
      },
      {
       "w": "$y = \\tfrac14 x$, $\\; y = -3x + 7$ and $y = 0x + 6$",
       "r": "Rewrite the three equations that fit the form.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m$ is $\\tfrac14$, $-3$ and $0$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = \\dfrac{4}{x}$ cannot be written this way",
       "r": "Dividing by $x$ is not multiplying $x$ by a number."
      },
      {
       "k": "At $x = 1, 2, 4$ it gives $y = 4, 2, 1$. The rates of change are $-2$ and $-\\tfrac12$, which are not equal."
      }
     ],
     "marks": 1
    },
    {
     "id": "b3-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "| $x$ ¦ $1$ ¦ $2$ ¦ $5$ ¦ $7$ |\n| $y$ ¦ $3$ ¦ $8$ ¦ $23$ ¦ $33$ |\n\nA student says that this function is not linear, because $y$ goes up by $5$, $15$ and $10$. What is the best reply?",
     "opts": [
      {
       "t": "The student is right",
       "fb": "The steps in $x$ are not equal, so the changes in $y$ need not be equal.",
       "ok": false,
       "y": "Expected equal changes in $y$ for unequal steps in $x$."
      },
      {
       "t": "You cannot tell from a table",
       "fb": "Four points are enough to compare the rates.",
       "ok": false,
       "y": "Thought that a graph is always needed."
      },
      {
       "t": "It is linear: the rate of change is $5$ between every two points",
       "fb": "Compare the change in $y$ with the change in $x$.",
       "ok": true
      },
      {
       "t": "It is linear, because $y$ always goes up",
       "fb": "A curve can go up too.",
       "ok": false,
       "y": "Thought that increasing means linear."
      }
     ],
     "sol": [
      {
       "p": "The $x$-values are not equally spaced, so divide each change in $y$ by its change in $x$."
      },
      {
       "w": "$\\dfrac{5}{1} = 5$, $\\; \\dfrac{15}{3} = 5$, $\\; \\dfrac{10}{2} = 5$",
       "r": "Divide the changes for each pair of neighbors.",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$y_2 - y_1$ over $x_2 - x_1$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "k": "$y = 5x - 2$ fits every column: $5(7) - 2 = 33$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two tables",
     "stem": "Say if each table shows a linear function. Give a reason.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ |\n| $y$ ¦ $10$ ¦ $7$ ¦ $4$ ¦ $1$ |",
       "sol": [
        {
         "p": "The steps in $x$ are equal, so you only need to compare the changes in $y$."
        },
        {
         "w": "The changes in $y$ are $-3$, $-3$ and $-3$",
         "r": "Subtract each value from the next.",
         "m": "M1"
        },
        {
         "w": "The changes are equal, so it is linear",
         "r": "State the reason.",
         "m": "R1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "equal steps of $1$ in $x$"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "k": "The rule $y = 13 - 3x$ gives $10$, $7$, $4$ and $1$."
        }
       ],
       "ans": "Linear: $y$ goes down by $3$ each time"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "| $x$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ |\n| $y$ ¦ $2$ ¦ $5$ ¦ $10$ ¦ $17$ |",
       "sol": [
        {
         "p": "Do the same here. $y$ increases, but does it increase by the same amount?"
        },
        {
         "w": "The changes in $y$ are $3$, $5$ and $7$",
         "r": "Subtract each value from the next.",
         "m": "M1"
        },
        {
         "w": "The changes are not equal, so it is nonlinear",
         "r": "State the reason.",
         "m": "R1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "equal steps of $1$ in $x$"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "k": "The values are each $1$ more than a square number, $x^2 + 1$, and that graph is a parabola."
        }
       ],
       "ans": "Nonlinear: the changes are not equal"
      }
     ],
     "marks": 4
    },
    {
     "id": "b3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Graphs and equations",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "One graph shows a linear function and one does not. Which is linear? Explain.\n\n[[plot -5 5 -4 5 | grid | line -0.5,1 | name 3,1.2 P]]\n\n[[plot -5 5 -4 5 | grid | 0.5,0,-3 | name 3.2,-1 Q]]",
       "sol": [
        {
         "p": "A linear function has a straight graph, because its steepness never changes."
        },
        {
         "w": "Graph P is a straight line, so it is linear",
         "r": "Look for a graph with one steepness.",
         "m": "A1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "the slope of P is the same everywhere"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "w": "Graph Q is a curve: it falls and then rises, so its slope changes",
         "r": "Say why Q is not linear.",
         "m": "R1"
        },
        {
         "k": "For Q, $y$ goes from $-3$ to $-1$ as $x$ goes from $0$ to $2$, and from $-1$ to $5$ as $x$ goes from $2$ to $4$."
        }
       ],
       "ans": "Graph P, because it is a straight line"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Say if each equation is linear: $\\; y = 2(x - 5)$, $\\; y = x^2 - 5$, $\\; 2x - 3y = 6$.",
       "sol": [
        {
         "p": "Rewrite each one, and see if it can take the form $y = mx + b$."
        },
        {
         "w": "$y = 2(x - 5) = 2x - 10$: linear",
         "r": "Expand the bracket.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 2$, $b = -10$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y = x^2 - 5$: nonlinear",
         "r": "The exponent on $x$ is $2$, not $1$.",
         "m": "A1"
        },
        {
         "w": "$2x - 3y = 6$: linear",
         "r": "This is the standard form of a line.",
         "m": "A1",
         "rules": [
          [
           "Standard form of a line",
           "$Ax + By = C$",
           "$A = 2$, $B = -3$, $C = 6$"
          ]
         ],
         "y": "Both variables sit on one side, so putting one of them equal to $0$ gives an intercept in one step."
        },
        {
         "k": "Solving the last one for $y$ gives $y = \\tfrac23 x - 2$, which has the form $mx + b$."
        }
       ],
       "ans": "Linear, nonlinear, linear"
      }
     ],
     "marks": 5
    },
    {
     "id": "b3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Pattern of squares",
     "stem": "Ben builds shapes from small square tiles. The table shows the number of tiles, $T$, and the number of tiles along the outside edge, $E$, for shape $n$.\n\n| $n$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ |\n| $T$ ¦ $4$ ¦ $9$ ¦ $16$ ¦ $25$ |\n| $E$ ¦ $4$ ¦ $8$ ¦ $12$ ¦ $16$ |",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Which of $T$ and $E$ is a linear function of $n$? Explain.",
       "sol": [
        {
         "p": "The steps in $n$ are all $1$, so compare the changes along each row."
        },
        {
         "w": "$T$ changes by $5$, $7$ and $9$",
         "r": "Find the changes in $T$.",
         "m": "M1"
        },
        {
         "w": "$E$ changes by $4$, $4$ and $4$",
         "r": "Find the changes in $E$.",
         "m": "M1"
        },
        {
         "w": "$E$ is linear, because its changes are equal",
         "r": "Compare the two rows.",
         "m": "R1",
         "rules": [
          [
           "Linear function",
           "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
           "$E$ goes up by $4$ for each step"
          ]
         ],
         "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
        },
        {
         "k": "$T = n^2$, and the square of $n$ does not grow at a constant rate."
        }
       ],
       "ans": "$E$ is linear"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write a rule for the linear one.",
       "sol": [
        {
         "p": "The constant change is the slope. Use one column to find the number that is added."
        },
        {
         "w": "$E = 4n + b$, and $4 = 4(2) + b$",
         "r": "Use the slope $4$ and the column $n = 2$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$b = -4$, so $E = 4n - 4$",
         "r": "Solve for $b$.",
         "m": "A1"
        },
        {
         "k": "$n = 5$ gives $20 - 4 = 16$, as in the table."
        }
       ],
       "ans": "$E = 4n - 4$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "How many tiles are along the outside edge of shape $12$?",
       "sol": [
        {
         "p": "Use the rule from part (b) with $n = 12$."
        },
        {
         "w": "$E = 4(12) - 4 = 44$",
         "r": "Substitute $n = 12$.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$n = 12$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "k": "From $n = 5$ to $n = 12$ is $7$ steps of $4$, and $16 + 28 = 44$."
        }
       ],
       "ans": "$44$ tiles"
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
   "title": "Domain and range",
   "skills": "3.10",
   "topic": "Functions",
   "uses": [
    1
   ],
   "goal": "Read the inputs along the $x$-axis and the outputs along the $y$-axis.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The domain of a function is the set of all",
     "opts": [
      {
       "t": "points on the graph",
       "fb": "The domain holds only the $x$-values.",
       "ok": false,
       "y": "Took the whole points rather than their $x$-values."
      },
      {
       "t": "inputs",
       "fb": "These are the values that $x$ can take.",
       "ok": true
      },
      {
       "t": "outputs",
       "fb": "That is the range.",
       "ok": false,
       "y": "Named the outputs, which form the range."
      },
      {
       "t": "slopes",
       "fb": "A slope is not an input.",
       "ok": false,
       "y": "Mixed up an input with a slope."
      }
     ],
     "sol": [
      {
       "p": "The two words name the two sides of a function: what goes in and what comes out."
      },
      {
       "f": "[[map 1 2 3 | 5 8 | 1>5 2>8 3>8 | Domain ; Range]]",
       "c": ""
      },
      {
       "w": "Domain $=$ inputs, range $=$ outputs",
       "r": "Recall the two words.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the question asks for the domain"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "In $y = 2x$ the numbers you choose for $x$ make up the domain."
      }
     ],
     "marks": 1
    },
    {
     "id": "b3-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the range of $\\{(-1, 4), (0, 4), (2, 7)\\}$?",
     "opts": [
      {
       "t": "$\\{4, 7\\}$",
       "fb": "List each output once.",
       "ok": true
      },
      {
       "t": "$4 \\le y \\le 7$",
       "fb": "Only two values occur.",
       "ok": false,
       "y": "Filled in values that never occur."
      },
      {
       "t": "$\\{-1, 0, 2\\}$",
       "fb": "That is the domain.",
       "ok": false,
       "y": "Listed the inputs."
      },
      {
       "t": "$\\{4, 4, 7\\}$",
       "fb": "A set does not repeat values.",
       "ok": false,
       "y": "Kept a repeated value in a set."
      }
     ],
     "sol": [
      {
       "p": "The range is made of the second number in each pair."
      },
      {
       "f": "[[map -1 0 2 | 4 7 | -1>4 0>4 2>7 | Input ; Output]]",
       "c": "The output $4$ is listed once."
      },
      {
       "w": "Outputs: $4, 4, 7$",
       "r": "Collect the $y$-values and remove repeats.",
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
       "k": "Three pairs can give at most three outputs, and two of these are the same."
      }
     ],
     "marks": 1
    },
    {
     "id": "b3-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A segment runs from $(-2, 1)$ to $(3, 6)$. A student writes the domain as $1 \\le x \\le 6$. What is wrong?\n\n[[plot -4 5 -1 8 | grid | seg -2,1 3,6 cc | tag -2,1 w (−2, 1) | tag 3,6 e (3, 6)]]",
     "opts": [
      {
       "t": "The domain is $-2$ and $3$ only",
       "fb": "The segment fills every value between.",
       "ok": false,
       "y": "Listed the ends and missed the values between them."
      },
      {
       "t": "Nothing is wrong",
       "fb": "The $x$-values of the endpoints are $-2$ and $3$.",
       "ok": false,
       "y": "Took the $y$-values for the $x$-values."
      },
      {
       "t": "$1$ to $6$ is the range; the domain is $-2 \\le x \\le 3$",
       "fb": "Domain reads along the $x$-axis.",
       "ok": true
      },
      {
       "t": "The domain is all real numbers",
       "fb": "The segment has ends.",
       "ok": false,
       "y": "Ignored that the segment stops at both ends."
      }
     ],
     "sol": [
      {
       "p": "Look along the $x$-axis: where does the segment start and where does it stop?"
      },
      {
       "f": "[[plot -4 5 -1 8 | grid | seg -2,1 3,6 cc | guide -2,0 -2,1 | guide 3,0 3,6 | seg -2,0 3,0 cc]]",
       "c": "The domain is the shadow of the segment on the $x$-axis."
      },
      {
       "w": "Domain: $-2 \\le x \\le 3$",
       "r": "Read the leftmost and rightmost points.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "a segment from $x = -2$ to $x = 3$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The ends $(-2, 1)$ and $(3, 6)$ have $x$-values $-2$ and $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b3-p3-f1",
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
         "p": "Read the top row for the inputs and the bottom row for the outputs."
        },
        {
         "w": "Domain $\\{-2, 0, 3, 5\\}$",
         "r": "List the $x$-values.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the two rows of the table"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range $\\{-7, -3, 3, 7\\}$",
         "r": "List the $y$-values.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 7 -9 9 | dots -2,7 0,3 3,-3 5,-7]]",
         "c": ""
        },
        {
         "k": "Four columns give four inputs and four different outputs."
        }
       ],
       "ans": "Domain $\\{-2,0,3,5\\}$, range $\\{-7,-3,3,7\\}$"
      }
     ],
     "marks": 2
    },
    {
     "id": "b3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read both axes",
     "stem": "Each graph shows a whole function. Write its domain and range as inequalities.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "[[plot -7 7 -5 6 | grid | step 1 1 | seg -5,-3 1,4 cc | seg 1,4 6,0 cc | pt -5,-3 s (−5, −3) | pt 1,4 n (1, 4) | pt 6,0 ne (6, 0)]]",
       "sol": [
        {
         "p": "For the domain, look from the far left of the graph to the far right. For the range, look from the lowest point to the highest."
        },
        {
         "w": "Domain: $-5 \\le x \\le 6$",
         "r": "Read the $x$-values of the left and right ends. Both circles are closed.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$x$ from $-5$ to $6$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $-3 \\le y \\le 4$",
         "r": "Read the lowest and highest $y$-values.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$y$ from $-3$ to $4$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The highest point, $(1, 4)$, is in the middle, not at an end. The range needs the whole graph, not only its ends."
        }
       ],
       "ans": "Domain $-5 \\le x \\le 6$, range $-3 \\le y \\le 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "[[plot -7 7 -5 6 | grid | step 1 1 | fn 0.5*(x+1)^2-3 ; -4 3 | open -4,1.5 | pt 3,5 e (3, 5) | tag -4,1.5 w (−4, 1.5) | pt -1,-3 s (−1, −3)]]",
       "sol": [
        {
         "p": "One end is an open circle, so that value of $x$ is left out. Check if the lowest or highest point is also left out."
        },
        {
         "w": "Domain: $-4 < x \\le 3$",
         "r": "Use $<$ for the open circle and $\\le$ for the closed one.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$x$ from $-4$ to $3$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "Range: $-3 \\le y \\le 5$",
         "r": "The lowest point is $(-1, -3)$ and the highest is $(3, 5)$.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$y$ from $-3$ to $5$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The open circle is at height $1.5$, but the graph reaches that height again on the right side, so $1.5$ stays in the range."
        }
       ],
       "ans": "Domain $-4 < x \\le 3$, range $-3 \\le y \\le 5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "b3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A bath that drains",
     "stem": "A bath holds $150$ liters of water. It drains at $12$ liters each minute until it is empty. The volume after $t$ minutes is $V(t) = 150 - 12t$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "After how many minutes is the bath empty?",
       "sol": [
        {
         "p": "Empty means that the volume is $0$."
        },
        {
         "w": "$150 - 12t = 0$",
         "r": "Set the rule equal to $0$.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "the output is $0$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$t = \\dfrac{150}{12} = 12.5$",
         "r": "Add $12t$ to both sides, then divide by $12$.",
         "m": "A1"
        },
        {
         "k": "$12 \\times 12.5 = 150$ liters have drained."
        }
       ],
       "ans": "$12.5$ minutes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the domain and the range of $V$ in this situation.",
       "sol": [
        {
         "p": "The rule is used only while there is water in the bath. Start and stop at those times."
        },
        {
         "w": "Domain: $0 \\le t \\le 12.5$",
         "r": "Use the time from the start until the bath is empty.",
         "m": "A1"
        },
        {
         "w": "Range: $0 \\le V \\le 150$",
         "r": "Use the volume from empty to full.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$t$ is the input and $V$ is the output"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The ends match: $V(0) = 150$ and $V(12.5) = 0$."
        }
       ],
       "ans": "Domain $0 \\le t \\le 12.5$, range $0 \\le V \\le 150$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Explain why $V(20)$ has no meaning here.",
       "sol": [
        {
         "p": "Check if the input is in the domain."
        },
        {
         "w": "$20 > 12.5$, so the bath is already empty at $20$ minutes",
         "r": "Compare $20$ with the domain.",
         "m": "R1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "$20$ is outside the domain"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "The rule would give $150 - 240 = -90$ liters, which is impossible."
        }
       ],
       "ans": "$20$ is outside the domain"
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
   "title": "Slope",
   "skills": "3.04",
   "topic": "Slope",
   "uses": [],
   "goal": "Find the slope from two points, a table or a graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the slope of a horizontal line?",
     "opts": [
      {
       "t": "It has no slope at all",
       "fb": "$0$ is a slope.",
       "ok": false,
       "y": "Took a slope of zero to mean that there is no slope."
      },
      {
       "t": "Undefined",
       "fb": "This is the slope of a vertical line, where the run is $0$.",
       "ok": false,
       "y": "Swapped a horizontal line with a vertical one."
      },
      {
       "t": "$0$",
       "fb": "The height does not change, so the rise is $0$.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "A slope of $1$ goes up $1$ for each $1$ to the right.",
       "ok": false,
       "y": "Guessed that a flat line has slope $1$."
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
     "id": "b3-p4-m2",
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
       "t": "Nothing is wrong",
       "fb": "The line goes down from left to right, so its slope is negative.",
       "ok": false,
       "y": "Missed that the line falls, so the slope cannot be positive."
      },
      {
       "t": "The fraction is upside down",
       "fb": "The change in $y$ is on top, which is right.",
       "ok": false,
       "y": "Thought the fraction had been flipped, but the change in $y$ belongs on top."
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
     "id": "b3-p4-m3",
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
       "t": "Each extra kilometer costs $6.5$ baht",
       "fb": "Slope is the change in $C$ for each $1$ km.",
       "ok": true
      },
      {
       "t": "One baht pays for $6.5$ km",
       "fb": "The rate is the other way around.",
       "ok": false,
       "y": "Turned the rate upside down."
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
     "id": "b3-p4-f1",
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
     "id": "b3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Four lines",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the slope of each line.\n\n[[plot -8 8 -6 6 | grid | line 1.5,-2 | line -0.25,3 | name 4.4,5.5 A | name -7,5.4 B]]",
       "sol": [
        {
         "p": "Find two points on each line where the grid lines cross. Then compare the rise with the run."
        },
        {
         "w": "$A$: through $(0, -2)$ and $(2, 1)$",
         "r": "Choose two clear points on line $A$.",
         "m": "M1"
        },
        {
         "w": "$\\text{slope of } A = \\dfrac{1 - (-2)}{2 - 0} = \\dfrac{3}{2}$",
         "r": "Divide the change in $y$ by the change in $x$.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(0, -2)$ and $(2, 1)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$B$: through $(0, 3)$ and $(4, 2)$",
         "r": "Choose two clear points on line $B$.",
         "m": "M1"
        },
        {
         "w": "$\\text{slope of } B = \\dfrac{2 - 3}{4 - 0} = -\\dfrac{1}{4}$",
         "r": "Divide the change in $y$ by the change in $x$.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(0, 3)$ and $(4, 2)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "k": "$A$ goes up to the right, so its slope is positive. $B$ goes down, so its slope is negative."
        }
       ],
       "ans": "$A$: $\\dfrac{3}{2}$; $\\; B$: $-\\dfrac{1}{4}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the slope of the line through $(-5, 8)$ and $(-5, 1)$, if it has one.",
       "sol": [
        {
         "p": "The two $x$-values are the same, so look at what happens to the denominator."
        },
        {
         "w": "$\\dfrac{1 - 8}{-5 - (-5)} = \\dfrac{-7}{0}$",
         "r": "Substitute into the slope formula.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(-5, 8)$ and $(-5, 1)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "The slope is undefined",
         "r": "You cannot divide by $0$. The line is vertical.",
         "m": "A1",
         "rules": [
          [
           "Vertical and horizontal lines",
           "$x = c$ is vertical, and $y = c$ is horizontal",
           "$x = -5$"
          ]
         ],
         "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
        },
        {
         "k": "A line that goes straight up has no run, so \"rise over run\" has no value."
        }
       ],
       "ans": "Undefined"
      }
     ],
     "marks": 6
    },
    {
     "id": "b3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction coordinates",
     "stem": "A line passes through $\\left(-\\dfrac32, 1\\right)$ and $\\left(\\dfrac12, -2\\right)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find its slope.",
       "sol": [
        {
         "p": "Slope is the change in $y$ divided by the change in $x$. Watch the two negatives."
        },
        {
         "f": "[[plot -4 4 -4 5 | grid | fn -1.5*x-1.25 | slope -1.5,1 0.5,-2 | pt -1.5,1 sw (−3/2, 1) | pt 0.5,-2 ne (1/2, −2)]]",
         "c": ""
        },
        {
         "w": "Slope $= \\dfrac{-2 - 1}{\\dfrac12 - \\left(-\\dfrac32\\right)}$",
         "r": "Substitute both points.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "from $(-\\tfrac32, 1)$ to $(\\tfrac12, -2)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "Slope $= -\\dfrac32$",
         "r": "The top is $-3$ and the bottom is $2$.",
         "m": "A1"
        },
        {
         "k": "The line goes down $3$ while going right $2$."
        }
       ],
       "ans": "$-\\dfrac32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The point $(k, -5)$ is also on the line. Find $k$.",
       "sol": [
        {
         "p": "The new point is on the same line, so it gives the same slope."
        },
        {
         "w": "$\\dfrac{-5 - (-2)}{k - \\dfrac12} = -\\dfrac32$",
         "r": "Use the slope from $\\left(\\dfrac12, -2\\right)$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "from $(\\tfrac12, -2)$ to $(k, -5)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$k = \\dfrac52$",
         "r": "$-3 = -\\dfrac32 \\left(k - \\dfrac12\\right)$ gives $k - \\dfrac12 = 2$.",
         "m": "A1"
        },
        {
         "k": "Another step of $2$ right and $3$ down lands on $(2.5, -5)$."
        }
       ],
       "ans": "$k = \\dfrac52$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Slope-intercept form",
   "skills": "3.05, 3.06",
   "topic": "Graphs of lines",
   "uses": [
    4
   ],
   "goal": "Graph $y = mx + b$, and write the equation of a line that is drawn.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you start to graph $y = -\\dfrac{2}{3}x + 4$?",
     "opts": [
      {
       "t": "Plot $\\left(0, -\\tfrac23\\right)$",
       "fb": "$-\\tfrac23$ is the slope, not the intercept.",
       "ok": false,
       "y": "Used the slope as the intercept."
      },
      {
       "t": "Plot $(4, 0)$",
       "fb": "The $4$ is the value of $y$ when $x = 0$.",
       "ok": false,
       "y": "Put the intercept on the $x$-axis."
      },
      {
       "t": "Plot $(-2, 3)$",
       "fb": "The slope is not a point.",
       "ok": false,
       "y": "Plotted the two parts of the slope as a point."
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
     "id": "b3-p5-m2",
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
       "t": "They should start at $(0, 0)$",
       "fb": "You can start at any known point on the line.",
       "ok": false,
       "y": "Thought a slope move must begin at the origin."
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
     "id": "b3-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says the slope of $3y = -2x + 9$ is $-2$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$y$ must have coefficient $1$.",
       "ok": false,
       "y": "Read the number beside $x$ before $y$ was alone."
      },
      {
       "t": "The slope is $9$",
       "fb": "$9$ is part of the intercept.",
       "ok": false,
       "y": "Read the constant as the slope."
      },
      {
       "t": "The slope is $\\dfrac32$",
       "fb": "This is the wrong way round.",
       "ok": false,
       "y": "Turned the slope upside down and changed its sign."
      },
      {
       "t": "Divide by $3$ first: the slope is $-\\dfrac23$",
       "fb": "The form is $y = mx + b$ with $y$ alone.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The slope can only be read once $y$ stands alone."
      },
      {
       "f": "[[plot -3 7 -3 6 | grid | fn -0.666667*x+3 | slope 0,3 3,1 | pt 0,3 ne (0, 3) | pt 3,1 ne (3, 1)]]",
       "c": "The line goes down $2$ for each $3$ across."
      },
      {
       "w": "$y = -\\dfrac23 x + 3$",
       "r": "Divide every term by $3$.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $-\\tfrac23$ and intercept $3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 3$ this gives $y = 1$, and $3(1) = -6 + 9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "b3-p5-f1",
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
     "id": "b3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two graphs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Graph $y = -\\dfrac{3}{4}x + 2$.",
       "sol": [
        {
         "p": "The equation gives a point on the $y$-axis and a slope. That is enough for a line."
        },
        {
         "w": "Plot $(0, 2)$",
         "r": "Use the $y$-intercept, $b = 2$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\tfrac34$, $b = 2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "Go right $4$ and down $3$ to $(4, -1)$",
         "r": "Use the slope to find a second point.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "rise $-3$, run $4$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | line -0.75,2 | pt 0,2 ne (0, 2) | pt 4,-1 ne (4, −1)]]",
         "r": "Draw the line through both points.",
         "m": "A1"
        },
        {
         "k": "Substitute $x = 4$: $-\\dfrac34(4) + 2 = -1$, so $(4, -1)$ is on the line."
        }
       ],
       "ans": "A line through $(0, 2)$ and $(4, -1)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the equation of this line.\n\n[[plot -8 8 -6 6 | grid | line 1.3333333333,-4]]",
       "sol": [
        {
         "p": "Read the $y$-intercept first. Then find another point where the grid lines cross to get the slope."
        },
        {
         "w": "Crosses the $y$-axis at $-4$",
         "r": "Read where the line crosses the $y$-axis.",
         "m": "A1"
        },
        {
         "w": "From $(0, -4)$ to $(3, 0)$: $\\; \\text{slope} = \\dfrac{0 - (-4)}{3 - 0} = \\dfrac{4}{3}$",
         "r": "Find the slope from two clear points.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(0, -4)$ and $(3, 0)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y = \\dfrac{4}{3}x - 4$",
         "r": "Put $m$ and $b$ into the form.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac43$, $b = -4$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $x = 6$ it gives $8 - 4 = 4$, and $(6, 4)$ is on the graph."
        }
       ],
       "ans": "$y = \\dfrac{4}{3}x - 4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "b3-p5-f4",
     "type": "frq",
     "level": "On-level",
     "title": "From a table to an equation",
     "stem": "Each table shows a linear function. Write its equation in the form $y = mx + b$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\\\ \\hline y & 7 & 4 & 1 & -2 \\end{array}$",
       "sol": [
        {
         "p": "The table has $x = 0$, so it gives $b$ at once. The slope is the change in $y$ when $x$ goes up by $1$."
        },
        {
         "w": "$m = \\dfrac{4 - 7}{1 - 0} = -3$",
         "r": "Find the slope from the first two columns.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(0, 7)$ and $(1, 4)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$y = -3x + 7$",
         "r": "At $x = 0$, $y = 7$, so $b = 7$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -3$, $b = 7$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "Use a column that you did not need: at $x = 3$, $-3(3) + 7 = -2$, as in the table."
        }
       ],
       "ans": "$y = -3x + 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\begin{array}{c|cccc} x & 2 & 4 & 6 & 8 \\\\ \\hline y & 6 & 11 & 16 & 21 \\end{array}$",
       "sol": [
        {
         "p": "Here $x$ goes up by $2$ each time and $x = 0$ is missing. Find the slope first, then use one column to find $b$."
        },
        {
         "w": "$m = \\dfrac{11 - 6}{4 - 2} = \\dfrac{5}{2}$",
         "r": "Divide the change in $y$ by the change in $x$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(2, 6)$ and $(4, 11)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$6 = \\dfrac{5}{2}(2) + b$, so $b = 1$",
         "r": "Put the column $x = 2$, $y = 6$ into $y = mx + b$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\tfrac52$, $x = 2$, $y = 6$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y = \\dfrac{5}{2}x + 1$",
         "r": "Write the equation with both numbers.",
         "m": "A1"
        },
        {
         "k": "At $x = 8$: $\\dfrac52(8) + 1 = 21$, as in the table."
        }
       ],
       "ans": "$y = \\dfrac{5}{2}x + 1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "b3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two candles",
     "stem": "The graph shows the heights of two candles, in centimeters, $t$ hours after they are lit.\n\n[[plot 0 12 0 22 | grid | step 2 2 | fn 20-2.5*x ; 0 8 | fn 14-1*x ; 0 12 | name 2.2,16.4 P | name 8.6,6.6 Q | xl t (hours) | yl height (cm)]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write an equation for the height, $h$, of each candle.",
       "sol": [
        {
         "p": "Each graph is a line, so find its height at $t = 0$ and how much it changes in one hour."
        },
        {
         "w": "$P$: from $(0, 20)$ to $(8, 0)$, $\\; \\text{slope} = \\dfrac{0 - 20}{8 - 0} = -2.5$",
         "r": "Find the slope of $P$ from two points.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(0, 20)$ and $(8, 0)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$h = -2.5t + 20$",
         "r": "Use the slope and the starting height.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2.5$, $b = 20$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$Q$: from $(0, 14)$ to $(12, 2)$, $\\; \\text{slope} = \\dfrac{2 - 14}{12 - 0} = -1$",
         "r": "Find the slope of $Q$.",
         "m": "M1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "$(0, 14)$ and $(12, 2)$"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "w": "$h = -t + 14$",
         "r": "Use the slope and the starting height.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -1$, $b = 14$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "At $t = 4$ both equations give $10$, and the lines cross at $(4, 10)$ on the graph."
        }
       ],
       "ans": "$P$: $h = -2.5t + 20$; $\\; Q$: $h = -t + 14$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does the slope of each line tell you?",
       "sol": [
        {
         "p": "A slope is the change in height for each hour. The minus sign shows the direction."
        },
        {
         "w": "$P$ gets $2.5$ cm shorter each hour",
         "r": "Read the slope of $P$ with its units.",
         "m": "A1"
        },
        {
         "w": "$Q$ gets $1$ cm shorter each hour",
         "r": "Read the slope of $Q$ with its units.",
         "m": "A1",
         "rules": [
          [
           "Slope",
           "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
           "cm of height for each hour"
          ]
         ],
         "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
        },
        {
         "k": "$P$ is steeper, and it is the candle that is gone first."
        }
       ],
       "ans": "$P$ loses $2.5$ cm each hour and $Q$ loses $1$ cm each hour"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Standard form and intercepts",
   "skills": "3.03",
   "topic": "Graphs of lines",
   "uses": [
    5
   ],
   "goal": "Find both intercepts of $Ax + By = C$ and use them to draw the line.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p6-m1",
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
       "t": "Put $y = 0$ and solve for $x$",
       "fb": "Every point on the $x$-axis has $y = 0$.",
       "ok": true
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
     "id": "b3-p6-m2",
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
       "t": "Divide only the $2y$ by $2$",
       "fb": "Every term must be divided.",
       "ok": false,
       "y": "Divided one term by $2$ and left the other two."
      },
      {
       "t": "Add $6x$ to both sides",
       "fb": "This gives $12x + 2y$, which does not isolate $y$.",
       "ok": false,
       "y": "Added a term that was already positive, so it did not leave the left side."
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
     "id": "b3-p6-m3",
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
       "t": "A horizontal line through $(0, -3)$",
       "fb": "This is $y = -3$.",
       "ok": false,
       "y": "Swapped the two axes: fixing $y$ gives a flat line."
      },
      {
       "t": "A single point",
       "fb": "$y$ can be any number.",
       "ok": false,
       "y": "Thought that one letter gives one point only."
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
     "id": "b3-p6-f1",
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
     "id": "b3-p6-f2",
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
     "id": "b3-p6-f3",
     "type": "frq",
     "level": "Advanced",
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
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "The equation of a line from points",
   "skills": "3.07",
   "topic": "Equations of lines",
   "uses": [
    4,
    5
   ],
   "goal": "Use a point and the slope, or two points, to write $y = mx + b$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know two points on a line. What do you find first?",
     "opts": [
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
       "t": "The slope",
       "fb": "Every form that you need uses the slope and a point.",
       "ok": true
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
     "id": "b3-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is a line with slope $4$ through $(0, -9)$?",
     "opts": [
      {
       "t": "$y = 4x - 9$",
       "fb": "$(0, -9)$ is the $y$-intercept, so $b = -9$.",
       "ok": true
      },
      {
       "t": "$y = 4(x - 9)$",
       "fb": "At $x = 0$ this gives $-36$.",
       "ok": false,
       "y": "Put the $9$ inside the bracket, where it moves the line sideways."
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
     "id": "b3-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A line has slope $2$ and passes through $(5, 3)$. A student writes $y = 2x + 3$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "At $x = 5$ this gives $13$, not $3$.",
       "ok": false,
       "y": "Accepted the equation without testing the point $(5, 3)$."
      },
      {
       "t": "The $3$ is the height at $x = 5$, not at $x = 0$",
       "fb": "$b$ must be the $y$-intercept.",
       "ok": true
      },
      {
       "t": "The slope should be $3$",
       "fb": "The slope is given as $2$.",
       "ok": false,
       "y": "Thought the given slope was wrong."
      },
      {
       "t": "It should be $y = 5x + 3$",
       "fb": "$5$ is an $x$-coordinate, not the slope.",
       "ok": false,
       "y": "Used an $x$-coordinate as the slope."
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
     "id": "b3-p7-f1",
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
     "id": "b3-p7-f2",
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
     "id": "b3-p7-f3",
     "type": "frq",
     "level": "Advanced",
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
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 8,
   "title": "Parallel and perpendicular lines",
   "skills": "3.08, 3.09",
   "topic": "Equations of lines",
   "uses": [
    7
   ],
   "goal": "Compare slopes, and write the equation of a parallel or perpendicular line.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "b3-p8-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A line has slope $\\dfrac{2}{5}$. What is the slope of a line perpendicular to it?",
     "opts": [
      {
       "t": "$\\dfrac{5}{2}$",
       "fb": "The sign must change too.",
       "ok": false,
       "y": "Flipped the fraction but kept the sign."
      },
      {
       "t": "$-\\dfrac{2}{5}$",
       "fb": "The fraction must be turned upside down too.",
       "ok": false,
       "y": "Changed the sign but did not flip the fraction."
      },
      {
       "t": "$-\\dfrac{5}{2}$",
       "fb": "Turn the fraction upside down and change the sign.",
       "ok": true
      },
      {
       "t": "$\\dfrac{2}{5}$",
       "fb": "This is the slope of a parallel line.",
       "ok": false,
       "y": "Gave the slope of a parallel line."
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
     "id": "b3-p8-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How are $y = 3x + 1$ and $6x - 2y = 7$ related?",
     "opts": [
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
      },
      {
       "t": "The same line",
       "fb": "The $y$-intercepts are $1$ and $-\\tfrac72$.",
       "ok": false,
       "y": "Matched the slopes and forgot to compare the intercepts."
      },
      {
       "t": "Parallel",
       "fb": "Both have slope $3$, and their $y$-intercepts are different.",
       "ok": true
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
     "id": "b3-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that the line perpendicular to $y = 4$ through $(3, 1)$ is $y = 1$. What should it be?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$y = -\\dfrac{1}{4}x$",
       "fb": "The $4$ is a height, not a slope.",
       "ok": false,
       "y": "Read the height $4$ as a slope."
      },
      {
       "t": "$y = 1$",
       "fb": "This is horizontal, so it is parallel to $y = 4$.",
       "ok": false,
       "y": "Kept the line flat, which makes it parallel to $y = 4$."
      },
      {
       "t": "$x = 3$",
       "fb": "$y = 4$ is horizontal, so the perpendicular line is vertical.",
       "ok": true
      },
      {
       "t": "$x = 1$",
       "fb": "This is vertical, but it does not pass through $(3, 1)$.",
       "ok": false,
       "y": "Chose a vertical line with the point's $y$-value."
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
     "id": "b3-p8-f1",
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
     "id": "b3-p8-f2",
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
     "id": "b3-p8-f3",
     "type": "frq",
     "level": "Advanced",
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
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "b3-a-s-m1",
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
     "t": "$(1, 8)$",
     "fb": "The input $1$ would have two outputs.",
     "ok": false,
     "y": "Gave the input $1$ a second output."
    },
    {
     "t": "$(0, 5)$",
     "fb": "The input $0$ would have two outputs.",
     "ok": false,
     "y": "Gave the input $0$ a second output."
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
   "id": "b3-a-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A table has $x = 2, 4, 6, 8$ and $y = 20, 15, 10, 5$. What can you say about the function?",
   "opts": [
    {
     "t": "It is linear, with slope $-\\dfrac25$",
     "fb": "Slope is the change in $y$ divided by the change in $x$.",
     "ok": false,
     "y": "Turned the slope upside down."
    },
    {
     "t": "It is linear, with slope $-\\dfrac52$",
     "fb": "$y$ falls by $5$ each time $x$ rises by $2$.",
     "ok": true
    },
    {
     "t": "It is linear, with slope $-5$",
     "fb": "The steps in $x$ are $2$, not $1$.",
     "ok": false,
     "y": "Forgot to divide by the step in $x$."
    },
    {
     "t": "It is nonlinear, because $y$ goes down",
     "fb": "A line can go down.",
     "ok": false,
     "y": "Thought that a linear function must increase."
    }
   ],
   "sol": [
    {
     "p": "The steps in $x$ are equal, so check the changes in $y$ first. Then divide to find the slope."
    },
    {
     "w": "$y$ changes by $-5$, $-5$ and $-5$",
     "r": "Subtract each value from the next. Equal changes mean that it is linear.",
     "rules": [
      [
       "Linear function",
       "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
       "each step of $2$ in $x$"
      ]
     ],
     "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
    },
    {
     "w": "$m = \\dfrac{-5}{2}$",
     "r": "Divide the change in $y$ by the change in $x$.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "rise $-5$, run $2$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "k": "$y = 25 - \\dfrac52 x$ gives $20$ at $x = 2$ and $5$ at $x = 8$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-m3",
   "type": "mcq",
   "kind": "Range",
   "stem": "The graph of a function is shown. What is its range?\n\n[[plot -4 6 -3 6 | grid | seg -2,-1 4,5 cc | @ -2,-1 4,5]]",
   "opts": [
    {
     "t": "$-1 \\le x \\le 5$",
     "fb": "The range uses $y$ values.",
     "ok": false,
     "y": "Used the $x$-values at one end of the inequality."
    },
    {
     "t": "$y \\ge -1$",
     "fb": "The graph stops at $y = 5$.",
     "ok": false,
     "y": "Forgot that the graph stops at the top."
    },
    {
     "t": "$-2 \\le x \\le 4$",
     "fb": "That is the domain.",
     "ok": false,
     "y": "Gave the domain."
    },
    {
     "t": "$-1 \\le y \\le 5$",
     "fb": "The $y$ values go from $-1$ to $5$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Range is about heights, so look for the lowest and highest points."
    },
    {
     "f": "[[plot -4 6 -3 6 | grid | seg -2,-1 4,5 cc | guide 0,-1 -2,-1 | guide 0,5 4,5 | seg 0,-1 0,5 cc]]",
     "c": "The range is the shadow of the segment on the $y$-axis."
    },
    {
     "w": "Lowest point has $y = -1$, highest has $y = 5$",
     "r": "Read the $y$ values at the ends of the segment.",
     "rules": [
      [
       "Domain and range",
       "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
       "the range uses $y$"
      ]
     ],
     "y": "The domain is read along the horizontal axis and the range along the vertical one."
    },
    {
     "k": "Every height between the two ends is reached once."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A line passes through $(2, 7)$ and $(2, -3)$. What is true about it?",
   "opts": [
    {
     "t": "Its slope is $-10$",
     "fb": "$-10$ is only the rise.",
     "ok": false,
     "y": "Gave the rise alone, without dividing by the run."
    },
    {
     "t": "It is a function",
     "fb": "The input $2$ has many outputs.",
     "ok": false,
     "y": "Missed that one input has two outputs here."
    },
    {
     "t": "Its slope is undefined",
     "fb": "The $x$-values are equal, so the run is $0$.",
     "ok": true
    },
    {
     "t": "Its slope is $0$",
     "fb": "That is a horizontal line.",
     "ok": false,
     "y": "Swapped the slopes of vertical and horizontal lines."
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
   "id": "b3-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has this graph?\n\n[[plot -6 6 -5 5 | grid | line -2,3]]",
   "opts": [
    {
     "t": "$y = 2x + 3$",
     "fb": "The line goes down to the right, so the slope is negative.",
     "ok": false,
     "y": "Missed the direction of the line."
    },
    {
     "t": "$y = 3x - 2$",
     "fb": "The number with $x$ is the slope, not the intercept.",
     "ok": false,
     "y": "Swapped the slope and the intercept."
    },
    {
     "t": "$y = -2x + 3$",
     "fb": "It crosses the $y$-axis at $3$ and falls $2$ for each step to the right.",
     "ok": true
    },
    {
     "t": "$y = -\\dfrac12 x + 3$",
     "fb": "The line falls $2$ for a run of $1$, not $1$ for a run of $2$.",
     "ok": false,
     "y": "Turned the slope upside down."
    }
   ],
   "sol": [
    {
     "p": "Read two things: where the line crosses the $y$-axis, and how far it falls for one step to the right."
    },
    {
     "w": "Crosses the $y$-axis at $3$",
     "r": "Read the $y$-intercept."
    },
    {
     "w": "From $(0, 3)$ to $(1, 1)$: $\\; \\text{slope} = \\dfrac{1 - 3}{1 - 0} = -2$",
     "r": "Find the slope from two clear points.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "$(0, 3)$ and $(1, 1)$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "$y = -2x + 3$",
     "r": "Put both numbers into the form.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = -2$, $b = 3$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "At $x = 3$ it gives $-3$, and the graph passes through $(3, -3)$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-m6",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which two points are quickest to find to graph $5x + 2y = 20$?",
   "opts": [
    {
     "t": "$(1, 7.5)$ and $(3, 2.5)$",
     "fb": "These are on the line, but decimals are hard to plot.",
     "ok": false,
     "y": "Chose true points that have awkward decimals."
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
     "t": "$(5, 0)$ and $(0, 2)$",
     "fb": "The coefficients are not the intercepts.",
     "ok": false,
     "y": "Read the two coefficients as intercepts."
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
   "id": "b3-a-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line passes through $(3, 1)$ and $(-1, 3)$?",
   "opts": [
    {
     "t": "$y = \\dfrac12 x - \\dfrac12$",
     "fb": "The slope is negative.",
     "ok": false,
     "y": "Lost the negative sign of the slope."
    },
    {
     "t": "$y = -2x + 7$",
     "fb": "This is the wrong way round for the slope.",
     "ok": false,
     "y": "Divided the change in $x$ by the change in $y$."
    },
    {
     "t": "$y = -\\dfrac12 x + 1$",
     "fb": "$(3, 1)$ does not fit.",
     "ok": false,
     "y": "Found the slope but never used a point for the intercept."
    },
    {
     "t": "$y = -\\dfrac12 x + \\dfrac52$",
     "fb": "Slope $-\\tfrac12$ and $b = \\tfrac52$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the slope from the two points, then let one point fix the intercept."
    },
    {
     "f": "[[plot -4 7 -2 5 | grid | line -0.5,2.5 | pt 3,1 ne (3, 1) | pt -1,3 sw (−1, 3)]]",
     "c": ""
    },
    {
     "w": "Slope $= \\dfrac{3 - 1}{-1 - 3} = -\\dfrac12$, intercept $= \\dfrac52$",
     "r": "Find the slope, then use $(3, 1)$ in $y = mx + b$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$1 = -\\tfrac32$ plus the intercept"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "k": "The other point fits as well: a half plus five halves is $3$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line is perpendicular to $y = -4x + 3$?",
   "opts": [
    {
     "t": "$y = \\dfrac{1}{4}x - 6$",
     "fb": "$-4 \\times \\dfrac14 = -1$.",
     "ok": true
    },
    {
     "t": "$y = -\\dfrac{1}{4}x + 3$",
     "fb": "The sign must change.",
     "ok": false,
     "y": "Flipped the slope but kept its sign."
    },
    {
     "t": "$y = -4x - 6$",
     "fb": "Equal slopes give a parallel line.",
     "ok": false,
     "y": "Copied the slope, which gives a parallel line."
    },
    {
     "t": "$y = 4x + 3$",
     "fb": "The slope must be turned upside down too.",
     "ok": false,
     "y": "Changed the sign of the slope without flipping it."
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
   "id": "b3-a-s-f1",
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
   "id": "b3-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two offers",
   "stem": "The tables show what two car washes charge for $n$ washes, in baht.\n\n| $n$ ¦ $1$ ¦ $2$ ¦ $4$ ¦ $7$ |\n| Shiny ¦ $150$ ¦ $290$ ¦ $570$ ¦ $990$ |\n| Bubble ¦ $160$ ¦ $310$ ¦ $580$ ¦ $950$ |",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For which car wash is the cost a linear function of $n$? Show your working.",
     "sol": [
      {
       "p": "The steps in $n$ are $1$, $2$ and $3$, so divide each change in cost by its step."
      },
      {
       "w": "Shiny: $\\dfrac{140}{1} = 140$, $\\; \\dfrac{280}{2} = 140$, $\\; \\dfrac{420}{3} = 140$",
       "r": "Find the rates for Shiny.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "change in cost over change in $n$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Bubble: $\\dfrac{150}{1} = 150$, $\\; \\dfrac{270}{2} = 135$",
       "r": "Find the rates for Bubble. Two that differ are enough.",
       "m": "M1"
      },
      {
       "w": "Shiny, because its rate is constant",
       "r": "Compare the rates.",
       "m": "R1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "$140$ baht for each wash"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "k": "$140n + 10$ gives $990$ at $n = 7$."
      }
     ],
     "ans": "Shiny"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A walk on a hill",
   "stem": "The graph shows the height, $h$ meters, of a walker $t$ hours after the start. The whole walk is shown.\n\n[[plot 0 7 0 700 | grid | step 1 100 | seg 0,200 2,600 cc | seg 2,600 3,600 cc | seg 3,600 6,100 cc | pt 0,200 ne (0, 200) | pt 6,100 ne (6, 100) | xl t (hours) | yl h (meters)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the domain and say what it means.",
     "sol": [
      {
       "p": "The domain is the set of inputs. Here the input is time."
      },
      {
       "w": "$0 \\le t \\le 6$",
       "r": "Read the graph from left to right.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "$t$ from $0$ to $6$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "The walk lasts $6$ hours",
       "r": "Say what the inputs measure.",
       "m": "A1"
      },
      {
       "k": "Both ends are closed circles, so the start and the finish are included."
      }
     ],
     "ans": "$0 \\le t \\le 6$; the walk lasts $6$ hours"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the range and say what it means.",
     "sol": [
      {
       "p": "The range is the set of outputs, from the lowest height to the highest."
      },
      {
       "w": "$100 \\le h \\le 600$",
       "r": "Read the lowest and highest heights.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "$h$ from $100$ to $600$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "The walker is always from $100$ m to $600$ m high",
       "r": "Say what the outputs measure.",
       "m": "A1"
      },
      {
       "k": "The lowest height, $100$ m, is at the end of the walk, not at the start."
      }
     ],
     "ans": "$100 \\le h \\le 600$; the lowest height is $100$ m and the highest is $600$ m"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Steps and points",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of the line through $(-4, -3)$ and $(2, 9)$.",
     "sol": [
      {
       "p": "Two points are given, so use the slope formula. Keep the same order on the top and the bottom."
      },
      {
       "w": "$m = \\dfrac{9 - (-3)}{2 - (-4)}$",
       "r": "Substitute the coordinates.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (-4, -3)$, $(x_2, y_2) = (2, 9)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$m = \\dfrac{12}{6} = 2$",
       "r": "Subtracting a negative number adds it.",
       "m": "A1"
      },
      {
       "k": "From $(-4, -3)$, go right $6$ and up $2 \\times 6 = 12$. You reach $(2, 9)$."
      }
     ],
     "ans": "$2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A stair has steps that are $18$ cm high and $27$ cm deep. Find the slope of the stair as a fraction.\n\n[[geo auto 260 150 | plain 0,0 2.7,0 2.7,1.8 5.4,1.8 5.4,3.6 8.1,3.6 8.1,5.4 | dash 0,0 8.1,5.4 | side 2.7,0 0,0 27 cm | side 2.7,1.8 2.7,0 18 cm]]",
     "sol": [
      {
       "p": "Slope is rise over run. The rise is the height of a step and the run is its depth."
      },
      {
       "w": "$m = \\dfrac{18}{27}$",
       "r": "Divide the rise by the run.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "rise $18$, run $27$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$m = \\dfrac{2}{3}$",
       "r": "Divide the top and bottom by $9$.",
       "m": "A1"
      },
      {
       "k": "$3$ steps rise $54$ cm over $81$ cm, and $\\dfrac{54}{81} = \\dfrac23$ too."
      }
     ],
     "ans": "$\\dfrac{2}{3}$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A phone card",
   "stem": "A phone card starts with $90$ baht of credit. Each minute of calls uses $1.5$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation in the form $y = mx + b$ for the credit left, $y$ baht, after $x$ minutes.",
     "sol": [
      {
       "p": "The credit starts at one number and goes down by the same amount each minute."
      },
      {
       "w": "$b = 90$ and $m = -1.5$",
       "r": "The start is the $y$-intercept. The credit falls, so the slope is negative.",
       "m": "M1"
      },
      {
       "w": "$y = -1.5x + 90$",
       "r": "Put both numbers into the form.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -1.5$, $b = 90$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "After $10$ minutes it gives $75$ baht, which is $15$ baht less than the start."
      }
     ],
     "ans": "$y = -1.5x + 90$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Draw the graph for $x \\ge 0$ and $y \\ge 0$. When does the credit run out?",
     "sol": [
      {
       "p": "Mark the start on the $y$-axis. Then find where $y$ is $0$."
      },
      {
       "w": "$0 = -1.5x + 90$, so $x = 60$",
       "r": "Put $y = 0$ and solve.",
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
       "w": "[[plot 0 70 0 100 | step 10 20 | grid | fn 90-1.5*x ; 0 60 | pt 0,90 ne (0, 90) | pt 60,0 ne (60, 0) | xl minutes | yl credit (baht)]]",
       "r": "Join $(0, 90)$ and $(60, 0)$.",
       "m": "A1"
      },
      {
       "w": "After $60$ minutes",
       "r": "Say what the $x$-intercept means.",
       "m": "A1"
      },
      {
       "k": "$60 \\times 1.5 = 90$ baht, which is all the credit."
      }
     ],
     "ans": "A line from $(0, 90)$ to $(60, 0)$; after $60$ minutes"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Intercepts and a graph",
   "stem": "A line has the equation $6x - 4y = 24$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find both intercepts and draw the line.",
     "sol": [
      {
       "p": "Each intercept has one coordinate equal to $0$, and that makes one term disappear."
      },
      {
       "w": "$y = 0$: $\\; 6x = 24$, so $x = 4$",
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
       "w": "$x = 0$: $\\; -4y = 24$, so $y = -6$",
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
       "w": "[[plot -4 8 -8 4 | grid | step 1 1 | line 1.5,-6 | pt 4,0 nw (4, 0) | pt 0,-6 e (0, −6)]]",
       "r": "Mark both points and join them.",
       "m": "A1"
      },
      {
       "k": "$(2, -3)$ is on the drawn line, and $6(2) - 4(-3) = 24$."
      }
     ],
     "ans": "$(4, 0)$ and $(0, -6)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the equation in slope-intercept form.",
     "sol": [
      {
       "p": "Get $y$ alone. Take care with the negative number in front of $y$."
      },
      {
       "w": "$-4y = -6x + 24$",
       "r": "Subtract $6x$ from both sides.",
       "m": "M1",
       "rules": [
        [
         "Balancing an equation",
         "if $a = b$, then $a + c = b + c$, and the same for subtracting",
         ""
        ]
       ],
       "y": "A balance stays level when the same weight is added to or taken from both sides."
      },
      {
       "w": "$y = \\dfrac{3}{2}x - 6$",
       "r": "Divide every term by $-4$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\tfrac32$, $b = -6$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "The $y$-intercept, $-6$, agrees with part (a)."
      }
     ],
     "ans": "$y = \\dfrac{3}{2}x - 6$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-f7",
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
   "id": "b3-a-s-f8",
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
   "id": "b3-a-s-f9",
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
       "p": "Read the two ends of the segment: across for the domain, up for the range."
      },
      {
       "f": "[[plot -3 6 -4 6 | grid | seg -2,5 4,-1 cc | seg -2,0 4,0 cc | seg 0,-1 0,5 cc | guide -2,0 -2,5 | guide 4,0 4,-1 | guide 0,5 -2,5 | guide 0,-1 4,-1]]",
       "c": "The shadow on the $x$-axis is the domain. The shadow on the $y$-axis is the range."
      },
      {
       "w": "Domain $-2 \\le x \\le 4$",
       "r": "Read the $x$ values at the ends.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "across first"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "Range $-1 \\le y \\le 5$",
       "r": "Read the $y$ values at the ends.",
       "m": "A1"
      },
      {
       "k": "The segment is as tall as it is wide, $6$ units each way."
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
       "p": "Two points on the segment give the slope, and one of them gives the constant."
      },
      {
       "f": "[[plot -3 6 -4 6 | grid | seg -2,5 4,-1 cc | slope -2,5 4,-1 | pt -2,5 ne (−2, 5) | pt 4,-1 ne (4, −1)]]",
       "c": ""
      },
      {
       "w": "$m = \\dfrac{-1 - 5}{4 - (-2)} = -1$",
       "r": "Use the two ends.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "from $(-2, 5)$ to $(4, -1)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$f(x) = -x + 3$",
       "r": "Put $(-2, 5)$ into $y = -x + b$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $-1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 4$ this gives $-1$, the right end."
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
       "p": "Solve the equation, then compare the second value with the domain."
      },
      {
       "f": "[[plot -3 6 -4 6 | grid | seg -2,5 4,-1 cc | pt 3,0 ne (3, 0) | vd 5]]",
       "c": "The dashed line $x = 5$ misses the segment."
      },
      {
       "w": "$x = 3$",
       "r": "Solve $-x + 3 = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $x$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$x = 5$ is not in the domain",
       "r": "The segment stops at $x = 4$.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "inputs from $-2$ to $4$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "On the graph the segment crosses the axis at $3$."
      }
     ],
     "ans": "$x = 3$; no"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    3,
    5
   ],
   "calc": true
  },
  {
   "id": "b3-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A parallel line",
   "stem": "Line $M$ is parallel to $2x - 3y = 9$ and passes through $(-2, 4)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of $M$.",
     "sol": [
      {
       "p": "Parallel lines share a slope, so find the slope of the given line."
      },
      {
       "w": "$2x - 3y = 9$ gives $y = \\dfrac23 x - 3$",
       "r": "Solve for $y$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "the number beside $x$ is the slope"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "slope $\\dfrac23$",
       "r": "Parallel lines have equal slopes.",
       "m": "A1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = \\tfrac23$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "Raising $x$ by $3$ in $2x - 3y = 9$ raises $y$ by $2$."
      }
     ],
     "ans": "$\\dfrac23$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the equation of $M$ in slope-intercept form.",
     "sol": [
      {
       "p": "Use the slope from (a) with the point $M$ passes through."
      },
      {
       "f": "[[plot -10 7 -7 9 | grid | fn 2/3*x-3 | fd 2/3*x+16/3 | pt -2,4 nw (−2, 4)]]",
       "c": "The dashed line $M$ has the same slope and goes through $(-2, 4)$."
      },
      {
       "w": "$y - 4 = \\dfrac23 (x + 2)$",
       "r": "Use point-slope form.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$x_1 = -2$, $y_1 = 4$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y = \\dfrac23 x + \\dfrac{16}{3}$",
       "r": "Multiply out and add $4$.",
       "m": "A1"
      },
      {
       "k": "At $x = -2$ this gives $-\\tfrac43 + \\tfrac{16}{3} = 4$."
      }
     ],
     "ans": "$y = \\dfrac23 x + \\dfrac{16}{3}$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find where $M$ crosses the axes.",
     "sol": [
      {
       "p": "Set each coordinate to zero in turn, using the equation from (b)."
      },
      {
       "w": "$\\left(0, \\dfrac{16}{3}\\right)$",
       "r": "Put $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "first the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$(-8, 0)$",
       "r": "Put $y = 0$: $0 = \\dfrac23 x + \\dfrac{16}{3}$.",
       "m": "A1"
      },
      {
       "k": "The rise between them is $\\tfrac{16}{3}$ over a run of $8$, a slope of $\\tfrac23$."
      }
     ],
     "ans": "$\\left(0, \\dfrac{16}{3}\\right)$ and $(-8, 0)$"
    }
   ],
   "marks": 6,
   "pages": [
    6,
    7,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "b3-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The relation $\\{(1, 5), (2, 3), (2, 8), (4, 5)\\}$ is not a function. Which point can you remove to make it a function?",
   "opts": [
    {
     "t": "$(4, 5)$",
     "fb": "The input $2$ still has two outputs.",
     "ok": false,
     "y": "Looked at the output $5$, which appears twice. Only a repeated input breaks the rule."
    },
    {
     "t": "It cannot be made a function",
     "fb": "Look for the input that repeats.",
     "ok": false,
     "y": "One input causes the problem, so removing one of its two points is enough."
    },
    {
     "t": "$(1, 5)$",
     "fb": "The input $2$ still has two outputs.",
     "ok": false,
     "y": "Looked at the output $5$, which appears twice. Outputs may repeat."
    },
    {
     "t": "$(2, 8)$",
     "fb": "Then every input appears once.",
     "ok": true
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
   "id": "b3-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which situation gives a linear function of time?",
   "opts": [
    {
     "t": "A tank fills at $5$ liters every minute",
     "fb": "The amount changes by the same number each minute.",
     "ok": true
    },
    {
     "t": "The height of a ball after it is thrown up",
     "fb": "It rises, stops and falls.",
     "ok": false,
     "y": "Ignored the change of direction."
    },
    {
     "t": "A rumor reaches twice as many people each hour",
     "fb": "The increase gets larger each hour.",
     "ok": false,
     "y": "Took repeated doubling for a constant rate."
    },
    {
     "t": "The area of a square whose side grows $1$ cm each second",
     "fb": "The side is linear, but the area is not.",
     "ok": false,
     "y": "Used the change in the side, not in the area."
    }
   ],
   "sol": [
    {
     "p": "Look for the situation in which equal times always give equal changes."
    },
    {
     "w": "$5, 10, 15, 20, \\ldots$",
     "r": "List the liters after each minute. The change is always $5$.",
     "rules": [
      [
       "Linear function",
       "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
       "$m = 5$"
      ]
     ],
     "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
    },
    {
     "k": "The square has areas $1, 4, 9$, with changes $3$ and $5$, so it is not linear."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-m3",
   "type": "mcq",
   "kind": "Domain",
   "stem": "The function $y = x^2$ takes only the inputs $-2, -1, 0, 1, 2$. Its range is",
   "opts": [
    {
     "t": "$0 \\le y \\le 4$",
     "fb": "Only five inputs are used.",
     "ok": false,
     "y": "Filled in values between the five inputs."
    },
    {
     "t": "$-2, -1, 0, 1, 2$",
     "fb": "That is the domain.",
     "ok": false,
     "y": "Listed the inputs."
    },
    {
     "t": "$0, 1, 4$",
     "fb": "Each output is listed once.",
     "ok": true
    },
    {
     "t": "$-4, -1, 0, 1, 4$",
     "fb": "Squares are never negative.",
     "ok": false,
     "y": "Gave negative values that a square cannot take."
    }
   ],
   "sol": [
    {
     "p": "Square each of the five inputs and list every result once."
    },
    {
     "w": "$(-2)^2 = 4$, $(-1)^2 = 1$, $0^2 = 0$",
     "r": "Square each input, and write each value once.",
     "rules": [
      [
       "Domain and range",
       "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
       "the range holds the outputs"
      ]
     ],
     "y": "The domain is read along the horizontal axis and the range along the vertical one."
    },
    {
     "f": "[[map -2 -1 0 1 2 | 0 1 4 | -2>4 -1>1 0>0 1>1 2>4 | Input ; Output]]",
     "c": ""
    },
    {
     "k": "The inputs $1$ and $2$ repeat results already listed."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-m4",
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
     "t": "$(-2, 3)$ and $(-2, 8)$",
     "fb": "Work out the run.",
     "ok": false,
     "y": "The run is $0$ here, so this line is vertical and its slope is undefined."
    },
    {
     "t": "$(3, -2)$ and $(8, -2)$",
     "fb": "The height does not change.",
     "ok": true
    },
    {
     "t": "$(0, 0)$ and $(5, 5)$",
     "fb": "Passing through the origin does not make a slope zero.",
     "ok": false,
     "y": "This line rises $5$ for $5$ across, so its slope is $1$."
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
   "id": "b3-b-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want to graph $y = \\dfrac{5}{2}x - 1$. You have plotted $(0, -1)$. Which point do you plot next?",
   "opts": [
    {
     "t": "$(2, -6)$",
     "fb": "The slope is positive, so go up.",
     "ok": false,
     "y": "Went down in place of up."
    },
    {
     "t": "$(2, 4)$",
     "fb": "Go right $2$ and up $5$ from $(0, -1)$.",
     "ok": true
    },
    {
     "t": "$(2, 5)$",
     "fb": "Start from $(0, -1)$, not from the origin.",
     "ok": false,
     "y": "Used the slope as a point."
    },
    {
     "t": "$(5, 1)$",
     "fb": "This goes right $5$ and up $2$.",
     "ok": false,
     "y": "Turned the slope upside down."
    }
   ],
   "sol": [
    {
     "p": "The slope tells you how to move from a point on the line to another one."
    },
    {
     "w": "$\\dfrac{5}{2}$: up $5$ for a run of $2$",
     "r": "Read the rise and the run from the slope.",
     "rules": [
      [
       "Slope",
       "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "rise $5$, run $2$"
      ]
     ],
     "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
    },
    {
     "w": "$(0 + 2, -1 + 5) = (2, 4)$",
     "r": "Move from the $y$-intercept."
    },
    {
     "f": "[[plot -3 5 -4 6 | grid | step 1 1 | line 2.5,-1 | slope 0,-1 2,4 | pt 0,-1 nw (0, −1) | pt 2,4 e (2, 4)]]",
     "c": ""
    },
    {
     "k": "$\\dfrac52(2) - 1 = 4$, so $(2, 4)$ makes the equation true."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line has the intercepts $(6, 0)$ and $(0, -4)$?",
   "opts": [
    {
     "t": "$6x - 4y = 0$",
     "fb": "Test $(6, 0)$.",
     "ok": false,
     "y": "Used the intercepts as coefficients. This line goes through the origin."
    },
    {
     "t": "$2x - 3y = 12$",
     "fb": "Both points make it true.",
     "ok": true
    },
    {
     "t": "$3x - 2y = 12$",
     "fb": "Test $(6, 0)$.",
     "ok": false,
     "y": "The coefficients are swapped, so the intercepts are $(4, 0)$ and $(0, -6)$."
    },
    {
     "t": "$2x + 3y = 12$",
     "fb": "Test $(0, -4)$.",
     "ok": false,
     "y": "Its $y$-intercept is $(0, 4)$. The sign of the $y$-term is wrong."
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
   "id": "b3-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation is the line with slope $-\\dfrac35$ through $(10, -1)$?",
   "opts": [
    {
     "t": "$y + 1 = -\\dfrac35 (x + 10)$",
     "fb": "$x - 10$ is needed.",
     "ok": false,
     "y": "Changed the sign of the $x$-coordinate."
    },
    {
     "t": "$y - 10 = -\\dfrac35 (x + 1)$",
     "fb": "The coordinates are swapped.",
     "ok": false,
     "y": "Put each coordinate in the place of the other."
    },
    {
     "t": "$y + 1 = -\\dfrac35 (x - 10)$",
     "fb": "Substitute the point with care for signs.",
     "ok": true
    },
    {
     "t": "$y - 1 = -\\dfrac35 (x - 10)$",
     "fb": "$y - (-1) = y + 1$.",
     "ok": false,
     "y": "Dropped the sign of the $y$-coordinate."
    }
   ],
   "sol": [
    {
     "p": "A slope and one point go straight into point-slope form, keeping each sign."
    },
    {
     "f": "[[plot -2 14 -6 6 | grid | line -0.6,5 | pt 10,-1 s (10, −1)]]",
     "c": ""
    },
    {
     "w": "$y - (-1) = -\\dfrac35 (x - 10)$",
     "r": "Use $y - y_1 = m(x - x_1)$.",
     "rules": [
      [
       "Point-slope form",
       "$y - y_1 = m(x - x_1)$",
       "$x_1 = 10$, $y_1 = -1$"
      ]
     ],
     "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
    },
    {
     "k": "At $x = 10$ the right side is $0$, so $y = -1$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Line $p$ passes through $(0, 1)$ and $(3, 7)$. Which line is parallel to $p$?",
   "opts": [
    {
     "t": "$y = -\\dfrac{1}{2}x + 1$",
     "fb": "Compare the slopes.",
     "ok": false,
     "y": "This slope makes a right angle with $p$, because $2 \\times \\left(-\\tfrac12\\right) = -1$."
    },
    {
     "t": "$y = \\dfrac{1}{2}x - 5$",
     "fb": "Slope is rise over run.",
     "ok": false,
     "y": "Divided the run by the rise when finding the slope of $p$."
    },
    {
     "t": "$y = 2x - 5$",
     "fb": "Both slopes are $2$.",
     "ok": true
    },
    {
     "t": "$y = 6x + 1$",
     "fb": "The rise of $6$ happens over $3$ steps.",
     "ok": false,
     "y": "Used the rise, $6$, as the slope and forgot to divide by the run."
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
   "id": "b3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Buttons and shapes",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "A drink machine gives one kind of drink for each button. Two different buttons give water. Is the drink a function of the button? Explain.",
     "sol": [
      {
       "p": "Look at the inputs. The question is whether any button can give two different drinks."
      },
      {
       "w": "Each button gives exactly one drink",
       "r": "Check the outputs of each input.",
       "m": "M1",
       "rules": [
        [
         "Function",
         "each input has exactly one output",
         "the input is the button"
        ]
       ],
       "y": "A function is something you can rely on: the same input must always give the same result."
      },
      {
       "w": "Yes, it is a function",
       "r": "Two inputs may share an output.",
       "m": "A1"
      },
      {
       "k": "Turn it around: \"water\" goes with two buttons, so the button is not a function of the drink."
      }
     ],
     "ans": "Yes, because each button gives only one drink"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is the graph a function? Explain.\n\n[[plot -6 6 -5 5 | grid | seg -4,0 0,3 cc | seg 0,3 4,0 cc | seg 4,0 0,-3 cc | seg 0,-3 -4,0 cc]]",
     "sol": [
      {
       "p": "Slide a vertical line across the graph and count how often it meets the shape."
      },
      {
       "w": "The line $x = 0$ meets it at $(0, 3)$ and $(0, -3)$",
       "r": "Find a vertical line that meets it twice.",
       "m": "M1",
       "rules": [
        [
         "Vertical line test",
         "a graph is a function if no vertical line meets it twice",
         "try $x = 0$"
        ]
       ],
       "y": "A vertical line is one input. Meeting the graph twice would mean two outputs for that input."
      },
      {
       "w": "It is not a function",
       "r": "The input $0$ has two outputs.",
       "m": "A1"
      },
      {
       "k": "The same happens at $x = 2$, where the heights are $1.5$ and $-1.5$."
      }
     ],
     "ans": "No, because $x = 0$ gives both $3$ and $-3$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A missing value",
   "stem": "| $x$ ¦ $1$ ¦ $3$ ¦ $5$ ¦ $9$ |\n| $y$ ¦ $4$ ¦ $10$ ¦ $16$ ¦ $k$ |",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "The function is linear. Find $k$.",
     "sol": [
      {
       "p": "The rate of change is the same between every two columns. Find it, then use it for the last step."
      },
      {
       "w": "$\\dfrac{10 - 4}{3 - 1} = 3$",
       "r": "Find the rate from the first two columns.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(1, 4)$ and $(3, 10)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$x$ rises by $4$ from $5$ to $9$, so $y$ rises by $3 \\times 4 = 12$",
       "r": "Use the rate for the last step.",
       "m": "M1"
      },
      {
       "w": "$k = 16 + 12 = 28$",
       "r": "Add the change to $16$.",
       "m": "A1",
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
       "k": "The rule is $y = 3x + 1$, and $3(9) + 1 = 28$."
      }
     ],
     "ans": "$k = 28$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Give a value of $k$ that would make the function nonlinear.",
     "sol": [
      {
       "p": "Only one value of $k$ keeps the rate at $3$."
      },
      {
       "w": "Any number except $28$, such as $22$",
       "r": "Choose a value that changes the rate.",
       "m": "A1",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "the rate must be $3$ everywhere"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "k": "With $22$ the last rate is $\\dfrac{6}{4} = 1.5$, not $3$."
      }
     ],
     "ans": "For example $k = 22$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f3",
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
       "p": "Each output gives one equation for its input."
      },
      {
       "w": "Solve $3x - 2 = -8$, $1$ and $13$",
       "r": "Set the rule equal to each output.",
       "m": "M1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "work from the range back to the domain"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$-2, 1, 5$",
       "r": "Solve each equation.",
       "m": "A1"
      },
      {
       "f": "[[map -2 1 5 | -8 1 13 | -2>-8 1>1 5>13 | Domain ; Range]]",
       "c": ""
      },
      {
       "k": "Tripling $5$ and taking $2$ gives $13$."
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
       "p": "Solve first, then see whether the answer is one of the allowed inputs."
      },
      {
       "w": "$3x - 2 = 7$ gives $x = 3$",
       "r": "Solve the equation.",
       "m": "M1"
      },
      {
       "w": "No",
       "r": "$3$ is not in the domain.",
       "m": "R1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "only $-2, 1, 5$ are allowed"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The range lists $-8, 1$ and $13$, and $7$ is not among them."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A table with a letter",
   "stem": "The points in this table all lie on a line with slope $-\\dfrac23$.\n\n| $x$ ¦ $2$ ¦ $8$ |\n| $y$ ¦ $k$ ¦ $4$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "The slope is given, so the two columns of the table make one equation in $k$."
      },
      {
       "f": "[[plot -1 11 -1 11 | grid | fn -0.666667*x+9.33333 | slope 2,8 8,4 | pt 2,8 ne (2, k) | pt 8,4 ne (8, 4)]]",
       "c": "The line falls from $(2, k)$ to $(8, 4)$."
      },
      {
       "w": "$\\dfrac{4 - k}{8 - 2} = -\\dfrac23$",
       "r": "Set the slope between the two points equal to $-\\dfrac23$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the columns $(2, k)$ and $(8, 4)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$k = 8$",
       "r": "Multiply by $6$ to get $4 - k = -4$.",
       "m": "A1"
      },
      {
       "k": "From $8$ down to $4$ over a run of $6$ gives $-\\tfrac46$."
      }
     ],
     "ans": "$k = 8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the value of $y$ when $x = 14$.",
     "sol": [
      {
       "p": "Move along the line from the known point at $x = 8$."
      },
      {
       "f": "[[plot -1 17 -2 11 | grid | fn -0.666667*x+9.33333 | slope 8,4 14,0 | pt 8,4 ne (8, 4) | pt 14,0 ne (14, ?)]]",
       "c": ""
      },
      {
       "w": "From $x = 8$ to $14$ is $6$ units, so $y$ changes by $-\\dfrac23 \\times 6 = -4$",
       "r": "Multiply the slope by the change in $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "used to find a change in $y$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 0$",
       "r": "Take $4$ away from $4$.",
       "m": "A1"
      },
      {
       "k": "Starting from $(2, 8)$, a run of $12$ drops $8$, also reaching $0$."
      }
     ],
     "ans": "$y = 0$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Two taxis on one graph",
   "stem": "The graph shows the cost of a ride with two taxi companies.\n\n[[plot 0 10 0 140 | grid | step 1 20 | fn 40+10*x ; 0 10 | fn 60+5*x ; 0 10 | name 8.4,134 A | name 9.2,97 B | xl distance (km) | yl cost (baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Write an equation for the cost, $y$ baht, of a ride of $x$ km with each company.",
     "sol": [
      {
       "p": "For each line, read the cost at $0$ km. Then find how much the cost rises for each kilometer."
      },
      {
       "w": "$A$: starts at $40$, and $\\dfrac{100 - 40}{6 - 0} = 10$",
       "r": "Use $(0, 40)$ and $(6, 100)$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(0, 40)$ and $(6, 100)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 10x + 40$",
       "r": "Write the equation for $A$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 10$, $b = 40$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$B$: starts at $60$, and $\\dfrac{80 - 60}{4 - 0} = 5$",
       "r": "Use $(0, 60)$ and $(4, 80)$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(0, 60)$ and $(4, 80)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$y = 5x + 60$",
       "r": "Write the equation for $B$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 5$, $b = 60$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "The lines cross at $(4, 80)$, and both equations give $80$ at $x = 4$."
      }
     ],
     "ans": "$A$: $y = 10x + 40$; $\\; B$: $y = 5x + 60$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Which company is cheaper for a ride of $7$ km?",
     "sol": [
      {
       "p": "At $7$ km, look for the lower line."
      },
      {
       "w": "Company $B$",
       "r": "At $x = 7$ the line for $B$ is below the line for $A$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 7$ gives $110$ and $95$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "k": "$B$ costs $95$ baht and $A$ costs $110$ baht."
      }
     ],
     "ans": "Company $B$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f6",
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
   "id": "b3-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A draining tank",
   "stem": "A tank contains $55$ liters of water after $4$ minutes and $40$ liters after $10$ minutes. The water drains at a constant rate.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write an equation for the volume $y$ liters after $x$ minutes.",
     "sol": [
      {
       "p": "A constant rate means a straight line, so find its slope and then its starting value."
      },
      {
       "f": "[[plot 0 13 0 75 | step 2 20 | fn -2.5*x+65 | slope 4,55 10,40 | pt 4,55 ne (4, 55) | pt 10,40 ne (10, 40) | pt 0,65 ne (0, b) | xl time (min) | yl volume (L)]]",
       "c": "Let $b$ be the volume at the start."
      },
      {
       "w": "Slope $= \\dfrac{40 - 55}{10 - 4} = -\\dfrac52$",
       "r": "Find the change in volume each minute.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(4, 55)$ and $(10, 40)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$55 = -\\dfrac52 (4) + b$",
       "r": "Substitute one point into $y = mx + b$, where $b$ is the starting volume.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$x = 4$ and $y = 55$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = -\\dfrac52 x + 65$",
       "r": "Solve for $b = 65$.",
       "m": "A1"
      },
      {
       "k": "After $10$ minutes the tank has lost $25$ of its $65$ liters."
      }
     ],
     "ans": "$y = -\\dfrac52 x + 65$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "When is the tank empty?",
     "sol": [
      {
       "p": "Empty means the volume is zero."
      },
      {
       "f": "[[plot 0 30 0 75 | step 5 20 | fn 65-2.5*x ; 0 26 | pt 26,0 ne (?, 0) | xl time (min) | yl volume (L)]]",
       "c": ""
      },
      {
       "w": "$x = 26$ minutes",
       "r": "Solve $0 = -\\dfrac52 x + 65$.",
       "m": "A1"
      },
      {
       "k": "Losing $2.5$ liters for $26$ minutes is $65$ liters."
      }
     ],
     "ans": "$26$ minutes"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Perpendicular",
   "stem": "Line $L$ is $3x + 4y = 8$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write the slope of a line perpendicular to $L$.",
     "sol": [
      {
       "p": "Read the slope of $L$, then flip it and change its sign."
      },
      {
       "w": "$L$ is $y = -\\dfrac34 x + 2$, so the slope is $\\dfrac43$",
       "r": "Rearrange, then take the negative reciprocal.",
       "m": "A1",
       "rules": [
        [
         "Perpendicular lines",
         "$m_1 \\times m_2 = -1$",
         "$m_1 = -\\tfrac34$"
        ]
       ],
       "y": "A quarter turn swaps the rise and the run and changes one sign, so $\\dfrac{p}{q}$ becomes $-\\dfrac{q}{p}$."
      },
      {
       "k": "Multiplying $-\\tfrac34$ by $\\tfrac43$ gives $-1$."
      }
     ],
     "ans": "$\\dfrac43$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the equation of the line perpendicular to $L$ through $(6, -1)$.",
     "sol": [
      {
       "p": "A slope from (a) and a point are ready for point-slope form."
      },
      {
       "f": "[[plot -3 10 -7 6 | grid | fn 2-0.75*x | fd 4/3*x-9 | pt 6,-1 se (6, −1) | tag -1,2.8 ne L]]",
       "c": "The dashed line goes through $(6, -1)$ and meets $L$ at a right angle."
      },
      {
       "w": "$y + 1 = \\dfrac43 (x - 6)$",
       "r": "Substitute into point-slope form.",
       "m": "M1",
       "rules": [
        [
         "Point-slope form",
         "$y - y_1 = m(x - x_1)$",
         "$x_1 = 6$, $y_1 = -1$"
        ]
       ],
       "y": "The slope from $(x_1, y_1)$ to any point $(x, y)$ on the line is $\\dfrac{y - y_1}{x - x_1} = m$. Multiply across."
      },
      {
       "w": "$y + 1 = \\dfrac43 x - 8$",
       "r": "Multiply out the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$\\tfrac43$ multiplies $x$ and $-6$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = \\dfrac43 x - 9$",
       "r": "Subtract $1$ from both sides.",
       "m": "A1"
      },
      {
       "k": "At $x = 6$ the line is at $8 - 9$, which is $-1$."
      }
     ],
     "ans": "$y = \\dfrac43 x - 9$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f9",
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
       "p": "The line falls, so its ends give the highest and lowest outputs."
      },
      {
       "w": "$f(0) = 10$ and $f(5) = 0$",
       "r": "Find the values at the ends.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the two ends of the domain"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$0 \\le y \\le 10$",
       "r": "The line falls, so these are the limits.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the outputs"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "In the middle, $f(2.5) = 5$."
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
       "p": "Set the rule equal to $4$."
      },
      {
       "f": "[[plot -1 7 -2 12 | grid | seg 0,10 5,0 cc | guide 0,4 3,4 | guide 3,0 3,4 | pt 3,4 ne (?, 4)]]",
       "c": ""
      },
      {
       "w": "$10 - 2x = 4$",
       "r": "Set the function equal to $4$.",
       "m": "M1"
      },
      {
       "w": "$x = 3$",
       "r": "Solve the equation.",
       "m": "A1"
      },
      {
       "k": "Taking $6$ from $10$ leaves $4$."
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
       "p": "Solve the inequality, then keep only the inputs the machine accepts."
      },
      {
       "f": "[[plot -1 7 -2 12 | grid | seg 0,10 5,0 cc | ha 6 | pt 2,6 ne (2, 6) | pt 0,10 ne (0, 10)]]",
       "c": "The part of the graph above the dashed line is on the left."
      },
      {
       "w": "$10 - 2x > 6$ gives $x < 2$",
       "r": "Subtract $10$, then divide by $-2$ and turn the sign.",
       "m": "M1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "dividing by $-2$"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$0 \\le x < 2$",
       "r": "Keep the domain.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "inputs from $0$ to $5$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "At $x = 1$ the value is $8$, above $6$."
      }
     ],
     "ans": "$0 \\le x < 2$"
    }
   ],
   "marks": 6,
   "pages": [
    1,
    3,
    5
   ],
   "calc": true
  },
  {
   "id": "b3-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Three points",
   "stem": "The points $(1, 2)$, $(4, 8)$ and $(7, k)$ lie on one line.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the slope of the line.",
     "sol": [
      {
       "p": "Any two points on a line give its slope."
      },
      {
       "w": "Slope $= \\dfrac{8 - 2}{4 - 1}$",
       "r": "Use the first two points.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "the points $(1, 2)$ and $(4, 8)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "Slope $= 2$",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "A run of $3$ gives a rise of $6$, twice as much."
      }
     ],
     "ans": "$2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "The third point must continue with the same slope."
      },
      {
       "f": "[[plot -1 9 -1 16 | grid | fn 2*x+0 | slope 4,8 7,14 | pt 4,8 nw (4, 8) | pt 7,14 nw (7, k)]]",
       "c": ""
      },
      {
       "w": "From $x = 4$ to $7$ is $3$ units, so $y$ rises by $6$",
       "r": "Multiply the slope by the change in $x$.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "equal to $2$ all along the line"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "$k = 14$",
       "r": "Add $6$ to $8$.",
       "m": "A1"
      },
      {
       "k": "From $(1, 2)$ to $(7, 14)$ the rise is $12$ over $6$."
      }
     ],
     "ans": "$k = 14$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is $(-2, -4)$ also on this line? Explain.",
     "sol": [
      {
       "p": "Find the equation of the line, then test the point in it."
      },
      {
       "w": "$y = 2x$, and $2(-2) = -4$",
       "r": "Use the line through $(1, 2)$ with slope $2$, which passes through the origin.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$x = -2$ and $y = -4$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "Yes",
       "r": "The point makes the equation true.",
       "m": "R1"
      },
      {
       "k": "From $(-2, -4)$ to $(1, 2)$ the slope is again $6$ over $3$."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    4,
    7
   ],
   "calc": true
  }
 ]
};
