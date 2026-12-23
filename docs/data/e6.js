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
       "ok": false
      },
      {
       "t": "the inputs are all different numbers from the outputs",
       "fb": "Inputs and outputs may be equal.",
       "ok": false
      },
      {
       "t": "each output has exactly one input",
       "fb": "Two inputs may share an output.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Each input gives one output",
       "r": "Recall the definition of a function."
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
       "ok": false
      },
      {
       "t": "$(0,0), (1,1), (2,4)$",
       "fb": "Each input appears once.",
       "ok": false
      },
      {
       "t": "$(1,2), (1,3), (2,4)$",
       "fb": "The input $1$ has two outputs.",
       "ok": true
      },
      {
       "t": "$(5,1), (6,0), (7,-1)$",
       "fb": "Each input appears once.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "The input $1$ is paired with $2$ and $3$",
       "r": "Look for a repeated input."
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
       "ok": false
      },
      {
       "t": "The pairs must be in order",
       "fb": "Order does not matter.",
       "ok": false
      },
      {
       "t": "The outputs must be different",
       "fb": "That is not the rule.",
       "ok": false
      },
      {
       "t": "Repeated outputs are allowed",
       "fb": "Only repeated inputs break a function.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Inputs $2, 3, 4$ are all different",
       "r": "Check the inputs."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Mapping diagram",
     "stem": "A mapping diagram sends $1 \\to 4$, $2 \\to 6$, $3 \\to 8$ and $4 \\to 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "List the ordered pairs.",
       "sol": [
        {
         "w": "$(1,4), (2,6), (3,8), (4,6)$",
         "r": "Write each arrow as (input, output).",
         "m": "A1"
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
         "w": "Each input has one output",
         "r": "Check that no input repeats.",
         "m": "M1"
        },
        {
         "w": "Yes, even though $6$ appears twice",
         "r": "A repeated output is allowed.",
         "m": "R1"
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
         "w": "$3(0) - 2 = -2$ and $3(2) - 2 = 4$",
         "r": "Apply the rule to each input.",
         "m": "M1"
        },
        {
         "w": "$3(5) - 2 = 13$",
         "r": "Do the same for $5$.",
         "m": "A1"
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
         "w": "$3x - 2 = 19$",
         "r": "Set the rule equal to $19$.",
         "m": "M1"
        },
        {
         "w": "$x = 7$",
         "r": "Add $2$, then divide by $3$.",
         "m": "A1"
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
         "w": "Two students aged $13$ can have different heights",
         "r": "Find one input with two outputs.",
         "m": "M1"
        },
        {
         "w": "Not a function",
         "r": "One input has more than one output.",
         "m": "R1"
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
         "w": "Each ID belongs to one student with one height at a given time",
         "r": "Check the inputs.",
         "m": "M1"
        },
        {
         "w": "Yes, a function",
         "r": "Every input has one output.",
         "m": "R1"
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
       "ok": false
      },
      {
       "t": "$7$",
       "fb": "This is the starting value.",
       "ok": false
      },
      {
       "t": "$6$",
       "fb": "Divide the change in $y$ by the change in $x$.",
       "ok": false
      },
      {
       "t": "$2$",
       "fb": "$\\dfrac{13 - 7}{3} = 2$.",
       "ok": true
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
       "ok": false
      },
      {
       "t": "$m$, the rate of change",
       "fb": "That is the slope.",
       "ok": false
      },
      {
       "t": "the value of $x$ when $y = 0$",
       "fb": "That is the $x$-intercept.",
       "ok": false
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
     "id": "e6-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write a linear function from the table $x = 2, 3, 4$ and $y = 9, 13, 17$, what should you find first?",
     "opts": [
      {
       "t": "The sum of the $y$ values",
       "fb": "A sum is not used.",
       "ok": false
      },
      {
       "t": "The change in $y$ for each step of $x$",
       "fb": "This is the slope $4$.",
       "ok": true
      },
      {
       "t": "The average of the $x$ values",
       "fb": "It is not needed.",
       "ok": false
      },
      {
       "t": "The $y$ value at $x = 2$ as the intercept",
       "fb": "$x = 2$ is not $0$.",
       "ok": false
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
         "w": "Start $350$, rate $120$",
         "r": "The start is the value at $w = 0$.",
         "m": "M1"
        },
        {
         "w": "$S = 120w + 350$",
         "r": "Write $S = mw + b$.",
         "m": "A1"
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
         "w": "$120w + 350 = 1500$ gives $w = 9.58\\ldots$",
         "r": "Set $S = 1500$.",
         "m": "M1"
        },
        {
         "w": "$10$ weeks",
         "r": "Round up, because $9$ weeks is not enough.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y = x^2 + 1$",
       "fb": "The power of $x$ is $2$.",
       "ok": true
      },
      {
       "t": "$2x + y = 9$",
       "fb": "This is $y = -2x + 9$.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac{x}{4} + 2$",
       "fb": "This has slope $\\tfrac14$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2$ gives a curve",
       "r": "A linear function has $x$ to the first power only."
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
       "ok": false
      },
      {
       "t": "linear, because $x$ goes up by $1$",
       "fb": "The change in $y$ must be constant too.",
       "ok": false
      },
      {
       "t": "linear, because $y$ goes up by $3$ each time",
       "fb": "A constant rate of change.",
       "ok": true
      },
      {
       "t": "nonlinear, because $y$ is not equal to $x$",
       "fb": "Linear does not mean $y = x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5 - 2 = 8 - 5 = 11 - 8 = 3$",
       "r": "Check the change in $y$."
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
       "ok": false
      },
      {
       "t": "The changes in $x$ are not equal, so compare rates",
       "fb": "$\\dfrac{3}{1} = \\dfrac{6}{2} = 3$, so it is linear.",
       "ok": true
      },
      {
       "t": "The changes in $y$ should be multiplied",
       "fb": "Rate is change in $y$ over change in $x$.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The rate is constant.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{7 - 4}{2 - 1} = 3$ and $\\dfrac{13 - 7}{4 - 2} = 3$",
       "r": "Divide each change in $y$ by the change in $x$."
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
         "m": "R1"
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
         "w": "$P = 4s$ and $A = s^2$",
         "r": "Use the formulas for a square.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$y$ goes up as $x$ goes up",
       "fb": "The graph rises from left to right.",
       "ok": true
      },
      {
       "t": "$y$ is positive",
       "fb": "A positive graph can still fall.",
       "ok": false
      },
      {
       "t": "$x$ goes up",
       "fb": "$x$ always goes up from left to right.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Increasing means rising to the right",
       "r": "Read the graph from left to right."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p4-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A distance-time graph is flat from $t = 3$ to $t = 6$. What happened?",
     "opts": [
      {
       "t": "The object stopped",
       "fb": "Distance does not change.",
       "ok": true
      },
      {
       "t": "The object moved faster",
       "fb": "A faster speed is a steeper line.",
       "ok": false
      },
      {
       "t": "The object went back",
       "fb": "That is a falling line.",
       "ok": false
      },
      {
       "t": "The object went uphill",
       "fb": "The graph shows distance, not height.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "A flat line means the distance is constant",
       "r": "Read the change in $y$."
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
       "ok": false
      },
      {
       "t": "Steepness shows distance",
       "fb": "The $y$-value shows distance.",
       "ok": false
      },
      {
       "t": "Steepness shows time",
       "fb": "Time is on the $x$-axis.",
       "ok": false
      },
      {
       "t": "Steepness shows speed",
       "fb": "A steeper line means more distance each second.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Slope of distance-time $=$ speed",
       "r": "Read what the slope measures."
      }
     ],
     "marks": 1
    },
    {
     "id": "e6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the graph",
     "stem": "The graph shows the temperature over $8$ hours.\n\n[[plot 0 8 0 40 | seg 0,20 3,32 | seg 3,32 5,32 | seg 5,32 8,23 | @ 0,20 3,32 5,32 8,23]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "When is the temperature increasing, and when is it constant?",
       "sol": [
        {
         "w": "Increasing from $0$ to $3$ hours",
         "r": "The graph rises there.",
         "m": "A1"
        },
        {
         "w": "Constant from $3$ to $5$ hours",
         "r": "The graph is flat there.",
         "m": "A1"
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
         "w": "$\\dfrac{23 - 32}{8 - 5}$",
         "r": "Divide the change in temperature by the time.",
         "m": "M1"
        },
        {
         "w": "$-3$ degrees per hour",
         "r": "Work out the quotient.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Describe the shape of the distance-from-home graph.",
       "sol": [
        {
         "w": "A rising line, then a flat line",
         "r": "Distance rises, then stays.",
         "m": "A1"
        },
        {
         "w": "Then a falling line back to $0$",
         "r": "Distance from home returns to zero.",
         "m": "A1"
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
         "w": "Out: $\\dfrac{400}{5} = 80$, back: $\\dfrac{400}{4} = 100$ m per minute",
         "r": "Find each speed.",
         "m": "M1"
        },
        {
         "w": "Faster going back",
         "r": "Compare the speeds.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "What is the largest amount of water in the tank?",
       "sol": [
        {
         "w": "$20 \\times 6$",
         "r": "Multiply the rate by the time.",
         "m": "M1"
        },
        {
         "w": "$120$ L",
         "r": "Work out the product.",
         "m": "A1"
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
   "id": "e6-s-m1",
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
     "t": "$(0, 0), (1, 1), (2, 4)$",
     "fb": "Each input has one output.",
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
   "id": "e6-s-f1",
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
      }
     ],
     "ans": "$10$ hours"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e6-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which rule is **not** linear?",
   "opts": [
    {
     "t": "$y = x^2 + 1$",
     "fb": "The variable is squared.",
     "ok": true
    },
    {
     "t": "$y = \\dfrac{x}{5}$",
     "fb": "The slope is $\\tfrac15$.",
     "ok": false
    },
    {
     "t": "$y = 8$",
     "fb": "A horizontal line is linear.",
     "ok": false
    },
    {
     "t": "$y = 4 - x$",
     "fb": "Its graph is a line.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Linear means $y = mx + b$",
     "r": "Compare each rule with the form."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e6-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A graph of distance from home against time is flat for a while. During that time the person is",
   "opts": [
    {
     "t": "walking away",
     "fb": "The distance would rise.",
     "ok": false
    },
    {
     "t": "not moving",
     "fb": "The distance does not change.",
     "ok": true
    },
    {
     "t": "speeding up",
     "fb": "The graph would curve.",
     "ok": false
    },
    {
     "t": "walking home",
     "fb": "The distance would fall.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "A flat graph means no change",
     "r": "Read what the height shows."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e6-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Test a table",
   "stem": "| $x$ ¦ 1 ¦ 2 ¦ 3 ¦ 4\n| $y$ ¦ 5 ¦ 9 ¦ 15 ¦ 23",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Is the function linear? Explain.",
     "sol": [
      {
       "w": "Differences $4, 6, 8$",
       "r": "Subtract each output from the next.",
       "m": "M1"
      },
      {
       "w": "The differences are not equal",
       "r": "Compare the three differences.",
       "m": "A1"
      },
      {
       "w": "So it is not linear",
       "r": "State the conclusion with its reason.",
       "m": "R1"
      }
     ],
     "ans": "Nonlinear"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e6-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "A trip",
   "stem": "A car starts $30$ km from a city and drives toward it at $60$ km per hour.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the distance $d$ from the city after $t$ hours.",
     "sol": [
      {
       "w": "Start $30$, rate $-60$",
       "r": "Find the start value and the rate.",
       "m": "M1"
      },
      {
       "w": "$d = 30 - 60t$",
       "r": "Write the rule.",
       "m": "A1"
      }
     ],
     "ans": "$d = 30 - 60t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Give the domain that makes sense.",
     "sol": [
      {
       "w": "The car arrives when $30 - 60t = 0$",
       "r": "Find when the distance is zero.",
       "m": "M1"
      },
      {
       "w": "$0 \\le t \\le 0.5$",
       "r": "Time runs until arrival.",
       "m": "A1"
      }
     ],
     "ans": "$0 \\le t \\le 0.5$"
    }
   ],
   "marks": 4,
   "pages": [
    1,
    2,
    4
   ],
   "calc": true
  }
 ]
};
