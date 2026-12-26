window.UNITS=window.UNITS||{};
window.UNITS.r6={
 "id": "r6",
 "no": 6,
 "title": "Quadratic Functions",
 "pages": [
  {
   "n": 1,
   "title": "Vertex form and transformations",
   "skills": "5.01, 5.02, 5.03",
   "topic": "Forms of a quadratic function",
   "uses": [
    "r2.10",
    "r5.3"
   ],
   "goal": "Graph $y = a(x - h)^2 + k$ and describe how $a$, $h$ and $k$ change the graph of $y = x^2$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the axis of symmetry of $y = 4(x + 7)^2 - 1$?",
     "opts": [
      {
       "t": "$x = -1$",
       "fb": "$-1$ is the height of the vertex.",
       "ok": false,
       "y": "Used the outside constant for the input value."
      },
      {
       "t": "$x = 7$",
       "fb": "$x + 7 = 0$ gives $x = -7$.",
       "ok": false,
       "y": "Took the sign of the number inside the bracket as it stands."
      },
      {
       "t": "$x = -7$",
       "fb": "The square is $0$ when $x = -7$.",
       "ok": true
      },
      {
       "t": "$y = -1$",
       "fb": "The axis of symmetry is a vertical line.",
       "ok": false,
       "y": "Gave the height of the vertex as a line, which is not the axis."
      }
     ],
     "sol": [
      {
       "p": "The axis passes through the vertex, where the squared part is $0$."
      },
      {
       "f": "[[plot -10 2 -3 8 | fn 4(x+7)^2-1 | va -7 | pt -7,-1 se (−7, −1)]]",
       "c": ""
      },
      {
       "w": "$x + 7 = x - (-7)$",
       "r": "Match the bracket with $x - h$.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "the vertex is $(-7, -1)$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "The axis is the line $x = -7$",
       "r": "Write it as an equation."
      },
      {
       "k": "At $x = -6$ and $x = -8$ the value is $4 - 1 = 3$ both times."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p1-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which change makes the graph of $y = x^2$ wider?",
     "opts": [
      {
       "t": "$y = x^2 + 3$",
       "fb": "This moves the graph up.",
       "ok": false,
       "y": "Moved the graph up, which changes its position but not its width."
      },
      {
       "t": "$y = 3x^2$",
       "fb": "This stretches the graph vertically, so it looks narrower.",
       "ok": false,
       "y": "Multiplied every height by more than $1$, which makes the graph narrower."
      },
      {
       "t": "$y = -x^2$",
       "fb": "This reflects the graph but keeps its shape.",
       "ok": false,
       "y": "Flipped the graph, which keeps its width."
      },
      {
       "t": "$y = \\dfrac{1}{3}x^2$",
       "fb": "Every height is one third as large, so the graph is flatter.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A wider graph rises more slowly, so compare the heights at the same $x$-value."
      },
      {
       "f": "[[plot -5 5 -1 9 | fn 1/3*x^2 | fd x^2]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "At $x = 3$: $\\; x^2 = 9$ but $\\dfrac{1}{3}x^2 = 3$",
       "r": "Compare the two heights."
      },
      {
       "w": "$0 < \\dfrac{1}{3} < 1$, so the graph is wider",
       "r": "Judge the factor in front.",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$f(x) = x^2$ and $a = \\tfrac13$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "k": "At $x = 6$ the dashed graph is at $36$ and the new one is only at $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says that $y = (x - 5)^2 + 2$ is $y = x^2$ moved left $5$ and up $2$. What is the mistake?",
     "opts": [
      {
       "t": "It moves right $5$",
       "fb": "The vertex is at $x = 5$.",
       "ok": true
      },
      {
       "t": "It moves right $2$ and up $5$",
       "fb": "The number inside the bracket gives the horizontal move.",
       "ok": false,
       "y": "Swapped the two numbers between the horizontal and vertical moves."
      },
      {
       "t": "It moves down $2$",
       "fb": "$+2$ outside the square moves the graph up.",
       "ok": false,
       "y": "Mixed up the direction of the move outside the square."
      },
      {
       "t": "There is no mistake",
       "fb": "At $x = -5$ the square is $100$, not $0$.",
       "ok": false,
       "y": "Accepted the direction without testing the vertex."
      }
     ],
     "sol": [
      {
       "p": "Find where the square is $0$, since that is where the vertex sits."
      },
      {
       "f": "[[plot -4 9 -1 10 | fn (x-5)^2+2 | fd x^2 | pt 5,2 s (5, 2)]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "$x - 5 = 0$, so $x = 5$",
       "r": "Solve the bracket for its zero."
      },
      {
       "w": "The vertex is $(5, 2)$, so the move is right $5$ and up $2$",
       "r": "Compare with $(0, 0)$.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 5$ and $k = 2$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The student's version would put the vertex at $x = -5$, but the value there is $102$, not $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph from the vertex",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Graph $y = (x + 1)^2 - 4$. Label the vertex and draw the axis of symmetry.",
       "sol": [
        {
         "p": "Vertex form shows the turning point, then a few points on each side give the shape."
        },
        {
         "w": "Vertex $(-1, -4)$ and axis $x = -1$",
         "r": "Read the vertex from the numbers in the function.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 1$, $h = -1$ and $k = -4$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$(0, -3)$, $(-2, -3)$, $(1, 0)$ and $(-3, 0)$",
         "r": "Go $1$ across and $1$ up, then $2$ across and $4$ up, on both sides.",
         "m": "M1"
        },
        {
         "w": "[[plot -5 4 -5 6 | grid | fn (x+1)^2-4 | va -1 | pt -1,-4 se (−1, −4)]]",
         "r": "Join the points with a smooth curve.",
         "m": "A1"
        },
        {
         "k": "The $y$-intercept agrees: at $x = 0$ the value is $(1)^2 - 4 = -3$."
        }
       ],
       "ans": "Vertex $(-1, -4)$, axis $x = -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the $y$-intercept of $y = -2(x - 3)^2 + 10$.",
       "sol": [
        {
         "p": "The $y$-intercept is the value when $x = 0$."
        },
        {
         "w": "$y = -2(0 - 3)^2 + 10 = -2(9) + 10$",
         "r": "Put $x = 0$, and square before you multiply.",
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
         "w": "$y = -8$, so $(0, -8)$",
         "r": "Add $-18$ and $10$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -12 12 | fn -2(x-3)^2+10 | pt 0,-8 e (0, −8) | pt 3,10 n (3, 10)]]",
         "c": ""
        },
        {
         "k": "Expanding gives $-2x^2 + 12x - 8$, whose constant is $-8$."
        }
       ],
       "ans": "$(0, -8)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r6-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "All the changes",
     "stem": "Let $f(x) = -\\dfrac{1}{2}(x - 2)^2 + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Describe the transformations from $y = x^2$.",
       "sol": [
        {
         "p": "Each number in $f(x) = a(x - h)^2 + k$ controls one change, so go through $a$, $h$ and $k$."
        },
        {
         "w": "Reflection in the $x$-axis",
         "r": "Look at the sign of the factor in front.",
         "m": "A1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "the minus sign turns $y = x^2$ upside down"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "Vertical compression by a factor of $\\dfrac{1}{2}$",
         "r": "Look at its size.",
         "m": "A1",
         "rules": [
          [
           "Stretching a graph",
           "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
           "$|a| = \\tfrac12$"
          ]
         ],
         "y": "Every height is multiplied by $a$ while the inputs stay where they are."
        },
        {
         "w": "Shift right $2$",
         "r": "Read the number inside the bracket.",
         "m": "A1"
        },
        {
         "w": "Shift up $5$",
         "r": "Read the number added outside.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$h = 2$ and $k = 5$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "k": "The new vertex is $(2, 5)$ and it is a highest point, as the changes predict."
        }
       ],
       "ans": "Reflect in the $x$-axis, compress vertically by $\\dfrac{1}{2}$, shift right $2$ and up $5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Graph $f$.",
       "sol": [
        {
         "p": "Start from the vertex and use the size of $a$ to place points evenly on both sides."
        },
        {
         "w": "Vertex $(2, 5)$",
         "r": "Start at the turning point.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 2$ and $k = 5$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$(4, 3)$ and $(0, 3)$, $\\; (6, -3)$ and $(-2, -3)$",
         "r": "Step $2$ across for $2$ down, and $4$ across for $8$ down.",
         "m": "M1"
        },
        {
         "w": "[[plot -3 7 -4 7 | grid | fn -0.5(x-2)^2+5 | pt 2,5 n (2, 5) | pt 0,3 nw (0, 3) | pt 4,3 ne (4, 3)]]",
         "r": "Join the points with a smooth curve that opens downward.",
         "m": "A1"
        },
        {
         "k": "Putting $x = 0$ into $f$ gives $-2 + 5 = 3$, matching the point $(0, 3)$."
        }
       ],
       "ans": "Vertex $(2, 5)$, through $(0, 3)$ and $(4, 3)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r6-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Move it again",
     "stem": "The graph of $y = 3(x + 2)^2 - 1$ is moved left $4$ and up $6$, then reflected in the $x$-axis.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation after the two moves.",
       "sol": [
        {
         "p": "Moving a graph moves the vertex, while the stretch stays the same."
        },
        {
         "w": "Vertex: $(-2 - 4, -1 + 6) = (-6, 5)$",
         "r": "Move the old vertex $(-2, -1)$.",
         "m": "M1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "left $4$ and up $6$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$y = 3(x + 6)^2 + 5$",
         "r": "Keep the same factor $3$.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = -6$ and $k = 5$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "k": "The point $(-1, 2)$ on the old graph moves to $(-5, 8)$, and the new equation gives $3 + 5 = 8$."
        }
       ],
       "ans": "$y = 3(x + 6)^2 + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation after the reflection.",
       "sol": [
        {
         "p": "A reflection in the $x$-axis changes the sign of every height."
        },
        {
         "w": "$y = -\\left(3(x + 6)^2 + 5\\right)$",
         "r": "Put a minus sign in front of the whole expression.",
         "m": "M1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$f(x) = 3(x + 6)^2 + 5$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "$y = -3(x + 6)^2 - 5$",
         "r": "Change the sign of both terms.",
         "m": "A1"
        },
        {
         "k": "The vertex $(-6, 5)$ becomes $(-6, -5)$, and the equation gives $-5$ at $x = -6$."
        }
       ],
       "ans": "$y = -3(x + 6)^2 - 5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "How many $x$-intercepts does the final graph have? Explain.",
       "sol": [
        {
         "p": "The vertex and the direction of opening tell whether the graph can reach the $x$-axis."
        },
        {
         "w": "The vertex, $(-6, -5)$, is below the $x$-axis",
         "r": "Find the highest point of the final graph.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so the vertex is the highest point"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "None, because every height is $-5$ or less",
         "r": "Compare with height $0$.",
         "m": "R1"
        },
        {
         "f": "[[plot -9 2 -16 6 | fn -3(x+6)^2-5 | fd 3(x+6)^2+5 | pt -6,-5 ne (−6, −5)]]",
         "c": "The final graph is solid. It opens downward from (−6, −5)."
        },
        {
         "k": "Setting the expression to $0$ needs $(x + 6)^2 = -\\tfrac53$, which no real number satisfies."
        }
       ],
       "ans": "None"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Writing an equation from the vertex",
   "skills": "5.04",
   "topic": "Forms of a quadratic function",
   "uses": [
    1
   ],
   "goal": "Use the vertex and one more point to find $a$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A parabola has the vertex $(-3, 8)$ and passes through $(1, 0)$. What do you write first?",
     "opts": [
      {
       "t": "$y = a(x - 1)^2 + 0$",
       "fb": "$(1, 0)$ is not the vertex.",
       "ok": false,
       "y": "Used the other point as if it were the vertex."
      },
      {
       "t": "$y = a(x + 3)^2 + 8$",
       "fb": "Put the vertex into vertex form and keep $a$ unknown.",
       "ok": true
      },
      {
       "t": "$y = (x + 3)^2 + 8$",
       "fb": "You do not know yet that $a = 1$.",
       "ok": false,
       "y": "Assumed the stretch factor is $1$ before using any point."
      },
      {
       "t": "$y = a(x - 3)^2 + 8$",
       "fb": "$x - (-3) = x + 3$.",
       "ok": false,
       "y": "Used the wrong sign inside the bracket for a negative $h$."
      }
     ],
     "sol": [
      {
       "p": "The vertex is given, so vertex form leaves only one unknown number."
      },
      {
       "f": "[[plot -9 4 -6 11 | grid | fn -0.5*(x+3)^2+8 | pt -3,8 n vertex (−3, 8) | pt 1,0 ne (1, 0) | tag -7,1 w stretch a]]",
       "c": "The vertex and one more point fix the parabola. Let $a$ be the stretch of the parabola."
      },
      {
       "w": "$y = a(x + 3)^2 + 8$",
       "r": "Put the vertex into vertex form.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -3$ and $k = 8$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$0 = a(1 + 3)^2 + 8$",
       "r": "Substitute the point $(1, 0)$.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the point gives $x = 1$ and $y = 0$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$16a = -8$, so $a = -\\dfrac{1}{2}$",
       "r": "Solve for $a$."
      },
      {
       "k": "With $a = -\\tfrac12$ the value at $x = 1$ is $-8 + 8 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p2-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The vertex of a parabola is $(2, 6)$, and it passes through $(5, 1)$. What do you know about $a$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$a < 0$",
       "fb": "The other point is lower than the vertex, so the parabola opens downward.",
       "ok": true
      },
      {
       "t": "$a = 0$",
       "fb": "Then it would be a horizontal line.",
       "ok": false,
       "y": "Thought a zero stretch gives a curve."
      },
      {
       "t": "$a > 0$",
       "fb": "Then every other point would be higher than $6$.",
       "ok": false,
       "y": "Said the graph would rise above the vertex, which puts other points higher."
      },
      {
       "t": "You cannot tell",
       "fb": "One more point is enough.",
       "ok": false,
       "y": "Thought the direction cannot be seen from two points."
      }
     ],
     "sol": [
      {
       "p": "Compare the heights of the other point and the vertex."
      },
      {
       "f": "[[plot -3 7 -5 8 | fn -5/9*(x-2)^2+6 | pt 2,6 n (2, 6) | pt 5,1 e (5, 1)]]",
       "c": "The graph goes down from the vertex, so it opens downward."
      },
      {
       "w": "$1 < 6$",
       "r": "Note that the point lies lower than the vertex."
      },
      {
       "w": "The graph opens downward, so $a < 0$",
       "r": "Relate the direction to the sign.",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "the vertex is the highest point"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "k": "Solving $1 = a(3)^2 + 6$ gives $a = -\\tfrac59$, which is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $-6 = a(4 - 1)^2 + 3$ and writes $-6 = 9a + 3$, so $a = -\\dfrac{1}{3}$. What is wrong?",
     "opts": [
      {
       "t": "The $3$ should be multiplied by $a$",
       "fb": "The $3$ is outside the square.",
       "ok": false,
       "y": "Multiplied the added constant by $a$, although it sits outside the bracket."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$9 \\times \\left(-\\tfrac13\\right) + 3 = 0$, not $-6$.",
       "ok": false,
       "y": "Did not substitute the student's value back."
      },
      {
       "t": "$-6 - 3 = -9$, so $a = -1$",
       "fb": "Subtract $3$ from both sides before dividing.",
       "ok": true
      },
      {
       "t": "$(4 - 1)^2$ is $6$",
       "fb": "$3^2 = 9$ is right.",
       "ok": false,
       "y": "Doubted the square, which is correct."
      }
     ],
     "sol": [
      {
       "p": "Check the arithmetic of each move from $-6 = 9a + 3$."
      },
      {
       "f": "[[plot -4 6 -9 6 | grid | fn -(x-1)^2+3 | pt 1,3 n (1, 3) | pt 4,-6 e (4, −6)]]",
       "c": "The vertex is above the point, so the graph opens down and $a$ is negative."
      },
      {
       "w": "$9a = -6 - 3 = -9$",
       "r": "Subtract $3$ from both sides first."
      },
      {
       "w": "$a = -1$",
       "r": "Divide both sides by $9$."
      },
      {
       "k": "Putting $a = -1$ back gives $-9 + 3 = -6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Find $a$",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the equation of the parabola with vertex $(1, 4)$ through $(3, 12)$.",
       "sol": [
        {
         "p": "The vertex fixes the bracket and the constant, and the point fixes the remaining number."
        },
        {
         "w": "$y = a(x - 1)^2 + 4$",
         "r": "Let $a$ be the unknown factor in vertex form.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 1$ and $k = 4$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$12 = a(3 - 1)^2 + 4$, so $4a = 8$ and $a = 2$",
         "r": "Substitute the point $(3, 12)$, then solve.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 3$ and $y = 12$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$y = 2(x - 1)^2 + 4$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 5 -1 15 | fn 2(x-1)^2+4 | pt 1,4 s (1, 4) | pt 3,12 e (3, 12) | tag -1,12 e a = 2]]",
         "c": ""
        },
        {
         "k": "The mirror point $(-1, 12)$ also fits, since $2 \\times 4 + 4 = 12$."
        }
       ],
       "ans": "$y = 2(x - 1)^2 + 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the equation of a parabola with the same shape as $y = -x^2$ and vertex $(-5, 0)$.",
       "sol": [
        {
         "p": "\"Same shape\" means the same stretch, so only the vertex changes."
        },
        {
         "w": "Stretch $-1$, vertex $(-5, 0)$",
         "r": "Keep the shape of $y = -x^2$ and move the vertex.",
         "m": "M1"
        },
        {
         "w": "$y = -(x + 5)^2$",
         "r": "Put them into vertex form.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "the stretch is $-1$, with vertex $(-5, 0)$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "f": "[[plot -9 3 -8 3 | fn -(x+5)^2 | fd -x^2 | pt -5,0 nw (−5, 0)]]",
         "c": ""
        },
        {
         "k": "At $x = -5$ the height is $0$, and one step either side it is $-1$."
        }
       ],
       "ans": "$y = -(x + 5)^2$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r6-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From a graph",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the equation of this parabola in vertex form.\n\n[[plot -8 8 -6 6 | grid | -1,-6,-4 | @ -3,5 -1,1]]",
       "sol": [
        {
         "p": "Read the vertex and one more point, then use vertex form to find the stretch."
        },
        {
         "w": "$y = a(x + 3)^2 + 5$",
         "r": "Let $a$ be the factor in vertex form, with vertex $(-3, 5)$.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = -3$ and $k = 5$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$1 = a(-1 + 3)^2 + 5$, so $4a = -4$ and $a = -1$",
         "r": "Substitute the point $(-1, 1)$, then solve.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = -1$ and $y = 1$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$y = -(x + 3)^2 + 5$",
         "r": "Write the equation.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "it opens downward, so a negative factor fits"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | -1,-6,-4 | pt -3,5 n (−3, 5) | pt -1,1 e (−1, 1) | tag 1,4 e a = −1]]",
         "c": ""
        },
        {
         "k": "The graph crosses the $y$-axis at $-4$, and $-(0 + 3)^2 + 5 = -4$."
        }
       ],
       "ans": "$y = -(x + 3)^2 + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write it in standard form.",
       "sol": [
        {
         "p": "Standard form comes from multiplying out the square and collecting."
        },
        {
         "w": "$y = -(x^2 + 6x + 9) + 5$",
         "r": "Expand the square first, keeping the minus sign outside.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "the two terms are $x$ and $3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$y = -x^2 - 6x - 4$",
         "r": "Change every sign in the bracket, then add $5$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "with $-1$ times the bracket"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "At $x = -1$ this gives $-1 + 6 - 4 = 1$, the point on the graph."
        }
       ],
       "ans": "$y = -x^2 - 6x - 4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r6-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two points at one height",
     "stem": "A parabola passes through $(-1, 7)$ and $(5, 7)$. Its minimum value is $-2$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the vertex.",
       "sol": [
        {
         "p": "Two points at the same height sit on either side of the axis, and the least value is the vertex height."
        },
        {
         "f": "[[plot -3 7 -4 10 | fn (x-2)^2-2 | va 2 | pt -1,7 w (−1, 7) | pt 5,7 e (5, 7) | pt 2,-2 se minimum −2]]",
         "c": "The axis of symmetry is halfway between the two points at the same height."
        },
        {
         "w": "Axis: $x = \\dfrac{-1 + 5}{2} = 2$",
         "r": "Average the two $x$-values.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = -1$ and $q = 5$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Vertex $(2, -2)$",
         "r": "Note that the minimum value is the height of the vertex.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "a minimum means it opens upward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "k": "Both given points are $3$ units from $x = 2$ and $9$ units above $-2$."
        }
       ],
       "ans": "$(2, -2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the equation in vertex form.",
       "sol": [
        {
         "p": "With the vertex known, one point gives the factor in front."
        },
        {
         "w": "$y = a(x - 2)^2 - 2$",
         "r": "Put the vertex $(2, -2)$ into vertex form.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 2$ and $k = -2$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$7 = a(5 - 2)^2 - 2$, so $9a = 9$ and $a = 1$",
         "r": "Substitute $(5, 7)$ and solve.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 5$ and $y = 7$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$y = (x - 2)^2 - 2$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "k": "The other given point works too: $(-1 - 2)^2 - 2 = 7$."
        }
       ],
       "ans": "$y = (x - 2)^2 - 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The point $(p, 14)$ is on the parabola and $p > 0$. Find $p$.",
       "sol": [
        {
         "p": "A height of $14$ turns the equation into one with a single square."
        },
        {
         "f": "[[plot -3 8 -4 17 | fn (x-2)^2-2 | dash 0,14 | pt 6,14 se (p, 14) | pt -2,14 e]]",
         "c": "Two points have the height $14$. The one on the right has $p > 0$."
        },
        {
         "w": "$(p - 2)^2 - 2 = 14$, so $(p - 2)^2 = 16$",
         "r": "Substitute the point and isolate the square.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = p$ and $y = 14$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$p - 2 = 4$ or $p - 2 = -4$, so $p = 6$",
         "r": "Take both roots, then reject $p = -2$, because $p > 0$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 16$, with the squared quantity $p - 2$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "Its mirror across $x = 2$ is $(-2, 14)$, which is the value we rejected."
        }
       ],
       "ans": "$p = 6$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Intercept form",
   "skills": "5.05, 5.06",
   "topic": "Forms of a quadratic function",
   "uses": [
    1,
    "r5.5"
   ],
   "goal": "Graph and write quadratics in the form $y = a(x - p)(x - q)$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What are the $x$-intercepts of $y = 2(x - 3)(x + 8)$?",
     "opts": [
      {
       "t": "$6$ and $-16$",
       "fb": "The $2$ does not change where $y = 0$.",
       "ok": false,
       "y": "Multiplied each intercept by the stretch factor."
      },
      {
       "t": "$-3$ and $8$",
       "fb": "The signs change: $x - 3 = 0$ gives $x = 3$.",
       "ok": false,
       "y": "Kept the signs that appear inside the brackets."
      },
      {
       "t": "$3$ and $-8$",
       "fb": "Each factor is $0$ at one of these values.",
       "ok": true
      },
      {
       "t": "$2$, $3$ and $-8$",
       "fb": "$2$ is a stretch factor, not an intercept.",
       "ok": false,
       "y": "Counted the stretch factor as an intercept."
      }
     ],
     "sol": [
      {
       "p": "On the $x$-axis the whole product is $0$, so find what makes each factor $0$."
      },
      {
       "f": "[[plot -11 6 -70 25 | fn 2(x-3)(x+8) | pt 3,0 nw 3 | pt -8,0 ne −8]]",
       "c": ""
      },
      {
       "w": "$2(x - 3)(x + 8) = 0$",
       "r": "Set the height equal to $0$.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 3$ and $q = -8$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$x = 3$ or $x = -8$",
       "r": "Solve each factor that holds $x$."
      },
      {
       "k": "At $x = 3$ the first bracket is $0$, and at $x = -8$ the second one is."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You know the intercepts of a parabola from $y = a(x - p)(x - q)$. How do you find the vertex?",
     "opts": [
      {
       "t": "Find the mean of $p$ and $q$, then substitute it",
       "fb": "The axis of symmetry is halfway between the intercepts.",
       "ok": true
      },
      {
       "t": "Use $(p, q)$",
       "fb": "$p$ and $q$ are both $x$-values.",
       "ok": false,
       "y": "Treated two input values as the coordinates of one point."
      },
      {
       "t": "Multiply $p$ and $q$",
       "fb": "This gives the $y$-intercept when $a = 1$.",
       "ok": false,
       "y": "Multiplied the intercepts, which belongs to the constant term."
      },
      {
       "t": "Put $x = 0$",
       "fb": "This gives the $y$-intercept.",
       "ok": false,
       "y": "Used the input $0$, which gives the other axis."
      }
     ],
     "sol": [
      {
       "p": "The vertex is on the axis of symmetry, and the axis lies midway between the intercepts."
      },
      {
       "f": "[[plot -1 7 -6 8 | fn (x-1)(x-5) | va 3 | pt 1,0 ne p | pt 5,0 nw q | pt 3,-4 se vertex]]",
       "c": "The vertex is halfway between p and q."
      },
      {
       "w": "$x = \\dfrac{p + q}{2}$",
       "r": "Find the middle of the two intercepts.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "both intercepts have height $0$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "Substitute this $x$ into the equation",
       "r": "The result is the height of the vertex."
      },
      {
       "k": "In the example, the middle of $1$ and $5$ is $3$, the $x$-coordinate of the vertex."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The equation of a parabola is $y = -3(x + 1)^2$. What does its graph do at the $x$-axis?",
     "opts": [
      {
       "t": "It crosses the axis at $x = -3$",
       "fb": "$-3$ is the stretch factor.",
       "ok": false,
       "y": "Took the stretch factor for an intercept."
      },
      {
       "t": "It touches the axis once, at $x = -1$",
       "fb": "The two intercepts are the same.",
       "ok": true
      },
      {
       "t": "It never meets the axis",
       "fb": "At $x = -1$ the height is $0$.",
       "ok": false,
       "y": "Missed that the height is $0$ at $x = -1$."
      },
      {
       "t": "It crosses the axis at $x = 1$ and $x = -1$",
       "fb": "Both factors are $x + 1$.",
       "ok": false,
       "y": "Forgot that the two factors are the same."
      }
     ],
     "sol": [
      {
       "p": "The square is one factor used twice, so both intercepts coincide."
      },
      {
       "f": "[[plot -4 2 -8 3 | fn -3(x+1)^2 | pt -1,0 n (−1, 0)]]",
       "c": ""
      },
      {
       "w": "$y = -3(x + 1)(x + 1)$",
       "r": "Write it in intercept form.",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = q = -1$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "It touches the axis at $(-1, 0)$ only",
       "r": "Note that the vertex lies on the axis."
      },
      {
       "k": "For every other $x$ the square is positive, so $-3$ times it is below $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Graph it",
     "stem": "Let $f(x) = (x + 4)(x - 2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-intercepts and the axis of symmetry.",
       "sol": [
        {
         "p": "Each factor gives an intercept, and the axis is halfway between them."
        },
        {
         "w": "$(-4, 0)$ and $(2, 0)$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$x = \\dfrac{-4 + 2}{2} = -1$",
         "r": "Average the intercepts.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "k": "The point $x = -1$ is $3$ units from both intercepts."
        }
       ],
       "ans": "$(-4, 0)$, $(2, 0)$; $x = -1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the vertex and draw the graph.",
       "sol": [
        {
         "p": "The vertex is on the axis, so substitute that $x$-value."
        },
        {
         "w": "$f(-1) = (-1 + 4)(-1 - 2) = 3(-3) = -9$",
         "r": "Put the axis value into the function.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(-1)$ is the height at $x = -1$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "Vertex $(-1, -9)$",
         "r": "Write both coordinates.",
         "m": "A1"
        },
        {
         "w": "[[plot -6 4 -10 6 | fn (x+4)(x-2) | va -1 | pt -4,0 sw (−4, 0) | pt 2,0 se (2, 0) | pt -1,-9 se (−1, −9)]]",
         "r": "Draw a smooth curve through the three points and $(0, -8)$.",
         "m": "A1"
        },
        {
         "k": "Expanded, $f(x) = x^2 + 2x - 8$, and $1 - 2 - 8 = -9$."
        }
       ],
       "ans": "Vertex $(-1, -9)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r6-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write the equation",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A parabola has $x$-intercepts $-1$ and $5$ and passes through $(3, 16)$. Find its equation.",
       "sol": [
        {
         "p": "The intercepts fix the two factors, and the point fixes the number in front."
        },
        {
         "w": "$y = a(x + 1)(x - 5)$",
         "r": "Let $a$ be the unknown number in front.",
         "m": "M1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = -1$ and $q = 5$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$16 = a(3 + 1)(3 - 5)$, so $-8a = 16$ and $a = -2$",
         "r": "Substitute $(3, 16)$, then solve.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 3$ and $y = 16$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$y = -2(x + 1)(x - 5)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 7 -8 21 | fn -2(x+1)(x-5) | pt -1,0 nw (−1, 0) | pt 5,0 ne (5, 0) | pt 3,16 ne (3, 16) | tag 4,18 e a = −2]]",
         "c": ""
        },
        {
         "k": "At $x = 2$ the value is $-2 \\times 3 \\times (-3) = 18$, above $16$, since the vertex is at $x = 2$."
        }
       ],
       "ans": "$y = -2(x + 1)(x - 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the equation of this parabola in intercept form.\n\n[[plot -8 8 -6 6 | grid | 0.5,1,-4 | @ -4,0 2,0 0,-4]]",
       "sol": [
        {
         "p": "Read the two crossings for the factors, then another point for the number in front."
        },
        {
         "w": "$y = a(x + 4)(x - 2)$",
         "r": "Read the intercepts $-4$ and $2$, with unknown factor $a$.",
         "m": "M1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$-4 = a(0 + 4)(0 - 2)$, so $-8a = -4$ and $a = \\dfrac{1}{2}$",
         "r": "Substitute $(0, -4)$.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 0$ and $y = -4$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$y = \\dfrac{1}{2}(x + 4)(x - 2)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | 0.5,1,-4 | pt -4,0 nw (−4, 0) | pt 2,0 ne (2, 0) | pt 0,-4 e (0, −4) | tag 3,3 e a = ½]]",
         "c": ""
        },
        {
         "k": "The vertex is at $x = -1$, where $\\tfrac12(3)(-3) = -4.5$, as on the graph."
        }
       ],
       "ans": "$y = \\dfrac{1}{2}(x + 4)(x - 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r6-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An arch",
     "stem": "An arch is a parabola. It meets the ground at $x = 0$ and $x = 12$, and its greatest height is $9$ m.\n\n[[plot 0 13 0 10 | fn -0.25x(x-12) ; 0 12 | xl x (m) | yl height (m)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write its equation in intercept form.",
       "sol": [
        {
         "p": "An arch that meets the ground twice suits intercept form, and the top gives the number in front."
        },
        {
         "w": "$y = ax(x - 12)$",
         "r": "Let $a$ be the number in front, with intercepts $0$ and $12$.",
         "m": "M1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = 0$ and $q = 12$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "$9 = a(6)(6 - 12)$, so $-36a = 9$ and $a = -\\dfrac{1}{4}$",
         "r": "Use the top, which is halfway at $x = 6$.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = 0$ and $q = 12$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "$y = -\\dfrac{1}{4}x(x - 12)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 13 0 10 | fn -0.25x(x-12) ; 0 12 | pt 6,9 n (6, 9) | tag 9,8 e a = −¼ | xl x (m) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "At $x = 2$ the arch is $5$ m high, and at $x = 10$ it is $5$ m too."
        }
       ],
       "ans": "$y = -\\dfrac{1}{4}x(x - 12)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A truck is $4$ m wide and $7.5$ m tall. It drives through the middle of the arch. Does it fit?",
       "sol": [
        {
         "p": "The truck fits if the arch is above its roof at the truck's widest points."
        },
        {
         "w": "The sides of the truck are at $x = 4$ and $x = 8$",
         "r": "Place the $4$ m width around the middle, $x = 6$.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac{1}{4}(4)(4 - 12) = 8$ m",
         "r": "Find the height of the arch at $x = 4$.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = 4$ in the arch equation"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "It fits, because $8 > 7.5$",
         "r": "Compare the arch height with the truck height.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 13 0 10 | fn -0.25x(x-12) ; 0 12 | seg 4,0 4,7.5 | seg 4,7.5 8,7.5 | seg 8,7.5 8,0 | pt 4,8 nw (4, 8) | pt 8,8 ne (8, 8) | xl x (m) | yl height (m)]]",
         "c": "At the sides of the truck the arch is 8 m high, and the truck is 7.5 m high."
        },
        {
         "k": "By symmetry the height at $x = 8$ is also $8$ m, so both corners have $0.5$ m to spare."
        }
       ],
       "ans": "Yes"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Write the equation in vertex form.",
       "sol": [
        {
         "p": "The vertex and the number in front are both known already."
        },
        {
         "w": "The vertex is $(6, 9)$ and the factor stays $-\\dfrac{1}{4}$",
         "r": "The factor in front does not change between forms.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac{1}{4}(x - 6)^2 + 9$",
         "r": "Put them into vertex form.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "vertex $(6, 9)$ and factor $-\\tfrac14$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "k": "At $x = 0$ this gives $-9 + 9 = 0$, so the arch still meets the ground there."
        }
       ],
       "ans": "$y = -\\dfrac{1}{4}(x - 6)^2 + 9$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Graphing from standard form",
   "skills": "5.07",
   "topic": "Forms of a quadratic function",
   "uses": [
    1,
    "r5.3"
   ],
   "goal": "Use the $y$-intercept, the axis of symmetry and a reflected point to graph $y = ax^2 + bx + c$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you find the axis of symmetry of $y = 2x^2 - 16x + 3$?",
     "opts": [
      {
       "t": "$x = -\\dfrac{-16}{2(2)} = 4$",
       "fb": "Use $x = -\\tfrac{b}{2a}$ with $a = 2$ and $b = -16$.",
       "ok": true
      },
      {
       "t": "$x = 3$",
       "fb": "$3$ is the $y$-intercept.",
       "ok": false,
       "y": "Read the constant term as the axis."
      },
      {
       "t": "$x = \\dfrac{16}{2} = 8$",
       "fb": "Divide by $2a = 4$, not by $a$.",
       "ok": false,
       "y": "Divided by $2$ alone, leaving out the $a$ in the bottom."
      },
      {
       "t": "$x = -\\dfrac{16}{2(2)} = -4$",
       "fb": "$b$ is $-16$, so $-b$ is $+16$.",
       "ok": false,
       "y": "Forgot that the formula already has a minus sign in front of $b$."
      }
     ],
     "sol": [
      {
       "p": "The equation is in standard form, so use the formula for the axis and watch the sign of $b$."
      },
      {
       "f": "[[plot -1 9 -32 10 | fn 2*x^2-16*x+3 | vd 4 | tag 4,5 e x = −b/(2a)]]",
       "c": "The axis goes through the vertex and cuts the graph in half. Write $a$ for the number on $x^2$ and $b$ for the number on $x$."
      },
      {
       "w": "$x = -\\dfrac{b}{2a}$",
       "r": "Write the general axis.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 2$ and $b = -16$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$x = -\\dfrac{-16}{2(2)} = \\dfrac{16}{4} = 4$",
       "r": "Substitute, keeping the sign of $b$."
      },
      {
       "k": "The value at $x = 3$ and at $x = 5$ is $-27$ both times."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $y = x^2 - 4x + 1$ has the axis $x = 2$. Which point is the reflection of the $y$-intercept?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$(2, 1)$",
       "fb": "This is on the axis itself.",
       "ok": false,
       "y": "Stayed on the axis instead of crossing it."
      },
      {
       "t": "$(4, 1)$",
       "fb": "$(0, 1)$ is $2$ units left of the axis, so its partner is $2$ units right.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The axis is $x = 2$, not $x = -2$.",
       "ok": false,
       "y": "Used $x = -2$ as the axis."
      },
      {
       "t": "$(0, -1)$",
       "fb": "Reflect across a vertical line, so the height stays $1$.",
       "ok": false,
       "y": "Flipped the point upside down."
      }
     ],
     "sol": [
      {
       "p": "A reflected point sits the same distance on the other side of the axis, at the same height."
      },
      {
       "f": "[[plot -2 6 -4 7 | fn x^2-4x+1 | va 2 | ha 1 | pt 0,1 nw (0, 1) | pt 4,1 ne (4, 1)]]",
       "c": ""
      },
      {
       "w": "The $y$-intercept is $(0, 1)$",
       "r": "Put $x = 0$ into the equation.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "the constant is $1$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "w": "$2 + 2 = 4$, so $(4, 1)$",
       "r": "Go the same distance past $x = 2$.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 2$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "k": "Height $1$ at $x = 4$ follows from $16 - 16 + 1$, so the two points are level."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds the axis of $y = -x^2 + 6x$ as $x = 3$ and says that the vertex is $(3, 0)$. What did they forget?",
     "opts": [
      {
       "t": "That there is no vertex, because $c = 0$",
       "fb": "Every parabola has a vertex.",
       "ok": false,
       "y": "Believed a missing constant removes the vertex."
      },
      {
       "t": "To substitute $x = 3$ to find $y$",
       "fb": "$y = -9 + 18 = 9$, so the vertex is $(3, 9)$.",
       "ok": true
      },
      {
       "t": "To use the $y$-intercept",
       "fb": "The $y$-intercept is $0$, but the vertex is not there.",
       "ok": false,
       "y": "Used the crossing of the $y$-axis as the turning point."
      },
      {
       "t": "To change the sign of $3$",
       "fb": "$-\\tfrac{6}{2(-1)} = 3$ is right.",
       "ok": false,
       "y": "Changed a sign that was already correct."
      }
     ],
     "sol": [
      {
       "p": "The axis gives only the first coordinate of the vertex."
      },
      {
       "f": "[[plot -1 7 -2 11 | fn -x^2+6x | va 3 | pt 3,9 ne (3, 9)]]",
       "c": ""
      },
      {
       "w": "$y = -(3)^2 + 6(3)$",
       "r": "Put $x = 3$ into the equation.",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the axis value goes into the function"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = -9 + 18 = 9$, so the vertex is $(3, 9)$",
       "r": "Square only the $3$, not the minus sign."
      },
      {
       "k": "The height $9$ is above the heights $8$ at $x = 2$ and $x = 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Key points",
     "stem": "Let $y = x^2 + 4x - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the axis of symmetry and the vertex.",
       "sol": [
        {
         "p": "The axis comes from $a$ and $b$, and the vertex height from substituting that $x$."
        },
        {
         "w": "$x = -\\dfrac{4}{2(1)} = -2$",
         "r": "Substitute $a = 1$ and $b = 4$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$ and $b = 4$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = (-2)^2 + 4(-2) - 1 = 4 - 8 - 1 = -5$",
         "r": "Put $x = -2$ into the equation.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$x = -2$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "Axis $x = -2$, vertex $(-2, -5)$",
         "r": "Write the axis as an equation.",
         "m": "A1"
        },
        {
         "k": "Completing the square gives $(x + 2)^2 - 5$, the same vertex."
        }
       ],
       "ans": "$x = -2$; $(-2, -5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the $y$-intercept and its reflection. Draw the graph.",
       "sol": [
        {
         "p": "The $y$-intercept and its mirror image give two easy points besides the vertex."
        },
        {
         "w": "$(0, -1)$",
         "r": "Read the constant.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the constant is $-1$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "$(-4, -1)$",
         "r": "Go $2$ units to the other side of the axis.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = -2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "[[plot -6 3 -6 6 | grid | fn x^2+4x-1 | va -2 | pt -2,-5 se (−2, −5) | pt 0,-1 e (0, −1) | pt -4,-1 w (−4, −1)]]",
         "r": "Draw a smooth curve through the three points.",
         "m": "A1"
        },
        {
         "k": "The mirror point really lies on the curve, because $(-4)^2 - 16 - 1$ equals $-1$."
        }
       ],
       "ans": "$(0, -1)$ and $(-4, -1)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r6-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Opening downward",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Graph $y = -2x^2 + 8x - 3$. Show the vertex, the $y$-intercept and one more point.",
       "sol": [
        {
         "p": "Find the axis, the vertex and two more points. A negative $x^2$ term means the graph opens downward."
        },
        {
         "w": "$x = -\\dfrac{8}{2(-2)} = 2$",
         "r": "Find the axis.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$ and $b = 8$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = -2(2)^2 + 8(2) - 3 = -8 + 16 - 3 = 5$",
         "r": "Find the height of the vertex.",
         "m": "M1"
        },
        {
         "w": "Vertex $(2, 5)$, a maximum",
         "r": "Note the direction of opening.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = -2$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "w": "$(0, -3)$ and its mirror $(4, -3)$",
         "r": "Use the constant, then reflect across $x = 2$.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = 2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "[[plot -2 6 -6 7 | grid | fn -2x^2+8x-3 | va 2 | pt 2,5 ne (2, 5) | pt 0,-3 e (0, −3) | pt 4,-3 w (4, −3)]]",
         "r": "Draw a smooth curve that opens downward.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ and $x = 3$ the height is $3$, evenly placed around $x = 2$."
        }
       ],
       "ans": "Vertex $(2, 5)$, through $(0, -3)$ and $(4, -3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the range of this function.",
       "sol": [
        {
         "p": "The range is all the heights, and the vertex is the highest one."
        },
        {
         "w": "The greatest value is $5$",
         "r": "Read it from the vertex.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$y \\le 5$, or $(-\\infty, 5]$",
         "r": "Include $5$, since it is reached.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the range is the set of $y$-values"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "Heights like $6$ would need $-2(x - 2)^2 = 1$, which is impossible."
        }
       ],
       "ans": "$(-\\infty, 5]$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r6-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the coefficients",
     "stem": "The graph of $y = x^2 + bx + c$ has the axis of symmetry $x = -3$ and passes through $(1, 9)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $b$.",
       "sol": [
        {
         "p": "The axis formula links $b$ with the given axis."
        },
        {
         "w": "$-\\dfrac{b}{2(1)} = -3$",
         "r": "Set the axis formula equal to $-3$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$b = 6$",
         "r": "Multiply both sides by $-2$.",
         "m": "A1"
        },
        {
         "k": "With $b = 6$ the axis is $-\\tfrac62 = -3$."
        }
       ],
       "ans": "$b = 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $c$.",
       "sol": [
        {
         "p": "A point on the graph must satisfy the equation, so substitute it."
        },
        {
         "w": "$9 = 1^2 + 6(1) + c$",
         "r": "Substitute $(1, 9)$ with the known $b = 6$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the point gives $x = 1$ and $y = 9$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$c = 2$",
         "r": "Subtract $7$ from both sides.",
         "m": "A1"
        },
        {
         "k": "Reading it back, $1 + 6 + 2 = 9$."
        }
       ],
       "ans": "$c = 2$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the least value of the function, and another point with the height $9$.",
       "sol": [
        {
         "p": "The least value is at the axis, and a point with height $9$ has a mirror image."
        },
        {
         "w": "$y = (-3)^2 + 6(-3) + 2 = 9 - 18 + 2 = -7$",
         "r": "Put $x = -3$ into the function.",
         "m": "M1A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the axis value"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$(-7, 9)$",
         "r": "Mirror $(1, 9)$, which is $4$ units right of the axis.",
         "m": "A1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = -3$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "f": "[[plot -9 3 -9 12 | fn x^2+6x+2 | va -3 | pt 1,9 e (1, 9) | pt -7,9 w (−7, 9) | pt -3,-7 se (−3, −7)]]",
         "c": ""
        },
        {
         "k": "The new point satisfies the equation: $49 - 42 + 2$ is $9$."
        }
       ],
       "ans": "Least value $-7$; $(-7, 9)$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Changing and choosing the form",
   "skills": "5.08, 5.09",
   "topic": "Forms of a quadratic function",
   "uses": [
    2,
    3,
    4,
    "r5.6"
   ],
   "goal": "Change standard form to vertex form, and pick the form that shows what you need.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which form shows the maximum or minimum value directly?",
     "opts": [
      {
       "t": "$y = -2(x - 1)(x - 5)$",
       "fb": "Intercept form shows the zeros, $1$ and $5$.",
       "ok": false,
       "y": "Chose the form that shows the zeros."
      },
      {
       "t": "$y + 10 = -2x^2 + 12x$",
       "fb": "This is standard form with the constant moved.",
       "ok": false,
       "y": "Saw a constant moved and took it for a new form."
      },
      {
       "t": "$y = -2x^2 + 12x - 10$",
       "fb": "Standard form shows the $y$-intercept, $-10$.",
       "ok": false,
       "y": "Chose the form that shows where the graph meets the $y$-axis."
      },
      {
       "t": "$y = -2(x - 3)^2 + 8$",
       "fb": "Vertex form shows that the maximum is $8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask which form has the turning height as a visible number."
      },
      {
       "f": "[[plot -1 7 -10 11 | fn -2(x-3)^2+8 | pt 3,8 n (3, 8)]]",
       "c": "The vertex (3, 8) can be read from the vertex form."
      },
      {
       "w": "$-2(x - 3)^2 \\le 0$",
       "r": "Note that the squared part never helps the value go up.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x - 3$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "$y \\le 8$",
       "r": "Add $8$, the number outside the square.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "the maximum $8$ occurs at $x = 3$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "At $x = 2$ and $x = 4$ the value is $6$, below $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to write $y = 3x^2 - 12x + 5$ in vertex form?",
     "opts": [
      {
       "t": "$y = 3(x^2 - 12x) + 5$",
       "fb": "$-12x \\div 3 = -4x$.",
       "ok": false,
       "y": "Divided the $x$ term by $3$ wrongly."
      },
      {
       "t": "$y = 3x^2 - 12x + 36 + 5$",
       "fb": "Take out the $3$ before you complete the square.",
       "ok": false,
       "y": "Completed the square before taking out the $3$."
      },
      {
       "t": "$y = 3(x^2 - 4x + 5)$",
       "fb": "The $5$ was not divided by $3$, so it cannot go inside.",
       "ok": false,
       "y": "Put the constant inside without dividing it by $3$."
      },
      {
       "t": "$y = 3(x^2 - 4x) + 5$",
       "fb": "Take $3$ out of the first two terms only.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Completing the square needs $x^2$ with coefficient $1$ inside the bracket."
      },
      {
       "w": "$y = 3(x^2 - 4x) + 5$",
       "r": "Take $3$ out of the first two terms.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3(x^2 - 4x) = 3x^2 - 12x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = 3(x^2 - 4x + 4 - 4) + 5$",
       "r": "Halve $-4$, square it, and add and subtract $4$.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -4$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$y = 3(x - 2)^2 - 12 + 5 = 3(x - 2)^2 - 7$",
       "r": "Multiply $-4$ by $3$, then combine."
      },
      {
       "f": "[[plot -2 6 -9 9 | grid | fn 3*(x-2)^2-7 | pt 2,-7 e (2, −7)]]",
       "c": "The new form shows the vertex."
      },
      {
       "k": "The vertex form says the value at $x = 2$ is $-7$, and the original agrees: $12 - 24 + 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^2 + 6x + 1 = (x + 3)^2 + 1$. What is missing?",
     "opts": [
      {
       "t": "Adding $9$",
       "fb": "The $9$ is already inside the square.",
       "ok": false,
       "y": "Added $9$ a second time."
      },
      {
       "t": "Subtracting $9$",
       "fb": "$(x + 3)^2$ has an extra $9$, so the answer is $(x + 3)^2 - 8$.",
       "ok": true
      },
      {
       "t": "Multiplying by $2$",
       "fb": "The coefficient of $x^2$ is $1$.",
       "ok": false,
       "y": "Doubled a coefficient that is already $1$."
      },
      {
       "t": "Nothing is missing",
       "fb": "At $x = 0$ the left side is $1$, but the right side is $10$.",
       "ok": false,
       "y": "Did not test a value."
      }
     ],
     "sol": [
      {
       "p": "Expand the student's square and see what is extra."
      },
      {
       "f": "[[plot -7 1 -9 6 | fn x^2+6x+1 | pt -3,-8 se (−3, −8)]]",
       "c": ""
      },
      {
       "w": "$x^2 + 6x + 9 - 9 + 1$",
       "r": "Add $9$ to make the square, then subtract it.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 6$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x + 3)^2 - 8$",
       "r": "Combine $-9$ and $1$."
      },
      {
       "k": "Putting $-3$ into $x^2 + 6x + 1$ gives $-8$, the lowest value of the corrected form."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Leading coefficient 1",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $y = x^2 - 8x + 3$ in vertex form, and state the vertex.",
       "sol": [
        {
         "p": "The leading coefficient is $1$, so complete the square directly, or find the vertex first."
        },
        {
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$y = x^2 - 8x + 16 - 16 + 3$",
         "r": "Add and subtract the square of half of $-8$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -8$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$y = (x - 4)^2 - 13$",
         "r": "Write the square, then combine $-16 + 3$.",
         "m": "A1"
        },
        {
         "w": "Vertex $(4, -13)$",
         "r": "Read it from the form.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 4$ and $k = -13$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$x = -\\dfrac{-8}{2(1)} = 4$",
         "r": "Find the axis.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$ and $b = -8$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = 4^2 - 8(4) + 3 = -13$, so the vertex is $(4, -13)$",
         "r": "Substitute $x = 4$.",
         "m": "A1"
        },
        {
         "w": "$y = (x - 4)^2 - 13$",
         "r": "Use the factor $1$ with this vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -15 8 | fn x^2-8x+3 | pt 4,-13 se (4, −13)]]",
         "c": ""
        },
        {
         "k": "Expanding gives $x^2 - 8x + 16 - 13$, which is the original."
        }
       ],
       "ans": "$y = (x - 4)^2 - 13$; $(4, -13)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $y = (x + 2)(x - 6)$ in standard form.",
       "sol": [
        {
         "p": "Intercept form becomes standard form by multiplying out the two brackets."
        },
        {
         "w": "$y = x^2 - 6x + 2x - 12$",
         "r": "Write all four products.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of one bracket takes both of the other"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = x^2 - 4x - 12$",
         "r": "Combine the middle terms.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           ""
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "The factor $x - 6$ means zero at $6$, and $36 - 24 - 12$ confirms it."
        }
       ],
       "ans": "$y = x^2 - 4x - 12$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r6-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A common factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write $y = -2x^2 - 12x - 11$ in vertex form.",
       "sol": [
        {
         "p": "A leading coefficient other than $1$ must be taken out of the $x$ terms first."
        },
        {
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$y = -2(x^2 + 6x) - 11$",
         "r": "Take $-2$ out of the first two terms.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-2(x^2 + 6x) = -2x^2 - 12x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$y = -2(x^2 + 6x + 9 - 9) - 11$",
         "r": "Halve $6$, square it, and add and subtract $9$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$y = -2(x + 3)^2 + 18 - 11$",
         "r": "Multiply $-9$ by $-2$.",
         "m": "A1"
        },
        {
         "w": "$y = -2(x + 3)^2 + 7$",
         "r": "Combine the numbers.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$x = -\\dfrac{-12}{2(-2)} = -3$",
         "r": "Find the axis.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$ and $b = -12$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = -2(-3)^2 - 12(-3) - 11$",
         "r": "Substitute $x = -3$.",
         "m": "M1"
        },
        {
         "w": "$y = -18 + 36 - 11 = 7$, so the vertex is $(-3, 7)$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "w": "$y = -2(x + 3)^2 + 7$",
         "r": "Use the factor $-2$ with this vertex.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "vertex $(-3, 7)$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "f": "[[plot -6 1 -12 9 | fn -2x^2-12x-11 | pt -3,7 n (−3, 7)]]",
         "c": ""
        },
        {
         "k": "At $x = 0$ the new form gives $-18 + 7 = -11$, the constant of the original."
        }
       ],
       "ans": "$y = -2(x + 3)^2 + 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Three forms of one function are $y = x^2 - 2x - 15$, $\\; y = (x - 5)(x + 3)$ and $y = (x - 1)^2 - 16$. Say which form shows (i) the zeros, (ii) the $y$-intercept and (iii) the minimum, and give each one.",
       "sol": [
        {
         "p": "Each form shows one feature without extra work, so match each feature with its form."
        },
        {
         "w": "(i) $y = (x - 5)(x + 3)$: the zeros are $5$ and $-3$",
         "r": "Read the zeros from the factors.",
         "m": "A1",
         "rules": [
          [
           "Intercept form",
           "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
           "$p = 5$ and $q = -3$"
          ]
         ],
         "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
        },
        {
         "w": "(ii) $y = x^2 - 2x - 15$: the $y$-intercept is $-15$",
         "r": "Read the constant.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the constant is $-15$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "(iii) $y = (x - 1)^2 - 16$: the minimum is $-16$",
         "r": "Read the number outside the square.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "vertex $(1, -16)$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "f": "[[plot -6 8 -18 8 | fn x^2-2x-15 | pt -3,0 ne (−3, 0) | pt 5,0 nw (5, 0) | pt 0,-15 w (0, −15) | pt 1,-16 se (1, −16)]]",
         "c": ""
        },
        {
         "k": "The middle of $5$ and $-3$ is $1$, matching the vertex."
        }
       ],
       "ans": "Zeros $5$ and $-3$; $y$-intercept $-15$; minimum $-16$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r6-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "All three forms",
     "stem": "Let $f(x) = 3x^2 - 12x - 36$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write $f(x)$ in intercept form.",
       "sol": [
        {
         "p": "Take out the common number first, then the trinomial factors easily."
        },
        {
         "w": "$3(x^2 - 4x - 12)$",
         "r": "Take out the greatest common factor.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$3$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$3(x - 6)(x + 2)$",
         "r": "Find two numbers with product $-12$ and sum $-4$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -6$ and $q = 2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "A zero of the factored form should also be a zero of the original: $108 - 72 - 36 = 0$."
        }
       ],
       "ans": "$f(x) = 3(x - 6)(x + 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write $f(x)$ in vertex form.",
       "sol": [
        {
         "p": "Factor $3$ from the $x$ terms only, then complete the square inside."
        },
        {
         "w": "$3(x^2 - 4x + 4 - 4) - 36$",
         "r": "Take $3$ out of the first two terms, then add and subtract $4$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$3(x - 2)^2 - 12 - 36$",
         "r": "Multiply the $-4$ by $3$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$3$ times each term"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$3(x - 2)^2 - 48$",
         "r": "Combine the numbers.",
         "m": "A1"
        },
        {
         "k": "The middle of the zeros $6$ and $-2$ is $2$, the axis seen here."
        }
       ],
       "ans": "$f(x) = 3(x - 2)^2 - 48$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "For which value of $m$ does $y = f(x) + m$ touch the $x$-axis once? Write that function as a square.",
       "sol": [
        {
         "p": "Touching once means the vertex sits on the $x$-axis, and adding $m$ only moves the graph up."
        },
        {
         "w": "$y = 3(x - 2)^2 - 48 + m$",
         "r": "Add $m$ to the vertex form.",
         "m": "M1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "up $m$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$m = 48$",
         "r": "Set the vertex height $-48 + m$ equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens upward and touches when the lowest height is $0$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$y = 3(x - 2)^2$",
         "r": "Put $m = 48$ in.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -55 30 | fn 3x^2-12x-36 | fd 3(x-2)^2 | pt 2,-48 se (2, −48) | pt 2,0 ne (2, 0)]]",
         "c": "Moving the graph up 48 puts the vertex on the x-axis."
        },
        {
         "k": "Its discriminant is $144 - 144 = 0$, so there is one point of contact."
        }
       ],
       "ans": "$m = 48$; $y = 3(x - 2)^2$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "When a quadratic meets a condition",
   "skills": "5.10, 5.11",
   "topic": "Using quadratic functions",
   "uses": [
    3,
    4,
    "r5.5"
   ],
   "goal": "Use a graph or an equation to find where $f(x)$ equals, is above or is below a value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you see the solutions of $f(x) > 0$ on a graph?",
     "opts": [
      {
       "t": "The $x$-values where the graph is above the $x$-axis",
       "fb": "$f(x)$ is the height of the graph.",
       "ok": true
      },
      {
       "t": "The $x$-values to the right of the $y$-axis",
       "fb": "That is $x > 0$.",
       "ok": false,
       "y": "Read the inequality about $x$ instead of the height."
      },
      {
       "t": "The points where the graph crosses the $x$-axis",
       "fb": "There $f(x) = 0$.",
       "ok": false,
       "y": "Gave the points where $f$ is exactly zero."
      },
      {
       "t": "The $y$-values where the graph is above the $x$-axis",
       "fb": "Solutions are $x$-values.",
       "ok": false,
       "y": "Listed heights when the question asks for inputs."
      }
     ],
     "sol": [
      {
       "p": "$f(x)$ is the height, so \"greater than $0$\" is a statement about where the graph is."
      },
      {
       "f": "[[plot -4 6 -6 7 | fn x^2-2x-3 | under x^2-2x-3 ; -4 -1 | under x^2-2x-3 ; 3 6]]",
       "c": "An example. The shaded parts show where the graph is above the x-axis."
      },
      {
       "w": "$f(x) > 0$ means that the height is positive",
       "r": "Look for the parts above the $x$-axis."
      },
      {
       "w": "Give the $x$-values of those parts",
       "r": "Read them along the horizontal axis.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the zeros are where the sign can change"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "At $x = 4$ the example gives $16 - 8 - 3 = 5$, positive, where it is shaded."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p6-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A parabola opens downward and has the zeros $-2$ and $4$. Where is $f(x) > 0$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$x > 4$",
       "fb": "The graph goes down after $4$.",
       "ok": false,
       "y": "Looked only to the right of the last zero."
      },
      {
       "t": "Nowhere",
       "fb": "The vertex is above the axis, between the zeros.",
       "ok": false,
       "y": "Said the graph is never above the axis, although its top is."
      },
      {
       "t": "$x < -2$ or $x > 4$",
       "fb": "The graph is below the axis there.",
       "ok": false,
       "y": "Chose the parts where the graph is below the axis."
      },
      {
       "t": "$-2 < x < 4$",
       "fb": "The graph is above the axis between the zeros.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Picture the shape: which part of a downward parabola is above the axis?"
      },
      {
       "f": "[[plot -5 7 -6 11 | fn -(x+2)(x-4) | under -(x+2)(x-4) ; -2 4 | pt -2,0 nw −2 | pt 4,0 ne 4]]",
       "c": "The graph is above the x-axis between −2 and 4."
      },
      {
       "w": "It opens downward, so the top is between $-2$ and $4$",
       "r": "Sketch the two zeros and the shape.",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "the factor in front is negative"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "w": "$-2 < x < 4$",
       "r": "Leave out the zeros, where the height is $0$."
      },
      {
       "k": "At $x = 1$ a test gives a positive height, and at $x = 5$ a negative one."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you solve $f(x) = 7$ if $f(x) = x^2 - 6x + 12$?",
     "opts": [
      {
       "t": "Write $x^2 - 6x + 12 = 7$, then make one side $0$",
       "fb": "This gives $x^2 - 6x + 5 = 0$.",
       "ok": true
      },
      {
       "t": "Work out $f(7)$",
       "fb": "$7$ is the output, not the input.",
       "ok": false,
       "y": "Put $7$ into the function, although $7$ is an output."
      },
      {
       "t": "Find the vertex",
       "fb": "This gives only the lowest point.",
       "ok": false,
       "y": "Looked for the lowest point, which does not answer $f(x) = 7$."
      },
      {
       "t": "Solve $x^2 - 6x + 12 = 0$",
       "fb": "This is $f(x) = 0$.",
       "ok": false,
       "y": "Solved for height $0$ instead of height $7$."
      }
     ],
     "sol": [
      {
       "p": "Set the whole function equal to $7$, then make one side $0$."
      },
      {
       "f": "[[plot -1 7 -1 14 | fn x^2-6x+12 | dash 0,7 | pt 1,7 sw (1, 7) | pt 5,7 se (5, 7)]]",
       "c": ""
      },
      {
       "w": "$x^2 - 6x + 5 = 0$",
       "r": "Subtract $7$ from both sides."
      },
      {
       "w": "$(x - 1)(x - 5) = 0$, so $x = 1$ or $x = 5$",
       "r": "Factor, then set each factor to $0$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 1$ and $q = x - 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Both inputs give $7$: $1 - 6 + 12$ and $25 - 30 + 12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the graph",
     "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | 1,-2,-3]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which values of $x$ is $f(x) = 0$, and for which is $f(x) = 5$?",
       "sol": [
        {
         "p": "Zeros are the crossings, and other heights are read along a horizontal line."
        },
        {
         "w": "$f(x) = 0$: $\\; x = -1$ and $x = 3$",
         "r": "Read the $x$-intercepts.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           ""
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$f(x) = 5$: $\\; x = -2$ and $x = 4$",
         "r": "Look along the line at height $5$.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the line $y = 5$ meets the parabola"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "f": "[[plot -6 6 -6 7 | grid | 1,-2,-3 | ha 5 | pt -2,5 nw (−2, 5) | pt 4,5 ne (4, 5) | pt -1,0 sw (−1, 0) | pt 3,0 se (3, 0)]]",
         "c": ""
        },
        {
         "k": "Both pairs are centred on the axis $x = 1$."
        }
       ],
       "ans": "$-1$ and $3$; $-2$ and $4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which values of $x$ is $f(x) < 0$, and for which is $f(x) > 0$?",
       "sol": [
        {
         "p": "The zeros split the line into regions where the sign stays the same."
        },
        {
         "f": "[[plot -6 6 -6 7 | grid | 1,-2,-3 | under x^2-2x-3 ; -1 3]]",
         "c": "The shaded part shows where the graph is below the x-axis."
        },
        {
         "w": "$f(x) < 0$: $\\; -1 < x < 3$",
         "r": "Pick the part below the axis.",
         "m": "A1"
        },
        {
         "w": "$f(x) > 0$: $\\; x < -1$ or $x > 3$",
         "r": "Pick the parts above it.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the sign changes only at $-1$ and $3$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "k": "A test value inside, $x = 0$, gives $-3$, and one outside, $x = 4$, gives $5$."
        }
       ],
       "ans": "$-1 < x < 3$; $x < -1$ or $x > 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r6-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "With an equation",
     "stem": "Let $g(x) = -x^2 + 2x + 8$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $g(x) = 5$, and explain the result on the graph.",
       "sol": [
        {
         "p": "Set the function equal to $5$, make one side $0$, and link the answers to the graph."
        },
        {
         "w": "$-x^2 + 2x + 8 = 5$, so $x^2 - 2x - 3 = 0$",
         "r": "Subtract $5$, then multiply by $-1$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$",
         "r": "Factor, then set each factor to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 3$ and $q = x + 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -4 6 -4 11 | fn -x^2+2x+8 | ha 5 | pt -1,5 nw (−1, 5) | pt 3,5 ne (3, 5)]]",
         "c": ""
        },
        {
         "w": "The graph meets the line $y = 5$ at $(3, 5)$ and $(-1, 5)$",
         "r": "Note that each solution is the $x$-value of a meeting point.",
         "m": "R1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$g(x) = 5$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "k": "Putting the larger solution back: $-9 + 6 + 8$ is $5$, the required height."
        }
       ],
       "ans": "$x = 3$ or $x = -1$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For which values of $x$ is $g(x) \\ge 0$?",
       "sol": [
        {
         "p": "Find where $g$ is $0$, then decide which side of the zeros is above the axis."
        },
        {
         "w": "$-(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$",
         "r": "Take out $-1$, then factor.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -4$ and $q = 2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "f": "[[plot -4 6 -4 11 | fn -x^2+2x+8 | under -x^2+2x+8 ; -2 4 | pt -2,0 nw (−2, 0) | pt 4,0 ne (4, 0)]]",
         "c": "The graph crosses the axis at the zeros, so the sign can only change there."
        },
        {
         "w": "The graph opens downward",
         "r": "Note that the part above the axis is between the zeros.",
         "m": "M1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = -1$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "w": "$-2 \\le x \\le 4$",
         "r": "Include the ends, because of $\\ge$.",
         "m": "A1"
        },
        {
         "k": "One test point inside, $x = 1$, gives $9$; one outside, $x = 5$, gives $-7$."
        }
       ],
       "ans": "$-2 \\le x \\le 4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r6-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Above a line",
     "stem": "Let $f(x) = x^2 - 4x + 7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $f(x) > 0$ for every $x$.",
       "sol": [
        {
         "p": "\"Positive for every $x$\" means the lowest value is above $0$, which the square shows."
        },
        {
         "w": "$f(x) = x^2 - 4x + 4 - 4 + 7 = (x - 2)^2 + 3$",
         "r": "Add and subtract the square of half of $-4$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x - 2)^2 \\ge 0$, so $f(x) \\ge 3 > 0$",
         "r": "Add $3$ to a number that is never negative.",
         "m": "R1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = x - 2$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot -3 7 -1 15 | fn x^2-4x+7 | pt 2,3 s (2, 3)]]",
         "c": ""
        },
        {
         "k": "The discriminant $16 - 28 = -12$ is negative, so the graph never meets the axis."
        }
       ],
       "ans": "$f(x) \\ge 3$ (AG)"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For which values of $x$ is $f(x) < 12$?",
       "sol": [
        {
         "p": "Solve the equation first to find the ends, then use the shape to choose the region."
        },
        {
         "w": "$x^2 - 4x - 5 = 0$ at the ends",
         "r": "Set $f(x) = 12$, then subtract $12$.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$",
         "r": "Factor, then solve.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 5$ and $q = x + 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$-1 < x < 5$",
         "r": "Pick the region between the ends, since it opens upward.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = 1$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "f": "[[plot -3 7 -1 15 | fn x^2-4x+7 | dash 0,12 | pt -1,12 nw (−1, 12) | pt 5,12 ne (5, 12)]]",
         "c": ""
        },
        {
         "k": "The value at $x = 0$ is $7 < 12$, while $x = 6$ gives $19$."
        }
       ],
       "ans": "$-1 < x < 5$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find $k$ if $f(x) = k$ has two solutions that are $6$ units apart.",
       "sol": [
        {
         "p": "Solutions $6$ apart sit $3$ units either side of the axis."
        },
        {
         "w": "$x = 2 + 3 = 5$ and $x = 2 - 3 = -1$",
         "r": "Step $3$ each way from the axis $x = 2$.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = 2$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "$k = f(5) = 25 - 20 + 7$",
         "r": "Substitute one of the solutions.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$f(5)$ is the height at $x = 5$"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$k = 12$",
         "r": "Note that $f(-1) = 1 + 4 + 7$ gives the same height.",
         "m": "A1"
        },
        {
         "k": "Then $x^2 - 4x - 5 = 0$ has solutions $5$ and $-1$, which are $6$ apart."
        }
       ],
       "ans": "$k = 12$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Modeling with quadratic functions",
   "skills": "5.12",
   "topic": "Using quadratic functions",
   "uses": [
    2,
    3,
    4,
    "r5.8"
   ],
   "goal": "Build a quadratic model and explain its vertex and intercepts in context.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$h(t)$ is the height of a ball after $t$ seconds. What does the vertex $(2, 21)$ mean?",
     "opts": [
      {
       "t": "The ball reaches its greatest height, $21$ m, after $2$ seconds",
       "fb": "The first coordinate is time and the second is height.",
       "ok": true
      },
      {
       "t": "The ball starts at a height of $21$ m",
       "fb": "The starting height is $h(0)$.",
       "ok": false,
       "y": "Read the vertex height as the height at time $0$."
      },
      {
       "t": "The ball travels for $2$ seconds and lands $21$ m away",
       "fb": "The second coordinate is a height, not a distance.",
       "ok": false,
       "y": "Took the second number as a horizontal distance."
      },
      {
       "t": "The ball lands after $21$ seconds",
       "fb": "It lands when $h(t) = 0$.",
       "ok": false,
       "y": "Read the height as a time."
      }
     ],
     "sol": [
      {
       "p": "A vertex gives the turning point, so ask what each coordinate measures."
      },
      {
       "f": "[[plot 0 5 0 24 | fn -4.25(x-2)^2+21 ; 0 4.222 | pt 2,21 n (2, 21) | xl time (s) | yl height (m)]]",
       "c": ""
      },
      {
       "w": "Time in seconds goes in, height in meters comes out",
       "r": "Read the units of each coordinate."
      },
      {
       "w": "$(2, 21)$ is the highest point",
       "r": "Use the fact that the path opens downward.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens downward"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "k": "The graph rises until $2$ s and falls after it, with $21$ m as the peak."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p7-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The profit is $P(x) = -4x^2 + 80x - 150$. How do you find the price that gives the greatest profit?",
     "opts": [
      {
       "t": "Use the largest price possible",
       "fb": "The profit falls after the vertex.",
       "ok": false,
       "y": "Assumed that the profit keeps rising with price."
      },
      {
       "t": "Find $x = -\\dfrac{b}{2a}$",
       "fb": "The greatest value is at the vertex.",
       "ok": true
      },
      {
       "t": "Solve $P(x) = 0$",
       "fb": "This gives the prices with no profit.",
       "ok": false,
       "y": "Solved for zero profit instead of the largest profit."
      },
      {
       "t": "Find $P(0)$",
       "fb": "This is the profit when the price is $0$.",
       "ok": false,
       "y": "Worked out the profit at price $0$."
      }
     ],
     "sol": [
      {
       "p": "The greatest value of a downward parabola is at its vertex."
      },
      {
       "f": "[[plot 0 20 -170 280 | fn -4x^2+80x-150 | pt 10,250 n (10, 250) | xl price x | yl profit]]",
       "c": "The greatest profit is at the vertex."
      },
      {
       "w": "$x = -\\dfrac{80}{2(-4)} = 10$",
       "r": "Find the axis of symmetry.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -4$ and $b = 80$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$P(10) = -400 + 800 - 150 = 250$",
       "r": "Substitute to get the greatest profit."
      },
      {
       "k": "At prices $9$ and $11$ the profit is $246$, just below $250$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A model for the height of a rocket gives $h(t) = 0$ at $t = -0.5$ and $t = 9$. What does this tell you?",
     "opts": [
      {
       "t": "The rocket is in the air for $9.5$ seconds",
       "fb": "The time before $t = 0$ does not count.",
       "ok": false,
       "y": "Counted the time before launch as flying time."
      },
      {
       "t": "The model is wrong",
       "fb": "A model can have values outside its domain.",
       "ok": false,
       "y": "Thought that a negative root makes a model wrong."
      },
      {
       "t": "The rocket is launched at $t = -0.5$",
       "fb": "The model starts at $t = 0$.",
       "ok": false,
       "y": "Placed the launch before the model starts."
      },
      {
       "t": "The rocket lands after $9$ seconds",
       "fb": "Time starts at $t = 0$, so only the positive value has a meaning.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Time starts at $0$, so only some solutions of $h(t) = 0$ make sense."
      },
      {
       "f": "[[plot -2 11 -20 110 | fd -4.4(x+0.5)(x-9) ; -0.5 0 | fn -4.4(x+0.5)(x-9) ; 0 9 | pt -0.5,0 nw −0.5 | pt 9,0 ne 9]]",
       "c": "The solid part, with t ≥ 0, describes the rocket."
      },
      {
       "w": "The domain is $t \\ge 0$",
       "r": "Leave out times before the launch.",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the domain is the set of times that make sense"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "w": "$t = 9$",
       "r": "Take the positive time when the height is $0$."
      },
      {
       "k": "The negative root $-0.5$ is earlier than the launch at $t = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A jump",
     "stem": "The height of a frog is $h(t) = -5t^2 + 6t$ meters after $t$ seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "When does the frog land?",
       "sol": [
        {
         "p": "\"Lands\" means the height is $0$, so solve $h(t) = 0$."
        },
        {
         "w": "$-5t^2 + 6t = 0$, so $t(-5t + 6) = 0$",
         "r": "Take out the common factor $t$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$t$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$t = 1.2$ s",
         "r": "Set $-5t + 6 = 0$, since $t = 0$ is the start.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = t$ and $q = -5t + 6$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "Putting $1.2$ into the height gives $-7.2 + 7.2$, which is the ground."
        }
       ],
       "ans": "$1.2$ s"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest height.",
       "sol": [
        {
         "p": "The greatest height is at the vertex, halfway between the start and the landing."
        },
        {
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$t = -\\dfrac{6}{2(-5)} = 0.6$",
         "r": "Find when the frog is highest.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -5$ and $b = 6$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$h(0.6) = -5(0.6)^2 + 6(0.6)$",
         "r": "Substitute into the model.",
         "m": "M1",
         "rules": [
          [
           "Function notation",
           "$f(a)$ is the output when the input is $a$",
           "$h(0.6)$ is the height at $0.6$ s"
          ]
         ],
         "y": "The brackets name what goes into the rule."
        },
        {
         "w": "$h = 1.8$ m",
         "r": "Work out $-1.8 + 3.6$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = -5x^2 + 6x$",
         "r": "Graph the height for $0 \\le x \\le 2$ and $0 \\le y \\le 3$.",
         "m": "M1"
        },
        {
         "w": "$(0.6, 1.8)$",
         "r": "Use G-Solv, then MAX.",
         "m": "M1"
        },
        {
         "w": "$1.8$ m",
         "r": "Read the height, the $y$-coordinate.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 1.5 0 2.2 | fn 6x-5x^2 ; 0 1.2 | pt 0.6,1.8 n (0.6, 1.8) | pt 1.2,0 ne (1.2, 0) | xl time (s) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "The vertex time $0.6$ is exactly halfway between $0$ and $1.2$."
        }
       ],
       "ans": "$1.8$ m"
      }
     ],
     "marks": 5
    },
    {
     "id": "r6-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Build the model",
     "stem": "A drone takes off from a roof $6$ m high. Its path is a parabola. After $5$ seconds it reaches its greatest height, $31$ m.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write its height, $h(t)$, in vertex form.",
       "sol": [
        {
         "p": "The top of the path is given, so vertex form leaves one number to find from the start."
        },
        {
         "f": "[[plot 0 12 0 36 | fn -(x-5)^2+31 ; 0 10.568 | pt 0,6 e (0, 6) | pt 5,31 n (5, 31) | tag 5,14 n h = a(t − 5)² + 31 | xl time (s) | yl height (m)]]",
         "c": "The highest point is the vertex. The start gives one more point. The curve opens downward, so expect $a$ to be negative."
        },
        {
         "w": "$h(t) = a(t - 5)^2 + 31$",
         "r": "Let $a$ be the number in front, with vertex $(5, 31)$.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 5$ and $k = 31$, the time and height of the top"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$6 = a(0 - 5)^2 + 31$, so $25a = -25$ and $a = -1$",
         "r": "Use the roof: the height is $6$ at time $0$.",
         "m": "A1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$t = 0$ and the height $6$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$h(t) = -(t - 5)^2 + 31$",
         "r": "Write the model.",
         "m": "A1"
        },
        {
         "k": "At $t = 10$ the height is $6$ again, level with the roof."
        }
       ],
       "ans": "$h(t) = -(t - 5)^2 + 31$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "When does it reach the ground? Give your answer to $3$ significant figures.",
       "sol": [
        {
         "p": "The ground is height $0$, and vertex form makes the square easy to isolate."
        },
        {
         "h": "Method 1: Square roots"
        },
        {
         "w": "$-(t - 5)^2 + 31 = 0$, so $(t - 5)^2 = 31$",
         "r": "Set the height to $0$ and isolate the square.",
         "m": "M1"
        },
        {
         "w": "$t = 5 \\pm \\sqrt{31}$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 31$, with the squared quantity $t - 5$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$t = 10.6$ $(10.567\\ldots)$ s",
         "r": "Reject the negative value.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = -(x - 5)^2 + 31$",
         "r": "Graph the height for $0 \\le x \\le 12$ and $-5 \\le y \\le 35$.",
         "m": "M1"
        },
        {
         "w": "$x = 10.6$ $(10.567\\ldots)$",
         "r": "Use G-Solv, then ROOT.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the height is $0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$t = 10.6$ s",
         "r": "The other root is before the take-off.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 36 | fn -(x-5)^2+31 ; 0 10.568 | pt 0,6 e (0, 6) | pt 5,31 n (5, 31) | pt 10.568,0 ne (10.6, 0) | xl time (s) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "At $t = 10.6$ the height is $-31.36 + 31 = -0.36$, just below ground after rounding."
        }
       ],
       "ans": "$10.6$ s"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For how long is the drone higher than $22$ m?",
       "sol": [
        {
         "p": "Find the two times at exactly $22$ m, and the drone is higher between them."
        },
        {
         "f": "[[plot 0 12 0 36 | fn -(x-5)^2+31 ; 0 10.568 | ha 22 | dots 2,22 8,22 | xl time (s) | yl height (m)]]",
         "c": "The drone is above the dashed line between the two marked times."
        },
        {
         "w": "$-(t - 5)^2 + 31 = 22$, so $(t - 5)^2 = 9$ and $t = 2$ or $t = 8$",
         "r": "Solve for the times at $22$ m.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 9$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$8 - 2 = 6$ s",
         "r": "Subtract the start of the time window from its end.",
         "m": "A1"
        },
        {
         "k": "At $t = 5$ the drone is at $31$ m, well above $22$."
        }
       ],
       "ans": "$6$ seconds"
      }
     ],
     "marks": 8
    },
    {
     "id": "r6-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Ticket prices",
     "stem": "A cinema sells $300$ tickets a day at $200$ baht each. For every $10$ baht it adds to the price, it sells $10$ fewer tickets.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "The price goes up by $10$ baht $n$ times. Show that the income is $R = -100n^2 + 1000n + 60\\,000$.",
       "sol": [
        {
         "p": "Both the price and the number of tickets change with $n$, and income is their product."
        },
        {
         "w": "Price $200 + 10n$, tickets $300 - 10n$",
         "r": "Write both amounts after $n$ rises.",
         "m": "M1"
        },
        {
         "w": "$R = (200 + 10n)(300 - 10n)$",
         "r": "Multiply price by tickets.",
         "m": "M1"
        },
        {
         "w": "$R = 60\\,000 - 2000n + 3000n - 100n^2 = -100n^2 + 1000n + 60\\,000$",
         "r": "Expand and combine like terms.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of one bracket takes both of the other"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "With no price rise, $R = 200 \\times 300 = 60\\,000$, which the formula also gives."
        }
       ],
       "ans": "$R = -100n^2 + 1000n + 60\\,000$ (AG)"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the price that gives the greatest income, and that income.",
       "sol": [
        {
         "p": "The income is a downward parabola in $n$, so the maximum is at its vertex."
        },
        {
         "w": "$n = -\\dfrac{1000}{2(-100)} = 5$",
         "r": "Find the axis in terms of $n$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -100$ and $b = 1000$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "Price $= 200 + 10(5) = 250$ baht",
         "r": "Turn the number of rises into a price.",
         "m": "A1"
        },
        {
         "w": "$R = 250 \\times 250 = 62\\,500$ baht",
         "r": "Count the tickets as $300 - 50 = 250$.",
         "m": "A1"
        },
        {
         "k": "Trying $n = 4$ and $n = 6$ gives $62\\,400$ each, below $62\\,500$."
        }
       ],
       "ans": "$250$ baht; $62\\,500$ baht"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $n$ is the income at least $60\\,000$ baht?",
       "sol": [
        {
         "p": "Set the income equal to $60\\,000$ to find the ends of the interval."
        },
        {
         "w": "$-100n(n - 10) = 0$, so $n = 0$ or $n = 10$",
         "r": "Subtract $60\\,000$ and factor.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = -100n$ and $q = n - 10$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$0 \\le n \\le 10$",
         "r": "Choose between the ends, since the graph opens downward.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "the $n^2$ term is negative"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "f": "[[plot 0 14 50000 65000 | fn -100x^2+1000x+60000 ; 0 14 | ha 60000 | pt 5,62500 n (5, 62 500) | pt 10,60000 ne (10, 60 000) | xl n | yl income (baht)]]",
         "c": ""
        },
        {
         "k": "The midpoint $n = 5$ gives $62\\,500$, which is above $60\\,000$."
        }
       ],
       "ans": "$0 \\le n \\le 10$"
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
   "title": "A line and a parabola",
   "skills": "5.13",
   "topic": "Using quadratic functions",
   "uses": [
    4,
    6,
    "r3.2"
   ],
   "goal": "Solve systems with one linear and one quadratic equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r6-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you begin to solve $y = x^2 - 2x$ and $y = x + 4$?",
     "opts": [
      {
       "t": "Add the two equations",
       "fb": "This gives $2y$ and does not remove a variable.",
       "ok": false,
       "y": "Added the two equations, which keeps $y$."
      },
      {
       "t": "Find the vertex of the parabola",
       "fb": "This is not needed.",
       "ok": false,
       "y": "Looked for a turning point, which the meeting points do not need."
      },
      {
       "t": "Write $x^2 - 2x = x + 4$",
       "fb": "Both sides equal $y$ at a meeting point.",
       "ok": true
      },
      {
       "t": "Write $x^2 - 2x = 0$ and $x + 4 = 0$",
       "fb": "This finds where each graph meets the $x$-axis.",
       "ok": false,
       "y": "Set each graph to the $x$-axis separately."
      }
     ],
     "sol": [
      {
       "p": "At a meeting point both graphs have the same height."
      },
      {
       "f": "[[plot -3 6 -3 11 | fn x^2-2x | dash 1,4 | pt 4,8 e (4, 8) | pt -1,3 w (−1, 3)]]",
       "c": "At each meeting point the two y-values are equal."
      },
      {
       "w": "$x^2 - 2x = x + 4$, so $x^2 - 3x - 4 = 0$",
       "r": "Set the two expressions equal.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the parabola equals the line"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$(x - 4)(x + 1) = 0$, so $x = 4$ or $x = -1$",
       "r": "Factor and solve."
      },
      {
       "w": "$(4, 8)$ and $(-1, 3)$",
       "r": "Put each value into $y = x + 4$."
      },
      {
       "k": "Both points also fit the parabola: $16 - 8 = 8$ and $1 + 2 = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p8-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Setting a line equal to a parabola gives a quadratic with a discriminant of $-7$. What does this mean?",
     "opts": [
      {
       "t": "They meet at $x = -7$",
       "fb": "The discriminant is not a solution.",
       "ok": false,
       "y": "Treated the discriminant as a meeting point."
      },
      {
       "t": "The line and the parabola do not meet",
       "fb": "There are no real solutions.",
       "ok": true
      },
      {
       "t": "They meet at one point",
       "fb": "This needs a discriminant of $0$.",
       "ok": false,
       "y": "Took a negative discriminant for zero."
      },
      {
       "t": "They meet at two points",
       "fb": "This needs a positive discriminant.",
       "ok": false,
       "y": "Took a negative discriminant for positive."
      }
     ],
     "sol": [
      {
       "p": "The discriminant counts real solutions, which are the meeting points."
      },
      {
       "f": "[[plot -4 5 -3 8 | fn x^2-2x+3 | dash 1,-2]]",
       "c": "An example of a line that misses the parabola."
      },
      {
       "w": "The discriminant $-7$ is negative",
       "r": "Compare it with $0$.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "a negative value means no real solutions"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "So the line and the parabola never meet",
       "r": "Link the solutions to the meeting points.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "no solution means no meeting point"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "In the example, $x^2 - 2x + 3$ stays at $2$ or above and never meets $y = -2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $y = x^2 - 4x + 6$ and $y = 3x - 4$, and gives the answer \"$x = 2$ and $x = 5$\". What is missing?",
     "opts": [
      {
       "t": "Nothing is missing",
       "fb": "Two unknowns need two values for each solution.",
       "ok": false,
       "y": "Did not notice that a system has two unknowns."
      },
      {
       "t": "The vertex",
       "fb": "The vertex is usually not a solution.",
       "ok": false,
       "y": "Added the turning point, which is not a meeting point in general."
      },
      {
       "t": "A third solution",
       "fb": "A line and a parabola meet at most twice.",
       "ok": false,
       "y": "Expected a third solution from a line and a parabola."
      },
      {
       "t": "The $y$-coordinate for each $x$",
       "fb": "Each solution of a system is a point.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A solution of a system gives both unknowns."
      },
      {
       "f": "[[plot -2 8 -3 14 | grid | fn x^2-4*x+6 | fd 3*x-4 | pt 2,2 se (2, ?) | pt 5,11 se (5, ?)]]",
       "c": "A solution of the system is a point, so it needs a $y$-value."
      },
      {
       "w": "$y = 3(2) - 4 = 2$",
       "r": "Substitute $x = 2$ into the line to find its height.",
       "rules": [
        [
         "Solution of a system",
         "the values that make both equations true at once",
         "each solution is a point"
        ]
       ],
       "y": "On a graph those values are a point on both lines, which is where the lines cross."
      },
      {
       "w": "$y = 3(5) - 4 = 11$",
       "r": "Substitute $x = 5$ into the line in the same way."
      },
      {
       "w": "$(2, 2)$ and $(5, 11)$",
       "r": "Write both answers as points."
      },
      {
       "k": "The parabola gives the same heights: $2^2 - 4(2) + 6 = 2$ and $5^2 - 4(5) + 6 = 11$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor the difference",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $y = x^2$ and $y = 2x + 8$.",
       "sol": [
        {
         "p": "Both equations give $y$, so set the two expressions equal."
        },
        {
         "w": "$x^2 = 2x + 8$, so $x^2 - 2x - 8 = 0$",
         "r": "Set the expressions equal and make one side $0$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$x^2 = 2x + 8$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$",
         "r": "Factor, then set each factor to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 4$ and $q = x + 2$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$y = 2(4) + 8 = 16$ and $y = 2(-2) + 8 = 4$",
         "r": "Substitute each value into the line.",
         "m": "M1"
        },
        {
         "w": "$(4, 16)$ and $(-2, 4)$",
         "r": "Write each solution as a point.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 7 -2 20 | fn x^2 | dash 2,8 | pt 4,16 e (4, 16) | pt -2,4 w (−2, 4)]]",
         "c": ""
        },
        {
         "k": "Both points fit $y = x^2$: $4^2 = 16$ and $(-2)^2 = 4$."
        }
       ],
       "ans": "$(4, 16)$ and $(-2, 4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the solutions of the system in this graph.\n\n[[plot -8 8 -6 6 | grid | -1,0,4 | line 1,2]]",
       "sol": [
        {
         "p": "The graph already shows where the line crosses the curve."
        },
        {
         "w": "$(-2, 0)$",
         "r": "Read the first meeting point.",
         "m": "A1"
        },
        {
         "w": "$(1, 3)$",
         "r": "Read the second meeting point.",
         "m": "A1",
         "rules": [
          [
           "Solution of a system",
           "the values that make both equations true at once",
           "the shared points"
          ]
         ],
         "y": "On a graph those values are a point on both lines, which is where the lines cross."
        },
        {
         "k": "On the line $y = x + 2$, $x = -2$ gives $0$ and $x = 1$ gives $3$."
        }
       ],
       "ans": "$(-2, 0)$ and $(1, 3)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r6-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two forms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $y = x^2 + 3x - 4$ and $y = -x + 1$.",
       "sol": [
        {
         "p": "Set the expressions equal and the difference factors."
        },
        {
         "w": "$x^2 + 3x - 4 = -x + 1$, so $x^2 + 4x - 5 = 0$",
         "r": "Add $x$ and subtract $1$ on both sides.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the two expressions match where they meet"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$(x + 5)(x - 1) = 0$, so $x = -5$ or $x = 1$",
         "r": "Factor and solve.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x + 5$ and $q = x - 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$y = -(-5) + 1 = 6$ and $y = -1 + 1 = 0$",
         "r": "Substitute into the line.",
         "m": "M1"
        },
        {
         "w": "$(-5, 6)$ and $(1, 0)$",
         "r": "Write each as a point.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 3 -8 9 | fn x^2+3x-4 | dash -1,1 | pt -5,6 e (−5, 6) | pt 1,0 ne (1, 0)]]",
         "c": ""
        },
        {
         "k": "In the parabola, $25 - 15 - 4 = 6$ and $1 + 3 - 4 = 0$."
        }
       ],
       "ans": "$(-5, 6)$ and $(1, 0)$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $y = x^2 - 4x + 9$ and $2x - y = 0$.",
       "sol": [
        {
         "p": "Write the line as $y = \\ldots$ first, then set the two expressions equal."
        },
        {
         "w": "$y = 2x$",
         "r": "Solve the line for $y$.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 4x + 9 = 2x$, so $x^2 - 6x + 9 = 0$",
         "r": "Set the expressions equal and make one side $0$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)^2 = 0$, so $x = 3$",
         "r": "Recognise a perfect square.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "the two terms are $x$ and $3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$(3, 6)$",
         "r": "Note that the line only touches the curve here.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -1 14 | fn x^2-4x+9 | dash 2,0 | pt 3,6 se (3, 6)]]",
         "c": "The line touches the parabola at one point."
        },
        {
         "k": "The parabola gives $9 - 12 + 9 = 6$ at $x = 3$, as the line does."
        }
       ],
       "ans": "$(3, 6)$"
      }
     ],
     "marks": 8
    },
    {
     "id": "r6-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many times?",
     "stem": "The line is $y = 2x + k$ and the parabola is $y = x^2 - 2x + 3$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $k$ if they meet at exactly one point.",
       "sol": [
        {
         "p": "\"Exactly one point\" means the quadratic from the two equations has one solution."
        },
        {
         "w": "$x^2 - 2x + 3 = 2x + k$, so $x^2 - 4x + (3 - k) = 0$",
         "r": "Set the expressions equal and make one side $0$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "the meeting condition"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$(-4)^2 - 4(1)(3 - k) = 0$",
         "r": "Set the discriminant to $0$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = -4$ and $c = 3 - k$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$16 - 12 + 4k = 0$, so $k = -1$",
         "r": "Expand, then solve.",
         "m": "A1"
        },
        {
         "k": "With $k = -1$ the equation is $(x - 2)^2 = 0$."
        }
       ],
       "ans": "$k = -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find that point.",
       "sol": [
        {
         "p": "With $k = -1$ the two solutions join into one."
        },
        {
         "w": "$x^2 - 4x + 4 = 0$, so $x = 2$",
         "r": "Substitute $k = -1$ and factor as $(x - 2)^2$.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$x$ and $2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$y = 2(2) - 1 = 3$, so $(2, 3)$",
         "r": "Use the line.",
         "m": "A1"
        },
        {
         "k": "The parabola gives $4 - 4 + 3 = 3$ too."
        }
       ],
       "ans": "$(2, 3)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find where they meet when $k = 8$.",
       "sol": [
        {
         "p": "Now the line is higher, so it should cut the parabola twice."
        },
        {
         "w": "$x^2 - 4x - 5 = 0$",
         "r": "Put $k = 8$, giving $3 - 8 = -5$.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$",
         "r": "Factor and solve.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 5$ and $q = x + 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$(5, 18)$ and $(-1, 6)$",
         "r": "Use the line $y = 2x + 8$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 7 -4 21 | fn x^2-2x+3 | dash 2,-1 | dash 2,8 | pt 2,3 se (2, 3) | pt 5,18 e (5, 18) | pt -1,6 w (−1, 6)]]",
         "c": "The lower line has k = −1 and the upper line has k = 8."
        },
        {
         "k": "On the parabola, $25 - 10 + 3 = 18$ and $1 + 2 + 3 = 6$."
        }
       ],
       "ans": "$(5, 18)$ and $(-1, 6)$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "r6-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has the graph of $y = x^2$ moved right $1$ and down $6$?",
   "opts": [
    {
     "t": "$y = (x - 1)^2 + 6$",
     "fb": "This moves up $6$.",
     "ok": false,
     "y": "Moved up instead of down."
    },
    {
     "t": "$y = (x - 6)^2 - 1$",
     "fb": "This moves right $6$ and down $1$.",
     "ok": false,
     "y": "Swapped the two distances between the directions."
    },
    {
     "t": "$y = (x - 1)^2 - 6$",
     "fb": "The vertex is $(1, -6)$.",
     "ok": true
    },
    {
     "t": "$y = (x + 1)^2 - 6$",
     "fb": "This moves left $1$.",
     "ok": false,
     "y": "Moved left instead of right."
    }
   ],
   "sol": [
    {
     "p": "Track the vertex of $y = x^2$, which starts at $(0, 0)$."
    },
    {
     "f": "[[plot -4 6 -7 6 | fn (x-1)^2-6 | fd x^2 | pt 1,-6 se (1, −6)]]",
     "c": "The dashed graph is y = x²."
    },
    {
     "w": "The vertex goes to $(0 + 1, 0 - 6) = (1, -6)$",
     "r": "Move the vertex."
    },
    {
     "w": "$y = (x - 1)^2 - 6$",
     "r": "Put the new vertex into vertex form.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = 1$ and $k = -6$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "k": "At $x = 2$ this gives $1 - 6 = -5$, one step right and one up from the vertex."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The vertex is $(4, -1)$ and another point is $(6, 11)$. Which equation finds $a$?",
   "opts": [
    {
     "t": "$11 = a(6 + 4)^2 - 1$",
     "fb": "$h = 4$ gives $x - 4$.",
     "ok": false,
     "y": "Used the wrong sign in the bracket."
    },
    {
     "t": "$11 = a(6 - 4)^2 - 1$",
     "fb": "The vertex gives $h$ and $k$, and the other point gives $x$ and $y$.",
     "ok": true
    },
    {
     "t": "$11 = a(6 - 4) - 1$",
     "fb": "The bracket must be squared.",
     "ok": false,
     "y": "Dropped the square on the bracket."
    },
    {
     "t": "$-1 = a(4 - 6)^2 + 11$",
     "fb": "The point and the vertex are swapped.",
     "ok": false,
     "y": "Exchanged the roles of the point and the vertex."
    }
   ],
   "sol": [
    {
     "p": "The vertex gives the fixed numbers, and the other point gives a value to substitute."
    },
    {
     "f": "[[plot 0 8 -3 13 | grid | fn 3*(x-4)^2-1 | pt 4,-1 s (4, −1) | pt 6,11 w (6, 11) | tag 2.4,6 w stretch a]]",
     "c": "Let $a$ be the stretch of the parabola. It decides how steep the sides are."
    },
    {
     "w": "$y = a(x - 4)^2 - 1$",
     "r": "Put the vertex into vertex form.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = 4$ and $k = -1$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "w": "$11 = a(6 - 4)^2 - 1$, so $a = 3$",
     "r": "Substitute $(6, 11)$ and solve.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "the point gives $x = 6$ and $y = 11$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "k": "With $a = 3$, the right side at the given point is $3 \\times 4 - 1$, which is $11$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the axis of symmetry of $y = -5(x + 2)(x - 10)$?",
   "opts": [
    {
     "t": "$x = 4$",
     "fb": "Halfway between $-2$ and $10$.",
     "ok": true
    },
    {
     "t": "$x = -4$",
     "fb": "The intercepts are $-2$ and $10$, not $2$ and $-10$.",
     "ok": false,
     "y": "Changed both signs of the intercepts."
    },
    {
     "t": "$x = -5$",
     "fb": "$-5$ is the stretch factor.",
     "ok": false,
     "y": "Read the factor in front as the axis."
    },
    {
     "t": "$x = 6$",
     "fb": "This is half of the distance between the intercepts.",
     "ok": false,
     "y": "Took the distance between intercepts and halved it."
    }
   ],
   "sol": [
    {
     "p": "Read the two intercepts from the factors, then find the middle."
    },
    {
     "f": "[[plot -4 12 -40 210 | fn -5(x+2)(x-10) | va 4 | pt -2,0 nw −2 | pt 10,0 ne 10]]",
     "c": ""
    },
    {
     "w": "The intercepts are $-2$ and $10$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = -2$ and $q = 10$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "w": "$x = \\dfrac{-2 + 10}{2} = 4$",
     "r": "Average the two.",
     "rules": [
      [
       "Symmetry of a parabola",
       "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
       "$p = -2$ and $q = 10$"
      ]
     ],
     "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
    },
    {
     "k": "The middle $4$ is $6$ units from each intercept."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student says that $y = -3x^2 + 6x + 1$ has its axis at $x = -1$. What went wrong?",
   "opts": [
    {
     "t": "Nothing went wrong",
     "fb": "The heights at $x = 0$ and $x = 2$ are both $1$, so the axis is $x = 1$.",
     "ok": false,
     "y": "Accepted a sign that does not fit the heights at $x = 0$ and $x = 2$."
    },
    {
     "t": "They lost a minus sign: $-\\dfrac{6}{2(-3)} = 1$",
     "fb": "Two negatives make a positive.",
     "ok": true
    },
    {
     "t": "They should use $c$",
     "fb": "The axis depends on $a$ and $b$ only.",
     "ok": false,
     "y": "Thought the constant affects where the axis is."
    },
    {
     "t": "They should divide by $a$ only",
     "fb": "The formula divides by $2a$.",
     "ok": false,
     "y": "Left the $2$ out of the bottom of the formula."
    }
   ],
   "sol": [
    {
     "p": "Recalculate the axis with care for the two negative signs."
    },
    {
     "f": "[[plot -2 4 -8 6 | fn -3x^2+6x+1 | va 1 | pt 1,4 ne (1, 4)]]",
     "c": ""
    },
    {
     "w": "$x = -\\dfrac{6}{2(-3)}$",
     "r": "Substitute $a = -3$ and $b = 6$.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = -3$ and $b = 6$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "w": "$x = -\\dfrac{6}{-6} = 1$",
     "r": "Work out the bottom first."
    },
    {
     "k": "At $x = 0$ and $x = 2$ the value is $1$, so the axis is between them."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "You need the zeros of a quadratic function without any more working. Which form do you want?",
   "opts": [
    {
     "t": "$y = ax^2 + bx + c$",
     "fb": "This shows the $y$-intercept.",
     "ok": false,
     "y": "Chose the form that shows the $y$-intercept."
    },
    {
     "t": "$y = a(x - p)(x - q)$",
     "fb": "The zeros are $p$ and $q$.",
     "ok": true
    },
    {
     "t": "$y = a(x - h)^2 + k$",
     "fb": "This shows the vertex.",
     "ok": false,
     "y": "Chose the form that shows the turning point."
    },
    {
     "t": "Any form, because they are equal",
     "fb": "They are equal, but each one shows something different.",
     "ok": false,
     "y": "Treated equal forms as showing the same things."
    }
   ],
   "sol": [
    {
     "p": "Ask which form has a product that is $0$ for particular $x$-values."
    },
    {
     "f": "[[plot -3 7 -6 6 | grid | noxt | noyt | fn 0.6*(x+1)*(x-5) | pt -1,0 ne (p, 0) | pt 5,0 nw (q, 0)]]",
     "c": "The zeros are the $x$-intercepts."
    },
    {
     "w": "$a(x - p)(x - q) = 0$",
     "r": "Set the output to $0$.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p$ and $q$ are the intercepts"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "w": "$x = p$ or $x = q$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$p$ is $x - p$ and $q$ is $x - q$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "For $(x - 2)(x + 5)$ the zeros $2$ and $-5$ can be read without any working."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f(x) = (x - 2)(x - 9)$. For which $x$ is $f(x) < 0$?",
   "opts": [
    {
     "t": "$2 < x < 9$",
     "fb": "The parabola opens upward, so it is below the axis between its zeros.",
     "ok": true
    },
    {
     "t": "$x < 2$ or $x > 9$",
     "fb": "The graph is above the axis there.",
     "ok": false,
     "y": "Chose the outer parts, where the graph is above the axis."
    },
    {
     "t": "$x < 9$",
     "fb": "At $x = 0$, $f(0) = 18$ is positive.",
     "ok": false,
     "y": "Included everything below $9$, although $f(0)$ is positive."
    },
    {
     "t": "$-9 < x < -2$",
     "fb": "The zeros are $2$ and $9$.",
     "ok": false,
     "y": "Changed both signs of the zeros."
    }
   ],
   "sol": [
    {
     "p": "A product of this kind is negative between its zeros when the graph opens upward."
    },
    {
     "f": "[[plot 0 11 -14 12 | fn (x-2)(x-9) | under (x-2)(x-9) ; 2 9 | pt 2,0 ne 2 | pt 9,0 nw 9]]",
     "c": "The graph is below the x-axis between 2 and 9."
    },
    {
     "w": "The zeros are $2$ and $9$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = 2$ and $q = 9$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "w": "$f(5) = 3 \\times (-4) = -12 < 0$",
     "r": "Test one value between the zeros."
    },
    {
     "w": "$2 < x < 9$",
     "r": "The sign stays the same between the zeros.",
     "rules": [
      [
       "Which way a parabola opens",
       "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
       "the factor in front is $1$"
      ]
     ],
     "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
    },
    {
     "k": "A value outside, $x = 10$, gives $8 > 0$."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-m7",
   "type": "mcq",
   "kind": "Definition",
   "stem": "For a ball with height $h(t)$, what does $h(0)$ give?",
   "opts": [
    {
     "t": "The speed of the ball",
     "fb": "$h$ gives a height, not a speed.",
     "ok": false,
     "y": "Took $h$ to be a speed."
    },
    {
     "t": "The time when the ball lands",
     "fb": "That is a solution of $h(t) = 0$.",
     "ok": false,
     "y": "Confused the start height with the landing time."
    },
    {
     "t": "The height at the start",
     "fb": "At the start, $t = 0$.",
     "ok": true
    },
    {
     "t": "The greatest height",
     "fb": "That is at the vertex.",
     "ok": false,
     "y": "Confused the start height with the highest point."
    }
   ],
   "sol": [
    {
     "p": "Read what goes into $h$ and what comes out."
    },
    {
     "w": "$t = 0$ is the start",
     "r": "Time is the input."
    },
    {
     "f": "[[plot 0 6 0 30 | noxt | noyt | fn -4.9*x^2+18*x+8 ; 0 4.08 | pt 0,8 e (0, h(0)) | xl time t | yl height h]]",
     "c": "The graph starts at the height $h(0)$."
    },
    {
     "w": "$h(0)$ is the height at that time",
     "r": "On a graph, it is where the curve meets the vertical axis.",
     "rules": [
      [
       "Function notation",
       "$f(a)$ is the output when the input is $a$",
       "$h(0)$ is the output when $t = 0$"
      ]
     ],
     "y": "The brackets name what goes into the rule."
    },
    {
     "k": "For $h(t) = -5t^2 + 6t + 2$, only the constant $2$ is left at $t = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r6-a-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "At most how many points can a line and a parabola share?",
   "opts": [
    {
     "t": "There is no limit",
     "fb": "That is possible only for two equal graphs.",
     "ok": false,
     "y": "Took two identical graphs as the usual case."
    },
    {
     "t": "$1$",
     "fb": "A line can cut through a parabola twice.",
     "ok": false,
     "y": "Allowed only a touching line."
    },
    {
     "t": "$2$",
     "fb": "Setting them equal gives a quadratic equation, which has at most two solutions.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "A quadratic equation cannot have three solutions.",
     "ok": false,
     "y": "Gave a quadratic three solutions."
    }
   ],
   "sol": [
    {
     "p": "Shared points are solutions of one equation, so ask what kind of equation it is."
    },
    {
     "f": "[[plot -4 5 -4 9 | fn x^2 | dash 1,4 | dash 2,-1 | dash 0.5,-2]]",
     "c": "A line can meet a parabola at 2, 1 or 0 points."
    },
    {
     "w": "The parabola expression equals the line expression",
     "r": "Set the two heights equal."
    },
    {
     "w": "This gives a quadratic equation in $x$",
     "r": "A quadratic equation has $0$, $1$ or $2$ real solutions.",
     "rules": [
      [
       "Intersections",
       "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
       "each solution is the $x$-value of a shared point"
      ]
     ],
     "y": "At a meeting point both graphs have the same height for the same input."
    },
    {
     "k": "A graph of $y = x^2$ with a horizontal line shows two, one or no shared points."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Describe and graph",
   "stem": "Let $y = 2(x + 3)^2 - 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Describe the transformations from $y = x^2$.",
     "sol": [
      {
       "p": "Compare $y = 2(x + 3)^2 - 5$ with $y = a(x - h)^2 + k$, one number at a time."
      },
      {
       "w": "Vertical stretch by a factor of $2$",
       "r": "Read the factor in front.",
       "m": "A1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = 2$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "Shift left $3$",
       "r": "Read the number inside the bracket.",
       "m": "A1"
      },
      {
       "w": "Shift down $5$",
       "r": "Read the number added outside.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = -3$ and $k = -5$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The point $(1, 1)$ on $y = x^2$ moves to $(-2, -3)$, which the equation gives."
      }
     ],
     "ans": "Stretch vertically by $2$, shift left $3$ and down $5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Draw the graph.",
     "sol": [
      {
       "p": "Start from the vertex, then step out, doubling each height change."
      },
      {
       "w": "Vertex $(-3, -5)$",
       "r": "Plot the turning point.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -3$ and $k = -5$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$(-2, -3)$, $(-4, -3)$, $(-1, 3)$ and $(-5, 3)$",
       "r": "Go $1$ across and $2$ up, then $2$ across and $8$ up.",
       "m": "M1"
      },
      {
       "w": "[[plot -7 2 -6 6 | grid | fn 2(x+3)^2-5 | pt -3,-5 se (−3, −5) | pt -1,3 e (−1, 3) | pt -5,3 w (−5, 3)]]",
       "r": "Join the points with a smooth curve.",
       "m": "A1"
      },
      {
       "k": "A quick substitution of $-1$ returns $3$, the plotted height."
      }
     ],
     "ans": "Vertex $(-3, -5)$, through $(-1, 3)$ and $(-5, 3)$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Vertex and a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A parabola has the vertex $(-2, 9)$ and the $y$-intercept $-3$. Find its equation in vertex form.",
     "sol": [
      {
       "p": "The vertex and the $y$-intercept give enough to find the factor in front."
      },
      {
       "w": "$y = a(x + 2)^2 + 9$",
       "r": "Let $a$ be the factor in vertex form.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -2$ and $k = 9$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$-3 = a(0 + 2)^2 + 9$, so $4a = -12$ and $a = -3$",
       "r": "Substitute $(0, -3)$ and solve.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the point gives $x = 0$ and $y = -3$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = -3(x + 2)^2 + 9$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 2 -7 11 | fn -3(x+2)^2+9 | pt -2,9 n (−2, 9) | pt 0,-3 e (0, −3) | tag -5,6 e a = −3]]",
       "c": ""
      },
      {
       "k": "The mirror point $(-4, -3)$ also fits: $-3 \\times 4 + 9 = -3$."
      }
     ],
     "ans": "$y = -3(x + 2)^2 + 9$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Roots and a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A parabola has the roots $x = -3$ and $x = 1$ and passes through $(2, 10)$. Find its equation in intercept form.",
     "sol": [
      {
       "p": "Roots give the factors, and one point gives the number in front."
      },
      {
       "w": "$y = a(x + 3)(x - 1)$",
       "r": "Let $a$ be the number in front, with roots $-3$ and $1$.",
       "m": "M1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = -3$ and $q = 1$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$10 = a(2 + 3)(2 - 1)$, so $5a = 10$ and $a = 2$",
       "r": "Substitute $(2, 10)$ and solve.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the point gives $x = 2$ and $y = 10$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = 2(x + 3)(x - 1)$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "k": "At $x = 1$ the product is $0$, as a root must give."
      }
     ],
     "ans": "$y = 2(x + 3)(x - 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its vertex.",
     "sol": [
      {
       "p": "The axis is halfway between the roots, and the vertex lies on it."
      },
      {
       "w": "$x = \\dfrac{-3 + 1}{2} = -1$",
       "r": "Average the roots.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = -3$ and $q = 1$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$y = 2(2)(-2) = -8$, so $(-1, -8)$",
       "r": "Put $x = -1$ into the equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 4 -10 13 | fn 2(x+3)(x-1) | pt -3,0 sw (−3, 0) | pt 1,0 se (1, 0) | pt 2,10 w (2, 10) | pt -1,-8 s (−1, −8)]]",
       "c": ""
      },
      {
       "k": "Expanded, $2x^2 + 4x - 6$ has the axis $-\\tfrac{4}{4} = -1$."
      }
     ],
     "ans": "$(-1, -8)$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Standard form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Find the axis, the vertex, the $y$-intercept and its reflection for $y = x^2 - 6x + 4$. Then draw the graph.",
     "sol": [
      {
       "p": "Standard form gives the axis, and the other points follow from it."
      },
      {
       "w": "$x = -\\dfrac{-6}{2(1)} = 3$",
       "r": "Find the axis.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$ and $b = -6$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = 3^2 - 6(3) + 4 = -5$",
       "r": "Find the height of the vertex.",
       "m": "M1"
      },
      {
       "w": "Vertex $(3, -5)$",
       "r": "Write both coordinates.",
       "m": "A1"
      },
      {
       "w": "$(0, 4)$ and $(6, 4)$",
       "r": "Use the constant, then reflect across $x = 3$.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 3$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -2 8 -6 7 | grid | fn x^2-6x+4 | va 3 | pt 3,-5 se (3, −5) | pt 0,4 w (0, 4) | pt 6,4 e (6, 4)]]",
       "r": "Draw a smooth curve through the points.",
       "m": "A1"
      },
      {
       "k": "The reflected point is on the curve: $36 - 36 + 4$ comes back to the $y$-intercept height $4$."
      }
     ],
     "ans": "$x = 3$; $(3, -5)$; $(0, 4)$; $(6, 4)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Change the form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Write $y = 4x^2 + 8x - 1$ in vertex form.",
     "sol": [
      {
       "p": "A leading coefficient of $4$ is taken out of the $x$ terms first."
      },
      {
       "h": "Method 1: Complete the square"
      },
      {
       "w": "$y = 4(x^2 + 2x) - 1$",
       "r": "Take $4$ out of the first two terms.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$4(x^2 + 2x) = 4x^2 + 8x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = 4(x^2 + 2x + 1 - 1) - 1$",
       "r": "Halve $2$, square it, and add and subtract $1$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 2$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$y = 4(x + 1)^2 - 4 - 1$",
       "r": "Multiply $-1$ by $4$.",
       "m": "A1"
      },
      {
       "w": "$y = 4(x + 1)^2 - 5$",
       "r": "Combine the numbers.",
       "m": "A1"
      },
      {
       "h": "Method 2: Find the vertex first"
      },
      {
       "w": "$x = -\\dfrac{8}{2(4)} = -1$",
       "r": "Find the axis.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 4$ and $b = 8$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = 4(-1)^2 + 8(-1) - 1$",
       "r": "Substitute $x = -1$.",
       "m": "M1"
      },
      {
       "w": "$y = 4 - 8 - 1 = -5$",
       "r": "Work out each term.",
       "m": "A1"
      },
      {
       "w": "$y = 4(x + 1)^2 - 5$",
       "r": "Use the factor $4$ with the vertex $(-1, -5)$.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "vertex $(-1, -5)$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "f": "[[plot -4 2 -6 8 | fn 4(x+1)^2-5 | pt -1,-5 se (−1, −5)]]",
       "c": ""
      },
      {
       "k": "At $x = 0$ the new form gives $4 - 5 = -1$, the original constant."
      }
     ],
     "ans": "$y = 4(x + 1)^2 - 5$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Above and below",
   "stem": "Let $f(x) = x^2 + 2x - 24$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For which values of $x$ is $f(x) \\le 0$?",
     "sol": [
      {
       "p": "Solve the equation $f(x) = 0$ first, then use the shape to pick the region."
      },
      {
       "w": "$(x + 6)(x - 4) = 0$, so $x = -6$ or $x = 4$",
       "r": "Find the zeros.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 6$ and $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[plot -8 6 -28 12 | fn x^2+2x-24 | under x^2+2x-24 ; -6 4 | pt -6,0 ne (−6, 0) | pt 4,0 nw (4, 0)]]",
       "c": "The graph crosses the axis at the zeros, so the sign can only change there."
      },
      {
       "w": "The graph opens upward",
       "r": "Note that it is below the axis between the zeros.",
       "m": "M1",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "$a = 1$"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "w": "$-6 \\le x \\le 4$",
       "r": "Include the zeros.",
       "m": "A1"
      },
      {
       "k": "Inside the interval $f(0)$ is negative, and outside it $f(5) = 11$ is positive."
      }
     ],
     "ans": "$-6 \\le x \\le 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $f(x) = -9$.",
     "sol": [
      {
       "p": "Move the $-9$ across to make one side $0$."
      },
      {
       "w": "$x^2 + 2x - 15 = 0$, so $(x + 5)(x - 3) = 0$",
       "r": "Add $9$ to both sides, then factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 5$ and $q = -3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = -5$ or $x = 3$",
       "r": "Set each factor to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 5$ and $q = x - 3$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Both values give $-9$: $25 - 10 - 24$ and $9 + 6 - 24$."
      }
     ],
     "ans": "$x = -5$ or $x = 3$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A fountain",
   "stem": "The height of a jet of water is $h(x) = -0.4x^2 + 3.2x$ meters at a distance of $x$ meters from the nozzle.\n\n[[plot 0 9 0 8 | noxt | noyt | fn 3.2x-0.4x^2 ; 0 8 | xl distance (m) | yl height (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How far from the nozzle does the water land?",
     "sol": [
      {
       "p": "The water lands where the height is $0$ again."
      },
      {
       "w": "$-0.4x(x - 8) = 0$",
       "r": "Set the height to $0$ and take out $-0.4x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$-0.4x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x = 8$ m",
       "r": "Ignore $x = 0$, which is the nozzle.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = -0.4x$ and $q = x - 8$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At $8$ m the two terms are $-25.6$ and $25.6$, which cancel."
      }
     ],
     "ans": "$8$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the greatest height of the water.",
     "sol": [
      {
       "p": "The path is symmetric, so the top is halfway between nozzle and landing."
      },
      {
       "h": "Method 1: Symmetry"
      },
      {
       "w": "$x = \\dfrac{0 + 8}{2} = 4$",
       "r": "Average the two places of height $0$.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = 0$ and $q = 8$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$h(4) = -0.4(16) + 3.2(4) = 6.4$ m",
       "r": "Substitute $x = 4$.",
       "m": "A1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "$h(4)$ is the height $4$ m out"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "h": "Method 2: Graphing calculator"
      },
      {
       "w": "$y = -0.4x^2 + 3.2x$",
       "r": "Graph it for $0 \\le x \\le 10$ and $0 \\le y \\le 8$.",
       "m": "M1"
      },
      {
       "w": "$(4, 6.4)$, so $6.4$ m",
       "r": "Use G-Solv, then MAX.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 9 0 8 | fn 3.2x-0.4x^2 ; 0 8 | pt 4,6.4 n (4, 6.4) | pt 8,0 ne (8, 0) | xl distance (m) | yl height (m)]]",
       "c": ""
      },
      {
       "k": "At $x = 3$ and $x = 5$ the height is $6$ m, just below the top."
      }
     ],
     "ans": "$6.4$ m"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r6-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Where they meet",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $y = x^2 - x - 6$ and $y = 3x - 1$. Give your answers as points.",
     "sol": [
      {
       "p": "Both equations give $y$, so set them equal and solve the quadratic."
      },
      {
       "w": "$x^2 - x - 6 = 3x - 1$, so $x^2 - 4x - 5 = 0$",
       "r": "Set the expressions equal and make one side $0$.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the parabola equals the line"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$(x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$",
       "r": "Factor and solve.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 5$ and $q = x + 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$y = 3(5) - 1 = 14$ and $y = 3(-1) - 1 = -4$",
       "r": "Substitute into the line.",
       "m": "M1"
      },
      {
       "w": "$(5, 14)$ and $(-1, -4)$",
       "r": "Write each solution as a point.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 7 -9 18 | fn x^2-x-6 | dash 3,-1 | pt 5,14 w (5, 14) | pt -1,-4 e (−1, −4)]]",
       "c": ""
      },
      {
       "k": "In the parabola, $25 - 5 - 6 = 14$ and $1 + 1 - 6 = -4$."
      }
     ],
     "ans": "$(5, 14)$ and $(-1, -4)$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "One parabola, all its forms",
   "stem": "Let $f(x) = -x^2 - 2x + 8$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the zeros.",
     "sol": [
      {
       "p": "Take out the minus sign so the factoring is easier."
      },
      {
       "w": "$-(x^2 + 2x - 8) = -(x + 4)(x - 2)$",
       "r": "Take out $-1$, then factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 4$ and $q = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = -4$ and $x = 2$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 4$ and $q = x - 2$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Substituting the positive zero, $-4 - 4 + 8$ leaves nothing."
      }
     ],
     "ans": "$x = -4$ and $x = 2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $f(x)$ in vertex form.",
     "sol": [
      {
       "p": "Complete the square with the $-1$ taken out of the $x$ terms."
      },
      {
       "w": "$-(x^2 + 2x + 1 - 1) + 8$",
       "r": "Take $-1$ out of the first two terms, then add and subtract $1$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 2$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$-(x + 1)^2 + 1 + 8$",
       "r": "Multiply the $-1$ inside by $-1$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "with $-1$ outside"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-(x + 1)^2 + 9$",
       "r": "Combine the numbers.",
       "m": "A1"
      },
      {
       "k": "The middle of the zeros $-4$ and $2$ is $-1$, the axis seen here."
      }
     ],
     "ans": "$f(x) = -(x + 1)^2 + 9$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Draw the graph, with the intercepts and the vertex.",
     "sol": [
      {
       "p": "Three kinds of points make a good sketch: the top, and where the graph meets each axis."
      },
      {
       "w": "Vertex $(-1, 9)$ and $y$-intercept $(0, 8)$",
       "r": "Read them from vertex form and standard form.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -1$ and $k = 9$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$x$-intercepts $(-4, 0)$ and $(2, 0)$",
       "r": "Use part (a).",
       "m": "A1"
      },
      {
       "w": "[[plot -6 4 -4 11 | grid | fn -x^2-2x+8 | va -1 | pt -1,9 nw (−1, 9) | pt -4,0 nw (−4, 0) | pt 2,0 ne (2, 0) | pt 0,8 ne (0, 8)]]",
       "r": "Draw a smooth curve that opens downward.",
       "m": "A1"
      },
      {
       "k": "The points $(0, 8)$ and $(-2, 8)$ mirror each other across $x = -1$."
      }
     ],
     "ans": "Vertex $(-1, 9)$, intercepts $(-4, 0)$, $(2, 0)$ and $(0, 8)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The graph is moved so that its vertex is at $(0, 0)$. Describe the move.",
     "sol": [
      {
       "p": "Compare the old vertex with the new one."
      },
      {
       "w": "From $(-1, 9)$ to $(0, 0)$",
       "r": "Compare the two vertices.",
       "m": "M1"
      },
      {
       "w": "Move right $1$ and down $9$",
       "r": "Read the change in each coordinate.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "right $1$ and down $9$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The moved equation is $y = -x^2$, whose vertex is at the origin."
      }
     ],
     "ans": "Right $1$ and down $9$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    3,
    4,
    5
   ],
   "calc": false
  },
  {
   "id": "r6-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A basketball shot",
   "stem": "A player throws a ball from a height of $2$ m. The path is a parabola. The ball is at its highest point, $4$ m, at a horizontal distance of $4$ m.\n\n[[plot 0 9 0 6 | fn -1/8*(x-4)^2+4 ; 0 9 | noxt | noyt | pt 0,2 e 2 m | pt 4,4 n highest point | xl distance (m) | yl height (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the height, $y$, as a function of the distance, $x$, in vertex form.",
     "sol": [
      {
       "p": "The top of the path is known, so vertex form needs only one more point."
      },
      {
       "w": "$y = a(x - 4)^2 + 4$",
       "r": "Let $a$ be the number in front, with vertex $(4, 4)$.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 4$ and $k = 4$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$2 = a(0 - 4)^2 + 4$, so $16a = -2$ and $a = -\\dfrac{1}{8}$",
       "r": "Use the throw from $2$ m at $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the point $(0, 2)$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = -\\dfrac{1}{8}(x - 4)^2 + 4$",
       "r": "Write the model.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 9 0 6 | fn -1/8*(x-4)^2+4 ; 0 9 | pt 0,2 e (0, 2) | pt 4,4 n (4, 4) | tag 6,4.5 e a = −⅛ | xl distance (m) | yl height (m)]]",
       "c": ""
      },
      {
       "k": "At $x = 8$ the ball is at $2$ m again, mirroring the throw."
      }
     ],
     "ans": "$y = -\\dfrac{1}{8}(x - 4)^2 + 4$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "The basket is $3.05$ m high. How far away is the player if the ball goes in on the way down? Give your answer to $3$ significant figures.",
     "sol": [
      {
       "p": "Set the height equal to $3.05$ and take the solution on the way down, past the top."
      },
      {
       "h": "Method 1: Square roots"
      },
      {
       "w": "$-\\dfrac{1}{8}(x - 4)^2 + 4 = 3.05$, so $(x - 4)^2 = 7.6$",
       "r": "Subtract $4$, then multiply by $-8$.",
       "m": "M1"
      },
      {
       "w": "$x = 4 \\pm \\sqrt{7.6}$",
       "r": "Take both square roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 7.6$, with the squared quantity $x - 4$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 6.76$ $(6.7568\\ldots)$ m",
       "r": "Use $+$, because the ball is past the top at $x = 4$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Graphing calculator"
      },
      {
       "w": "$y_1 = -\\dfrac{1}{8}(x - 4)^2 + 4$ and $y_2 = 3.05$",
       "r": "Graph both for $0 \\le x \\le 10$ and $0 \\le y \\le 5$.",
       "m": "M1"
      },
      {
       "w": "$x = 1.24$ or $x = 6.76$ $(6.7568\\ldots)$",
       "r": "Use G-Solv, then INTSECT.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the ball meets the basket height"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 6.76$ m",
       "r": "Take the second point, on the way down.",
       "m": "A1"
      },
      {
       "k": "The two times of height $3.05$ average to $4$, the top."
      }
     ],
     "ans": "$6.76$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A defender stands $1$ m from the player and reaches up to $2.8$ m. Does the ball pass over the defender's hands?",
     "sol": [
      {
       "p": "The defender is $1$ m out, so find the height of the ball there."
      },
      {
       "w": "$y = -\\dfrac{1}{8}(1 - 4)^2 + 4$",
       "r": "Substitute $x = 1$.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "$x = 1$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$y = -\\dfrac{9}{8} + 4 = 2.875$ m",
       "r": "Work out the height.",
       "m": "A1"
      },
      {
       "w": "Yes, because $2.875 > 2.8$",
       "r": "Compare with the reach.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 9 0 6 | fn -1/8*(x-4)^2+4 ; 0 9 | seg 1,0 1,2.8 | pt 1,2.875 nw | pt 4,4 n (4, 4) | pt 6.757,3.05 ne (6.76, 3.05) | tag 1,1.4 e defender | xl distance (m) | yl height (m)]]",
       "c": ""
      },
      {
       "k": "The ball is $0.075$ m above the hands."
      }
     ],
     "ans": "Yes"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A straight cable is on the line $y = -\\dfrac{1}{4}x + 5.5$. Show that the ball does not touch it.",
     "sol": [
      {
       "p": "The ball touches the cable only if the two heights are equal for some $x$."
      },
      {
       "w": "$-\\dfrac{1}{8}(x - 4)^2 + 4 = -\\dfrac{1}{4}x + 5.5$",
       "r": "Set the heights equal.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "the path meets the line"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$(x - 4)^2 - 32 = 2x - 44$, so $x^2 - 10x + 28 = 0$",
       "r": "Multiply every term by $-8$, then make one side $0$.",
       "m": "A1"
      },
      {
       "w": "The discriminant is $100 - 112 = -12 < 0$",
       "r": "Count the solutions.",
       "m": "R1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -10$ and $c = 28$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot 0 9 0 6 | fn -1/8*(x-4)^2+4 ; 0 9 | dash -0.25,5.5 | xl distance (m) | yl height (m)]]",
       "c": ""
      },
      {
       "k": "The lowest value of $x^2 - 10x + 28$ is $3$ at $x = 5$, so it never reaches $0$."
      }
     ],
     "ans": "The discriminant is negative, so they do not meet. (AG)"
    }
   ],
   "marks": 12,
   "pages": [
    2,
    6,
    7,
    8
   ],
   "calc": true
  }
 ],
 "setb": [
  {
   "id": "r6-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $y = (x - 2)^2 + 1$ is moved left $5$. What is the new equation?",
   "opts": [
    {
     "t": "$y = (x - 7)^2 + 1$",
     "fb": "Where is the vertex of this graph?",
     "ok": false,
     "y": "This moves the graph right $5$. Inside the bracket the sign works the opposite way."
    },
    {
     "t": "$y = (x + 5)^2 + 1$",
     "fb": "The graph did not start at $x = 0$.",
     "ok": false,
     "y": "Moved $y = x^2 + 1$ instead of the graph that was given."
    },
    {
     "t": "$y = (x - 2)^2 - 4$",
     "fb": "Which way does a change outside the bracket move the graph?",
     "ok": false,
     "y": "Took $5$ from the height, which moves the graph down."
    },
    {
     "t": "$y = (x + 3)^2 + 1$",
     "fb": "The vertex goes from $(2, 1)$ to $(-3, 1)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Follow one point, the vertex. Move it, then write the equation again from its new place."
    },
    {
     "f": "[[plot -7 6 -1 10 | grid | fd (x-2)^2+1 | fn (x+3)^2+1 | pt 2,1 e (2, 1) | pt -3,1 w (−3, 1)]]",
     "c": "The dashed graph moves $5$ to the left."
    },
    {
     "w": "$(2, 1)$ moves to $(-3, 1)$",
     "r": "Take $5$ from the $x$-coordinate of the vertex.",
     "rules": [
      [
       "Translation rule",
       "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
       "$a = -5$, $b = 0$"
      ]
     ],
     "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
    },
    {
     "w": "$y = (x + 3)^2 + 1$",
     "r": "Write the equation with the new vertex.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = -3$, $k = 1$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "k": "The point $(0, 5)$ of the first graph should land on $(-5, 5)$, and $(-5 + 3)^2 + 1 = 5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A parabola has the vertex $(-1, 8)$ and passes through $(2, -10)$. What is $a$ in $y = a(x + 1)^2 + 8$?",
   "opts": [
    {
     "t": "$-2$",
     "fb": "$-10 = 9a + 8$ gives $9a = -18$.",
     "ok": true
    },
    {
     "t": "$-\\dfrac{2}{9}$",
     "fb": "Subtract $8$ from $-10$ carefully.",
     "ok": false,
     "y": "Found $-10 + 8 = -2$ in place of $-10 - 8 = -18$."
    },
    {
     "t": "$2$",
     "fb": "Is the point above or below the vertex?",
     "ok": false,
     "y": "Lost the minus sign. The graph goes down from its vertex, so $a$ is negative."
    },
    {
     "t": "$-6$",
     "fb": "Square the bracket before you divide.",
     "ok": false,
     "y": "Used $3$ in place of $3^2 = 9$."
    }
   ],
   "sol": [
    {
     "p": "The vertex is already in the equation. The other point gives values for $x$ and $y$, so only $a$ is left."
    },
    {
     "f": "[[plot -5 4 -13 11 | grid | fn -2*(x+1)^2+8 | pt -1,8 n (−1, 8) | pt 2,-10 e (2, −10)]]",
     "c": "The vertex is given. The other point gives $a$."
    },
    {
     "w": "$-10 = a(2 + 1)^2 + 8$",
     "r": "Substitute $x = 2$ and $y = -10$.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = -1$, $k = 8$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "w": "$-18 = 9a$, so $a = -2$",
     "r": "Subtract $8$ from both sides, then divide by $9$."
    },
    {
     "k": "From the vertex, $3$ steps across change the height by $-2 \\times 9 = -18$, from $8$ to $-10$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A parabola has the axis of symmetry $x = 3$, and one of its zeros is $-4$. Which equation could it have?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$y = 2(x + 4)(x - 10)$",
     "fb": "$-4$ and $10$ are both $7$ units from $3$.",
     "ok": true
    },
    {
     "t": "$y = 2(x + 4)(x - 3)$",
     "fb": "Find the number halfway between the zeros.",
     "ok": false,
     "y": "Used the axis as the second zero."
    },
    {
     "t": "$y = 2(x - 4)(x - 2)$",
     "fb": "Which value of $x$ makes the first bracket $0$?",
     "ok": false,
     "y": "The axis is right, but the zero here is $4$, not $-4$."
    },
    {
     "t": "$y = 2(x + 4)(x - 4)$",
     "fb": "Find the number halfway between the zeros.",
     "ok": false,
     "y": "Used the opposite number as the second zero, which works only when the axis is $x = 0$."
    }
   ],
   "sol": [
    {
     "p": "The axis is halfway between the zeros, so the second zero is as far to the right of $3$ as $-4$ is to the left."
    },
    {
     "f": "[[plot -6 13 -11 6 | fn 0.2(x+4)(x-10) | va 3 | pt -4,0 ne −4 | pt 10,0 nw ? | arr 3,1.5 -4,1.5 | arr 3,1.5 10,1.5]]",
     "c": "The two zeros are the same distance from the axis of symmetry."
    },
    {
     "w": "$3 - (-4) = 7$, so the other zero is $3 + 7 = 10$",
     "r": "Measure the distance to the axis and repeat it on the other side.",
     "rules": [
      [
       "Symmetry of a parabola",
       "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
       "$p = -4$, $q = 10$"
      ]
     ],
     "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
    },
    {
     "w": "$y = 2(x + 4)(x - 10)$",
     "r": "Write a factor for each zero.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = -4$, $q = 10$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "k": "The axis is $7$ units from each of the two points, $-4$ and $10$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which parabola has the axis of symmetry $x = -2$?",
   "opts": [
    {
     "t": "$y = 3x^2 + 12x - 1$",
     "fb": "$-\\dfrac{12}{2(3)} = -2$.",
     "ok": true
    },
    {
     "t": "$y = 3x^2 + 6x - 1$",
     "fb": "Divide by $2a$, not by $a$.",
     "ok": false,
     "y": "Its axis is $x = -1$. The $2$ in the formula was left out."
    },
    {
     "t": "$y = 3x^2 - 2$",
     "fb": "What is $b$ here?",
     "ok": false,
     "y": "The $-2$ only moves the graph down. Without an $x$-term the axis is $x = 0$."
    },
    {
     "t": "$y = 3x^2 - 12x - 1$",
     "fb": "Watch the minus sign in the formula.",
     "ok": false,
     "y": "Its axis is $x = 2$. A positive $b$ and a positive $a$ put the axis on the left."
    }
   ],
   "sol": [
    {
     "p": "All the options have $a = 3$. Use the formula backwards to find which $b$ is needed."
    },
    {
     "w": "$-\\dfrac{b}{2(3)} = -2$, so $b = 12$",
     "r": "Set the axis equal to $-2$ and multiply both sides by $-6$.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = 3$, axis $x = -2$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "f": "[[plot -6 2 -14 8 | grid | fn 3*x^2+12*x | vd -2 | pt -2,-12 e (−2, −12)]]",
     "c": "The dashed line $x = -2$ cuts this graph in half."
    },
    {
     "k": "For $3x^2 + 12x - 1$ the inputs $0$ and $-4$ give the same height, $-1$, and $-2$ is halfway."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What can you read from $f(x) = (x - 4)^2 - 9$ without any more working?",
   "opts": [
    {
     "t": "The greatest value of $f$ is $-9$",
     "fb": "Does this graph open upward or downward?",
     "ok": false,
     "y": "The vertex is right, but with $a = 1$ it is the lowest point."
    },
    {
     "t": "The zeros are $4$ and $-9$",
     "fb": "Put $x = 4$ into the rule.",
     "ok": false,
     "y": "Read the numbers as if this were intercept form."
    },
    {
     "t": "The least value of $f$ is $-9$",
     "fb": "The square is never negative, so $-9$ is the lowest.",
     "ok": true
    },
    {
     "t": "The $y$-intercept is $-9$",
     "fb": "Put $x = 0$ into the rule.",
     "ok": false,
     "y": "The $-9$ is the constant only in standard form. Here $f(0) = 7$."
    }
   ],
   "sol": [
    {
     "p": "Recognize the form first. Each form shows one feature directly."
    },
    {
     "f": "[[plot -1 9 -11 8 | grid | fn (x-4)^2-9 | pt 4,-9 e (4, −9)]]",
     "c": "The vertex is the lowest point."
    },
    {
     "w": "This is vertex form, with vertex $(4, -9)$",
     "r": "Compare with the general form.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$a = 1$, $h = 4$, $k = -9$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "w": "The graph opens upward, so $-9$ is the least value",
     "r": "Use the sign of $a$.",
     "rules": [
      [
       "Which way a parabola opens",
       "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
       "$a = 1$ is positive"
      ]
     ],
     "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
    },
    {
     "k": "$f(3)$ and $f(5)$ are both $-8$, a little higher than $-9$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "For which function is $f(x) > 0$ exactly when $x < -1$ or $x > 5$?",
   "opts": [
    {
     "t": "$f(x) = (x + 1)(x - 5)$",
     "fb": "It opens upward with zeros $-1$ and $5$.",
     "ok": true
    },
    {
     "t": "$f(x) = -(x + 1)(x - 5)$",
     "fb": "Test $x = 0$.",
     "ok": false,
     "y": "The zeros are right, but it opens downward, so it is positive between them."
    },
    {
     "t": "$f(x) = -(x - 1)(x + 5)$",
     "fb": "Find the zeros, then test $x = 0$.",
     "ok": false,
     "y": "Both the zeros and the direction are wrong."
    },
    {
     "t": "$f(x) = (x - 1)(x + 5)$",
     "fb": "Find the zeros.",
     "ok": false,
     "y": "The signs in the brackets are switched, so the zeros are $1$ and $-5$."
    }
   ],
   "sol": [
    {
     "p": "The function changes sign at $-1$ and $5$, so those are the zeros. Then decide which way the graph must open."
    },
    {
     "w": "The zeros are $-1$ and $5$, so the factors are $x + 1$ and $x - 5$",
     "r": "Write a factor for each zero.",
     "rules": [
      [
       "Intercept form",
       "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
       "$p = -1$, $q = 5$"
      ]
     ],
     "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
    },
    {
     "f": "[[plot -4 8 -10 8 | fn (x+1)*(x-5) | pt -1,0 nw −1 | pt 5,0 ne 5]]",
     "c": "Positive outside the zeros means that the graph opens upward."
    },
    {
     "w": "$f(x) = (x + 1)(x - 5)$",
     "r": "Choose the version with a positive leading coefficient.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "$a = 1$, positive outside the zeros"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "k": "$f(0) = -5$ is negative and $f(6) = 7$ is positive."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A ball is thrown up, and its height $h(t)$ after $t$ seconds is quadratic. If $h(1) = h(4)$, when is the ball at its highest?",
   "hint": "sketch",
   "opts": [
    {
     "t": "After $2.5$ seconds",
     "fb": "This is halfway between $1$ and $4$.",
     "ok": true
    },
    {
     "t": "It cannot be found without the rule for $h$",
     "fb": "Use the symmetry of the graph.",
     "ok": false,
     "y": "Two equal heights are enough, because a parabola is symmetric."
    },
    {
     "t": "After $5$ seconds",
     "fb": "Use the middle of the two times, not their sum.",
     "ok": false,
     "y": "Added the times and forgot to divide by $2$. If the ball starts at ground level, it lands then."
    },
    {
     "t": "After $4$ seconds",
     "fb": "The ball passes this height twice.",
     "ok": false,
     "y": "Chose the later of the two times, when the ball is already coming down."
    }
   ],
   "sol": [
    {
     "p": "The ball is at one height twice: once going up and once coming down. The top is halfway between."
    },
    {
     "f": "[[plot 0 6 0 8 | noyt | fn 6.5-(x-2.5)^2 ; 0 5.05 | pt 1,4.25 w | pt 4,4.25 e | dash 0,4.25 | va 2.5 | xl t (s) | yl height]]",
     "c": "The heights at $1$ s and $4$ s are equal, so the highest point is halfway between them."
    },
    {
     "w": "$\\dfrac{1 + 4}{2} = 2.5$",
     "r": "Find the mean of the two times.",
     "rules": [
      [
       "Symmetry of a parabola",
       "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
       "$p = 1$, $q = 4$"
      ]
     ],
     "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
    },
    {
     "k": "Both times are $1.5$ seconds away from $2.5$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r6-b-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which line does **not** meet the parabola $y = x^2 + 3$?",
   "opts": [
    {
     "t": "$y = 3$",
     "fb": "Where is the vertex?",
     "ok": false,
     "y": "This line touches the parabola once, at $(0, 3)$."
    },
    {
     "t": "$y = 2$",
     "fb": "The lowest height of the parabola is $3$.",
     "ok": true
    },
    {
     "t": "$y = 4x$",
     "fb": "Set the two rules equal and factor.",
     "ok": false,
     "y": "This gives $(x - 1)(x - 3) = 0$, so they meet twice."
    },
    {
     "t": "$y = x + 5$",
     "fb": "Set the two rules equal and factor.",
     "ok": false,
     "y": "This gives $(x - 2)(x + 1) = 0$, so they meet twice."
    }
   ],
   "sol": [
    {
     "p": "Look for a height that the parabola never reaches. Setting the rules equal then confirms it."
    },
    {
     "f": "[[plot -4 4 -1 10 | grid | fn x^2+3 | ha 2 | pt 0,3 e (0, 3)]]",
     "c": "The dashed line $y = 2$ is below the whole graph."
    },
    {
     "w": "$x^2 + 3 = 2$",
     "r": "Set the two expressions for $y$ equal.",
     "rules": [
      [
       "Substitution",
       "if two expressions are equal, one can replace the other",
       "both are equal to $y$"
      ]
     ],
     "y": "Equal things have the same value, so swapping them changes nothing."
    },
    {
     "w": "$x^2 = -1$ has no real solution",
     "r": "Subtract $3$ from both sides.",
     "rules": [
      [
       "A square is never negative",
       "$u^2 \\ge 0$ for every real number $u$",
       "$u = x$"
      ]
     ],
     "y": "A positive times a positive is positive, and so is a negative times a negative."
    },
    {
     "k": "The parabola has its vertex at $(0, 3)$ and opens upward, so everything below height $3$ is empty."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "From moves to a graph",
   "stem": "The graph of $y = x^2$ is reflected in the $x$-axis and stretched vertically by $3$. Then it is moved right $1$ and up $6$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the equation of the new graph.",
     "sol": [
      {
       "p": "Vertex form has one place for each kind of change: $a$ for the shape, $h$ and $k$ for the position."
      },
      {
       "w": "$y = -3x^2$",
       "r": "Reflect and stretch: multiply every height by $-3$.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "the minus sign turns the graph over"
        ],
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = -3$, so $|a| = 3$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis.\nEvery height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "$y = -3(x - 1)^2 + 6$",
       "r": "Put the vertex at $(1, 6)$: right $1$ inside the bracket, up $6$ outside.",
       "m": "A1A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = -3$, $h = 1$, $k = 6$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "The point $(1, 1)$ on $y = x^2$ goes to $(1, -3)$, then to $(2, 3)$, and $-3(2 - 1)^2 + 6 = 3$."
      }
     ],
     "ans": "$y = -3(x - 1)^2 + 6$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Draw the graph of $y = -3(x - 1)^2 + 6$.",
     "sol": [
      {
       "p": "Start from the vertex, then find one more point. Symmetry gives its partner for free."
      },
      {
       "w": "Vertex $(1, 6)$",
       "r": "Read it from the equation.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 1$, $k = 6$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$x = 0$ gives $y = -3(-1)^2 + 6 = 3$, and $x = 2$ gives $3$ as well",
       "r": "Find the height one step to each side of the axis.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$0$ and $2$ are both $1$ from the axis $x = 1$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -4 6 -8 8 | grid | fn -3*(x-1)^2+6 | pt 1,6 n (1, 6) | pt 0,3 w (0, 3) | pt 2,3 e (2, 3)]]",
       "r": "Join the points with a smooth curve that opens downward.",
       "m": "A1"
      },
      {
       "k": "One step from the vertex the graph drops by $3$, three times as much as $y = x^2$ rises."
      }
     ],
     "ans": "Vertex $(1, 6)$, through $(0, 3)$ and $(2, 3)$"
    }
   ],
   "marks": 6,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Greatest value and a point",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "The greatest value of a quadratic function is $7$, at $x = -1$. Its graph passes through $(3, -1)$. Find the equation in vertex form.",
     "sol": [
      {
       "p": "A greatest value and the $x$ where it happens are the two coordinates of the vertex. The other point then gives $a$."
      },
      {
       "f": "[[plot -6 5 -5 9 | grid | fn -0.5*(x+1)^2+7 | pt -1,7 n (−1, 7) | pt 3,-1 e (3, −1) | tag -4.2,2 w stretch a]]",
       "c": "The greatest value is at the vertex. Let $a$ be the stretch of the parabola."
      },
      {
       "w": "$y = a(x + 1)^2 + 7$",
       "r": "Put the vertex $(-1, 7)$ into vertex form.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -1$, $k = 7$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$-1 = a(3 + 1)^2 + 7$, so $16a = -8$",
       "r": "Substitute $(3, -1)$, then subtract $7$.",
       "m": "M1"
      },
      {
       "w": "$a = -\\dfrac{1}{2}$, so $y = -\\dfrac{1}{2}(x + 1)^2 + 7$",
       "r": "Divide by $16$ and write the equation.",
       "m": "A1"
      },
      {
       "k": "$a$ is negative, which fits a graph with a greatest value."
      }
     ],
     "ans": "$y = -\\dfrac{1}{2}(x + 1)^2 + 7$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Read, then write",
   "stem": "The graph shows a parabola with $x$-intercepts $1$ and $7$ and $y$-intercept $-3.5$.\n\n[[plot -3 11 -8 7 | grid | fn -0.5*(x-1)*(x-7) | pt 1,0 nw 1 | pt 7,0 ne 7 | pt 0,-3.5 w −3.5]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its equation in intercept form, $y = a(x - p)(x - q)$.",
     "sol": [
      {
       "p": "The two $x$-intercepts go straight into the form. The $y$-intercept is one more point."
      },
      {
       "w": "$y = a(x - 1)(x - 7)$",
       "r": "Put the $x$-intercepts into intercept form.",
       "m": "M1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 1$, $q = 7$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "w": "$-3.5 = a(0 - 1)(0 - 7) = 7a$",
       "r": "Substitute the point $(0, -3.5)$.",
       "m": "M1"
      },
      {
       "w": "$a = -0.5$, so $y = -0.5(x - 1)(x - 7)$",
       "r": "Divide both sides by $7$.",
       "m": "A1"
      },
      {
       "k": "The graph opens downward, and $a$ is negative."
      }
     ],
     "ans": "$y = -0.5(x - 1)(x - 7)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find its vertex.",
     "sol": [
      {
       "p": "The vertex is halfway between the $x$-intercepts. The equation $y = -0.5(x - 1)(x - 7)$ then gives its height."
      },
      {
       "f": "[[plot -3 11 -8 7 | grid | fn -0.5*(x-1)*(x-7) | vd 4 | pt 1,0 nw 1 | pt 7,0 ne 7 | pt 4,4.5 ne (4, ?)]]",
       "c": "The vertex is halfway between the $x$-intercepts."
      },
      {
       "w": "$x = \\dfrac{1 + 7}{2} = 4$",
       "r": "Take the mean of the intercepts.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = 1$, $q = 7$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$y = -0.5(3)(-3) = 4.5$, so the vertex is $(4, 4.5)$",
       "r": "Substitute $x = 4$.",
       "m": "A1"
      },
      {
       "k": "On the graph the highest point is above $x = 4$, between heights $4$ and $5$."
      }
     ],
     "ans": "$(4, 4.5)$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A half in front",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 5,
     "text": "Find the axis, the vertex, the $y$-intercept and its reflection for $y = \\dfrac{1}{2}x^2 - 2x - 1$. Then draw the graph.",
     "sol": [
      {
       "p": "In standard form the axis comes first, because the vertex and the reflected point both depend on it."
      },
      {
       "w": "$x = -\\dfrac{-2}{2\\left(\\frac{1}{2}\\right)} = 2$",
       "r": "Substitute into the formula for the axis.",
       "m": "A1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = \\tfrac12$, $b = -2$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$y = \\dfrac{1}{2}(2)^2 - 2(2) - 1 = -3$, so the vertex is $(2, -3)$",
       "r": "Put $x = 2$ into the equation.",
       "m": "A1"
      },
      {
       "w": "$y$-intercept $(0, -1)$",
       "r": "Put $x = 0$. Only the constant is left.",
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
       "w": "Reflection $(4, -1)$",
       "r": "Go the same distance, $2$, to the other side of the axis.",
       "m": "A1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$0$ and $4$ are both $2$ from the axis"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "[[plot -4 8 -5 8 | grid | 0.5,-2,-1 | pt 2,-3 s (2, −3) | pt 0,-1 w (0, −1) | pt 4,-1 e (4, −1) | vd 2]]",
       "r": "Join the points with a smooth curve that opens upward.",
       "m": "A1"
      },
      {
       "k": "$x = 4$ in the equation gives $8 - 8 - 1 = -1$, the height of the reflected point."
      }
     ],
     "ans": "$x = 2$; $(2, -3)$; $(0, -1)$; $(4, -1)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Find the greatest value",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Write $y = -3x^2 + 12x - 5$ in vertex form, and state the greatest value of $y$.",
     "sol": [
      {
       "p": "The greatest value is the height of the vertex. Take $-3$ out of the $x$-terms so that a square can be completed."
      },
      {
       "w": "$y = -3(x^2 - 4x) - 5$",
       "r": "Factor $-3$ from the first two terms. Both signs change.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "used backwards, to take out $-3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$y = -3(x^2 - 4x + 4 - 4) - 5$",
       "r": "Halve $-4$ and square it. Add and subtract $4$ inside the bracket.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -4$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$y = -3(x - 2)^2 + 12 - 5 = -3(x - 2)^2 + 7$",
       "r": "Multiply the $-4$ by $-3$ to take it out of the bracket.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 6 -8 9 | grid | fn -3*(x-2)^2+7 | pt 2,7 n (2, 7)]]",
       "c": "The graph opens downward, so the vertex is the highest point."
      },
      {
       "w": "The greatest value is $7$",
       "r": "Read the height of the vertex. The graph opens downward.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = -3$, $h = 2$, $k = 7$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "In the first form, $x = 2$ gives $-12 + 24 - 5 = 7$."
      }
     ],
     "ans": "$y = -3(x - 2)^2 + 7$; greatest value $7$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Above a line",
   "stem": "Let $f(x) = x^2 - 5x$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For which values of $x$ is $f(x) > 14$?",
     "sol": [
      {
       "p": "Find where $f(x)$ is exactly $14$ first. Those values separate the parts of the graph above and below."
      },
      {
       "w": "$x^2 - 5x - 14 = 0$, so $(x - 7)(x + 2) = 0$",
       "r": "Set $f(x) = 14$, make one side $0$ and factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the numbers are $-7$ and $2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 7$ or $x = -2$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 7 = 0$ or $x + 2 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x < -2$ or $x > 7$",
       "r": "Take the two outer parts, where the graph is above the line $y = 14$.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$x^2 - 5x - 14$ has $a = 1$, so it is positive outside its roots"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "f": "[[plot -6 11 -10 24 | fn x^2-5x | dash 0,14 | pt -2,14 sw (−2, 14) | pt 7,14 se (7, 14) | step 2 5]]",
       "c": ""
      },
      {
       "k": "$f(8) = 24$ is above $14$, but $f(0) = 0$ is not."
      }
     ],
     "ans": "$x < -2$ or $x > 7$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $f(x) = -6$.",
     "sol": [
      {
       "p": "Set the rule equal to $-6$ and bring everything to one side."
      },
      {
       "w": "$x^2 - 5x + 6 = 0$, so $(x - 2)(x - 3) = 0$",
       "r": "Add $6$ to both sides, then factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the numbers are $-2$ and $-3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 2$ or $x = 3$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 2 = 0$ or $x - 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The points for $x = 2$ and $x = 3$ have the same height, $-6$, so the axis is halfway between them."
      }
     ],
     "ans": "$x = 2$ or $x = 3$"
    }
   ],
   "marks": 5,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A price for a poster",
   "stem": "A club sells posters at $x$ baht each. The profit is $P(x) = -2x^2 + 120x - 1000$ baht.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For which prices is the profit $0$?",
     "sol": [
      {
       "p": "Zero profit means $P(x) = 0$. All the coefficients are even, so make the equation simpler before you solve."
      },
      {
       "w": "$-2(x^2 - 60x + 500) = 0$, so $(x - 10)(x - 50) = 0$",
       "r": "Set the profit equal to $0$, take out $-2$ and factor.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$P(x) = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = 10$ or $x = 50$ baht",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 10 = 0$ or $x - 50 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At a price of $10$ the income terms give $-200 + 1200$, which exactly covers the $1000$."
      }
     ],
     "ans": "$10$ baht and $50$ baht"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the greatest profit.",
     "sol": [
      {
       "p": "The graph opens downward, so the greatest profit is the height of the vertex. Find its price first."
      },
      {
       "w": "$x = -\\dfrac{120}{2(-2)} = 30$",
       "r": "Find the axis of symmetry.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -2$, $b = 120$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$P(30) = -1800 + 3600 - 1000 = 800$ baht",
       "r": "Find $P(30)$, the height there.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 60 -400 1000 | fn -2x^2+120x-1000 ; 5 55 | pt 30,800 n (30, 800) | step 10 200 | xl price (baht) | yl profit (baht)]]",
       "c": ""
      },
      {
       "k": "$30$ is halfway between $10$ and $50$, the prices with no profit."
      }
     ],
     "ans": "$800$ baht"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r6-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A line in another form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $y = x^2 - 2x - 5$ and $x + y = 1$. Give your answers as points.",
     "sol": [
      {
       "p": "The parabola already has $y$ alone. Get $y$ alone in the line as well, then set the two equal."
      },
      {
       "w": "$y = 1 - x$, so $x^2 - 2x - 5 = 1 - x$",
       "r": "Rearrange the line and set the expressions equal.",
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
       "w": "$x^2 - x - 6 = 0$, so $(x - 3)(x + 2) = 0$",
       "r": "Bring all the terms to the left and factor.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the numbers are $-3$ and $2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 3$ or $x = -2$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 3 = 0$ or $x + 2 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$(3, -2)$ and $(-2, 3)$",
       "r": "Put each $x$ into $y = 1 - x$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 7 -7 8 | grid | 1,-2,-5 | line -1,1 | pt 3,-2 e (3, −2) | pt -2,3 sw (−2, 3)]]",
       "c": ""
      },
      {
       "k": "On the parabola, $9 - 6 - 5 = -2$ and $4 + 4 - 5 = 3$."
      }
     ],
     "ans": "$(3, -2)$ and $(-2, 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Start from the vertex form",
   "stem": "Let $f(x) = 2(x + 1)^2 - 18$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $f(x)$ in standard form.",
     "sol": [
      {
       "p": "Standard form has no brackets. The square must be expanded before the $2$ is multiplied in."
      },
      {
       "w": "$f(x) = 2(x^2 + 2x + 1) - 18$",
       "r": "Expand the square.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 1$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$f(x) = 2x^2 + 4x - 16$",
       "r": "Multiply by $2$ and subtract $18$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ multiplies the trinomial"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "$f(0)$ is $-16$ here, and $2(1) - 18 = -16$ in the first form."
      }
     ],
     "ans": "$f(x) = 2x^2 + 4x - 16$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $f(x)$ in intercept form, and state the zeros.",
     "sol": [
      {
       "p": "Factor the standard form. All three coefficients share a number, so take it out first."
      },
      {
       "w": "$f(x) = 2(x^2 + 2x - 8)$",
       "r": "Take out the common factor $2$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2$ divides $2$, $4$ and $16$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$f(x) = 2(x - 2)(x + 4)$",
       "r": "Factor the trinomial with $-2$ and $4$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-8$, sum $2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "Zeros: $x = 2$ and $x = -4$",
       "r": "Read the value that makes each bracket $0$.",
       "m": "A1",
       "rules": [
        [
         "Intercept form",
         "$y = a(x - p)(x - q)$ has $x$-intercepts $p$ and $q$",
         "$p = 2$, $q = -4$"
        ]
       ],
       "y": "Each factor is $0$ at one of these values, so the whole product is $0$ there."
      },
      {
       "k": "In the vertex form, $2(2 + 1)^2 - 18 = 18 - 18 = 0$, and $x = -4$ gives the same."
      }
     ],
     "ans": "$f(x) = 2(x - 2)(x + 4)$; zeros $2$ and $-4$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Draw the graph, with the intercepts and the vertex.",
     "sol": [
      {
       "p": "Each form of the rule has given one feature, so nothing new has to be worked out."
      },
      {
       "w": "Vertex $(-1, -18)$",
       "r": "Read it from $2(x + 1)^2 - 18$.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -1$, $k = -18$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "Intercepts $(2, 0)$, $(-4, 0)$ and $(0, -16)$",
       "r": "Use the zeros and the constant of the standard form.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$y = 0$ for the first two and $x = 0$ for the last"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "[[plot -6 4 -20 12 | grid | 2,4,-16 | pt -1,-18 sw (−1, −18) | pt -4,0 sw (−4, 0) | pt 2,0 se (2, 0) | pt 0,-16 e (0, −16) | step 1 4]]",
       "r": "Join the points with a smooth curve that opens upward.",
       "m": "A1"
      },
      {
       "k": "The two $x$-intercepts are each $3$ units from the axis $x = -1$."
      }
     ],
     "ans": "Vertex $(-1, -18)$, intercepts $(2, 0)$, $(-4, 0)$ and $(0, -16)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The graph of $f$ is reflected in the $x$-axis. Write the new equation in vertex form, and state its range.",
     "sol": [
      {
       "p": "Reflecting changes the sign of every height, so both $a$ and the height of the vertex change sign."
      },
      {
       "w": "$y = -2(x + 1)^2 + 18$",
       "r": "Multiply the whole rule by $-1$.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "$-f(x) = -\\left(2(x + 1)^2 - 18\\right)$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "w": "Range: $(-\\infty, 18]$",
       "r": "The new graph opens downward from height $18$.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the greatest output is $18$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The zeros $2$ and $-4$ stay where they are: $-2(9) + 18 = 0$."
      }
     ],
     "ans": "$y = -2(x + 1)^2 + 18$; range $(-\\infty, 18]$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    3,
    4,
    5
   ],
   "calc": false
  },
  {
   "id": "r6-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A bridge cable",
   "stem": "The cable of a bridge hangs between two towers that are $40$ m apart. Its shape is a parabola. At the left tower, $x = 0$, the cable is $23$ m above the road. Its lowest point is $3$ m above the road, at $x = 20$. All measurements are in meters.\n\n[[plot -2 42 0 26 | noxt | noyt | fn 0.05*(x-20)^2+3 ; 0 40 | seg 0,0 0,23 | seg 40,0 40,23 | pt 0,23 e 23 m | pt 20,3 n lowest point | xl distance x (m) | yl height y (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the height, $y$, as a function of $x$, in the form $y = a(x - h)^2 + k$.",
     "sol": [
      {
       "p": "The lowest point is the vertex, and the top of the left tower is one more point."
      },
      {
       "w": "$y = a(x - 20)^2 + 3$",
       "r": "Put the vertex $(20, 3)$ into the form.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 20$, $k = 3$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$23 = a(0 - 20)^2 + 3$, so $400a = 20$",
       "r": "Substitute the point $(0, 23)$.",
       "m": "M1"
      },
      {
       "w": "$a = \\dfrac{1}{20}$, so $y = \\dfrac{1}{20}(x - 20)^2 + 3$",
       "r": "Divide by $400$ and write the function.",
       "m": "A1"
      },
      {
       "k": "At the right tower, $x = 40$, the height is $\\tfrac{400}{20} + 3 = 23$ again."
      }
     ],
     "ans": "$y = \\dfrac{1}{20}(x - 20)^2 + 3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "At which distances from the left tower is the cable $10$ m above the road? Give your answers to $3$ significant figures.",
     "sol": [
      {
       "p": "The height is given, so $x$ is wanted. The variable is inside one square, so isolate the square."
      },
      {
       "w": "$\\dfrac{1}{20}(x - 20)^2 + 3 = 10$, so $(x - 20)^2 = 140$",
       "r": "Subtract $3$, then multiply by $20$.",
       "m": "M1"
      },
      {
       "w": "$x - 20 = \\pm\\sqrt{140}$",
       "r": "Take both square roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 140$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 8.17$ $(8.1678\\ldots)$ or $x = 31.8$ $(31.832\\ldots)$",
       "r": "Add $20$ to both values.",
       "m": "A1"
      },
      {
       "k": "The two distances are the same amount from $20$ and add to $40$."
      }
     ],
     "ans": "$8.17$ m and $31.8$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A sign that is $5.5$ m high stands on the road at $x = 26$. Does it fit under the cable?",
     "sol": [
      {
       "p": "Compare two heights at the same place: the cable and the top of the sign."
      },
      {
       "w": "$y = \\dfrac{1}{20}(26 - 20)^2 + 3$",
       "r": "Put $x = 26$ into the function.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input is the distance, $26$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$y = 1.8 + 3 = 4.8$ m",
       "r": "Work out the height of the cable.",
       "m": "A1"
      },
      {
       "w": "$4.8 < 5.5$, so it does not fit",
       "r": "Compare the heights.",
       "m": "R1"
      },
      {
       "k": "The sign is close to the lowest point, where the cable is only $3$ m up, so a low height is expected."
      }
     ],
     "ans": "No"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A ramp follows the line $y = \\dfrac{1}{2}x - 10$ from $x = 20$ to $x = 40$. Show that it does not touch the cable.",
     "sol": [
      {
       "p": "If the line and the parabola met, both rules would give the same height. Set them equal and count the solutions."
      },
      {
       "w": "$\\dfrac{1}{20}(x - 20)^2 + 3 = \\dfrac{1}{2}x - 10$",
       "r": "Set the two heights equal.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f$ is the cable and $g$ is the ramp"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x^2 - 40x + 400 + 60 = 10x - 200$, so $x^2 - 50x + 660 = 0$",
       "r": "Multiply by $20$, expand and collect the terms on one side.",
       "m": "A1"
      },
      {
       "w": "$(-50)^2 - 4(1)(660) = -140 < 0$, so they do not meet",
       "r": "Find the discriminant.",
       "m": "R1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -50$, $c = 660$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -2 42 0 26 | fn 0.05*(x-20)^2+3 ; 0 40 | seg 20,0 40,10 | step 10 5 | xl x (m) | yl y (m)]]",
       "c": ""
      },
      {
       "k": "At $x = 25$ the cable is at $4.25$ m and the ramp at $2.5$ m, so there is a gap where they are closest."
      }
     ],
     "ans": "The discriminant is negative, so they do not meet. (AG)"
    }
   ],
   "marks": 12,
   "pages": [
    2,
    6,
    7,
    8
   ],
   "calc": true
  }
 ]
};
