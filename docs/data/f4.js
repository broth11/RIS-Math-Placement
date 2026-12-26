window.UNITS=window.UNITS||{};
window.UNITS.f4={
 "id": "f4",
 "no": 4,
 "title": "Systems of Linear Equations",
 "pages": [
  {
   "n": 1,
   "title": "Solving systems by graphing",
   "skills": "Solving systems of linear equations by graphing",
   "topic": "Systems",
   "uses": [
    "f2.3"
   ],
   "goal": "Draw both lines and read the intersection.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f4-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The solution of a system of two linear equations, seen on a graph, is",
     "opts": [
      {
       "t": "every point on either line",
       "fb": "A solution must satisfy both.",
       "ok": false,
       "y": "Thought that lying on either line is enough."
      },
      {
       "t": "the point where the lines cross",
       "fb": "It satisfies both equations.",
       "ok": true
      },
      {
       "t": "the $y$-intercept of the first line",
       "fb": "That satisfies only one equation.",
       "ok": false,
       "y": "Looked at only one of the two lines."
      },
      {
       "t": "the slope of the lines",
       "fb": "A slope is not a point.",
       "ok": false,
       "y": "Confused how steep a line is with a point on it."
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
     "id": "f4-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point solves $y = x + 2$ and $y = 2x - 1$?",
     "opts": [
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
      },
      {
       "t": "$(1, 3)$",
       "fb": "$2x - 1 = 1$ at $x = 1$.",
       "ok": false,
       "y": "Stopped after one equation worked."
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
     "id": "f4-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $(1, 4)$ solves $y = 3x + 1$ and $y = x + 5$ because it satisfies the first equation. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "One equation is not enough.",
       "ok": false,
       "y": "Accepted one true equation as enough."
      },
      {
       "t": "It must satisfy both equations",
       "fb": "$1 + 5 = 6$, not $4$.",
       "ok": true
      },
      {
       "t": "Systems can only be solved by graphing",
       "fb": "A check by substitution is valid.",
       "ok": false,
       "y": "Thought that substitution cannot test a point."
      },
      {
       "t": "The point is not on the first line",
       "fb": "$3(1) + 1 = 4$, so it is.",
       "ok": false,
       "y": "Doubted a check that was actually correct."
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
     "id": "f4-p1-f1",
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
     "id": "f4-p1-f2",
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
     "id": "f4-p1-m4",
     "type": "mcq",
     "kind": "Solving by graphing",
     "stem": "The graphs of $y = \\dfrac12 x + 1$ and $y = 4 - x$ cross at $(2, 2)$. What is the solution of $\\dfrac12 x + 1 = 4 - x$?\n\n[[plot -3 6 -2 6 | grid | line 0.5,1 | dash -1,4 | pt 2,2 e (2, 2)]]",
     "opts": [
      {
       "t": "$x = 1$",
       "fb": "$1$ is an intercept of the other line.",
       "ok": false,
       "y": "Took an intercept of the other line."
      },
      {
       "t": "$x = 2$",
       "fb": "The solution is the $x$-coordinate of the crossing.",
       "ok": true
      },
      {
       "t": "$(2, 2)$",
       "fb": "The equation has one unknown.",
       "ok": false,
       "y": "Gave a point, although the equation has only $x$."
      },
      {
       "t": "$x = 4$",
       "fb": "$4$ is an intercept of one line.",
       "ok": false,
       "y": "Took an intercept of one line as the crossing."
      }
     ],
     "sol": [
      {
       "p": "Each side of the equation is one of the lines. The sides are equal where the lines cross."
      },
      {
       "w": "Both sides equal $2$ when $x = 2$",
       "r": "Read the $x$-coordinate of the intersection.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = \\tfrac12 x + 1$ and $g(x) = 4 - x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "Half of $2$ plus $1$ and $4 - 2$ are both $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f4-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction slopes",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve by graphing or algebra: $y = \\dfrac12 x - 1$ and $y = -\\dfrac{3}{2}x + 5$.",
       "sol": [
        {
         "p": "Both equations give $y$, so the two right sides must be equal where the lines meet."
        },
        {
         "w": "$\\dfrac12 x - 1 = -\\dfrac32 x + 5$",
         "r": "Set the two expressions for $y$ equal.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "both expressions equal $y$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$2x = 6$, so $x = 3$",
         "r": "Add $\\tfrac32 x$ and $1$.",
         "m": "A1"
        },
        {
         "w": "$y = \\dfrac12$",
         "r": "Put $x = 3$ into the first equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -2 6 | grid | line 0.5,-1 | dash -1.5,5 | pt 3,0.5 se (3, ½)]]",
         "c": ""
        },
        {
         "k": "The second equation also gives $-4.5 + 5 = 0.5$."
        }
       ],
       "ans": "$(3, \\tfrac12)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A third line $y = kx + 2$ passes through the same point. Find $k$.",
       "sol": [
        {
         "p": "\"Passes through the same point\" means that point makes the third equation true."
        },
        {
         "w": "$\\dfrac12 = 3k + 2$",
         "r": "Substitute the point.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "$x = 3$ and $y = \\tfrac12$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$k = -\\dfrac12$",
         "r": "Subtract $2$ and divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -2 6 | grid | line 0.5,-1 | dash -1.5,5 | dash -0.5,2 | pt 3,0.5 n (3, ½)]]",
         "c": "The third line passes through the same point."
        },
        {
         "k": "Falling by $\\tfrac12$ for each step, the line drops from $2$ to $\\tfrac12$ in $3$ steps."
        }
       ],
       "ans": "$k = -\\dfrac12$"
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
   "title": "Solving systems by substitution",
   "skills": "Solving systems of linear equations by substitution",
   "topic": "Systems",
   "uses": [
    1
   ],
   "goal": "Replace one variable with an expression from the other equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f4-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "For $y = 2x + 1$ and $x + y = 10$, what is the first step of substitution?",
     "opts": [
      {
       "t": "Write $2x + 1 = 10$",
       "fb": "The $x$ in $x + y$ is lost.",
       "ok": false,
       "y": "Removed the second $x$ along with $y$."
      },
      {
       "t": "Write $y + 1 = 10$",
       "fb": "This removes the wrong variable.",
       "ok": false,
       "y": "Put the number from one equation into the wrong place."
      },
      {
       "t": "Write $x + (2x + 1) = 10$",
       "fb": "Replace $y$ in the second equation.",
       "ok": true
      },
      {
       "t": "Write $x + 2x = 10$",
       "fb": "The $+1$ must be kept.",
       "ok": false,
       "y": "Lost the constant while substituting."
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
     "id": "f4-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "After finding $x = 3$ in a system, a student stops. What is still needed?",
     "opts": [
      {
       "t": "Find a second value of $x$",
       "fb": "A linear system with one solution has one $x$.",
       "ok": false,
       "y": "Expected a second solution, although the lines meet only once."
      },
      {
       "t": "Graph both equations",
       "fb": "This is not needed.",
       "ok": false,
       "y": "Thought a graph is needed to finish."
      },
      {
       "t": "Find $y$ by substituting $x = 3$ into an equation",
       "fb": "A solution is an ordered pair.",
       "ok": true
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
     "id": "f4-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is easiest to substitute from?",
     "opts": [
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
      },
      {
       "t": "$x = 4y - 3$",
       "fb": "$x$ is already alone.",
       "ok": true
      },
      {
       "t": "$3x + 5y = 7$",
       "fb": "Both letters have coefficients.",
       "ok": false,
       "y": "Chose an equation where both letters are tied up with coefficients."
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
     "id": "f4-p2-f1",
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
     "id": "f4-p2-f2",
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
     "id": "f4-p2-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which is the best first step for $y = \\dfrac15 x + 3$ and $y = \\dfrac12 x - 6$?",
     "opts": [
      {
       "t": "Set $x = 0$ in both",
       "fb": "That finds intercepts, not the solution.",
       "ok": false,
       "y": "Looked for intercepts rather than the crossing."
      },
      {
       "t": "Set $\\dfrac15 x + 3 = \\dfrac12 x - 6$",
       "fb": "Both expressions equal $y$.",
       "ok": true
      },
      {
       "t": "Multiply the two equations",
       "fb": "This does not remove a variable.",
       "ok": false,
       "y": "Chose an operation that leaves both variables."
      },
      {
       "t": "Add $\\dfrac15$ and $\\dfrac12$",
       "fb": "The constants and $x$ terms must be handled separately.",
       "ok": false,
       "y": "Combined the two slopes, which removes no variable."
      }
     ],
     "sol": [
      {
       "p": "Both equations already give $y$, which points to one quick move."
      },
      {
       "f": "[[plot 0 40 -8 16 | line 0.2,3 | dash 0.5,-6 | pt 30,9 nw (30, 9)]]",
       "c": "Setting the two expressions equal finds where the lines cross."
      },
      {
       "w": "$y = y$, so the right sides are equal",
       "r": "Substitute one expression for $y$.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "each side of the new equation is a value of $y$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "k": "The crossing at $x = 30$ gives $9$ from both equations."
      }
     ],
     "marks": 1
    },
    {
     "id": "f4-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A parameter",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $y = 2x + k$ and $x + y = 5k$ in terms of $k$.",
       "sol": [
        {
         "p": "One equation already gives $y$, so put that expression into the other."
        },
        {
         "w": "$x + 2x + k = 5k$",
         "r": "Substitute for $y$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y$ is replaced by $2x + k$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$x = \\dfrac{4k}{3}$",
         "r": "Collect and divide by $3$.",
         "m": "A1"
        },
        {
         "w": "$y = \\dfrac{11k}{3}$",
         "r": "Put $x$ back into $y = 2x + k$.",
         "m": "A1"
        },
        {
         "k": "The two values add to $\\tfrac{15k}{3}$, which is $5k$."
        }
       ],
       "ans": "$\\left(\\dfrac{4k}{3}, \\dfrac{11k}{3}\\right)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which $k$ is $x = 8$?",
       "sol": [
        {
         "p": "Part (a) gives $x$ in terms of $k$, so set that expression equal to $8$."
        },
        {
         "w": "$\\dfrac{4k}{3} = 8$",
         "r": "Set $x = 8$.",
         "m": "M1"
        },
        {
         "w": "$k = 6$",
         "r": "Multiply by $3$ and divide by $4$.",
         "m": "A1"
        },
        {
         "k": "With $k = 6$ the point is $(8, 22)$, and $8 + 22 = 30$."
        }
       ],
       "ans": "$k = 6$"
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
   "title": "Solving systems by elimination",
   "skills": "Solving systems of linear equations by elimination",
   "topic": "Systems",
   "uses": [
    2
   ],
   "goal": "Add or subtract multiples of the equations to remove a variable.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f4-p3-m1",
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
       "t": "Multiply the first by $5$",
       "fb": "This works, but it is more work.",
       "ok": false,
       "y": "Chose a longer route when the terms already match."
      },
      {
       "t": "Divide both by $2$",
       "fb": "This does not remove a variable.",
       "ok": false,
       "y": "Scaled the equations without removing a letter."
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
     "id": "f4-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student subtracts $x + y = 2$ from $3x + y = 10$ and gets $2x = 12$. What is wrong?",
     "opts": [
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
       "t": "Nothing is wrong",
       "fb": "$10 - 2 = 8$, not $12$.",
       "ok": false,
       "y": "Did not notice the slip on the right side."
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
     "id": "f4-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which multiplication helps eliminate $x$ from $x + 3y = 7$ and $4x + 5y = 14$?",
     "opts": [
      {
       "t": "Add the equations as they are",
       "fb": "$x + 4x$ does not cancel.",
       "ok": false,
       "y": "Added before the $x$ terms could cancel."
      },
      {
       "t": "Multiply the first equation by $4$",
       "fb": "Then both have $4x$.",
       "ok": true
      },
      {
       "t": "Multiply the second equation by $4$",
       "fb": "This gives $16x$.",
       "ok": false,
       "y": "Scaled the equation that already has the larger coefficient."
      },
      {
       "t": "Multiply the first equation by $5$",
       "fb": "This helps with $y$ only after more work.",
       "ok": false,
       "y": "Made coefficients that still do not match."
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
     "id": "f4-p3-f1",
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
     "id": "f4-p3-f2",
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
     "id": "f4-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fraction coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{x}{2} + \\dfrac{y}{3} = 4$ and $\\dfrac{x}{4} - \\dfrac{y}{6} = 0$.",
       "sol": [
        {
         "p": "Clear the fractions first. Then the $y$ terms are opposites and adding removes them."
        },
        {
         "w": "$3x + 2y = 24$",
         "r": "Multiply the first equation by $6$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "by $6$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$3x - 2y = 0$",
         "r": "Multiply the second equation by $12$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "by $12$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$6x = 24$, so $x = 4$",
         "r": "Add the equations to remove $y$.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "the terms $2y$ and $-2y$ cancel"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$y = 6$",
         "r": "Put $x = 4$ into $3x - 2y = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -2 14 | line -1.5,12 | dash 1.5,0 | pt 4,6 e (4, 6)]]",
         "c": ""
        },
        {
         "k": "In the first equation $\\tfrac42 + \\tfrac63 = 2 + 2$."
        }
       ],
       "ans": "$(4, 6)$"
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
   "title": "Special systems",
   "skills": "Solving special systems of linear equations",
   "topic": "Systems",
   "uses": [
    1,
    3
   ],
   "goal": "Recognize systems with no solution or infinitely many solutions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f4-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A system whose lines are parallel and different has",
     "opts": [
      {
       "t": "one solution",
       "fb": "That needs different slopes.",
       "ok": false,
       "y": "Parallel lines cannot give even one shared point."
      },
      {
       "t": "two solutions",
       "fb": "Two lines cannot cross twice.",
       "ok": false,
       "y": "Expected straight lines to be able to cross again."
      },
      {
       "t": "infinitely many solutions",
       "fb": "That needs the same line twice.",
       "ok": false,
       "y": "Confused different lines with two copies of one line."
      },
      {
       "t": "no solution",
       "fb": "The lines never meet.",
       "ok": true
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
     "id": "f4-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many solutions has $y = 2x + 3$ and $y = 2x - 1$?",
     "opts": [
      {
       "t": "Infinitely many",
       "fb": "The intercepts differ.",
       "ok": false,
       "y": "Ignored the different intercepts."
      },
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
     "id": "f4-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving a system leads to $0 = 0$. What does this mean?",
     "opts": [
      {
       "t": "Infinitely many solutions",
       "fb": "The two equations describe the same line.",
       "ok": true
      },
      {
       "t": "The solution is $(0, 0)$",
       "fb": "The statement has no variables.",
       "ok": false,
       "y": "Read the zeros as coordinates."
      },
      {
       "t": "One solution",
       "fb": "A single solution gives a value of $x$.",
       "ok": false,
       "y": "Took the loss of the letters to mean one answer."
      },
      {
       "t": "No solution",
       "fb": "That gives a false statement, such as $0 = 5$.",
       "ok": false,
       "y": "Mixed up a true statement with a false one."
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
     "id": "f4-p4-f1",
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
     "id": "f4-p4-f2",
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
     "id": "f4-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown constants",
     "stem": "The system is $y = \\dfrac{3}{4}x + 2$ and $ax - 8y = b$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which $a$ are the lines parallel or the same?",
       "sol": [
        {
         "p": "Lines that are parallel or identical have the same slope, so find the slope of each."
        },
        {
         "w": "$y = \\dfrac{a}{8}x - \\dfrac{b}{8}$",
         "r": "Rearrange the second equation.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "slope $\\tfrac{a}{8}$ and intercept $-\\tfrac{b}{8}$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$\\dfrac{a}{8} = \\dfrac34$, so $a = 6$",
         "r": "Match the slopes.",
         "m": "A1",
         "rules": [
          [
           "Parallel lines",
           "$m_2 = m_1$",
           "$m_1 = \\tfrac34$"
          ]
         ],
         "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
        },
        {
         "k": "With $a = 6$ the second slope is $\\tfrac68$, which reduces to $\\tfrac34$."
        }
       ],
       "ans": "$a = 6$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For $a = 6$, which $b$ gives infinitely many solutions, and which give none?",
       "sol": [
        {
         "p": "The slopes now match, so the intercepts decide between no solution and infinitely many."
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | line 0.75,2 | dash 0.75,-1]]",
         "c": "When a = 6 both lines have slope ¾. They are the same line only if the intercepts match."
        },
        {
         "w": "Intercepts: $-\\dfrac{b}{8} = 2$",
         "r": "Match the $y$-intercepts for one line.",
         "m": "M1",
         "rules": [
          [
           "Number of solutions of a system",
           "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
           "both slopes are $\\tfrac34$"
          ]
         ],
         "y": "Each solution is a point that the two lines share."
        },
        {
         "w": "$b = -16$ gives infinitely many",
         "r": "Solve for $b$.",
         "m": "A1"
        },
        {
         "w": "Any $b \\ne -16$ gives none",
         "r": "The lines are then parallel and distinct.",
         "m": "R1"
        },
        {
         "k": "With $b = -16$, dividing $6x - 8y = -16$ by $-8$ gives the first line."
        }
       ],
       "ans": "$b = -16$: infinitely many"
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
   "title": "Systems of linear inequalities",
   "skills": "Systems of linear inequalities",
   "topic": "Systems",
   "uses": [
    1,
    "f3.5"
   ],
   "goal": "Shade each inequality and keep the region that satisfies all of them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f4-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The solution of a system of inequalities is",
     "opts": [
      {
       "t": "the region where all the shaded regions overlap",
       "fb": "A point must satisfy every inequality.",
       "ok": true
      },
      {
       "t": "the intersection point of the lines only",
       "fb": "The solution is usually a region.",
       "ok": false,
       "y": "Looked for a single crossing point."
      },
      {
       "t": "the region with no shading",
       "fb": "That satisfies none of them.",
       "ok": false,
       "y": "Chose the part that fails every inequality."
      },
      {
       "t": "every shaded region combined",
       "fb": "A point in one region only fails the others.",
       "ok": false,
       "y": "Counted points that satisfy only one inequality."
      }
     ],
     "sol": [
      {
       "p": "A system asks for all its statements together, so think about what a shaded region means."
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half 1,0 >= | half -1,2 >]]",
       "c": "The darkest region, where the two shaded regions overlap, is the solution."
      },
      {
       "w": "Every inequality must hold",
       "r": "Recall what a system means.",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "the region common to all shadings"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "k": "A point in only one shading breaks the other inequality."
      }
     ],
     "marks": 1
    },
    {
     "id": "f4-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Is $(1, 1)$ a solution of $y \\le 2x$ and $y > -x + 1$?",
     "opts": [
      {
       "t": "No, the second is false",
       "fb": "$1 > 0$ is true.",
       "ok": false,
       "y": "Judged the second statement false although $1$ is above $0$."
      },
      {
       "t": "Yes, both are true",
       "fb": "$1 \\le 2$ and $1 > 0$.",
       "ok": true
      },
      {
       "t": "Only if the lines are solid",
       "fb": "The point is not on either line.",
       "ok": false,
       "y": "Tied the answer to the line style instead of testing."
      },
      {
       "t": "No, the first is false",
       "fb": "$1 \\le 2$ is true.",
       "ok": false,
       "y": "Judged the first statement false although $1$ is below $2$."
      }
     ],
     "sol": [
      {
       "p": "Put the point into each inequality separately."
      },
      {
       "f": "[[plot -3 5 -2 4 | grid | half 2,0 <= | half -1,1 > | pt 1,1 e (1, 1)]]",
       "c": "(1, 1) is in the overlap."
      },
      {
       "w": "$1 \\le 2$ and $1 > 0$",
       "r": "Test the point in both.",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "$x = 1$ and $y = 1$"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "k": "On the graph the point sits in the darkest region."
      }
     ],
     "marks": 1
    },
    {
     "id": "f4-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The system $y > x + 3$ and $y < x - 1$ has",
     "opts": [
      {
       "t": "one solution",
       "fb": "The boundary lines are parallel.",
       "ok": false,
       "y": "Assumed that two boundary lines must meet."
      },
      {
       "t": "no solution",
       "fb": "No $y$ is above $x + 3$ and below $x - 1$.",
       "ok": true
      },
      {
       "t": "every point",
       "fb": "Some points fail both.",
       "ok": false,
       "y": "Took \"and\" to mean either one."
      },
      {
       "t": "the strip between the lines",
       "fb": "The strip is below the upper line and above the lower one only if the signs were switched.",
       "ok": false,
       "y": "Swapped the sides that the two symbols choose."
      }
     ],
     "sol": [
      {
       "p": "Compare the two boundaries: is there room to be above one and below the other?"
      },
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half 1,3 > | half 1,-1 <]]",
       "c": "The two shaded regions never overlap."
      },
      {
       "w": "$x + 3 > x - 1$ for all $x$",
       "r": "Compare the two boundaries.",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "$y$ would be above $x + 3$ and below $x - 1$"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "k": "At $x = 0$ this asks for $y > 3$ and $y < -1$ at once."
      }
     ],
     "marks": 1
    },
    {
     "id": "f4-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Test points",
     "stem": "The system is $x + y \\le 6$ and $y \\ge 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $(3, 2)$ a solution?",
       "sol": [
        {
         "p": "Substitute the point into each inequality; both must hold."
        },
        {
         "w": "$3 + 2 = 5 \\le 6$ and $2 \\ge 2$",
         "r": "Test both inequalities.",
         "m": "M1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           "$x = 3$ and $y = 2$"
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "w": "Yes",
         "r": "Both are true.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -1 8 | grid | half -1,6 <= | half 0,2 >= | pt 3,2 n (3, 2)]]",
         "c": "(3, 2) is in the overlap. Its edge is included."
        },
        {
         "k": "The point is on the line $y = 2$, which this symbol allows."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $(5, 3)$ a solution?",
       "sol": [
        {
         "p": "Test the inequalities one at a time. A single failure settles it."
        },
        {
         "w": "$5 + 3 = 8 > 6$",
         "r": "Test the first inequality.",
         "m": "M1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           "$x = 5$ and $y = 3$"
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "w": "No",
         "r": "One inequality fails.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -1 8 | grid | half -1,6 <= | half 0,2 >= | pt 5,3 e (5, 3)]]",
         "c": "(5, 3) is outside the overlap."
        },
        {
         "k": "The second inequality holds, since $3 \\ge 2$, but that is not enough."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 4
    },
    {
     "id": "f4-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Describe the region",
     "stem": "[[plot -6 6 -4.5 4.5 | grid | half 1,0 >= | half -1,2 >]]\n\nThe boundaries are $y = x$ (solid) and $y = -x + 2$ (dashed).",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the system whose solution is the region above both lines.",
       "sol": [
        {
         "p": "For each boundary decide the symbol from the line style and the side."
        },
        {
         "w": "$y \\ge x$",
         "r": "Solid boundary, shaded above.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "$y = x$ is solid"
          ]
         ],
         "y": "A solid line says that the points on it are solutions too."
        },
        {
         "w": "$y > -x + 2$",
         "r": "Dashed boundary, shaded above.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "$y = -x + 2$ is dashed"
          ]
         ],
         "y": "A dashed line shows where the region ends, without counting its points."
        },
        {
         "w": "A solution must satisfy both",
         "r": "State what the overlap means.",
         "m": "R1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           "the region above both lines"
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "k": "The point $(0, 5)$ lies above both lines and satisfies both statements."
        }
       ],
       "ans": "$y \\ge x$ and $y > -x + 2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f4-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A stall",
     "stem": "A stall makes $x$ small and $y$ large cakes. It can make at most $40$ cakes and must earn at least $1500$ baht. A small cake sells for $30$ baht and a large one for $75$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a system for $x$ and $y$.",
       "sol": [
        {
         "p": "One inequality counts the cakes and the other counts the money."
        },
        {
         "w": "$x + y \\le 40$",
         "r": "Limit on the number of cakes.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at most\" $40$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$30x + 75y \\ge 1500$, with $x, y \\ge 0$",
         "r": "Minimum earnings.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"at least\" $1500$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "k": "Twenty of each size makes $40$ cakes and earns $2100$ baht."
        }
       ],
       "ans": "$x + y \\le 40$, $30x + 75y \\ge 1500$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "If $28$ small cakes are made, which values of $y$ work?",
       "sol": [
        {
         "p": "With $28$ small cakes, each inequality limits $y$. Keep the values that pass both."
        },
        {
         "w": "$28 + y \\le 40$, so $y \\le 12$",
         "r": "Use the number limit.",
         "m": "M1"
        },
        {
         "w": "$840 + 75y \\ge 1500$, so $y \\ge 8.8$",
         "r": "Use the earnings limit.",
         "m": "M1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           "with $x = 28$"
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "w": "$y = 9, 10, 11, 12$",
         "r": "Keep whole numbers in both ranges.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 45 0 45 | half -1,40 <= | half -0.4,20 >= | seg 28,8.8 28,12 | va 28 | xl small cakes x | yl large cakes y]]",
         "c": "On the line x = 28, the overlap runs from y = 8.8 to y = 12."
        },
        {
         "k": "Eight large cakes would earn only $1440$ baht in total."
        }
       ],
       "ans": "$9$ to $12$"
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
   "id": "f4-a-s-m1",
   "type": "mcq",
   "kind": "Read a graph",
   "stem": "The graphs of $y = x - 1$ and $y = -x + 3$ are shown. What is the solution of the system?\n\n[[plot -2 6 -3 6 | grid | line 1,-1 | line -1,3 | pt 2,1 e (2, 1)]]",
   "opts": [
    {
     "t": "$(1, 0)$",
     "fb": "This point is only on $y = x - 1$.",
     "ok": false,
     "y": "Picked a point on just one of the lines."
    },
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
   "id": "f4-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "To solve $y = 3x - 1$ and $2x + y = 9$ by substitution, you write",
   "opts": [
    {
     "t": "$2(3x - 1) + y = 9$",
     "fb": "$3x - 1$ equals $y$, not $x$.",
     "ok": false,
     "y": "Put the expression in place of the wrong letter."
    },
    {
     "t": "$2x + (3x - 1) = 9$",
     "fb": "Replace $y$ in the second equation.",
     "ok": true
    },
    {
     "t": "$2x + 3x = 9 - 1$",
     "fb": "The $-1$ moves to the other side as $+1$.",
     "ok": false,
     "y": "Kept only part of the expression, and moved the rest wrongly."
    },
    {
     "t": "$3x - 1 = 9$",
     "fb": "The $2x$ has been lost.",
     "ok": false,
     "y": "Dropped one of the terms from the second equation."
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
   "id": "f4-a-s-m3",
   "type": "mcq",
   "kind": "Add the equations",
   "stem": "You add $3x + 2y = 7$ and $5x - 2y = 1$. The result is",
   "opts": [
    {
     "t": "$8x + 4y = 8$",
     "fb": "The $y$ terms cancel.",
     "ok": false,
     "y": "Added $y$ terms that have opposite signs."
    },
    {
     "t": "$8x = 6$",
     "fb": "$7 + 1 = 8$.",
     "ok": false,
     "y": "Added the numbers on the right wrongly."
    },
    {
     "t": "$2x = 6$",
     "fb": "That comes from subtracting, and the $y$ terms would not cancel.",
     "ok": false,
     "y": "Subtracted when the question says add."
    },
    {
     "t": "$8x = 8$",
     "fb": "$2y + (-2y) = 0$.",
     "ok": true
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
   "id": "f4-a-s-m4",
   "type": "mcq",
   "kind": "How many",
   "stem": "How many solutions does the system $y = 2x + 3$ and $y = 2x - 1$ have?",
   "opts": [
    {
     "t": "two",
     "fb": "Two straight lines cannot cross twice.",
     "ok": false,
     "y": "Straight lines meet at most once unless they coincide."
    },
    {
     "t": "one",
     "fb": "Lines with the same slope do not cross once.",
     "ok": false,
     "y": "Two parallel lines cannot meet once."
    },
    {
     "t": "infinitely many",
     "fb": "That needs the same intercept too.",
     "ok": false,
     "y": "That needs the two equations to be the same line."
    },
    {
     "t": "none",
     "fb": "The lines are parallel.",
     "ok": true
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
   "id": "f4-a-s-m5",
   "type": "mcq",
   "kind": "Test a point",
   "stem": "Which point is a solution of both $y > x$ and $y \\le 4$?",
   "opts": [
    {
     "t": "$(1, 3)$",
     "fb": "$3 > 1$ and $3 \\le 4$.",
     "ok": true
    },
    {
     "t": "$(1, 5)$",
     "fb": "$5$ is greater than $4$.",
     "ok": false,
     "y": "Checked only one of the two inequalities."
    },
    {
     "t": "$(3, 1)$",
     "fb": "$1$ is not greater than $3$.",
     "ok": false,
     "y": "Swapped the two coordinates."
    },
    {
     "t": "$(2, 2)$",
     "fb": "$y > x$ is strict, and $2$ is not greater than $2$.",
     "ok": false,
     "y": "Treated the strict symbol as allowing equality."
    }
   ],
   "sol": [
    {
     "p": "Each option must pass both tests, so try them in turn."
    },
    {
     "f": "[[plot -3 6 -3 7 | grid | half 1,0 > | half 0,4 <= | pt 1,3 n (1, 3)]]",
     "c": "A solution has to be in both regions."
    },
    {
     "w": "$3 > 1$ is true and $3 \\le 4$ is true",
     "r": "A solution must satisfy both inequalities.",
     "rules": [
      [
       "System of inequalities",
       "a solution makes every inequality true at the same time",
       "$x = 1$ and $y = 3$"
      ]
     ],
     "y": "On a graph these are the points where all the shadings overlap."
    },
    {
     "k": "The point is above the line $y = x$ and below the line $y = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f4-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Lines with fractions",
   "stem": "The system is $y = \\dfrac12 x - 1$ and $y = -x + 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Draw both lines on the same axes.",
     "sol": [
      {
       "p": "Two points fix a line. Choose easy values for each equation."
      },
      {
       "w": "Points for $y = \\dfrac12 x - 1$: $(0, -1)$, $(4, 1)$. For $y = -x + 5$: $(0, 5)$, $(5, 0)$.",
       "r": "Find two points on each line.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "each pair fits its own equation"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "[[plot -2 8 -3 7 | grid | line 0.5,-1 | line -1,5 | pt 4,1 s (4, 1)]]",
       "r": "Draw both lines through their points.",
       "m": "A1"
      },
      {
       "k": "The first line rises and the second falls, so they must cross once."
      }
     ],
     "ans": "two lines crossing at $(4, 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the solution and check it.",
     "sol": [
      {
       "p": "The crossing point lies on both lines, so it solves both equations."
      },
      {
       "w": "$(4, 1)$",
       "r": "Read the point where the lines cross.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the common point"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$1 = \\dfrac12 (4) - 1$ and $1 = -4 + 5$",
       "r": "Substitute into both equations.",
       "m": "R1"
      },
      {
       "k": "The point also appears in the list of points for the first line."
      }
     ],
     "ans": "$(4, 1)$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f4-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two fraction lines",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $y = \\dfrac12 x - 1$ and $y = \\dfrac34 x - 3$.",
     "sol": [
      {
       "p": "Both equations give $y$. Set them equal and clear the fractions."
      },
      {
       "w": "$\\dfrac12 x - 1 = \\dfrac34 x - 3$",
       "r": "Set the two expressions for $y$ equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "both expressions equal $y$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$2x - 4 = 3x - 12$",
       "r": "Multiply every term by $4$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $4$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$x = 8$",
       "r": "Solve for $x$.",
       "m": "A1"
      },
      {
       "w": "$(8, 3)$",
       "r": "Substitute $x = 8$ into either equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 13 -5 8 | grid | fn 0.5*x-1 | fd 0.75*x-3 | pt 8,3 nw (8, 3)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The second equation also gives $6 - 3 = 3$."
      }
     ],
     "ans": "$(8, 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "f4-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the fractions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\dfrac x2 + \\dfrac y3 = 4$ and $x - y = 3$.",
     "sol": [
      {
       "p": "Clear the fractions, then make the $y$ terms opposites so that adding removes them."
      },
      {
       "w": "$3x + 2y = 24$",
       "r": "Multiply the first equation by $6$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $6$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$2x - 2y = 6$",
       "r": "Multiply the second equation by $2$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$5x = 30$, so $x = 6$",
       "r": "Add the two new equations.",
       "m": "A1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$2y$ and $-2y$ cancel"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$(6, 3)$",
       "r": "Use $x - y = 3$ to find $y$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 11 -5 9 | grid | fn -1.5*x+12 | fd 1*x-3 | pt 6,3 e (6, 3)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "Put back, $\\tfrac62 + \\tfrac33 = 3 + 1$."
      }
     ],
     "ans": "$(6, 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f4-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A letter in a system",
   "stem": "The system is $kx + 2y = 6$ and $y = 3x + 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$ so that there is no solution.",
     "sol": [
      {
       "p": "No solution means parallel lines: equal slopes with different intercepts."
      },
      {
       "f": "[[plot -4 4 -6 9 | grid | fn 3*x+1 | fd 3*x+3]]",
       "c": "There is no solution when the lines are parallel."
      },
      {
       "w": "$y = -\\dfrac k2 x + 3$",
       "r": "Solve the first equation for $y$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $-\\tfrac{k}{2}$ and intercept $3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$-\\dfrac k2 = 3$, so $k = -6$",
       "r": "Equal slopes and different intercepts give parallel lines.",
       "m": "A1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "the intercepts $3$ and $1$ differ"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "With $k = -6$ the first line reads $y = 3x + 3$."
      }
     ],
     "ans": "$k = -6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $k$ so that the solution has $x = 1$.",
     "sol": [
      {
       "p": "The value of $x$ is known, so the second equation gives $y$ first."
      },
      {
       "f": "[[plot -3 5 -3 9 | grid | fn 3*x+1 | fd 1*x+3 | pt 1,4 se (1, 4)]]",
       "c": "The solution is on both lines, so find $y$ from the line that is known."
      },
      {
       "w": "$y = 3(1) + 1 = 4$",
       "r": "Use the second equation to find $y$.",
       "m": "M1"
      },
      {
       "w": "$k(1) + 2(4) = 6$, so $k = -2$",
       "r": "Substitute into the first equation.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the point $(1, 4)$ fits both equations"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "The equation $-2x + 2y = 6$ holds at $(1, 4)$."
      }
     ],
     "ans": "$k = -2$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f4-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Graph two inequalities",
   "stem": "The system is $y \\ge x - 2$ and $y < -x + 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Is $(1, 1)$ a solution? Show how you know.",
     "sol": [
      {
       "p": "Put the point into both statements."
      },
      {
       "w": "$1 \\ge 1 - 2$ is true and $1 < -1 + 4$ is true",
       "r": "Substitute the point into both inequalities.",
       "m": "M1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "$x = 1$ and $y = 1$"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "Yes",
       "r": "Both statements are true.",
       "m": "R1"
      },
      {
       "k": "It is above the first line and below the second one."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Graph the solution region.",
     "sol": [
      {
       "p": "Draw each boundary in its style, shade its side, and keep the common part."
      },
      {
       "w": "Solid line $y = x - 2$, shade above; dashed line $y = -x + 4$, shade below",
       "r": "$\\ge$ uses a solid line, $<$ a dashed line.",
       "m": "M1",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "one of each style"
        ]
       ],
       "y": "The style tells a reader whether points on the line are solutions."
      },
      {
       "w": "[[plot -3 7 -4 7 | grid | half 1,-2 >= | half -1,4 < ]]",
       "r": "The solution is where the two shadings overlap.",
       "m": "A1"
      },
      {
       "k": "The point $(1, 1)$ from (a) lies in the overlap."
      }
     ],
     "ans": "the overlap of the two shadings"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f4-a-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle from lines",
   "stem": "The lines $y = x$, $y = -x + 6$ and the $x$-axis make a triangle.\n\n[[plot -1 7 -1 5 | grid | line 1,0 | line -1,6]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the corner where $y = x$ and $y = -x + 6$ meet.",
     "sol": [
      {
       "p": "At the corner both lines share a point, so set their expressions equal."
      },
      {
       "w": "$x = -x + 6$",
       "r": "Set the two expressions equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "both expressions equal $y$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x = 3$",
       "r": "Add $x$ and divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$(3, 3)$",
       "r": "Substitute into $y = x$.",
       "m": "A1"
      },
      {
       "k": "The second line gives $-3 + 6 = 3$ there too."
      }
     ],
     "ans": "$(3, 3)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the area of the triangle.",
     "sol": [
      {
       "p": "Use the two corners on the axis as the base and the top corner for the height."
      },
      {
       "f": "[[plot -1 7 -1 5 | grid | line 1,0 | line -1,6 | poly 0,0 6,0 3,3 | guide 3,0 3,3 | pt 3,3 n (3, 3) | tag 3,0 s 6 | tag 3,1.3 e 3]]",
       "c": "The base is on the $x$-axis. The height goes up to the corner."
      },
      {
       "w": "Corners $(0, 0)$ and $(6, 0)$ on the $x$-axis",
       "r": "Set $y = 0$ in each equation.",
       "m": "M1",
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
       "w": "Base $6$ and height $3$",
       "r": "Use the two corners and the top point.",
       "m": "A1"
      },
      {
       "w": "Area $\\dfrac12 \\times 6 \\times 3 = 9$ square units",
       "r": "Half of base times height.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $6$ and height $3$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "The triangle fills half of a $6$ by $3$ rectangle."
      }
     ],
     "ans": "$9$"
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
   "id": "f4-a-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "Snacks on a budget",
   "stem": "Ana buys $x$ drinks and $y$ sandwiches. A drink costs $20$ baht and a sandwich costs $40$ baht. Ana has $200$ baht and wants at least $6$ items.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system of inequalities.",
     "sol": [
      {
       "p": "One inequality is about money and one is about the number of items."
      },
      {
       "w": "$20x + 40y \\le 200$",
       "r": "The cost cannot be more than the money.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most\" $200$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$x + y \\ge 6$",
       "r": "There are at least $6$ items.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at least\" $6$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "Six drinks alone cost $120$ baht and satisfy both."
      }
     ],
     "ans": "$20x + 40y \\le 200$, $x + y \\ge 6$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Can Ana buy $4$ drinks and $3$ sandwiches?",
     "sol": [
      {
       "p": "Test the order in both inequalities."
      },
      {
       "f": "[[plot 0 12 0 8 | half -0.5,5 <= | half -1,6 >= | pt 4,3 ne (4, 3) | xl drinks | yl sandwiches]]",
       "c": "The darkest part fits both rules. $(4, 3)$ is on its edge."
      },
      {
       "w": "$20(4) + 40(3) = 200 \\le 200$ and $4 + 3 = 7 \\ge 6$",
       "r": "Check both inequalities.",
       "m": "M1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "$x = 4$ and $y = 3$"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "Yes",
       "r": "Both are true.",
       "m": "R1"
      },
      {
       "k": "The order uses every baht of the $200$."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the point where Ana uses all the money on exactly $6$ items.",
     "sol": [
      {
       "p": "\"All the money\" and \"exactly $6$ items\" turn both statements into equations."
      },
      {
       "f": "[[plot 0 12 0 8 | fn 5-0.5*x ; 0 10 | fd 6-x ; 0 6 | pt 2,4 ne | xl drinks | yl sandwiches]]",
       "c": "The point is where the two edges meet."
      },
      {
       "w": "$20x + 40y = 200$ and $x + y = 6$",
       "r": "Turn both inequalities into equations.",
       "m": "M1"
      },
      {
       "w": "$y = 4$",
       "r": "Substitute $x = 6 - y$: $120 + 20y = 200$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 6 - y$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$(2, 4)$: $2$ drinks and $4$ sandwiches",
       "r": "Use $x = 6 - y$.",
       "m": "A1"
      },
      {
       "k": "Two drinks and four sandwiches cost $40 + 160$ baht."
      }
     ],
     "ans": "$(2, 4)$"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    3
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "f4-b-s-m1",
   "type": "mcq",
   "kind": "Work backward",
   "stem": "Which system has the solution $(1, 3)$?",
   "opts": [
    {
     "t": "$y = 2x + 1$ and $x + y = 5$",
     "fb": "It is only on the first line.",
     "ok": false,
     "y": "The second equation fails at this point."
    },
    {
     "t": "$y = 2x + 1$ and $x + y = 4$",
     "fb": "The point makes both equations true.",
     "ok": true
    },
    {
     "t": "$y = x + 3$ and $y = 2x + 1$",
     "fb": "$1 + 3 = 4$, not $3$.",
     "ok": false,
     "y": "Only one of the two equations holds."
    },
    {
     "t": "$y = 3x$ and $x - y = 2$",
     "fb": "$1 - 3 = -2$, not $2$.",
     "ok": false,
     "y": "The difference has the wrong sign here."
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
   "id": "f4-b-s-m2",
   "type": "mcq",
   "kind": "Substitute",
   "stem": "If $x = 2y + 1$ and $3x - y = 8$, then $y$ is",
   "opts": [
    {
     "t": "$\\dfrac{11}{5}$",
     "fb": "$3$ is subtracted from both sides, not added.",
     "ok": false,
     "y": "Changed the sign on the wrong side."
    },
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
   "id": "f4-b-s-m3",
   "type": "mcq",
   "kind": "Multiply first",
   "stem": "In $2x + 3y = 8$ and $4x - y = 2$, which step lets you eliminate $x$ by adding?",
   "opts": [
    {
     "t": "Multiply the second equation by $3$",
     "fb": "That prepares $y$, not $x$.",
     "ok": false,
     "y": "Prepared to remove the other variable."
    },
    {
     "t": "Multiply the second equation by $-4$",
     "fb": "$-16x$ and $2x$ do not cancel.",
     "ok": false,
     "y": "Made coefficients that do not cancel."
    },
    {
     "t": "Multiply the first equation by $-2$",
     "fb": "It becomes $-4x - 6y = -16$.",
     "ok": true
    },
    {
     "t": "Multiply the first equation by $2$",
     "fb": "$4x + 4x$ does not cancel.",
     "ok": false,
     "y": "Created matching $x$ terms with the same sign."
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
   "id": "f4-b-s-m4",
   "type": "mcq",
   "kind": "Missing number",
   "stem": "For which $c$ does $y = 3x - 2$ and $6x - 2y = c$ have infinitely many solutions?",
   "opts": [
    {
     "t": "$c = -4$",
     "fb": "Watch the sign: $-2 \\times -2 = +4$.",
     "ok": false,
     "y": "Used the opposite sign for the product."
    },
    {
     "t": "$c = 2$",
     "fb": "Then there is no solution.",
     "ok": false,
     "y": "Chose a value that makes the lines parallel."
    },
    {
     "t": "$c = 4$",
     "fb": "$6x - 2(3x - 2) = 4$.",
     "ok": true
    },
    {
     "t": "$c = -2$",
     "fb": "Both sides of the equation are multiplied by $2$.",
     "ok": false,
     "y": "Forgot to double both sides."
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
   "id": "f4-b-s-m5",
   "type": "mcq",
   "kind": "Match a region",
   "stem": "Which system does the shaded region show?\n\n[[plot -4 6 -4 6 | grid | half 1,0 >= | halfx 3 < ]]",
   "opts": [
    {
     "t": "$y \\le x$ and $x < 3$",
     "fb": "That region is below the line $y = x$.",
     "ok": false,
     "y": "Shaded the wrong side of the slanted line."
    },
    {
     "t": "$y > x$ and $x \\le 3$",
     "fb": "The line styles do not match.",
     "ok": false,
     "y": "Ignored which of the two lines is dashed."
    },
    {
     "t": "$y \\ge x$ and $x > 3$",
     "fb": "That region is right of $x = 3$.",
     "ok": false,
     "y": "Shaded the wrong side of the vertical line."
    },
    {
     "t": "$y \\ge x$ and $x < 3$",
     "fb": "The region is above the solid line and left of the dashed line.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Take one boundary at a time: its style gives the symbol and its shading gives the direction."
    },
    {
     "w": "Solid line $y = x$ shaded above, dashed line $x = 3$ shaded left",
     "r": "Read the line style and the side of each.",
     "rules": [
      [
       "Boundary line",
       "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
       "solid for $y = x$ and dashed for $x = 3$"
      ]
     ],
     "y": "The style tells a reader whether points on the line are solutions."
    },
    {
     "k": "The point $(0, 2)$ is shaded, with $2 \\ge 0$ and $0 < 3$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f4-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Which shop",
   "stem": "Shop A charges $y = 2x + 3$ baht and shop B charges $y = \\dfrac12 x + 6$ baht for $x$ items.\n\n[[plot 0 6 0 14 | seg 0,3 5,13 cc | seg 0,6 6,9 cc | tag 4,11 w A | tag 5,8.5 s B | xl items x | yl cost y (baht)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For how many items do the shops charge the same?",
     "sol": [
      {
       "p": "Equal charges mean the two expressions for $y$ are equal."
      },
      {
       "f": "[[plot 0 6 0 14 | fn 2*x+3 ; 0 5.3 | fn 0.5*x+6 | guide 2,0 2,7 | pt 2,7 nw (?, 7) | tag 4,11 nw A | tag 5,8.5 se B | xl items x | yl cost y (baht)]]",
       "c": ""
      },
      {
       "w": "$2x + 3 = \\dfrac12 x + 6$",
       "r": "Set the two costs equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "both expressions equal the cost $y$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x = 2$",
       "r": "Solve $\\dfrac32 x = 3$.",
       "m": "A1"
      },
      {
       "k": "Each shop charges $7$ baht for two items."
      }
     ],
     "ans": "$2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Which shop is cheaper for $5$ items, and by how much?",
     "sol": [
      {
       "p": "Work out each cost at five items and subtract."
      },
      {
       "f": "[[plot 0 6.5 0 15 | fn 2*x+3 ; 0 5.8 | fn 0.5*x+6 | guide 5,0 5,13 | pt 5,13 nw A | pt 5,8.5 se B | xl items x | yl cost y (baht)]]",
       "c": "The gap between the points is the saving."
      },
      {
       "w": "A: $13$ baht, B: $8.5$ baht",
       "r": "Substitute $x = 5$.",
       "m": "M1"
      },
      {
       "w": "Shop B, by $4.5$ baht",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "Past the crossing at $2$ items, the flatter line stays lower."
      }
     ],
     "ans": "Shop B, $4.5$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "f4-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A fraction substitution",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x = \\dfrac23 y + 1$ and $3x + y = 12$.",
     "sol": [
      {
       "p": "The first equation gives $x$, so put that expression into the second."
      },
      {
       "w": "$3\\left(\\dfrac23 y + 1\\right) + y = 12$",
       "r": "Substitute the first equation into the second.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x$ is replaced by $\\tfrac23 y + 1$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$3y + 3 = 12$",
       "r": "Multiply out the bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ multiplies $\\tfrac23 y$ and $1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = 3$",
       "r": "Solve the equation.",
       "m": "A1"
      },
      {
       "w": "$(3, 3)$",
       "r": "Substitute $y = 3$ to find $x$.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 7 -5 9 | grid | fn 1.5*x-1.5 | fd -3*x+12 | pt 3,3 e (3, 3)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "Both $3 = \\tfrac23 (3) + 1$ and $9 + 3 = 12$ hold."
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
   "id": "f4-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Decimals",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $0.5x + 0.2y = 3.1$ and $1.5x - y = 4.5$.",
     "sol": [
      {
       "p": "Turn the decimals into whole numbers, then add so that the $y$ terms cancel."
      },
      {
       "w": "$5x + 2y = 31$",
       "r": "Multiply the first equation by $10$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $10$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$3x - 2y = 9$",
       "r": "Multiply the second equation by $2$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$8x = 40$, so $x = 5$",
       "r": "Add the two new equations.",
       "m": "A1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$2y$ and $-2y$ cancel"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$(5, 3)$",
       "r": "Substitute $x = 5$ to find $y$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 9 -5 12 | grid | fn -2.5*x+15.5 | fd 1.5*x-4.5 | pt 5,3 e (5, 3)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The first equation reads $2.5 + 0.6 = 3.1$."
      }
     ],
     "ans": "$(5, 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "f4-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Same line or not",
   "stem": "Line $p$ is $6x - 4y = 8$ and line $q$ is $y = 1.5x - 2$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many solutions does the system have?",
     "sol": [
      {
       "p": "Write line $p$ in the same form as line $q$ and compare them."
      },
      {
       "w": "$6x - 4y = 8$ gives $y = 1.5x - 2$",
       "r": "Solve for $y$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $1.5$ and intercept $-2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "Infinitely many",
       "r": "The lines are the same.",
       "m": "R1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "one line written twice"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "The point $(2, 1)$ satisfies both forms."
      }
     ],
     "ans": "Infinitely many"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "A third line $r$ has slope $1.5$ and passes through $(0, 4)$. How many solutions do $p$ and $r$ have together?",
     "sol": [
      {
       "p": "Compare the slope and intercept of $r$ with those of $p$."
      },
      {
       "f": "[[plot -5 6 -7 9 | grid | fn 1.5*x-2 | fd 1.5*x+4]]",
       "c": "The dashed line $r$ is parallel to $p$."
      },
      {
       "w": "$r$ is $y = 1.5x + 4$",
       "r": "Use the slope and intercept.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $1.5$ and intercept $4$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "none",
       "r": "It is parallel to $p$.",
       "m": "A1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "equal slopes, intercepts $-2$ and $4$"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "At every $x$ line $r$ is $6$ above line $p$."
      }
     ],
     "ans": "none"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f4-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Show the overlap",
   "stem": "A club needs at least $5$ helpers. A boy helper takes $40$ baht and a girl helper takes $60$ baht. There is $360$ baht in total.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write two inequalities for $x$ boys and $y$ girls.",
     "sol": [
      {
       "p": "One statement counts helpers and one counts money."
      },
      {
       "w": "$x + y \\ge 5$",
       "r": "At least $5$ helpers.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at least\" $5$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$40x + 60y \\le 360$",
       "r": "The money cannot be more than $360$.",
       "m": "A1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"at most\" $360$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "Five boys would cost $200$ baht and meet both conditions."
      }
     ],
     "ans": "$x + y \\ge 5$, $40x + 60y \\le 360$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is $(3, 3)$ a solution? Explain.",
     "sol": [
      {
       "p": "Test three of each in both inequalities."
      },
      {
       "f": "[[plot 0 11 0 8 | half -1,5 >= | half -0.6666667,6 <= | pt 3,3 ne (3, 3) | xl boys | yl girls]]",
       "c": "The darkest part fits both rules."
      },
      {
       "w": "$3 + 3 = 6 \\ge 5$ and $120 + 180 = 300 \\le 360$",
       "r": "Check both inequalities.",
       "m": "M1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "$x = 3$ and $y = 3$"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "Yes",
       "r": "Both are true.",
       "m": "R1"
      },
      {
       "k": "The club would still have $60$ baht left."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f4-b-s-f6",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle with the y-axis",
   "stem": "The lines $y = 2x$, $x + y = 9$ and the $y$-axis make a triangle.\n\n[[plot -1 10 -1 11 | grid | line 2,0 | line -1,9]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find where $y = 2x$ and $x + y = 9$ meet.",
     "sol": [
      {
       "p": "One equation gives $y$ directly, so substitute it into the other."
      },
      {
       "w": "$x + 2x = 9$",
       "r": "Substitute $y = 2x$.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ is replaced by $2x$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x = 3$",
       "r": "Divide by $3$.",
       "m": "A1"
      },
      {
       "w": "$(3, 6)$",
       "r": "Use $y = 2x$.",
       "m": "A1"
      },
      {
       "k": "The coordinates $3$ and $6$ add to $9$."
      }
     ],
     "ans": "$(3, 6)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the area of the triangle.",
     "sol": [
      {
       "p": "Take the side on the $y$-axis as the base. The height then goes sideways."
      },
      {
       "f": "[[plot -1 10 -1 11 | grid | line 2,0 | line -1,9 | poly 0,0 3,6 0,9 | guide 0,6 3,6 | pt 3,6 e (3, 6) | tag 0,4 w 9 | tag 1.5,6 s 3]]",
       "c": "The base is on the $y$-axis. The height goes across to the corner."
      },
      {
       "w": "Corners $(0, 0)$ and $(0, 9)$ on the $y$-axis",
       "r": "Put $x = 0$ in each equation.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "on the $y$-axis"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "Base $9$ and height $3$",
       "r": "The height is the distance from the $y$-axis to $(3, 6)$.",
       "m": "A1"
      },
      {
       "w": "Area $\\dfrac12 \\times 9 \\times 3 = 13.5$ square units",
       "r": "Half of base times height.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "base $9$ and height $3$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "A $9$ by $3$ rectangle has area $27$, twice as much."
      }
     ],
     "ans": "$13.5$"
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
   "id": "f4-b-s-f7",
   "type": "frq",
   "level": "Multistage",
   "title": "A boat on a river",
   "stem": "A boat travels $24$ km down a river in $2$ hours and returns in $3$ hours. Let $x$ be the speed of the boat in still water and $y$ the speed of the river, in km/h.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system.",
     "sol": [
      {
       "p": "Find each speed over the ground. The river adds going down and takes away coming back."
      },
      {
       "f": "[[geo auto 300 130 | arr 0,2 5,2 | arr 5,2 6,2 | name 2.5,2.45 x | name 5.5,2.45 y | name -1.1,2 down | arr 0,0 5,0 | arr 5,-0.5 4,-0.5 | name 2.5,0.45 x | name 4.5,-1 y | name -1.1,0 up]]",
       "c": "Going down, the river helps the boat. Coming back, the river pushes against it."
      },
      {
       "w": "$x + y = 12$",
       "r": "Down the river, $24 \\div 2 = 12$ km/h.",
       "m": "A1",
       "rules": [
        [
         "Speed",
         "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
         "$24$ km in $2$ hours"
        ]
       ],
       "y": "Speed is the distance covered in one unit of time."
      },
      {
       "w": "$x - y = 8$",
       "r": "Up the river, $24 \\div 3 = 8$ km/h.",
       "m": "A1",
       "rules": [
        [
         "Speed",
         "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
         "$24$ km in $3$ hours"
        ]
       ],
       "y": "Speed is the distance covered in one unit of time."
      },
      {
       "k": "The trip down is faster, as it should be with the river helping."
      }
     ],
     "ans": "$x + y = 12$, $x - y = 8$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find both speeds.",
     "sol": [
      {
       "p": "The $y$ terms are opposites, so add the equations."
      },
      {
       "w": "$2x = 20$",
       "r": "Add the two equations.",
       "m": "M1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$y$ and $-y$ cancel"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$x = 10$",
       "r": "Divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$y = 2$",
       "r": "Use $x + y = 12$.",
       "m": "A1"
      },
      {
       "k": "At $8$ km/h upstream, three hours covers the $24$ km."
      }
     ],
     "ans": "boat $10$ km/h, river $2$ km/h"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "For safety, $x + y$ must be less than $15$ and $x - y$ greater than $5$. Is this trip safe? Explain.",
     "sol": [
      {
       "p": "Compare the two speeds found with the two safety limits."
      },
      {
       "w": "$12 < 15$ and $8 > 5$",
       "r": "Test the two inequalities with the values found.",
       "m": "M1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "$x = 10$ and $y = 2$"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "Yes",
       "r": "Both are true.",
       "m": "R1"
      },
      {
       "k": "There is $3$ km/h to spare under each limit."
      }
     ],
     "ans": "Yes"
    }
   ],
   "marks": 7,
   "pages": [
    5,
    3
   ],
   "calc": true
  }
 ]
};
