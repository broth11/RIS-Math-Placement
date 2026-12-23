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
       "ok": false
      },
      {
       "t": "the point where the lines cross",
       "fb": "It satisfies both equations.",
       "ok": true
      },
      {
       "t": "the $y$-intercept of the first line",
       "fb": "That satisfies only one equation.",
       "ok": false
      },
      {
       "t": "the slope of the lines",
       "fb": "A slope is not a point.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 6 -1 6 | grid | line 1,0 | dash -1,4 | pt 2,2 e solution]]",
       "c": ""
      },
      {
       "w": "A point on both lines satisfies both equations",
       "r": "Use the meaning of a graph."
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
       "ok": false
      },
      {
       "t": "$(5, 3)$",
       "fb": "The coordinates are swapped.",
       "ok": false
      },
      {
       "t": "$(3, 5)$",
       "fb": "$3 + 2 = 5$ and $2(3) - 1 = 5$.",
       "ok": true
      },
      {
       "t": "$(1, 3)$",
       "fb": "$2x - 1 = 1$ at $x = 1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 6 -3 8 | grid | line 1,2 | dash 2,-1 | pt 3,5 se (3, 5)]]",
       "c": ""
      },
      {
       "w": "$x = 3$: $x + 2 = 5$ and $2x - 1 = 5$",
       "r": "Test the point in both equations."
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
       "ok": false
      },
      {
       "t": "It must satisfy both equations",
       "fb": "$1 + 5 = 6$, not $4$.",
       "ok": true
      },
      {
       "t": "Systems can only be solved by graphing",
       "fb": "A check by substitution is valid.",
       "ok": false
      },
      {
       "t": "The point is not on the first line",
       "fb": "$3(1) + 1 = 4$, so it is.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 5 -1 11 | line 3,1 | dash 1,5 | pt 1,4 se (1, 4) | pt 2,7 se (2, 7)]]",
       "c": "(1, 4) is on the first line only. The lines cross at (2, 7)."
      },
      {
       "w": "$x + 5 = 6 \\ne 4$",
       "r": "Substitute into the second equation too."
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
         "w": "The lines cross at $(2, 3)$",
         "r": "Read the crossing point.",
         "m": "M1"
        },
        {
         "w": "$x = 2$, $y = 3$",
         "r": "Write both values.",
         "m": "A1"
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
         "w": "$2 + 1 = 3$",
         "r": "Substitute into $y = x + 1$.",
         "m": "M1"
        },
        {
         "w": "$-2 + 5 = 3$",
         "r": "Substitute into $y = -x + 5$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$x = 2$",
       "fb": "The solution is the $x$-coordinate of the crossing.",
       "ok": true
      },
      {
       "t": "$(2, 2)$",
       "fb": "The equation has one unknown.",
       "ok": false
      },
      {
       "t": "$x = 4$",
       "fb": "$4$ is an intercept of one line.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Both sides equal $2$ when $x = 2$",
       "r": "Read the $x$-coordinate of the intersection."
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
         "w": "$\\dfrac12 x - 1 = -\\dfrac32 x + 5$",
         "r": "Set the two expressions for $y$ equal.",
         "m": "M1"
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
         "w": "$\\dfrac12 = 3k + 2$",
         "r": "Substitute the point.",
         "m": "M1"
        },
        {
         "w": "$k = -\\dfrac12$",
         "r": "Subtract $2$ and divide by $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -2 6 | grid | line 0.5,-1 | dash -1.5,5 | dash -0.5,2 | pt 3,0.5 n (3, ½)]]",
         "c": "The third line passes through the same point."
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
       "ok": false
      },
      {
       "t": "Write $y + 1 = 10$",
       "fb": "This removes the wrong variable.",
       "ok": false
      },
      {
       "t": "Write $x + (2x + 1) = 10$",
       "fb": "Replace $y$ in the second equation.",
       "ok": true
      },
      {
       "t": "Write $x + 2x = 10$",
       "fb": "The $+1$ must be kept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x + (2x + 1) = 10$",
       "r": "Substitute $2x + 1$ for $y$."
      },
      {
       "w": "$3x + 1 = 10$, so $x = 3$",
       "r": "Collect the terms and solve."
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
       "ok": false
      },
      {
       "t": "Graph both equations",
       "fb": "This is not needed.",
       "ok": false
      },
      {
       "t": "Find $y$ by substituting $x = 3$ into an equation",
       "fb": "A solution is an ordered pair.",
       "ok": true
      },
      {
       "t": "Nothing",
       "fb": "The pair needs a $y$-value.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = 2(3) + 1 = 7$",
       "r": "Substitute back, then state $(3, 7)$."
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
       "ok": false
      },
      {
       "t": "$7x + 2y = 9$",
       "fb": "Isolating a letter gives fractions.",
       "ok": false
      },
      {
       "t": "$x = 4y - 3$",
       "fb": "$x$ is already alone.",
       "ok": true
      },
      {
       "t": "$3x + 5y = 7$",
       "fb": "Both letters have coefficients.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = 4y - 3$ already has $x$ alone",
       "r": "Choose an equation with a variable on its own."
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
         "m": "A1"
        },
        {
         "w": "$y = 3$",
         "r": "Substitute $x = 4$ into $y = 11 - 2x$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 8 -4 12 | line -2,11 | dash 1.5,-3 | pt 4,3 e (4, 3)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "Set $\\dfrac15 x + 3 = \\dfrac12 x - 6$",
       "fb": "Both expressions equal $y$.",
       "ok": true
      },
      {
       "t": "Multiply the two equations",
       "fb": "This does not remove a variable.",
       "ok": false
      },
      {
       "t": "Add $\\dfrac15$ and $\\dfrac12$",
       "fb": "The constants and $x$ terms must be handled separately.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 40 -8 16 | line 0.2,3 | dash 0.5,-6 | pt 30,9 nw (30, 9)]]",
       "c": "Setting the two expressions equal finds where the lines cross."
      },
      {
       "w": "$y = y$, so the right sides are equal",
       "r": "Substitute one expression for $y$."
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
         "w": "$x + 2x + k = 5k$",
         "r": "Substitute for $y$.",
         "m": "M1"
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
         "w": "$\\dfrac{4k}{3} = 8$",
         "r": "Set $x = 8$.",
         "m": "M1"
        },
        {
         "w": "$k = 6$",
         "r": "Multiply by $3$ and divide by $4$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "Add the equations",
       "fb": "The $y$ terms cancel.",
       "ok": true
      },
      {
       "t": "Multiply the first by $5$",
       "fb": "This works, but it is more work.",
       "ok": false
      },
      {
       "t": "Divide both by $2$",
       "fb": "This does not remove a variable.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$8x = 24$",
       "r": "Add the equations, so $2y$ and $-2y$ cancel."
      },
      {
       "w": "$x = 3$",
       "r": "Divide by $8$."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$10 - 2 = 8$, not $12$.",
       "ok": false
      },
      {
       "t": "The $x$ terms should add to $4x$",
       "fb": "They are subtracted, $3x - x = 2x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(3x - x) + (y - y) = 10 - 2$",
       "r": "Subtract each side."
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
       "ok": false
      },
      {
       "t": "Multiply the first equation by $4$",
       "fb": "Then both have $4x$.",
       "ok": true
      },
      {
       "t": "Multiply the second equation by $4$",
       "fb": "This gives $16x$.",
       "ok": false
      },
      {
       "t": "Multiply the first equation by $5$",
       "fb": "This helps with $y$ only after more work.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4x + 12y = 28$",
       "r": "Multiply every term of the first equation by $4$."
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
         "w": "$12x - 3y = 15$",
         "r": "Multiply the second equation by $3$.",
         "m": "M1"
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
         "w": "$3x + 2y = 24$",
         "r": "Multiply the first equation by $6$.",
         "m": "M1"
        },
        {
         "w": "$3x - 2y = 0$",
         "r": "Multiply the second equation by $12$.",
         "m": "M1"
        },
        {
         "w": "$6x = 24$, so $x = 4$",
         "r": "Add the equations to remove $y$.",
         "m": "A1"
        },
        {
         "w": "$y = 6$",
         "r": "Put $x = 4$ into $3x - 2y = 0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -2 14 | line -1.5,12 | dash 1.5,0 | pt 4,6 e (4, 6)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "two solutions",
       "fb": "Two lines cannot cross twice.",
       "ok": false
      },
      {
       "t": "infinitely many solutions",
       "fb": "That needs the same line twice.",
       "ok": false
      },
      {
       "t": "no solution",
       "fb": "The lines never meet.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | line 1,2 | dash 1,-1]]",
       "c": "Parallel lines have no point in common."
      },
      {
       "w": "Parallel lines have the same slope and different intercepts",
       "r": "They never cross."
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
       "ok": false
      },
      {
       "t": "Two",
       "fb": "This is not possible for lines.",
       "ok": false
      },
      {
       "t": "One",
       "fb": "The slopes are equal, so the lines do not cross.",
       "ok": false
      },
      {
       "t": "None",
       "fb": "Same slope, different intercepts.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4 8 | grid | line 2,3 | dash 2,-1]]",
       "c": "Both lines have slope 2, so they never meet."
      },
      {
       "w": "Both slopes are $2$, intercepts are $3$ and $-1$",
       "r": "Compare the slopes and intercepts."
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
       "ok": false
      },
      {
       "t": "One solution",
       "fb": "A single solution gives a value of $x$.",
       "ok": false
      },
      {
       "t": "No solution",
       "fb": "That gives a false statement, such as $0 = 5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$0 = 0$ is always true",
       "r": "Every point on the line works."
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
         "w": "Same slope and intercept",
         "r": "Compare the equations.",
         "m": "M1"
        },
        {
         "w": "Infinitely many solutions",
         "r": "The two lines are the same.",
         "m": "A1"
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
         "w": "Slopes $3$ and $-3$ are different",
         "r": "Compare the slopes.",
         "m": "M1"
        },
        {
         "w": "One solution, $(0, 2)$",
         "r": "The lines share only their intercept.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4 8 | grid | line 3,2 | dash -3,2 | pt 0,2 e (0, 2)]]",
         "c": ""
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
         "w": "$y = -2x + 5$ and $y = -2x + 5$",
         "r": "Write each equation in slope-intercept form.",
         "m": "M1"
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
         "w": "$3x - 3y = 3$",
         "r": "Multiply the first equation by $3$.",
         "m": "M1"
        },
        {
         "w": "$3x - 3y$ cannot equal both $3$ and $6$",
         "r": "Compare with the second equation.",
         "m": "R1"
        },
        {
         "w": "No solution",
         "r": "The lines are parallel.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -4.5 4.5 | grid | line 1,-1 | dash 1,-2]]",
         "c": "The same slope and different intercepts."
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
         "w": "$y = \\dfrac{a}{8}x - \\dfrac{b}{8}$",
         "r": "Rearrange the second equation.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{a}{8} = \\dfrac34$, so $a = 6$",
         "r": "Match the slopes.",
         "m": "A1"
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
         "f": "[[plot -6 6 -4.5 4.5 | grid | line 0.75,2 | dash 0.75,-1]]",
         "c": "When a = 6 both lines have slope ¾. They are the same line only if the intercepts match."
        },
        {
         "w": "Intercepts: $-\\dfrac{b}{8} = 2$",
         "r": "Match the $y$-intercepts for one line.",
         "m": "M1"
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
       "ok": false
      },
      {
       "t": "the region with no shading",
       "fb": "That satisfies none of them.",
       "ok": false
      },
      {
       "t": "every shaded region combined",
       "fb": "A point in one region only fails the others.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half 1,0 >= | half -1,2 >]]",
       "c": "The darkest region, where the two shaded regions overlap, is the solution."
      },
      {
       "w": "Every inequality must hold",
       "r": "Recall what a system means."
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
       "ok": false
      },
      {
       "t": "Yes, both are true",
       "fb": "$1 \\le 2$ and $1 > 0$.",
       "ok": true
      },
      {
       "t": "Only if the lines are solid",
       "fb": "The point is not on either line.",
       "ok": false
      },
      {
       "t": "No, the first is false",
       "fb": "$1 \\le 2$ is true.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 5 -2 4 | grid | half 2,0 <= | half -1,1 > | pt 1,1 e (1, 1)]]",
       "c": "(1, 1) is in the overlap."
      },
      {
       "w": "$1 \\le 2$ and $1 > 0$",
       "r": "Test the point in both."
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
       "ok": false
      },
      {
       "t": "no solution",
       "fb": "No $y$ is above $x + 3$ and below $x - 1$.",
       "ok": true
      },
      {
       "t": "every point",
       "fb": "Some points fail both.",
       "ok": false
      },
      {
       "t": "the strip between the lines",
       "fb": "The strip is below the upper line and above the lower one only if the signs were switched.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4.5 4.5 | grid | half 1,3 > | half 1,-1 <]]",
       "c": "The two shaded regions never overlap."
      },
      {
       "w": "$x + 3 > x - 1$ for all $x$",
       "r": "Compare the two boundaries."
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
         "w": "$3 + 2 = 5 \\le 6$ and $2 \\ge 2$",
         "r": "Test both inequalities.",
         "m": "M1"
        },
        {
         "w": "Yes",
         "r": "Both are true.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -1 8 | grid | half -1,6 <= | half 0,2 >= | pt 3,2 n (3, 2)]]",
         "c": "(3, 2) is in the overlap. Its edge is included."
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
         "w": "$5 + 3 = 8 > 6$",
         "r": "Test the first inequality.",
         "m": "M1"
        },
        {
         "w": "No",
         "r": "One inequality fails.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -1 8 | grid | half -1,6 <= | half 0,2 >= | pt 5,3 e (5, 3)]]",
         "c": "(5, 3) is outside the overlap."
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
         "w": "$y \\ge x$",
         "r": "Solid boundary, shaded above.",
         "m": "A1"
        },
        {
         "w": "$y > -x + 2$",
         "r": "Dashed boundary, shaded above.",
         "m": "A1"
        },
        {
         "w": "A solution must satisfy both",
         "r": "State what the overlap means.",
         "m": "R1"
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
         "w": "$x + y \\le 40$",
         "r": "Limit on the number of cakes.",
         "m": "A1"
        },
        {
         "w": "$30x + 75y \\ge 1500$, with $x, y \\ge 0$",
         "r": "Minimum earnings.",
         "m": "A1"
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
         "w": "$28 + y \\le 40$, so $y \\le 12$",
         "r": "Use the number limit.",
         "m": "M1"
        },
        {
         "w": "$840 + 75y \\ge 1500$, so $y \\ge 8.8$",
         "r": "Use the earnings limit.",
         "m": "M1"
        },
        {
         "w": "$y = 9, 10, 11, 12$",
         "r": "Keep whole numbers in both ranges.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 45 0 45 | half -1,40 <= | half -0.4,20 >= | seg 28,8.8 28,12 | va 28 | xl small cakes x | yl large cakes y]]",
         "c": "On the line x = 28, the overlap runs from y = 8.8 to y = 12."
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
   "id": "f4-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The lines in a system have the same slope and different $y$-intercepts. The system has",
   "opts": [
    {
     "t": "two solutions",
     "fb": "Two different lines meet at most once.",
     "ok": false
    },
    {
     "t": "infinitely many solutions",
     "fb": "That needs the same intercept too.",
     "ok": false
    },
    {
     "t": "one solution",
     "fb": "That needs different slopes.",
     "ok": false
    },
    {
     "t": "no solution",
     "fb": "The lines are parallel and never meet.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[plot -6 6 -4.5 4.5 | grid | line 1,2 | dash 1,-2]]",
     "c": "Parallel lines never cross."
    },
    {
     "w": "Parallel lines never cross",
     "r": "Compare slopes, then intercepts."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "f4-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Solve the system",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $4x + 3y = 6$ and $2x - y = 8$.",
     "sol": [
      {
       "w": "$y = 2x - 8$",
       "r": "Solve the second equation for $y$.",
       "m": "M1"
      },
      {
       "w": "$4x + 3(2x - 8) = 6$",
       "r": "Substitute into the first equation.",
       "m": "M1"
      },
      {
       "w": "$10x = 30$, so $x = 3$",
       "r": "Expand, then solve for $x$.",
       "m": "A1"
      },
      {
       "w": "$y = -2$",
       "r": "Substitute back for $y$.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 8 -5 5 | grid | line -1.3333,2 | dash 2,-8 | pt 3,-2 e (3, −2)]]",
       "c": "The two lines cross at (3, −2)."
      }
     ],
     "ans": "$(3, -2)$"
    }
   ],
   "marks": 4,
   "pages": [
    2,
    3
   ],
   "calc": true
  },
  {
   "id": "f4-s-f2",
   "type": "frq",
   "level": "Advanced",
   "title": "Coins",
   "stem": "A box holds $32$ coins. Each is a $5$-baht coin or a $10$-baht coin, and together they are worth $245$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system of equations.",
     "sol": [
      {
       "w": "$a + b = 32$",
       "r": "Count the coins of both kinds.",
       "m": "A1"
      },
      {
       "w": "$5a + 10b = 245$",
       "r": "Add the values of the coins.",
       "m": "A1"
      }
     ],
     "ans": "$a + b = 32$ and $5a + 10b = 245$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many coins of each kind are there?",
     "sol": [
      {
       "w": "$5a + 5b = 160$",
       "r": "Multiply the first equation by $5$.",
       "m": "M1"
      },
      {
       "w": "$5b = 85$, so $b = 17$",
       "r": "Subtract from the second equation.",
       "m": "A1"
      },
      {
       "w": "$a = 15$",
       "r": "Use the first equation again.",
       "m": "A1"
      }
     ],
     "ans": "$15$ five-baht and $17$ ten-baht coins"
    }
   ],
   "marks": 5,
   "pages": [
    1,
    3
   ],
   "calc": true
  },
  {
   "id": "f4-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which point is a solution of both $y > x + 1$ and $y \\le 6$?",
   "opts": [
    {
     "t": "$(4, 5)$",
     "fb": "$5$ is not greater than $5$.",
     "ok": false
    },
    {
     "t": "$(2, 5)$",
     "fb": "$5 > 3$ and $5 \\le 6$.",
     "ok": true
    },
    {
     "t": "$(3, 2)$",
     "fb": "$2$ is not greater than $4$.",
     "ok": false
    },
    {
     "t": "$(1, 7)$",
     "fb": "$7$ is greater than $6$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -2 8 -1 8 | grid | half 1,1 > | half 0,6 <= | pt 2,5 n (2, 5) | pt 4,5 e (4, 5)]]",
     "c": "(2, 5) is in the overlap. (4, 5) is on the dashed line, so it is not."
    },
    {
     "w": "Test each inequality",
     "r": "A solution must satisfy both."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "f4-s-f3",
   "type": "frq",
   "level": "Advanced",
   "title": "A shaded region",
   "stem": "A club sells $x$ small and $y$ large shirts. It can print at most $40$ shirts, and it wants at least $3000$ baht. A small shirt earns $60$ baht and a large one $100$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the system of inequalities for $x, y \\ge 0$.",
     "sol": [
      {
       "w": "$x + y \\le 40$",
       "r": "Limit the number of shirts.",
       "m": "A1"
      },
      {
       "w": "$60x + 100y \\ge 3000$",
       "r": "Require the money earned.",
       "m": "A1"
      }
     ],
     "ans": "$x + y \\le 40$ and $60x + 100y \\ge 3000$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Is $10$ small and $20$ large shirts a solution?",
     "sol": [
      {
       "w": "$30 \\le 40$ but $2600 < 3000$",
       "r": "Put the point into both.",
       "m": "M1"
      },
      {
       "w": "No",
       "r": "One inequality fails.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 55 0 45 | half -1,40 <= | half -0.6,30 >= | pt 10,20 w (10, 20) | xl small shirts x | yl large shirts y]]",
       "c": "(10, 20) is below the lower line, outside the overlap."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": true
  }
 ]
};
