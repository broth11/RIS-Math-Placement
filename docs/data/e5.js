window.UNITS=window.UNITS||{};
window.UNITS.e5={
 "id": "e5",
 "no": 5,
 "title": "Systems of Linear Equations",
 "pages": [
  {
   "n": 1,
   "title": "Solving by graphing",
   "skills": "Solving systems of linear equations by graphing",
   "topic": "Systems",
   "uses": [
    "e4.4"
   ],
   "goal": "Find where two lines cross.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e5-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The solution of a system of two linear equations, seen on a graph, is",
     "opts": [
      {
       "t": "the point where the lines cross",
       "fb": "It satisfies both equations.",
       "ok": true
      },
      {
       "t": "the slope of the lines",
       "fb": "A slope is not a point.",
       "ok": false,
       "y": "Confused how steep a line is with a point on it."
      },
      {
       "t": "the $y$-intercept of the first line",
       "fb": "That satisfies only one equation.",
       "ok": false,
       "y": "Looked at only one of the two lines."
      },
      {
       "t": "every point on either line",
       "fb": "A solution must satisfy both.",
       "ok": false,
       "y": "Thought that lying on either line is enough."
      }
     ],
     "sol": [
      {
       "p": "A solution has to make both equations true. Think about where on a graph that happens."
      },
      {
       "f": "[[plot -2 6 -1 6 | grid | line 1,0 | dash -1,4 | pt 2,2 e solution]]",
       "c": ""
      },
      {
       "w": "A point on both lines satisfies both equations",
       "r": "Use the meaning of a graph."
      },
      {
       "k": "Each line alone has endless solutions, but only the shared point serves both."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point solves $y = x + 2$ and $y = 2x - 1$?",
     "opts": [
      {
       "t": "$(1, 3)$",
       "fb": "$2x - 1 = 1$ at $x = 1$.",
       "ok": false,
       "y": "Stopped after one equation worked."
      },
      {
       "t": "$(2, 4)$",
       "fb": "$2x - 1 = 3$ at $x = 2$.",
       "ok": false,
       "y": "Tested only the first equation."
      },
      {
       "t": "$(5, 3)$",
       "fb": "The coordinates are swapped.",
       "ok": false,
       "y": "Read the pair in the wrong order."
      },
      {
       "t": "$(3, 5)$",
       "fb": "$3 + 2 = 5$ and $2(3) - 1 = 5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Put each pair into both equations. The answer must pass both tests."
      },
      {
       "f": "[[plot -3 6 -3 8 | grid | line 1,2 | dash 2,-1 | pt 3,5 se (3, 5)]]",
       "c": ""
      },
      {
       "w": "$x = 3$: $x + 2 = 5$ and $2x - 1 = 5$",
       "r": "Test the point in both equations."
      },
      {
       "k": "On the graph the two lines meet exactly there."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $(1, 4)$ solves $y = 3x + 1$ and $y = x + 5$ because it satisfies the first equation. What is wrong?",
     "opts": [
      {
       "t": "It must satisfy both equations",
       "fb": "$1 + 5 = 6$, not $4$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "One equation is not enough.",
       "ok": false,
       "y": "Accepted one true equation as enough."
      },
      {
       "t": "The point is not on the first line",
       "fb": "$3(1) + 1 = 4$, so it is.",
       "ok": false,
       "y": "Doubted a check that was actually correct."
      },
      {
       "t": "Systems can only be solved by graphing",
       "fb": "A check by substitution is valid.",
       "ok": false,
       "y": "Thought that substitution cannot test a point."
      }
     ],
     "sol": [
      {
       "p": "The student tested one equation. Test the other one."
      },
      {
       "f": "[[plot -2 5 -1 11 | line 3,1 | dash 1,5 | pt 1,4 se (1, 4) | pt 2,7 se (2, 7)]]",
       "c": "(1, 4) is on the first line only. The lines cross at (2, 7)."
      },
      {
       "w": "$x + 5 = 6 \\ne 4$",
       "r": "Substitute into the second equation."
      },
      {
       "k": "The lines do meet, but at $(2, 7)$, where both give $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Check a solution",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $(2, 3)$ a solution of $x + y = 5$ and $2x - y = 1$?",
       "sol": [
        {
         "p": "Try the pair in each equation in turn."
        },
        {
         "w": "$2 + 3 = 5$",
         "r": "Substitute into the first equation.",
         "m": "M1"
        },
        {
         "w": "$2(2) - 3 = 1$, so yes",
         "r": "Substitute into the second equation. Both are true.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -2 6 | grid | line -1,5 | dash 2,-1 | pt 2,3 e (2, 3)]]",
         "c": ""
        },
        {
         "k": "The two graphs pass through the same point."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $(4, 1)$ a solution of the same system?",
       "sol": [
        {
         "p": "Use the same test. One failure is enough to reject the pair."
        },
        {
         "w": "$4 + 1 = 5$, but $2(4) - 1 = 7$",
         "r": "Test both equations.",
         "m": "M1"
        },
        {
         "w": "No, because the second equation is false",
         "r": "A solution must make both true.",
         "m": "R1"
        },
        {
         "f": "[[plot -2 7 -2 6 | grid | line -1,5 | dash 2,-1 | pt 4,1 ne (4, 1)]]",
         "c": "(4, 1) is on the solid line only."
        },
        {
         "k": "The second equation needs $1$ on the right, and $7$ is far from it."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "e5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Read the crossing",
     "stem": "[[plot -2 6 -2 8 | grid | 1,1 | -1,5 | @ 2,3]]\n\nThe solid line is $y = x + 1$ and the dashed line is $y = -x + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use the graph to solve the system.",
       "sol": [
        {
         "p": "On a graph the solution is the point that both lines share."
        },
        {
         "w": "The lines cross at $(2, 3)$",
         "r": "Read the crossing point.",
         "m": "M1"
        },
        {
         "w": "$x = 2$, $y = 3$",
         "r": "Write both values.",
         "m": "A1"
        },
        {
         "k": "At $x = 2$ the two equations give $3$ and $3$."
        }
       ],
       "ans": "$(2, 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Check your answer in both equations.",
       "sol": [
        {
         "p": "A reading from a graph can be slightly off, so test it with the equations."
        },
        {
         "w": "$2 + 1 = 3$",
         "r": "Substitute into $y = x + 1$.",
         "m": "M1"
        },
        {
         "w": "$-2 + 5 = 3$",
         "r": "Substitute into $y = -x + 5$.",
         "m": "A1"
        },
        {
         "k": "Both sides match, so the point is on the two lines."
        }
       ],
       "ans": "Both are true"
      }
     ],
     "marks": 4
    },
    {
     "id": "e5-p1-m4",
     "type": "mcq",
     "kind": "Solving by graphing",
     "stem": "To solve $2x + 1 = 7 - x$ with graphs, you graph",
     "opts": [
      {
       "t": "$y = 2x + 1 - 7 - x$ and read the $y$-intercept",
       "fb": "The solution is not a $y$-intercept.",
       "ok": false,
       "y": "Folded the equation into one line and then looked in the wrong place."
      },
      {
       "t": "both lines, then read the $y$-value where they cross",
       "fb": "The equation asks for $x$.",
       "ok": false,
       "y": "Gave the height of the crossing instead of the input."
      },
      {
       "t": "only $y = 2x + 1$",
       "fb": "Both sides are needed.",
       "ok": false,
       "y": "Drew one side and left nothing to compare it with."
      },
      {
       "t": "$y = 2x + 1$ and $y = 7 - x$, then read the $x$-value where they cross",
       "fb": "Each side of the equation is one line.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each side of the equation can be drawn as its own line. Where the lines cross, the sides are equal."
      },
      {
       "f": "[[plot -2 6 -1 8 | grid | line 2,1 | dash -1,7 | pt 2,5 e (2, 5)]]",
       "c": "The lines cross where x = 2."
      },
      {
       "w": "The lines cross at $(2, 5)$, so $x = 2$",
       "r": "Graph each side and read the $x$-coordinate.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "both lines pass through $(2, 5)$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "At $x = 2$ each side of the equation is worth $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two plans",
     "stem": "Plan A: $y = 2x + 1$. Plan B: $y = x + 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the crossing point of the two lines, without a graph, and check it.",
       "sol": [
        {
         "p": "Where the lines cross they have the same $y$, so set the two expressions equal."
        },
        {
         "w": "$2x + 1 = x + 4$",
         "r": "At the crossing both $y$-values are equal.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "one point on both lines"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$x = 3$",
         "r": "Subtract $x$ and $1$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$y = 7$, and $3 + 4 = 7$",
         "r": "Substitute into both equations.",
         "m": "A1"
        },
        {
         "k": "Both plans give $7$ when $x$ is $3$."
        }
       ],
       "ans": "$(3, 7)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which values of $x$ is Plan B greater than Plan A?",
       "sol": [
        {
         "p": "The crossing divides the graph in two, and on each side one line is above the other."
        },
        {
         "w": "$x + 4 > 2x + 1$ means $x < 3$",
         "r": "Compare the lines on each side of the crossing.",
         "m": "M1"
        },
        {
         "w": "Plan B is greater when $x < 3$",
         "r": "B starts higher and A grows faster.",
         "m": "R1"
        },
        {
         "f": "[[plot -2 7 0 14 | line 2,1 | dash 1,4 | pt 3,7 se (3, 7) | tag 6,13 w A | tag 6.4,10.2 s B]]",
         "c": "Before x = 3, the dashed line (Plan B) is higher."
        },
        {
         "k": "Try $x = 0$: Plan B gives $4$ and Plan A only $1$."
        }
       ],
       "ans": "$x < 3$"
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
   "title": "Substitution",
   "skills": "Solving systems of linear equations by substitution",
   "topic": "Systems",
   "uses": [
    1
   ],
   "goal": "Replace one variable using the other equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e5-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $y = 2x + 1$ and $x + y = 10$, what is the first step of substitution?",
     "opts": [
      {
       "t": "Write $x + 2x = 10$",
       "fb": "The $+1$ must be kept.",
       "ok": false,
       "y": "Lost the constant while substituting."
      },
      {
       "t": "Write $2x + 1 = 10$",
       "fb": "The $x$ in $x + y$ is lost.",
       "ok": false,
       "y": "Removed the second $x$ along with $y$."
      },
      {
       "t": "Write $x + (2x + 1) = 10$",
       "fb": "Replace $y$ in the second equation.",
       "ok": true
      },
      {
       "t": "Write $y + 1 = 10$",
       "fb": "This removes the wrong variable.",
       "ok": false,
       "y": "Put the number from one equation into the wrong place."
      }
     ],
     "sol": [
      {
       "p": "One equation says what $y$ equals. Use that expression wherever $y$ appears in the other."
      },
      {
       "w": "$x + (2x + 1) = 10$",
       "r": "Put $2x + 1$ where $y$ was."
      },
      {
       "w": "$3x + 1 = 10$, so $x = 3$",
       "r": "Collect the terms and solve."
      },
      {
       "k": "Then $y = 7$, and $3 + 7 = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "After finding $x = 3$ in a system, a student stops. What is still needed?",
     "opts": [
      {
       "t": "Find $y$ by substituting $x = 3$ into an equation",
       "fb": "A solution is an ordered pair.",
       "ok": true
      },
      {
       "t": "Graph both equations",
       "fb": "This is not needed.",
       "ok": false,
       "y": "Thought a graph is needed to finish."
      },
      {
       "t": "Find a second value of $x$",
       "fb": "A linear system with one solution has one $x$.",
       "ok": false,
       "y": "Expected a second solution, although the lines meet only once."
      },
      {
       "t": "Nothing",
       "fb": "The pair needs a $y$-value.",
       "ok": false,
       "y": "Gave a single number as the answer to a system."
      }
     ],
     "sol": [
      {
       "p": "Think about what a solution of a system looks like on a graph."
      },
      {
       "w": "$y = 2(3) + 1 = 7$",
       "r": "Put $x = 3$ back and write the pair $(3, 7)$."
      },
      {
       "k": "A point has two coordinates, so one number cannot describe it."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is easiest to substitute from?",
     "opts": [
      {
       "t": "$3x + 5y = 7$",
       "fb": "Both letters have coefficients.",
       "ok": false,
       "y": "Chose an equation where both letters are tied up with coefficients."
      },
      {
       "t": "$x = 4y - 3$",
       "fb": "$x$ is already alone.",
       "ok": true
      },
      {
       "t": "$2x - 6y = 1$",
       "fb": "Dividing gives fractions.",
       "ok": false,
       "y": "Would need to divide, which brings in fractions."
      },
      {
       "t": "$7x + 2y = 9$",
       "fb": "Isolating a letter gives fractions.",
       "ok": false,
       "y": "Also needs a division before anything can be substituted."
      }
     ],
     "sol": [
      {
       "p": "Substitution is easiest when a letter already stands alone."
      },
      {
       "w": "$x = 4y - 3$ already has $x$ alone",
       "r": "Look for a variable on its own."
      },
      {
       "k": "It can go straight into the other equation with no rearranging."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Variable already alone",
     "stem": "Solve by substitution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$y = x + 4$ and $x + y = 12$",
       "sol": [
        {
         "p": "$y$ is already alone, so its expression can replace $y$ in the second equation."
        },
        {
         "w": "$x + (x + 4) = 12$",
         "r": "Replace $y$ with $x + 4$.",
         "m": "M1"
        },
        {
         "w": "$2x = 8$, so $x = 4$",
         "r": "Subtract $4$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$y = 8$",
         "r": "Substitute $x = 4$ into $y = x + 4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 0 14 | line 1,4 | dash -1,12 | pt 4,8 e (4, 8)]]",
         "c": ""
        },
        {
         "k": "In the other equation, $4 + 8 = 12$."
        }
       ],
       "ans": "$(4, 8)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$x = 3y$ and $x - y = 8$",
       "sol": [
        {
         "p": "This time $x$ is the letter on its own, so substitute for $x$."
        },
        {
         "w": "$3y - y = 8$",
         "r": "Replace $x$ with $3y$.",
         "m": "M1"
        },
        {
         "w": "$y = 4$",
         "r": "Divide $2y = 8$ by $2$.",
         "m": "A1"
        },
        {
         "w": "$x = 12$",
         "r": "Substitute into $x = 3y$.",
         "m": "A1"
        },
        {
         "k": "The difference $12 - 4$ is $8$."
        }
       ],
       "ans": "$(12, 4)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "e5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $2x + y = 11$ and $3x - 2y = 6$ by substitution.",
       "sol": [
        {
         "p": "No letter is alone yet. In the first equation $y$ has coefficient $1$, so it is the easiest to isolate."
        },
        {
         "w": "$y = 11 - 2x$",
         "r": "Solve the first equation for $y$.",
         "m": "M1"
        },
        {
         "w": "$3x - 2(11 - 2x) = 6$",
         "r": "Substitute into the second equation.",
         "m": "M1"
        },
        {
         "w": "$7x - 22 = 6$, so $x = 4$",
         "r": "Expand, collect the terms and divide.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2$ multiplies $11$ and $-2x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = 3$",
         "r": "Substitute $x = 4$ into $y = 11 - 2x$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 8 -4 12 | line -2,11 | dash 1.5,-3 | pt 4,3 e (4, 3)]]",
         "c": ""
        },
        {
         "k": "The other equation agrees: $3(4) - 2(3) = 6$."
        }
       ],
       "ans": "$(4, 3)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Ticket sales",
     "stem": "A show sold $120$ tickets. Adult tickets cost $200$ baht and child tickets cost $80$ baht. The total was $16{,}800$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write two equations with $a$ adults and $c$ children.",
       "sol": [
        {
         "p": "There are two facts, the number of tickets and the money, so write one equation for each."
        },
        {
         "w": "$a + c = 120$",
         "r": "Count the tickets.",
         "m": "A1"
        },
        {
         "w": "$200a + 80c = 16800$",
         "r": "Add the money from each kind of ticket.",
         "m": "A1"
        },
        {
         "k": "The money equation uses each price once, $200$ for an adult and $80$ for a child."
        }
       ],
       "ans": "$a + c = 120$, $200a + 80c = 16800$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve by substitution.",
       "sol": [
        {
         "p": "The first equation is easy to solve for one letter. Put that into the second."
        },
        {
         "w": "$c = 120 - a$",
         "r": "Solve the first equation for $c$.",
         "m": "M1"
        },
        {
         "w": "$200a + 80(120 - a) = 16800$, so $120a = 7200$",
         "r": "Substitute, expand and collect.",
         "m": "M1"
        },
        {
         "w": "$a = 60$, $c = 60$",
         "r": "Divide by $120$, then find $c$.",
         "m": "A1"
        },
        {
         "k": "Sixty tickets of each kind bring in $12000 + 4800 = 16800$ baht."
        }
       ],
       "ans": "$60$ adults and $60$ children"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 3,
   "title": "Elimination",
   "skills": "Solving systems of linear equations by elimination",
   "topic": "Systems",
   "uses": [
    2
   ],
   "goal": "Add or subtract the equations to remove one variable.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e5-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $3x + 2y = 16$ and $5x - 2y = 8$, what is the best first step?",
     "opts": [
      {
       "t": "Subtract the equations",
       "fb": "$2y - (-2y) = 4y$, so $y$ stays.",
       "ok": false,
       "y": "Picked the operation that keeps $y$ in play."
      },
      {
       "t": "Add the equations",
       "fb": "The $y$ terms cancel.",
       "ok": true
      },
      {
       "t": "Divide both by $2$",
       "fb": "This does not remove a variable.",
       "ok": false,
       "y": "Scaled the equations without removing a letter."
      },
      {
       "t": "Multiply the first by $5$",
       "fb": "This works, but it is more work.",
       "ok": false,
       "y": "Chose a longer route when the terms already match."
      }
     ],
     "sol": [
      {
       "p": "Look at the $y$ terms. They are the same size with opposite signs."
      },
      {
       "w": "$8x = 24$",
       "r": "Add the equations, so $2y$ and $-2y$ cancel."
      },
      {
       "w": "$x = 3$",
       "r": "Divide by $8$."
      },
      {
       "k": "Then $y = 3.5$ works in both: $9 + 7 = 16$ and $15 - 7 = 8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student subtracts $x + y = 2$ from $3x + y = 10$ and gets $2x = 12$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$10 - 2 = 8$, not $12$.",
       "ok": false,
       "y": "Did not notice the slip on the right side."
      },
      {
       "t": "$10 - 2 = 8$, so $2x = 8$",
       "fb": "The right sides must be subtracted too.",
       "ok": true
      },
      {
       "t": "The $y$ terms do not cancel",
       "fb": "$y - y = 0$.",
       "ok": false,
       "y": "Missed that subtracting equal terms removes them."
      },
      {
       "t": "The $x$ terms should add to $4x$",
       "fb": "They are subtracted, $3x - x = 2x$.",
       "ok": false,
       "y": "Added terms that are being subtracted."
      }
     ],
     "sol": [
      {
       "p": "Subtracting equations means subtracting every part, on both sides."
      },
      {
       "w": "$(3x - x) + (y - y) = 10 - 2$",
       "r": "Subtract each side."
      },
      {
       "k": "With $x = 4$ and $y = -2$, both original equations hold."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which multiplication helps eliminate $x$ from $x + 3y = 7$ and $4x + 5y = 14$?",
     "opts": [
      {
       "t": "Multiply the second equation by $4$",
       "fb": "This gives $16x$.",
       "ok": false,
       "y": "Scaled the equation that already has the larger coefficient."
      },
      {
       "t": "Multiply the first equation by $4$",
       "fb": "Then both have $4x$.",
       "ok": true
      },
      {
       "t": "Multiply the first equation by $5$",
       "fb": "This helps with $y$ only after more work.",
       "ok": false,
       "y": "Made coefficients that still do not match."
      },
      {
       "t": "Add the equations as they are",
       "fb": "$x + 4x$ does not cancel.",
       "ok": false,
       "y": "Added before the $x$ terms could cancel."
      }
     ],
     "sol": [
      {
       "p": "To remove $x$, both equations need the same number of $x$ in them."
      },
      {
       "w": "$4x + 12y = 28$",
       "r": "Multiply every term of the first equation by $4$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4$ multiplies $x$, $3y$ and $7$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Subtracting the second equation now removes $x$, leaving $7y = 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Add or subtract",
     "stem": "Solve by elimination.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x + y = 9$ and $x - y = 3$",
       "sol": [
        {
         "p": "One equation has $+y$ and the other $-y$, so adding removes $y$."
        },
        {
         "w": "$2x = 12$, so $x = 6$",
         "r": "Add the equations so that $y$ cancels.",
         "m": "M1"
        },
        {
         "w": "$6 + y = 9$",
         "r": "Substitute $x = 6$ into the first equation.",
         "m": "M1"
        },
        {
         "w": "$y = 3$",
         "r": "Subtract $6$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 11 -3 10 | line -1,9 | dash 1,-3 | pt 6,3 e (6, 3)]]",
         "c": ""
        },
        {
         "k": "In the second equation, $6 - 3 = 3$."
        }
       ],
       "ans": "$(6, 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$5x + 2y = 24$ and $3x + 2y = 16$",
       "sol": [
        {
         "p": "Both equations contain $+2y$, so subtracting one from the other removes it."
        },
        {
         "w": "$2x = 8$, so $x = 4$",
         "r": "Subtract the second equation from the first.",
         "m": "M1"
        },
        {
         "w": "$3(4) + 2y = 16$",
         "r": "Substitute $x = 4$.",
         "m": "M1"
        },
        {
         "w": "$y = 2$",
         "r": "Subtract $12$, then divide by $2$.",
         "m": "A1"
        },
        {
         "k": "The first equation gives $20 + 4 = 24$."
        }
       ],
       "ans": "$(4, 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "e5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Multiply first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $2x + 3y = 13$ and $4x - y = 5$.",
       "sol": [
        {
         "p": "No pair of terms matches yet. Scale one equation so that the $y$ terms become opposites."
        },
        {
         "w": "$12x - 3y = 15$",
         "r": "Multiply the second equation by $3$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $4x$, $-y$ and $5$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$14x = 28$, so $x = 2$",
         "r": "Add it to the first equation and divide.",
         "m": "M1"
        },
        {
         "w": "$2(2) + 3y = 13$",
         "r": "Substitute $x = 2$.",
         "m": "A1"
        },
        {
         "w": "$y = 3$",
         "r": "Subtract $4$, then divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -5 6 | grid | line -0.6667,4.3333 | dash 4,-5 | pt 2,3 ne (2, 3)]]",
         "c": ""
        },
        {
         "k": "The second equation gives $8 - 3 = 5$."
        }
       ],
       "ans": "$(2, 3)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "e5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fruit prices",
     "stem": "Three mangoes and two papayas cost $165$ baht. Five mangoes and four papayas cost $295$ baht.",
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the system.",
       "sol": [
        {
         "p": "Each purchase gives one equation, with the two prices as the unknowns."
        },
        {
         "w": "$3m + 2p = 165$",
         "r": "Let $m$ be the price of a mango and $p$ of a papaya, in baht.",
         "m": "A1"
        },
        {
         "w": "$5m + 4p = 295$",
         "r": "Write the second purchase.",
         "m": "A1"
        },
        {
         "k": "Each equation counts fruit on the left and money on the right."
        }
       ],
       "ans": "$3m + 2p = 165$ and $5m + 4p = 295$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the price of each fruit.",
       "sol": [
        {
         "p": "Doubling the first equation makes the $p$ terms match, so subtracting removes them."
        },
        {
         "w": "$6m + 4p = 330$",
         "r": "Multiply the first equation by $2$.",
         "m": "M1"
        },
        {
         "w": "$m = 35$",
         "r": "Subtract the second equation from this.",
         "m": "M1"
        },
        {
         "w": "$3(35) + 2p = 165$, so $2p = 60$",
         "r": "Substitute into the first equation.",
         "m": "A1"
        },
        {
         "w": "$p = 30$",
         "r": "Divide by $2$.",
         "m": "A1"
        },
        {
         "k": "The second purchase works too: $5 \\times 35 + 4 \\times 30 = 295$."
        }
       ],
       "ans": "Mango $35$ baht, papaya $30$ baht"
      }
     ],
     "marks": 6
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Special systems",
   "skills": "Solving special systems of linear equations",
   "topic": "Systems",
   "uses": [
    3
   ],
   "goal": "Recognize systems with no solution or infinitely many.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "e5-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A system whose lines are parallel and different has",
     "opts": [
      {
       "t": "infinitely many solutions",
       "fb": "That needs the same line twice.",
       "ok": false,
       "y": "Confused different lines with two copies of one line."
      },
      {
       "t": "two solutions",
       "fb": "Two lines cannot cross twice.",
       "ok": false,
       "y": "Expected straight lines to be able to cross again."
      },
      {
       "t": "no solution",
       "fb": "The lines never meet.",
       "ok": true
      },
      {
       "t": "one solution",
       "fb": "That needs different slopes.",
       "ok": false,
       "y": "Parallel lines cannot give even one shared point."
      }
     ],
     "sol": [
      {
       "p": "A solution is a shared point. Picture whether parallel lines can have one."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | line 1,2 | dash 1,-1]]",
       "c": "Parallel lines have no point in common."
      },
      {
       "w": "Same slope, different intercepts",
       "r": "Describe what makes lines parallel and different.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "equal slopes, so the gap between them never closes"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "For instance $y = x + 2$ and $y = x - 1$ stay $3$ apart for every $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many solutions has $y = 2x + 3$ and $y = 2x - 1$?",
     "opts": [
      {
       "t": "Two",
       "fb": "This is not possible for lines.",
       "ok": false,
       "y": "Thought two straight lines can meet twice."
      },
      {
       "t": "One",
       "fb": "The slopes are equal, so the lines do not cross.",
       "ok": false,
       "y": "Expected a crossing although the slopes match."
      },
      {
       "t": "Infinitely many",
       "fb": "The intercepts differ.",
       "ok": false,
       "y": "Ignored the different intercepts."
      },
      {
       "t": "None",
       "fb": "Same slope, different intercepts.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Both equations are already in the same form, so compare the two numbers in each."
      },
      {
       "f": "[[plot -6 6 -4 8 | grid | line 2,3 | dash 2,-1]]",
       "c": "Both lines have slope 2, so they never meet."
      },
      {
       "w": "Both slopes are $2$, intercepts are $3$ and $-1$",
       "r": "Compare the slopes and intercepts.",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = m_2 = 2$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "k": "Setting them equal gives $3 = -1$, which is never true."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving a system leads to $0 = 0$. What does this mean?",
     "opts": [
      {
       "t": "One solution",
       "fb": "A single solution gives a value of $x$.",
       "ok": false,
       "y": "Took the loss of the letters to mean one answer."
      },
      {
       "t": "The solution is $(0, 0)$",
       "fb": "The statement has no variables.",
       "ok": false,
       "y": "Read the zeros as coordinates."
      },
      {
       "t": "No solution",
       "fb": "That gives a false statement, such as $0 = 5$.",
       "ok": false,
       "y": "Mixed up a true statement with a false one."
      },
      {
       "t": "Infinitely many solutions",
       "fb": "The two equations describe the same line.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The variables have vanished. Ask whether what remains is true or false."
      },
      {
       "f": "[[plot -4 5 -3 7 | grid | fn x+2 | fd x+2 | pt 0,2 se | pt 2,4 se]]",
       "c": "For example, the two equations give the same line. Every point on it works."
      },
      {
       "w": "$0 = 0$ is always true",
       "r": "Nothing restricts the value of $x$."
      },
      {
       "k": "The same happens with $y = x$ and $2y = 2x$, which draw one line."
      }
     ],
     "marks": 1
    },
    {
     "id": "e5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Compare slopes",
     "stem": "State the number of solutions.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$y = -x + 4$ and $y = -x + 4$",
       "sol": [
        {
         "p": "Compare the two slopes first, then the two intercepts."
        },
        {
         "w": "Same slope and intercept",
         "r": "Compare the equations.",
         "m": "M1"
        },
        {
         "w": "Infinitely many solutions",
         "r": "The two lines are the same.",
         "m": "A1"
        },
        {
         "k": "Every point on $y = -x + 4$ satisfies both."
        }
       ],
       "ans": "Infinitely many"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$y = 3x + 2$ and $y = -3x + 2$",
       "sol": [
        {
         "p": "Lines with different slopes must cross exactly once."
        },
        {
         "w": "Slopes $3$ and $-3$ are different",
         "r": "Compare the slopes.",
         "m": "M1"
        },
        {
         "w": "One solution, $(0, 2)$",
         "r": "The lines share their intercept.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "both have $b = 2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot -6 6 -4 8 | grid | line 3,2 | dash -3,2 | pt 0,2 e (0, 2)]]",
         "c": ""
        },
        {
         "k": "Away from $x = 0$, for example at $x = 1$, the values are $5$ and $-1$."
        }
       ],
       "ans": "One"
      }
     ],
     "marks": 4
    },
    {
     "id": "e5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rewrite first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "How many solutions has $2x + y = 5$ and $4x + 2y = 10$? Explain.",
       "sol": [
        {
         "p": "Write both equations in the same form, so that slopes and intercepts can be compared."
        },
        {
         "w": "$y = -2x + 5$ and $y = -2x + 5$",
         "r": "Solve each equation for $y$.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$, $b = 5$ in both"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "Same slope and same intercept",
         "r": "Compare the two forms.",
         "m": "A1"
        },
        {
         "w": "Infinitely many solutions",
         "r": "The second equation is $2$ times the first.",
         "m": "R1"
        },
        {
         "k": "The point $(1, 3)$ satisfies both, and so does $(2, 1)$."
        }
       ],
       "ans": "Infinitely many"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "How many solutions has $x - y = 1$ and $3x - 3y = 6$?",
       "sol": [
        {
         "p": "Try to make the left sides identical, then see whether the right sides agree."
        },
        {
         "w": "$3x - 3y = 3$",
         "r": "Multiply the first equation by $3$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ multiplies $x$, $-y$ and $1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$3x - 3y$ cannot equal both $3$ and $6$",
         "r": "Compare with the second equation.",
         "m": "R1"
        },
        {
         "w": "No solution",
         "r": "The lines are parallel.",
         "m": "A1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "both have slope $1$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | line 1,-1 | dash 1,-2]]",
         "c": "The same slope and different intercepts."
        },
        {
         "k": "Solved for $y$, they are $y = x - 1$ and $y = x - 2$."
        }
       ],
       "ans": "No solution"
      }
     ],
     "marks": 6
    },
    {
     "id": "e5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choose the number",
     "stem": "The system is $y = 2x + 3$ and $y = ax + b$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Choose $a$ and $b$ so that there is no solution.",
       "sol": [
        {
         "p": "No solution means the two lines never meet, so they must be parallel and not the same."
        },
        {
         "w": "$a = 2$, so the slopes match",
         "r": "Parallel lines have equal slopes.",
         "m": "A1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "both slopes are $2$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "w": "$b$ is any number except $3$, for example $b = 1$",
         "r": "The intercepts must differ.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4 8 | grid | line 2,3 | dash 2,-1]]",
         "c": "An example with a = 2 and b = −1: the lines are parallel."
        },
        {
         "k": "Subtracting the two equations would leave $0$ equal to a number that is not $0$."
        }
       ],
       "ans": "$a = 2$, $b \\ne 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Choose $a$ and $b$ so that there is exactly one solution.",
       "sol": [
        {
         "p": "Two lines with different slopes must cross exactly once."
        },
        {
         "w": "$a \\ne 2$, for example $a = 5$",
         "r": "Different slopes make the lines cross once.",
         "m": "A1"
        },
        {
         "w": "$b$ can be any number",
         "r": "The intercepts do not matter.",
         "m": "R1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "a single crossing means one pair of values"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "f": "[[plot -6 6 -4 8 | grid | line 2,3 | dash -1,3]]",
         "c": "An example with a = −1: the slopes are different, so the lines cross once."
        },
        {
         "k": "In the picture, with $a = -1$ and $b = 3$, the lines meet at $(0, 3)$ and nowhere else."
        }
       ],
       "ans": "$a \\ne 2$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "e5-a-s-m1",
   "type": "mcq",
   "kind": "Read a graph",
   "stem": "The graphs of $y = x - 1$ and $y = -x + 3$ are shown. What is the solution of the system?\n\n[[plot -2 6 -3 6 | grid | line 1,-1 | line -1,3 | pt 2,1 e (2, 1)]]",
   "opts": [
    {
     "t": "$(1, 2)$",
     "fb": "The coordinates are the wrong way round.",
     "ok": false,
     "y": "Swapped the order of the coordinates."
    },
    {
     "t": "$(2, 1)$",
     "fb": "The point is on both lines.",
     "ok": true
    },
    {
     "t": "$(3, 0)$",
     "fb": "This point is only on $y = -x + 3$.",
     "ok": false,
     "y": "Chose where one line meets the axis."
    },
    {
     "t": "$(1, 0)$",
     "fb": "This point is only on $y = x - 1$.",
     "ok": false,
     "y": "Picked a point on just one of the lines."
    }
   ],
   "sol": [
    {
     "p": "The solution is the point where the two lines cross. Confirm it in both equations."
    },
    {
     "w": "$1 = 2 - 1$ and $1 = -2 + 3$",
     "r": "Put $x = 2$ and $y = 1$ into each equation."
    },
    {
     "k": "Both right sides come to $1$, the height of the crossing."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "To solve $y = 3x - 1$ and $2x + y = 9$ by substitution, you write",
   "opts": [
    {
     "t": "$3x - 1 = 9$",
     "fb": "The $2x$ has been lost.",
     "ok": false,
     "y": "Dropped one of the terms from the second equation."
    },
    {
     "t": "$2(3x - 1) + y = 9$",
     "fb": "$3x - 1$ equals $y$, not $x$.",
     "ok": false,
     "y": "Put the expression in place of the wrong letter."
    },
    {
     "t": "$2x + 3x = 9 - 1$",
     "fb": "The $-1$ moves to the other side as $+1$.",
     "ok": false,
     "y": "Kept only part of the expression, and moved the rest wrongly."
    },
    {
     "t": "$2x + (3x - 1) = 9$",
     "fb": "Replace $y$ in the second equation.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The first equation gives $y$. Put its expression into the second."
    },
    {
     "w": "$2x + (3x - 1) = 9$",
     "r": "Replace $y$ with $3x - 1$."
    },
    {
     "k": "The solution $x = 2$, $y = 5$ fits both equations."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-m3",
   "type": "mcq",
   "kind": "Add the equations",
   "stem": "You add $3x + 2y = 7$ and $5x - 2y = 1$. The result is",
   "opts": [
    {
     "t": "$2x = 6$",
     "fb": "That comes from subtracting, and the $y$ terms would not cancel.",
     "ok": false,
     "y": "Subtracted when the question says add."
    },
    {
     "t": "$8x + 4y = 8$",
     "fb": "The $y$ terms cancel.",
     "ok": false,
     "y": "Added $y$ terms that have opposite signs."
    },
    {
     "t": "$8x = 8$",
     "fb": "$2y + (-2y) = 0$.",
     "ok": true
    },
    {
     "t": "$8x = 6$",
     "fb": "$7 + 1 = 8$.",
     "ok": false,
     "y": "Added the numbers on the right wrongly."
    }
   ],
   "sol": [
    {
     "p": "Add the left sides together and the right sides together."
    },
    {
     "w": "$(3x + 5x) + (2y - 2y) = 7 + 1$",
     "r": "Add both sides."
    },
    {
     "w": "$8x = 8$",
     "r": "The $y$ terms cancel."
    },
    {
     "k": "Then $x = 1$ and $y = 2$, which fit both equations."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-m4",
   "type": "mcq",
   "kind": "How many",
   "stem": "How many solutions does the system $y = 2x + 3$ and $y = 2x - 1$ have?",
   "opts": [
    {
     "t": "one",
     "fb": "Lines with the same slope do not cross once.",
     "ok": false,
     "y": "Two parallel lines cannot meet once."
    },
    {
     "t": "none",
     "fb": "The lines are parallel.",
     "ok": true
    },
    {
     "t": "infinitely many",
     "fb": "That needs the same intercept too.",
     "ok": false,
     "y": "That needs the two equations to be the same line."
    },
    {
     "t": "two",
     "fb": "Two straight lines cannot cross twice.",
     "ok": false,
     "y": "Straight lines meet at most once unless they coincide."
    }
   ],
   "sol": [
    {
     "p": "Compare the slopes and then the intercepts."
    },
    {
     "f": "[[plot -4 4 -5 7 | grid | fn 2*x+3 | fd 2*x-1 | tag 1,5 w 2x + 3 | tag 2,3 se 2x − 1]]",
     "c": "Parallel lines never meet."
    },
    {
     "w": "Same slope $2$, different intercepts $3$ and $-1$",
     "r": "Parallel lines never meet.",
     "rules": [
      [
       "Parallel lines",
       "$m_2 = m_1$",
       "both slopes are $2$"
      ]
     ],
     "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
    },
    {
     "k": "Setting the two expressions equal gives $3 = -1$, which is false."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Draw and solve",
   "stem": "The system is $y = x + 1$ and $y = -2x + 7$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw both lines on the same axes.",
     "sol": [
      {
       "p": "Two points are enough to draw each line. Choose easy values of $x$."
      },
      {
       "w": "Points for $y = x + 1$: $(0, 1)$, $(3, 4)$. For $y = -2x + 7$: $(0, 7)$, $(3, 1)$.",
       "r": "Find two points on each line.",
       "m": "M1"
      },
      {
       "w": "[[plot -2 6 -2 9 | grid | line 1,1 | line -2,7 | pt 2,3 e (2, 3)]]",
       "r": "Draw both lines through their points.",
       "m": "A1"
      },
      {
       "k": "A third point fits each line: $(1, 2)$ on the first and $(1, 5)$ on the second."
      }
     ],
     "ans": "two lines crossing at $(2, 3)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the solution and check it in both equations.",
     "sol": [
      {
       "p": "The solution is the point that both lines share."
      },
      {
       "w": "$(2, 3)$",
       "r": "Read the point where the lines cross.",
       "m": "A1"
      },
      {
       "w": "$3 = 2 + 1$ and $3 = -2(2) + 7$",
       "r": "Substitute $x = 2$, $y = 3$ into each equation.",
       "m": "R1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "true in both equations"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "The point is exactly where the two lines were drawn crossing in (a)."
      }
     ],
     "ans": "$(2, 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Substitute",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $y = 2x - 3$ and $3x + 2y = 15$.",
     "sol": [
      {
       "p": "One equation already has $y$ on its own, so substitute it into the other."
      },
      {
       "w": "$3x + 2(2x - 3) = 15$",
       "r": "Substitute $2x - 3$ for $y$.",
       "m": "M1"
      },
      {
       "w": "$7x - 6 = 15$, so $x = 3$",
       "r": "Multiply out, collect like terms and solve.",
       "m": "M1"
      },
      {
       "w": "$y = 2(3) - 3 = 3$",
       "r": "Substitute $x = 3$ back into the first equation.",
       "m": "A1"
      },
      {
       "w": "$(3, 3)$",
       "r": "Write both values as a point.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 8 -5 9 | grid | fn 2*x-3 | fd -1.5*x+7.5 | pt 3,3 e (3, 3)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "In the second equation, three $3$s and two $3$s make $15$."
      }
     ],
     "ans": "$(3, 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Eliminate",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2x + 3y = 16$ and $4x - 3y = 14$.",
     "sol": [
      {
       "p": "The $y$ terms are $+3y$ and $-3y$, so adding the equations removes them."
      },
      {
       "w": "$6x = 30$",
       "r": "Add the two equations, so that the $y$ terms cancel.",
       "m": "M1"
      },
      {
       "w": "$x = 5$",
       "r": "Divide both sides by $6$.",
       "m": "A1"
      },
      {
       "w": "$2(5) + 3y = 16$",
       "r": "Substitute $x = 5$ into the first equation.",
       "m": "M1"
      },
      {
       "w": "$y = 2$",
       "r": "Solve for $y$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 10 -5 8 | grid | fn -0.666667*x+5.33333 | fd 1.33333*x-4.66667 | pt 5,2 e (5, 2)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The second equation agrees: $4(5) - 3(2) = 14$."
      }
     ],
     "ans": "$(5, 2)$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "How many solutions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many solutions do $4x - 2y = 6$ and $y = 2x - 3$ have? Explain.",
     "sol": [
      {
       "p": "Put both equations in the same form and compare them."
      },
      {
       "w": "$4x - 2y = 6$ gives $y = 2x - 3$",
       "r": "Solve the first equation for $y$.",
       "m": "M1"
      },
      {
       "f": "[[plot -3 6 -7 7 | grid | fn 2*x-3 | fd 2*x-3]]",
       "c": "The two equations draw the same line."
      },
      {
       "w": "Infinitely many",
       "r": "The two equations are the same line.",
       "m": "R1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "every point of the line works in both"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "The points $(0, -3)$ and $(2, 1)$ each satisfy both equations."
      }
     ],
     "ans": "Infinitely many"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Change one number in $y = 2x - 3$ so that there is no solution.",
     "sol": [
      {
       "p": "No solution needs parallel lines: the same slope and a different crossing on the $y$-axis."
      },
      {
       "w": "Keep the slope $2$ and change the constant",
       "r": "Parallel lines have equal slopes and different intercepts.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes stay $2$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "f": "[[plot -4 6 -7 8 | grid | fn 2*x-3 | fd 2*x+1]]",
       "c": "Parallel lines never meet."
      },
      {
       "w": "For example, $y = 2x + 1$",
       "r": "Any constant other than $-3$ works.",
       "m": "A1"
      },
      {
       "k": "The two lines stay $4$ units apart at every value of $x$."
      }
     ],
     "ans": "For example, $y = 2x + 1$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "Two angles",
   "stem": "Two angles are supplementary, so they add to $180^\\circ$. The larger angle is $20^\\circ$ less than three times the smaller angle.\n\n[[geo auto 260 140 | seg -6,0 6,0 | seg 0,0 3.2,3.8 | name 2,0.8 x° | name -2,0.8 y°]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system for the smaller angle $x$ and the larger angle $y$.",
     "sol": [
      {
       "p": "The word supplementary gives one equation, and the sentence about the larger angle gives the other."
      },
      {
       "w": "$x + y = 180$",
       "r": "The two angles make a straight line.",
       "m": "A1",
       "rules": [
        [
         "Angles on a straight line",
         "angles side by side on a straight line add to $180^\\circ$",
         "$x + y = 180$"
        ]
       ],
       "y": "A straight line is half of a full turn of $360^\\circ$."
      },
      {
       "w": "$y = 3x - 20$",
       "r": "Write \"three times the smaller, less $20$\".",
       "m": "A1"
      },
      {
       "k": "The second equation reads as the sentence does: triple the smaller, then take $20$."
      }
     ],
     "ans": "$x + y = 180$, $y = 3x - 20$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find both angles.",
     "sol": [
      {
       "p": "The letter $y$ is already on its own, so substitute for it."
      },
      {
       "f": "[[geo auto 240 130 | seg -4,0 4,0 | seg 0,0 1.928,2.298 | ang 0,0 4,0 1.928,2.298 x | ang 0,0 1.928,2.298 -4,0 3x − 20]]",
       "c": "The two angles make a straight line."
      },
      {
       "w": "$x + (3x - 20) = 180$",
       "r": "Substitute the second equation into the first.",
       "m": "M1"
      },
      {
       "w": "$x = 50$",
       "r": "Solve $4x = 200$.",
       "m": "A1"
      },
      {
       "w": "$y = 130$",
       "r": "Substitute back into $y = 3x - 20$.",
       "m": "A1"
      },
      {
       "k": "Side by side, $50^\\circ$ and $130^\\circ$ fill the straight line in the picture."
      }
     ],
     "ans": "$50^\\circ$ and $130^\\circ$"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "e5-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A head start",
   "stem": "Lin walks $4$ meters each second and starts $20$ meters ahead. Tom runs $6$ meters each second from the start line.\n\n[[plot 0 16 0 100 | seg 0,20 16,84 cc | seg 0,0 16,96 cc | name 12,62 Lin | name 12,82 Tom | xl time (s) | yl distance (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the distance $d$ from the start line after $t$ seconds for each person.",
     "sol": [
      {
       "p": "Distance from the start line is the head start plus speed times time."
      },
      {
       "w": "$d = 4t + 20$ for Lin",
       "r": "Use speed times time plus the head start.",
       "m": "A1"
      },
      {
       "w": "$d = 6t$ for Tom",
       "r": "Tom starts at $0$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "speed is the slope and head start the intercept"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $t = 0$ Lin is at $20$ m and Tom at $0$ m."
      }
     ],
     "ans": "$d = 4t + 20$, $d = 6t$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When does Tom catch Lin?",
     "sol": [
      {
       "p": "Tom catches Lin when both are the same distance from the start."
      },
      {
       "f": "[[plot 0 16 0 100 | seg 0,20 16,84 | seg 0,0 16,96 | pt 10,60 se (?, 60) | tag 3,32 nw Lin | tag 3,18 se Tom | xl time (s) | yl distance (m)]]",
       "c": "Tom catches Lin where the lines cross."
      },
      {
       "w": "$6t = 4t + 20$",
       "r": "Set the two distances equal.",
       "m": "M1"
      },
      {
       "w": "$t = 10$ seconds",
       "r": "Solve the equation.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "one time and one distance for both"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "After $10$ s each of them is $60$ m from the start."
      }
     ],
     "ans": "$10$ s"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "If Lin ran at $6$ meters each second, would Tom ever catch Lin? Explain.",
     "sol": [
      {
       "p": "Compare the two equations if the speeds were equal."
      },
      {
       "f": "[[plot 0 14 0 110 | seg 0,20 14,104 | seg 0,0 14,84 | tag 5,50 nw Lin | tag 7,42 se Tom | xl time (s) | yl distance (m)]]",
       "c": "With equal speeds, the gap stays at $20$ m."
      },
      {
       "w": "The lines $d = 6t + 20$ and $d = 6t$ are parallel",
       "r": "They have the same slope and different intercepts.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes are $6$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "No",
       "r": "Parallel lines never meet.",
       "m": "R1"
      },
      {
       "k": "The gap between them stays $20$ m at every moment."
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
   "id": "e5-b-s-m1",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "Which system has the solution $(1, 3)$?",
   "opts": [
    {
     "t": "$y = 2x + 1$ and $x + y = 4$",
     "fb": "The point makes both equations true.",
     "ok": true
    },
    {
     "t": "$y = 2x + 1$ and $x + y = 5$",
     "fb": "It is only on the first line.",
     "ok": false,
     "y": "The second equation fails at this point."
    },
    {
     "t": "$y = 3x$ and $x - y = 2$",
     "fb": "$1 - 3 = -2$, not $2$.",
     "ok": false,
     "y": "The difference has the wrong sign here."
    },
    {
     "t": "$y = x + 3$ and $y = 2x + 1$",
     "fb": "$1 + 3 = 4$, not $3$.",
     "ok": false,
     "y": "Only one of the two equations holds."
    }
   ],
   "sol": [
    {
     "p": "Test the point in both equations of each system."
    },
    {
     "w": "$3 = 2(1) + 1$ and $1 + 3 = 4$",
     "r": "Substitute $x = 1$ and $y = 3$."
    },
    {
     "f": "[[plot -3 5 -3 8 | grid | fn 2*x+1 | fd -1*x+4 | pt 1,3 e (1, 3)]]",
     "c": "The two lines meet at $(1, 3)$."
    },
    {
     "k": "Both statements are true, so $(1, 3)$ is on both lines."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-m2",
   "type": "mcq",
   "kind": "Substitute",
   "stem": "If $x = 2y + 1$ and $3x - y = 8$, then $y$ is",
   "opts": [
    {
     "t": "$3$",
     "fb": "That is the value of $x$.",
     "ok": false,
     "y": "Gave the value of the other variable."
    },
    {
     "t": "$1$",
     "fb": "$3(2y + 1) - y = 8$ gives $5y = 5$.",
     "ok": true
    },
    {
     "t": "$\\dfrac75$",
     "fb": "The $3$ must multiply the $1$ as well.",
     "ok": false,
     "y": "Only the $y$ term was multiplied by $3$."
    },
    {
     "t": "$\\dfrac{11}{5}$",
     "fb": "$3$ is subtracted from both sides, not added.",
     "ok": false,
     "y": "Changed the sign on the wrong side."
    }
   ],
   "sol": [
    {
     "p": "$x$ is already alone, so replace it in the second equation and solve for $y$."
    },
    {
     "w": "$3(2y + 1) - y = 8$",
     "r": "Replace $x$ with $2y + 1$."
    },
    {
     "w": "$5y + 3 = 8$, so $y = 1$",
     "r": "Multiply out, then solve.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$a = 3$, $b = 2y$, $c = 1$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "Then $x = 3$, and $9 - 1 = 8$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-m3",
   "type": "mcq",
   "kind": "Multiply first",
   "stem": "In $2x + 3y = 8$ and $4x - y = 2$, which step lets you eliminate $x$ by adding?",
   "opts": [
    {
     "t": "Multiply the first equation by $2$",
     "fb": "$4x + 4x$ does not cancel.",
     "ok": false,
     "y": "Created matching $x$ terms with the same sign."
    },
    {
     "t": "Multiply the second equation by $3$",
     "fb": "That prepares $y$, not $x$.",
     "ok": false,
     "y": "Prepared to remove the other variable."
    },
    {
     "t": "Multiply the first equation by $-2$",
     "fb": "It becomes $-4x - 6y = -16$.",
     "ok": true
    },
    {
     "t": "Multiply the second equation by $-4$",
     "fb": "$-16x$ and $2x$ do not cancel.",
     "ok": false,
     "y": "Made coefficients that do not cancel."
    }
   ],
   "sol": [
    {
     "p": "Adding removes $x$ only when the two $x$ terms are opposites."
    },
    {
     "w": "$-2(2x + 3y) = -2(8)$ gives $-4x - 6y = -16$",
     "r": "Make the $x$ terms opposites.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$-2$ multiplies $2x$ and $3y$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "Now $-4x + 4x = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-m4",
   "type": "mcq",
   "kind": "Missing number",
   "stem": "For which $c$ does $y = 3x - 2$ and $6x - 2y = c$ have infinitely many solutions?",
   "opts": [
    {
     "t": "$c = 4$",
     "fb": "$6x - 2(3x - 2) = 4$.",
     "ok": true
    },
    {
     "t": "$c = 2$",
     "fb": "Then there is no solution.",
     "ok": false,
     "y": "Chose a value that makes the lines parallel."
    },
    {
     "t": "$c = -2$",
     "fb": "Both sides of the equation are multiplied by $2$.",
     "ok": false,
     "y": "Forgot to double both sides."
    },
    {
     "t": "$c = -4$",
     "fb": "Watch the sign: $-2 \\times -2 = +4$.",
     "ok": false,
     "y": "Used the opposite sign for the product."
    }
   ],
   "sol": [
    {
     "p": "Infinitely many solutions means both equations describe the same line. Substitute and see what $c$ must be."
    },
    {
     "w": "$6x - 2(3x - 2) = c$",
     "r": "Substitute $y = 3x - 2$.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$a = -2$, $b = 3x$, $c = 2$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$4 = c$",
     "r": "The $x$ terms cancel."
    },
    {
     "k": "Doubling $y = 3x - 2$ and rearranging gives $6x - 2y = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Read two lines",
   "stem": "The graph shows two lines.\n\n[[plot -2 6 -2 6 | grid | line 0.5,1 | line -1,4 | tag 4.5,3.4 n L | tag 0,4 w M]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the equation of each line.",
     "sol": [
      {
       "p": "For each line, read where it crosses the $y$-axis and how far it climbs for each step right."
      },
      {
       "w": "$L$: $y = \\dfrac12 x + 1$",
       "r": "Read the intercept and count the rise over run.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$L$ starts at $1$ and rises $\\dfrac12$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$M$: $y = -x + 4$",
       "r": "Read the intercept and count the rise over run.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$M$ starts at $4$ and falls $1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "Line $L$ climbs and line $M$ falls, matching the signs of the slopes."
      }
     ],
     "ans": "$y = \\dfrac12 x + 1$ and $y = -x + 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the solution of the system.",
     "sol": [
      {
       "p": "The solution is where the two lines cross. Test it in both equations."
      },
      {
       "w": "The lines cross at $(2, 2)$",
       "r": "Read the point of intersection.",
       "m": "M1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the shared point"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "Check: $\\dfrac12 (2) + 1 = 2$ and $-2 + 4 = 2$",
       "r": "Substitute into both equations.",
       "m": "A1"
      },
      {
       "k": "The crossing in the picture is $2$ across and $2$ up."
      }
     ],
     "ans": "$(2, 2)$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two numbers",
   "stem": "One number is $3$ more than twice another. Their sum is $27$.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the two numbers using a system.",
     "sol": [
      {
       "p": "Name the two numbers, then write one equation for each sentence."
      },
      {
       "f": "[[geo auto 340 150 | poly 0,0 1.5,0 1.5,1.2 0,1.2 | name 0.75,0.6 x | name -1.15,0.6 one | poly 0,-1.75 1.5,-1.75 1.5,-0.55 0,-0.55 | name 0.75,-1.15 x | poly 1.5,-1.75 3,-1.75 3,-0.55 1.5,-0.55 | name 2.25,-1.15 x | part 3,-1.75 4.5,-1.75 4.5,-0.55 3,-0.55 | name 3.75,-1.15 3 | name -1.15,-1.15 other]]",
       "c": "The second number is two copies of the first, and $3$ more."
      },
      {
       "w": "$y = 2x + 3$",
       "r": "Let $x$ be the smaller number and $y$ the larger.",
       "m": "M1"
      },
      {
       "w": "$x + y = 27$",
       "r": "Write the second sentence.",
       "m": "M1"
      },
      {
       "w": "$x + 2x + 3 = 27$, so $x = 8$",
       "r": "Substitute and solve.",
       "m": "A1"
      },
      {
       "w": "$y = 19$",
       "r": "Substitute $x = 8$ into $y = 2x + 3$.",
       "m": "A1"
      },
      {
       "k": "Twice $8$ is $16$, and $19$ is $3$ more than that."
      }
     ],
     "ans": "$8$ and $19$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "At a café",
   "stem": "Three coffees and two cakes cost $255$ baht. Five coffees and two cakes cost $365$ baht.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the price of one coffee and of one cake.",
     "sol": [
      {
       "p": "Both orders have two cakes, so subtracting one order from the other removes the cakes."
      },
      {
       "w": "$3c + 2k = 255$ and $5c + 2k = 365$",
       "r": "Let $c$ be the price of a coffee and $k$ of a cake, in baht.",
       "m": "M1"
      },
      {
       "w": "$2c = 110$, so $c = 55$",
       "r": "Subtract the first equation from the second.",
       "m": "M1"
      },
      {
       "w": "$3(55) + 2k = 255$",
       "r": "Substitute $c = 55$.",
       "m": "A1"
      },
      {
       "w": "$k = 45$ baht",
       "r": "Solve for $k$.",
       "m": "A1"
      },
      {
       "k": "The dearer order costs $5 \\times 55 + 2 \\times 45 = 365$ baht."
      }
     ],
     "ans": "coffee $55$ baht, cake $45$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two phone plans",
   "stem": "Plan A costs $200 + 5x$ baht and plan B costs $150 + 5x$ baht for $x$ minutes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Do the two plans ever cost the same? Explain.",
     "sol": [
      {
       "p": "Compare the fixed fee and the price per minute of the two plans."
      },
      {
       "f": "[[plot 0 60 0 550 | step 10 100 | fn 200+5*x | fd 150+5*x | tag 20,300 nw A | tag 30,300 se B | xl minutes | yl cost (baht)]]",
       "c": "The lines are parallel, $50$ baht apart."
      },
      {
       "w": "Same slope $5$, different fixed fees",
       "r": "Compare the two expressions.",
       "m": "M1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "both slopes are $5$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "No",
       "r": "The lines are parallel, so plan B is always $50$ baht cheaper.",
       "m": "R1"
      },
      {
       "k": "After $100$ minutes the bills are $700$ and $650$ baht, still $50$ apart."
      }
     ],
     "ans": "No"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Plan B changes its price per minute so that the plans cost the same after $25$ minutes. What is the new price per minute?",
     "sol": [
      {
       "p": "The new price per minute is unknown, but the two costs must agree at $25$ minutes."
      },
      {
       "f": "[[plot 0 45 0 500 | step 5 100 | fn 200+5*x | fd 150+7*x | pt 25,325 se (25, 325) | tag 6,230 nw A | tag 10,220 se slope k | xl minutes | yl cost (baht)]]",
       "c": "Let $k$ be the new price per minute. A steeper plan B can catch plan A."
      },
      {
       "w": "$150 + 25k = 200 + 5(25)$",
       "r": "Let $k$ be plan B's new price per minute.",
       "m": "M1"
      },
      {
       "w": "$k = 7$ baht",
       "r": "Solve $25k = 175$.",
       "m": "A1"
      },
      {
       "k": "At $25$ minutes each plan now costs $325$ baht."
      }
     ],
     "ans": "$7$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-f5",
   "type": "frq",
   "level": "Multistage",
   "title": "A rectangle",
   "stem": "The perimeter of a rectangle is $46$ cm. The length is $5$ cm more than twice the width.\n\n[[geo auto | poly 0,0 17,0 17,6 0,6 | side 17,0 0,0 l | side 17,6 17,0 w]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system for the length $l$ and width $w$.",
     "sol": [
      {
       "p": "Use the perimeter for one equation and the sentence about the length for the other."
      },
      {
       "w": "$2l + 2w = 46$",
       "r": "Use the perimeter.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$P = 46$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "w": "$l = 2w + 5$",
       "r": "Write the second sentence.",
       "m": "A1"
      },
      {
       "k": "The picture shows $l$ as the longer side, which the second equation requires."
      }
     ],
     "ans": "$2l + 2w = 46$, $l = 2w + 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the area of the rectangle.",
     "sol": [
      {
       "p": "The area needs both sides, so solve the system first."
      },
      {
       "f": "[[geo auto 260 130 | poly 0,0 17,0 17,6 0,6 | side 17,0 0,0 2w + 5 | side 17,6 17,0 w]]",
       "c": "Write both sides with $w$."
      },
      {
       "w": "$2(2w + 5) + 2w = 46$",
       "r": "Substitute the second equation into the first.",
       "m": "M1"
      },
      {
       "w": "$w = 6$ and $l = 17$",
       "r": "Solve $6w = 36$, then find $l$.",
       "m": "A1"
      },
      {
       "w": "Area $= 17 \\times 6 = 102$ cm²",
       "r": "Multiply length by width.",
       "m": "A1"
      },
      {
       "k": "The sides give a perimeter of $2 \\times 23 = 46$ cm."
      }
     ],
     "ans": "$102$ cm²"
    }
   ],
   "marks": 5,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "e5-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "Tickets",
   "stem": "A show sells $150$ tickets. Adult tickets cost $120$ baht and student tickets cost $80$ baht. The total is $14800$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system for the number of adult tickets $a$ and student tickets $s$.",
     "sol": [
      {
       "p": "One equation counts the tickets and the other counts the money."
      },
      {
       "w": "$a + s = 150$",
       "r": "Count the tickets.",
       "m": "A1"
      },
      {
       "w": "$120a + 80s = 14800$",
       "r": "Add the money.",
       "m": "A1"
      },
      {
       "k": "Both equations use the same two unknowns, $a$ and $s$."
      }
     ],
     "ans": "$a + s = 150$, $120a + 80s = 14800$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many of each kind were sold?",
     "sol": [
      {
       "p": "Make the $s$ terms match, then subtract."
      },
      {
       "w": "$80a + 80s = 12000$",
       "r": "Multiply the first equation by $80$.",
       "m": "M1"
      },
      {
       "w": "$40a = 2800$, so $a = 70$",
       "r": "Subtract from the second equation.",
       "m": "A1"
      },
      {
       "w": "$s = 80$",
       "r": "Use $a + s = 150$.",
       "m": "A1"
      },
      {
       "k": "Money taken: $70 \\times 120 + 80 \\times 80 = 14800$ baht."
      }
     ],
     "ans": "$70$ adult, $80$ student"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "Could $150$ tickets ever bring in $19000$ baht? Explain.",
     "sol": [
      {
       "p": "Find the most that $150$ tickets could possibly bring in."
      },
      {
       "w": "No, because $150$ adult tickets bring in only $18000$ baht",
       "r": "The most possible is when every ticket is an adult ticket.",
       "m": "R1"
      },
      {
       "k": "The target of $19000$ baht is $1000$ more than that."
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
