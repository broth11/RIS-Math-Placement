window.UNITS=window.UNITS||{};
window.UNITS.r3={
 "id": "r3",
 "no": 3,
 "title": "Systems of Equations and Inequalities",
 "pages": [
  {
   "n": 1,
   "title": "Solving systems by graphing",
   "skills": "2.20",
   "topic": "Solving systems",
   "uses": [
    "r2.5",
    "r2.6"
   ],
   "goal": "Graph two lines and read the point that is on both of them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r3-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is a solution of a system of two linear equations?",
     "opts": [
      {
       "t": "The slope that the lines share",
       "fb": "Lines with the same slope do not even cross at one point.",
       "ok": false
      },
      {
       "t": "An ordered pair that makes both equations true",
       "fb": "On a graph, it is a point on both lines.",
       "ok": true
      },
      {
       "t": "The two $y$-intercepts",
       "fb": "These are where each line crosses the $y$-axis.",
       "ok": false
      },
      {
       "t": "Any point on one of the lines",
       "fb": "It must be on both lines.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x + y = 5$ and $x - y = 1$: try $(3, 2)$",
       "r": "Test a pair in both equations."
      },
      {
       "w": "$3 + 2 = 5$ and $3 - 2 = 1$",
       "r": "Both are true, so $(3, 2)$ is a solution of this system."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two lines meet at $(-2, 5)$. Which statement must be true?",
     "opts": [
      {
       "t": "The system has two solutions, $-2$ and $5$",
       "fb": "One point is one solution, with two coordinates.",
       "ok": false
      },
      {
       "t": "Both lines cross the $y$-axis at $5$",
       "fb": "The point has $x = -2$, so it is not on the $y$-axis.",
       "ok": false
      },
      {
       "t": "$x = -2$ and $y = 5$ make both equations true",
       "fb": "The point is on both lines.",
       "ok": true
      },
      {
       "t": "Both lines have slope $-\\tfrac52$",
       "fb": "The meeting point does not give the slopes.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 4 -1 8 | grid | line 1,7 | dash -1,3 | pt -2,5 e (−2, 5)]]",
       "c": "An example of two lines that meet at (−2, 5). The point is on both lines."
      },
      {
       "w": "$(-2, 5)$ is on line 1 and on line 2",
       "r": "A point on a line makes its equation true."
      },
      {
       "w": "The solution is $x = -2$, $y = 5$",
       "r": "Give both coordinates."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $y = 2x + 1$ and $y = 2x - 3$ and says \"I cannot find where they meet, so my graph is wrong.\" What is a better conclusion?",
     "opts": [
      {
       "t": "The lines are parallel, so there is no solution",
       "fb": "Both slopes are $2$ and the intercepts are different.",
       "ok": true
      },
      {
       "t": "The lines are the same",
       "fb": "Their $y$-intercepts are $1$ and $-3$.",
       "ok": false
      },
      {
       "t": "The lines meet outside the graph paper",
       "fb": "Lines with the same slope never meet.",
       "ok": false
      },
      {
       "t": "The lines meet at $(0, 1)$",
       "fb": "This is on the first line only.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 5 -6 6 | grid | line 2,1 | dash 2,-3]]",
       "c": "Both lines have slope 2, so they never meet."
      },
      {
       "w": "Slopes: $2$ and $2$",
       "r": "Equal slopes mean that the lines have the same direction."
      },
      {
       "w": "Intercepts: $1$ and $-3$",
       "r": "The lines are different, so they are parallel and never meet."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read and draw",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the solution of the system in this graph. Then check it in $y = -x + 1$ and $y = \\dfrac{1}{2}x + 4$.\n\n[[plot -8 8 -6 6 | grid | line -1,1 | line 0.5,4]]",
       "sol": [
        {
         "w": "The lines meet at $(-2, 3)$",
         "r": "Read the $x$-coordinate first.",
         "m": "A1"
        },
        {
         "w": "$-(-2) + 1 = 3$ and $\\dfrac{1}{2}(-2) + 4 = 3$",
         "r": "Put $x = -2$ into both equations. Both give $y = 3$.",
         "m": "A1"
        }
       ],
       "ans": "$(-2, 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve by graphing: $y = 2x - 4$ and $y = -x + 5$.",
       "sol": [
        {
         "w": "Line 1: $(0, -4)$, slope $2$. Line 2: $(0, 5)$, slope $-1$.",
         "r": "Start each line at its $y$-intercept and use its slope.",
         "m": "M1"
        },
        {
         "w": "[[plot -2 7 -5 7 | grid | line 2,-4 | dash -1,5 | pt 3,2 e (3, 2)]]",
         "r": "Draw both lines on one grid.",
         "m": "A1"
        },
        {
         "w": "$(3, 2)$",
         "r": "Check: $2(3) - 4 = 2$ and $-3 + 5 = 2$.",
         "m": "A1"
        }
       ],
       "ans": "$(3, 2)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r3-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Change the form first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve by graphing: $x + 2y = 6$ and $3x - 2y = 2$.",
       "sol": [
        {
         "w": "$y = -\\dfrac{1}{2}x + 3$",
         "r": "Write the first equation in slope-intercept form.",
         "m": "A1"
        },
        {
         "w": "$-2y = -3x + 2$, so $y = \\dfrac{3}{2}x - 1$",
         "r": "Do the same with the second. Divide every term by $-2$.",
         "m": "A1"
        },
        {
         "w": "[[plot -3 7 -3 6 | grid | line -0.5,3 | dash 1.5,-1 | pt 2,2 e (2, 2)]]",
         "r": "Draw both lines.",
         "m": "M1"
        },
        {
         "w": "$(2, 2)$",
         "r": "Check: $2 + 4 = 6$ and $6 - 4 = 2$.",
         "m": "A1"
        }
       ],
       "ans": "$(2, 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Use a graphing calculator to solve $5x + 3y = 11$ and $2x - 7y = 9$. Give your answer to $3$ decimal places.",
       "sol": [
        {
         "w": "$y_1 = \\dfrac{11 - 5x}{3}$ and $y_2 = \\dfrac{2x - 9}{7}$",
         "r": "Solve each equation for $y$ before you enter it.",
         "m": "M1"
        },
        {
         "w": "Graph both, then use G-Solv and INTSECT",
         "r": "The calculator finds the meeting point.",
         "m": "M1"
        },
        {
         "w": "$(2.537, -0.561)$",
         "r": "Round both coordinates to $3$ decimal places.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -4 5 | grid | line -1.667,3.667 | dash 0.286,-1.286 | pt 2.537,-0.561 sw | tag 3.2,-1.2 e (2.537, −0.561)]]",
         "c": ""
        }
       ],
       "ans": "$(2.537, -0.561)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r3-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Same picture or same solution?",
     "stem": "The graph shows a system of equations.\n\n[[plot -8 8 -6 6 | grid | line 1,-1 | line -2,5]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the solution, and the equation of each line.",
       "sol": [
        {
         "w": "$(2, 1)$",
         "r": "Read the meeting point.",
         "m": "A1"
        },
        {
         "w": "$y = x - 1$ and $y = -2x + 5$",
         "r": "Use the $y$-intercepts $-1$ and $5$, and the slopes $1$ and $-2$.",
         "m": "A1"
        }
       ],
       "ans": "$(2, 1)$; $y = x - 1$ and $y = -2x + 5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Does the system $x - y = 1$ and $y = 1$ have the same solution? Does it have the same graph?",
       "sol": [
        {
         "w": "$x - 1 = 1$, so $x = 2$ and the solution is $(2, 1)$",
         "r": "Substitute $y = 1$ into the first equation.",
         "m": "M1"
        },
        {
         "w": "It has the same solution",
         "r": "Both systems have the solution $(2, 1)$.",
         "m": "A1"
        },
        {
         "w": "It does not have the same graph",
         "r": "$x - y = 1$ is the first line, but $y = 1$ is horizontal and the second line in the graph is not.",
         "m": "R1"
        }
       ],
       "ans": "Same solution, but not the same graph"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find $a$ if the line $ax + 3y = 11$ also passes through the meeting point. Then write its slope.",
       "sol": [
        {
         "w": "$a(2) + 3(1) = 11$",
         "r": "The point makes the equation true.",
         "m": "M1"
        },
        {
         "w": "$2a = 8$, so $a = 4$",
         "r": "Subtract $3$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$y = -\\dfrac{4}{3}x + \\dfrac{11}{3}$, so the slope is $-\\dfrac{4}{3}$",
         "r": "Write the line in slope-intercept form.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | line 1,-1 | line -2,5 | dash -1.3333,3.6667 | pt 2,1 e (2, 1)]]",
         "c": "The dashed line passes through the same point."
        }
       ],
       "ans": "$a = 4$, slope $-\\dfrac{4}{3}$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 2,
   "title": "Substitution",
   "skills": "2.21",
   "topic": "Solving systems",
   "uses": [
    1
   ],
   "goal": "Replace one variable with an equal expression to get an equation in one variable.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r3-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which first step is best to solve $3x + y = 7$ and $5x - 2y = 8$ by substitution?",
     "opts": [
      {
       "t": "Write $8x - y = 15$",
       "fb": "Adding the equations does not remove a variable here.",
       "ok": false
      },
      {
       "t": "Write $y = 3x - 7$",
       "fb": "The signs are wrong: $y = 7 - 3x$.",
       "ok": false
      },
      {
       "t": "Write $x = \\dfrac{7 - y}{3}$",
       "fb": "This is correct but gives fractions.",
       "ok": false
      },
      {
       "t": "Write $y = 7 - 3x$",
       "fb": "$y$ has the coefficient $1$, so there are no fractions.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$y = 7 - 3x$",
       "r": "Choose a variable whose coefficient is $1$ or $-1$."
      },
      {
       "w": "$5x - 2(7 - 3x) = 8$",
       "r": "Substitute into the **other** equation."
      },
      {
       "w": "$11x = 22$, so $x = 2$ and $y = 1$",
       "r": "Solve, then go back to find $y$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student substitutes $y = x - 4$ into $2x - 3y = 10$ and writes $2x - 3x - 4 = 10$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "This would give $x = -14$, which does not satisfy the system.",
       "ok": false
      },
      {
       "t": "They should have replaced $x$",
       "fb": "Replacing $y$ is the right idea.",
       "ok": false
      },
      {
       "t": "The expression needs brackets: $2x - 3(x - 4) = 10$",
       "fb": "The $-3$ multiplies both terms, so the constant is $+12$.",
       "ok": true
      },
      {
       "t": "They used the wrong equation",
       "fb": "The other equation is the right place to substitute.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2x - 3(x - 4) = 10$",
       "r": "Put brackets around the whole expression."
      },
      {
       "w": "$2x - 3x + 12 = 10$",
       "r": "Multiply both terms by $-3$."
      },
      {
       "w": "$-x = -2$, so $x = 2$ and $y = -2$",
       "r": "Combine, solve, then use $y = x - 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student solves a system by substitution and gets $x = 6$. What should they do next?",
     "opts": [
      {
       "t": "Stop, because the system is solved",
       "fb": "Only half of the solution has been found.",
       "ok": false
      },
      {
       "t": "Substitute $x = 6$ into an equation to find $y$",
       "fb": "A solution of a system is a pair of values.",
       "ok": true
      },
      {
       "t": "Write the solution as $(6, 6)$",
       "fb": "$y$ has its own value.",
       "ok": false
      },
      {
       "t": "Substitute $x = 6$ into the equation they have just solved",
       "fb": "That equation has no $y$ in it.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Use the equation that gives $y$ in terms of $x$",
       "r": "It is the quickest way to find the second value."
      },
      {
       "w": "Write $(6, y)$ and check it in both original equations",
       "r": "Checking finds errors in either step."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Ready to substitute",
     "stem": "Solve each system by substitution.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$y = 3x - 2$ and $x + y = 10$",
       "sol": [
        {
         "w": "$x + (3x - 2) = 10$",
         "r": "Replace $y$ in the second equation.",
         "m": "M1"
        },
        {
         "w": "$4x = 12$, so $x = 3$",
         "r": "Combine like terms, add $2$, then divide by $4$.",
         "m": "A1"
        },
        {
         "w": "$y = 3(3) - 2 = 7$, so $(3, 7)$",
         "r": "Substitute $x = 3$ into the first equation.",
         "m": "A1"
        }
       ],
       "ans": "$(3, 7)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$x = 2y + 1$ and $3x - 4y = 9$",
       "sol": [
        {
         "w": "$3(2y + 1) - 4y = 9$",
         "r": "Replace $x$ in the second equation. Use brackets.",
         "m": "M1"
        },
        {
         "w": "$6y + 3 - 4y = 9$, so $2y = 6$ and $y = 3$",
         "r": "Expand, combine, then solve.",
         "m": "A1"
        },
        {
         "w": "$x = 2(3) + 1 = 7$, so $(7, 3)$",
         "r": "Write the $x$-coordinate first.",
         "m": "A1"
        }
       ],
       "ans": "$(7, 3)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r3-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $4x - y = -1$ and $2x + 3y = 17$ by substitution.",
       "sol": [
        {
         "w": "$y = 4x + 1$",
         "r": "Solve the first equation for $y$, which has the coefficient $-1$.",
         "m": "M1"
        },
        {
         "w": "$2x + 3(4x + 1) = 17$",
         "r": "Substitute into the second equation.",
         "m": "M1"
        },
        {
         "w": "$14x = 14$, so $x = 1$",
         "r": "Expand to $14x + 3 = 17$, then solve.",
         "m": "A1"
        },
        {
         "w": "$y = 4(1) + 1 = 5$, so $(1, 5)$",
         "r": "Find $y$. Check: $2(1) + 3(5) = 17$.",
         "m": "A1"
        }
       ],
       "ans": "$(1, 5)$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $x + 4y = 3$ and $3x - 2y = -12$ by substitution.",
       "sol": [
        {
         "w": "$x = 3 - 4y$",
         "r": "Solve the first equation for $x$.",
         "m": "M1"
        },
        {
         "w": "$3(3 - 4y) - 2y = -12$",
         "r": "Substitute into the second equation.",
         "m": "M1"
        },
        {
         "w": "$9 - 14y = -12$, so $y = \\dfrac{21}{14} = \\dfrac{3}{2}$",
         "r": "Expand and combine, subtract $9$, then divide by $-14$.",
         "m": "A1"
        },
        {
         "w": "$x = 3 - 4\\left(\\dfrac{3}{2}\\right) = -3$, so $\\left(-3, \\dfrac{3}{2}\\right)$",
         "r": "Substitute $y$ back.",
         "m": "A1"
        }
       ],
       "ans": "$\\left(-3, \\dfrac{3}{2}\\right)$"
      }
     ],
     "marks": 8
    },
    {
     "id": "r3-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two rules and three equations",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $y = \\dfrac{1}{2}x + 3$ and $y = -\\dfrac{2}{3}x - 4$.",
       "sol": [
        {
         "w": "$\\dfrac{1}{2}x + 3 = -\\dfrac{2}{3}x - 4$",
         "r": "Both expressions equal $y$, so they equal each other.",
         "m": "M1"
        },
        {
         "w": "$3x + 18 = -4x - 24$, so $7x = -42$ and $x = -6$",
         "r": "Multiply every term by the LCD, $6$.",
         "m": "A1"
        },
        {
         "w": "$y = \\dfrac{1}{2}(-6) + 3 = 0$, so $(-6, 0)$",
         "r": "Substitute into the first equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -11 4 -6 5 | grid | line 0.5,3 | dash -0.667,-4 | pt -6,0 n (−6, 0)]]",
         "c": ""
        }
       ],
       "ans": "$(-6, 0)$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Decide if $x - y = 4$, $2x + y = 5$ and $5x - 3y = 18$ have one common solution.",
       "sol": [
        {
         "w": "$x = y + 4$, so $2(y + 4) + y = 5$",
         "r": "Solve two of the equations first.",
         "m": "M1"
        },
        {
         "w": "$3y = -3$, so $y = -1$ and $x = 3$",
         "r": "Expand and solve, then find $x$.",
         "m": "A1"
        },
        {
         "w": "$5(3) - 3(-1) = 15 + 3 = 18$",
         "r": "Test the pair in the third equation.",
         "m": "M1"
        },
        {
         "w": "Yes: $(3, -1)$ satisfies all three",
         "r": "The third equation is true.",
         "m": "R1"
        },
        {
         "f": "[[plot -2 7 -6 6 | grid | line 1,-4 | line -2,5 | dash 1.6667,-6 | pt 3,-1 e (3, −1)]]",
         "c": "All three lines pass through (3, −1)."
        }
       ],
       "ans": "Yes, $(3, -1)$"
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
   "title": "Elimination",
   "skills": "2.22",
   "topic": "Solving systems",
   "uses": [
    2
   ],
   "goal": "Add or subtract equations so that one variable disappears. This is also called linear combination.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r3-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you remove $y$ from $4x + 3y = 10$ and $5x - 3y = 8$?",
     "opts": [
      {
       "t": "Divide the equations",
       "fb": "Dividing one equation by another does not help.",
       "ok": false
      },
      {
       "t": "Multiply both equations by $3$",
       "fb": "The coefficients of $y$ are already opposites.",
       "ok": false
      },
      {
       "t": "Add the equations",
       "fb": "$3y + (-3y) = 0$.",
       "ok": true
      },
      {
       "t": "Subtract the equations",
       "fb": "$3y - (-3y) = 6y$, so $y$ stays.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$9x + 0y = 18$",
       "r": "Add the left sides and add the right sides."
      },
      {
       "w": "$x = 2$",
       "r": "Divide both sides by $9$."
      },
      {
       "w": "$4(2) + 3y = 10$, so $y = \\dfrac{2}{3}$",
       "r": "Substitute to find $y$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You want to eliminate $x$ from $2x + 5y = 1$ and $3x - 4y = 13$. Which multipliers work?",
     "opts": [
      {
       "t": "First equation by $3$, second by $-2$",
       "fb": "The $x$-terms become $6x$ and $-6x$.",
       "ok": true
      },
      {
       "t": "First equation by $4$, second by $5$",
       "fb": "This eliminates $y$, not $x$.",
       "ok": false
      },
      {
       "t": "First equation by $3$, second by $2$, then add",
       "fb": "This gives $6x + 6x = 12x$. You would need to subtract.",
       "ok": false
      },
      {
       "t": "First equation by $2$, second by $3$",
       "fb": "This gives $4x$ and $9x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "LCM of $2$ and $3$ is $6$",
       "r": "Make the $x$-coefficients $6$ and $-6$."
      },
      {
       "w": "$6x + 15y = 3$ and $-6x + 8y = -26$",
       "r": "Multiply every term of each equation."
      },
      {
       "w": "$23y = -23$, so $y = -1$ and $x = 3$",
       "r": "Add, then substitute back."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student multiplies $x - 2y = 5$ by $3$ and writes $3x - 6y = 5$. What is wrong?",
     "opts": [
      {
       "t": "They should have multiplied only $x$",
       "fb": "That would change the line.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(5, 0)$ is on the first line, but $3(5) - 6(0) = 15$, not $5$.",
       "ok": false
      },
      {
       "t": "The $5$ was not multiplied by $3$",
       "fb": "Both sides must be multiplied, so it should be $15$.",
       "ok": true
      },
      {
       "t": "The $-2y$ should stay as $-2y$",
       "fb": "Every term is multiplied.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3(x - 2y) = 3(5)$",
       "r": "Multiply the whole left side and the whole right side."
      },
      {
       "w": "$3x - 6y = 15$",
       "r": "This is the same line as before."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Add or subtract",
     "stem": "Solve each system by elimination.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$2x + 7y = 3$ and $-2x + 3y = 17$",
       "sol": [
        {
         "w": "$10y = 20$",
         "r": "Add the equations. $2x$ and $-2x$ cancel.",
         "m": "M1"
        },
        {
         "w": "$y = 2$",
         "r": "Divide both sides by $10$.",
         "m": "A1"
        },
        {
         "w": "$2x + 7(2) = 3$, so $x = -\\dfrac{11}{2}$",
         "r": "Substitute into the first equation, subtract $14$, then divide by $2$.",
         "m": "A1"
        }
       ],
       "ans": "$\\left(-\\dfrac{11}{2}, 2\\right)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$5x + 2y = 16$ and $3x + 2y = 8$",
       "sol": [
        {
         "w": "$2x = 8$",
         "r": "Subtract the second equation from the first. $2y - 2y = 0$.",
         "m": "M1"
        },
        {
         "w": "$x = 4$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "w": "$5(4) + 2y = 16$, so $y = -2$",
         "r": "Substitute, subtract $20$, then divide by $2$.",
         "m": "A1"
        }
       ],
       "ans": "$(4, -2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r3-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Multiply first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $3x + 4y = -2$ and $5x - 2y = 14$.",
       "sol": [
        {
         "h": "Method 1: Elimination"
        },
        {
         "w": "$10x - 4y = 28$",
         "r": "Multiply the second equation by $2$, so that the $y$-terms are opposites.",
         "m": "M1"
        },
        {
         "w": "$13x = 26$, so $x = 2$",
         "r": "Add this to the first equation, then divide by $13$.",
         "m": "A1"
        },
        {
         "w": "$3(2) + 4y = -2$",
         "r": "Substitute $x = 2$ into the first equation.",
         "m": "M1"
        },
        {
         "w": "$4y = -8$, so $y = -2$ and the solution is $(2, -2)$",
         "r": "Subtract $6$, then divide by $4$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Substitution"
        },
        {
         "w": "$2y = 5x - 14$",
         "r": "Isolate $2y$ in the second equation.",
         "m": "M1"
        },
        {
         "w": "$3x + 2(5x - 14) = -2$, so $13x = 26$ and $x = 2$",
         "r": "Write $4y$ as $2(2y)$ in the first equation, then solve.",
         "m": "A1"
        },
        {
         "w": "$2y = 5(2) - 14 = -4$",
         "r": "Substitute $x = 2$.",
         "m": "M1"
        },
        {
         "w": "$y = -2$, so $(2, -2)$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 6 -6 4 | grid | line -0.75,-0.5 | dash 2.5,-7 | pt 2,-2 e (2, −2)]]",
         "c": ""
        }
       ],
       "ans": "$(2, -2)$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $4x - 3y = 15$ and $6x + 5y = -6$.",
       "sol": [
        {
         "w": "$12x - 9y = 45$ and $12x + 10y = -12$",
         "r": "Multiply the first equation by $3$ and the second by $2$.",
         "m": "M1"
        },
        {
         "w": "$-19y = 57$, so $y = -3$",
         "r": "Subtract the second from the first: $-9y - 10y = -19y$ and $45 + 12 = 57$.",
         "m": "A1"
        },
        {
         "w": "$4x - 3(-3) = 15$",
         "r": "Substitute $y = -3$ into the first equation.",
         "m": "M1"
        },
        {
         "w": "$4x = 6$, so $x = \\dfrac{3}{2}$ and the solution is $\\left(\\dfrac{3}{2}, -3\\right)$",
         "r": "Subtract $9$, then divide by $4$.",
         "m": "A1"
        }
       ],
       "ans": "$\\left(\\dfrac{3}{2}, -3\\right)$"
      }
     ],
     "marks": 8
    },
    {
     "id": "r3-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Fractions and unknown constants",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{x}{2} + \\dfrac{y}{3} = 4$ and $\\dfrac{x}{4} - y = -5$.",
       "sol": [
        {
         "w": "$3x + 2y = 24$ and $x - 4y = -20$",
         "r": "Multiply the first equation by $6$ and the second by $4$.",
         "m": "M1"
        },
        {
         "w": "$6x + 4y = 48$",
         "r": "Multiply the new first equation by $2$.",
         "m": "M1"
        },
        {
         "w": "$7x = 28$, so $x = 4$",
         "r": "Add this to $x - 4y = -20$.",
         "m": "A1"
        },
        {
         "w": "$4 - 4y = -20$, so $y = 6$ and the solution is $(4, 6)$",
         "r": "Substitute $x = 4$ and solve.",
         "m": "A1"
        }
       ],
       "ans": "$(4, 6)$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "The system $ax + by = 4$ and $bx - ay = 7$ has the solution $(2, -1)$. Find $a$ and $b$.",
       "sol": [
        {
         "w": "$2a - b = 4$ and $2b + a = 7$",
         "r": "Put $x = 2$ and $y = -1$ into both equations.",
         "m": "M1"
        },
        {
         "w": "$4a - 2b = 8$",
         "r": "Multiply the first of these by $2$.",
         "m": "M1"
        },
        {
         "w": "$5a = 15$, so $a = 3$",
         "r": "Add this to $a + 2b = 7$.",
         "m": "A1"
        },
        {
         "w": "$b = 2(3) - 4 = 2$",
         "r": "Use $b = 2a - 4$.",
         "m": "A1"
        }
       ],
       "ans": "$a = 3$, $b = 2$"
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
   "title": "How many solutions?",
   "skills": "2.20, 2.21, 2.22",
   "topic": "Solving systems",
   "uses": [
    1,
    3
   ],
   "goal": "Recognize systems with one solution, no solution and infinitely many solutions, and name them correctly.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r3-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does it mean when a system is **inconsistent**?",
     "opts": [
      {
       "t": "It has infinitely many solutions",
       "fb": "This system is consistent and dependent.",
       "ok": false
      },
      {
       "t": "It has no solution",
       "fb": "The lines are parallel and never meet.",
       "ok": true
      },
      {
       "t": "Its equations are in different forms",
       "fb": "The form does not matter.",
       "ok": false
      },
      {
       "t": "It has exactly one solution",
       "fb": "This system is consistent and independent.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 5 -4 5 | grid | line 0.5,2 | dash 0.5,-1]]",
       "c": "Parallel lines have no point in common."
      },
      {
       "w": "Consistent: at least one solution",
       "r": "The equations can be true together."
      },
      {
       "w": "Inconsistent: no solution",
       "r": "No pair makes both equations true."
      },
      {
       "n": "Dependent means that both equations give the same line. Independent means that they give different lines."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p4-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Elimination gives $0 = 0$. What does this tell you about the system?",
     "opts": [
      {
       "t": "An error was made",
       "fb": "A true statement is a possible result.",
       "ok": false
      },
      {
       "t": "It has no solution",
       "fb": "This happens with a false statement, such as $0 = 5$.",
       "ok": false
      },
      {
       "t": "It has infinitely many solutions",
       "fb": "The two equations describe the same line.",
       "ok": true
      },
      {
       "t": "Its solution is $(0, 0)$",
       "fb": "$0 = 0$ gives no values for $x$ and $y$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 5 -4 5 | grid | line 0.5,1 | dots -2,0 0,1 2,2 4,3]]",
       "c": "Both equations give the same line, so every point on it is a solution."
      },
      {
       "w": "$0 = 0$ is always true",
       "r": "The second equation adds no new information."
      },
      {
       "w": "Same line: every point on it is a solution",
       "r": "The system is consistent and dependent."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which system has no solution?",
     "opts": [
      {
       "t": "$y = 4x + 1$ and $y = 1$",
       "fb": "They meet at $(0, 1)$.",
       "ok": false
      },
      {
       "t": "$y = 4x + 1$ and $2y = 8x + 2$",
       "fb": "These are the same line.",
       "ok": false
      },
      {
       "t": "$y = 4x + 1$ and $y = -4x + 1$",
       "fb": "They meet at $(0, 1)$.",
       "ok": false
      },
      {
       "t": "$y = 4x + 1$ and $y = 4x - 6$",
       "fb": "The slopes are equal and the intercepts are different.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 5 -8 8 | grid | line 4,1 | dash 4,-6]]",
       "c": ""
      },
      {
       "w": "Slopes: $4$ and $4$. Intercepts: $1$ and $-6$",
       "r": "Compare the slopes first, then the intercepts."
      },
      {
       "w": "Parallel lines, so no solution",
       "r": "$4x + 1 = 4x - 6$ gives $1 = -6$, which is false."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Compare the lines",
     "stem": "Say how many solutions each system has, without solving it.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$y = -2x + 5$ and $4x + 2y = 10$",
       "sol": [
        {
         "w": "$2y = -4x + 10$, so $y = -2x + 5$",
         "r": "Write the second equation in slope-intercept form.",
         "m": "M1"
        },
        {
         "w": "Infinitely many solutions",
         "r": "The two equations give the same line.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 6 -4 8 | grid | line -2,5]]",
         "c": "Both equations give this line."
        }
       ],
       "ans": "Infinitely many"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$3x - y = 2$ and $y = 3x + 8$",
       "sol": [
        {
         "w": "$y = 3x - 2$",
         "r": "Write the first equation in slope-intercept form.",
         "m": "M1"
        },
        {
         "w": "No solution",
         "r": "The slopes are equal and the intercepts, $-2$ and $8$, are different.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 5 -6 10 | grid | line 3,-2 | dash 3,8]]",
         "c": ""
        }
       ],
       "ans": "None"
      }
     ],
     "marks": 4
    },
    {
     "id": "r3-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve and classify",
     "stem": "Solve each system. Then say if it is consistent or inconsistent, and dependent or independent.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$6x - 9y = 12$ and $-4x + 6y = -8$",
       "sol": [
        {
         "w": "$12x - 18y = 24$ and $-12x + 18y = -24$",
         "r": "Multiply the first equation by $2$ and the second by $3$.",
         "m": "M1"
        },
        {
         "w": "$0 = 0$, so there are infinitely many solutions",
         "r": "Add the equations. The statement is always true.",
         "m": "A1"
        },
        {
         "w": "Consistent and dependent",
         "r": "Both equations are the line $2x - 3y = 4$.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 6 -4 4 | grid | line 0.667,-1.333]]",
         "c": "Both equations give this line."
        }
       ],
       "ans": "All points on $2x - 3y = 4$; consistent, dependent"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$5x + 10y = 4$ and $2x + 4y = 3$",
       "sol": [
        {
         "w": "$10x + 20y = 8$ and $10x + 20y = 15$",
         "r": "Multiply the first equation by $2$ and the second by $5$.",
         "m": "M1"
        },
        {
         "w": "$0 = -7$, so there is no solution",
         "r": "Subtract. The statement is false.",
         "m": "A1"
        },
        {
         "w": "Inconsistent and independent",
         "r": "The lines are parallel and different.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 4 -2 3 | grid | line -0.5,0.4 | dash -0.5,0.75]]",
         "c": ""
        }
       ],
       "ans": "No solution; inconsistent, independent"
      },
      {
       "label": "c",
       "marks": 4,
       "text": "$7x - 2y = 1$ and $3x + 4y = 15$",
       "sol": [
        {
         "w": "$14x - 4y = 2$",
         "r": "Multiply the first equation by $2$.",
         "m": "M1"
        },
        {
         "w": "$17x = 17$, so $x = 1$",
         "r": "Add this to the second equation.",
         "m": "A1"
        },
        {
         "w": "$3(1) + 4y = 15$, so $y = 3$",
         "r": "Substitute $x = 1$.",
         "m": "A1"
        },
        {
         "w": "$(1, 3)$; consistent and independent",
         "r": "There is exactly one solution, because the lines are different and cross.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 6 -2 7 | grid | line 3.5,-0.5 | dash -0.75,3.75 | pt 1,3 e (1, 3)]]",
         "c": ""
        }
       ],
       "ans": "$(1, 3)$; consistent, independent"
      }
     ],
     "marks": 10
    },
    {
     "id": "r3-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choose the constant",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For which value of $k$ does $2x + ky = 7$ and $6x - 15y = 4$ have no solution?",
       "sol": [
        {
         "w": "$6x + 3ky = 21$",
         "r": "Multiply the first equation by $3$, so that the $x$-terms match.",
         "m": "M1"
        },
        {
         "w": "$3k = -15$, so $k = -5$",
         "r": "Parallel lines need the $y$-terms to match too.",
         "m": "A1"
        },
        {
         "w": "$21 \\ne 4$, so the lines are different",
         "r": "This confirms that the system has no solution.",
         "m": "R1"
        },
        {
         "f": "[[plot -5 8 -5 4 | grid | line 0.4,-1.4 | dash 0.4,-0.2667]]",
         "c": "With k = −5 the lines are parallel."
        }
       ],
       "ans": "$k = -5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $p$ and $q$ if $px + 4y = 10$ and $3x + 2y = q$ have infinitely many solutions.",
       "sol": [
        {
         "w": "$6x + 4y = 2q$",
         "r": "Multiply the second equation by $2$, so that the $y$-terms match.",
         "m": "M1"
        },
        {
         "w": "$p = 6$",
         "r": "The $x$-terms must be equal.",
         "m": "A1"
        },
        {
         "w": "$2q = 10$, so $q = 5$",
         "r": "The constants must be equal.",
         "m": "A1"
        }
       ],
       "ans": "$p = 6$, $q = 5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Can a system of two linear equations have exactly two solutions? Explain.",
       "sol": [
        {
         "w": "Two different straight lines meet at most once",
         "r": "If two lines share two points, they are the same line.",
         "m": "M1"
        },
        {
         "w": "No: the number of solutions is $0$, $1$ or infinitely many",
         "r": "Two shared points would mean that every point is shared.",
         "m": "R1"
        }
       ],
       "ans": "No"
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
   "title": "Word problems with systems",
   "skills": "2.23",
   "topic": "Using systems",
   "uses": [
    2,
    3
   ],
   "goal": "Name two unknowns, write two equations, solve the system and answer in context.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r3-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "$5$ mangoes and $2$ papayas cost $190$ baht. $3$ mangoes and $4$ papayas cost $240$ baht. What do $m$ and $p$ stand for in $5m + 2p = 190$?",
     "opts": [
      {
       "t": "The number of mangoes and the number of papayas",
       "fb": "The numbers are already known: $5$ and $2$.",
       "ok": false
      },
      {
       "t": "The price of one mango and the price of one papaya",
       "fb": "Number of items times price gives baht.",
       "ok": true
      },
      {
       "t": "The total cost of the mangoes and the total cost of the papayas",
       "fb": "Then the equation would be $m + p = 190$.",
       "ok": false
      },
      {
       "t": "Mangoes and papayas",
       "fb": "A variable must stand for a number, so say which number.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5 \\text{ mangoes} \\times m \\text{ baht} + 2 \\text{ papayas} \\times p \\text{ baht} = 190$ baht",
       "r": "Check the units of each term."
      },
      {
       "w": "$m$ is the price of one mango, in baht",
       "r": "Always define a variable with a number and a unit."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A farm has $h$ hens and $c$ cows: $30$ animals with $84$ legs. Which system is correct?",
     "opts": [
      {
       "t": "$h + c = 30$ and $h + c = 84$",
       "fb": "Legs must be multiplied by the number on each animal.",
       "ok": false
      },
      {
       "t": "$h + c = 30$ and $2h + 4c = 84$",
       "fb": "Hens have $2$ legs and cows have $4$.",
       "ok": true
      },
      {
       "t": "$h + c = 30$ and $4h + 2c = 84$",
       "fb": "The numbers of legs are swapped.",
       "ok": false
      },
      {
       "t": "$h + c = 84$ and $2h + 4c = 30$",
       "fb": "The two totals are swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 45 0 35 | fn 30-x | fd 21-0.5x | pt 18,12 ne (18, 12) | xl hens h | yl cows c]]",
       "c": "The two lines meet at 18 hens and 12 cows."
      },
      {
       "w": "Animals: $h + c = 30$",
       "r": "Write one equation for each total."
      },
      {
       "w": "Legs: $2h + 4c = 84$",
       "r": "Multiply each number of animals by its legs."
      },
      {
       "w": "$c = 12$ and $h = 18$",
       "r": "Check: $18 + 12 = 30$ and $36 + 48 = 84$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A system about the number of adults and children on a boat gives $a = 14$ and $c = -3$. What does this tell you?",
     "opts": [
      {
       "t": "There are $14$ adults and no children",
       "fb": "The solution is a pair, so you cannot change one value.",
       "ok": false
      },
      {
       "t": "There is an error in the equations or the working, or the situation is impossible",
       "fb": "A number of children cannot be negative.",
       "ok": true
      },
      {
       "t": "There are $3$ children",
       "fb": "You cannot just remove the minus sign.",
       "ok": false
      },
      {
       "t": "$3$ children left the boat",
       "fb": "The equations do not say this.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$c \\ge 0$",
       "r": "A number of people is a whole number, and at least $0$."
      },
      {
       "w": "$-3 < 0$",
       "r": "The answer does not fit the situation, so check the equations first."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two prices",
     "stem": "$4$ coffees and $1$ cake cost $310$ baht. $2$ coffees and $3$ cakes cost $330$ baht.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Define two variables and write a system of equations.",
       "sol": [
        {
         "w": "Let $c$ be the price of a coffee and $k$ the price of a cake, in baht",
         "r": "Say what each letter means.",
         "m": "A1"
        },
        {
         "w": "$4c + k = 310$ and $2c + 3k = 330$",
         "r": "Write one equation for each order.",
         "m": "A1"
        }
       ],
       "ans": "$4c + k = 310$ and $2c + 3k = 330$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the price of each.",
       "sol": [
        {
         "h": "Method 1: Substitution"
        },
        {
         "w": "$k = 310 - 4c$, so $2c + 3(310 - 4c) = 330$",
         "r": "Solve the first equation for $k$ and substitute.",
         "m": "M1"
        },
        {
         "w": "$-10c = -600$, so $c = 60$",
         "r": "Expand to $930 - 10c = 330$, then solve.",
         "m": "A1"
        },
        {
         "w": "$k = 310 - 4(60) = 70$",
         "r": "Substitute back.",
         "m": "A1"
        },
        {
         "h": "Method 2: Elimination"
        },
        {
         "w": "$4c + 6k = 660$, so $5k = 350$",
         "r": "Double the second equation, then subtract the first.",
         "m": "M1"
        },
        {
         "w": "$k = 70$",
         "r": "Divide both sides by $5$.",
         "m": "A1"
        },
        {
         "w": "$4c + 70 = 310$, so $c = 60$",
         "r": "Substitute back.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 120 0 200 | fn 310-4x | fd 110-0.6667x | pt 60,70 ne (60, 70) | xl coffee (baht) | yl cake (baht)]]",
         "c": ""
        }
       ],
       "ans": "A coffee is $60$ baht and a cake is $70$ baht."
      }
     ],
     "marks": 5
    },
    {
     "id": "r3-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Ages and coins",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Som is $4$ years older than twice Tan's age. In $5$ years the sum of their ages will be $44$. Find their ages now.",
       "sol": [
        {
         "w": "$s = 2t + 4$",
         "r": "Let $s$ and $t$ be the ages of Som and Tan now.",
         "m": "A1"
        },
        {
         "w": "$(s + 5) + (t + 5) = 44$, so $s + t = 34$",
         "r": "In $5$ years **both** are $5$ years older.",
         "m": "M1"
        },
        {
         "w": "$2t + 4 + t = 34$, so $3t = 30$ and $t = 10$",
         "r": "Substitute the first equation into the second.",
         "m": "A1"
        },
        {
         "w": "$s = 2(10) + 4 = 24$",
         "r": "Check: $29 + 15 = 44$.",
         "m": "A1"
        }
       ],
       "ans": "Som is $24$ and Tan is $10$."
      },
      {
       "label": "b",
       "marks": 4,
       "text": "A box has $37$ coins. Some are $2$-baht coins and the rest are $10$-baht coins. The total value is $194$ baht. How many of each are there?",
       "sol": [
        {
         "w": "$a + b = 37$ and $2a + 10b = 194$",
         "r": "Let $a$ be the number of $2$-baht coins and $b$ the number of $10$-baht coins.",
         "m": "M1"
        },
        {
         "w": "$2a + 2b = 74$",
         "r": "Multiply the first equation by $2$.",
         "m": "M1"
        },
        {
         "w": "$8b = 120$, so $b = 15$",
         "r": "Subtract from the second equation.",
         "m": "A1"
        },
        {
         "w": "$a = 37 - 15 = 22$",
         "r": "Substitute back. Check: $44 + 150 = 194$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 45 0 45 | fn 37-x | fd 19.4-0.2x | pt 22,15 ne (22, 15) | xl 2-baht coins | yl 10-baht coins]]",
         "c": ""
        }
       ],
       "ans": "$22$ two-baht coins and $15$ ten-baht coins"
      }
     ],
     "marks": 8
    },
    {
     "id": "r3-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "With and against the current",
     "stem": "A boat goes $36$ km down a river in $2$ hours. The return trip takes $3$ hours. The boat's speed in still water is $b$ km/h, and the current is $c$ km/h.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a system of equations.",
       "sol": [
        {
         "w": "Down the river the speed is $b + c$, and up the river it is $b - c$",
         "r": "The current helps in one direction and slows the boat in the other.",
         "m": "M1"
        },
        {
         "w": "$2(b + c) = 36$",
         "r": "Distance is speed times time.",
         "m": "A1"
        },
        {
         "w": "$3(b - c) = 36$",
         "r": "Use the same distance for the return.",
         "m": "A1"
        }
       ],
       "ans": "$2(b + c) = 36$ and $3(b - c) = 36$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $b$ and $c$.",
       "sol": [
        {
         "w": "$b + c = 18$ and $b - c = 12$",
         "r": "Divide the equations by $2$ and by $3$.",
         "m": "M1"
        },
        {
         "w": "$2b = 30$, so $b = 15$",
         "r": "Add the equations.",
         "m": "A1"
        },
        {
         "w": "$c = 18 - 15 = 3$",
         "r": "Substitute back.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 25 0 25 | fn 18-x | fd x-12 | pt 15,3 e (15, 3) | xl boat speed b | yl current c]]",
         "c": ""
        }
       ],
       "ans": "$b = 15$ km/h, $c = 3$ km/h"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A chemist mixes a $20\\%$ salt solution with a $50\\%$ salt solution to make $60$ mL of a $30\\%$ solution. How much of each is used?",
       "sol": [
        {
         "w": "$x + y = 60$ and $0.2x + 0.5y = 0.3(60) = 18$",
         "r": "Let $x$ mL be the $20\\%$ solution and $y$ mL the $50\\%$ solution. Write one equation for the volume and one for the salt.",
         "m": "M1"
        },
        {
         "w": "$0.2(60 - y) + 0.5y = 18$, so $0.3y = 6$ and $y = 20$",
         "r": "Substitute $x = 60 - y$ and solve.",
         "m": "A1"
        },
        {
         "w": "$x = 60 - 20 = 40$",
         "r": "Substitute back.",
         "m": "A1"
        }
       ],
       "ans": "$40$ mL of the $20\\%$ solution and $20$ mL of the $50\\%$ solution"
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 6,
   "title": "Linear inequalities in two variables",
   "skills": "2.19",
   "topic": "Linear inequalities",
   "uses": [
    "r1.8",
    "r2.6"
   ],
   "goal": "Graph a boundary line and shade the side that makes the inequality true.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r3-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When is the boundary line of an inequality dashed?",
     "opts": [
      {
       "t": "When the slope is negative",
       "fb": "The slope does not matter.",
       "ok": false
      },
      {
       "t": "When you shade below the line",
       "fb": "The side does not matter.",
       "ok": false
      },
      {
       "t": "When the symbol is $\\le$ or $\\ge$",
       "fb": "Points on the line are solutions, so the line is solid.",
       "ok": false
      },
      {
       "t": "When the symbol is $<$ or $>$",
       "fb": "Points on the line are not solutions.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 6 -4 4 | grid | half 0.5,1 <]]",
       "c": "An example, y < ½x + 1. The points on the dashed line are not solutions."
      },
      {
       "w": "$y > 2x$ at $(1, 2)$: $\\; 2 > 2$ is false",
       "r": "A point on the line does not satisfy $<$ or $>$."
      },
      {
       "w": "Dashed line",
       "r": "It shows that the line is not included."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p6-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You have drawn the line $3x + 2y = 6$ for the inequality $3x + 2y < 6$. How do you decide which side to shade?",
     "opts": [
      {
       "t": "Test a point that is not on the line, such as $(0, 0)$",
       "fb": "$0 < 6$ is true, so shade the side with $(0, 0)$.",
       "ok": true
      },
      {
       "t": "Always shade below the line for $<$",
       "fb": "This works only when $y$ is alone on the left and has a positive coefficient.",
       "ok": false
      },
      {
       "t": "Shade the side with the $y$-intercept",
       "fb": "The $y$-intercept is on the line.",
       "ok": false
      },
      {
       "t": "Test a point on the line",
       "fb": "Every point on the line gives $6 = 6$, so it does not tell the sides apart.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 6 -3 6 | grid | half -1.5,3 < | pt 0,0 sw (0, 0)]]",
       "c": "(0, 0) makes 0 < 6 true, so the side with (0, 0) is shaded."
      },
      {
       "w": "$3(0) + 2(0) = 0$",
       "r": "Substitute $(0, 0)$, which is the easiest point to test."
      },
      {
       "w": "$0 < 6$ is true, so shade the side that contains $(0, 0)$",
       "r": "All points on one side give the same result."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student rewrites $x - 2y \\ge 4$ as $y \\ge \\dfrac{1}{2}x - 2$. What is wrong?",
     "opts": [
      {
       "t": "The $-2$ should be $+2$",
       "fb": "$4 \\div (-2) = -2$.",
       "ok": false
      },
      {
       "t": "The symbol must be reversed",
       "fb": "Both sides were divided by $-2$, so it becomes $\\le$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(0, 0)$ gives $0 \\ge 4$, which is false, but $0 \\ge -2$ is true.",
       "ok": false
      },
      {
       "t": "The slope should be $-\\dfrac{1}{2}$",
       "fb": "$-x \\div (-2) = \\tfrac12 x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -8 8 -6 6 | grid | half 0.5,-2 <= | pt 4,-2 s (4, −2)]]",
       "c": "For example, (4, −2) gives 4 + 4 = 8 ≥ 4, and it is below the line."
      },
      {
       "w": "$-2y \\ge -x + 4$",
       "r": "Subtract $x$ from both sides."
      },
      {
       "w": "$y \\le \\dfrac{1}{2}x - 2$",
       "r": "Divide by $-2$ and reverse the symbol."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Test and graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Is $(3, -1)$ a solution of $y < 2x - 7$?",
       "sol": [
        {
         "w": "$-1 < 2(3) - 7$",
         "r": "Substitute $x = 3$ and $y = -1$.",
         "m": "M1"
        },
        {
         "w": "$-1 < -1$ is false, so it is not a solution",
         "r": "The point is on the boundary line, which is not included.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 8 -7 4 | grid | half 2,-7 < | pt 3,-1 n (3, −1)]]",
         "c": "(3, −1) is on the dashed line."
        }
       ],
       "ans": "No"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Graph $y \\ge -x + 2$.",
       "sol": [
        {
         "w": "The boundary is $y = -x + 2$, drawn solid",
         "r": "$\\ge$ includes the line.",
         "m": "A1"
        },
        {
         "w": "Shade above the line",
         "r": "$y$ is greater than or equal to the value on the line. Test $(0, 0)$: $0 \\ge 2$ is false, so do not shade that side.",
         "m": "M1"
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | half -1,2 >=]]",
         "r": "Shade the whole side.",
         "m": "A1"
        }
       ],
       "ans": "Solid line $y = -x + 2$, shaded above"
      }
     ],
     "marks": 5
    },
    {
     "id": "r3-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Standard form and reading a graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Graph $4x - 3y > 12$.",
       "sol": [
        {
         "w": "$-3y > -4x + 12$",
         "r": "Subtract $4x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y < \\dfrac{4}{3}x - 4$",
         "r": "Divide by $-3$ and reverse the symbol.",
         "m": "A1"
        },
        {
         "w": "Dashed line through $(0, -4)$ and $(3, 0)$, shaded below",
         "r": "$<$ does not include the line.",
         "m": "A1"
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | half 1.3333,-4 <]]",
         "r": "Test $(0, 0)$ in the original: $0 > 12$ is false, so do not shade that side.",
         "m": "A1"
        }
       ],
       "ans": "Dashed line $y = \\dfrac{4}{3}x - 4$, shaded below"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the inequality for this graph.\n\n[[plot -8 8 -6 6 | grid | half 0.5,1 <=]]",
       "sol": [
        {
         "w": "The line passes through $(0, 1)$ and $(2, 2)$: $\\; y = \\dfrac{1}{2}x + 1$",
         "r": "Find the equation of the boundary first.",
         "m": "A1"
        },
        {
         "w": "The line is solid and the shading is below",
         "r": "So the symbol is $\\le$.",
         "m": "M1"
        },
        {
         "w": "$y \\le \\dfrac{1}{2}x + 1$",
         "r": "Check $(0, 0)$, which is shaded: $0 \\le 1$ is true.",
         "m": "A1"
        }
       ],
       "ans": "$y \\le \\dfrac{1}{2}x + 1$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r3-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A phone budget",
     "stem": "A student has at most $300$ minutes a week for sports and music. Let $s$ and $m$ be the minutes for each.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write an inequality, and say what other limits $s$ and $m$ have.",
       "sol": [
        {
         "w": "$s + m \\le 300$",
         "r": "\"At most\" gives $\\le$.",
         "m": "A1"
        },
        {
         "w": "$s \\ge 0$ and $m \\ge 0$",
         "r": "Times cannot be negative.",
         "m": "A1"
        }
       ],
       "ans": "$s + m \\le 300$, with $s \\ge 0$ and $m \\ge 0$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Is $(s, m) = (180, 130)$ possible?",
       "sol": [
        {
         "w": "$180 + 130 = 310$",
         "r": "Substitute both values.",
         "m": "M1"
        },
        {
         "w": "$310 > 300$, so it is not possible",
         "r": "The total is more than the limit.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 350 0 350 | half -1,300 <= | pt 180,130 ne (180, 130) | xl sports s | yl music m]]",
         "c": ""
        }
       ],
       "ans": "No"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The point $(2, k)$ is a solution of $3x - 2y \\le 10$. Find the possible values of $k$.",
       "sol": [
        {
         "w": "$3(2) - 2k \\le 10$",
         "r": "Substitute $x = 2$ and $y = k$.",
         "m": "M1"
        },
        {
         "w": "$-2k \\le 4$",
         "r": "Subtract $6$ from both sides.",
         "m": "A1"
        },
        {
         "w": "$k \\ge -2$",
         "r": "Divide by $-2$ and reverse the symbol.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | half 1.5,-5 >= | va 2 | pt 2,-2 e (2, −2)]]",
         "c": "On the line x = 2, the shaded part starts at y = −2."
        }
       ],
       "ans": "$k \\ge -2$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 7,
   "title": "Systems of linear inequalities",
   "skills": "2.23, 2.24, 2.25",
   "topic": "Linear inequalities",
   "uses": [
    5,
    6
   ],
   "goal": "Find the region where all the inequalities are true, and write a system from a graph or a situation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r3-p7-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the solution of a system of linear inequalities?",
     "opts": [
      {
       "t": "All the shaded parts together",
       "fb": "Points in only one shaded side fail the other inequality.",
       "ok": false
      },
      {
       "t": "The region where all the shaded sides overlap",
       "fb": "Every point there makes every inequality true.",
       "ok": true
      },
      {
       "t": "The part with no shading",
       "fb": "These points make every inequality false.",
       "ok": false
      },
      {
       "t": "The point where the boundary lines cross",
       "fb": "This is only one corner, and it may not even be included.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -8 8 -6 6 | grid | half 0.5,1 <= | half -1,0 >=]]",
       "c": "An example. The solution is the darkest region."
      },
      {
       "w": "A solution must make **every** inequality true",
       "r": "This is an AND."
      },
      {
       "w": "The overlap of the shaded sides",
       "r": "On a graph, look for the darkest region."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which point is a solution of $y > x - 2$ and $y \\le 3$?",
     "opts": [
      {
       "t": "$(5, 3)$",
       "fb": "$3 > 3$ is false.",
       "ok": false
      },
      {
       "t": "$(4, 1)$",
       "fb": "$1 > 2$ is false.",
       "ok": false
      },
      {
       "t": "$(1, 2)$",
       "fb": "$2 > -1$ and $2 \\le 3$ are both true.",
       "ok": true
      },
      {
       "t": "$(0, 4)$",
       "fb": "$4 \\le 3$ is false.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 7 -4 6 | grid | half 1,-2 > | half 0,3 <= | pt 1,2 n (1, 2) | pt 5,3 se (5, 3) | pt 0,4 n (0, 4) | pt 4,1 e (4, 1)]]",
       "c": "Only (1, 2) is in the darkest region."
      },
      {
       "w": "$(1, 2)$: $\\; 2 > 1 - 2 = -1$ is true",
       "r": "Test the first inequality."
      },
      {
       "w": "$2 \\le 3$ is true",
       "r": "Test the second. Both must be true."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The system $y > 2x + 3$ and $y < 2x - 1$ is graphed. What is its solution?",
     "opts": [
      {
       "t": "The strip between the lines",
       "fb": "Points there are below the upper line and above the lower one, which is the opposite.",
       "ok": false
      },
      {
       "t": "All points",
       "fb": "A point between the lines fails both inequalities.",
       "ok": false
      },
      {
       "t": "The point where the lines cross",
       "fb": "Lines with slope $2$ and different intercepts never cross.",
       "ok": false
      },
      {
       "t": "No solution",
       "fb": "The lines are parallel, and the shaded sides point away from each other.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -6 7 | grid | half 2,3 > | half 2,-1 <]]",
       "c": "The shaded regions never overlap."
      },
      {
       "w": "$y$ must be above $2x + 3$ and below $2x - 1$",
       "r": "But $2x + 3$ is always greater than $2x - 1$."
      },
      {
       "w": "No solution",
       "r": "The two shaded regions do not overlap."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph the overlap",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Graph the system $y \\ge x - 3$ and $y < -2x + 3$.",
       "sol": [
        {
         "w": "Solid line $y = x - 3$, shaded above",
         "r": "$\\ge$ includes the line.",
         "m": "A1"
        },
        {
         "w": "Dashed line $y = -2x + 3$, shaded below",
         "r": "$<$ does not include the line.",
         "m": "A1"
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | half 1,-3 >= | half -2,3 <]]",
         "r": "The solution is the darker region, where the two shadings overlap.",
         "m": "A1"
        }
       ],
       "ans": "The region on the left, above $y = x - 3$ and below $y = -2x + 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Are $(0, 0)$ and $(2, -1)$ solutions?",
       "sol": [
        {
         "w": "$(0, 0)$: $\\; 0 \\ge -3$ and $0 < 3$ are both true, so yes",
         "r": "Test both inequalities.",
         "m": "A1"
        },
        {
         "w": "$(2, -1)$: $\\; -1 \\ge -1$ is true, but $-1 < -1$ is false, so no",
         "r": "This point is on the dashed line.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | half 1,-3 >= | half -2,3 < | pt 0,0 nw (0, 0) | pt 2,-1 e (2, −1)]]",
         "c": "(2, −1) is where the two boundary lines meet, and the dashed line is not included."
        }
       ],
       "ans": "$(0, 0)$ is, $(2, -1)$ is not"
      }
     ],
     "marks": 5
    },
    {
     "id": "r3-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write the system",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write the system of inequalities for this graph. The solution is the darker region.\n\n[[plot -8 8 -6 6 | grid | half -0.5,2 <= | halfx -3 >]]",
       "sol": [
        {
         "w": "The slanted line passes through $(0, 2)$ and $(4, 0)$: $\\; y = -\\dfrac{1}{2}x + 2$",
         "r": "Find the equation of the first boundary.",
         "m": "M1"
        },
        {
         "w": "$y \\le -\\dfrac{1}{2}x + 2$",
         "r": "The line is solid and the shading is below it.",
         "m": "A1"
        },
        {
         "w": "The vertical line is $x = -3$",
         "r": "Every point on it has $x = -3$.",
         "m": "M1"
        },
        {
         "w": "$x > -3$",
         "r": "The line is dashed and the shading is to the right.",
         "m": "A1"
        }
       ],
       "ans": "$y \\le -\\dfrac{1}{2}x + 2$ and $x > -3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the point where the boundary lines meet. Is it a solution?",
       "sol": [
        {
         "w": "$y = -\\dfrac{1}{2}(-3) + 2 = \\dfrac{7}{2}$",
         "r": "Put $x = -3$ into the first boundary.",
         "m": "M1"
        },
        {
         "w": "The lines meet at $\\left(-3, \\dfrac{7}{2}\\right)$",
         "r": "Write both coordinates.",
         "m": "A1"
        },
        {
         "w": "It is not a solution",
         "r": "$x > -3$ does not include $x = -3$.",
         "m": "R1"
        }
       ],
       "ans": "$\\left(-3, \\dfrac{7}{2}\\right)$; no"
      }
     ],
     "marks": 7
    },
    {
     "id": "r3-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A bake sale",
     "stem": "A class bakes $c$ cakes and $b$ trays of brownies. A cake takes $2$ hours and a tray of brownies takes $1$ hour. The class has at most $14$ hours. They need at least $9$ items in total.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write a system of inequalities.",
       "sol": [
        {
         "w": "$2c + b \\le 14$",
         "r": "The total time is at most $14$ hours.",
         "m": "A1"
        },
        {
         "w": "$c + b \\ge 9$",
         "r": "The number of items is at least $9$.",
         "m": "A1"
        },
        {
         "w": "$c \\ge 0$ and $b \\ge 0$",
         "r": "The numbers cannot be negative.",
         "m": "A1"
        }
       ],
       "ans": "$2c + b \\le 14$, $c + b \\ge 9$, $c \\ge 0$, $b \\ge 0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest number of cakes they can bake.",
       "sol": [
        {
         "w": "$2c + b = 14$ and $c + b = 9$",
         "r": "The greatest $c$ is where the two boundary lines meet.",
         "m": "M1"
        },
        {
         "w": "$c = 5$ and $b = 4$",
         "r": "Subtract the second equation from the first.",
         "m": "A1"
        },
        {
         "w": "$5$ cakes: with $c = 6$, $b \\le 2$ but $b \\ge 3$, which is impossible",
         "r": "Check that one more cake does not work.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 10 0 16 | half -2,14 <= | half -1,9 >= | pt 5,4 ne (5, 4) | xl cakes c | yl trays b]]",
         "c": "The darkest region ends at (5, 4)."
        }
       ],
       "ans": "$5$ cakes"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A cake earns $300$ baht and a tray earns $200$ baht. Compare the money from $(c, b) = (5, 4)$ and $(0, 14)$. Are both possible?",
       "sol": [
        {
         "w": "$2(5) + 4 = 14$ and $5 + 4 = 9$; $\\; 2(0) + 14 = 14$ and $0 + 14 = 14 \\ge 9$: both are possible",
         "r": "Test each pair in the system.",
         "m": "A1"
        },
        {
         "w": "$300(5) + 200(4) = 2300$ and $300(0) + 200(14) = 2800$",
         "r": "Work out the money for each.",
         "m": "A1"
        },
        {
         "w": "$14$ trays of brownies earn $500$ baht more",
         "r": "Subtract.",
         "m": "A1"
        }
       ],
       "ans": "Both are possible. $(0, 14)$ earns $2800$ baht, which is $500$ baht more."
      }
     ],
     "marks": 9
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "r3-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The lines $y = x + 4$ and $y = -x + 2$ are graphed. Which point do they share?",
   "opts": [
    {
     "t": "$(3, -1)$",
     "fb": "This is on the second line only.",
     "ok": false
    },
    {
     "t": "$(-1, 3)$",
     "fb": "$-1 + 4 = 3$ and $-(-1) + 2 = 3$.",
     "ok": true
    },
    {
     "t": "$(0, 3)$",
     "fb": "This is halfway between the $y$-intercepts, but on neither line.",
     "ok": false
    },
    {
     "t": "$(1, 5)$",
     "fb": "This is on the first line only.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -6 4 -2 7 | grid | line 1,4 | dash -1,2 | pt -1,3 n (−1, 3)]]",
     "c": ""
    },
    {
     "w": "$x + 4 = -x + 2$",
     "r": "At the shared point the heights are equal."
    },
    {
     "w": "$2x = -2$, so $x = -1$ and $y = 3$",
     "r": "Add $x$, subtract $4$, then divide by $2$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r3-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which substitution is correct for $x = 5 - 2y$ and $3x + y = 0$?",
   "opts": [
    {
     "t": "$3(5 - 2y) + x = 0$",
     "fb": "Replace $x$, and leave $y$ as it is.",
     "ok": false
    },
    {
     "t": "$5 - 2y + y = 0$",
     "fb": "The $3$ is missing.",
     "ok": false
    },
    {
     "t": "$3(5 - 2y) + y = 0$",
     "fb": "The whole expression for $x$ goes in a bracket.",
     "ok": true
    },
    {
     "t": "$15 - 2y + y = 0$",
     "fb": "The $3$ must multiply both terms.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$3(5 - 2y) + y = 0$",
     "r": "Put $5 - 2y$ in place of $x$."
    },
    {
     "w": "$15 - 5y = 0$, so $y = 3$ and $x = -1$",
     "r": "Expand, solve, then substitute back."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r3-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student subtracts $2x - 5y = 4$ from $2x + y = 10$ and gets $-4y = 6$. What is wrong?",
   "opts": [
    {
     "t": "The $x$-terms do not cancel",
     "fb": "$2x - 2x = 0$.",
     "ok": false
    },
    {
     "t": "$10 - 4$ is not $6$",
     "fb": "The right side is correct.",
     "ok": false
    },
    {
     "t": "They should have added the equations",
     "fb": "Adding gives $4x - 4y = 14$, which removes nothing.",
     "ok": false
    },
    {
     "t": "$y - (-5y)$ is $6y$",
     "fb": "Subtracting a negative term adds it, so $6y = 6$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$(2x + y) - (2x - 5y) = 10 - 4$",
     "r": "Use brackets when you subtract an equation."
    },
    {
     "w": "$y + 5y = 6$, so $y = 1$",
     "r": "$-(-5y) = +5y$."
    },
    {
     "w": "$2x + 1 = 10$, so $x = \\dfrac{9}{2}$",
     "r": "Substitute back."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r3-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which description fits two lines with different slopes?",
   "opts": [
    {
     "t": "It depends on the $y$-intercepts",
     "fb": "Intercepts matter only when the slopes are equal.",
     "ok": false
    },
    {
     "t": "No solution: inconsistent",
     "fb": "This needs equal slopes and different intercepts.",
     "ok": false
    },
    {
     "t": "One solution: consistent and independent",
     "fb": "Lines with different slopes always cross once.",
     "ok": true
    },
    {
     "t": "Infinitely many solutions: dependent",
     "fb": "This needs the same line twice.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 6 -3 6 | grid | line 1,1 | dash -0.5,3 | pt 1.333,2.333 e one solution]]",
     "c": ""
    },
    {
     "w": "Different slopes mean that the lines are not parallel",
     "r": "So they cross at exactly one point."
    },
    {
     "w": "Consistent and independent",
     "r": "There is a solution, and the lines are different."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r3-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "A rope of $50$ m is cut into two pieces. One piece is $8$ m longer than the other. Which system is correct?",
   "opts": [
    {
     "t": "$x + y = 50$ and $x = 8y$",
     "fb": "\"$8$ m longer\" is an addition.",
     "ok": false
    },
    {
     "t": "$x - y = 50$ and $x + y = 8$",
     "fb": "The sum and the difference are swapped.",
     "ok": false
    },
    {
     "t": "$x + y = 50$ and $x = y + 8$",
     "fb": "The pieces add to $50$, and $x$ is the longer one.",
     "ok": true
    },
    {
     "t": "$x + y = 58$ and $x = y$",
     "fb": "The pieces are not equal.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Sum: $x + y = 50$",
     "r": "The two pieces make the whole rope."
    },
    {
     "w": "Difference: $x = y + 8$",
     "r": "Start with the shorter piece and add $8$."
    },
    {
     "w": "$y = 21$ and $x = 29$",
     "r": "Substitute: $2y + 8 = 50$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r3-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has this graph?\n\n[[plot -8 8 -6 6 | grid | half 2,-1 >]]",
   "opts": [
    {
     "t": "$y > -x + 2$",
     "fb": "The slope is $2$ and the $y$-intercept is $-1$.",
     "ok": false
    },
    {
     "t": "$y > 2x - 1$",
     "fb": "The line is dashed and the shading is above.",
     "ok": true
    },
    {
     "t": "$y \\ge 2x - 1$",
     "fb": "This needs a solid line.",
     "ok": false
    },
    {
     "t": "$y < 2x - 1$",
     "fb": "This shades below the line.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Boundary: $y = 2x - 1$",
     "r": "Read the $y$-intercept, $-1$, and the slope, $2$."
    },
    {
     "w": "$(0, 0)$ is shaded: $0 > -1$ is true",
     "r": "Test a point to check the symbol."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r3-s-m7",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which system describes \"$x$ and $y$ are positive and their sum is less than $10$\"?",
   "opts": [
    {
     "t": "$x > 0$, $y > 0$ and $x + y \\le 10$",
     "fb": "\"Less than\" does not include $10$.",
     "ok": false
    },
    {
     "t": "$x \\ge 0$, $y \\ge 0$ and $x + y < 10$",
     "fb": "Zero is not positive.",
     "ok": false
    },
    {
     "t": "$x > 0$, $y > 0$ and $x + y < 10$",
     "fb": "Each condition is one inequality.",
     "ok": true
    },
    {
     "t": "$xy > 0$ and $x + y < 10$",
     "fb": "$xy > 0$ also allows two negative numbers.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -3 12 -3 12 | grid | tri 0,0 10,0 0,10 | dash -1,10]]",
     "c": "The region is inside the triangle. Its edges are not included."
    },
    {
     "w": "Positive: $x > 0$ and $y > 0$",
     "r": "Translate one condition at a time."
    },
    {
     "w": "Sum less than $10$: $x + y < 10$",
     "r": "All three must be true together."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r3-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Graph a system",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve by graphing: $x - y = -3$ and $x + 3y = -3$.",
     "sol": [
      {
       "w": "$y = x + 3$",
       "r": "Write the first equation in slope-intercept form.",
       "m": "A1"
      },
      {
       "w": "$y = -\\dfrac{1}{3}x - 1$",
       "r": "Do the same with the second.",
       "m": "A1"
      },
      {
       "w": "[[plot -7 5 -4 6 | grid | line 1,3 | dash -0.333,-1 | pt -3,0 n (−3, 0)]]",
       "r": "Draw both lines.",
       "m": "M1"
      },
      {
       "w": "$(-3, 0)$",
       "r": "Check: $-3 - 0 = -3$ and $-3 + 0 = -3$.",
       "m": "A1"
      }
     ],
     "ans": "$(-3, 0)$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r3-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Substitute",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $5x + y = -4$ and $3x - 2y = -18$ by substitution.",
     "sol": [
      {
       "w": "$y = -5x - 4$",
       "r": "Solve the first equation for $y$.",
       "m": "M1"
      },
      {
       "w": "$3x - 2(-5x - 4) = -18$",
       "r": "Substitute into the second equation, with brackets.",
       "m": "M1"
      },
      {
       "w": "$13x + 8 = -18$, so $x = -2$",
       "r": "Expand, subtract $8$, then divide by $13$.",
       "m": "A1"
      },
      {
       "w": "$y = -5(-2) - 4 = 6$, so $(-2, 6)$",
       "r": "Substitute back.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 3 -5 10 | grid | line -5,-4 | dash 1.5,9 | pt -2,6 e (−2, 6)]]",
       "c": ""
      }
     ],
     "ans": "$(-2, 6)$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r3-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Eliminate",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2x + 3y = 9$ and $5x + 4y = 5$ by elimination.",
     "sol": [
      {
       "w": "$8x + 12y = 36$ and $15x + 12y = 15$",
       "r": "Multiply the first equation by $4$ and the second by $3$.",
       "m": "M1"
      },
      {
       "w": "$7x = -21$, so $x = -3$",
       "r": "Subtract the first from the second, then divide by $7$.",
       "m": "A1"
      },
      {
       "w": "$2(-3) + 3y = 9$",
       "r": "Substitute $x = -3$ into the first equation.",
       "m": "M1"
      },
      {
       "w": "$3y = 15$, so $y = 5$ and the solution is $(-3, 5)$",
       "r": "Add $6$, then divide by $3$.",
       "m": "A1"
      },
      {
       "f": "[[plot -7 5 -3 9 | grid | line -0.667,3 | dash -1.25,1.25 | pt -3,5 ne (−3, 5)]]",
       "c": ""
      }
     ],
     "ans": "$(-3, 5)$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r3-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Classify",
   "stem": "Say how many solutions each system has, and if it is consistent.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$y = \\dfrac{2}{3}x - 1$ and $2x - 3y = 6$",
     "sol": [
      {
       "w": "$-3y = -2x + 6$, so $y = \\dfrac{2}{3}x - 2$",
       "r": "Write the second equation in slope-intercept form.",
       "m": "M1"
      },
      {
       "w": "No solution; inconsistent",
       "r": "Equal slopes and different intercepts give parallel lines.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 6 -5 4 | grid | line 0.667,-1 | dash 0.6667,-2]]",
       "c": ""
      }
     ],
     "ans": "No solution, inconsistent"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$x + 5y = 4$ and $-3x - 15y = -12$",
     "sol": [
      {
       "w": "$-3(x + 5y) = -3(4)$ gives $-3x - 15y = -12$",
       "r": "The second equation is $-3$ times the first.",
       "m": "M1"
      },
      {
       "w": "Infinitely many solutions; consistent",
       "r": "Both equations give the same line.",
       "m": "A1"
      }
     ],
     "ans": "Infinitely many, consistent"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r3-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Theater seats",
   "stem": "A theater has $420$ seats. A seat at the front costs $250$ baht and a seat at the back costs $150$ baht. A full theater earns $77\\,000$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system of equations.",
     "sol": [
      {
       "w": "$f + b = 420$",
       "r": "Let $f$ and $b$ be the numbers of front and back seats.",
       "m": "A1"
      },
      {
       "w": "$250f + 150b = 77\\,000$",
       "r": "Multiply each number of seats by its price.",
       "m": "A1"
      }
     ],
     "ans": "$f + b = 420$ and $250f + 150b = 77\\,000$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many seats of each kind are there?",
     "sol": [
      {
       "w": "$150f + 150b = 63\\,000$",
       "r": "Multiply the first equation by $150$.",
       "m": "M1"
      },
      {
       "w": "$100f = 14\\,000$, so $f = 140$",
       "r": "Subtract this from the second equation.",
       "m": "A1"
      },
      {
       "w": "$b = 420 - 140 = 280$",
       "r": "Substitute back.",
       "m": "A1"
      }
     ],
     "ans": "$140$ front seats and $280$ back seats"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r3-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Shade the side",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Graph $2x + 5y \\le 10$.",
     "sol": [
      {
       "w": "$(5, 0)$ and $(0, 2)$",
       "r": "Find the intercepts of the boundary, $2x + 5y = 10$.",
       "m": "M1"
      },
      {
       "w": "Solid line",
       "r": "$\\le$ includes the line.",
       "m": "A1"
      },
      {
       "w": "$2(0) + 5(0) = 0 \\le 10$ is true, so shade the side with $(0, 0)$",
       "r": "Test a point.",
       "m": "M1"
      },
      {
       "w": "[[plot -4 8 -3 5 | grid | half -0.4,2 <= | pt 5,0 ne (5, 0) | pt 0,2 ne (0, 2)]]",
       "r": "Shade the whole side.",
       "m": "A1"
      }
     ],
     "ans": "Solid line through $(5, 0)$ and $(0, 2)$, shaded below"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r3-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Find the region",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Graph the system $y < x + 2$ and $y \\ge -\\dfrac{1}{4}x - 3$.",
     "sol": [
      {
       "w": "Dashed line $y = x + 2$, shaded below",
       "r": "$<$ does not include the line.",
       "m": "A1"
      },
      {
       "w": "Solid line $y = -\\dfrac{1}{4}x - 3$, shaded above",
       "r": "$\\ge$ includes the line.",
       "m": "A1"
      },
      {
       "w": "[[plot -8 8 -6 6 | grid | half 1,2 < | half -0.25,-3 >=]]",
       "r": "The darker region is the solution.",
       "m": "A1"
      }
     ],
     "ans": "The region on the right, below $y = x + 2$ and on or above $y = -\\dfrac{1}{4}x - 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that $(-4, -2)$ is the point where the lines meet, and say if it is a solution.",
     "sol": [
      {
       "w": "$-4 + 2 = -2$ and $-\\dfrac{1}{4}(-4) - 3 = -2$",
       "r": "Substitute $x = -4$ into both boundaries.",
       "m": "M1"
      },
      {
       "w": "It is not a solution, because $-2 < -2$ is false",
       "r": "The point is on the dashed line.",
       "m": "R1"
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | half 1,2 < | half -0.25,-3 >= | pt -4,-2 w (−4, −2)]]",
       "c": ""
      }
     ],
     "ans": "The lines meet there, but it is not a solution."
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r3-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Two gyms",
   "stem": "Gym A costs $500$ baht to join and $900$ baht a month. Gym B costs $1700$ baht to join and $700$ baht a month.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the total cost, $y$, of each gym after $x$ months.",
     "sol": [
      {
       "w": "$y = 900x + 500$",
       "r": "The monthly cost is the slope and the joining fee is the intercept.",
       "m": "A1"
      },
      {
       "w": "$y = 700x + 1700$",
       "r": "Do the same for Gym B.",
       "m": "A1"
      }
     ],
     "ans": "$y = 900x + 500$ and $y = 700x + 1700$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "When is the total cost the same, and what is it?",
     "sol": [
      {
       "w": "$900x + 500 = 700x + 1700$",
       "r": "Both expressions equal $y$.",
       "m": "M1"
      },
      {
       "w": "$200x = 1200$, so $x = 6$ months",
       "r": "Subtract $700x$ and $500$, then divide by $200$.",
       "m": "A1"
      },
      {
       "w": "$y = 900(6) + 500 = 5900$ baht",
       "r": "Substitute back.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 0 10000 | fn 900x+500 | fd 700x+1700 | pt 6,5900 nw (6, 5900) | xl months | yl total cost (baht)]]",
       "c": "Gym A is the solid line and Gym B is the dashed line."
      }
     ],
     "ans": "After $6$ months, at $5900$ baht"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Which gym is cheaper for one year? Give the difference.",
     "sol": [
      {
       "w": "$A = 900(12) + 500 = 11\\,300$ and $B = 700(12) + 1700 = 10\\,100$",
       "r": "Substitute $x = 12$.",
       "m": "M1"
      },
      {
       "w": "Gym B, by $1200$ baht",
       "r": "Subtract.",
       "m": "A1"
      }
     ],
     "ans": "Gym B, by $1200$ baht"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Gym B changes its monthly price to $p$ baht, and now the total costs are never equal, even over many months. Find $p$ and explain.",
     "sol": [
      {
       "w": "$900x + 500 = px + 1700$ has no solution",
       "r": "The two lines must be parallel.",
       "m": "M1"
      },
      {
       "w": "$p = 900$",
       "r": "Parallel lines have equal slopes.",
       "m": "A1"
      },
      {
       "w": "Gym B is then always $1200$ baht more",
       "r": "The slopes are equal and the intercepts, $500$ and $1700$, are different.",
       "m": "R1"
      },
      {
       "n": "A price above $900$ also gives no meeting point for $x \\ge 0$, because Gym B would start higher and rise faster."
      }
     ],
     "ans": "$p = 900$ (or any higher price)"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    2,
    4,
    5
   ],
   "calc": true
  },
  {
   "id": "r3-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle of solutions",
   "stem": "A region is given by $x \\ge -2$, $y \\ge x - 1$ and $x + 2y \\le 10$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find where $x = -2$ meets each of the other two boundary lines.",
     "sol": [
      {
       "w": "$y = -2 - 1 = -3$, so $(-2, -3)$",
       "r": "Put $x = -2$ into $y = x - 1$.",
       "m": "A1"
      },
      {
       "w": "$-2 + 2y = 10$, so $y = 6$ and the point is $(-2, 6)$",
       "r": "Put $x = -2$ into $x + 2y = 10$.",
       "m": "A1"
      }
     ],
     "ans": "$(-2, -3)$ and $(-2, 6)$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find where $y = x - 1$ and $x + 2y = 10$ meet.",
     "sol": [
      {
       "w": "$x + 2(x - 1) = 10$",
       "r": "Substitute for $y$.",
       "m": "M1"
      },
      {
       "w": "$3x = 12$, so $x = 4$",
       "r": "Expand, add $2$, then divide by $3$.",
       "m": "A1"
      },
      {
       "w": "$y = 4 - 1 = 3$, so $(4, 3)$",
       "r": "Substitute back.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 8 -5 8 | grid | tri -2,-3 4,3 -2,6 | vl -2 | line 1,-1 | line -0.5,5 | pt -2,-3 e (−2, −3) | pt -2,6 ne (−2, 6) | pt 4,3 e (4, 3)]]",
       "c": ""
      }
     ],
     "ans": "$(4, 3)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Is $(1, 5)$ in the region?",
     "sol": [
      {
       "w": "$1 \\ge -2$ and $5 \\ge 0$ are true, but $1 + 2(5) = 11$",
       "r": "Test each inequality.",
       "m": "M1"
      },
      {
       "w": "$11 \\le 10$ is false, so it is not in the region",
       "r": "All three must be true.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 8 -5 8 | grid | tri -2,-3 4,3 -2,6 | vl -2 | line 1,-1 | line -0.5,5 | pt 1,5 ne (1, 5)]]",
       "c": ""
      }
     ],
     "ans": "No"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Find the area of the region.",
     "sol": [
      {
       "w": "Base: $6 - (-3) = 9$, along $x = -2$",
       "r": "The region is a triangle. Two corners are on the vertical line.",
       "m": "M1"
      },
      {
       "w": "Height: $4 - (-2) = 6$",
       "r": "Measure across from the line $x = -2$ to the third corner.",
       "m": "A1"
      },
      {
       "w": "Area $= \\dfrac{1}{2}(9)(6) = 27$ square units",
       "r": "Use $A = \\tfrac12 bh$.",
       "m": "A1"
      }
     ],
     "ans": "$27$ square units"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    6,
    7
   ],
   "calc": true
  }
 ]
};
