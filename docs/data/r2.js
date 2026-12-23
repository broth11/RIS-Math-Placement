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
       "ok": false
      },
      {
       "t": "Every number can be an input",
       "fb": "A function may have a limited set of inputs.",
       "ok": false
      },
      {
       "t": "Its graph is a straight line",
       "fb": "Curves and separate points can be functions too.",
       "ok": false
      },
      {
       "t": "Each input has exactly one output",
       "fb": "No $x$-value may be paired with two different $y$-values.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[map 1 2 3 | 4 6 | 1>4 2>4 3>6 | Input ; Output]]",
       "c": "Each input has one arrow. Two inputs may share an output."
      },
      {
       "w": "One input, one output",
       "r": "Think of a function as a rule. The same input must always give the same result."
      },
      {
       "w": "$(2, 5)$ and $(3, 5)$ can both belong to a function",
       "r": "Different inputs may have the same output."
      },
      {
       "w": "$(2, 5)$ and $(2, 7)$ cannot",
       "r": "The input $2$ would have two outputs."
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
       "ok": false
      },
      {
       "t": "$x$: $1, 4, 4, 6$ and $y$: $2, 3, 5, 7$",
       "fb": "The input $4$ has two outputs, $3$ and $5$.",
       "ok": true
      },
      {
       "t": "$x$: $-1, 0, 1, 2$ and $y$: $5, 4, 3, 2$",
       "fb": "No input repeats, so this is a function.",
       "ok": false
      },
      {
       "t": "$x$: $1, 2, 3, 4$ and $y$: $6, 6, 6, 6$",
       "fb": "Every input has one output. They may all be equal.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[map 1 4 6 | 2 3 5 7 | 1>2 4>3 4>5 6>7 | x ; y]]",
       "c": "The input 4 has two arrows."
      },
      {
       "w": "Look for a repeated $x$-value",
       "r": "Only a repeated input can stop a relation from being a function."
      },
      {
       "w": "$x = 4$ gives $y = 3$ and $y = 5$",
       "r": "One input has two different outputs, so this is not a function."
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
       "ok": false
      },
      {
       "t": "The graph is a function",
       "fb": "A function meets every vertical line at most once.",
       "ok": false
      },
      {
       "t": "You need to check more vertical lines before you can decide",
       "fb": "One failure is enough.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 7 -4 4 | grid | par 1,0,0 ; 1,0 ; -2.3 2.3 | va 2 | dots 2,1.414 2,-1.414]]",
       "c": "An example: the line x = 2 meets this graph at two points, so x = 2 has two outputs."
      },
      {
       "w": "Points on $x = 2$ all have the input $2$",
       "r": "A vertical line collects the points with one $x$-value."
      },
      {
       "w": "Two points means two outputs for $x = 2$",
       "r": "This breaks the rule for a function. This is the vertical line test."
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
         "w": "Inputs: $-4$, $-1$, $0$, $3$",
         "r": "List the $x$-values and look for a repeat.",
         "m": "M1"
        },
        {
         "w": "It is a function",
         "r": "No input repeats, so each has one output. The output $1$ may appear twice.",
         "m": "R1"
        },
        {
         "f": "[[map -4 -1 0 3 | 1 6 8 | -4>1 -1>6 0>1 3>8 | x ; y]]",
         "c": ""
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
         "w": "The input $5$ appears twice",
         "r": "It is paired with $2$ and with $-2$.",
         "m": "M1"
        },
        {
         "w": "It is not a function",
         "r": "One input has two different outputs.",
         "m": "R1"
        },
        {
         "f": "[[map 1 3 5 | -2 0 2 4 | 5>2 3>0 5>-2 1>4 | x ; y]]",
         "c": ""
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
         "w": "$x = 0$ meets the graph where $y$ is about $2.8$ and $-2.8$",
         "r": "Draw a vertical line, such as the $y$-axis.",
         "m": "M1"
        },
        {
         "w": "It is not a function",
         "r": "The input $0$ has two outputs.",
         "m": "R1"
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
         "w": "Every vertical line meets the graph once",
         "r": "Imagine a vertical line moving from left to right.",
         "m": "M1"
        },
        {
         "w": "It is a function",
         "r": "Each input has one output.",
         "m": "R1"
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
         "w": "Use an input that is there already, with a new output, such as $(2, 0)$",
         "r": "A repeated input is needed.",
         "m": "M1"
        },
        {
         "w": "$2$ would have the outputs $5$ and $0$",
         "r": "One input with two outputs is not allowed.",
         "m": "R1"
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
         "w": "It is a function",
         "r": "Each number of pens has exactly one cost.",
         "m": "A1"
        },
        {
         "w": "It is discrete",
         "r": "You can buy only whole pens, so the graph is separate points.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 6 0 80 | dots 0,0 1,15 2,30 3,45 4,60 5,75 | xl pens | yl cost (baht)]]",
         "c": ""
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
         "w": "Time can be any number from $0$ to $10$, such as $2.5$ minutes",
         "r": "Think about which inputs make sense.",
         "m": "M1"
        },
        {
         "w": "It is continuous",
         "r": "The graph is a line segment with no gaps.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 12 0 70 | seg 0,0 10,60 cc | xl time (minutes) | yl volume (L)]]",
         "c": ""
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
         "w": "$k = 4$",
         "r": "The first two inputs are equal.",
         "m": "A1"
        },
        {
         "w": "$2k - 6 = 4$, so $k = 5$",
         "r": "The last two inputs are equal.",
         "m": "A1"
        },
        {
         "w": "$2k - 6 = k$, so $k = 6$",
         "r": "The first and last inputs are equal.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$f$ times $3$ equals $8$",
       "fb": "The brackets do not mean multiplication here.",
       "ok": false
      },
      {
       "t": "When the input is $8$, the output is $3$",
       "fb": "The number in the bracket is the input.",
       "ok": false
      },
      {
       "t": "When the input is $3$, the output is $8$",
       "fb": "The point $(3, 8)$ is on the graph of $f$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$f(\\text{input}) = \\text{output}$",
       "r": "The input goes inside the bracket."
      },
      {
       "w": "$x = 3$ and $y = 8$, so $(3, 8)$ is on the graph",
       "r": "$f(x)$ is another name for $y$."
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
       "ok": false
      },
      {
       "t": "Write $x = 15$",
       "fb": "$15$ is the output here.",
       "ok": false
      },
      {
       "t": "Write $7 - 2x = 15$",
       "fb": "The output is $15$, so replace $g(x)$ with $15$.",
       "ok": true
      },
      {
       "t": "Write $g = 15x$",
       "fb": "The bracket does not mean multiply.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$7 - 2x = 15$",
       "r": "$g(x)$ is the output, so set the rule equal to $15$."
      },
      {
       "w": "$-2x = 8$, so $x = -4$",
       "r": "Subtract $7$, then divide by $-2$."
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
       "ok": false
      },
      {
       "t": "They should multiply $h$ by $-2$",
       "fb": "$h(-2)$ means use $-2$ as the input.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(-2)^2 - 3(-2) = 10$.",
       "ok": false
      },
      {
       "t": "$(-2)^2$ is $4$, not $-4$",
       "fb": "Put the input in brackets before you square it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$h(-2) = (-2)^2 - 3(-2)$",
       "r": "Replace every $x$ with $(-2)$, in brackets."
      },
      {
       "w": "$h(-2) = 4 + 6 = 10$",
       "r": "Square first, then multiply, then add."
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
         "w": "$f(4) = 6(4) - 5 = 19$",
         "r": "Replace $x$ with $4$.",
         "m": "A1"
        },
        {
         "w": "$f(-1) = 6(-1) - 5 = -11$",
         "r": "Replace $x$ with $-1$.",
         "m": "A1"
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
         "w": "$6x - 5 = 13$",
         "r": "$13$ is the output, so set the rule equal to $13$.",
         "m": "M1"
        },
        {
         "w": "$6x = 18$, so $x = 3$",
         "r": "Add $5$, then divide by $6$.",
         "m": "A1"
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
         "w": "$f(-2) = 4$",
         "r": "Find $-2$ on the $x$-axis, go to the graph and read the height.",
         "m": "A1"
        },
        {
         "w": "$f(4) = -2$",
         "r": "Do the same with $4$.",
         "m": "A1"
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
         "w": "Draw the horizontal line $y = 1$",
         "r": "$1$ is the output, so look for points at height $1$.",
         "m": "M1"
        },
        {
         "w": "$x = -4$ and $x = 1$",
         "r": "The line meets the graph at $(-4, 1)$ and $(1, 1)$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | seg -6,-2 -2,4 cc | seg -2,4 4,-2 -c | ha 1 | pt -4,1 nw (−4, 1) | pt 1,1 ne (1, 1)]]",
         "c": ""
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
         "w": "$T(5) = 120$: after $5$ minutes the oven is at $120^\\circ$C",
         "r": "The input is the time and the output is the temperature.",
         "m": "A1"
        },
        {
         "w": "$T(0) = T(40)$: the oven has the same temperature after $40$ minutes as at the start",
         "r": "Two inputs have the same output.",
         "m": "A1"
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
         "w": "$f(a - 4) = 3(a - 4) + 2$",
         "r": "Replace $x$ with the whole expression, in brackets.",
         "m": "M1"
        },
        {
         "w": "$= 3a - 12 + 2 = 3a - 10$",
         "r": "Expand, then combine the numbers.",
         "m": "A1"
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
         "h": "Method 1: Algebra"
        },
        {
         "w": "$3x + 2 = 10 - x$",
         "r": "Set the two rules equal.",
         "m": "M1"
        },
        {
         "w": "$4x = 8$, so $x = 2$",
         "r": "Add $x$ and subtract $2$, then divide by $4$.",
         "m": "A1"
        },
        {
         "w": "$f(2) = 3(2) + 2 = 8$",
         "r": "Put $x = 2$ into either rule.",
         "m": "A1"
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
         "w": "$f(x + 1) - f(x) = 3(x + 1) + 2 - (3x + 2) = 3$",
         "r": "Expand and combine like terms.",
         "m": "M1"
        },
        {
         "w": "Each step of $1$ to the right goes up $3$, so $3$ is the slope",
         "r": "The answer does not depend on $x$.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "$\\{1, 2, 5\\}$",
       "fb": "These are the inputs, which make the domain.",
       "ok": false
      },
      {
       "t": "$\\{4, 6, 4\\}$",
       "fb": "A repeated value is written only once in a set.",
       "ok": false
      },
      {
       "t": "$\\{4, 6\\}$",
       "fb": "The range is the set of outputs. Write each one once.",
       "ok": true
      }
     ],
     "sol": [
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
       "r": "List each value once, in order."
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
       "ok": false
      },
      {
       "t": "Left to right, along the $x$-axis",
       "fb": "The domain is the set of $x$-values that the graph covers.",
       "ok": true
      },
      {
       "t": "Only at the points where the graph crosses the axes",
       "fb": "These are the intercepts.",
       "ok": false
      },
      {
       "t": "Along the graph, from one end to the other",
       "fb": "The length of the graph does not matter.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Domain: $x$-values",
       "r": "Look at how far left and how far right the graph goes."
      },
      {
       "w": "Range: $y$-values",
       "r": "Look at the lowest and highest points."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A graph has a lowest point at $(2, -5)$ and goes up forever on both sides. What is its range?",
     "opts": [
      {
       "t": "$(-\\infty, \\infty)$",
       "fb": "This is the domain.",
       "ok": false
      },
      {
       "t": "$[2, \\infty)$",
       "fb": "$2$ is the $x$-coordinate of the lowest point.",
       "ok": false
      },
      {
       "t": "$[-5, \\infty)$",
       "fb": "The lowest $y$-value is $-5$, and it is included.",
       "ok": true
      },
      {
       "t": "$(-5, \\infty)$",
       "fb": "The graph reaches $-5$, so it is included.",
       "ok": false
      }
     ],
     "sol": [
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
       "r": "There is no highest value."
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
         "w": "Domain: $\\{-3, 0, 4, 6\\}$",
         "r": "List the $x$-coordinates.",
         "m": "A1"
        },
        {
         "w": "Range: $\\{-1, 2, 7\\}$",
         "r": "List the $y$-coordinates once each, in order.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -3 9 | grid | dots -3,7 0,2 4,2 6,-1]]",
         "c": ""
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
         "w": "$f(-1) = 1$, $\\; f(0) = 3$, $\\; f(5) = 13$",
         "r": "Put each input into the rule.",
         "m": "M1"
        },
        {
         "w": "Range: $\\{1, 3, 13\\}$",
         "r": "Collect the outputs.",
         "m": "A1"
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
         "w": "$-5 \\le x < 3$",
         "r": "Look from left to right. The closed end is included and the open end is not.",
         "m": "A1"
        },
        {
         "w": "$[-5, 3)$",
         "r": "Use $[$ for the closed end and $)$ for the open end.",
         "m": "A1"
        },
        {
         "w": "$-3 \\le y < 5$",
         "r": "Look from bottom to top.",
         "m": "A1"
        },
        {
         "w": "$[-3, 5)$",
         "r": "Use the same ends for the outputs.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | seg -5,-3 3,5 co | guide -5,0 -5,-3 | guide 3,0 3,5 | guide 0,-3 -5,-3 | guide 0,5 3,5]]",
         "c": "The dashed lines show the first and last values of x and y."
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
         "w": "Domain: $(-\\infty, \\infty)$",
         "r": "The graph spreads left and right without end.",
         "m": "A1"
        },
        {
         "w": "Range: $(-\\infty, 4]$",
         "r": "The highest point has $y = 4$, and it is included.",
         "m": "A1"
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
         "w": "$t \\ge 0$",
         "r": "Time starts when the candle is lit.",
         "m": "A1"
        },
        {
         "w": "$18 - 1.5t = 0$, so $t = 12$",
         "r": "The candle is gone when its height is $0$.",
         "m": "M1"
        },
        {
         "w": "$0 \\le t \\le 12$, or $[0, 12]$",
         "r": "Put the two limits together.",
         "m": "A1"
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
         "w": "$h(0) = 18$ and $h(12) = 0$",
         "r": "The height falls all the time, so the ends of the domain give the greatest and least heights.",
         "m": "M1"
        },
        {
         "w": "$0 \\le h \\le 18$, or $[0, 18]$",
         "r": "Write the smaller number first.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 14 0 20 | seg 0,18 12,0 cc | tag 0,18 ne (0, 18) | tag 12,0 ne (12, 0) | xl time t (hours) | yl height (cm)]]",
         "c": ""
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
         "w": "$|y| \\ge 0$, so $x \\ge -3$: the domain is $[-3, \\infty)$",
         "r": "An absolute value is never negative, so the least $x$ is $-3$.",
         "m": "A1"
        },
        {
         "w": "The range is $(-\\infty, \\infty)$",
         "r": "Any $y$-value can be used.",
         "m": "A1"
        },
        {
         "w": "Not a function: $x = 0$ gives $y = 3$ and $y = -3$",
         "r": "One input has two outputs.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 5 -5 5 | grid | seg -3,0 2,5 | seg -3,0 2,-5 | va 0]]",
         "c": "A vertical line such as x = 0 meets the graph twice."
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
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "A slope of $1$ goes up $1$ for each $1$ to the right.",
       "ok": false
      },
      {
       "t": "$0$",
       "fb": "The height does not change, so the rise is $0$.",
       "ok": true
      },
      {
       "t": "It has no slope at all",
       "fb": "$0$ is a slope.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -3 5 | grid | line 0,2 | pt -3,2 n | pt 4,2 n]]",
       "c": "The line does not go up or down: the rise is 0."
      },
      {
       "w": "$m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{0}{x_2 - x_1} = 0$",
       "r": "The $y$-values are equal, so the top of the fraction is $0$."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The line goes down from left to right, so its slope is negative.",
       "ok": false
      },
      {
       "t": "They should add the coordinates",
       "fb": "Slope uses differences.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -1 9 | grid | line -2,9 | slope 1,7 4,1 | pt 1,7 sw (1, 7) | pt 4,1 ne]]",
       "c": "The line falls 6 while it runs 3, so the slope is −2."
      },
      {
       "w": "$m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{1 - 7}{4 - 1}$",
       "r": "Take second minus first on the top **and** the bottom."
      },
      {
       "w": "$m = \\dfrac{-6}{3} = -2$",
       "r": "The line goes down, so a negative slope makes sense."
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
       "ok": false
      },
      {
       "t": "The ride is $6.5$ km long",
       "fb": "The slope is a rate, not a distance.",
       "ok": false
      },
      {
       "t": "One baht pays for $6.5$ km",
       "fb": "The rate is the other way around.",
       "ok": false
      },
      {
       "t": "Each extra kilometer costs $6.5$ baht",
       "fb": "Slope is the change in $C$ for each $1$ km.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$m = \\dfrac{\\text{change in } C}{\\text{change in } d}$",
       "r": "Slope is the change in the vertical amount divided by the change in the horizontal amount."
      },
      {
       "w": "$6.5$ baht per km",
       "r": "The units of a slope are the vertical units per horizontal unit."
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
         "w": "$m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{1 - 5}{6 - (-2)}$",
         "r": "Substitute both points in the same order.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{-4}{8} = -\\dfrac{1}{2}$",
         "r": "Work out the top and the bottom, then simplify.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -2 8 | grid | line -0.5,4 | slope -2,5 6,1 | pt -2,5 sw (−2, 5) | pt 6,1 e (6, 1)]]",
         "c": ""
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
         "w": "$m = \\dfrac{6 - (-1)}{5 - 2}$",
         "r": "Choose any two columns.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{7}{3}$",
         "r": "The other columns also go up $7$ for each $3$.",
         "m": "A1"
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
         "w": "$A$ passes through $(0, 1)$ and $(3, 3)$",
         "r": "Choose two points where the line crosses the corners of the grid.",
         "m": "M1"
        },
        {
         "w": "$m_A = \\dfrac{3 - 1}{3 - 0} = \\dfrac{2}{3}$",
         "r": "Up $2$ and right $3$.",
         "m": "A1"
        },
        {
         "w": "$B$ passes through $(-2, 2)$ and $(0, -4)$",
         "r": "Choose two clear points on $B$.",
         "m": "M1"
        },
        {
         "w": "$m_B = \\dfrac{-4 - 2}{0 - (-2)} = \\dfrac{-6}{2} = -3$",
         "r": "The line falls, so the slope is negative.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | line 0.667,1 | line -3,-4 | slope -3,-1 3,3 | slope -3,5 -2,2 | name 6,3.6 A | name -4.6,4.5 B]]",
         "c": ""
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
         "w": "$-2y = -5x + 8$",
         "r": "Subtract $5x$ from both sides to start isolating $y$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{5}{2}x - 4$, so $m = \\dfrac{5}{2}$",
         "r": "Divide every term by $-2$. The slope is the coefficient of $x$.",
         "m": "A1"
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
         "w": "$\\dfrac{6 - k}{-1 - 3} = \\dfrac{3}{4}$",
         "r": "Put the points into the slope formula.",
         "m": "M1"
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
         "w": "$ky = -2x + 10$, so $y = -\\dfrac{2}{k}x + \\dfrac{10}{k}$",
         "r": "Write the equation in slope-intercept form.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac{2}{k} = -\\dfrac{4}{7}$",
         "r": "The slope is the coefficient of $x$.",
         "m": "M1"
        },
        {
         "w": "$4k = 14$, so $k = \\dfrac{7}{2}$",
         "r": "Cross multiply, then divide by $4$.",
         "m": "A1"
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
         "w": "$\\dfrac{5 - 2}{4 - 0} = \\dfrac{3}{4}$ and $\\dfrac{11 - 5}{12 - 4} = \\dfrac{6}{8} = \\dfrac{3}{4}$",
         "r": "Find the slope between each pair.",
         "m": "M1"
        },
        {
         "w": "Yes",
         "r": "The slopes are equal and the middle point is shared, so the points are on one line.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 14 0 13 | grid | line 0.75,2 | dots 0,2 4,5 12,11]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "Plot $(4, 0)$",
       "fb": "The $4$ is the value of $y$ when $x = 0$.",
       "ok": false
      },
      {
       "t": "Plot $\\left(0, -\\tfrac23\\right)$",
       "fb": "$-\\tfrac23$ is the slope, not the intercept.",
       "ok": false
      },
      {
       "t": "Plot $(0, 4)$",
       "fb": "This is the $y$-intercept. Then use the slope to find another point.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 8 -2 6 | grid | line -0.667,4 | pt 0,4 nw (0, 4) | slope 0,4 3,2]]",
       "c": "Start at (0, 4), then go 3 right and 2 down."
      },
      {
       "w": "$b = 4$, so plot $(0, 4)$",
       "r": "In $y = mx + b$ the $y$-intercept is $(0, b)$."
      },
      {
       "w": "$m = \\dfrac{-2}{3}$: go right $3$ and down $2$ to $(3, 2)$",
       "r": "Slope is rise over run."
      },
      {
       "w": "Draw the line through $(0, 4)$ and $(3, 2)$",
       "r": "Two points fix a line."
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
       "ok": false
      },
      {
       "t": "$(3, -2)$ and slope $-5$",
       "fb": "The slope is the number in front of the bracket, $5$.",
       "ok": false
      },
      {
       "t": "$(3, 2)$ and slope $5$",
       "fb": "$y + 2$ means $y_1 = -2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -7 6 | grid | line 5,-17 | pt 3,-2 e (3, −2)]]",
       "c": ""
      },
      {
       "w": "$y - y_1 = m(x - x_1)$",
       "r": "Compare with point-slope form."
      },
      {
       "w": "$y - (-2) = 5(x - 3)$",
       "r": "So $m = 5$, $x_1 = 3$ and $y_1 = -2$."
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
       "ok": false
      },
      {
       "t": "Going down and left gives a positive slope",
       "fb": "$\\dfrac{-1}{-4} = \\dfrac14$. Go down $1$ and right $4$ instead.",
       "ok": true
      },
      {
       "t": "They should go down $4$ and right $1$",
       "fb": "That gives a slope of $-4$.",
       "ok": false
      },
      {
       "t": "They should start at $(0, 0)$",
       "fb": "You can start at any known point on the line.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4 4 | grid | line -0.25,0 | dash 0.25,0 | pt 0,0 se | pt -4,-1 s | pt 4,-1 s]]",
       "c": "Down 1 and left 4 leads to the dashed line, with a positive slope. Down 1 and right 4 stays on the solid line."
      },
      {
       "w": "$-\\dfrac{1}{4} = \\dfrac{-1}{4}$",
       "r": "Down $1$ and right $4$."
      },
      {
       "w": "$-\\dfrac{1}{4} = \\dfrac{1}{-4}$",
       "r": "Up $1$ and left $4$ is also correct. Only one of the two moves is negative."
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
         "w": "Plot $(0, -5)$. Go right $2$ and up $3$ to $(2, -2)$.",
         "r": "The $y$-intercept is $-5$ and the slope is $\\tfrac32$.",
         "m": "M1"
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | line 1.5,-5 | slope 0,-5 2,-2 | pt 0,-5 w (0, −5) | pt 2,-2 nw (2, −2)]]",
         "r": "Draw a straight line through both points.",
         "m": "A1"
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
         "w": "The line crosses the $y$-axis at $3$, so $b = 3$",
         "r": "Read the $y$-intercept.",
         "m": "A1"
        },
        {
         "w": "From $(0, 3)$ to $(2, 2)$: $m = \\dfrac{-1}{2}$, so $y = -\\dfrac{1}{2}x + 3$",
         "r": "The line goes down $1$ for each $2$ to the right.",
         "m": "A1"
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
         "w": "Plot $(-3, 1)$. Go right $1$ and down $2$ to $(-2, -1)$.",
         "r": "Compare with $y - y_1 = m(x - x_1)$: the point is $(-3, 1)$ and the slope is $-2$.",
         "m": "M1"
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | line -2,-5 | pt -3,1 e (−3, 1) | pt -2,-1 e (−2, −1)]]",
         "r": "Draw a straight line through both points.",
         "m": "A1"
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
         "w": "$y - 1 = -2x - 6$",
         "r": "Expand the bracket.",
         "m": "M1"
        },
        {
         "w": "$y = -2x - 5$",
         "r": "Add $1$ to both sides. The graph crosses the $y$-axis at $-5$.",
         "m": "A1"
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
         "w": "$y - y_1 = m(x - x_1)$ with $m = \\dfrac{1}{3}$, $x_1 = 4$ and $y_1 = -7$",
         "r": "Write the form and match the numbers.",
         "m": "M1"
        },
        {
         "w": "$y + 7 = \\dfrac{1}{3}(x - 4)$",
         "r": "$y - (-7)$ becomes $y + 7$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 10 -11 2 | grid | line 0.333,-8.333 | pt 4,-7 nw (4, −7)]]",
         "c": ""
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
         "w": "$m = \\dfrac{64 - 34}{8 - 3}$",
         "r": "The rate is the slope between $(3, 34)$ and $(8, 64)$.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{30}{5} = 6$ m$^3$ per hour",
         "r": "Divide the change in volume by the change in time.",
         "m": "A1"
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
         "h": "Method 1: Point-slope form"
        },
        {
         "w": "$V - 34 = 6(t - 3)$",
         "r": "Use the point $(3, 34)$ and the slope $6$.",
         "m": "M1"
        },
        {
         "w": "$V - 34 = 6t - 18$",
         "r": "Expand the bracket.",
         "m": "A1"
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
         "w": "$V = 6t + b$, so $34 = 6(3) + b$",
         "r": "Substitute the point $(3, 34)$.",
         "m": "M1"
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
         "w": "The pool held $16$ m$^3$ when the pump started",
         "r": "At the $V$-intercept, $t = 0$.",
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
         "m": "A1"
        },
        {
         "f": "[[plot 0 16 0 120 | fn 6x+16 | pt 0,16 se (0, 16) | pt 14,100 nw (14, 100) | xl time t (hours) | yl volume V (m³)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "Put $x = 0$ and solve for $y$",
       "fb": "This gives the $y$-intercept.",
       "ok": false
      },
      {
       "t": "Put $x = 24$",
       "fb": "$24$ is the constant, not a coordinate.",
       "ok": false
      },
      {
       "t": "Put $y = 0$ and solve for $x$",
       "fb": "Every point on the $x$-axis has $y = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 9 -10 3 | grid | line 1.333,-8 | pt 6,0 nw (6, 0)]]",
       "c": "On the x-axis, y = 0."
      },
      {
       "w": "$4x - 3(0) = 24$",
       "r": "On the $x$-axis, $y = 0$."
      },
      {
       "w": "$x = 6$, so the $x$-intercept is $(6, 0)$",
       "r": "Divide both sides by $4$."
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
       "ok": false
      },
      {
       "t": "Subtract $6x$ from both sides",
       "fb": "This leaves $2y$ alone on the left.",
       "ok": true
      },
      {
       "t": "Add $6x$ to both sides",
       "fb": "This gives $12x + 2y$, which does not isolate $y$.",
       "ok": false
      },
      {
       "t": "Divide only the $2y$ by $2$",
       "fb": "Every term must be divided.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2y = -6x + 10$",
       "r": "Subtract $6x$ from both sides."
      },
      {
       "w": "$y = -3x + 5$",
       "r": "Divide every term by $2$."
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
       "ok": false
      },
      {
       "t": "A horizontal line through $(0, -3)$",
       "fb": "This is $y = -3$.",
       "ok": false
      },
      {
       "t": "A line with slope $-3$",
       "fb": "There is no $y$ in the equation, so the slope is undefined.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 3 -4 4 | grid | vl -3 | pt -3,0 ne (−3, 0)]]",
       "c": ""
      },
      {
       "w": "$(-3, 0)$, $(-3, 2)$ and $(-3, -5)$ all satisfy $x = -3$",
       "r": "$x$ is fixed and $y$ is free."
      },
      {
       "w": "These points make a vertical line",
       "r": "A vertical line is not a function."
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
         "w": "$y = 0$: $\\; 3x = 12$, so $x = 4$",
         "r": "Find the $x$-intercept.",
         "m": "A1"
        },
        {
         "w": "$x = 0$: $\\; 4y = 12$, so $y = 3$",
         "r": "Find the $y$-intercept.",
         "m": "A1"
        },
        {
         "w": "[[plot -3 7 -3 5 | grid | line -0.75,3 | pt 4,0 ne (4, 0) | pt 0,3 ne (0, 3)]]",
         "r": "Draw the line through the two intercepts.",
         "m": "A1"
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
         "w": "$-y = -5x + 7$",
         "r": "Subtract $5x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = 5x - 7$",
         "r": "Multiply every term by $-1$.",
         "m": "A1"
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
         "w": "$-5y = -2x - 10$",
         "r": "Subtract $2x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{2}{5}x + 2$, with slope $\\dfrac{2}{5}$",
         "r": "Divide every term by $-5$.",
         "m": "A1"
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
         "w": "$y = 0$: $\\; 2x = -10$, so $(-5, 0)$",
         "r": "Put $y = 0$ into the original equation.",
         "m": "A1"
        },
        {
         "w": "$x = 0$: $\\; -5y = -10$, so $(0, 2)$",
         "r": "Put $x = 0$ into the original equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 4 -3 5 | grid | line 0.4,2 | pt -5,0 nw (−5, 0) | pt 0,2 nw (0, 2)]]",
         "c": ""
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
         "w": "$4y = 3x - 8$",
         "r": "Multiply every term by $4$ to clear the fraction.",
         "m": "M1"
        },
        {
         "w": "$-3x + 4y = -8$",
         "r": "Subtract $3x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$3x - 4y = 8$",
         "r": "Multiply every term by $-1$, so that $A$ is positive.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The line $3x + 2y = 18$ and the axes make a triangle. Find its area.",
       "sol": [
        {
         "w": "$(6, 0)$ and $(0, 9)$",
         "r": "Put $y = 0$, then $x = 0$, to find the intercepts.",
         "m": "M1"
        },
        {
         "w": "Base $6$ and height $9$",
         "r": "The axes meet at a right angle, so the intercepts give the base and height.",
         "m": "A1"
        },
        {
         "w": "Area $= \\dfrac{1}{2}(6)(9) = 27$ square units",
         "r": "Use $A = \\tfrac12 bh$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 9 -2 11 | grid | tri 0,0 6,0 0,9 | line -1.5,9 | pt 6,0 ne (6, 0) | pt 0,9 ne (0, 9)]]",
         "c": ""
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
         "w": "$x = 2$ and $y = -1$ meet at $(2, -1)$",
         "r": "Find each corner. A vertical line and a horizontal line meet at a right angle.",
         "m": "A1"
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
         "r": "The base is $6$ and the height is $6$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 10 -3 7 | grid | tri 2,-1 8,-1 2,5 | vl 2 | line 0,-1 | line -1,7 | pt 2,-1 sw (2, −1) | pt 8,-1 ne (8, −1) | pt 2,5 ne (2, 5)]]",
         "c": ""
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
         "w": "$\\dfrac{1}{2} \\cdot \\dfrac{c}{3} \\cdot \\dfrac{c}{2} = 12$, so $c^2 = 144$",
         "r": "The intercepts are $\\tfrac{c}{3}$ and $\\tfrac{c}{2}$.",
         "m": "M1"
        },
        {
         "w": "$c = 12$",
         "r": "Take the positive square root, because $c > 0$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "The $x$-intercept",
       "fb": "It is not needed to write the equation.",
       "ok": false
      },
      {
       "t": "The distance between the points",
       "fb": "Distance does not give the direction of the line.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
       "r": "Use both points to find the slope."
      },
      {
       "w": "$y - y_1 = m(x - x_1)$",
       "r": "Then use the slope with either point."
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
       "ok": false
      },
      {
       "t": "$y = 4x - 9$",
       "fb": "$(0, -9)$ is the $y$-intercept, so $b = -9$.",
       "ok": true
      },
      {
       "t": "$y = 4x + 9$",
       "fb": "The intercept is $-9$.",
       "ok": false
      },
      {
       "t": "$y = -9x + 4$",
       "fb": "The slope and the intercept are swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 5 -13 5 | grid | line 4,-9 | pt 0,-9 e (0, −9)]]",
       "c": ""
      },
      {
       "w": "$m = 4$ and $b = -9$",
       "r": "The point has $x = 0$, so it is the $y$-intercept."
      },
      {
       "w": "$y = 4x - 9$",
       "r": "Substitute into $y = mx + b$."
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
       "ok": false
      },
      {
       "t": "It should be $y = 5x + 3$",
       "fb": "$5$ is an $x$-coordinate, not the slope.",
       "ok": false
      },
      {
       "t": "The slope should be $3$",
       "fb": "The slope is given as $2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 8 -8 6 | grid | line 2,-7 | pt 5,3 e (5, 3) | pt 0,-7 e (0, −7)]]",
       "c": "The line crosses the y-axis at −7."
      },
      {
       "w": "$3 = 2(5) + b$",
       "r": "Substitute the point to find $b$."
      },
      {
       "w": "$b = 3 - 10 = -7$",
       "r": "Subtract $10$ from both sides."
      },
      {
       "w": "$y = 2x - 7$",
       "r": "Check: $2(5) - 7 = 3$."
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
         "h": "Method 1: Find the intercept"
        },
        {
         "w": "$4 = -3(2) + b$",
         "r": "Substitute the slope and the point into $y = mx + b$.",
         "m": "M1"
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
         "r": "Substitute into $y - y_1 = m(x - x_1)$.",
         "m": "M1"
        },
        {
         "w": "$y = -3x + 6 + 4 = -3x + 10$",
         "r": "Expand, then add $4$ to both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -4 11 | grid | line -3,10 | pt 2,4 ne (2, 4)]]",
         "c": ""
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
         "w": "$m = \\dfrac{10 - (-2)}{5 - 1} = \\dfrac{12}{4} = 3$",
         "r": "Find the slope first.",
         "m": "M1"
        },
        {
         "w": "$-2 = 3(1) + b$, so $b = -5$",
         "r": "Substitute the point $(1, -2)$.",
         "m": "M1"
        },
        {
         "w": "$y = 3x - 5$",
         "r": "Check with the other point: $3(5) - 5 = 10$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -6 12 | grid | line 3,-5 | pt 1,-2 e (1, −2) | pt 5,10 w (5, 10)]]",
         "c": ""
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
         "w": "$m = \\dfrac{-5 - 7}{2 - (-4)}$",
         "r": "Substitute both points in the same order.",
         "m": "M1"
        },
        {
         "w": "$m = \\dfrac{-12}{6} = -2$",
         "r": "Work out the top and the bottom.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 6 -7 9 | grid | line -2,-1 | slope -4,7 2,-5 | pt -4,7 w (−4, 7) | pt 2,-5 e (2, −5)]]",
         "c": ""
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
         "w": "$y - 7 = -2(x + 4)$",
         "r": "Use the point $(-4, 7)$. With the other point it is $y + 5 = -2(x - 2)$.",
         "m": "A1"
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
         "w": "$y - 7 = -2x - 8$",
         "r": "Expand the bracket.",
         "m": "M1"
        },
        {
         "w": "$f(x) = -2x - 1$",
         "r": "Add $7$ to both sides and write $f(x)$ for $y$.",
         "m": "A1"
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
         "w": "$f(50) = -2(50) - 1$",
         "r": "Substitute $x = 50$.",
         "m": "M1"
        },
        {
         "w": "$f(50) = -101$, so yes",
         "r": "The output matches the $y$-coordinate.",
         "m": "A1"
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
         "w": "$m = \\dfrac{95 - 100}{1500 - 0} = -\\dfrac{1}{300}$",
         "r": "Use the points $(0, 100)$ and $(1500, 95)$.",
         "m": "M1A1"
        },
        {
         "w": "$B(h) = -\\dfrac{1}{300}h + 100$",
         "r": "The $B$-intercept is $100$, because $h = 0$ at sea level.",
         "m": "A1"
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
         "w": "$B(2565) = -\\dfrac{2565}{300} + 100$",
         "r": "Substitute $h = 2565$.",
         "m": "M1"
        },
        {
         "w": "$B = 91.5$ $(91.45)$, so about $91.5^\\circ$C",
         "r": "Divide, then subtract from $100$.",
         "m": "A1"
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
         "m": "A1"
        },
        {
         "f": "[[plot 0 4000 80 102 | fn 100-x/300 | pt 1500,95 ne (1500, 95) | pt 3600,88 sw (3600, 88) | xl height h (m) | yl boiling point (°C)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "$\\dfrac{2}{5}$",
       "fb": "This is the slope of a parallel line.",
       "ok": false
      },
      {
       "t": "$\\dfrac{5}{2}$",
       "fb": "The sign must change too.",
       "ok": false
      },
      {
       "t": "$-\\dfrac{5}{2}$",
       "fb": "Turn the fraction upside down and change the sign.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -5 5 | grid | line 0.4,0 | dash -2.5,0]]",
       "c": "The lines meet at a right angle."
      },
      {
       "w": "$m_1 \\times m_2 = -1$",
       "r": "The slopes of perpendicular lines multiply to $-1$."
      },
      {
       "w": "$\\dfrac{2}{5} \\times \\left(-\\dfrac{5}{2}\\right) = -1$",
       "r": "So the perpendicular slope is the negative reciprocal."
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
       "ok": false
      },
      {
       "t": "They cross, but not at a right angle",
       "fb": "Lines with equal slopes do not cross.",
       "ok": false
      },
      {
       "t": "Perpendicular",
       "fb": "Their slopes would have to multiply to $-1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 5 -7 7 | grid | line 3,1 | dash 3,-3.5]]",
       "c": "The lines have the same slope and different y-intercepts."
      },
      {
       "w": "$-2y = -6x + 7$, so $y = 3x - \\dfrac{7}{2}$",
       "r": "Write the second line in slope-intercept form."
      },
      {
       "w": "$3 = 3$ and $1 \\ne -\\dfrac{7}{2}$",
       "r": "Equal slopes and different intercepts mean parallel."
      }
     ],
     "marks": 1
    },
    {
     "id": "r2-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that the line perpendicular to $y = 4$ through $(3, 1)$ is $y = 1$. What should it be?",
     "opts": [
      {
       "t": "$y = 1$",
       "fb": "This is horizontal, so it is parallel to $y = 4$.",
       "ok": false
      },
      {
       "t": "$x = 1$",
       "fb": "This is vertical, but it does not pass through $(3, 1)$.",
       "ok": false
      },
      {
       "t": "$y = -\\dfrac{1}{4}x$",
       "fb": "The $4$ is a height, not a slope.",
       "ok": false
      },
      {
       "t": "$x = 3$",
       "fb": "$y = 4$ is horizontal, so the perpendicular line is vertical.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 7 -2 6 | grid | line 0,4 | vl 3 | pt 3,1 e (3, 1)]]",
       "c": ""
      },
      {
       "w": "$y = 4$ has slope $0$",
       "r": "It is a horizontal line."
      },
      {
       "w": "$x = 3$",
       "r": "A perpendicular line is vertical, and it has the $x$-coordinate of the point."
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
         "w": "$y = -3x + 5$",
         "r": "Subtract $3x$ to write the second line in slope-intercept form.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{3} \\times (-3) = -1$",
         "r": "Multiply the slopes.",
         "m": "A1"
        },
        {
         "w": "Perpendicular",
         "r": "A product of $-1$ means a right angle.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 7 -5 6 | grid | line 0.333,-2 | dash -3,5]]",
         "c": ""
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
         "w": "$m = -5$",
         "r": "Parallel lines have equal slopes.",
         "m": "M1"
        },
        {
         "w": "$y = -5x + 8$",
         "r": "$(0, 8)$ is the $y$-intercept.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 5 -4 10 | grid | line -5,2 | dash -5,8 | pt 0,8 ne (0, 8)]]",
         "c": ""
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
         "w": "$m = \\dfrac{3}{2}$",
         "r": "Parallel lines have equal slopes.",
         "m": "M1"
        },
        {
         "w": "$-1 = \\dfrac{3}{2}(4) + b$, so $b = -7$",
         "r": "Substitute the point, then subtract $6$.",
         "m": "M1"
        },
        {
         "w": "$y = \\dfrac{3}{2}x - 7$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -8 7 | grid | line 1.5,5 | dash 1.5,-7 | pt 4,-1 e (4, −1)]]",
         "c": ""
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
         "w": "$y = \\dfrac{1}{2}x - 3$",
         "r": "Write the given line in slope-intercept form to find its slope.",
         "m": "M1"
        },
        {
         "w": "$m = -2$",
         "r": "Take the negative reciprocal of $\\tfrac12$.",
         "m": "A1"
        },
        {
         "w": "$y - 5 = -2(x + 3)$",
         "r": "Use point-slope form with $(-3, 5)$.",
         "m": "M1"
        },
        {
         "w": "$y = -2x - 1$",
         "r": "Expand to $-2x - 6$, then add $5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 8 -6 7 | grid | line 0.5,-3 | dash -2,-1 | pt -3,5 e (−3, 5)]]",
         "c": ""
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
         "w": "$m_{AB} = \\dfrac{3 - 1}{2 - (-2)} = \\dfrac{1}{2}$ and $m_{DC} = \\dfrac{-1 - (-3)}{4 - 0} = \\dfrac{1}{2}$",
         "r": "Find the slopes of one pair of opposite sides.",
         "m": "M1"
        },
        {
         "w": "$m_{BC} = \\dfrac{-1 - 3}{4 - 2} = -2$ and $m_{AD} = \\dfrac{-3 - 1}{0 - (-2)} = -2$",
         "r": "Find the slopes of the other pair.",
         "m": "A1"
        },
        {
         "w": "Both pairs of opposite sides are parallel, so $ABCD$ is a parallelogram",
         "r": "Equal slopes mean parallel sides.",
         "m": "R1"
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
         "w": "$m_{AB} \\times m_{BC} = \\dfrac{1}{2} \\times (-2) = -1$",
         "r": "Multiply the slopes of two sides that meet.",
         "m": "M1"
        },
        {
         "w": "$AB$ and $BC$ are perpendicular, so the parallelogram is a rectangle",
         "r": "One right angle in a parallelogram makes all four right angles.",
         "m": "R1"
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
         "w": "$y = -\\dfrac{k}{3}x + 2$",
         "r": "Write the line in slope-intercept form.",
         "m": "M1"
        },
        {
         "w": "$-\\dfrac{k}{3} = -2$",
         "r": "The slope perpendicular to $\\tfrac12$ is $-2$.",
         "m": "M1"
        },
        {
         "w": "$k = 6$",
         "r": "Multiply both sides by $-3$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "Add all four coordinates and divide by $4$",
       "fb": "A point needs two separate coordinates.",
       "ok": false
      },
      {
       "t": "Subtract the coordinates and divide by $2$",
       "fb": "This gives half of the change, not a position.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 9 0 7 | grid | seg 1,2 7,6 cc | pt 4,4 nw M | tag 1,2 w A | tag 7,6 e B]]",
       "c": "M is halfway across and halfway up."
      },
      {
       "w": "$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$",
       "r": "Halfway between two numbers is their mean."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The straight path must be shorter than going $3$ across and $4$ up.",
       "ok": false
      },
      {
       "t": "The differences should be $5$ and $8$",
       "fb": "Distance uses differences: $4 - 1 = 3$ and $6 - 2 = 4$.",
       "ok": false
      },
      {
       "t": "$\\sqrt{9 + 16}$ is $\\sqrt{25}$, not $3 + 4$",
       "fb": "Add first, then take the root.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 6 0 7 | grid | seg 1,2 4,6 cc | slope 1,2 4,6 | name 2.1,4.4 5]]",
       "c": "The distance is the hypotenuse of a right triangle with legs 3 and 4."
      },
      {
       "w": "$d = \\sqrt{(4 - 1)^2 + (6 - 2)^2} = \\sqrt{9 + 16}$",
       "r": "Substitute into the distance formula."
      },
      {
       "w": "$d = \\sqrt{25} = 5$",
       "r": "Add under the root before you take the square root."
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
       "ok": false
      },
      {
       "t": "$\\dfrac{-1 + x}{2} = 5$",
       "fb": "$5$ is the $y$-coordinate of $M$.",
       "ok": false
      },
      {
       "t": "$\\dfrac{-1 + x}{2} = 2$",
       "fb": "The mean of the two $x$-coordinates is $2$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{-1 + 2}{2} = x$",
       "fb": "This finds the midpoint of $A$ and $M$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{-1 + x}{2} = 2$",
       "r": "Write the midpoint formula with $x$ for the unknown end."
      },
      {
       "w": "$-1 + x = 4$, so $x = 5$",
       "r": "Multiply both sides by $2$, then add $1$."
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the midpoint of $PQ$.",
       "sol": [
        {
         "w": "$M = \\left(\\dfrac{-3 + 5}{2}, \\dfrac{8 + 2}{2}\\right)$",
         "r": "Substitute into the midpoint formula.",
         "m": "M1"
        },
        {
         "w": "$M = (1, 5)$",
         "r": "Work out each mean.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | pt 1,5 ne (1, 5) | tag -3,8 w P | tag 5,2 e Q]]",
         "c": ""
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
         "w": "$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = \\sqrt{(5 - (-3))^2 + (2 - 8)^2}$",
         "r": "Substitute into the distance formula.",
         "m": "M1"
        },
        {
         "w": "$d = \\sqrt{64 + 36}$",
         "r": "Square $8$ and $-6$. Both squares are positive.",
         "m": "A1"
        },
        {
         "w": "$d = \\sqrt{100} = 10$",
         "r": "Add, then take the square root.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 8 -1 10 | grid | seg -3,8 5,2 cc | slope -3,8 5,2 | tag -3,8 w P | tag 5,2 e Q]]",
         "c": ""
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the distance from $(-2, -1)$ to $(4, 2)$. Give an exact answer and a value to $3$ significant figures.",
       "sol": [
        {
         "w": "$d = \\sqrt{(4 - (-2))^2 + (2 - (-1))^2} = \\sqrt{6^2 + 3^2}$",
         "r": "Substitute into the distance formula.",
         "m": "M1"
        },
        {
         "w": "$d = \\sqrt{45} = \\sqrt{9 \\times 5} = 3\\sqrt{5}$",
         "r": "Take out the square factor, $9$.",
         "m": "A1"
        },
        {
         "w": "$d = 6.71$ $(6.7082\\ldots)$",
         "r": "Evaluate and round.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 7 -3 4 | grid | seg -2,-1 4,2 cc | slope -2,-1 4,2]]",
         "c": ""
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
         "w": "$\\dfrac{7 + x}{2} = 3$ and $\\dfrac{1 + y}{2} = -2$",
         "r": "Write one equation for each coordinate.",
         "m": "M1"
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
         "f": "[[plot -4 10 -7 3 | grid | seg -1,-5 7,1 cc | pt 3,-2 se M(3, −2) | tag 7,1 ne C(7, 1) | tag -1,-5 sw D(−1, −5)]]",
         "c": ""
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
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the center and the radius.",
       "sol": [
        {
         "w": "Center $= \\left(\\dfrac{-4 + 2}{2}, \\dfrac{1 + 9}{2}\\right) = (-1, 5)$",
         "r": "The center is the midpoint of a diameter.",
         "m": "M1A1"
        },
        {
         "w": "$AB = \\sqrt{(2 + 4)^2 + (9 - 1)^2} = \\sqrt{36 + 64} = 10$",
         "r": "Find the length of the diameter.",
         "m": "M1"
        },
        {
         "w": "Radius $= 5$",
         "r": "Halve the diameter.",
         "m": "A1"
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
         "w": "Distance from the center: $\\sqrt{(3 + 1)^2 + (8 - 5)^2} = \\sqrt{16 + 9} = 5$",
         "r": "A point is on the circle if it is one radius from the center.",
         "m": "M1"
        },
        {
         "w": "Yes, because the distance equals the radius",
         "r": "$5 = 5$.",
         "m": "R1"
        },
        {
         "f": "[[geo auto | circ -1,5 5 | seg -4,1 2,9 | seg -1,5 3,8 | dot -1,5 -4,1 2,9 3,8 | tag -4,1 sw A(−4, 1) | tag 2,9 ne B(2, 9) | tag 3,8 e P(3, 8) | tag -1,5 nw C(−1, 5) | side -1,5 3,8 5]]",
         "c": ""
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
         "w": "$AP = \\sqrt{(3 + 4)^2 + (8 - 1)^2} = \\sqrt{98} = 7\\sqrt{2}$",
         "r": "Find one side next to the right angle.",
         "m": "A1"
        },
        {
         "w": "$PB = \\sqrt{(2 - 3)^2 + (9 - 8)^2} = \\sqrt{2}$",
         "r": "Find the other side next to the right angle.",
         "m": "A1"
        },
        {
         "w": "Area $= \\dfrac{1}{2} \\times 7\\sqrt{2} \\times \\sqrt{2} = \\dfrac{1}{2}(14) = 7$",
         "r": "These two sides are the base and the height.",
         "m": "A1"
        },
        {
         "f": "[[geo auto | circ -1,5 5 | part -4,1 3,8 2,9 | rt 3,8 2,9 -4,1 | tag -4,1 sw A | tag 2,9 ne B | tag 3,8 e P]]",
         "c": "The angle at P is a right angle, so AP and BP are the base and height."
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
       "ok": false
      },
      {
       "t": "$(-4, -1)$",
       "fb": "$|x + 4|$ is $0$ when $x = -4$, and then $y = -1$.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The $-1$ moves the graph down.",
       "ok": false
      },
      {
       "t": "$(4, -1)$",
       "fb": "$x + 4 = 0$ gives $x = -4$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -9 3 -3 6 | grid | fn abs(x+4)-1 | pt -4,-1 s (−4, −1)]]",
       "c": ""
      },
      {
       "w": "$y = a|x - h| + k$ has vertex $(h, k)$",
       "r": "Compare with the general form."
      },
      {
       "w": "$y = |x - (-4)| + (-1)$",
       "r": "So $h = -4$ and $k = -1$."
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
       "ok": false
      },
      {
       "t": "It opens downward and is narrower",
       "fb": "The minus sign flips the graph and the $2$ stretches it vertically.",
       "ok": true
      },
      {
       "t": "It moves down $2$",
       "fb": "That would be $y = |x| - 2$.",
       "ok": false
      },
      {
       "t": "It opens downward and is wider",
       "fb": "A stretch by $2$ makes the sides steeper.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -6 5 | grid | abs -2,0,0 | fd abs(x)]]",
       "c": "The dashed graph is y = |x|."
      },
      {
       "w": "$x = 1$: $\\; |1| = 1$, but $-2|1| = -2$",
       "r": "Each height is multiplied by $-2$."
      },
      {
       "w": "Reflected in the $x$-axis and stretched vertically by $2$",
       "r": "The sides have slopes $-2$ and $2$ in place of $1$ and $-1$."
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
       "ok": false
      },
      {
       "t": "$3$ to the left",
       "fb": "This is $y = |x + 3|$.",
       "ok": false
      },
      {
       "t": "$3$ to the right",
       "fb": "The vertex is where $x - 3 = 0$, which is $x = 3$.",
       "ok": true
      },
      {
       "t": "$3$ up",
       "fb": "This is $y = |x| + 3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 8 -1 6 | grid | abs 1,3,0 | fd abs(x) | pt 3,0 se (3, 0)]]",
       "c": "The dashed graph is y = |x|."
      },
      {
       "w": "$x - 3 = 0$, so $x = 3$",
       "r": "Find the vertex, where the expression inside is $0$."
      },
      {
       "w": "The vertex moves from $(0, 0)$ to $(3, 0)$",
       "r": "That is $3$ units to the right."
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
         "w": "Vertex $(2, 1)$",
         "r": "$h = 2$ and $k = 1$.",
         "m": "A1"
        },
        {
         "w": "[[plot -4 8 -1 7 | grid | abs 1,2,1 | fd abs(x) | pt 2,1 s (2, 1) | pt 0,3 nw (0, 3)]]",
         "r": "Go up $1$ for each $1$ to the left or right of the vertex. The dashed graph is $y = |x|$.",
         "m": "A1"
        },
        {
         "w": "Right $2$ and up $1$",
         "r": "The vertex moves from $(0, 0)$ to $(2, 1)$.",
         "m": "A1"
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
         "w": "$y = |0 - 2| + 1$",
         "r": "Put $x = 0$.",
         "m": "M1"
        },
        {
         "w": "$y = 2 + 1 = 3$",
         "r": "$|-2| = 2$.",
         "m": "A1"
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
         "w": "Reflection in the $x$-axis and a vertical compression by a factor of $\\tfrac12$",
         "r": "The number in front is $-\\tfrac12$.",
         "m": "A1A1"
        },
        {
         "w": "Shift left $1$ and up $4$",
         "r": "$h = -1$ and $k = 4$.",
         "m": "A1"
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
         "w": "Vertex $(-1, 4)$ and points $(3, 2)$ and $(-5, 2)$",
         "r": "Go down $\\tfrac12$ for each $1$ from the vertex, so down $2$ after $4$.",
         "m": "M1"
        },
        {
         "w": "[[plot -11 9 -3 6 | grid | abs -0.5,-1,4 | pt -1,4 nw (−1, 4) | pt 7,0 ne (7, 0) | pt -9,0 nw (−9, 0)]]",
         "r": "Draw two straight sides from the vertex.",
         "m": "A1"
        },
        {
         "w": "Range: $y \\le 4$, or $(-\\infty, 4]$",
         "r": "The vertex is the highest point.",
         "m": "A1"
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
         "w": "$-\\dfrac{1}{2}|x + 1| = -4$, so $|x + 1| = 8$",
         "r": "Subtract $4$, then multiply by $-2$.",
         "m": "M1"
        },
        {
         "w": "$x + 1 = 8$ or $x + 1 = -8$",
         "r": "Split into two equations.",
         "m": "M1"
        },
        {
         "w": "$x = 7$ or $x = -9$",
         "r": "Subtract $1$ in each. These are the $x$-intercepts.",
         "m": "A1"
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
         "w": "$y = a|x + 3| - 4$",
         "r": "The vertex is $(-3, -4)$, so $h = -3$ and $k = -4$.",
         "m": "M1"
        },
        {
         "w": "$2 = a|0 + 3| - 4$",
         "r": "Substitute the point $(0, 2)$.",
         "m": "M1"
        },
        {
         "w": "$3a = 6$, so $a = 2$ and $y = 2|x + 3| - 4$",
         "r": "Add $4$, then divide by $3$.",
         "m": "A1"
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
         "h": "Method 1: Algebra"
        },
        {
         "w": "$|x + 3| < 2$",
         "r": "Add $4$, then divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$-2 < x + 3 < 2$",
         "r": "\"Less than\" gives an AND.",
         "m": "M1"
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
         "r": "Each side rises $4$ from the vertex in $2$ steps of $1$.",
         "m": "M1A1"
        },
        {
         "w": "$-5 < x < -1$",
         "r": "The graph is below the axis between these values.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | abs 2,-3,-4 | pt -5,0 sw (−5, 0) | pt -1,0 se (−1, 0)]]",
         "c": "The graph is below the x-axis between x = −5 and x = −1."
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
         "w": "New vertex: $(-3 + 5, -4 + 1) = (2, -3)$",
         "r": "Move the vertex. The shape does not change.",
         "m": "M1"
        },
        {
         "w": "$y = 2|x - 2| - 3$",
         "r": "Keep $a = 2$ and use the new vertex.",
         "m": "A1"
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
   "id": "r2-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which point can be added to $\\{(0, 4), (1, 6), (2, 8)\\}$ so that the relation is still a function?",
   "opts": [
    {
     "t": "$(1, 8)$",
     "fb": "The input $1$ would have two outputs.",
     "ok": false
    },
    {
     "t": "$(2, 6)$",
     "fb": "The input $2$ would have two outputs.",
     "ok": false
    },
    {
     "t": "$(3, 4)$",
     "fb": "$3$ is a new input. An output may repeat.",
     "ok": true
    },
    {
     "t": "$(0, 5)$",
     "fb": "The input $0$ would have two outputs.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[map 0 1 2 3 | 4 6 8 | 0>4 1>6 2>8 3>4 | Input ; Output]]",
     "c": "Each input still has one output."
    },
    {
     "w": "Inputs already used: $0$, $1$, $2$",
     "r": "A new point must not give one of these a second output."
    },
    {
     "w": "$(3, 4)$",
     "r": "$3$ is a new input, so the relation is still a function."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r2-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Let $f(x) = 5 - x$. A student says $f(x + 2) = 7 - x$. What is correct?",
   "opts": [
    {
     "t": "$f(x + 2) = 5 - 2x$",
     "fb": "The input is $x + 2$, not $2x$.",
     "ok": false
    },
    {
     "t": "$f(x + 2) = 7 - x$",
     "fb": "The minus sign applies to the $2$ as well.",
     "ok": false
    },
    {
     "t": "$f(x + 2) = 3 - x$",
     "fb": "$5 - (x + 2) = 5 - x - 2$.",
     "ok": true
    },
    {
     "t": "$f(x + 2) = 10 - 2x$",
     "fb": "This multiplies the function by $2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$f(x + 2) = 5 - (x + 2)$",
     "r": "Replace $x$ with the whole input, in brackets."
    },
    {
     "w": "$= 5 - x - 2 = 3 - x$",
     "r": "The minus sign changes both signs in the bracket."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r2-s-m3",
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
     "t": "$[-4, 6)$",
     "fb": "The open and closed ends are the wrong way around.",
     "ok": false
    },
    {
     "t": "$[-2, 3)$",
     "fb": "This is the range.",
     "ok": false
    },
    {
     "t": "$(-4, 6)$",
     "fb": "The closed circle shows that $6$ is included.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "The graph goes from $x = -4$ to $x = 6$",
     "r": "The domain is about left and right."
    },
    {
     "w": "$-4 < x \\le 6$, or $(-4, 6]$",
     "r": "An open circle gives $($ and a closed circle gives $]$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r2-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A line passes through $(2, 7)$ and $(2, -3)$. What is true about it?",
   "opts": [
    {
     "t": "Its slope is $0$",
     "fb": "That is a horizontal line.",
     "ok": false
    },
    {
     "t": "Its slope is undefined",
     "fb": "The $x$-values are equal, so the run is $0$.",
     "ok": true
    },
    {
     "t": "It is a function",
     "fb": "The input $2$ has many outputs.",
     "ok": false
    },
    {
     "t": "Its slope is $-10$",
     "fb": "$-10$ is only the rise.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -3 6 -5 8 | grid | vl 2 | pt 2,7 e (2, 7) | pt 2,-3 e (2, −3)]]",
     "c": ""
    },
    {
     "w": "$m = \\dfrac{-3 - 7}{2 - 2} = \\dfrac{-10}{0}$",
     "r": "Division by $0$ is not possible."
    },
    {
     "w": "The line is $x = 2$, which is vertical",
     "r": "The slope of a vertical line is undefined."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r2-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which two points are quickest to find to graph $5x + 2y = 20$?",
   "opts": [
    {
     "t": "$(0, 0)$ and $(4, 10)$",
     "fb": "Neither point satisfies the equation.",
     "ok": false
    },
    {
     "t": "The intercepts, $(4, 0)$ and $(0, 10)$",
     "fb": "Putting $0$ for one letter leaves a one-step equation.",
     "ok": true
    },
    {
     "t": "$(5, 0)$ and $(0, 2)$",
     "fb": "The coefficients are not the intercepts.",
     "ok": false
    },
    {
     "t": "$(1, 7.5)$ and $(3, 2.5)$",
     "fb": "These are on the line, but decimals are hard to plot.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -1 7 -2 12 | grid | line -2.5,10 | pt 4,0 ne (4, 0) | pt 0,10 ne (0, 10)]]",
     "c": ""
    },
    {
     "w": "$y = 0$: $\\; 5x = 20$, so $x = 4$",
     "r": "Find the $x$-intercept."
    },
    {
     "w": "$x = 0$: $\\; 2y = 20$, so $y = 10$",
     "r": "Find the $y$-intercept."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r2-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line is perpendicular to $y = -4x + 3$?",
   "opts": [
    {
     "t": "$y = 4x + 3$",
     "fb": "The slope must be turned upside down too.",
     "ok": false
    },
    {
     "t": "$y = -4x - 6$",
     "fb": "Equal slopes give a parallel line.",
     "ok": false
    },
    {
     "t": "$y = \\dfrac{1}{4}x - 6$",
     "fb": "$-4 \\times \\dfrac14 = -1$.",
     "ok": true
    },
    {
     "t": "$y = -\\dfrac{1}{4}x + 3$",
     "fb": "The sign must change.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -6 6 -8 6 | grid | line -4,3 | dash 0.25,-6]]",
     "c": ""
    },
    {
     "w": "$m = \\dfrac{1}{4}$",
     "r": "The negative reciprocal of $-4$ is $\\tfrac14$."
    },
    {
     "w": "$y = \\dfrac{1}{4}x - 6$",
     "r": "The $y$-intercept does not matter."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r2-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student finds the midpoint of $(2, 9)$ and $(8, 1)$ as $(3, -4)$. What did they do wrong?",
   "opts": [
    {
     "t": "They forgot to halve",
     "fb": "$3$ is half of $8 - 2 = 6$.",
     "ok": false
    },
    {
     "t": "They subtracted the coordinates before halving",
     "fb": "Add them, then halve: $(5, 5)$.",
     "ok": true
    },
    {
     "t": "They swapped $x$ and $y$",
     "fb": "The order is right, but the operation is not.",
     "ok": false
    },
    {
     "t": "Nothing is wrong",
     "fb": "A midpoint must be between the ends, and $-4$ is not between $9$ and $1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot 0 10 0 11 | grid | seg 2,9 8,1 cc | pt 5,5 ne (5, 5) | tag 2,9 ne (2, 9) | tag 8,1 ne (8, 1)]]",
     "c": "The midpoint must be between the two points."
    },
    {
     "w": "$\\left(\\dfrac{2 + 8}{2}, \\dfrac{9 + 1}{2}\\right)$",
     "r": "The midpoint uses the **sum** of the coordinates."
    },
    {
     "w": "$(5, 5)$",
     "r": "Both values are between the ends."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "r2-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has a graph that opens downward with its vertex at $(0, 6)$?",
   "opts": [
    {
     "t": "$y = -|x| + 6$",
     "fb": "The minus sign flips the graph, and $+6$ moves it up.",
     "ok": true
    },
    {
     "t": "$y = |x| - 6$",
     "fb": "This opens upward from $(0, -6)$.",
     "ok": false
    },
    {
     "t": "$y = -6|x|$",
     "fb": "The vertex is $(0, 0)$.",
     "ok": false
    },
    {
     "t": "$y = -|x + 6|$",
     "fb": "The vertex is $(-6, 0)$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -7 7 -2 8 | grid | abs -1,0,6 | pt 0,6 ne (0, 6)]]",
     "c": ""
    },
    {
     "w": "$a < 0$",
     "r": "A graph that opens downward has a negative number in front."
    },
    {
     "w": "$h = 0$ and $k = 6$, so $y = -|x| + 6$",
     "r": "Use $y = a|x - h| + k$."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "r2-s-f1",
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
       "w": "The inputs $2$, $3$ and $4$ are all different",
       "r": "Check the inputs only.",
       "m": "M1"
      },
      {
       "w": "It is a function",
       "r": "Each input has one output, even though the outputs are equal.",
       "m": "R1"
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
       "w": "A student may have clubs on Monday and on Thursday",
       "r": "Look for one input that can have two outputs.",
       "m": "M1"
      },
      {
       "w": "It is not always a function",
       "r": "That student would have two outputs.",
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
   "id": "r2-s-f2",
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
       "w": "$B(5) = 96 - 8(5) = 56$",
       "r": "Substitute $t = 5$.",
       "m": "A1"
      },
      {
       "w": "After $5$ hours the battery is at $56\\%$",
       "r": "The input is time and the output is the level.",
       "m": "A1"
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
       "w": "$96 - 8t = 20$",
       "r": "$20$ is the output.",
       "m": "M1"
      },
      {
       "w": "$-8t = -76$, so $t = 9.5$ hours",
       "r": "Subtract $96$, then divide by $-8$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 14 0 110 | fn 96-8x ; 0 12 | pt 5,56 ne (5, 56) | pt 9.5,20 ne (9.5, 20) | xl time (hours) | yl battery (%)]]",
       "c": ""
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
   "id": "r2-s-f3",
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
       "w": "Domain: $(-\\infty, \\infty)$",
       "r": "The graph continues to the left and the right.",
       "m": "A1"
      },
      {
       "w": "The lowest point is $(2, -5)$",
       "r": "Look for the least $y$-value.",
       "m": "M1"
      },
      {
       "w": "Range: $[-5, \\infty)$",
       "r": "$-5$ is included and there is no highest value.",
       "m": "A1"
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
   "id": "r2-s-f4",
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
       "w": "$m = \\dfrac{6 - (-4)}{3 - (-1)}$",
       "r": "Substitute into the slope formula.",
       "m": "M1"
      },
      {
       "w": "$m = \\dfrac{10}{4} = \\dfrac{5}{2}$",
       "r": "Simplify the fraction.",
       "m": "A1"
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
       "w": "$3y = -7x + 9$, so $y = -\\dfrac{7}{3}x + 3$",
       "r": "Write line $B$ in slope-intercept form.",
       "m": "M1"
      },
      {
       "w": "$\\left|\\dfrac{5}{2}\\right| = 2.5$ and $\\left|-\\dfrac{7}{3}\\right| = 2.33\\ldots$",
       "r": "Steepness depends on the size of the slope, not on its sign.",
       "m": "A1"
      },
      {
       "w": "Line $A$ is steeper",
       "r": "$2.5 > 2.33\\ldots$",
       "m": "R1"
      },
      {
       "f": "[[plot -5 6 -7 7 | grid | line 2.5,-1.5 | dash -2.3333,3]]",
       "c": "Line A is solid and line B is dashed."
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
   "id": "r2-s-f5",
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
       "w": "Plot $(-2, -3)$. Go right $3$ and up $4$ to $(1, 1)$.",
       "r": "Read the point and the slope.",
       "m": "M1"
      },
      {
       "w": "[[plot -6 5 -5 5 | grid | line 1.333,-0.333 | pt -2,-3 w (−2, −3) | pt 1,1 e (1, 1)]]",
       "r": "Draw the line through both points.",
       "m": "A1"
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
       "w": "$y + 3 = \\dfrac{4}{3}(0 + 2) = \\dfrac{8}{3}$",
       "r": "Put $x = 0$.",
       "m": "M1"
      },
      {
       "w": "$y = \\dfrac{8}{3} - 3 = -\\dfrac{1}{3}$",
       "r": "Subtract $3$ from both sides.",
       "m": "A1"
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
   "id": "r2-s-f6",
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
       "w": "$s = 0$: $\\; j = 8$. The student can buy $8$ juices and no snacks.",
       "r": "Put $s = 0$.",
       "m": "A1"
      },
      {
       "w": "$j = 0$: $\\; s = 12$. The student can buy $12$ snacks and no juice.",
       "r": "Put $j = 0$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 0 14 | seg 0,12 8,0 | pt 0,12 ne (0, 12) | pt 8,0 ne (8, 0) | xl juices j | yl snacks s]]",
       "c": ""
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
       "w": "$20s = -30j + 240$, so $s = -\\dfrac{3}{2}j + 12$",
       "r": "Subtract $30j$, then divide by $20$.",
       "m": "A1"
      },
      {
       "w": "For every $2$ extra juices, the student buys $3$ fewer snacks",
       "r": "A slope of $-\\tfrac32$ is down $3$ for each $2$ across.",
       "m": "R1"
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
   "id": "r2-s-f7",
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
       "w": "$m = \\dfrac{7 - 1}{3 - (-6)} = \\dfrac{6}{9} = \\dfrac{2}{3}$",
       "r": "Find the slope and simplify it.",
       "m": "M1"
      },
      {
       "w": "$7 = \\dfrac{2}{3}(3) + b$, so $b = 5$",
       "r": "Substitute the point $(3, 7)$.",
       "m": "M1"
      },
      {
       "w": "$y = \\dfrac{2}{3}x + 5$",
       "r": "Check with the other point: $\\tfrac23(-6) + 5 = 1$.",
       "m": "A1"
      },
      {
       "f": "[[plot -9 6 -2 9 | grid | line 0.667,5 | pt -6,1 nw (−6, 1) | pt 3,7 nw (3, 7)]]",
       "c": ""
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
       "w": "$3y = 2x + 15$",
       "r": "Multiply every term by $3$.",
       "m": "M1"
      },
      {
       "w": "$2x - 3y = -15$",
       "r": "Move the variables to one side.",
       "m": "A1"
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
   "id": "r2-s-f8",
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
       "w": "$2 = -\\dfrac{1}{3}(6) + b$",
       "r": "Use the same slope and substitute the point.",
       "m": "M1"
      },
      {
       "w": "$b = 4$, so $y = -\\dfrac{1}{3}x + 4$",
       "r": "Add $2$ to both sides.",
       "m": "A1"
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
       "w": "$m = 3$",
       "r": "The negative reciprocal of $-\\tfrac13$ is $3$.",
       "m": "A1"
      },
      {
       "w": "$2 = 3(6) + b$",
       "r": "Substitute the point.",
       "m": "M1"
      },
      {
       "w": "$b = -16$, so $y = 3x - 16$",
       "r": "Subtract $18$ from both sides.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 11 -4 8 | grid | line -0.333,4 | dash 3,-16 | pt 6,2 sw (6, 2)]]",
       "c": ""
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
   "id": "r2-s-f9",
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
       "w": "$\\left(\\dfrac{-5 + 3}{2}, \\dfrac{2 + 6}{2}\\right)$",
       "r": "Use the midpoint formula.",
       "m": "M1"
      },
      {
       "w": "$(-1, 4)$",
       "r": "Work out each mean.",
       "m": "A1"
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
       "w": "$\\sqrt{(-1 - (-5))^2 + (4 - 2)^2} = \\sqrt{16 + 4}$",
       "r": "Find the distance from Ann's house to the midpoint.",
       "m": "M1"
      },
      {
       "w": "$\\sqrt{20} = 2\\sqrt{5}$",
       "r": "Take out the square factor, $4$.",
       "m": "A1"
      },
      {
       "w": "$4.47$ $(4.4721\\ldots)$ km",
       "r": "Evaluate and give units. Bo travels the same distance.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 6 -1 8 | grid | seg -5,2 3,6 cc | pt -1,4 nw (−1, 4) | tag -5,2 s Ann | tag 3,6 n Bo]]",
       "c": ""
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
   "id": "r2-s-f10",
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
       "w": "Vertex $(1, -6)$",
       "r": "$h = 1$ and $k = -6$.",
       "m": "A1"
      },
      {
       "w": "Range: $y \\ge -6$, or $[-6, \\infty)$",
       "r": "$a = 3$ is positive, so the vertex is the lowest point.",
       "m": "A1"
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
       "w": "$3|x - 1| = 6$, so $|x - 1| = 2$",
       "r": "Set $g(x) = 0$, add $6$ and divide by $3$.",
       "m": "M1"
      },
      {
       "w": "$x - 1 = 2$ or $x - 1 = -2$",
       "r": "Split into two equations.",
       "m": "M1"
      },
      {
       "w": "$(3, 0)$ and $(-1, 0)$",
       "r": "Add $1$ in each.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 6 -7 5 | grid | abs 3,1,-6 | pt 1,-6 e (1, −6) | pt 3,0 se (3, 0) | pt -1,0 sw (−1, 0)]]",
       "c": ""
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
   "id": "r2-s-f11",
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
       "w": "$M = \\left(\\dfrac{-1 + 7}{2}, \\dfrac{6 + 2}{2}\\right)$",
       "r": "Use the midpoint formula.",
       "m": "M1"
      },
      {
       "w": "$M = (3, 4)$",
       "r": "Work out each mean.",
       "m": "A1"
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
       "w": "$m = \\dfrac{2 - 6}{7 - (-1)}$",
       "r": "Substitute both points.",
       "m": "M1"
      },
      {
       "w": "$m = \\dfrac{-4}{8} = -\\dfrac{1}{2}$",
       "r": "Simplify the fraction.",
       "m": "A1"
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
       "w": "$m = 2$",
       "r": "Take the negative reciprocal of $-\\tfrac12$.",
       "m": "A1"
      },
      {
       "w": "$y - 4 = 2(x - 3)$",
       "r": "Use point-slope form with $M(3, 4)$.",
       "m": "M1"
      },
      {
       "w": "$y = 2x - 2$",
       "r": "Expand, then add $4$.",
       "m": "A1"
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
       "w": "$CA = \\sqrt{(5 + 1)^2 + (8 - 6)^2} = \\sqrt{36 + 4} = \\sqrt{40}$",
       "r": "Use the distance formula.",
       "m": "M1"
      },
      {
       "w": "$CB = \\sqrt{(5 - 7)^2 + (8 - 2)^2} = \\sqrt{4 + 36} = \\sqrt{40}$",
       "r": "Do the same with $B$.",
       "m": "A1"
      },
      {
       "w": "$CA = CB$",
       "r": "Both distances are $\\sqrt{40}$.",
       "m": "R1"
      },
      {
       "f": "[[plot -3 10 -2 10 | grid | seg -1,6 7,2 cc | dash 2,-2 | seg -1,6 5,8 | seg 5,8 7,2 | pt 3,4 sw M | pt 5,8 e C | tag -1,6 w A | tag 7,2 e B]]",
       "c": "The dashed line is the perpendicular bisector."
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
   "id": "r2-s-f12",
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
       "w": "$m = \\dfrac{185 - 95}{5 - 2} = 30$",
       "r": "Use the points $(2, 95)$ and $(5, 185)$.",
       "m": "A1"
      },
      {
       "w": "Each extra hour costs $30$ baht",
       "r": "A slope is a rate of change.",
       "m": "R1"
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
       "w": "$95 = 30(2) + b$",
       "r": "Substitute the slope and one point.",
       "m": "M1"
      },
      {
       "w": "$b = 35$, so $C(t) = 30t + 35$",
       "r": "Subtract $60$ from both sides.",
       "m": "A1"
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
       "w": "Domain: $0 < t \\le 10$",
       "r": "Time is positive, and at most $10$ hours.",
       "m": "A1"
      },
      {
       "w": "$C(0) = 35$ and $C(10) = 335$",
       "r": "Find the costs at the ends of the domain.",
       "m": "M1"
      },
      {
       "w": "Range: $35 < C \\le 335$",
       "r": "The cost goes up all the time.",
       "m": "A1"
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
       "w": "$30t + 35 = 260$, so $t = 7.5$",
       "r": "Subtract $35$, then divide by $30$.",
       "m": "A1"
      },
      {
       "w": "$260$ baht pays for $7.5$ hours",
       "r": "The input is time in hours.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 12 0 400 | seg 0,35 10,335 oc | pt 7.5,260 nw (7.5, 260) | xl hours t | yl cost (baht)]]",
       "c": ""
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
 ]
};
