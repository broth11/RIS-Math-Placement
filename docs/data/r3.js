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
       "ok": false,
       "y": "Took a shared slope for a shared point, but equal slopes mean parallel or identical lines."
      },
      {
       "t": "An ordered pair that makes both equations true",
       "fb": "On a graph, it is a point on both lines.",
       "ok": true
      },
      {
       "t": "The two $y$-intercepts",
       "fb": "These are where each line crosses the $y$-axis.",
       "ok": false,
       "y": "Mixed up the crossing of two lines with where each line crosses the $y$-axis."
      },
      {
       "t": "Any point on one of the lines",
       "fb": "It must be on both lines.",
       "ok": false,
       "y": "Accepted a point that satisfies only one of the two equations."
      }
     ],
     "sol": [
      {
       "p": "Think about what a point must do to belong to both lines at once."
      },
      {
       "f": "[[plot -2 7 -2 6 | grid | fn -1*x+5 | fd 1*x-1 | pt 3,2 e (3, 2)]]",
       "c": "The solution is the point on both lines."
      },
      {
       "w": "$x + y = 5$ and $x - y = 1$: try $(3, 2)$",
       "r": "Test one pair in both equations."
      },
      {
       "w": "$3 + 2 = 5$ and $3 - 2 = 1$",
       "r": "Both are true, so $(3, 2)$ is a solution of this system.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "the pair $(3, 2)$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "Compare $(4, 1)$: $4 + 1 = 5$ is true, but $4 - 1 = 3$, not $1$, so it is not a solution."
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
       "ok": false,
       "y": "Treated the two coordinates of one point as two separate solutions."
      },
      {
       "t": "Both lines cross the $y$-axis at $5$",
       "fb": "The point has $x = -2$, so it is not on the $y$-axis.",
       "ok": false,
       "y": "Read the $y$-coordinate of the meeting point as a $y$-intercept."
      },
      {
       "t": "$x = -2$ and $y = 5$ make both equations true",
       "fb": "The point is on both lines.",
       "ok": true
      },
      {
       "t": "Both lines have slope $-\\tfrac52$",
       "fb": "The meeting point does not give the slopes.",
       "ok": false,
       "y": "Thought that one shared point fixes both slopes."
      }
     ],
     "sol": [
      {
       "p": "A meeting point lies on both lines, so turn its two coordinates into a statement about the equations."
      },
      {
       "f": "[[plot -6 4 -1 8 | grid | line 1,7 | dash -1,3 | pt -2,5 e (−2, 5)]]",
       "c": "An example of two lines that meet at (−2, 5). The point is on both lines."
      },
      {
       "w": "$(-2, 5)$ is on line 1 and on line 2",
       "r": "Read what meeting means.",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "used for both lines"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "The solution is $x = -2$, $y = 5$",
       "r": "Give both coordinates.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         ""
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "The lines $y = x + 7$ and $y = -x + 3$ meet there too, with other slopes and intercepts, so only the first statement is forced."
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
       "ok": false,
       "y": "Took equal slopes to mean one line, without comparing the intercepts."
      },
      {
       "t": "The lines meet outside the graph paper",
       "fb": "Lines with the same slope never meet.",
       "ok": false,
       "y": "Expected lines with equal slopes to cross somewhere off the page."
      },
      {
       "t": "The lines meet at $(0, 1)$",
       "fb": "This is on the first line only.",
       "ok": false,
       "y": "Saw only the first line's $y$-intercept and called it the meeting point."
      }
     ],
     "sol": [
      {
       "p": "Before doubting the graph, compare the numbers in front of $x$."
      },
      {
       "f": "[[plot -4 5 -6 6 | grid | line 2,1 | dash 2,-3]]",
       "c": "Both lines have slope 2, so they never meet."
      },
      {
       "w": "Slopes: $2$ and $2$",
       "r": "Read the slope of each line.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2$ in both, with $b = 1$ and $b = -3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "Intercepts: $1$ and $-3$",
       "r": "Compare the intercepts. The lines are different, so they are parallel and never meet.",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "same slope, different intercepts"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "At each $x$ the first line is exactly $4$ above the second, so the heights are never equal."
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
         "p": "Read the crossing point from the grid, then confirm it in both equations."
        },
        {
         "w": "The lines meet at $(-2, 3)$",
         "r": "Read the $x$-coordinate first.",
         "m": "A1"
        },
        {
         "w": "$-(-2) + 1 = 3$ and $\\dfrac{1}{2}(-2) + 4 = 3$",
         "r": "Put $x = -2$ into both equations. Both give $y = 3$.",
         "m": "A1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           ""
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "k": "Set the two expressions equal: $-x + 1 = \\dfrac{1}{2}x + 4$ gives $x = -2$."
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
         "p": "Each equation gives a starting point and a slope, so draw both and read where they cross."
        },
        {
         "w": "Line 1: $(0, -4)$, slope $2$. Line 2: $(0, 5)$, slope $-1$.",
         "r": "Start each line at its $y$-intercept and use its slope.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$b = -4$, $m = 2$, and $b = 5$, $m = -1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "[[plot -2 7 -5 7 | grid | line 2,-4 | dash -1,5 | pt 3,2 e (3, 2)]]",
         "r": "Draw both lines on one grid.",
         "m": "A1"
        },
        {
         "w": "$(3, 2)$",
         "r": "Check: $2(3) - 4 = 2$ and $-3 + 5 = 2$.",
         "m": "A1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           ""
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "k": "Without the graph: $2x - 4 = -x + 5$ gives $3x = 9$, so $x = 3$."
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
         "p": "Neither equation shows its slope yet, so solve both for $y$ before drawing."
        },
        {
         "w": "$y = -\\dfrac{1}{2}x + 3$",
         "r": "Write the first equation in slope-intercept form.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\frac12$ and $b = 3$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$-2y = -3x + 2$, so $y = \\dfrac{3}{2}x - 1$",
         "r": "Do the same with the second. Divide every term by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\frac32$ and $b = -1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "[[plot -3 7 -3 6 | grid | line -0.5,3 | dash 1.5,-1 | pt 2,2 e (2, 2)]]",
         "r": "Draw both lines.",
         "m": "M1"
        },
        {
         "w": "$(2, 2)$",
         "r": "Check: $2 + 4 = 6$ and $6 - 4 = 2$.",
         "m": "A1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           ""
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "k": "Adding the original equations removes $y$: $4x = 8$, so $x = 2$."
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
         "p": "The numbers will not fall on grid points, so let the calculator find the crossing."
        },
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
         "m": "A1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           ""
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "f": "[[plot -2 6 -4 5 | grid | line -1.667,3.667 | dash 0.286,-1.286 | pt 2.537,-0.561 sw | tag 3.2,-1.2 e (2.537, −0.561)]]",
         "c": ""
        },
        {
         "k": "Rounded values should nearly fit: $5(2.537) + 3(-0.561) \\approx 11.00$, and the second line gives $\\approx 9.00$."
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
         "p": "The meeting point is the solution. Each line's equation comes from its intercept and slope."
        },
        {
         "w": "$(2, 1)$",
         "r": "Read the meeting point.",
         "m": "A1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           ""
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$y = x - 1$ and $y = -2x + 5$",
         "r": "Use the $y$-intercepts $-1$ and $5$, and the slopes $1$ and $-2$.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$b = -1$, $m = 1$, and $b = 5$, $m = -2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "k": "Both equations hold at the meeting point: $2 - 1 = 1$ and $-2(2) + 5 = 1$."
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
         "p": "Solve the new system first, then compare its two lines with the two in the picture."
        },
        {
         "w": "$x - 1 = 1$, so $x = 2$ and the solution is $(2, 1)$",
         "r": "Substitute $y = 1$ into the first equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y$ is replaced by $1$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "It has the same solution",
         "r": "Both systems have the solution $(2, 1)$.",
         "m": "A1"
        },
        {
         "w": "It does not have the same graph",
         "r": "$x - y = 1$ is the first line, but $y = 1$ is horizontal and the second line in the graph is not.",
         "m": "R1",
         "rules": [
          [
           "Vertical and horizontal lines",
           "$x = c$ is vertical, and $y = c$ is horizontal",
           "$y = 1$ is horizontal"
          ]
         ],
         "y": "On $x = c$ every point has the same $x$-value and any height. On $y = c$ the height never changes."
        },
        {
         "k": "At $(3, -1)$, a point on the second line of the graph, $y = 1$ is false, so the graphs differ."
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
         "p": "\"Passes through\" means the meeting point must make the new equation true."
        },
        {
         "w": "$a(2) + 3(1) = 11$",
         "r": "Put in $x = 2$ and $y = 1$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "the point is $(2, 1)$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$2a = 8$, so $a = 4$",
         "r": "Subtract $3$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$y = -\\dfrac{4}{3}x + \\dfrac{11}{3}$, so the slope is $-\\dfrac{4}{3}$",
         "r": "Write the line in slope-intercept form.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\frac43$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | line 1,-1 | line -2,5 | dash -1.3333,3.6667 | pt 2,1 e (2, 1)]]",
         "c": "The dashed line passes through the same point."
        },
        {
         "k": "From $(2, 1)$, going $3$ right and $4$ down gives $(5, -3)$, and $4(5) + 3(-3) = 11$."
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
       "ok": false,
       "y": "Added equations that do not have opposite terms, so both variables stay."
      },
      {
       "t": "Write $y = 3x - 7$",
       "fb": "The signs are wrong: $y = 7 - 3x$.",
       "ok": false,
       "y": "Changed the signs wrongly while isolating $y$."
      },
      {
       "t": "Write $x = \\dfrac{7 - y}{3}$",
       "fb": "This is correct but gives fractions.",
       "ok": false,
       "y": "Chose a variable with coefficient $3$, which brings in fractions."
      },
      {
       "t": "Write $y = 7 - 3x$",
       "fb": "$y$ has the coefficient $1$, so there are no fractions.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Substitution is easiest when one variable already has coefficient $1$ or $-1$."
      },
      {
       "w": "$y = 7 - 3x$",
       "r": "Choose a variable whose coefficient is $1$ or $-1$."
      },
      {
       "w": "$5x - 2(7 - 3x) = 8$",
       "r": "Substitute into the **other** equation.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ is replaced by $7 - 3x$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$11x = 22$, so $x = 2$ and $y = 1$",
       "r": "Solve, then go back to find $y$."
      },
      {
       "f": "[[plot -2 6 -3 5 | grid | fn -3*x+7 | fd 2.5*x-4 | pt 2,1 e (2, 1)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The pair fits both: $3(2) + 1 = 7$ and $5(2) - 2(1) = 8$."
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
       "ok": false,
       "y": "Missed that $-3$ must multiply the whole expression $x - 4$."
      },
      {
       "t": "They should have replaced $x$",
       "fb": "Replacing $y$ is the right idea.",
       "ok": false,
       "y": "Thought that $x$ had to be replaced, although the equation solved for $y$ was given."
      },
      {
       "t": "The expression needs brackets: $2x - 3(x - 4) = 10$",
       "fb": "The $-3$ multiplies both terms, so the constant is $+12$.",
       "ok": true
      },
      {
       "t": "They used the wrong equation",
       "fb": "The other equation is the right place to substitute.",
       "ok": false,
       "y": "Thought that the substitution went into the wrong equation."
      }
     ],
     "sol": [
      {
       "p": "Look at what happened to the $-3$ when $x - 4$ took the place of $y$."
      },
      {
       "w": "$2x - 3(x - 4) = 10$",
       "r": "Put brackets around the whole expression.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ is replaced by $(x - 4)$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$2x - 3x + 12 = 10$",
       "r": "Multiply both terms by $-3$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-3$ multiplies $x$ and $-4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-x = -2$, so $x = 2$ and $y = -2$",
       "r": "Combine, solve, then use $y = x - 4$."
      },
      {
       "f": "[[plot -2 6 -6 4 | grid | fn 1*x-4 | fd 0.666667*x-3.33333 | pt 2,-2 se (2, −2)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "The values $x = 2$, $y = -2$ make the unsubstituted equation read $4 + 6 = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r3-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A student solves $y = x - 2$ and $x + y = 10$ by substitution and gets $x = 6$. What should they do next?",
     "opts": [
      {
       "t": "Stop, because the system is solved",
       "fb": "Only half of the solution has been found.",
       "ok": false,
       "y": "Stopped after one variable, so half of the pair is missing."
      },
      {
       "t": "Substitute $x = 6$ into an equation to find $y$",
       "fb": "A solution of a system is a pair of values.",
       "ok": true
      },
      {
       "t": "Write the solution as $(6, 6)$",
       "fb": "$y$ has its own value.",
       "ok": false,
       "y": "Gave $y$ the same value as $x$ without working it out."
      },
      {
       "t": "Substitute $x = 6$ into the equation they have just solved",
       "fb": "That equation has no $y$ in it.",
       "ok": false,
       "y": "Went back into an equation that no longer contains $y$."
      }
     ],
     "sol": [
      {
       "p": "Ask what a solution of a system looks like and what is still missing."
      },
      {
       "f": "[[plot -2 12 -3 11 | grid | fn x-2 | fd 10-x | guide 6,0 6,4 | pt 6,4 e (6, ?)]]",
       "c": "The solution is a point, so it needs a $y$-value as well."
      },
      {
       "w": "$y = 6 - 2 = 4$",
       "r": "Use the equation that already gives $y$ in terms of $x$.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x$ is replaced by $6$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$(6, 4)$",
       "r": "Write the pair, and check it in both original equations.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         ""
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "In the second equation, $6 + 4 = 10$."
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
         "p": "The first equation already gives $y$, so put that expression into the second."
        },
        {
         "w": "$x + (3x - 2) = 10$",
         "r": "Replace $y$ in the second equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y$ is replaced by $3x - 2$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$4x = 12$, so $x = 3$",
         "r": "Combine like terms, add $2$, then divide by $4$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$x + 3x = 4x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$y = 3(3) - 2 = 7$, so $(3, 7)$",
         "r": "Substitute $x = 3$ into the first equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -2 11 | grid | fn 3*x-2 | fd -1*x+10 | pt 3,7 e (3, 7)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "The second equation was not used for $y$: $3 + 7 = 10$."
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
         "p": "Here $x$ is the variable already alone, so it is the one to replace."
        },
        {
         "w": "$3(2y + 1) - 4y = 9$",
         "r": "Replace $x$ in the second equation. Use brackets.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x$ is replaced by $2y + 1$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$6y + 3 - 4y = 9$, so $2y = 6$ and $y = 3$",
         "r": "Expand, combine, then solve.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3(2y + 1) = 6y + 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = 2(3) + 1 = 7$, so $(7, 3)$",
         "r": "Write the $x$-coordinate first.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 11 -2 7 | grid | fn 0.5*x-0.5 | fd 0.75*x-2.25 | pt 7,3 se (7, 3)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "In $3x - 4y = 9$: $21 - 12 = 9$."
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
         "p": "No variable is alone yet. In $4x - y = -1$ the $y$ has coefficient $-1$, so free it."
        },
        {
         "w": "$y = 4x + 1$",
         "r": "Add $y$ and $1$ to both sides of the first equation.",
         "m": "M1"
        },
        {
         "w": "$2x + 3(4x + 1) = 17$",
         "r": "Substitute into the second equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y$ is replaced by $4x + 1$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$14x = 14$, so $x = 1$",
         "r": "Expand to $14x + 3 = 17$, then solve.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3(4x + 1) = 12x + 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = 4(1) + 1 = 5$, so $(1, 5)$",
         "r": "Find $y$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 5 -2 9 | grid | fn 4*x+1 | fd -0.666667*x+5.66667 | pt 1,5 e (1, 5)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "Put the pair into both originals: $4 - 5 = -1$ and $2 + 15 = 17$."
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
         "p": "The $x$ in $x + 4y = 3$ has coefficient $1$, so isolate it and avoid fractions."
        },
        {
         "w": "$x = 3 - 4y$",
         "r": "Solve the first equation for $x$.",
         "m": "M1"
        },
        {
         "w": "$3(3 - 4y) - 2y = -12$",
         "r": "Substitute into the second equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x$ is replaced by $3 - 4y$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$9 - 14y = -12$, so $y = \\dfrac{21}{14} = \\dfrac{3}{2}$",
         "r": "Expand and combine, subtract $9$, then divide by $-14$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3(3 - 4y) = 9 - 12y$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x = 3 - 4\\left(\\dfrac{3}{2}\\right) = -3$, so $\\left(-3, \\dfrac{3}{2}\\right)$",
         "r": "Substitute $y$ back.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 4 -2 6 | grid | fn -0.25*x+0.75 | fd 1.5*x+6 | pt -3,1.5 n (−3, 3/2)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "The equation not solved for $x$ confirms the pair: its left side is $-9 - 3$, which is $-12$."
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
         "p": "Both right sides equal $y$, so set them equal and clear the fractions."
        },
        {
         "w": "$\\dfrac{1}{2}x + 3 = -\\dfrac{2}{3}x - 4$",
         "r": "Set the two expressions for $y$ equal.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$y$ is replaced by $\\frac12x + 3$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$3x + 18 = -4x - 24$, so $7x = -42$ and $x = -6$",
         "r": "Multiply every term by $6$.",
         "m": "A1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "the denominators $2$ and $3$ give $6$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$y = \\dfrac{1}{2}(-6) + 3 = 0$, so $(-6, 0)$",
         "r": "Substitute into the first equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -11 4 -6 5 | grid | line 0.5,3 | dash -0.667,-4 | pt -6,0 n (−6, 0)]]",
         "c": ""
        },
        {
         "k": "The other equation gives $-\\dfrac{2}{3}(-6) - 4 = 4 - 4 = 0$ too."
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
         "p": "Two equations are enough to find a pair. The third one then only has to be tested."
        },
        {
         "w": "$x = y + 4$, so $2(y + 4) + y = 5$",
         "r": "Solve two of the equations first.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x$ is replaced by $y + 4$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$3y = -3$, so $y = -1$ and $x = 3$",
         "r": "Expand and solve, then find $x$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2(y + 4) = 2y + 8$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5(3) - 3(-1) = 15 + 3 = 18$",
         "r": "Test the pair in the third equation.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "all three equations must be true"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "Yes: $(3, -1)$ satisfies all three",
         "r": "The third equation is true.",
         "m": "R1"
        },
        {
         "f": "[[plot -2 7 -6 6 | grid | line 1,-4 | line -2,5 | dash 1.6667,-6 | pt 3,-1 e (3, −1)]]",
         "c": "All three lines pass through (3, −1)."
        },
        {
         "k": "Solving the last two instead: $y = 5 - 2x$ gives $11x - 15 = 18$, so $x = 3$ again."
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
       "ok": false,
       "y": "Used division, which does not cancel a term between two equations."
      },
      {
       "t": "Multiply both equations by $3$",
       "fb": "The coefficients of $y$ are already opposites.",
       "ok": false,
       "y": "Multiplied equations that needed no scaling."
      },
      {
       "t": "Add the equations",
       "fb": "$3y + (-3y) = 0$.",
       "ok": true
      },
      {
       "t": "Subtract the equations",
       "fb": "$3y - (-3y) = 6y$, so $y$ stays.",
       "ok": false,
       "y": "Subtracted although the signs are already opposite, which doubles the $y$-term."
      }
     ],
     "sol": [
      {
       "p": "Compare the two $y$-terms: what would make them add to zero?"
      },
      {
       "w": "$9x + 0y = 18$",
       "r": "Add the left sides and add the right sides.",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$3y + (-3y) = 0$"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$x = 2$",
       "r": "Divide both sides by $9$."
      },
      {
       "w": "$4(2) + 3y = 10$, so $y = \\dfrac{2}{3}$",
       "r": "Substitute to find $y$."
      },
      {
       "k": "Only the first equation was used for $y$, and $10 - 2 = 8$ satisfies the second."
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
       "ok": false,
       "y": "Matched the $y$-terms instead of the $x$-terms."
      },
      {
       "t": "First equation by $3$, second by $2$, then add",
       "fb": "This gives $6x + 6x = 12x$. You would need to subtract.",
       "ok": false,
       "y": "Made equal $x$-terms with the same sign, then added them."
      },
      {
       "t": "First equation by $2$, second by $3$",
       "fb": "This gives $4x$ and $9x$.",
       "ok": false,
       "y": "Chose multipliers that leave $x$-terms of different sizes."
      }
     ],
     "sol": [
      {
       "p": "The two $x$-terms must become the same size with opposite signs."
      },
      {
       "w": "LCM of $2$ and $3$ is $6$",
       "r": "Aim for the $x$-coefficients $6$ and $-6$."
      },
      {
       "w": "$6x + 15y = 3$ and $-6x + 8y = -26$",
       "r": "Multiply every term of each equation.",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $3$ and by $-2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$23y = -23$, so $y = -1$ and $x = 3$",
       "r": "Add, then substitute back.",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         ""
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "f": "[[plot -2 7 -5 4 | grid | fn -0.4*x+0.2 | fd 0.75*x-3.25 | pt 3,-1 e (3, −1)]]",
       "c": "The graphs meet at the same point."
      },
      {
       "k": "Both originals hold: $2(3) + 5(-1) = 1$ and $3(3) - 4(-1) = 13$."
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
       "ok": false,
       "y": "Believed that scaling one term alone keeps the same line."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(5, 0)$ is on the first line, but $3(5) - 6(0) = 15$, not $5$.",
       "ok": false,
       "y": "Missed that the right side was left unchanged."
      },
      {
       "t": "The $5$ was not multiplied by $3$",
       "fb": "Both sides must be multiplied, so it should be $15$.",
       "ok": true
      },
      {
       "t": "The $-2y$ should stay as $-2y$",
       "fb": "Every term is multiplied.",
       "ok": false,
       "y": "Thought that the $y$-term is exempt from the multiplication."
      }
     ],
     "sol": [
      {
       "p": "Scaling keeps the same line only when every term is scaled, on both sides."
      },
      {
       "w": "$3(x - 2y) = 3(5)$",
       "r": "Multiply the whole left side and the whole right side.",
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
       "w": "$3x - 6y = 15$",
       "r": "This is the same line as before.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3(x - 2y) = 3x - 6y$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "The point $(5, 0)$ is on $x - 2y = 5$, and $3(5) - 6(0) = 15$."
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
         "p": "The $x$-terms are already opposites, so adding removes $x$ at once."
        },
        {
         "w": "$10y = 20$",
         "r": "Add the equations. $2x$ and $-2x$ cancel.",
         "m": "M1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           ""
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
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
        },
        {
         "f": "[[plot -11 3 -3 8 | grid | fn -0.285714*x+0.428571 | fd 0.666667*x+5.66667 | pt -5.5,2 n (−11/2, 2)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "Doubling $\\dfrac{11}{2}$ gives $11$, and $11 + 3(2) = 17$, so the other equation holds."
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
         "p": "Both equations contain $+2y$, so subtracting one from the other removes it."
        },
        {
         "w": "$2x = 8$",
         "r": "Subtract the second equation from the first. $2y - 2y = 0$.",
         "m": "M1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "with every sign of the second equation changed"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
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
        },
        {
         "f": "[[plot -2 8 -6 4 | grid | fn -2.5*x+8 | fd -1.5*x+4 | pt 4,-2 ne (4, −2)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "The pair also gives $3(4) + 2(-2) = 8$."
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
         "p": "The $y$-terms are $4y$ and $-2y$, so doubling one equation makes them cancel."
        },
        {
         "h": "Method 1: Elimination"
        },
        {
         "w": "$10x - 4y = 28$",
         "r": "Multiply the second equation by $2$, so that the $y$-terms are opposites.",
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
         "w": "$13x = 26$, so $x = 2$",
         "r": "Add this to the first equation, then divide by $13$.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           ""
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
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
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$2y$ is replaced by $5x - 14$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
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
        },
        {
         "k": "In the second original equation, $5(2) - 2(-2) = 14$."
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
         "p": "No pair of terms cancels yet, so scale both equations to make the $x$-terms $12x$."
        },
        {
         "w": "$12x - 9y = 45$ and $12x + 10y = -12$",
         "r": "Multiply the first equation by $3$ and the second by $2$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "by $3$ and by $2$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$-19y = 57$, so $y = -3$",
         "r": "Subtract the second from the first: $-9y - 10y = -19y$ and $45 + 12 = 57$.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "with every sign of the second equation changed"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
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
        },
        {
         "k": "Six halves of $3$ make $9$, and $5$ times $-3$ is $-15$, so the second equation totals $-6$."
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
         "p": "Clear the fractions first, then eliminate as usual."
        },
        {
         "w": "$3x + 2y = 24$ and $x - 4y = -20$",
         "r": "Multiply the first equation by $6$ and the second by $4$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "$6$ for the first and $4$ for the second"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$6x + 4y = 48$",
         "r": "Multiply the new first equation by $2$.",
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
         "w": "$7x = 28$, so $x = 4$",
         "r": "Add this to $x - 4y = -20$.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           ""
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$4 - 4y = -20$, so $y = 6$ and the solution is $(4, 6)$",
         "r": "Substitute $x = 4$ and solve.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 8 -2 10 | grid | fn -1.5*x+12 | fd 0.25*x+5 | pt 4,6 ne (4, 6)]]",
         "c": "The graphs meet at the same point."
        },
        {
         "k": "In the fraction forms, $\\dfrac{4}{2} + \\dfrac{6}{3} = 4$ and $\\dfrac{4}{4} - 6 = -5$."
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
         "p": "The known solution turns the system into two equations for $a$ and $b$."
        },
        {
         "w": "$2a - b = 4$ and $2b + a = 7$",
         "r": "Put $x = 2$ and $y = -1$ into both equations.",
         "m": "M1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "$x = 2$ and $y = -1$"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "w": "$4a - 2b = 8$",
         "r": "Multiply the first of these by $2$.",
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
         "w": "$5a = 15$, so $a = 3$",
         "r": "Add this to $a + 2b = 7$.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           ""
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$b = 2(3) - 4 = 2$",
         "r": "Use $b = 2a - 4$.",
         "m": "A1"
        },
        {
         "k": "With $a = 3$, $b = 2$ the system is $3x + 2y = 4$ and $2x - 3y = 7$, and $(2, -1)$ fits both."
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
       "ok": false,
       "y": "Mixed up no solution with endlessly many solutions."
      },
      {
       "t": "It has no solution",
       "fb": "The lines are parallel and never meet.",
       "ok": true
      },
      {
       "t": "Its equations are in different forms",
       "fb": "The form does not matter.",
       "ok": false,
       "y": "Thought that the word describes how the equations are written."
      },
      {
       "t": "It has exactly one solution",
       "fb": "This system is consistent and independent.",
       "ok": false,
       "y": "Mixed up inconsistent with a system that has exactly one answer."
      }
     ],
     "sol": [
      {
       "p": "Break the word apart: can the two equations be true together?"
      },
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
       "r": "No pair makes both equations true.",
       "rules": [
        [
         "Names for systems",
         "consistent: at least one solution; inconsistent: none; dependent: both equations give the same line; independent: different lines",
         ""
        ]
       ],
       "y": "Consistent asks whether the equations can be true together. Dependent asks whether the second one adds anything new."
      },
      {
       "n": "Dependent means that both equations give the same line. Independent means that they give different lines."
      },
      {
       "k": "Parallel lines such as $y = x + 2$ and $y = x - 1$ never share a point, so that system is inconsistent."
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
       "ok": false,
       "y": "Thought that losing both variables means a mistake."
      },
      {
       "t": "It has no solution",
       "fb": "This happens with a false statement, such as $0 = 5$.",
       "ok": false,
       "y": "Read a true statement as meaning no pair works."
      },
      {
       "t": "It has infinitely many solutions",
       "fb": "The two equations describe the same line.",
       "ok": true
      },
      {
       "t": "Its solution is $(0, 0)$",
       "fb": "$0 = 0$ gives no values for $x$ and $y$.",
       "ok": false,
       "y": "Took the zeros for the values of $x$ and $y$."
      }
     ],
     "sol": [
      {
       "p": "Both variables vanished and left a statement. Ask whether it is true or false."
      },
      {
       "f": "[[plot -4 5 -4 5 | grid | line 0.5,1 | dots -2,0 0,1 2,2 4,3]]",
       "c": "Both equations give the same line, so every point on it is a solution."
      },
      {
       "w": "$0 = 0$ is always true",
       "r": "Note that the second equation adds no new information."
      },
      {
       "w": "Same line: every point on it is a solution",
       "r": "Conclude: the system is consistent and dependent.",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "same line"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "For $x + y = 3$ and $2x + 2y = 6$, subtracting twice the first from the second leaves $0 = 0$."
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
       "ok": false,
       "y": "Thought that a horizontal line cannot meet a sloped one."
      },
      {
       "t": "$y = 4x + 1$ and $2y = 8x + 2$",
       "fb": "These are the same line.",
       "ok": false,
       "y": "Did not see that $2y = 8x + 2$ divides into the first equation."
      },
      {
       "t": "$y = 4x + 1$ and $y = -4x + 1$",
       "fb": "They meet at $(0, 1)$.",
       "ok": false,
       "y": "Missed that opposite slopes are still different, so the lines cross."
      },
      {
       "t": "$y = 4x + 1$ and $y = 4x - 6$",
       "fb": "The slopes are equal and the intercepts are different.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "No solution needs parallel lines: equal slopes and different intercepts."
      },
      {
       "f": "[[plot -4 5 -8 8 | grid | line 4,1 | dash 4,-6]]",
       "c": ""
      },
      {
       "w": "Slopes: $4$ and $4$. Intercepts: $1$ and $-6$",
       "r": "Compare the slopes first, then the intercepts.",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 4$ in both"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "Parallel lines, so no solution",
       "r": "Note that $4x + 1 = 4x - 6$ gives $1 = -6$, which is false.",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "same slope, different intercepts"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "At $x = 0$ the two heights are $1$ and $-6$, and both lines climb together from there."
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
         "p": "Put the second equation into the same form as the first, then compare."
        },
        {
         "w": "$2y = -4x + 10$, so $y = -2x + 5$",
         "r": "Write the second equation in slope-intercept form.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -2$ and $b = 5$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "Infinitely many solutions",
         "r": "Conclude: the two equations give the same line.",
         "m": "A1",
         "rules": [
          [
           "Number of solutions of a system",
           "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
           "same line"
          ]
         ],
         "y": "Each solution is a point that the two lines share."
        },
        {
         "f": "[[plot -3 6 -4 8 | grid | line -2,5]]",
         "c": "Both equations give this line."
        },
        {
         "k": "Two points of the first line, $(0, 5)$ and $(2, 1)$, both satisfy $4x + 2y = 10$."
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
         "p": "Only one equation shows its slope, so rewrite the other to compare them."
        },
        {
         "w": "$y = 3x - 2$",
         "r": "Write the first equation in slope-intercept form.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = 3$ and $b = -2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "No solution",
         "r": "Note that the slopes are equal and the intercepts, $-2$ and $8$, are different.",
         "m": "A1",
         "rules": [
          [
           "Number of solutions of a system",
           "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
           "same slope, different intercepts"
          ]
         ],
         "y": "Each solution is a point that the two lines share."
        },
        {
         "f": "[[plot -5 5 -6 10 | grid | line 3,-2 | dash 3,8]]",
         "c": ""
        },
        {
         "k": "Putting $y = 3x + 8$ into $3x - y = 2$ gives $-8 = 2$, which is false."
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
         "p": "Try elimination and read what is left when both variables go."
        },
        {
         "w": "$12x - 18y = 24$ and $-12x + 18y = -24$",
         "r": "Multiply the first equation by $2$ and the second by $3$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "by $2$ and by $3$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$0 = 0$, so there are infinitely many solutions",
         "r": "Add the equations. The statement is always true.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           ""
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "Consistent and dependent",
         "r": "Name the system: both equations are the line $2x - 3y = 4$.",
         "m": "R1",
         "rules": [
          [
           "Names for systems",
           "consistent: at least one solution; inconsistent: none; dependent: both equations give the same line; independent: different lines",
           ""
          ]
         ],
         "y": "Consistent asks whether the equations can be true together. Dependent asks whether the second one adds anything new."
        },
        {
         "f": "[[plot -4 6 -4 4 | grid | line 0.667,-1.333]]",
         "c": "Both equations give this line."
        },
        {
         "k": "Dividing the first equation by $3$ and the second by $-2$ gives $2x - 3y = 4$ both times."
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
         "p": "The left sides look like multiples of each other, so eliminate and see what remains."
        },
        {
         "w": "$10x + 20y = 8$ and $10x + 20y = 15$",
         "r": "Multiply the first equation by $2$ and the second by $5$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "by $2$ and by $5$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$0 = -7$, so there is no solution",
         "r": "Subtract. The statement is false.",
         "m": "A1",
         "rules": [
          [
           "Number of solutions of a system",
           "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
           "parallel lines"
          ]
         ],
         "y": "Each solution is a point that the two lines share."
        },
        {
         "w": "Inconsistent and independent",
         "r": "Name the system: the lines are parallel and different.",
         "m": "R1",
         "rules": [
          [
           "Names for systems",
           "consistent: at least one solution; inconsistent: none; dependent: both equations give the same line; independent: different lines",
           ""
          ]
         ],
         "y": "Consistent asks whether the equations can be true together. Dependent asks whether the second one adds anything new."
        },
        {
         "f": "[[plot -3 4 -2 3 | grid | line -0.5,0.4 | dash -0.5,0.75]]",
         "c": ""
        },
        {
         "k": "Both slopes are $-\\dfrac{1}{2}$, while the intercepts $\\dfrac{2}{5}$ and $\\dfrac{3}{4}$ differ."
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
         "p": "The $y$-terms are $-2y$ and $4y$, so double the first equation and add."
        },
        {
         "w": "$14x - 4y = 2$",
         "r": "Multiply the first equation by $2$.",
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
         "w": "$17x = 17$, so $x = 1$",
         "r": "Add this to the second equation.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           ""
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$3(1) + 4y = 15$, so $y = 3$",
         "r": "Substitute $x = 1$.",
         "m": "A1"
        },
        {
         "w": "$(1, 3)$; consistent and independent",
         "r": "State both names: there is one solution, from two different lines that cross.",
         "m": "R1",
         "rules": [
          [
           "Names for systems",
           "consistent: at least one solution; inconsistent: none; dependent: both equations give the same line; independent: different lines",
           ""
          ]
         ],
         "y": "Consistent asks whether the equations can be true together. Dependent asks whether the second one adds anything new."
        },
        {
         "f": "[[plot -3 6 -2 7 | grid | line 3.5,-0.5 | dash -0.75,3.75 | pt 1,3 e (1, 3)]]",
         "c": ""
        },
        {
         "k": "The first equation holds too: $7(1) - 2(3) = 1$."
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
         "p": "No solution needs parallel lines, so make the variable terms match but not the constants."
        },
        {
         "w": "$6x + 3ky = 21$",
         "r": "Multiply the first equation by $3$, so that the $x$-terms match.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "by $3$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$3k = -15$, so $k = -5$",
         "r": "Set the two $y$-coefficients equal.",
         "m": "A1"
        },
        {
         "w": "$21 \\ne 4$, so the lines are different",
         "r": "Compare the constants to confirm that there is no solution.",
         "m": "R1",
         "rules": [
          [
           "Number of solutions of a system",
           "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
           "same slope, different intercepts"
          ]
         ],
         "y": "Each solution is a point that the two lines share."
        },
        {
         "f": "[[plot -5 8 -5 4 | grid | line 0.4,-1.4 | dash 0.4,-0.2667]]",
         "c": "With k = −5 the lines are parallel."
        },
        {
         "k": "With $k = -5$, subtracting $6x - 15y = 4$ from $6x - 15y = 21$ leaves $0 = 17$."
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
         "p": "Infinitely many solutions means the two equations are one line, so make every term match."
        },
        {
         "w": "$6x + 4y = 2q$",
         "r": "Multiply the second equation by $2$, so that the $y$-terms match.",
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
         "w": "$p = 6$",
         "r": "Match the $x$-terms.",
         "m": "A1"
        },
        {
         "w": "$2q = 10$, so $q = 5$",
         "r": "Match the constants.",
         "m": "A1",
         "rules": [
          [
           "Number of solutions of a system",
           "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
           "same line"
          ]
         ],
         "y": "Each solution is a point that the two lines share."
        },
        {
         "k": "With $p = 6$, $q = 5$ the first equation $6x + 4y = 10$ halves to $3x + 2y = 5$."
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
         "p": "Each equation is a straight line, so ask in how many points two straight lines can meet."
        },
        {
         "w": "Two different straight lines meet at most once",
         "r": "Think: if two lines share two points, they are the same line.",
         "m": "M1"
        },
        {
         "w": "No: the number of solutions is $0$, $1$ or infinitely many",
         "r": "Conclude: two shared points would mean that every point is shared.",
         "m": "R1",
         "rules": [
          [
           "Number of solutions of a system",
           "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
           ""
          ]
         ],
         "y": "Each solution is a point that the two lines share."
        },
        {
         "k": "Only one straight line passes through $(0, 1)$ and $(1, 3)$, so two lines sharing both must coincide."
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
       "ok": false,
       "y": "Took the letters for how many were bought, but those numbers are given."
      },
      {
       "t": "The price of one mango and the price of one papaya",
       "fb": "Number of items times price gives baht.",
       "ok": true
      },
      {
       "t": "The total cost of the mangoes and the total cost of the papayas",
       "fb": "Then the equation would be $m + p = 190$.",
       "ok": false,
       "y": "Took the letters for whole totals, which would not need the $5$ and the $2$."
      },
      {
       "t": "Mangoes and papayas",
       "fb": "A variable must stand for a number, so say which number.",
       "ok": false,
       "y": "Named objects instead of saying which number each letter measures."
      }
     ],
     "sol": [
      {
       "p": "Ask what each letter must be so that every term comes out in baht."
      },
      {
       "w": "$5 \\text{ mangoes} \\times m \\text{ baht} + 2 \\text{ papayas} \\times p \\text{ baht} = 190$ baht",
       "r": "Check the units of each term."
      },
      {
       "w": "$m$ is the price of one mango, in baht",
       "r": "State each letter with a number and a unit."
      },
      {
       "k": "With $m = 20$ and $p = 45$, both purchases work: $100 + 90 = 190$ and $60 + 180 = 240$."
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
       "ok": false,
       "y": "Forgot to multiply each number of animals by its number of legs."
      },
      {
       "t": "$h + c = 30$ and $2h + 4c = 84$",
       "fb": "Hens have $2$ legs and cows have $4$.",
       "ok": true
      },
      {
       "t": "$h + c = 30$ and $4h + 2c = 84$",
       "fb": "The numbers of legs are swapped.",
       "ok": false,
       "y": "Gave hens $4$ legs and cows $2$."
      },
      {
       "t": "$h + c = 84$ and $2h + 4c = 30$",
       "fb": "The two totals are swapped.",
       "ok": false,
       "y": "Swapped the number of animals with the number of legs."
      }
     ],
     "sol": [
      {
       "p": "There are two totals to match, one for heads and one for legs."
      },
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
       "r": "Solve the pair of equations.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         ""
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "$18 + 12 = 30$ animals and $36 + 48 = 84$ legs."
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
       "ok": false,
       "y": "Kept the good value and replaced the bad one with $0$."
      },
      {
       "t": "There is an error in the equations or the working, or the situation is impossible",
       "fb": "A number of children cannot be negative.",
       "ok": true
      },
      {
       "t": "There are $3$ children",
       "fb": "You cannot just remove the minus sign.",
       "ok": false,
       "y": "Removed the minus sign to force an answer that looks possible."
      },
      {
       "t": "$3$ children left the boat",
       "fb": "The equations do not say this.",
       "ok": false,
       "y": "Invented a story about children leaving that no equation describes."
      }
     ],
     "sol": [
      {
       "p": "Compare each value with what it counts."
      },
      {
       "w": "$c \\ge 0$",
       "r": "Note that a number of children is a whole number, at least $0$."
      },
      {
       "w": "$-3 < 0$",
       "r": "Conclude that the answer does not fit, so check the equations first.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "it must also make sense in the story"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "No group of people can contain $-3$ children, however the equations were built."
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
         "p": "Two unknown prices need two letters, and each order gives one equation."
        },
        {
         "w": "Let $c$ be the price of a coffee and $k$ the price of a cake, in baht",
         "r": "Say what each letter means.",
         "m": "A1"
        },
        {
         "w": "$4c + k = 310$ and $2c + 3k = 330$",
         "r": "Write one equation for each order.",
         "m": "A1"
        },
        {
         "k": "The units agree: coffees times baht each plus cakes times baht each gives baht."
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
         "p": "The cake appears once in $4c + k = 310$, so it is easy to isolate or to eliminate."
        },
        {
         "h": "Method 1: Substitution"
        },
        {
         "w": "$k = 310 - 4c$, so $2c + 3(310 - 4c) = 330$",
         "r": "Solve the first equation for $k$ and substitute.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$k$ is replaced by $310 - 4c$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$-10c = -600$, so $c = 60$",
         "r": "Expand to $930 - 10c = 330$, then solve.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3(310 - 4c) = 930 - 12c$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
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
         "f": "[[plot 0 120 0 200 | fn 310-4x | fd 110-0.6667x | pt 60,70 ne (60, 70) | xl coffee c (baht) | yl cake k (baht)]]",
         "c": "Here $c$ is the price of a coffee and $k$ the price of a cake."
        },
        {
         "k": "The second order costs $2(60) + 3(70) = 330$ baht."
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
     "hint": "unknown",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Som is $4$ years older than twice Tan's age. In $5$ years the sum of their ages will be $44$. Find their ages now.",
       "sol": [
        {
         "p": "Write \"older than twice\" and \"in $5$ years\" as two equations about today's ages."
        },
        {
         "w": "$s = 2t + 4$",
         "r": "Let $s$ and $t$ be the ages of Som and Tan now.",
         "m": "A1"
        },
        {
         "w": "$(s + 5) + (t + 5) = 44$, so $s + t = 34$",
         "r": "Add $5$ to **both** ages, then subtract $10$.",
         "m": "M1"
        },
        {
         "w": "$2t + 4 + t = 34$, so $3t = 30$ and $t = 10$",
         "r": "Substitute the first equation into the second.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$s$ is replaced by $2t + 4$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$s = 2(10) + 4 = 24$",
         "r": "Find Som's age.",
         "m": "A1"
        },
        {
         "k": "In $5$ years they are $29$ and $15$, which add to $44$."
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
         "p": "One equation counts the coins and another counts the baht."
        },
        {
         "w": "$a + b = 37$ and $2a + 10b = 194$",
         "r": "Let $a$ be the number of $2$-baht coins and $b$ the number of $10$-baht coins.",
         "m": "M1"
        },
        {
         "w": "$2a + 2b = 74$",
         "r": "Multiply the first equation by $2$.",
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
         "w": "$8b = 120$, so $b = 15$",
         "r": "Subtract from the second equation.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "with every sign of the subtracted equation changed"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$a = 37 - 15 = 22$",
         "r": "Substitute back.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 45 0 45 | fn 37-x | fd 19.4-0.2x | pt 22,15 ne (22, 15) | xl 2-baht coins a | yl 10-baht coins b]]",
         "c": "Here $a$ counts the $2$-baht coins and $b$ the $10$-baht coins."
        },
        {
         "k": "The values of the two kinds, $44$ baht and $150$ baht, total $194$ baht."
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
         "p": "The current changes the speed, so write one speed for each direction first."
        },
        {
         "w": "Down the river the speed is $b + c$, and up the river it is $b - c$",
         "r": "Combine the boat's speed with the current's.",
         "m": "M1",
         "rules": [
          [
           "Speed with a current",
           "with the current the two speeds add; against it the current is subtracted",
           ""
          ]
         ],
         "y": "The water carries the boat, helping one way and holding it back the other."
        },
        {
         "w": "$2(b + c) = 36$",
         "r": "Multiply speed by time for the trip down.",
         "m": "A1",
         "rules": [
          [
           "Speed",
           "$\\text{speed} = \\dfrac{\\text{distance}}{\\text{time}}$",
           "distance $=$ speed $\\times$ time"
          ]
         ],
         "y": "Speed is the distance covered in one unit of time."
        },
        {
         "w": "$3(b - c) = 36$",
         "r": "Use the same distance for the return.",
         "m": "A1"
        },
        {
         "k": "The trip down is faster, so it should take less time: $2$ hours against $3$."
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
         "p": "Divide each equation by its time to get two simple speeds."
        },
        {
         "w": "$b + c = 18$ and $b - c = 12$",
         "r": "Divide the equations by $2$ and by $3$.",
         "m": "M1",
         "rules": [
          [
           "Scaling an equation",
           "multiplying both sides by the same nonzero number keeps the solutions",
           "by $\\frac12$ and by $\\frac13$"
          ]
         ],
         "y": "A balance stays level when everything on both sides is scaled alike."
        },
        {
         "w": "$2b = 30$, so $b = 15$",
         "r": "Add the equations.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "$c$ and $-c$ cancel"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$c = 18 - 15 = 3$",
         "r": "Substitute back.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 25 0 25 | fn 18-x | fd x-12 | pt 15,3 e (15, 3) | xl boat speed b | yl current c]]",
         "c": "Here $b$ is the boat's speed and $c$ the current's, in km/h."
        },
        {
         "k": "At $18$ km/h down, $36$ km takes $2$ hours; at $12$ km/h up, it takes $3$."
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
         "p": "A mixture has two totals to match: the volume of liquid and the amount of salt."
        },
        {
         "w": "$x + y = 60$ and $0.2x + 0.5y = 0.3(60) = 18$",
         "r": "Let $x$ mL be the $20\\%$ solution and $y$ mL the $50\\%$ solution. Write one equation for the volume and one for the salt.",
         "m": "M1",
         "rules": [
          [
           "Percent as a decimal",
           "$p\\% = \\dfrac{p}{100}$",
           "$20\\% = 0.2$, $50\\% = 0.5$ and $30\\% = 0.3$"
          ]
         ],
         "y": "Percent means out of each hundred, so $7\\%$ is $\\dfrac{7}{100} = 0.07$."
        },
        {
         "w": "$0.2(60 - y) + 0.5y = 18$, so $0.3y = 6$ and $y = 20$",
         "r": "Substitute $x = 60 - y$ and solve.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x$ is replaced by $60 - y$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$x = 60 - 20 = 40$",
         "r": "Substitute back.",
         "m": "A1"
        },
        {
         "k": "$30\\%$ is nearer to $20\\%$ than to $50\\%$, so more of the weaker solution is needed: $40$ against $20$."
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
       "ok": false,
       "y": "Thought that the slope decides the line style."
      },
      {
       "t": "When you shade below the line",
       "fb": "The side does not matter.",
       "ok": false,
       "y": "Mixed up which side is shaded with how the line is drawn."
      },
      {
       "t": "When the symbol is $\\le$ or $\\ge$",
       "fb": "Points on the line are solutions, so the line is solid.",
       "ok": false,
       "y": "Chose the symbols that include the line, which make it solid."
      },
      {
       "t": "When the symbol is $<$ or $>$",
       "fb": "Points on the line are not solutions.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The line style answers one question: do points on the line count?"
      },
      {
       "f": "[[plot -6 6 -4 4 | grid | half 0.5,1 <]]",
       "c": "An example, y < ½x + 1. The points on the dashed line are not solutions."
      },
      {
       "w": "$y > 2x$ at $(1, 2)$: $\\; 2 > 2$ is false",
       "r": "Test a point that lies on the line."
      },
      {
       "w": "Dashed line",
       "r": "Draw the line dashed to show that it is not included.",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "$<$ and $>$"
        ]
       ],
       "y": "On a dashed line the two sides are equal, and $<$ or $>$ does not allow that."
      },
      {
       "k": "With $y \\ge 2x$, the same point gives $2 \\ge 2$, which is true, so that line is solid."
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
       "ok": false,
       "y": "Used a shortcut that fails when $y$ is not alone on the left."
      },
      {
       "t": "Shade the side with the $y$-intercept",
       "fb": "The $y$-intercept is on the line.",
       "ok": false,
       "y": "Shaded by where the $y$-intercept is, although it sits on the line."
      },
      {
       "t": "Test a point on the line",
       "fb": "Every point on the line gives $6 = 6$, so it does not tell the sides apart.",
       "ok": false,
       "y": "Picked a test point that cannot tell the two sides apart."
      }
     ],
     "sol": [
      {
       "p": "One point away from the line settles which side works."
      },
      {
       "f": "[[plot -3 6 -3 6 | grid | half -1.5,3 < | pt 0,0 sw (0, 0)]]",
       "c": "(0, 0) makes 0 < 6 true, so the side with (0, 0) is shaded."
      },
      {
       "w": "$3(0) + 2(0) = 0$",
       "r": "Substitute $(0, 0)$, which is the easiest point to test."
      },
      {
       "w": "$0 < 6$ is true",
       "r": "Shade the side that contains $(0, 0)$.",
       "rules": [
        [
         "Test point",
         "a point that makes the inequality true lies in the shaded region",
         "$(0, 0)$"
        ]
       ],
       "y": "The boundary splits the plane, and all points on one side give the same result."
      },
      {
       "k": "A point on the other side, $(2, 3)$, gives $12 < 6$, which is false."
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
       "ok": false,
       "y": "Changed the sign of the constant although $4$ divided by $-2$ is negative."
      },
      {
       "t": "The symbol must be reversed",
       "fb": "Both sides were divided by $-2$, so it becomes $\\le$.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "$(0, 0)$ gives $0 \\ge 4$, which is false, but $0 \\ge -2$ is true.",
       "ok": false,
       "y": "Missed that dividing by a negative number reverses the symbol."
      },
      {
       "t": "The slope should be $-\\dfrac{1}{2}$",
       "fb": "$-x \\div (-2) = \\tfrac12 x$.",
       "ok": false,
       "y": "Changed the sign of the slope although $-x$ divided by $-2$ is positive."
      }
     ],
     "sol": [
      {
       "p": "Redo the division by $-2$ and watch the symbol."
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | half 0.5,-2 <= | pt 4,-2 s (4, −2)]]",
       "c": "For example, (4, −2) gives 4 + 4 = 8 ≥ 4, and it is below the line."
      },
      {
       "w": "$-2y \\ge -x + 4$",
       "r": "Subtract $x$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "the symbol stays"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$y \\le \\dfrac{1}{2}x - 2$",
       "r": "Divide by $-2$ and reverse the symbol.",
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
       "k": "The point $(0, -3)$ fits both $0 + 6 \\ge 4$ and $-3 \\le -2$."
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
         "p": "A point solves an inequality when its coordinates make it true, so substitute them."
        },
        {
         "w": "$-1 < 2(3) - 7$",
         "r": "Substitute $x = 3$ and $y = -1$.",
         "m": "M1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "the pair $(3, -1)$"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "w": "$-1 < -1$ is false, so it is not a solution",
         "r": "Note that the point is on the boundary line.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "$<$ leaves the line out"
          ]
         ],
         "y": "On a dashed line the two sides are equal, and $<$ or $>$ does not allow that."
        },
        {
         "f": "[[plot -2 8 -7 4 | grid | half 2,-7 < | pt 3,-1 n (3, −1)]]",
         "c": "(3, −1) is on the dashed line."
        },
        {
         "k": "A point just below, $(3, -2)$, gives $-2 < -1$, which is true."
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
         "p": "$y$ is already alone, so decide the line style and the side."
        },
        {
         "w": "The boundary is $y = -x + 2$, drawn solid",
         "r": "Use a solid line, because $\\ge$ includes it.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "$\\ge$"
          ]
         ],
         "y": "A solid line says that the points on it are solutions too."
        },
        {
         "w": "Shade above the line",
         "r": "Keep the points with $y$ greater than or equal to the line's value.",
         "m": "M1",
         "rules": [
          [
           "Shading above or below",
           "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
           "$\\ge$"
          ]
         ],
         "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | half -1,2 >=]]",
         "r": "Shade the whole side.",
         "m": "A1"
        },
        {
         "k": "At $(0, 0)$, below the line, $0 \\ge 2$ is false; at $(3, 3)$, above it, $3 \\ge -1$ is true."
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
         "p": "Solve for $y$ so that the line can be drawn, watching the sign when you divide."
        },
        {
         "w": "$-3y > -4x + 12$",
         "r": "Subtract $4x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$y < \\dfrac{4}{3}x - 4$",
         "r": "Divide by $-3$ and reverse the symbol.",
         "m": "A1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "dividing by $-3$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "Dashed line through $(0, -4)$ and $(3, 0)$, shaded below",
         "r": "Draw it dashed, because $<$ does not include the line.",
         "m": "A1",
         "rules": [
          [
           "Shading above or below",
           "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
           "$<$"
          ]
         ],
         "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | half 1.3333,-4 <]]",
         "r": "Shade below the dashed line.",
         "m": "A1"
        },
        {
         "k": "In the original, $(5, 0)$ gives $20 > 12$, which is true, and $(0, 0)$ gives $0 > 12$, which is false."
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
         "p": "Find the boundary's equation first, then read the line style and the shaded side."
        },
        {
         "w": "The line passes through $(0, 1)$ and $(2, 2)$: $\\; y = \\dfrac{1}{2}x + 1$",
         "r": "Read two grid points.",
         "m": "A1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = \\frac12$ and $b = 1$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "The line is solid and the shading is below",
         "r": "Choose the symbol $\\le$.",
         "m": "M1",
         "rules": [
          [
           "Shading above or below",
           "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
           "a solid line and shading below"
          ]
         ],
         "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
        },
        {
         "w": "$y \\le \\dfrac{1}{2}x + 1$",
         "r": "Write the inequality.",
         "m": "A1"
        },
        {
         "k": "The shaded point $(0, 0)$ gives $0 \\le 1$, true; the unshaded $(0, 3)$ gives $3 \\le 1$, false."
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
         "p": "\"At most\" caps the total, and time also has a natural lowest value."
        },
        {
         "w": "$s + m \\le 300$",
         "r": "Translate \"at most\" into a symbol.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at most"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$s \\ge 0$ and $m \\ge 0$",
         "r": "Note that times cannot be negative.",
         "m": "A1"
        },
        {
         "k": "Using $300$ minutes exactly, such as $200 + 100$, is allowed, and $301$ is not."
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
         "p": "A pair is possible only if it satisfies the inequality, so add the two times."
        },
        {
         "w": "$180 + 130 = 310$",
         "r": "Substitute both values.",
         "m": "M1"
        },
        {
         "w": "$310 > 300$, so it is not possible",
         "r": "Compare the total with the limit.",
         "m": "A1",
         "rules": [
          [
           "Solution of an inequality",
           "a value that makes the statement true",
           "$310 \\le 300$ is false"
          ]
         ],
         "y": "Substituting the value shows at once whether the statement holds."
        },
        {
         "f": "[[plot 0 350 0 350 | half -1,300 <= | pt 180,130 ne (180, 130) | xl sports s | yl music m]]",
         "c": ""
        },
        {
         "k": "After $180$ minutes of sports only $120$ remain, which is less than $130$."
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
         "p": "Put the point in and solve the inequality that is left for $k$."
        },
        {
         "w": "$3(2) - 2k \\le 10$",
         "r": "Substitute $x = 2$ and $y = k$.",
         "m": "M1"
        },
        {
         "w": "$-2k \\le 4$",
         "r": "Subtract $6$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$6$ is subtracted"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "w": "$k \\ge -2$",
         "r": "Divide by $-2$ and reverse the symbol.",
         "m": "A1",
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
         "f": "[[plot -8 8 -6 6 | grid | half 1.5,-5 >= | va 2 | pt 2,-2 e (2, −2)]]",
         "c": "On the line x = 2, the shaded part starts at y = −2."
        },
        {
         "k": "$k = 0$ gives $6 \\le 10$, true, but $k = -3$ gives $12 \\le 10$, false."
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
       "ok": false,
       "y": "Joined the shadings with \"or\" instead of \"and\"."
      },
      {
       "t": "The region where all the shaded sides overlap",
       "fb": "Every point there makes every inequality true.",
       "ok": true
      },
      {
       "t": "The part with no shading",
       "fb": "These points make every inequality false.",
       "ok": false,
       "y": "Picked the points that satisfy neither inequality."
      },
      {
       "t": "The point where the boundary lines cross",
       "fb": "This is only one corner, and it may not even be included.",
       "ok": false,
       "y": "Took the crossing of the boundary lines for the whole solution."
      }
     ],
     "sol": [
      {
       "p": "A system asks for all its inequalities at once. Picture what that means on a graph."
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | half 0.5,1 <= | half -1,0 >=]]",
       "c": "An example. The solution is the darkest region."
      },
      {
       "w": "A solution must make **every** inequality true",
       "r": "Read the word \"system\" as AND.",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         ""
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "The overlap of the shaded sides",
       "r": "Look for the darkest region on a graph."
      },
      {
       "k": "In the example, $(3, 0)$ satisfies $y \\le \\dfrac{1}{2}x + 1$ and $y \\ge -x$, and it lies in the darkest part."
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
       "ok": false,
       "y": "Let $y = 3$ pass the first test but broke the limit of the other, or misread $3 > 3$."
      },
      {
       "t": "$(4, 1)$",
       "fb": "$1 > 2$ is false.",
       "ok": false,
       "y": "Checked only $y \\le 3$ and missed the first inequality."
      },
      {
       "t": "$(1, 2)$",
       "fb": "$2 > -1$ and $2 \\le 3$ are both true.",
       "ok": true
      },
      {
       "t": "$(0, 4)$",
       "fb": "$4 \\le 3$ is false.",
       "ok": false,
       "y": "Checked only the first inequality and missed that $4$ exceeds $3$."
      }
     ],
     "sol": [
      {
       "p": "Test each point in both inequalities and keep the one that passes twice."
      },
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
       "r": "Test the second. Both must be true.",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "both are true at $(1, 2)$"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "k": "The others each fail once: $3 > 3$, $4 \\le 3$ and $1 > 2$ are all false."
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
       "ok": false,
       "y": "Shaded between the lines in the opposite direction to both symbols."
      },
      {
       "t": "All points",
       "fb": "A point between the lines fails both inequalities.",
       "ok": false,
       "y": "Thought that every point must satisfy at least one inequality, so all points work."
      },
      {
       "t": "The point where the lines cross",
       "fb": "Lines with slope $2$ and different intercepts never cross.",
       "ok": false,
       "y": "Looked for a crossing of lines that are parallel."
      },
      {
       "t": "No solution",
       "fb": "The lines are parallel, and the shaded sides point away from each other.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The two boundaries have the same slope, so check which side of each is wanted."
      },
      {
       "f": "[[plot -5 5 -6 7 | grid | half 2,3 > | half 2,-1 <]]",
       "c": "The shaded regions never overlap."
      },
      {
       "w": "$y$ must be above $2x + 3$ and below $2x - 1$",
       "r": "Read what each inequality asks. But $2x + 3$ is always greater than $2x - 1$.",
       "rules": [
        [
         "Shading above or below",
         "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
         "above the higher line and below the lower one"
        ]
       ],
       "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
      },
      {
       "w": "No solution",
       "r": "Conclude: the two shaded regions do not overlap.",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         ""
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "k": "At $x = 0$ it asks for $y > 3$ and $y < -1$ at the same time, which is impossible."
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
         "p": "Graph one inequality at a time, then keep only the overlap."
        },
        {
         "w": "Solid line $y = x - 3$, shaded above",
         "r": "Use a solid line, because $\\ge$ includes it.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "$\\ge$"
          ]
         ],
         "y": "A solid line says that the points on it are solutions too."
        },
        {
         "w": "Dashed line $y = -2x + 3$, shaded below",
         "r": "Use a dashed line, because $<$ leaves it out.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "$<$"
          ]
         ],
         "y": "On a dashed line the two sides are equal, and $<$ or $>$ does not allow that."
        },
        {
         "w": "[[plot -8 8 -6 6 | grid | half 1,-3 >= | half -2,3 <]]",
         "r": "The solution is the darker region, where the two shadings overlap.",
         "m": "A1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           ""
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "k": "The point $(0, 0)$ is in the darker part: $0 \\ge -3$ and $0 < 3$."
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
         "p": "Each point must pass both tests, so substitute it twice."
        },
        {
         "w": "$(0, 0)$: $\\; 0 \\ge -3$ and $0 < 3$ are both true, so yes",
         "r": "Test both inequalities.",
         "m": "A1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           "both true"
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "w": "$(2, -1)$: $\\; -1 \\ge -1$ is true, but $-1 < -1$ is false, so no",
         "r": "Note that this point is on the dashed line.",
         "m": "A1",
         "rules": [
          [
           "Boundary line",
           "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
           "$<$ leaves the line out"
          ]
         ],
         "y": "On a dashed line the two sides are equal, and $<$ or $>$ does not allow that."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | half 1,-3 >= | half -2,3 < | pt 0,0 nw (0, 0) | pt 2,-1 e (2, −1)]]",
         "c": "(2, −1) is where the two boundary lines meet, and the dashed line is not included."
        },
        {
         "k": "$(2, -1)$ is where $x - 3$ and $-2x + 3$ are equal, so it is the corner of the region."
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
         "p": "Treat each boundary separately: its equation, its line style and its shaded side."
        },
        {
         "w": "The slanted line passes through $(0, 2)$ and $(4, 0)$: $\\; y = -\\dfrac{1}{2}x + 2$",
         "r": "Find the equation of the first boundary.",
         "m": "M1",
         "rules": [
          [
           "Slope-intercept form",
           "$y = mx + b$",
           "$m = -\\frac12$ and $b = 2$"
          ]
         ],
         "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
        },
        {
         "w": "$y \\le -\\dfrac{1}{2}x + 2$",
         "r": "Choose $\\le$: the line is solid and the shading is below it.",
         "m": "A1",
         "rules": [
          [
           "Shading above or below",
           "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
           "below a solid line"
          ]
         ],
         "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
        },
        {
         "w": "The vertical line is $x = -3$",
         "r": "Note that every point on it has $x = -3$.",
         "m": "M1",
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
         "w": "$x > -3$",
         "r": "Choose $>$: the line is dashed and the shading is to the right.",
         "m": "A1"
        },
        {
         "k": "The darker point $(0, 0)$ gives $0 \\le 2$ and $0 > -3$, both true."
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
         "p": "The meeting point has the vertical line's $x$, so only its height is unknown."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | half -0.5,2 <= | halfx -3 > | pt -3,3.5 ne (−3, ?)]]",
         "c": "The boundary $x = -3$ is dashed, so its points are not solutions."
        },
        {
         "w": "$y = -\\dfrac{1}{2}(-3) + 2 = \\dfrac{7}{2}$",
         "r": "Put $x = -3$ into the first boundary.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x$ is replaced by $-3$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "The lines meet at $\\left(-3, \\dfrac{7}{2}\\right)$",
         "r": "Write both coordinates.",
         "m": "A1"
        },
        {
         "w": "It is not a solution",
         "r": "Test it: $x > -3$ does not include $x = -3$.",
         "m": "R1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           "one of the two is false"
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "k": "On the graph the corner is above $3$ and below $4$, on the dashed line."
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
         "p": "Turn each sentence about the sale into an inequality, then add the limits on counting."
        },
        {
         "w": "$2c + b \\le 14$",
         "r": "Total the hours: they are at most $14$.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at most"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$c + b \\ge 9$",
         "r": "Total the items: there are at least $9$.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at least"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$c \\ge 0$ and $b \\ge 0$",
         "r": "Note that the numbers cannot be negative.",
         "m": "A1"
        },
        {
         "k": "Baking $3$ cakes and $7$ trays takes $13$ hours and makes $10$ items, so all four hold."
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
         "p": "Each cake uses more time, so the most cakes come when both limits are just met."
        },
        {
         "w": "$2c + b = 14$ and $c + b = 9$",
         "r": "Find where the two boundary lines meet.",
         "m": "M1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           "the corner of the region"
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
        },
        {
         "w": "$c = 5$ and $b = 4$",
         "r": "Subtract the second equation from the first.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "with every sign of the second equation changed"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$5$ cakes: with $c = 6$, $b \\le 2$ but $b \\ge 3$, which is impossible",
         "r": "Test one more cake.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 10 0 16 | half -2,14 <= | half -1,9 >= | pt 5,4 ne (5, 4) | xl cakes c | yl trays b]]",
         "c": "The darkest region ends at (5, 4)."
        },
        {
         "k": "$5$ cakes and $4$ trays use exactly $14$ hours and make exactly $9$ items."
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
         "p": "Test both pairs in the system before comparing their money."
        },
        {
         "w": "$2(5) + 4 = 14$ and $5 + 4 = 9$; $\\; 2(0) + 14 = 14$ and $0 + 14 = 14 \\ge 9$: both are possible",
         "r": "Test each pair in the system.",
         "m": "A1",
         "rules": [
          [
           "System of inequalities",
           "a solution makes every inequality true at the same time",
           ""
          ]
         ],
         "y": "On a graph these are the points where all the shadings overlap."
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
        },
        {
         "k": "Per hour a tray earns $200$ baht and a cake $150$ baht, so using all $14$ hours on trays should win."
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
   "id": "r3-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The lines $y = x + 4$ and $y = -x + 2$ are graphed. Which point do they share?",
   "opts": [
    {
     "t": "$(1, 5)$",
     "fb": "This is on the first line only.",
     "ok": false,
     "y": "Checked the point in the first equation only."
    },
    {
     "t": "$(-1, 3)$",
     "fb": "$-1 + 4 = 3$ and $-(-1) + 2 = 3$.",
     "ok": true
    },
    {
     "t": "$(0, 3)$",
     "fb": "This is halfway between the $y$-intercepts, but on neither line.",
     "ok": false,
     "y": "Took the point midway between the two $y$-intercepts without testing it."
    },
    {
     "t": "$(3, -1)$",
     "fb": "This is on the second line only.",
     "ok": false,
     "y": "Checked the point in the second equation only."
    }
   ],
   "sol": [
    {
     "p": "Where two lines meet they have the same height, so set the right sides equal."
    },
    {
     "f": "[[plot -6 4 -2 7 | grid | line 1,4 | dash -1,2 | pt -1,3 n (−1, 3)]]",
     "c": ""
    },
    {
     "w": "$x + 4 = -x + 2$",
     "r": "Set the two heights equal.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$y$ is replaced by $x + 4$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "w": "$2x = -2$, so $x = -1$ and $y = 3$",
     "r": "Add $x$, subtract $4$, then divide by $2$."
    },
    {
     "k": "Both lines give height $3$ there: $-1 + 4$ and $1 + 2$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r3-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which substitution is correct for $x = 5 - 2y$ and $3x + y = 0$?",
   "opts": [
    {
     "t": "$3(5 - 2y) + x = 0$",
     "fb": "Replace $x$, and leave $y$ as it is.",
     "ok": false,
     "y": "Replaced $x$ and then left an $x$ behind in place of $y$."
    },
    {
     "t": "$3(5 - 2y) + y = 0$",
     "fb": "The whole expression for $x$ goes in a bracket.",
     "ok": true
    },
    {
     "t": "$5 - 2y + y = 0$",
     "fb": "The $3$ is missing.",
     "ok": false,
     "y": "Dropped the $3$ that stood in front of $x$."
    },
    {
     "t": "$15 - 2y + y = 0$",
     "fb": "The $3$ must multiply both terms.",
     "ok": false,
     "y": "Multiplied only the first term of the bracket by $3$."
    }
   ],
   "sol": [
    {
     "p": "The whole expression for $x$ goes where $x$ stood, and everything else stays."
    },
    {
     "w": "$3(5 - 2y) + y = 0$",
     "r": "Put $5 - 2y$ in place of $x$.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$x$ is replaced by $5 - 2y$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "w": "$15 - 5y = 0$, so $y = 3$ and $x = -1$",
     "r": "Expand, solve, then substitute back.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$3(5 - 2y) = 15 - 6y$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "f": "[[plot -5 4 -2 7 | grid | fn -0.5*x+2.5 | fd -3*x+0 | pt -1,3 ne (−1, 3)]]",
     "c": "The graphs meet at the same point."
    },
    {
     "k": "The pair $(-1, 3)$ satisfies $3x + y = 0$: $-3 + 3 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r3-a-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student subtracts $2x - 5y = 4$ from $2x + y = 10$ and gets $-4y = 6$. What is wrong?",
   "opts": [
    {
     "t": "The $x$-terms do not cancel",
     "fb": "$2x - 2x = 0$.",
     "ok": false,
     "y": "Thought the matching $x$-terms stay after subtracting."
    },
    {
     "t": "They should have added the equations",
     "fb": "Adding gives $4x - 4y = 14$, which removes nothing.",
     "ok": false,
     "y": "Changed to addition, which keeps both variables."
    },
    {
     "t": "$y - (-5y)$ is $6y$",
     "fb": "Subtracting a negative term adds it, so $6y = 6$.",
     "ok": true
    },
    {
     "t": "$10 - 4$ is not $6$",
     "fb": "The right side is correct.",
     "ok": false,
     "y": "Blamed the right side, although $10 - 4 = 6$ is correct."
    }
   ],
   "sol": [
    {
     "p": "Subtract term by term, keeping the second equation in brackets."
    },
    {
     "w": "$(2x + y) - (2x - 5y) = 10 - 4$",
     "r": "Use brackets when you subtract an equation.",
     "rules": [
      [
       "Adding equations",
       "if $p = q$ and $r = s$, then $p + r = q + s$",
       "with every sign of the second equation changed"
      ]
     ],
     "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
    },
    {
     "w": "$y + 5y = 6$, so $y = 1$",
     "r": "Note that $-(-5y) = +5y$."
    },
    {
     "w": "$2x + 1 = 10$, so $x = \\dfrac{9}{2}$",
     "r": "Substitute back."
    },
    {
     "f": "[[plot -2 8 -3 5 | grid | fn 0.4*x-0.8 | fd -2*x+10 | pt 4.5,1 e (9/2, 1)]]",
     "c": "The graphs meet at the same point."
    },
    {
     "k": "With $x = \\dfrac92$ and $y = 1$, the other equation gives $9 - 5 = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r3-a-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which description fits two lines with different slopes?",
   "opts": [
    {
     "t": "It depends on the $y$-intercepts",
     "fb": "Intercepts matter only when the slopes are equal.",
     "ok": false,
     "y": "Looked at the intercepts although the slopes already decide it."
    },
    {
     "t": "Infinitely many solutions: dependent",
     "fb": "This needs the same line twice.",
     "ok": false,
     "y": "Gave one line written twice the property of crossing lines."
    },
    {
     "t": "One solution: consistent and independent",
     "fb": "Lines with different slopes always cross once.",
     "ok": true
    },
    {
     "t": "No solution: inconsistent",
     "fb": "This needs equal slopes and different intercepts.",
     "ok": false,
     "y": "Gave parallel lines the property of lines that cross."
    }
   ],
   "sol": [
    {
     "p": "Different slopes mean the lines lean differently. Ask how often they can meet."
    },
    {
     "f": "[[plot -4 6 -3 6 | grid | line 1,1 | dash -0.5,3 | pt 1.333,2.333 e one solution]]",
     "c": ""
    },
    {
     "w": "Different slopes mean that the lines are not parallel",
     "r": "So they cross at exactly one point.",
     "rules": [
      [
       "Number of solutions of a system",
       "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
       "different slopes"
      ]
     ],
     "y": "Each solution is a point that the two lines share."
    },
    {
     "w": "Consistent and independent",
     "r": "Name it: there is a solution, and the lines are different.",
     "rules": [
      [
       "Names for systems",
       "consistent: at least one solution; inconsistent: none; dependent: both equations give the same line; independent: different lines",
       ""
      ]
     ],
     "y": "Consistent asks whether the equations can be true together. Dependent asks whether the second one adds anything new."
    },
    {
     "k": "For $y = x + 1$ and $y = -x + 1$, both cross the $y$-axis at $1$ and still meet just once."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r3-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "A rope of $50$ m is cut into two pieces. One piece is $8$ m longer than the other. Which system is correct?",
   "opts": [
    {
     "t": "$x - y = 50$ and $x + y = 8$",
     "fb": "The sum and the difference are swapped.",
     "ok": false,
     "y": "Gave the total to the difference and the difference to the total."
    },
    {
     "t": "$x + y = 50$ and $x = 8y$",
     "fb": "\"$8$ m longer\" is an addition.",
     "ok": false,
     "y": "Read \"$8$ m longer\" as \"$8$ times as long\"."
    },
    {
     "t": "$x + y = 58$ and $x = y$",
     "fb": "The pieces are not equal.",
     "ok": false,
     "y": "Added the extra $8$ to the total and made the pieces equal."
    },
    {
     "t": "$x + y = 50$ and $x = y + 8$",
     "fb": "The pieces add to $50$, and $x$ is the longer one.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Turn each of the two facts about the rope into its own equation."
    },
    {
     "w": "Sum: $x + y = 50$",
     "r": "Join the two pieces to make the whole rope."
    },
    {
     "f": "[[geo auto 300 130 | poly 0,0 4.4,0 4.4,1.2 0,1.2 | name 2.2,0.6 y | part 4.4,0 6.2,0 6.2,1.2 4.4,1.2 | name 5.3,0.6 8 | name -0.51,0.6 x | poly 0,-1.75 4.4,-1.75 4.4,-0.55 0,-0.55 | name 2.2,-1.15 y | name -0.51,-1.15 y]]",
     "c": "One piece is $8$ m longer."
    },
    {
     "w": "Difference: $x = y + 8$",
     "r": "Start with the shorter piece and add $8$."
    },
    {
     "w": "$y = 21$ and $x = 29$",
     "r": "Solve, using $2y + 8 = 50$.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$x$ is replaced by $y + 8$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "k": "The two pieces, $29$ m and $21$ m, use the whole rope and differ by $8$ m."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r3-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has this graph?\n\n[[plot -8 8 -6 6 | grid | half 2,-1 >]]",
   "opts": [
    {
     "t": "$y \\ge 2x - 1$",
     "fb": "This needs a solid line.",
     "ok": false,
     "y": "Used a symbol that includes the line, although the line is dashed."
    },
    {
     "t": "$y > 2x - 1$",
     "fb": "The line is dashed and the shading is above.",
     "ok": true
    },
    {
     "t": "$y > -x + 2$",
     "fb": "The slope is $2$ and the $y$-intercept is $-1$.",
     "ok": false,
     "y": "Misread the slope and the intercept of the dashed line."
    },
    {
     "t": "$y < 2x - 1$",
     "fb": "This shades below the line.",
     "ok": false,
     "y": "Picked the symbol for the side below the line."
    }
   ],
   "sol": [
    {
     "p": "Read the boundary first, then its line style and the shaded side."
    },
    {
     "w": "Boundary: $y = 2x - 1$",
     "r": "Read the $y$-intercept, $-1$, and the slope, $2$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = 2$ and $b = -1$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "f": "[[plot -8 8 -6 6 | grid | half 2,-1 > | pt 0,0 nw (0, 0)]]",
     "c": "The test point is in the shaded part."
    },
    {
     "w": "$(0, 0)$ is shaded: $0 > -1$ is true",
     "r": "Test a point to check the symbol.",
     "rules": [
      [
       "Test point",
       "a point that makes the inequality true lies in the shaded region",
       "$(0, 0)$"
      ]
     ],
     "y": "The boundary splits the plane, and all points on one side give the same result."
    },
    {
     "k": "An unshaded point such as $(3, 0)$ gives $0 > 5$, which is false."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r3-a-s-m7",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which system describes \"$x$ and $y$ are positive and their sum is less than $10$\"?",
   "opts": [
    {
     "t": "$x > 0$, $y > 0$ and $x + y \\le 10$",
     "fb": "\"Less than\" does not include $10$.",
     "ok": false,
     "y": "Allowed the sum to equal $10$, which is not \"less than\"."
    },
    {
     "t": "$x \\ge 0$, $y \\ge 0$ and $x + y < 10$",
     "fb": "Zero is not positive.",
     "ok": false,
     "y": "Allowed $0$, which is not a positive number."
    },
    {
     "t": "$x > 0$, $y > 0$ and $x + y < 10$",
     "fb": "Each condition is one inequality.",
     "ok": true
    },
    {
     "t": "$xy > 0$ and $x + y < 10$",
     "fb": "$xy > 0$ also allows two negative numbers.",
     "ok": false,
     "y": "Used a product that two negative numbers would also pass."
    }
   ],
   "sol": [
    {
     "p": "Translate the sentence one condition at a time and watch whether the ends count."
    },
    {
     "f": "[[plot -3 12 -3 12 | grid | tri 0,0 10,0 0,10 | dash -1,10]]",
     "c": "The region is inside the triangle. Its edges are not included."
    },
    {
     "w": "Positive: $x > 0$ and $y > 0$",
     "r": "Translate the first condition.",
     "rules": [
      [
       "Words for inequalities",
       "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
       "positive means more than $0$"
      ]
     ],
     "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
    },
    {
     "w": "Sum less than $10$: $x + y < 10$",
     "r": "Require all three together.",
     "rules": [
      [
       "System of inequalities",
       "a solution makes every inequality true at the same time",
       ""
      ]
     ],
     "y": "On a graph these are the points where all the shadings overlap."
    },
    {
     "k": "The point $(5, 4)$ passes all three, while $(0, 4)$ and $(6, 4)$ each fail one."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r3-a-s-f1",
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
       "p": "Rewrite both equations with $y$ alone, then draw the two lines."
      },
      {
       "w": "$y = x + 3$",
       "r": "Write the first equation in slope-intercept form.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 1$ and $b = 3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = -\\dfrac{1}{3}x - 1$",
       "r": "Do the same with the second.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\frac13$ and $b = -1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "[[plot -7 5 -4 6 | grid | line 1,3 | dash -0.333,-1 | pt -3,0 n (−3, 0)]]",
       "r": "Draw both lines.",
       "m": "M1"
      },
      {
       "w": "$(-3, 0)$",
       "r": "Read the meeting point.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         ""
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "$-3 - 0 = -3$ and $-3 + 3(0) = -3$, so both originals hold."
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
   "id": "r3-a-s-f2",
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
       "p": "The $y$ in $5x + y = -4$ has coefficient $1$, so isolate it."
      },
      {
       "w": "$y = -5x - 4$",
       "r": "Solve the first equation for $y$.",
       "m": "M1"
      },
      {
       "w": "$3x - 2(-5x - 4) = -18$",
       "r": "Substitute into the second equation, with brackets.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ is replaced by $-5x - 4$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$13x + 8 = -18$, so $x = -2$",
       "r": "Expand, subtract $8$, then divide by $13$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-2(-5x - 4) = 10x + 8$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = -5(-2) - 4 = 6$, so $(-2, 6)$",
       "r": "Substitute back.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 3 -5 10 | grid | line -5,-4 | dash 1.5,9 | pt -2,6 e (−2, 6)]]",
       "c": ""
      },
      {
       "k": "Both originals hold: $-10 + 6 = -4$ and $-6 - 12 = -18$."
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
   "id": "r3-a-s-f3",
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
       "p": "Neither variable cancels yet, so scale both equations to give $12y$ in each."
      },
      {
       "w": "$8x + 12y = 36$ and $15x + 12y = 15$",
       "r": "Multiply the first equation by $4$ and the second by $3$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $4$ and by $3$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$7x = -21$, so $x = -3$",
       "r": "Subtract the first from the second, then divide by $7$.",
       "m": "A1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "with every sign of the subtracted equation changed"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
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
      },
      {
       "k": "The second original equation gives $5(-3) + 4(5) = 5$."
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
   "id": "r3-a-s-f4",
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
       "p": "Write both lines in the same form and compare slopes and intercepts."
      },
      {
       "w": "$-3y = -2x + 6$, so $y = \\dfrac{2}{3}x - 2$",
       "r": "Write the second equation in slope-intercept form.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\frac23$ and $b = -2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "No solution; inconsistent",
       "r": "Note the equal slopes and different intercepts: the lines are parallel.",
       "m": "A1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "same slope, different intercepts"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "f": "[[plot -4 6 -5 4 | grid | line 0.667,-1 | dash 0.6667,-2]]",
       "c": ""
      },
      {
       "k": "Putting $y = \\dfrac23x - 1$ into $2x - 3y = 6$ gives $3 = 6$, which is false."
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
       "p": "Look for one equation being a multiple of the other."
      },
      {
       "w": "$-3(x + 5y) = -3(4)$ gives $-3x - 15y = -12$",
       "r": "Multiply the first equation by $-3$ and compare.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $-3$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "Infinitely many solutions; consistent",
       "r": "Conclude: both equations give the same line.",
       "m": "A1",
       "rules": [
        [
         "Names for systems",
         "consistent: at least one solution; inconsistent: none; dependent: both equations give the same line; independent: different lines",
         ""
        ]
       ],
       "y": "Consistent asks whether the equations can be true together. Dependent asks whether the second one adds anything new."
      },
      {
       "k": "The points $(4, 0)$ and $(-1, 1)$ satisfy both equations."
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
   "id": "r3-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Theater seats",
   "stem": "A theater has $420$ seats. A seat at the front costs $250$ baht and a seat at the back costs $150$ baht. A full theater earns $77\\,000$ baht.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write a system of equations.",
     "sol": [
      {
       "p": "One equation counts the seats and the other counts the money."
      },
      {
       "w": "$f + b = 420$",
       "r": "Let $f$ and $b$ be the numbers of front and back seats.",
       "m": "A1"
      },
      {
       "w": "$250f + 150b = 77\\,000$",
       "r": "Multiply each number of seats by its price.",
       "m": "A1"
      },
      {
       "k": "The first equation is in seats and the second in baht, so each side has matching units."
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
       "p": "Scale the seat equation by $150$ so that the back seats cancel."
      },
      {
       "w": "$150f + 150b = 63\\,000$",
       "r": "Multiply the first equation by $150$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "by $150$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$100f = 14\\,000$, so $f = 140$",
       "r": "Subtract this from the second equation.",
       "m": "A1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "with every sign of the subtracted equation changed"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$b = 420 - 140 = 280$",
       "r": "Substitute back.",
       "m": "A1"
      },
      {
       "k": "Front seats bring $35\\,000$ baht and back seats $42\\,000$, which fills the $77\\,000$."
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
   "id": "r3-a-s-f6",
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
       "p": "Draw the boundary from its two intercepts, then test one point to choose the side."
      },
      {
       "w": "$(5, 0)$ and $(0, 2)$",
       "r": "Find the intercepts of the boundary, $2x + 5y = 10$.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "one variable is $0$ at each"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "Solid line",
       "r": "Include the line, because of $\\le$.",
       "m": "A1",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "$\\le$"
        ]
       ],
       "y": "A solid line says that the points on it are solutions too."
      },
      {
       "w": "$2(0) + 5(0) = 0 \\le 10$ is true",
       "r": "Shade the side with $(0, 0)$.",
       "m": "M1",
       "rules": [
        [
         "Test point",
         "a point that makes the inequality true lies in the shaded region",
         "$(0, 0)$"
        ]
       ],
       "y": "The boundary splits the plane, and all points on one side give the same result."
      },
      {
       "w": "[[plot -4 8 -3 5 | grid | half -0.4,2 <= | pt 5,0 ne (5, 0) | pt 0,2 ne (0, 2)]]",
       "r": "Shade the whole side.",
       "m": "A1"
      },
      {
       "k": "The point $(5, 2)$, above the line, gives $20 \\le 10$, which is false."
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
   "id": "r3-a-s-f7",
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
       "p": "Take the two inequalities one at a time, then keep the overlap."
      },
      {
       "w": "Dashed line $y = x + 2$, shaded below",
       "r": "Use a dashed line, because $<$ leaves it out.",
       "m": "A1",
       "rules": [
        [
         "Shading above or below",
         "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
         "$<$"
        ]
       ],
       "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
      },
      {
       "w": "Solid line $y = -\\dfrac{1}{4}x - 3$, shaded above",
       "r": "Use a solid line, because $\\ge$ includes it.",
       "m": "A1",
       "rules": [
        [
         "Shading above or below",
         "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
         "$\\ge$"
        ]
       ],
       "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
      },
      {
       "w": "[[plot -8 8 -6 6 | grid | half 1,2 < | half -0.25,-3 >=]]",
       "r": "The darker region is the solution.",
       "m": "A1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         ""
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "k": "The point $(0, 0)$ lies in it: $0 < 2$ and $0 \\ge -3$."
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
       "p": "A meeting point must lie on both boundaries, and a solution must also pass both inequalities."
      },
      {
       "w": "$-4 + 2 = -2$ and $-\\dfrac{1}{4}(-4) - 3 = -2$",
       "r": "Substitute $x = -4$ into both boundaries.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "on both boundaries"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "It is not a solution, because $-2 < -2$ is false",
       "r": "Check the first inequality: the point is on the dashed line.",
       "m": "R1",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "$<$ leaves the line out"
        ]
       ],
       "y": "On a dashed line the two sides are equal, and $<$ or $>$ does not allow that."
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | half 1,2 < | half -0.25,-3 >= | pt -4,-2 w (−4, −2)]]",
       "c": ""
      },
      {
       "k": "Solving $x + 2 = -\\dfrac14x - 3$ gives $\\dfrac54x = -5$, so $x = -4$."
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
   "id": "r3-a-s-f8",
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
       "p": "Each gym has a fixed fee and the same charge every month."
      },
      {
       "w": "$y = 900x + 500$",
       "r": "Use the monthly charge as the slope and the joining fee as the intercept.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 900$ and $b = 500$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y = 700x + 1700$",
       "r": "Do the same for Gym B.",
       "m": "A1"
      },
      {
       "k": "After one month the gyms have charged $1400$ and $2400$ baht, fee included."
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
       "p": "\"The same cost\" means the two expressions for $y$ are equal."
      },
      {
       "w": "$900x + 500 = 700x + 1700$",
       "r": "Set the two costs equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ is replaced by $900x + 500$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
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
      },
      {
       "k": "Gym B gives the same total: $700(6) + 1700 = 5900$."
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
       "p": "One year is $12$ months, so work out both totals there."
      },
      {
       "w": "Gym A: $900(12) + 500 = 11\\,300$. Gym B: $700(12) + 1700 = 10\\,100$",
       "r": "Substitute $x = 12$.",
       "m": "M1"
      },
      {
       "w": "Gym B, by $1200$ baht",
       "r": "Subtract.",
       "m": "A1"
      },
      {
       "k": "After month $6$, B gains $200$ baht a month on A, and six months of that is $1200$."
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
       "p": "The totals are never equal if the two cost lines never meet for any number of months."
      },
      {
       "w": "$900x + 500 = px + 1700$ has no solution",
       "r": "Choose $p$ to make the lines parallel.",
       "m": "M1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "same slope, different intercepts"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "w": "$p = 900$",
       "r": "Copy Gym A's slope.",
       "m": "A1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_2 = 900$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "Gym B is then always $1200$ baht more",
       "r": "Compare the intercepts, $500$ and $1700$.",
       "m": "R1"
      },
      {
       "n": "A price above $900$ also gives no meeting point for $x \\ge 0$, because Gym B would start higher and rise faster."
      },
      {
       "k": "With $p = 900$ the equation becomes $500 = 1700$, which is false for every $x$."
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
   "id": "r3-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A triangle of solutions",
   "stem": "A region is given by $x \\ge -2$, $y \\ge x - 1$ and $x + 2y \\le 10$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find where $x = -2$ meets each of the other two boundary lines.",
     "sol": [
      {
       "p": "Each meeting point has $x = -2$, so only the two heights are needed."
      },
      {
       "w": "$y = -2 - 1 = -3$, so $(-2, -3)$",
       "r": "Put $x = -2$ into $y = x - 1$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x$ is replaced by $-2$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$-2 + 2y = 10$, so $y = 6$ and the point is $(-2, 6)$",
       "r": "Put $x = -2$ into $x + 2y = 10$.",
       "m": "A1"
      },
      {
       "k": "Both points are on the vertical line, $9$ units apart."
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
       "p": "One boundary already gives $y$, so substitute it into the other."
      },
      {
       "w": "$x + 2(x - 1) = 10$",
       "r": "Substitute for $y$.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ is replaced by $x - 1$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "f": "[[plot -5 8 -5 8 | grid | tri -2,-3 4,3 -2,6 | vl -2 | line 1,-1 | line -0.5,5 | pt -2,-3 e (−2, −3) | pt -2,6 ne (−2, 6) | pt 4,3 e ?]]",
       "c": "The third corner is where the two slanted lines meet."
      },
      {
       "w": "$3x = 12$, so $x = 4$",
       "r": "Expand, add $2$, then divide by $3$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2(x - 1) = 2x - 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = 4 - 1 = 3$, so $(4, 3)$",
       "r": "Substitute back.",
       "m": "A1"
      },
      {
       "k": "$(4, 3)$ fits the slanted boundary: $4 + 6 = 10$."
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
       "p": "A point is in the region only if all three inequalities hold."
      },
      {
       "f": "[[plot -5 8 -5 8 | grid | tri -2,-3 4,3 -2,6 | vl -2 | line 1,-1 | line -0.5,5 | pt 1,5 ne (1, 5)]]",
       "c": "The point is just outside the triangle."
      },
      {
       "w": "$1 \\ge -2$ and $5 \\ge 0$ are true, but $1 + 2(5) = 11$",
       "r": "Test each inequality.",
       "m": "M1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "all three must be true"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "$11 \\le 10$ is false, so it is not in the region",
       "r": "Judge the third test.",
       "m": "A1"
      },
      {
       "k": "On the line $x = 1$ the region stops at height $4.5$, below $5$."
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
       "p": "Two corners share $x = -2$, so take that side as the base."
      },
      {
       "w": "Base: $6 - (-3) = 9$, along $x = -2$",
       "r": "Measure between the two corners on the vertical line.",
       "m": "M1"
      },
      {
       "w": "Height: $4 - (-2) = 6$",
       "r": "Measure across from the line $x = -2$ to the third corner.",
       "m": "A1"
      },
      {
       "w": "Area $= \\dfrac{1}{2}(9)(6) = 27$ square units",
       "r": "Take half of base times height.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 9$ and $h = 6$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "The rectangle from $x = -2$ to $4$ and $y = -3$ to $6$ has area $54$, twice the triangle."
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
 ],
 "setb": [
  {
   "id": "r3-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which system has the solution $(2, -1)$?",
   "opts": [
    {
     "t": "$x - y = 1$ and $2x - y = 5$",
     "fb": "Test the point in the first equation.",
     "ok": false,
     "y": "The second equation works, but $2 - (-1) = 3$, not $1$."
    },
    {
     "t": "$x + y = 3$ and $2x - y = 3$",
     "fb": "Be careful with the sign of $-1$.",
     "ok": false,
     "y": "Used $y = 1$ in place of $y = -1$."
    },
    {
     "t": "$x + y = 1$ and $2x - y = 5$",
     "fb": "$2 - 1 = 1$ and $4 + 1 = 5$.",
     "ok": true
    },
    {
     "t": "$x + y = 1$ and $2x + y = 5$",
     "fb": "Test the point in the second equation.",
     "ok": false,
     "y": "The first equation works, but $2(2) + (-1) = 3$, not $5$."
    }
   ],
   "sol": [
    {
     "p": "You do not have to solve four systems. Put the point into each equation and look for a pair that both work."
    },
    {
     "w": "$2 + (-1) = 1$",
     "r": "Test $(2, -1)$ in $x + y = 1$.",
     "rules": [
      [
       "Solution of a system",
       "the values that make both equations true at once",
       "$x = 2$, $y = -1$"
      ]
     ],
     "y": "On a graph those values are a point on both lines, which is where the lines cross."
    },
    {
     "w": "$2(2) - (-1) = 4 + 1 = 5$",
     "r": "Test the same point in $2x - y = 5$."
    },
    {
     "f": "[[plot -2 6 -5 4 | grid | fn -1*x+1 | fd 2*x-5 | pt 2,-1 e (2, −1)]]",
     "c": "Both lines go through $(2, -1)$."
    },
    {
     "k": "Adding the two equations gives $3x = 6$, so $x = 2$ is the only possible value."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student solves $y = 2x - 3$ and $4x - 5y = 9$. Which line is correct after the substitution and expanding?",
   "opts": [
    {
     "t": "$4x - 10x - 3 = 9$",
     "fb": "The $-5$ multiplies the whole bracket.",
     "ok": false,
     "y": "Multiplied only $2x$ by $-5$ and left the $-3$ as it was."
    },
    {
     "t": "$4x - 5(2x) = 9 - 3$",
     "fb": "The $-3$ belongs to the expression for $y$.",
     "ok": false,
     "y": "Moved the $-3$ out of the bracket without multiplying it by $-5$."
    },
    {
     "t": "$4x - 10x - 15 = 9$",
     "fb": "Multiply $-5$ by $-3$.",
     "ok": false,
     "y": "Gave the wrong sign to the last product. Two negatives multiply to a positive."
    },
    {
     "t": "$4x - 10x + 15 = 9$",
     "fb": "$-5(2x - 3) = -10x + 15$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The whole expression for $y$ goes in a bracket, so the $-5$ has two terms to multiply."
    },
    {
     "w": "$4x - 5(2x - 3) = 9$",
     "r": "Replace $y$ with $2x - 3$, in a bracket.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "$y$ and $2x - 3$ are equal"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "w": "$4x - 10x + 15 = 9$",
     "r": "Expand the bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$-5$ multiplies both $2x$ and $-3$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "f": "[[plot -3 5 -5 4 | grid | fn 2*x-3 | fd 0.8*x-1.8 | pt 1,-1 se (1, −1)]]",
     "c": "The graphs meet at the same point."
    },
    {
     "k": "This gives $x = 1$ and $y = -1$, and $4(1) - 5(-1) = 9$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-m3",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which step removes $y$ from $3x + 2y = 7$ and $5x - 6y = 21$ in one addition?",
   "opts": [
    {
     "t": "Multiply the second equation by $3$, then add",
     "fb": "Work out the $y$-terms.",
     "ok": false,
     "y": "This gives $2y$ and $-18y$, which are even further from cancelling."
    },
    {
     "t": "Multiply the first equation by $3$, then add",
     "fb": "This makes $6y$ and $-6y$.",
     "ok": true
    },
    {
     "t": "Multiply the first equation by $-3$, then add",
     "fb": "Work out the $y$-terms.",
     "ok": false,
     "y": "This gives $-6y$ and $-6y$, which add to $-12y$. They need opposite signs."
    },
    {
     "t": "Add the equations as they are",
     "fb": "Work out $2y + (-6y)$.",
     "ok": false,
     "y": "This leaves $-4y$. The terms cancel only when their sizes match."
    }
   ],
   "sol": [
    {
     "p": "Terms cancel in an addition when they are opposites. Look at $2y$ and $-6y$ and make one match the other."
    },
    {
     "w": "$9x + 6y = 21$",
     "r": "Multiply every term of the first equation by $3$.",
     "rules": [
      [
       "Scaling an equation",
       "multiplying both sides by the same nonzero number keeps the solutions",
       "the multiplier is $3$"
      ]
     ],
     "y": "A balance stays level when everything on both sides is scaled alike."
    },
    {
     "w": "$14x = 42$",
     "r": "Add $5x - 6y = 21$, so that $6y$ and $-6y$ cancel.",
     "rules": [
      [
       "Adding equations",
       "if $p = q$ and $r = s$, then $p + r = q + s$",
       "the left sides are added and the right sides are added"
      ]
     ],
     "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
    },
    {
     "f": "[[plot -2 7 -5 4 | grid | fn -1.5*x+3.5 | fd 0.833333*x-3.5 | pt 3,-1 e (3, −1)]]",
     "c": "The graphs meet at the same point."
    },
    {
     "k": "This gives $x = 3$ and $y = -1$, and $5(3) - 6(-1) = 21$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "For which value of $k$ do $y = 3x + k$ and $6x - 2y = 8$ have infinitely many solutions?",
   "opts": [
    {
     "t": "$8$",
     "fb": "Write the second equation with $y$ alone.",
     "ok": false,
     "y": "Took the constant from standard form. It is the intercept only after $y$ is alone."
    },
    {
     "t": "No value of $k$",
     "fb": "Compare the slopes of the two lines.",
     "ok": false,
     "y": "The slopes are equal, so the right intercept does make them the same line."
    },
    {
     "t": "$4$",
     "fb": "Be careful with signs when you divide by $-2$.",
     "ok": false,
     "y": "Made a sign slip: $\\dfrac{8}{-2}$ is negative. With $k = 4$ the lines are parallel."
    },
    {
     "t": "$-4$",
     "fb": "Then both equations describe $y = 3x - 4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Infinitely many solutions means one line written in two ways. Put the second equation in the same form as the first."
    },
    {
     "w": "$-2y = -6x + 8$, so $y = 3x - 4$",
     "r": "Subtract $6x$, then divide every term by $-2$.",
     "rules": [
      [
       "Slope-intercept form",
       "$y = mx + b$",
       "$m = 3$, $b = -4$"
      ]
     ],
     "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
    },
    {
     "w": "$k = -4$",
     "r": "Match the intercepts, because the slopes are already equal.",
     "rules": [
      [
       "Number of solutions of a system",
       "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
       "same slope and same intercept"
      ]
     ],
     "y": "Each solution is a point that the two lines share."
    },
    {
     "f": "[[plot -3 5 -8 6 | grid | fn 3*x-4 | pt 0,-4 e (0, k)]]",
     "c": "With this $k$ both equations draw the same line."
    },
    {
     "k": "The point $(0, -4)$ fits the second equation too: $6(0) - 2(-4) = 8$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which situation is described by $x + y = 12$ and $20x + 50y = 360$?",
   "opts": [
    {
     "t": "$20$ pens and $50$ books cost $360$ baht, and there are $12$ kinds",
     "fb": "$x$ and $y$ are added to make $12$.",
     "ok": false,
     "y": "Read the prices as numbers of items."
    },
    {
     "t": "$12$ banknotes of $20$ baht and some of $50$ baht are worth $360$ baht",
     "fb": "Which number of notes is $12$ in the first equation?",
     "ok": false,
     "y": "Here $12$ would be $x$ alone, but the equation says that both kinds together make $12$."
    },
    {
     "t": "A pen and a book cost $12$ baht together, and $360$ of them are sold",
     "fb": "Work out what $20x$ would mean.",
     "ok": false,
     "y": "Mixed up the total value with a number of items."
    },
    {
     "t": "$12$ banknotes, some of $20$ baht and some of $50$ baht, are worth $360$ baht",
     "fb": "$x$ and $y$ count the two kinds of note.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The first equation adds two unknown numbers. The second multiplies each of them by a value, so $20$ and $50$ belong to one item each."
    },
    {
     "w": "$x + y = 12$: there are $12$ items",
     "r": "Read the first equation as a count."
    },
    {
     "w": "$20x + 50y = 360$: the items are worth $360$",
     "r": "Read the second equation as a value: number times value for each kind."
    },
    {
     "k": "$8$ notes of $20$ baht and $4$ notes of $50$ baht are $12$ notes worth $160 + 200 = 360$ baht."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which description fits the graph of $3x - y \\ge 2$?",
   "opts": [
    {
     "t": "Solid line $y = 3x - 2$, shaded below",
     "fb": "Rewriting gives $y \\le 3x - 2$.",
     "ok": true
    },
    {
     "t": "Solid line $y = 3x + 2$, shaded below",
     "fb": "Find the $y$-intercept again.",
     "ok": false,
     "y": "Changed the sign of $3x$ correctly but not the sign of the constant."
    },
    {
     "t": "Solid line $y = 3x - 2$, shaded above",
     "fb": "Test the point $(0, 0)$.",
     "ok": false,
     "y": "Forgot to reverse the symbol when dividing by $-1$."
    },
    {
     "t": "Dashed line $y = 3x - 2$, shaded below",
     "fb": "Look at the symbol again.",
     "ok": false,
     "y": "A dashed line leaves the boundary out, but $\\ge$ includes it."
    }
   ],
   "sol": [
    {
     "p": "Get $y$ alone first. Watch what happens to the symbol, because the $y$-term is negative."
    },
    {
     "w": "$-y \\ge -3x + 2$, so $y \\le 3x - 2$",
     "r": "Subtract $3x$, then multiply by $-1$ and reverse the symbol.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "$c = -1$"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "w": "Solid line, shaded below",
     "r": "Use $\\le$: the line is included, and smaller $y$-values are wanted.",
     "rules": [
      [
       "Boundary line",
       "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
       "the symbol is $\\le$"
      ],
      [
       "Shading above or below",
       "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
       "$\\le$ shades below"
      ]
     ],
     "y": "A solid line says that the points on it are solutions too.\nA point above the line has a greater $y$-value than the line has at the same $x$."
    },
    {
     "f": "[[plot -4 6 -6 6 | grid | half 3,-2 <=]]",
     "c": ""
    },
    {
     "k": "The point $(3, 0)$ is in the shaded side, and $3(3) - 0 = 9 \\ge 2$ is true."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which system has the darker region as its solution?\n\n[[plot -6 6 -5 7 | grid | half -1,2 < | halfx -1 >=]]",
   "opts": [
    {
     "t": "$y < -x + 2$ and $x \\ge -1$",
     "fb": "Below the dashed line, and on or to the right of the solid line.",
     "ok": true
    },
    {
     "t": "$y < -x + 2$ and $x \\le -1$",
     "fb": "Test the point $(0, 0)$, which is in the region.",
     "ok": false,
     "y": "Chose the left side of the vertical line, but the region is on its right."
    },
    {
     "t": "$y > -x + 2$ and $x \\ge -1$",
     "fb": "Test the point $(0, 0)$, which is in the region.",
     "ok": false,
     "y": "Read the side of the slanted line the wrong way round."
    },
    {
     "t": "$y \\le -x + 2$ and $x > -1$",
     "fb": "Compare the dashed line and the solid line.",
     "ok": false,
     "y": "Swapped the two kinds of boundary: dashed means not included."
    }
   ],
   "sol": [
    {
     "p": "Take one boundary at a time. For each one decide solid or dashed, then which side."
    },
    {
     "w": "Slanted line, dashed, shaded below: $y < -x + 2$",
     "r": "Read the intercept $2$ and the slope $-1$.",
     "rules": [
      [
       "Boundary line",
       "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
       "dashed means $<$ or $>$"
      ]
     ],
     "y": "A solid line says that the points on it are solutions too."
    },
    {
     "w": "Vertical line, solid, shaded to the right: $x \\ge -1$",
     "r": "Read the line through $-1$ on the $x$-axis.",
     "rules": [
      [
       "System of inequalities",
       "a solution makes every inequality true at the same time",
       "the darker region makes both true"
      ]
     ],
     "y": "On a graph these are the points where all the shadings overlap."
    },
    {
     "k": "The point $(0, 0)$ is in the darker region, and $0 < 2$ and $0 \\ge -1$ are both true."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "One line is drawn",
   "stem": "The line $p$ is drawn on this graph.\n\n[[plot -7 7 -4 7 | grid | line -0.5,1 | pt 0,1 ne (0, 1) | pt 2,0 ne (2, 0) | name 5,-0.8 p]]",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write the equation of $p$ in slope-intercept form.",
     "sol": [
      {
       "p": "Both intercepts are marked, so the starting height and the slope can be read."
      },
      {
       "w": "$y = -\\dfrac{1}{2}x + 1$",
       "r": "Start at $1$ and go down $1$ for every $2$ across.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -\\tfrac12$, $b = 1$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "At $x = 2$ the height is $-1 + 1 = 0$, the other marked point."
      }
     ],
     "ans": "$y = -\\dfrac{1}{2}x + 1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Add the line $2x - y = -6$ to the graph, and write the solution of the system.",
     "sol": [
      {
       "p": "The new line is easiest to draw once $y$ is alone. The solution is the point on both lines."
      },
      {
       "w": "$y = 2x + 6$",
       "r": "Subtract $2x$, then multiply every term by $-1$.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 2$, $b = 6$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "[[plot -7 7 -4 7 | grid | line -0.5,1 | line 2,6 | pt -2,2 w (−2, 2) | name 5,-0.8 p]]",
       "r": "Start at $(0, 6)$ and go down $2$ for each step to the left.",
       "m": "A1"
      },
      {
       "w": "$(-2, 2)$",
       "r": "Read the point where the lines cross.",
       "m": "A1",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "$x = -2$, $y = 2$"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "k": "The point fits both equations: $2(-2) - 2 = -6$, and $-\\tfrac12(-2) + 1 = 2$."
      }
     ],
     "ans": "$(-2, 2)$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Two angles",
   "stem": "Two angles, $x^\\circ$ and $y^\\circ$, make a right angle together. This gives the system $x + y = 90$ and $y = 3x - 6$.\n\n[[geo auto | seg 0,0 6,0 | seg 0,0 0,6 | seg 0,0 5.48,2.44 | ang 0,0 6,0 5.48,2.44 x° | ang 0,0 5.48,2.44 0,6 y°]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve the system by substitution, and write the size of each angle.",
     "sol": [
      {
       "p": "The second equation already gives $y$ in terms of $x$, so it can go straight into the first one."
      },
      {
       "w": "$x + (3x - 6) = 90$",
       "r": "Replace $y$ with $3x - 6$.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ and $3x - 6$ are equal"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$4x - 6 = 90$, so $4x = 96$",
       "r": "Combine like terms, then add $6$.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$x + 3x = 4x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$x = 24$",
       "r": "Divide both sides by $4$.",
       "m": "A1"
      },
      {
       "w": "$y = 3(24) - 6 = 66$",
       "r": "Put $x = 24$ into the second equation.",
       "m": "A1"
      },
      {
       "f": "[[geo auto | seg 0,0 6,0 | seg 0,0 0,6 | seg 0,0 5.48,2.44 | ang 0,0 6,0 5.48,2.44 24° | ang 0,0 5.48,2.44 0,6 66°]]",
       "c": "The two parts make $90^\\circ$."
      },
      {
       "k": "The two angles make $24^\\circ + 66^\\circ = 90^\\circ$."
      }
     ],
     "ans": "$24^\\circ$ and $66^\\circ$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A line with missing coefficients",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "The line $ax + by = 6$ passes through $(3, -2)$ and $(-3, 6)$. Use elimination to find $a$ and $b$.",
     "sol": [
      {
       "p": "Each point makes the equation true, which gives two equations. This time $a$ and $b$ are the unknowns."
      },
      {
       "f": "[[plot -7 7 -5 8 | grid | fn -1.33333*x+2 | pt 3,-2 ne (3, −2) | pt -3,6 ne (−3, 6)]]",
       "c": "Each point gives one equation."
      },
      {
       "w": "$3a - 2b = 6$ and $-3a + 6b = 6$",
       "r": "Substitute each point into $ax + by = 6$.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "$(3, -2)$ and $(-3, 6)$"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$4b = 12$",
       "r": "Add the equations, so that $3a$ and $-3a$ cancel.",
       "m": "M1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$3a - 3a = 0$ and $-2b + 6b = 4b$"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$b = 3$",
       "r": "Divide both sides by $4$.",
       "m": "A1"
      },
      {
       "w": "$3a - 6 = 6$, so $a = 4$",
       "r": "Put $b = 3$ into the first equation.",
       "m": "A1"
      },
      {
       "k": "The line is $4x + 3y = 6$, and $4(-3) + 3(6) = 6$."
      }
     ],
     "ans": "$a = 4$, $b = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Make it, then name it",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the value of $k$ for which $y = kx + 1$ and $3x - 4y = 8$ have no solution.",
     "sol": [
      {
       "p": "No solution means parallel lines, so the slopes must match. Find the slope of the second line."
      },
      {
       "w": "$-4y = -3x + 8$, so $y = \\dfrac{3}{4}x - 2$",
       "r": "Get $y$ alone in the second equation.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = \\tfrac34$, $b = -2$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$k = \\dfrac{3}{4}$",
       "r": "Use the same slope. The intercepts, $1$ and $-2$, are different.",
       "m": "A1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "same slope, different intercepts"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "f": "[[plot -4 6 -5 6 | grid | fn 0.75*x+1 | fd 0.75*x-2]]",
       "c": "Parallel lines never meet, so there is no solution."
      },
      {
       "k": "The two lines are always $1 - (-2) = 3$ apart in height, so they never meet."
      }
     ],
     "ans": "$k = \\dfrac{3}{4}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Say how many solutions $3x + y = 2$ and $3x - y = 2$ have. Is the system consistent or inconsistent, and dependent or independent?",
     "sol": [
      {
       "p": "The equations look alike, but the sign of $y$ differs. Compare the slopes."
      },
      {
       "w": "$y = -3x + 2$ and $y = 3x - 2$ have slopes $-3$ and $3$, so there is one solution",
       "r": "Write both with $y$ alone and compare.",
       "m": "A1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "the slopes are different"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "w": "Consistent and independent",
       "r": "Use the names: there is a solution, and the lines are different.",
       "m": "A1",
       "rules": [
        [
         "Names for systems",
         "consistent: at least one solution; inconsistent: none; dependent: both equations give the same line; independent: different lines",
         "one solution, two different lines"
        ]
       ],
       "y": "Consistent asks whether the equations can be true together. Dependent asks whether the second one adds anything new."
      },
      {
       "f": "[[plot -4 5 -6 5 | grid | fn -3*x+2 | fd 3*x-2]]",
       "c": "The lines cross once."
      },
      {
       "k": "Adding the equations gives $6x = 4$, which has exactly one answer."
      }
     ],
     "ans": "One solution; consistent and independent"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Packing eggs",
   "stem": "$3$ small boxes and $2$ large boxes hold $96$ eggs. $1$ small box and $4$ large boxes hold $112$ eggs. All the boxes are full.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Let $s$ and $l$ be the numbers of eggs in one small box and in one large box. Write a system of equations.",
     "sol": [
      {
       "p": "Each sentence describes a set of boxes and its total, so each one becomes an equation."
      },
      {
       "w": "$3s + 2l = 96$",
       "r": "Write the first sentence: number of boxes times eggs in each box.",
       "m": "A1"
      },
      {
       "w": "$s + 4l = 112$",
       "r": "Write the second sentence in the same way.",
       "m": "A1"
      },
      {
       "k": "All the terms count eggs, on both sides, so the units agree."
      }
     ],
     "ans": "$3s + 2l = 96$ and $s + 4l = 112$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "How many eggs does each kind of box hold?",
     "sol": [
      {
       "p": "One equation has $s$ with no number in front, so $s$ is easy to replace."
      },
      {
       "h": "Method 1: Substitution"
      },
      {
       "w": "$s = 112 - 4l$, so $3(112 - 4l) + 2l = 96$",
       "r": "Get $s$ alone in $s + 4l = 112$ and put it into the first equation.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$s$ and $112 - 4l$ are equal"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$336 - 10l = 96$, so $l = 24$",
       "r": "Expand, combine, then solve for $l$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3$ multiplies $112 - 4l$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$s = 112 - 4(24) = 16$",
       "r": "Put $l = 24$ into the expression for $s$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Elimination"
      },
      {
       "w": "$6s + 4l = 192$, so $5s = 80$",
       "r": "Double the first equation, then subtract $s + 4l = 112$.",
       "m": "M1",
       "rules": [
        [
         "Scaling an equation",
         "multiplying both sides by the same nonzero number keeps the solutions",
         "the multiplier is $2$"
        ]
       ],
       "y": "A balance stays level when everything on both sides is scaled alike."
      },
      {
       "w": "$s = 16$",
       "r": "Divide both sides by $5$.",
       "m": "A1"
      },
      {
       "w": "$16 + 4l = 112$, so $l = 24$",
       "r": "Put $s = 16$ into the second equation.",
       "m": "A1"
      },
      {
       "k": "Three small boxes hold $48$ eggs, two large ones hold $48$, and together that is $96$."
      }
     ],
     "ans": "$16$ eggs in a small box and $24$ in a large box"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Read the shading",
   "stem": "The graph shows an inequality.\n\n[[plot -4 8 -4 7 | grid | half -0.75,3 < | tag 0,3 ne (0, 3) | tag 4,0 ne (4, 0)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the inequality.",
     "sol": [
      {
       "p": "First find the equation of the boundary. Then the shading and the style of the line give the symbol."
      },
      {
       "f": "[[plot -4 8 -4 7 | grid | half -0.75,3 < | slope 0,3 4,0 | pt 0,3 ne (0, 3) | pt 4,0 ne (4, 0)]]",
       "c": ""
      },
      {
       "w": "Slope of the boundary: $\\dfrac{0 - 3}{4 - 0} = -\\dfrac{3}{4}$",
       "r": "Use the two intercepts.",
       "m": "M1",
       "rules": [
        [
         "Slope",
         "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$",
         "$(x_1, y_1) = (0, 3)$, $(x_2, y_2) = (4, 0)$"
        ]
       ],
       "y": "Slope is the change in $y$ for each step of $1$ in $x$, so share the total change in $y$ over the total change in $x$."
      },
      {
       "w": "The boundary is $y = -\\dfrac{3}{4}x + 3$",
       "r": "Use the $y$-intercept, $3$.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "slope $-\\tfrac34$, intercept $3$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$y < -\\dfrac{3}{4}x + 3$",
       "r": "Choose $<$: the line is dashed and the shading is below it.",
       "m": "A1",
       "rules": [
        [
         "Shading above or below",
         "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
         "shaded below, so $y$ is less than the line"
        ]
       ],
       "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
      },
      {
       "k": "The origin is shaded, and $0 < 3$ is true."
      }
     ],
     "ans": "$y < -\\dfrac{3}{4}x + 3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Is $(4, 0)$ a solution? Give a reason.",
     "sol": [
      {
       "p": "This point is on the boundary, so the style of the line decides."
      },
      {
       "w": "No. The dashed line is not part of the solution.",
       "r": "Look at whether the boundary is included.",
       "m": "R1",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "the line is dashed"
        ]
       ],
       "y": "A solid line says that the points on it are solutions too."
      },
      {
       "k": "In numbers, $0 < -\\tfrac34(4) + 3$ says $0 < 0$, which is false."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Draw it, then count",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Graph the system $y > x$, $x \\ge -1$ and $y \\le 3$.",
     "sol": [
      {
       "p": "Draw the three boundaries first, with the right style for each. Then shade only where all three agree."
      },
      {
       "w": "Dashed line $y = x$, solid lines $x = -1$ and $y = 3$",
       "r": "Decide solid or dashed from each symbol.",
       "m": "A1",
       "rules": [
        [
         "Boundary line",
         "$\\le$ and $\\ge$: solid line; $<$ and $>$: dashed line",
         "only $y > x$ has a dashed line"
        ]
       ],
       "y": "A solid line says that the points on it are solutions too."
      },
      {
       "w": "Shade above $y = x$, to the right of $x = -1$ and below $y = 3$",
       "r": "Choose the side for each inequality.",
       "m": "M1",
       "rules": [
        [
         "Shading above or below",
         "with $y$ alone on the left, $>$ and $\\ge$ shade above the line, and $<$ and $\\le$ shade below",
         "$>$ shades above, $\\le$ shades below"
        ]
       ],
       "y": "A point above the line has a greater $y$-value than the line has at the same $x$."
      },
      {
       "w": "[[plot -4 6 -4 6 | grid | poly -1,-1 -1,3 3,3 | dash 1,0 | vl -1 | line 0,3]]",
       "r": "Draw the triangle where the three regions overlap.",
       "m": "A1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "all three must be true"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "k": "The point $(0, 1)$ is inside the triangle: $1 > 0$, $0 \\ge -1$ and $1 \\le 3$."
      }
     ],
     "ans": "The triangle above $y = x$, on or to the right of $x = -1$, and on or below $y = 3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How many points with whole-number coordinates (such as $-1$, $0$ or $2$) are solutions of $y > x$, $x \\ge -1$ and $y \\le 3$?",
     "sol": [
      {
       "p": "Go through the possible $x$-values one at a time. A point on the dashed line does not count."
      },
      {
       "w": "$x = -1$: $4$ points; $x = 0$: $3$; $x = 1$: $2$; $x = 2$: $1$",
       "r": "Count the $y$-values that are above $x$ and at most $3$.",
       "m": "M1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "each point must make all three true"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "$4 + 3 + 2 + 1 = 10$",
       "r": "Add the counts.",
       "m": "A1"
      },
      {
       "k": "At $x = 3$ a point would need $y > 3$ and $y \\le 3$, so there are no more."
      }
     ],
     "ans": "$10$ points"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r3-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "Two water tanks",
   "stem": "Tank P holds $480$ liters and is being emptied at $12$ liters a minute. Tank Q holds $120$ liters and is being filled at $18$ liters a minute.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the amount of water, $y$ liters, in each tank after $x$ minutes.",
     "sol": [
      {
       "p": "Each tank has a starting amount and a steady rate. Emptying gives a negative rate."
      },
      {
       "w": "Tank P: $y = 480 - 12x$",
       "r": "Start at $480$ and take away $12$ for each minute.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = -12$, $b = 480$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "Tank Q: $y = 120 + 18x$",
       "r": "Start at $120$ and add $18$ for each minute.",
       "m": "A1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "$m = 18$, $b = 120$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "k": "After $1$ minute the tanks hold $468$ and $138$ liters, which fits the story."
      }
     ],
     "ans": "$y = 480 - 12x$ and $y = 120 + 18x$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "When do the tanks hold the same amount, and how much is it?",
     "sol": [
      {
       "p": "\"The same amount\" means that the two expressions for $y$ are equal at one time $x$."
      },
      {
       "w": "$480 - 12x = 120 + 18x$",
       "r": "Set the two amounts equal.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "both expressions are equal to $y$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$360 = 30x$, so $x = 12$",
       "r": "Add $12x$ and subtract $120$, then divide by $30$.",
       "m": "A1"
      },
      {
       "w": "$y = 480 - 12(12) = 336$",
       "r": "Put $x = 12$ into either equation.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 24 0 560 | seg 0,480 24,192 | seg 0,120 24,552 | pt 12,336 e (12, 336) | tag 2,456 ne P | tag 2,156 se Q | step 4 100 | xl x (min) | yl y (L)]]",
       "c": ""
      },
      {
       "k": "Tank Q gives $120 + 18(12) = 336$ as well."
      }
     ],
     "ans": "After $12$ minutes, with $336$ liters each"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Which tank holds more water after $20$ minutes? Give the difference.",
     "sol": [
      {
       "p": "The time is past the moment when the amounts are equal, so expect the order to have changed."
      },
      {
       "w": "P: $480 - 12(20) = 240$ and Q: $120 + 18(20) = 480$",
       "r": "Put $x = 20$ into both equations.",
       "m": "M1"
      },
      {
       "w": "Tank Q, by $480 - 240 = 240$ liters",
       "r": "Compare and subtract.",
       "m": "A1"
      },
      {
       "k": "From minute $12$ the gap grows by $30$ liters a minute, and $8 \\times 30 = 240$."
      }
     ],
     "ans": "Tank Q, by $240$ liters"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "On another day both tanks start with the same amounts, $480$ liters and $120$ liters, but both are being emptied. Tank P loses $12$ liters a minute and tank Q loses $r$ liters a minute. The difference between them never changes. Find $r$ and explain what the graphs look like.",
     "sol": [
      {
       "p": "Think about the graphs. When does the gap between two lines stay the same?"
      },
      {
       "w": "Tank P: $y = 480 - 12x$, and tank Q: $y = 120 - rx$",
       "r": "Write both amounts.",
       "m": "M1",
       "rules": [
        [
         "Slope-intercept form",
         "$y = mx + b$",
         "the slopes are $-12$ and $-r$"
        ]
       ],
       "y": "At $x = 0$ the value is $b$, and each step of $1$ to the right adds $m$."
      },
      {
       "w": "$-r = -12$, so $r = 12$",
       "r": "Make the slopes equal, so that both tanks lose water at the same rate.",
       "m": "A1",
       "rules": [
        [
         "Parallel lines",
         "$m_2 = m_1$",
         "$m_1 = -12$, $m_2 = -r$"
        ]
       ],
       "y": "Parallel lines rise by the same amount for each step across, so they never get closer or farther apart."
      },
      {
       "w": "The graphs are parallel lines, $360$ liters apart, so they never meet.",
       "r": "Describe the lines and the number of solutions.",
       "m": "R1",
       "rules": [
        [
         "Number of solutions of a system",
         "different slopes: one; same slope, different intercepts: none; same line: infinitely many",
         "same slope, different intercepts"
        ]
       ],
       "y": "Each solution is a point that the two lines share."
      },
      {
       "k": "After $5$ minutes the tanks hold $420$ and $60$ liters, still $360$ liters apart."
      }
     ],
     "ans": "$r = 12$; the graphs are parallel lines"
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
   "id": "r3-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "A region with three sides",
   "stem": "A region is given by $y \\ge -1$, $2x - y \\ge -5$ and $x + y \\le 2$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Use elimination to find where $2x - y = -5$ and $x + y = 2$ meet.",
     "sol": [
      {
       "p": "The $y$-terms are already opposites, so one addition removes them."
      },
      {
       "w": "$3x = -3$",
       "r": "Add the two equations.",
       "m": "M1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "$-y + y = 0$"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$x = -1$",
       "r": "Divide both sides by $3$.",
       "m": "A1"
      },
      {
       "w": "$-1 + y = 2$, so $y = 3$",
       "r": "Put $x = -1$ into $x + y = 2$.",
       "m": "A1"
      },
      {
       "k": "In the other equation, $2(-1) - 3 = -5$."
      }
     ],
     "ans": "$(-1, 3)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find where $y = -1$ meets each of the other two boundary lines.",
     "sol": [
      {
       "p": "On $y = -1$ the height is known, so each of the other equations has only $x$ left."
      },
      {
       "w": "$2x + 1 = -5$, so $x = -3$: the point is $(-3, -1)$",
       "r": "Put $y = -1$ into $2x - y = -5$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$y$ is replaced by $-1$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$x - 1 = 2$, so $x = 3$: the point is $(3, -1)$",
       "r": "Put $y = -1$ into $x + y = 2$.",
       "m": "A1"
      },
      {
       "k": "Both points have height $-1$, so the side between them is horizontal."
      }
     ],
     "ans": "$(-3, -1)$ and $(3, -1)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The point $(0, k)$ is in the region. Find all the possible values of $k$.",
     "sol": [
      {
       "p": "Put $x = 0$ and $y = k$ into all three inequalities. The answer must satisfy each of them."
      },
      {
       "w": "$k \\ge -1$, $k \\le 5$ and $k \\le 2$",
       "r": "Substitute into each inequality. The second one is $-k \\ge -5$.",
       "m": "M1",
       "rules": [
        [
         "System of inequalities",
         "a solution makes every inequality true at the same time",
         "all three must be true"
        ]
       ],
       "y": "On a graph these are the points where all the shadings overlap."
      },
      {
       "w": "$-1 \\le k \\le 2$",
       "r": "Keep the values that satisfy all three. Numbers up to $2$ are also below $5$.",
       "m": "A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "AND keeps the overlap"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "On the $y$-axis the region runs from the bottom side, at $-1$, up to $x + y = 2$, at $2$."
      }
     ],
     "ans": "$-1 \\le k \\le 2$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Find the area of the region.",
     "sol": [
      {
       "p": "The three meeting points are the corners of a triangle. One side is horizontal, so use it as the base."
      },
      {
       "f": "[[plot -6 5 -3 5 | grid | poly -3,-1 3,-1 -1,3 | pt -3,-1 s (−3, −1) | pt 3,-1 s (3, −1) | pt -1,3 n (−1, 3)]]",
       "c": ""
      },
      {
       "w": "Base: $3 - (-3) = 6$",
       "r": "Subtract the $x$-coordinates of the two bottom corners.",
       "m": "A1"
      },
      {
       "w": "Height: $3 - (-1) = 4$",
       "r": "Measure straight up from $y = -1$ to $(-1, 3)$.",
       "m": "A1"
      },
      {
       "w": "Area $= \\dfrac{1}{2} \\times 6 \\times 4 = 12$",
       "r": "Multiply half the base by the height.",
       "m": "A1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 6$, $h = 4$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "k": "A $6$ by $4$ rectangle around the triangle has area $24$, and the triangle fills half of it."
      }
     ],
     "ans": "$12$ square units"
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
