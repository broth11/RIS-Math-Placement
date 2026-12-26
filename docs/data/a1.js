window.UNITS=window.UNITS||{};
window.UNITS.a1={
 "id": "a1",
 "no": 1,
 "title": "Quadratics and Complex Numbers",
 "pages": [
  {
   "n": 1,
   "title": "Solving quadratics by graphing",
   "skills": "1.01",
   "topic": "Solving quadratics",
   "uses": [],
   "goal": "Find the solutions of a quadratic equation from a graph or with a graphing calculator.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $y = f(x)$ is shown.\n\n[[plot -3 5 -6 6 | 1,-2,-3 | @ -1,0 3,0 1,-4]]\n\nWhat are the solutions of $f(x) = 0$?",
     "opts": [
      {
       "t": "$x = -4$",
       "fb": "That is the lowest $y$-value.",
       "ok": false,
       "y": "Took a height from the $y$-axis as a solution."
      },
      {
       "t": "$x = 1$",
       "fb": "That is the $x$-coordinate of the lowest point. The graph is at $y = -4$ there, not at $0$.",
       "ok": false,
       "y": "Took the $x$-coordinate of the turning point instead of an intercept."
      },
      {
       "t": "$x = -3$",
       "fb": "That is the $y$-intercept, where $x = 0$.",
       "ok": false,
       "y": "Read the point where the graph crosses the other axis."
      },
      {
       "t": "$x = -1$ and $x = 3$",
       "fb": "$f(x) = 0$ where the graph meets the $x$-axis.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$f(x) = 0$ asks where the height of the graph is $0$. So the answer can be read straight from the $x$-axis."
      },
      {
       "w": "$f(x) = 0$ means $y = 0$",
       "r": "Look for the points of the graph that are on the $x$-axis.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the graph drawn is $y = f(x)$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$f(-1) = 0$ and $f(3) = 0$",
       "r": "Read the two $x$-intercepts, $(-1, 0)$ and $(3, 0)$."
      },
      {
       "w": "$x = -1$ and $x = 3$",
       "r": "Write the $x$-coordinates."
      },
      {
       "k": "The two points are the same distance, $2$, from the lowest point at $x = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p1-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "You will solve $x^2 + 3x = 7$ by graphing. Which pair of graphs gives the solutions directly?",
     "opts": [
      {
       "t": "$y = x^2 + 3x$ and $y = -7$",
       "fb": "This would solve $x^2 + 3x = -7$.",
       "ok": false,
       "y": "Changed the sign of $7$ without moving it to the other side."
      },
      {
       "t": "$y = x^2 + 3x + 7$ and $y = 0$",
       "fb": "Moving $7$ to the left side changes its sign, so it should be $x^2 + 3x - 7$.",
       "ok": false,
       "y": "Moved $7$ across the equals sign but kept it positive."
      },
      {
       "t": "$y = x^2$ and $y = 3x + 7$",
       "fb": "Moving $3x$ to the right side changes its sign, so it should be $-3x + 7$.",
       "ok": false,
       "y": "Moved $3x$ across the equals sign but kept it positive."
      },
      {
       "t": "$y = x^2 + 3x$ and $y = 7$",
       "fb": "The $x$-coordinates of the points where they meet make both sides equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Directly\" means each side of the equation can be graphed just as it is written."
      },
      {
       "f": "[[plot -6 4 -4 12 | fn x^2+3x | dash 0,7 | pt -4.541,7 sw −4.54 | pt 1.541,7 se 1.54]]",
       "c": "The x-coordinates where the graphs meet are the solutions."
      },
      {
       "w": "$\\underbrace{x^2 + 3x}_{y_1} = \\underbrace{7}_{y_2}$",
       "r": "Graph each side of the equation as its own function.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$f(x) = x^2 + 3x$, $g(x) = 7$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$y_1 = x^2 + 3x$ and $y_2 = 7$",
       "r": "At a meeting point both sides have the same value, so its $x$-coordinate is a solution."
      },
      {
       "k": "At $x = 1.54$ the curve has height about $1.54^2 + 3(1.54) = 6.99$, which is the line $y = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A calculator shows that $y = x^2 - 6x + 11$ has its lowest point at $(3, 2)$. What does this tell you about $x^2 - 6x + 11 = 0$?",
     "opts": [
      {
       "t": "It has two real solutions",
       "fb": "The graph opens upward from a point that is already above the axis.",
       "ok": false,
       "y": "Assumed that every parabola crosses the $x$-axis twice."
      },
      {
       "t": "It has no real solutions",
       "fb": "The lowest point is above the $x$-axis, so the graph never reaches $y = 0$.",
       "ok": true
      },
      {
       "t": "Its solutions are $x = 3$ and $x = 2$",
       "fb": "These are the coordinates of the lowest point, not two $x$-intercepts.",
       "ok": false,
       "y": "Read the coordinates of the vertex as two solutions."
      },
      {
       "t": "Its only solution is $x = 3$",
       "fb": "That would need the lowest point to be on the $x$-axis.",
       "ok": false,
       "y": "Treated the vertex as if it were on the $x$-axis."
      }
     ],
     "sol": [
      {
       "p": "The lowest point tells you every height the graph can have. Compare that height with $0$."
      },
      {
       "f": "[[plot -1 7 -2 10 | fn x^2-6x+11 | pt 3,2 s (3, 2)]]",
       "c": "The lowest point is above the x-axis, so the graph never reaches y = 0."
      },
      {
       "w": "$y \\ge 2$ for every $x$",
       "r": "The parabola opens upward, so no point is lower than $(3, 2)$.",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "the vertex is $(3, 2)$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$x^2 - 6x + 11 = 0$ needs $y = 0$",
       "r": "Compare: $0 < 2$, so the graph never reaches the $x$-axis.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f(x) = x^2 - 6x + 11$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "The discriminant is $(-6)^2 - 4(1)(11) = -8$. It is negative, so there are no real solutions."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p1-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student graphs $y = 2x^2 - 40x + 150$ in the window $-10 \\le x \\le 10$, $-10 \\le y \\le 10$. They see one $x$-intercept at $x = 5$ and say it is the only solution. What went wrong?",
     "opts": [
      {
       "t": "The student should read the $y$-intercept instead",
       "fb": "Solutions of $y = 0$ are $x$-intercepts.",
       "ok": false,
       "y": "Looked for solutions on the wrong axis."
      },
      {
       "t": "A quadratic always has two solutions, so $x = -5$ is the other one",
       "fb": "The intercepts are symmetric about $x = 10$, not about $x = 0$.",
       "ok": false,
       "y": "Mirrored the intercept in the $y$-axis instead of the parabola's own axis."
      },
      {
       "t": "Nothing, because the graph touches the axis there",
       "fb": "The graph crosses the axis at $x = 5$, so it must come back.",
       "ok": false,
       "y": "Did not notice that a crossing point needs the graph to come back."
      },
      {
       "t": "The second intercept, $x = 15$, is outside the window",
       "fb": "Always check that the window shows both sides of the parabola.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A parabola is symmetric, so one intercept should have a partner. Find the axis of symmetry and look on its other side."
      },
      {
       "f": "[[plot -2 20 -60 60 | fn 2x^2-40x+150 | pt 5,0 ne 5 | pt 15,0 nw 15]]",
       "c": "In a wider window, both intercepts can be seen."
      },
      {
       "w": "$x = -\\dfrac{-40}{2(2)} = 10$",
       "r": "Find the axis of symmetry. It is at the very edge of the window, so half of the graph is hidden.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 2$, $b = -40$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$10 - 5 = 5$ and $10 + 5 = 15$",
       "r": "The known intercept is $5$ units left of the axis, so the other is $5$ units right of it.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "$p = 5$, axis $x = 10$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "k": "At $x = 15$ the terms are $450$, $-600$ and $150$, which add to $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the intercepts",
     "stem": "Use a graphing calculator to solve each equation. Give answers to 3 significant figures.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 4x - 3 = 0$",
       "sol": [
        {
         "p": "The equation does not factor with whole numbers, so graph it, or use the quadratic formula."
        },
        {
         "h": "Method 1: Graphing calculator"
        },
        {
         "w": "$y = x^2 - 4x - 3$",
         "r": "Enter the left side as a function. The solutions are where $y = 0$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = x^2 - 4x - 3$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$x = -0.646$ $(-0.645751\\ldots)$ or $x = 4.65$ $(4.64575\\ldots)$",
         "r": "Use G-Solv, then ROOT. Move right to get the second root.",
         "m": "A1"
        },
        {
         "h": "Method 2: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4(1)(-3)}}{2(1)}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = -4$, $c = -3$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{4 \\pm \\sqrt{28}}{2}$",
         "r": "Work out $16 + 12 = 28$ under the root.",
         "m": ""
        },
        {
         "w": "$x = -0.646$ or $x = 4.65$",
         "r": "Evaluate with $-$ and then with $+$, and round to 3 significant figures.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "n": "Both solutions are needed for the A1."
        },
        {
         "f": "[[plot -3 7 -8 8 | fn x^2-4x-3 | pt -0.646,0 sw −0.646 | pt 4.646,0 se 4.65]]",
         "c": ""
        },
        {
         "k": "The two roots should add to $4$: $-0.646 + 4.646 = 4$."
        }
       ],
       "ans": "$x = -0.646$ or $x = 4.65$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$-0.5x^2 + 3x + 1 = 0$",
       "sol": [
        {
         "p": "The coefficient of $x^2$ is negative, so the graph opens downward. Make sure the window shows both crossings."
        },
        {
         "h": "Method 1: Graphing calculator"
        },
        {
         "w": "$y = -0.5x^2 + 3x + 1$",
         "r": "Enter the left side as a function.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = -0.5x^2 + 3x + 1$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$x = -0.317$ $(-0.316624\\ldots)$ or $x = 6.32$ $(6.31662\\ldots)$",
         "r": "Use G-Solv, then ROOT, for each intercept.",
         "m": "A1"
        },
        {
         "h": "Method 2: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-3 \\pm \\sqrt{3^2 - 4(-0.5)(1)}}{2(-0.5)}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -0.5$, $b = 3$, $c = 1$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-3 \\pm \\sqrt{11}}{-1} = 3 \\mp \\sqrt{11}$",
         "r": "Work out $9 + 2 = 11$, then divide both terms by $-1$.",
         "m": ""
        },
        {
         "w": "$x = -0.317$ or $x = 6.32$",
         "r": "Evaluate each value and round.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -2 8 -4 7 | fn -0.5x^2+3x+1 | pt -0.317,0 nw −0.317 | pt 6.317,0 ne 6.32]]",
         "c": ""
        },
        {
         "k": "The roots sit evenly around the axis $x = 3$: $3 - 3.317$ and $3 + 3.317$."
        }
       ],
       "ans": "$x = -0.317$ or $x = 6.32$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two graphs",
     "stem": "Let $f(x) = x^2 - 5x + 2$ and $g(x) = 2x - 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the coordinates of the points where the graphs meet. Give values to 3 significant figures.",
       "sol": [
        {
         "p": "Where two graphs meet, both functions give the same output. Graph both, or set the two expressions equal."
        },
        {
         "h": "Method 1: Graphing calculator"
        },
        {
         "w": "$y_1 = x^2 - 5x + 2$ and $y_2 = 2x - 6$",
         "r": "Graph both functions.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = x^2 - 5x + 2$, $g(x) = 2x - 6$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$(1.44, -3.12)$ $(1.43844\\ldots, -3.12310\\ldots)$",
         "r": "Use G-Solv, then INTSECT, for the first point.",
         "m": "A1"
        },
        {
         "w": "$(5.56, 5.12)$ $(5.56155\\ldots, 5.12310\\ldots)$",
         "r": "Move right for the second point.",
         "m": "A1"
        },
        {
         "h": "Method 2: Algebra"
        },
        {
         "w": "$x^2 - 5x + 2 = 2x - 6$, so $x^2 - 7x + 8 = 0$",
         "r": "Set $f(x) = g(x)$ and move every term to one side.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = x^2 - 5x + 2$, $g(x) = 2x - 6$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4(1)(8)}}{2(1)} = \\dfrac{7 \\pm \\sqrt{17}}{2}$",
         "r": "Solve this quadratic.",
         "m": "",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = -7$, $c = 8$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = 1.44$ or $x = 5.56$",
         "r": "Evaluate both values.",
         "m": "A1"
        },
        {
         "w": "$g(1.43844\\ldots) = -3.12$ and $g(5.56155\\ldots) = 5.12$",
         "r": "Substitute the unrounded $x$-values into $g(x) = 2x - 6$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "n": "Do not round $x$ before you find $y$. Using $x = 1.44$ gives $y = -3.12$ here, but in other questions early rounding changes the answer."
        },
        {
         "f": "[[plot -2 8 -8 10 | fn x^2-5x+2 | line 2,-6 | pt 1.438,-3.123 w (1.44, −3.12) | pt 5.562,5.123 w (5.56, 5.12)]]",
         "c": ""
        },
        {
         "k": "At the second point, $f(5.56155)$ works out to $5.123$, the same height as the line."
        }
       ],
       "ans": "$(1.44, -3.12)$ and $(5.56, 5.12)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write one quadratic equation, with $0$ on one side, that has these $x$-values as its solutions.",
       "sol": [
        {
         "p": "The $x$-values are where $f(x)$ equals $g(x)$. Write that equation, then bring everything to one side."
        },
        {
         "w": "$x^2 - 5x + 2 = 2x - 6$",
         "r": "At a meeting point the outputs are equal, so set $f(x) = g(x)$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = x^2 - 5x + 2$, $g(x) = 2x - 6$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x^2 - 5x - 2x + 2 + 6 = 0$",
         "r": "Subtract $2x$ from both sides and add $6$ to both sides.",
         "m": ""
        },
        {
         "w": "$x^2 - 7x + 8 = 0$",
         "r": "Combine like terms.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$p = -5$ and $q = -2$, with the power $x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "n": "Any multiple is also correct, such as $2x^2 - 14x + 16 = 0$."
        },
        {
         "k": "At $x = 5.562$, $5.562^2 - 7(5.562) + 8 = 0.002$, which is $0$ apart from rounding."
        }
       ],
       "ans": "$x^2 - 7x + 8 = 0$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "How many solutions?",
     "stem": "Let $f(x) = x^2 - 8x + 10$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of the lowest point of the graph.",
       "sol": [
        {
         "p": "The graph is a parabola that opens upward, so its lowest point is the vertex. The vertex is on the axis of symmetry."
        },
        {
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$x = -\\dfrac{-8}{2(1)} = 4$",
         "r": "Find the axis of symmetry.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$, $b = -8$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$f(4) = 4^2 - 8(4) + 10 = 16 - 32 + 10 = -6$",
         "r": "Substitute $x = 4$ into $f(x)$ to find the $y$-coordinate.",
         "m": ""
        },
        {
         "w": "Lowest point $(4, -6)$",
         "r": "Write both coordinates.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$f(x) = x^2 - 8x + 16 - 16 + 10$",
         "r": "Halve $-8$ and square it: $(-4)^2 = 16$. Add and subtract $16$.",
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
         "w": "$f(x) = (x - 4)^2 - 6$",
         "r": "Write the first three terms as a square, and combine $-16 + 10$.",
         "m": ""
        },
        {
         "w": "Lowest point $(4, -6)$",
         "r": "Read the vertex.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 1$, $h = 4$, $k = -6$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "h": "Method 3: Graphing calculator"
        },
        {
         "w": "$y = x^2 - 8x + 10$",
         "r": "Graph the function and use G-Solv, then MIN.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens upward, so look for the minimum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Lowest point $(4, -6)$",
         "r": "Read both coordinates from the screen.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "n": "The sign inside the bracket changes: $(x - 4)^2$ gives $x = 4$, not $x = -4$."
        },
        {
         "k": "The points one step to each side are higher: $f(3) = -5$ and $f(5) = -5$."
        }
       ],
       "ans": "$(4, -6)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The equation $f(x) = c$ has exactly one solution. Find $c$ and the solution.",
       "sol": [
        {
         "p": "Picture $f(x) = c$ as a horizontal line meeting the parabola. Exactly one solution means the line only touches it."
        },
        {
         "h": "Method 1: Think about the graph"
        },
        {
         "f": "[[plot -1 9 -8 14 | fn x^2-8x+10 | dash 0,6 | dash 0,-6 | tag 8.2,6 n y = 6 | tag 8.2,-6 n y = −6 | pt 4,-6 s (4, −6)]]",
         "c": "A horizontal line usually meets the graph twice or not at all. It meets it once only at the lowest point."
        },
        {
         "w": "$y = f(x)$ and $y = c$",
         "r": "Solutions of $f(x) = c$ are where the line $y = c$ meets the parabola. One solution means it touches once.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$g(x) = c$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$c = -6$",
         "r": "The line touches only at the lowest point $(4, -6)$, so $c$ is its $y$-coordinate.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "the lowest point is $(4, -6)$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$x = 4$",
         "r": "The solution is the $x$-coordinate of that point.",
         "m": "A1"
        },
        {
         "h": "Method 2: Discriminant"
        },
        {
         "w": "$x^2 - 8x + (10 - c) = 0$",
         "r": "Move $c$ to the left side.",
         "m": "M1"
        },
        {
         "w": "$(-8)^2 - 4(1)(10 - c) = 0$",
         "r": "Exactly one solution means that the discriminant is $0$.",
         "m": "",
         "rules": [
          [
           "Discriminant",
           "$b^2 - 4ac = 0$ gives one repeated root",
           "$a = 1$, $b = -8$, and the constant term is $10 - c$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
        },
        {
         "w": "$64 - 40 + 4c = 0$, so $4c = -24$ and $c = -6$",
         "r": "Expand, then solve for $c$.",
         "m": "A1"
        },
        {
         "w": "$x^2 - 8x + 16 = 0$, so $(x - 4)^2 = 0$ and $x = 4$",
         "r": "Substitute $c = -6$ and factor.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 4$, with the minus sign"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "h": "Then"
        },
        {
         "k": "Putting $x = 4$ back, $f(4) = 16 - 32 + 10 = -6$, the value of $c$."
        }
       ],
       "ans": "$c = -6$, $x = 4$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $c$ does $f(x) = c$ have two solutions that are both positive?",
       "sol": [
        {
         "p": "Keep the picture of a horizontal line. Two solutions need it above the vertex, and positive solutions need both crossings right of the $y$-axis."
        },
        {
         "h": "Method 1: Think about the graph"
        },
        {
         "w": "$c > -6$",
         "r": "Two solutions need the line $y = c$ to be above the lowest point.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "the lowest point is $(4, -6)$"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "f": "[[plot -1 9 -8 14 | fn x^2-8x+10 | dash 0,10 | dash 0,-6 | pt 0,10 ne (0, 10) | pt 4,-6 s (4, −6)]]",
         "c": "Lines between $y = -6$ and $y = 10$ meet the graph at two positive $x$-values."
        },
        {
         "w": "$f(0) = 0^2 - 8(0) + 10 = 10$",
         "r": "The smaller solution is $0$ when the line passes through the $y$-intercept, so find $f(0)$.",
         "m": "",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the constant term is $10$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "$-6 < c < 10$",
         "r": "Below $10$, both meeting points are to the right of the $y$-axis.",
         "m": "A1"
        },
        {
         "h": "Method 2: Solve for $x$"
        },
        {
         "w": "$(x - 4)^2 - 6 = c$, so $x = 4 \\pm \\sqrt{c + 6}$",
         "r": "Use the vertex form and solve for $x$. Two solutions need $c + 6 > 0$.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "the number under the root is $c + 6$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$4 - \\sqrt{c + 6} > 0$, so $\\sqrt{c + 6} < 4$",
         "r": "Make the smaller solution positive.",
         "m": ""
        },
        {
         "w": "$c + 6 < 16$, so $-6 < c < 10$",
         "r": "Square both sides, then combine with $c > -6$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Try $c = 3$: $x^2 - 8x + 7 = 0$ gives $x = 1$ and $x = 7$, two positive solutions."
        }
       ],
       "ans": "$-6 < c < 10$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 2,
   "title": "Solving quadratics by factoring",
   "skills": "1.02",
   "topic": "Solving quadratics",
   "uses": [
    1
   ],
   "goal": "Factor a quadratic, then use the zero-product property to solve it.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why can you solve $(x - 4)(2x + 1) = 0$ by setting each factor equal to $0$?",
     "opts": [
      {
       "t": "Both factors must be $0$ at the same time",
       "fb": "One factor is enough. They cannot both be $0$ for the same $x$ here.",
       "ok": false,
       "y": "Thought that both factors must be $0$ together."
      },
      {
       "t": "You can always split an equation at the brackets",
       "fb": "This fails for other numbers. For example, $(x-4)(2x+1) = 6$ cannot be split.",
       "ok": false,
       "y": "Split an equation by its brackets without using the $0$."
      },
      {
       "t": "A product is $0$ only when at least one factor is $0$",
       "fb": "This is the zero-product property, and it is true only for $0$.",
       "ok": true
      },
      {
       "t": "The factors are equal to each other",
       "fb": "Nothing says that $x - 4 = 2x + 1$.",
       "ok": false,
       "y": "Set the factors equal to each other instead of to $0$."
      }
     ],
     "sol": [
      {
       "p": "The right side is $0$, and that number is special for products. Ask how a product can be $0$."
      },
      {
       "f": "[[plot -2 6 -12 8 | fn (x-4)(2x+1) | pt -0.5,0 sw −½ | pt 4,0 se 4]]",
       "c": "The graph is at height 0 exactly where one factor is 0."
      },
      {
       "w": "A product is $0$ only if a factor is $0$",
       "r": "This is what makes the split allowed.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 4$, $q = 2x + 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x - 4 = 0$ or $2x + 1 = 0$",
       "r": "Apply it to the two factors."
      },
      {
       "w": "$x = 4$ or $x = -\\tfrac12$",
       "r": "Solve each linear equation."
      },
      {
       "n": "It works only for $0$. If a product is $6$, neither factor has to be $6$."
      },
      {
       "k": "At $x = 4$ the product is $0 \\times 9 = 0$, and at $x = -\\tfrac12$ it is $-4.5 \\times 0 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x^2 = 5x$ by dividing both sides by $x$ and gets $x = 5$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Check $x = 0$: both sides are $0$, so it is also a solution.",
       "ok": false,
       "y": "Did not test $x = 0$, which the division had removed."
      },
      {
       "t": "The solution $x = 0$ was lost",
       "fb": "Dividing by $x$ is not allowed when $x$ could be $0$.",
       "ok": true
      },
      {
       "t": "The answer should be $x = -5$",
       "fb": "$25 = -25$ is false.",
       "ok": false,
       "y": "Changed the sign of the answer, which makes the two sides opposites."
      },
      {
       "t": "They should have taken a square root first",
       "fb": "That gives $x = \\pm\\sqrt{5x}$, which does not help.",
       "ok": false,
       "y": "Took a root of a side that still contains $x$."
      }
     ],
     "sol": [
      {
       "p": "Dividing by $x$ is only allowed if $x$ is not $0$. Ask whether $x = 0$ solves the equation."
      },
      {
       "f": "[[plot -3 8 -5 32 | fn x^2 | dash 5,0 | pt 0,0 se x = 0 | pt 5,25 e x = 5]]",
       "c": "The graphs of y = x² and y = 5x meet twice."
      },
      {
       "w": "$x^2 - 5x = 0$",
       "r": "Subtract $5x$ from both sides instead of dividing."
      },
      {
       "w": "$x(x - 5) = 0$",
       "r": "Take out the common factor $x$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "the factor is $x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x = 0$ or $x = 5$",
       "r": "Set each factor equal to $0$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x$, $q = x - 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Both work in the original: $0^2 = 5(0)$, and $5^2 = 25 = 5(5)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $(x - 3)(x + 2) = 14$ by factoring?",
     "opts": [
      {
       "t": "Expand, then subtract $14$ to get $0$ on one side",
       "fb": "The zero-product property needs $0$ on one side.",
       "ok": true
      },
      {
       "t": "Set $x - 3 = 14$ and $x + 2 = 14$",
       "fb": "A product of $14$ does not mean that a factor is $14$.",
       "ok": false,
       "y": "Used the zero product idea on a product that equals $14$."
      },
      {
       "t": "Divide both sides by $x - 3$",
       "fb": "This puts the variable in a denominator and does not isolate $x$.",
       "ok": false,
       "y": "Divided by an expression that contains $x$."
      },
      {
       "t": "Set $x - 3 = 2$ and $x + 2 = 7$",
       "fb": "Many pairs of numbers multiply to $14$.",
       "ok": false,
       "y": "Chose one pair of numbers with product $14$, without checking that $x$ is the same in both."
      }
     ],
     "sol": [
      {
       "p": "Factoring needs $0$ on one side, and here there is $14$. Get rid of the $14$ first."
      },
      {
       "w": "$x^2 + 2x - 3x - 6 = 14$",
       "r": "Expand the left side.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of one bracket times each term of the other"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 - x - 20 = 0$",
       "r": "Subtract $14$ from both sides so that one side is $0$."
      },
      {
       "w": "$(x - 5)(x + 4) = 0$",
       "r": "Find two numbers with product $-20$ and sum $-1$: they are $-5$ and $4$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -5$, $q = 4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 5$ or $x = -4$",
       "r": "Set each factor equal to $0$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 5$, $q = x + 4$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -7 8 -10 20 | fn (x-3)*(x+2) | ha 14 | pt -4,14 sw (−4, 14) | pt 5,14 se (5, 14) | step 1 5]]",
       "c": "The curve reaches the height $14$ at the two solutions."
      },
      {
       "k": "In the original, $(5 - 3)(5 + 2) = 14$ and $(-4 - 3)(-4 + 2) = 14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A quadratic equation has the solutions $x = \\tfrac23$ and $x = -5$. Which equation could it be?",
     "opts": [
      {
       "t": "$(3x - 2)(x + 5) = 0$",
       "fb": "$3x - 2 = 0$ gives $x = \\tfrac23$, and $x + 5 = 0$ gives $x = -5$.",
       "ok": true
      },
      {
       "t": "$(3x + 2)(x - 5) = 0$",
       "fb": "The signs are reversed: this gives $x = -\\tfrac23$ and $x = 5$.",
       "ok": false,
       "y": "Kept the signs of the solutions inside the brackets."
      },
      {
       "t": "$(3x - 2)(x - 5) = 0$",
       "fb": "The second factor gives $x = 5$.",
       "ok": false,
       "y": "Changed the sign for one solution and not for the other."
      },
      {
       "t": "$(2x - 3)(x + 5) = 0$",
       "fb": "$2x - 3 = 0$ gives $x = \\tfrac32$.",
       "ok": false,
       "y": "Swapped the $2$ and the $3$, which gives $\\tfrac32$."
      }
     ],
     "sol": [
      {
       "p": "Work backwards. Each solution comes from one factor that is $0$ there."
      },
      {
       "w": "$x = \\tfrac23$, so $3x - 2 = 0$",
       "r": "Multiply by $3$ to clear the fraction, then subtract $2$."
      },
      {
       "w": "$x = -5$, so $x + 5 = 0$",
       "r": "Do the same with the second solution."
      },
      {
       "w": "$(3x - 2)(x + 5) = 0$",
       "r": "Multiply the factors.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = 3x - 2$, $q = x + 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -7 3 -26 12 | fn (3*x-2)*(x+5) | pt -5,0 ne (−5, 0) | pt 0.667,0 se (⅔, 0) | step 1 5]]",
       "c": "The graph of $y = (3x - 2)(x + 5)$ crosses at both solutions."
      },
      {
       "k": "Putting $x = \\tfrac23$ in gives $3x - 2 = 0$, and $x = -5$ gives $x + 5 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor and solve",
     "stem": "Solve each equation by factoring.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 + 3x - 28 = 0$",
       "sol": [
        {
         "p": "The coefficient of $x^2$ is $1$, so look for two numbers that multiply to the last term and add to the middle one."
        },
        {
         "w": "$7 \\times (-4) = -28$ and $7 + (-4) = 3$",
         "r": "Find two numbers with product $-28$ and sum $3$.",
         "m": ""
        },
        {
         "w": "$(x + 7)(x - 4) = 0$",
         "r": "Use them to write the two factors.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 7$, $q = -4$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x + 7 = 0$ or $x - 4 = 0$",
         "r": "Set each factor equal to $0$.",
         "m": "",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x + 7$, $q = x - 4$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = -7$ or $x = 4$",
         "r": "Solve both equations.",
         "m": "A1"
        },
        {
         "n": "To check a factored form, expand it: $x^2 - 4x + 7x - 28 = x^2 + 3x - 28$."
        },
        {
         "f": "[[plot -10 8 -35 20 | fn x^2+3x-28 | pt -7,0 ne −7 | pt 4,0 nw 4]]",
         "c": ""
        },
        {
         "k": "Put each root back into $x^2 + 3x - 28$: both $49 - 21 - 28$ and $16 + 12 - 28$ vanish."
        }
       ],
       "ans": "$x = -7$ or $x = 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$6x^2 = 15x$",
       "sol": [
        {
         "p": "Both sides contain $x$. Do not divide by it: move everything to one side and take out what the terms share."
        },
        {
         "w": "$6x^2 - 15x = 0$",
         "r": "Subtract $15x$ from both sides so that one side is $0$.",
         "m": ""
        },
        {
         "w": "$3x(2x - 5) = 0$",
         "r": "Take out the greatest common factor, $3x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$3$ with $x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$3x = 0$ or $2x - 5 = 0$",
         "r": "Set each factor equal to $0$.",
         "m": "",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 3x$, $q = 2x - 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 0$ or $x = \\tfrac52$",
         "r": "Solve both equations.",
         "m": "A1"
        },
        {
         "n": "Dividing both sides by $x$ loses the solution $x = 0$."
        },
        {
         "k": "At $x = \\tfrac52$ the sides are $6 \\times \\tfrac{25}{4} = 37.5$ and $15 \\times \\tfrac52 = 37.5$."
        }
       ],
       "ans": "$x = 0$ or $x = \\tfrac52$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Leading coefficient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $6x^2 - 7x - 3 = 0$.",
       "sol": [
        {
         "p": "The coefficient of $x^2$ is not $1$. Split the middle term so that the four terms factor in pairs, or use the quadratic formula."
        },
        {
         "h": "Method 1: Split the middle term"
        },
        {
         "w": "$6 \\times (-3) = -18$",
         "r": "Multiply $6$ by $-3$. Find two numbers with product $-18$ and sum $-7$: they are $-9$ and $2$.",
         "m": ""
        },
        {
         "w": "$6x^2 - 9x + 2x - 3 = 0$",
         "r": "Replace $-7x$ with $-9x + 2x$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 6$, $b = -7$, $c = -3$, $p = -9$, $q = 2$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$3x(2x - 3) + 1(2x - 3) = 0$",
         "r": "Factor each pair of terms.",
         "m": ""
        },
        {
         "w": "$(3x + 1)(2x - 3) = 0$",
         "r": "Take out the common bracket $2x - 3$.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the common bracket is $2x - 3$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$x = -\\tfrac13$ or $x = \\tfrac32$",
         "r": "Solve $3x + 1 = 0$ and $2x - 3 = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 3x + 1$, $q = 2x - 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 2: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4(6)(-3)}}{2(6)}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 6$, $b = -7$, $c = -3$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{7 \\pm \\sqrt{121}}{12} = \\dfrac{7 \\pm 11}{12}$",
         "r": "Work out $49 + 72 = 121$, and $\\sqrt{121} = 11$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{-4}{12} = -\\tfrac13$ or $x = \\dfrac{18}{12} = \\tfrac32$",
         "r": "Use $-$ and then $+$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -2 3 -7 7 | fn 6x^2-7x-3 | pt -0.333,0 sw −⅓ | pt 1.5,0 se 3/2]]",
         "c": ""
        },
        {
         "k": "The product of the solutions is $-\\tfrac13 \\times \\tfrac32 = -\\tfrac12$, the same as $\\tfrac{-3}{6}$."
        }
       ],
       "ans": "$x = -\\tfrac13$ or $x = \\tfrac32$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $(x - 1)(x + 6) = 18$.",
       "sol": [
        {
         "p": "The brackets multiply to $18$, not $0$. Expand, make one side $0$, and only then factor."
        },
        {
         "w": "$x^2 + 6x - x - 6 = 18$",
         "r": "Expand the left side.",
         "m": "",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of one bracket times each term of the other"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x^2 + 5x - 24 = 0$",
         "r": "Combine like terms and subtract $18$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$(x + 8)(x - 3) = 0$",
         "r": "Find two numbers with product $-24$ and sum $5$: they are $8$ and $-3$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 8$, $q = -3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = -8$ or $x = 3$",
         "r": "Set each factor equal to $0$ and solve.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x + 8$, $q = x - 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "n": "Setting $x - 1 = 18$ and $x + 6 = 18$ is a common error. The zero product property needs $0$ on one side."
        },
        {
         "f": "[[plot -11 6 -16 24 | fn (x-1)(x+6) | dash 0,18 | pt -8,18 sw −8 | pt 3,18 se 3]]",
         "c": ""
        },
        {
         "k": "In the original, $(-9)(-2) = 18$ and $(2)(9) = 18$."
        }
       ],
       "ans": "$x = -8$ or $x = 3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An unknown constant",
     "stem": "One solution of $2x^2 + kx - 12 = 0$ is $x = 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $k$.",
       "sol": [
        {
         "p": "\"Solution\" means that $x = 4$ makes the equation true. Put it in, and only $k$ is left unknown."
        },
        {
         "w": "$2(4)^2 + k(4) - 12 = 0$",
         "r": "Substitute $x = 4$.",
         "m": "M1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "the value is $x = 4$"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$32 + 4k - 12 = 0$",
         "r": "Work out $2 \\times 16 = 32$.",
         "m": ""
        },
        {
         "w": "$4k = -20$",
         "r": "Combine $32 - 12 = 20$, then subtract $20$ from both sides.",
         "m": ""
        },
        {
         "w": "$k = -5$",
         "r": "Divide both sides by $4$.",
         "m": "A1"
        },
        {
         "k": "With $k = -5$ the left side at $x = 4$ is $32 - 20 - 12 = 0$."
        }
       ],
       "ans": "$k = -5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the other solution.",
       "sol": [
        {
         "p": "One solution is known, so one factor is known. The other factor, or the product of the solutions, gives the rest."
        },
        {
         "h": "Method 1: Factor"
        },
        {
         "w": "$2x^2 - 5x - 12 = (x - 4)(2x + 3)$",
         "r": "$x = 4$ is a solution, so $x - 4$ is a factor. The other factor starts with $2x$ and ends with $-12 \\div (-4) = 3$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 4$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$2x + 3 = 0$, so $x = -\\tfrac32$",
         "r": "Set the other factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 4$, $q = 2x + 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 2: Product of the solutions"
        },
        {
         "w": "$4 \\times r = \\dfrac{-12}{2} = -6$",
         "r": "Call the other solution $r$. The product of the two solutions is fixed by the equation.",
         "m": "M1",
         "rules": [
          [
           "Sum and product of solutions",
           "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
           "$a = 2$, $c = -12$, and one solution is $4$"
          ]
         ],
         "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
        },
        {
         "w": "$r = \\dfrac{-6}{4} = -\\tfrac32$",
         "r": "Divide by $4$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Putting $x = -\\tfrac32$ into the equation leaves $4.5 + 7.5 - 12$, which is $0$."
        }
       ],
       "ans": "$x = -\\tfrac32$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Hence solve $2(y^2)^2 - 5y^2 - 12 = 0$ for real $y$.",
       "sol": [
        {
         "p": "\"Hence\" means use the work above. This is the same quadratic with $y^2$ standing where $x$ stood."
        },
        {
         "w": "$2x^2 - 5x - 12 = 0$ with $x = y^2$",
         "r": "Put $x$ for $y^2$.",
         "m": "M1"
        },
        {
         "w": "$y^2 = 4$ or $y^2 = -\\tfrac32$",
         "r": "Set $y^2$ equal to each solution of that quadratic.",
         "m": ""
        },
        {
         "w": "$y^2 = -\\tfrac32$ has no real solution",
         "r": "Reject this one.",
         "m": "R1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = y$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "w": "$y = \\pm\\sqrt4 = \\pm 2$",
         "r": "Take both square roots of $4$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$x$ is $y$ here, and $a = 4$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "Both values give $2(16) - 5(4) - 12 = 0$, because $(\\pm 2)^4 = 16$."
        }
       ],
       "ans": "$y = \\pm 2$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 3,
   "title": "Completing the square and vertex form",
   "skills": "1.03",
   "topic": "Solving quadratics",
   "uses": [
    2
   ],
   "goal": "Rewrite a quadratic in vertex form, and use that form to solve it or to find its vertex.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To complete the square for $x^2 - 10x$, which number do you add?",
     "opts": [
      {
       "t": "$5$",
       "fb": "Square the half as well: $5^2 = 25$.",
       "ok": false,
       "y": "Halved the coefficient but did not square the half."
      },
      {
       "t": "$-25$",
       "fb": "A square is never negative: $(-5)^2 = 25$.",
       "ok": false,
       "y": "Kept a minus sign after squaring a negative number."
      },
      {
       "t": "$100$",
       "fb": "Halve the coefficient before you square it.",
       "ok": false,
       "y": "Squared $-10$ without halving it first."
      },
      {
       "t": "$25$",
       "fb": "Halve $-10$ to get $-5$, then square it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Completing the square means finding the number that turns $x^2 - 10x$ into a bracket squared. It comes from the number in front of $x$."
      },
      {
       "f": "[[area x −5 | x −5 | x² −5x ; −5x 25]]",
       "c": "The missing corner of the square is (−5)² = 25."
      },
      {
       "w": "$\\dfrac{-10}{2} = -5$ and $(-5)^2 = 25$",
       "r": "Halve the coefficient of $x$, then square it.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -10$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$x^2 - 10x + 25 = (x - 5)^2$",
       "r": "Add $25$. The half, $-5$, goes inside the bracket."
      },
      {
       "k": "Expanding, $(x - 5)^2 = x^2 - 10x + 25$, which starts with $x^2 - 10x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the vertex of $y = -2(x + 3)^2 + 7$?",
     "opts": [
      {
       "t": "$(-6, 7)$",
       "fb": "The $-2$ stretches and reflects the graph. It does not move the vertex.",
       "ok": false,
       "y": "Used $a$ to change the $x$-coordinate."
      },
      {
       "t": "$(-3, -7)$",
       "fb": "The number added outside the square is $+7$.",
       "ok": false,
       "y": "Changed the sign of the number outside the square as well."
      },
      {
       "t": "$(-3, 7)$",
       "fb": "The square is $0$ when $x = -3$, and then $y = 7$.",
       "ok": true
      },
      {
       "t": "$(3, 7)$",
       "fb": "$x + 3 = 0$ when $x = -3$.",
       "ok": false,
       "y": "Read $x + 3$ as if the zero were at $3$."
      }
     ],
     "sol": [
      {
       "p": "The equation is already in vertex form. The work is in reading the sign inside the bracket correctly."
      },
      {
       "f": "[[plot -6 2 -8 9 | fn -2(x+3)^2+7 | grid | pt -3,7 n (−3, 7)]]",
       "c": ""
      },
      {
       "w": "$y = -2\\big(x - (-3)\\big)^2 + 7$",
       "r": "Write $x + 3$ as $x - (-3)$.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = -2$, $h = -3$, $k = 7$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "Vertex $(-3, 7)$",
       "r": "Write the coordinates."
      },
      {
       "k": "At $x = -3$ the value is $7$, while $x = -2$ and $x = -4$ both give $5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $3x^2 + 24x + 7 = 3(x^2 + 8x + 16) + 7 - 16$. What is the mistake?",
     "opts": [
      {
       "t": "They should subtract $48$, not $16$",
       "fb": "The $16$ is inside a bracket multiplied by $3$, so $48$ was added.",
       "ok": true
      },
      {
       "t": "The number inside should be $64$",
       "fb": "Half of $8$ is $4$, and $4^2 = 16$.",
       "ok": false,
       "y": "Halved $8$ wrongly before squaring."
      },
      {
       "t": "They should add $16$, not subtract it",
       "fb": "Adding $48$ inside must be balanced by subtracting $48$ outside.",
       "ok": false,
       "y": "Thought the sign was wrong, when the amount to take away is what needs changing."
      },
      {
       "t": "The $7$ should also be divided by $3$",
       "fb": "The $7$ was left outside the bracket, so it does not change.",
       "ok": false,
       "y": "Divided a term that was never put inside the bracket."
      }
     ],
     "sol": [
      {
       "p": "Watch the $3$ outside the bracket: whatever is added inside is multiplied by it."
      },
      {
       "w": "$3x^2 + 24x + 7 = 3(x^2 + 8x) + 7$",
       "r": "Take $3$ out of the first two terms.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$3$, taken from the $x$-terms only"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$3(x^2 + 8x + 16) + 7 - 3(16)$",
       "r": "Adding $16$ inside adds $3 \\times 16 = 48$ in total, so subtract $48$.",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 8$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$3(x + 4)^2 - 41$",
       "r": "Write the square and combine $7 - 48 = -41$."
      },
      {
       "f": "[[plot -9 1 -45 20 | fn 3*x^2+24*x+7 | pt -4,-41 s (−4, −41) | step 1 10]]",
       "c": "The vertex agrees with $3(x + 4)^2 - 41$."
      },
      {
       "k": "At $x = 0$ the result is $3(16) - 41 = 7$, the same as the original."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A quadratic can be written as $f(x) = 3(x - 2)^2 + 4$. Which statement is true?",
     "opts": [
      {
       "t": "$f(x) = 0$ has two real solutions",
       "fb": "The least value is $4$, so $f$ never reaches $0$.",
       "ok": false,
       "y": "Missed that a least value of $4$ keeps the graph above the axis."
      },
      {
       "t": "The least value of $f$ is $2$",
       "fb": "$2$ is the $x$-value where the least value happens.",
       "ok": false,
       "y": "Gave the input where the minimum happens instead of the minimum."
      },
      {
       "t": "The least value of $f$ is $4$",
       "fb": "$3(x-2)^2$ is never negative, and it is $0$ when $x = 2$.",
       "ok": true
      },
      {
       "t": "The greatest value of $f$ is $4$",
       "fb": "The coefficient $3$ is positive, so the graph opens upward.",
       "ok": false,
       "y": "Took the vertex to be a highest point although the parabola opens upward."
      }
     ],
     "sol": [
      {
       "p": "In this form the squared part can never be negative. That tells you the smallest or largest value straight away."
      },
      {
       "f": "[[plot -1 5 -2 14 | fn 3(x-2)^2+4 | pt 2,4 s (2, 4)]]",
       "c": "The lowest point has height 4."
      },
      {
       "w": "$(x - 2)^2 \\ge 0$",
       "r": "A square is never negative.",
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
       "w": "$3(x - 2)^2 + 4 \\ge 4$",
       "r": "Multiply by $3$, which is positive, then add $4$."
      },
      {
       "w": "$f(2) = 3(0)^2 + 4 = 4$",
       "r": "The least value, $4$, happens where $x = 2$.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = 3$, $h = 2$, $k = 4$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "A step either side of $x = 2$ is higher: $f(1) = 7$ and $f(3) = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve by completing the square",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^2 + 8x + 5 = 0$. Give exact answers.",
       "sol": [
        {
         "p": "\"Exact\" rules out decimals, and no whole numbers multiply to $5$ and add to $8$. Make the left side a perfect square."
        },
        {
         "f": "[[area x 4 | x 4 | x² 4x ; 4x 16]]",
         "c": "x² + 8x needs 16 more to be a complete square."
        },
        {
         "w": "$x^2 + 8x = -5$",
         "r": "Subtract $5$ from both sides.",
         "m": ""
        },
        {
         "w": "$x^2 + 8x + 16 = -5 + 16$",
         "r": "Halve $8$ and square it: $4^2 = 16$. Add $16$ to **both** sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 8$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x + 4)^2 = 11$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x + 4 = \\pm\\sqrt{11}$",
         "r": "Take the square root of both sides.",
         "m": "",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$x$ is $x + 4$ here, and $a = 11$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = -4 \\pm \\sqrt{11}$",
         "r": "Subtract $4$ from both sides.",
         "m": "A1"
        },
        {
         "n": "The answer must be exact. Decimals such as $-0.683$ do not earn the final A1."
        },
        {
         "k": "The two solutions add to $-8$, which is what the $8x$ term requires."
        }
       ],
       "ans": "$x = -4 \\pm \\sqrt{11}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write down the vertex of $y = x^2 + 8x + 5$.",
       "sol": [
        {
         "p": "\"Write down\" means that little work is needed: part (a) already made the square."
        },
        {
         "h": "Method 1: Vertex form"
        },
        {
         "w": "$y = x^2 + 8x + 16 - 16 + 5 = (x + 4)^2 - 11$",
         "r": "Add and subtract $16$ on the same side.",
         "m": "",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 8$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "Vertex $(-4, -11)$",
         "r": "Read the vertex from the completed square.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 1$, $h = -4$, $k = -11$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "h": "Method 2: Axis of symmetry"
        },
        {
         "w": "$x = -\\dfrac{8}{2(1)} = -4$",
         "r": "Find the $x$-coordinate.",
         "m": "",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$, $b = 8$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$y = (-4)^2 + 8(-4) + 5 = 16 - 32 + 5 = -11$, so the vertex is $(-4, -11)$",
         "r": "Substitute $x = -4$ to find $y$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -10 2 -13 8 | fn x^2+8x+5 | pt -4,-11 s (−4, −11)]]",
         "c": ""
        },
        {
         "k": "A step to each side is higher than $-11$: at $x = -3$ and at $x = -5$ the value is $-10$."
        }
       ],
       "ans": "$(-4, -11)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Vertex form",
     "stem": "Let $f(x) = -3x^2 + 18x - 20$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $f(x)$ in the form $a(x - h)^2 + k$.",
       "sol": [
        {
         "p": "The form asked for has a square with nothing but $x$ inside, so first take the $-3$ out of the $x$-terms."
        },
        {
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$f(x) = -3(x^2 - 6x) - 20$",
         "r": "Take $-3$ out of the first two terms only.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read from right to left, with $-3$ outside"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$f(x) = -3(x^2 - 6x + 9 - 9) - 20$",
         "r": "Halve $-6$ and square it: $(-3)^2 = 9$. Add and subtract $9$ inside the bracket.",
         "m": "",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$f(x) = -3(x - 3)^2 + 27 - 20$",
         "r": "Move $-9$ out of the bracket. It is multiplied by $-3$, so it becomes $+27$.",
         "m": "A1"
        },
        {
         "w": "$f(x) = -3(x - 3)^2 + 7$",
         "r": "Combine $27 - 20$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$h = -\\dfrac{18}{2(-3)} = 3$",
         "r": "The vertex $(h, k)$ is on the axis of symmetry.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -3$, $b = 18$, and $h$ is its $x$-value"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$k = f(3) = -3(3)^2 + 18(3) - 20 = -27 + 54 - 20 = 7$",
         "r": "Substitute $x = 3$ to find $k$.",
         "m": "A1"
        },
        {
         "w": "$f(x) = -3(x - 3)^2 + 7$",
         "r": "Put the values into the form. The number in front stays $-3$.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = -3$, $h = 3$, $k = 7$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "h": "Then"
        },
        {
         "k": "At $x = 0$ the new form gives $-3(9) + 7 = -20$, which matches the original."
        }
       ],
       "ans": "$f(x) = -3(x - 3)^2 + 7$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the range of $f$.",
       "sol": [
        {
         "p": "The range is the set of outputs. For a parabola it starts or stops at the vertex, so ask which way it opens."
        },
        {
         "w": "$-3 < 0$, so the vertex $(3, 7)$ is the highest point",
         "r": "The graph opens downward.",
         "m": "",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = -3$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "w": "$f(x) \\le 7$",
         "r": "Every output is $7$ or less.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the range is about the outputs $f(x)$"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "n": "$y \\le 7$ is also accepted."
        },
        {
         "f": "[[plot -1 7 -10 9 | fn -3(x-3)^2+7 | pt 3,7 n (3, 7)]]",
         "c": "The graph is never above y = 7."
        },
        {
         "k": "Two sample outputs are below the limit: $f(0) = -20$ and $f(5) = -5$."
        }
       ],
       "ans": "$f(x) \\le 7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $f(x) = 0$. Give exact answers.",
       "sol": [
        {
         "p": "Part (a) gives $x$ only once in $f(x)$, so it can be undone step by step. \"Exact\" means keep the root."
        },
        {
         "h": "Method 1: Use the vertex form"
        },
        {
         "w": "$-3(x - 3)^2 + 7 = 0$, so $(x - 3)^2 = \\tfrac73$",
         "r": "Subtract $7$ from both sides, then divide by $-3$.",
         "m": "M1"
        },
        {
         "w": "$x - 3 = \\pm\\sqrt{\\tfrac73}$",
         "r": "Take both square roots.",
         "m": "",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$x$ is $x - 3$ here, and $a = \\tfrac73$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = 3 \\pm \\sqrt{\\tfrac73}$",
         "r": "Add $3$ to both sides.",
         "m": "A1"
        },
        {
         "h": "Method 2: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-18 \\pm \\sqrt{18^2 - 4(-3)(-20)}}{2(-3)} = \\dfrac{-18 \\pm \\sqrt{84}}{-6}$",
         "r": "Substitute. Here $324 - 240 = 84$.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -3$, $b = 18$, $c = -20$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-18 \\pm 2\\sqrt{21}}{-6} = 3 \\mp \\dfrac{\\sqrt{21}}{3}$",
         "r": "Use $\\sqrt{84} = 2\\sqrt{21}$, then divide both terms by $-6$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$\\sqrt{84} = \\sqrt4 \\cdot \\sqrt{21}$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "h": "Then"
        },
        {
         "n": "The two answers are equal: $\\sqrt{\\tfrac73} = \\sqrt{\\tfrac{21}{9}} = \\tfrac{\\sqrt{21}}{3}$."
        },
        {
         "k": "The solutions add to $6$, twice the axis value $3$."
        }
       ],
       "ans": "$x = 3 \\pm \\sqrt{\\tfrac73}$, which is $3 \\pm \\tfrac{\\sqrt{21}}{3}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A vertex with a parameter",
     "stem": "Let $f(x) = x^2 - 2px + p + 6$, where $p$ is a constant.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the vertex in terms of $p$.",
       "sol": [
        {
         "p": "Treat $p$ as a fixed number and complete the square, or use the axis of symmetry. The answer will contain $p$."
        },
        {
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$f(x) = x^2 - 2px + p^2 - p^2 + p + 6$",
         "r": "Half of $-2p$ is $-p$, and $(-p)^2 = p^2$. Add and subtract $p^2$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -2p$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$f(x) = (x - p)^2 - p^2 + p + 6$",
         "r": "Write the first three terms as a square.",
         "m": "A1"
        },
        {
         "w": "Vertex $(p, \\; -p^2 + p + 6)$",
         "r": "Read the vertex.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 1$, $h = p$, $k = -p^2 + p + 6$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "h": "Method 2: Axis of symmetry"
        },
        {
         "w": "$x = -\\dfrac{-2p}{2(1)} = p$",
         "r": "Find the axis of symmetry.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 1$, $b = -2p$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$f(p) = p^2 - 2p(p) + p + 6 = -p^2 + p + 6$",
         "r": "Substitute $x = p$ and combine $p^2 - 2p^2$.",
         "m": "A1"
        },
        {
         "w": "Vertex $(p, \\; -p^2 + p + 6)$",
         "r": "Write both coordinates.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "With $p = 1$ the function is $x^2 - 2x + 7 = (x - 1)^2 + 6$, and the formula gives $(1, 6)$."
        }
       ],
       "ans": "$(p, \\; -p^2 + p + 6)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the values of $p$ for which the vertex is on the $x$-axis.",
       "sol": [
        {
         "p": "A point is on the $x$-axis when its height is $0$. Use the $y$-coordinate found in part (a)."
        },
        {
         "h": "Method 1: Use the vertex"
        },
        {
         "w": "$-p^2 + p + 6 = 0$",
         "r": "Set the $y$-coordinate of the vertex to $0$.",
         "m": "M1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "on the $x$-axis the height is $0$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$p^2 - p - 6 = 0$, so $(p - 3)(p + 2) = 0$",
         "r": "Multiply both sides by $-1$, then factor.",
         "m": "",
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
         "w": "$p = 3$ or $p = -2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $p - 3$ and $p + 2$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 2: Discriminant"
        },
        {
         "w": "$(-2p)^2 - 4(1)(p + 6) = 0$",
         "r": "The vertex is on the $x$-axis when $f(x) = 0$ has one repeated solution.",
         "m": "M1",
         "rules": [
          [
           "Discriminant",
           "$b^2 - 4ac = 0$ gives one repeated root",
           "$a = 1$, $b = -2p$, and the constant term is $p + 6$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
        },
        {
         "w": "$4p^2 - 4p - 24 = 0$, so $p^2 - p - 6 = 0$",
         "r": "Expand, then divide by $4$.",
         "m": ""
        },
        {
         "w": "$(p - 3)(p + 2) = 0$, so $p = 3$ or $p = -2$",
         "r": "Factor and solve.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -6 7 -2 10 | fn (x-3)^2 | fd (x+2)^2 | pt 3,0 s (3, 0) | pt -2,0 s (−2, 0)]]",
         "c": "The graphs for p = 3 (solid) and p = −2 (dashed)."
        },
        {
         "k": "With $p = 3$ the function is $x^2 - 6x + 9$, and with $p = -2$ it is $x^2 + 4x + 4$. Both are perfect squares."
        }
       ],
       "ans": "$p = 3$ or $p = -2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "As $p$ changes, what is the greatest possible $y$-coordinate of the vertex?",
       "sol": [
        {
         "p": "The height of the vertex, $-p^2 + p + 6$, is itself a quadratic in $p$ that opens downward. Find its highest point."
        },
        {
         "h": "Method 1: Complete the square in $p$"
        },
        {
         "w": "$-(p^2 - p) + 6 = -\\left(p - \\tfrac12\\right)^2 + \\tfrac14 + 6$",
         "r": "Halve $-1$ and square it: $\\tfrac14$. Keep the minus sign outside.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -1$, with $p$ as the variable"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "Greatest value $\\tfrac{25}{4}$, when $p = \\tfrac12$",
         "r": "The squared term is $0$ at best, which leaves $\\tfrac14 + 6$.",
         "m": "A1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = p - \\tfrac12$, and here it is subtracted"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "h": "Method 2: Axis of symmetry"
        },
        {
         "w": "$p = -\\dfrac{1}{2(-1)} = \\tfrac12$",
         "r": "The greatest value is at the vertex of this parabola.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -1$, $b = 1$, with $p$ as the variable"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$-\\left(\\tfrac12\\right)^2 + \\tfrac12 + 6 = -\\tfrac14 + \\tfrac24 + \\tfrac{24}{4} = \\tfrac{25}{4}$",
         "r": "Substitute $p = \\tfrac12$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Nearby values give less: $p = 0$ and $p = 1$ both give a height of $6$, below $6.25$."
        }
       ],
       "ans": "$\\tfrac{25}{4}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 4,
   "title": "The quadratic formula",
   "skills": "1.04",
   "topic": "Solving quadratics",
   "uses": [
    3
   ],
   "goal": "Use the quadratic formula, and choose a sensible method for a given equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To use the quadratic formula on $3x^2 = 5 - 2x$, what are $a$, $b$ and $c$?",
     "opts": [
      {
       "t": "$a = 3$, $b = -2$, $c = 5$",
       "fb": "These are read before moving the terms. Both signs change when they cross over.",
       "ok": false,
       "y": "Read the values before moving the terms to one side."
      },
      {
       "t": "$a = 3$, $b = 5$, $c = -2$",
       "fb": "$b$ is the coefficient of $x$, not the first number on the right.",
       "ok": false,
       "y": "Gave $b$ and $c$ the values that belong to each other."
      },
      {
       "t": "$a = 3$, $b = 2$, $c = -5$",
       "fb": "In standard form the equation is $3x^2 + 2x - 5 = 0$.",
       "ok": true
      },
      {
       "t": "$a = 3$, $b = 2$, $c = 5$",
       "fb": "Moving $5$ to the left side makes it $-5$.",
       "ok": false,
       "y": "Moved $5$ across without changing its sign."
      }
     ],
     "sol": [
      {
       "p": "The formula only works when one side is $0$. Rearrange first, then read the numbers with their signs."
      },
      {
       "w": "$3x^2 = 5 - 2x$",
       "r": "The equation is not yet in standard form."
      },
      {
       "w": "$3x^2 + 2x - 5 = 0$",
       "r": "Add $2x$ to both sides and subtract $5$ from both sides."
      },
      {
       "w": "$a = 3$, $b = 2$, $c = -5$",
       "r": "Read each coefficient with its sign.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "match $3x^2 + 2x - 5$ with $ax^2 + bx + c$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "The value $x = 1$ solves both forms: $3 = 5 - 2$, and $3 + 2 - 5 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x^2 - 6x + 4 = 0$ and writes $x = \\dfrac{-6 \\pm \\sqrt{36 - 16}}{2}$. What is the mistake?",
     "opts": [
      {
       "t": "$-b$ should be $+6$",
       "fb": "Here $b = -6$, so $-b = 6$.",
       "ok": true
      },
      {
       "t": "$36 - 16$ should be $36 + 16$",
       "fb": "$4ac = 4(1)(4) = 16$, and the formula subtracts it.",
       "ok": false,
       "y": "Changed a correct subtraction into an addition."
      },
      {
       "t": "The denominator should be $1$",
       "fb": "The denominator is $2a = 2$.",
       "ok": false,
       "y": "Forgot that the denominator is $2a$, not $a$."
      },
      {
       "t": "$36$ should be $-36$",
       "fb": "$(-6)^2 = 36$.",
       "ok": false,
       "y": "Thought that squaring a negative number gives a negative one."
      }
     ],
     "sol": [
      {
       "p": "Write out the substitution with brackets and compare it piece by piece with what the student wrote."
      },
      {
       "w": "$x = \\dfrac{-(-6) \\pm \\sqrt{(-6)^2 - 4(1)(4)}}{2(1)} = \\dfrac{6 \\pm \\sqrt{20}}{2}$",
       "r": "Substitute with brackets. The opposite of $-6$ is $+6$.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -6$, $c = 4$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{6 \\pm 2\\sqrt5}{2} = 3 \\pm \\sqrt5$",
       "r": "Use $\\sqrt{20} = 2\\sqrt5$, then divide both terms by $2$.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt{20} = \\sqrt4 \\cdot \\sqrt5$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "The two correct solutions add to $6$, while the student's two would add to $-6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The solutions of a quadratic equation are $x = \\dfrac{4 \\pm \\sqrt{10}}{3}$. What is the axis of symmetry of the related parabola?",
     "opts": [
      {
       "t": "$x = \\tfrac{\\sqrt{10}}{3}$",
       "fb": "This is the distance from the axis to each solution.",
       "ok": false,
       "y": "Gave the distance from the axis instead of the axis."
      },
      {
       "t": "$x = 4$",
       "fb": "The whole numerator is divided by $3$.",
       "ok": false,
       "y": "Read the first number on top without dividing it by $3$."
      },
      {
       "t": "$x = \\tfrac43$",
       "fb": "The solutions are the same distance on each side of $\\tfrac43$.",
       "ok": true
      },
      {
       "t": "$x = -\\tfrac43$",
       "fb": "The value in front of $\\pm$ is $+\\tfrac43$.",
       "ok": false,
       "y": "Changed the sign of the value in front of $\\pm$."
      }
     ],
     "sol": [
      {
       "p": "The formula is the axis of symmetry plus or minus a distance. Split the given solutions the same way."
      },
      {
       "f": "[[plot -1 4 -5 6 | fn 3x^2-8x+2 | va 1.3333 | tag 1.3333,5 e x = 4/3 | pt 0.279,0 sw | pt 2.387,0 se]]",
       "c": "The two roots are the same distance from the line x = 4/3."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{10}}{3} = \\tfrac43 \\pm \\tfrac{\\sqrt{10}}{3}$",
       "r": "Split the fraction into two parts.",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "$p = 4$, the other term is $\\pm\\sqrt{10}$, and $r = 3$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "w": "$x = \\tfrac43$",
       "r": "Keep the part in front of $\\pm$. The solutions are the same distance on each side of it.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "it is the part of the quadratic formula in front of $\\pm$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "k": "The average of the two solutions is $\\tfrac43$, because the two root terms cancel."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation is best solved with the quadratic formula, because the other methods are awkward or do not work with whole numbers?",
     "opts": [
      {
       "t": "$5x^2 - 7x - 4 = 0$",
       "fb": "It does not factor with integers, and completing the square makes fractions.",
       "ok": true
      },
      {
       "t": "$4x^2 - 11x = 0$",
       "fb": "Take out the common factor $x$.",
       "ok": false,
       "y": "Missed that both terms contain $x$."
      },
      {
       "t": "$(x + 2)^2 = 13$",
       "fb": "Take square roots of both sides.",
       "ok": false,
       "y": "Did not see that the square is already made."
      },
      {
       "t": "$x^2 - 9x + 20 = 0$",
       "fb": "This factors quickly as $(x-4)(x-5)$.",
       "ok": false,
       "y": "Did not look for two numbers with product $20$ and sum $-9$."
      }
     ],
     "sol": [
      {
       "p": "Test each equation for a quick route: a common factor, a square already made, or whole-number factors."
      },
      {
       "w": "$(-7)^2 - 4(5)(-4) = 49 + 80 = 129$",
       "r": "Find the discriminant of $5x^2 - 7x - 4 = 0$.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 5$, $b = -7$, $c = -4$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$11^2 = 121$ and $12^2 = 144$",
       "r": "$129$ is not a perfect square, so there are no factors with whole numbers."
      },
      {
       "w": "$x = \\dfrac{7 \\pm \\sqrt{129}}{10}$",
       "r": "Using it gives the exact solutions in one step."
      },
      {
       "f": "[[plot -2 4 -8 14 | fn 5*x^2-7*x-4 | pt -0.436,0 sw −0.44 | pt 1.836,0 se 1.84 | step 1 2]]",
       "c": "The graph of $y = 5x^2 - 7x - 4$ crosses the axis between whole numbers."
      },
      {
       "k": "The other three each have a shortcut: two factors, a square root on both sides, and a common factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the formula",
     "stem": "Solve each equation. Give exact answers in simplest form.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x^2 + 5x + 2 = 0$",
       "sol": [
        {
         "p": "No whole numbers multiply to $2$ and add to $5$, so factoring fails. Use the quadratic formula or complete the square."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ with $a = 1$, $b = 5$, $c = 2$",
         "r": "Write the formula and read the coefficients.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = 5$, $c = 2$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{5^2 - 4(1)(2)}}{2(1)}$",
         "r": "Substitute the values.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{25 - 8}}{2} = \\dfrac{-5 \\pm \\sqrt{17}}{2}$",
         "r": "Work out the number under the root. $17$ has no square factor.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 + 5x + \\tfrac{25}{4} = -2 + \\tfrac{25}{4}$",
         "r": "Subtract $2$, then add $\\left(\\tfrac52\\right)^2$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 5$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$\\left(x + \\tfrac52\\right)^2 = \\tfrac{17}{4}$",
         "r": "Write the left side as a square, and use $-2 = -\\tfrac84$.",
         "m": "A1"
        },
        {
         "w": "$x = -\\tfrac52 \\pm \\tfrac{\\sqrt{17}}{2}$",
         "r": "Take both square roots, then subtract $\\tfrac52$.",
         "m": "A1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$\\sqrt{\\tfrac{17}{4}} = \\dfrac{\\sqrt{17}}{\\sqrt4}$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "h": "Then"
        },
        {
         "k": "The two solutions add to $-5$, as $x^2 + 5x + 2$ requires."
        }
       ],
       "ans": "$x = \\dfrac{-5 \\pm \\sqrt{17}}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$2x^2 - 4x - 5 = 0$",
       "sol": [
        {
         "p": "This does not factor with whole numbers either. Keep the signs of $-4$ and $-5$ with their numbers."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 4(2)(-5)}}{2(2)}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 2$, $b = -4$, $c = -5$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{4 \\pm \\sqrt{16 + 40}}{4} = \\dfrac{4 \\pm \\sqrt{56}}{4}$",
         "r": "$-4(2)(-5) = +40$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{4 \\pm 2\\sqrt{14}}{4}$",
         "r": "Take the square factor out: $\\sqrt{56} = \\sqrt4\\sqrt{14}$.",
         "m": "",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$56 = 4 \\times 14$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$x = \\dfrac{2 \\pm \\sqrt{14}}{2}$",
         "r": "Divide every term by $2$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 - 2x = \\tfrac52$",
         "r": "Add $5$ to both sides, then divide every term by $2$.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 2x + 1 = \\tfrac52 + 1$, so $(x - 1)^2 = \\tfrac72$",
         "r": "Add $(-1)^2 = 1$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -2$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$x = 1 \\pm \\sqrt{\\tfrac72} = 1 \\pm \\tfrac{\\sqrt{14}}{2}$",
         "r": "Take both square roots. Multiply top and bottom of $\\tfrac72$ by $2$ to get $\\tfrac{14}{4}$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "n": "Divide **every** term of the numerator. $\\tfrac{4 \\pm 2\\sqrt{14}}{4}$ is not $1 \\pm 2\\sqrt{14}$."
        },
        {
         "f": "[[plot -2 4 -8 8 | fn 2x^2-4x-5 | pt -0.871,0 sw −0.871 | pt 2.871,0 se 2.87]]",
         "c": ""
        },
        {
         "k": "The decimals $-0.871$ and $2.871$ multiply to $-2.5$, the same as $-5 \\div 2$."
        }
       ],
       "ans": "$x = \\dfrac{2 \\pm \\sqrt{14}}{2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Clear the fractions",
     "stem": "Solve $\\dfrac{1}{x} + \\dfrac{1}{x + 2} = 3$. Give exact answers.",
     "parts": [
      {
       "label": "",
       "marks": 5,
       "text": "",
       "sol": [
        {
         "p": "The unknown is in two denominators. Clear both at once, and the equation turns into a quadratic."
        },
        {
         "w": "$x(x + 2) \\cdot \\dfrac1x + x(x + 2) \\cdot \\dfrac{1}{x + 2} = 3x(x + 2)$",
         "r": "Multiply every term by the common denominator $x(x + 2)$.",
         "m": "M1",
         "rules": [
          [
           "Least common denominator",
           "multiply every term by the smallest number that all the denominators divide into",
           "the denominators are $x$ and $x + 2$"
          ]
         ],
         "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
        },
        {
         "w": "$(x + 2) + x = 3x^2 + 6x$",
         "r": "Cancel in each fraction, and expand the right side.",
         "m": "A1"
        },
        {
         "w": "$3x^2 + 4x - 2 = 0$",
         "r": "Subtract $2x + 2$ from both sides.",
         "m": ""
        },
        {
         "w": "$x = \\dfrac{-4 \\pm \\sqrt{4^2 - 4(3)(-2)}}{2(3)}$",
         "r": "Substitute into the quadratic formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 3$, $b = 4$, $c = -2$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-4 \\pm \\sqrt{40}}{6} = \\dfrac{-4 \\pm 2\\sqrt{10}}{6}$",
         "r": "Work out $16 + 24 = 40$, and use $\\sqrt{40} = 2\\sqrt{10}$.",
         "m": ""
        },
        {
         "w": "$x = \\dfrac{-2 \\pm \\sqrt{10}}{3}$",
         "r": "Divide every term by $2$.",
         "m": "A1"
        },
        {
         "w": "Neither value is $0$ or $-2$, so both are valid",
         "r": "Compare with the values that make a denominator $0$.",
         "m": "R1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "$x = 0$ and $x = -2$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "k": "With $x = 0.387$, $\\dfrac{1}{0.387} + \\dfrac{1}{2.387} = 3.00$ to 3 significant figures."
        }
       ],
       "ans": "$x = \\dfrac{-2 \\pm \\sqrt{10}}{3}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Sum and product",
     "stem": "The equation $ax^2 + bx + c = 0$ has the solutions $r = \\dfrac{-b + \\sqrt{b^2-4ac}}{2a}$ and $s = \\dfrac{-b - \\sqrt{b^2-4ac}}{2a}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $r + s = -\\dfrac{b}{a}$.",
       "sol": [
        {
         "p": "The two solutions differ only in the sign of the root. Adding them should make the roots cancel."
        },
        {
         "w": "$r + s = \\dfrac{-b + \\sqrt{b^2 - 4ac}}{2a} + \\dfrac{-b - \\sqrt{b^2 - 4ac}}{2a}$",
         "r": "Write the sum of the two solutions.",
         "m": "M1"
        },
        {
         "w": "$= \\dfrac{-b + \\sqrt{b^2 - 4ac} - b - \\sqrt{b^2 - 4ac}}{2a}$",
         "r": "Add the numerators over the common denominator.",
         "m": "",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "the common denominator is $2a$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "w": "$= \\dfrac{-2b}{2a}$",
         "r": "The square roots are opposites, so they cancel.",
         "m": "A1"
        },
        {
         "w": "$= -\\dfrac{b}{a}$",
         "r": "Divide the top and bottom by $2$.",
         "m": "AG"
        },
        {
         "k": "For $x^2 - 5x + 6 = 0$ the solutions $2$ and $3$ add to $5$, which is $-\\tfrac{-5}{1}$."
        }
       ],
       "ans": "$r + s = -\\dfrac{b}{a}$, as required"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $rs = \\dfrac{c}{a}$.",
       "sol": [
        {
         "p": "The two numerators have the form of a sum times a difference. That pattern removes the square roots."
        },
        {
         "h": "Method 1: Multiply the solutions"
        },
        {
         "w": "$rs = \\dfrac{\\left(-b + \\sqrt{b^2 - 4ac}\\right)\\left(-b - \\sqrt{b^2 - 4ac}\\right)}{(2a)(2a)}$",
         "r": "Multiply the numerators and the denominators.",
         "m": "M1",
         "rules": [
          [
           "Multiplying fractions",
           "$\\dfrac ab \\cdot \\dfrac cd = \\dfrac{ac}{bd}$",
           "the two solutions are the two fractions"
          ]
         ],
         "y": "Taking $\\dfrac ab$ of $\\dfrac cd$ cuts into $b$ times as many parts and keeps $a$ times as many of them."
        },
        {
         "w": "$= \\dfrac{(-b)^2 - \\left(\\sqrt{b^2 - 4ac}\\right)^2}{4a^2}$",
         "r": "Multiply the two numerators.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a$ here is $-b$, and $b$ here is $\\sqrt{b^2 - 4ac}$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$= \\dfrac{b^2 - (b^2 - 4ac)}{4a^2} = \\dfrac{4ac}{4a^2}$",
         "r": "Square each term. Keep the brackets, so that $-4ac$ becomes $+4ac$.",
         "m": "A1"
        },
        {
         "w": "$= \\dfrac{c}{a}$",
         "r": "Divide the top and bottom by $4a$.",
         "m": "AG"
        },
        {
         "h": "Method 2: Compare coefficients"
        },
        {
         "w": "$ax^2 + bx + c = a(x - r)(x - s)$",
         "r": "The quadratic has a factor for each solution.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "the zeros are $r$ and $s$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$= a\\left(x^2 - (r + s)x + rs\\right)$",
         "r": "Expand the two brackets.",
         "m": "A1"
        },
        {
         "w": "$c = a \\cdot rs$",
         "r": "Compare the constant terms on both sides.",
         "m": "A1"
        },
        {
         "w": "$rs = \\dfrac{c}{a}$",
         "r": "Divide both sides by $a$.",
         "m": "AG"
        },
        {
         "h": "Then"
        },
        {
         "k": "For $x^2 - 5x + 6 = 0$ the solutions $2$ and $3$ multiply to $6$, which is $\\tfrac61$."
        }
       ],
       "ans": "$rs = \\dfrac{c}{a}$, as required"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Without solving $3x^2 - 12x + 5 = 0$, find $\\dfrac1r + \\dfrac1s$.",
       "sol": [
        {
         "p": "\"Without solving\" points to parts (a) and (b). Rewrite the expression so that it uses only the sum and the product."
        },
        {
         "w": "$\\dfrac1r + \\dfrac1s = \\dfrac{s}{rs} + \\dfrac{r}{rs} = \\dfrac{r + s}{rs}$",
         "r": "Add the fractions over the common denominator $rs$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "the first is multiplied by $s$ and the second by $r$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$r + s = -\\dfrac{-12}{3} = 4$",
         "r": "Find the sum of the solutions.",
         "m": "",
         "rules": [
          [
           "Sum and product of solutions",
           "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
           "$a = 3$, $b = -12$"
          ]
         ],
         "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
        },
        {
         "w": "$rs = \\dfrac53$",
         "r": "Find the product of the solutions, with $c = 5$.",
         "m": ""
        },
        {
         "w": "$\\dfrac{4}{5/3} = 4 \\times \\dfrac35 = \\dfrac{12}{5}$",
         "r": "Divide the sum by the product.",
         "m": "A1",
         "rules": [
          [
           "Dividing fractions",
           "$\\dfrac ab \\div \\dfrac cd = \\dfrac ab \\cdot \\dfrac dc$",
           "divide $4$ by $\\tfrac53$"
          ]
         ],
         "y": "Dividing by $\\dfrac cd$ asks how many of them fit, which is the same as multiplying by $\\dfrac dc$."
        },
        {
         "k": "The solutions are about $0.473$ and $3.528$, and $\\tfrac{1}{0.473} + \\tfrac{1}{3.528} = 2.40$."
        }
       ],
       "ans": "$\\dfrac{12}{5}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 5,
   "title": "Quadratic inequalities",
   "skills": "1.05",
   "topic": "Inequalities and the discriminant",
   "uses": [
    2,
    4
   ],
   "goal": "Find where a quadratic is positive or negative, and write the answer as an inequality.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $y = f(x)$ is shown.\n\n[[plot -4 5 -8 6 | 1,-1,-6 | @ -2,0 3,0]]\n\nWhere is $f(x) < 0$?",
     "opts": [
      {
       "t": "$x < 0$",
       "fb": "The question asks where the output $f(x)$ is negative, not where $x$ is.",
       "ok": false,
       "y": "Looked at the sign of $x$ instead of the sign of the height."
      },
      {
       "t": "$x < 3$",
       "fb": "To the left of $x = -2$ the graph is above the axis again.",
       "ok": false,
       "y": "Used only one of the two places where the graph crosses the axis."
      },
      {
       "t": "$x < -2$ or $x > 3$",
       "fb": "There the graph is above the axis, so $f(x) > 0$.",
       "ok": false,
       "y": "Chose the parts of the graph above the axis."
      },
      {
       "t": "$-2 < x < 3$",
       "fb": "The graph is below the $x$-axis between its intercepts.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "$f(x) < 0$ is about height: find the part of the graph that is below the $x$-axis."
      },
      {
       "f": "[[plot -4 5 -8 6 | fn x^2-x-6 | under x^2-x-6 ; -2 3 | pt -2,0 sw −2 | pt 3,0 se 3]]",
       "c": "The shaded part is below the x-axis."
      },
      {
       "w": "$f(x) < 0$ means the graph is below the $x$-axis",
       "r": "Turn the inequality into a statement about height.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the graph drawn is $y = f(x)$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "The graph is below the axis between $x = -2$ and $x = 3$",
       "r": "Read the two $x$-intercepts."
      },
      {
       "w": "$-2 < x < 3$",
       "r": "At the intercepts $f(x) = 0$, which is not less than $0$, so they are left out.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "\"less than\" means $<$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "A value inside works: at $x = 0$ the graph has height $-6$, which is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p5-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to solve $x^2 > 4x + 12$?",
     "opts": [
      {
       "t": "Take the square root of both sides",
       "fb": "The right side is not a number, and roots of inequalities need care with signs.",
       "ok": false,
       "y": "Took a root of both sides, although the right side still contains $x$."
      },
      {
       "t": "Solve $x^2 = 12$",
       "fb": "The $4x$ term cannot be dropped.",
       "ok": false,
       "y": "Dropped the $4x$ term and solved a different problem."
      },
      {
       "t": "Rewrite it as $x^2 - 4x - 12 > 0$",
       "fb": "With $0$ on one side you can use roots and signs.",
       "ok": true
      },
      {
       "t": "Divide both sides by $x$",
       "fb": "$x$ could be negative, which would reverse the inequality.",
       "ok": false,
       "y": "Divided by $x$ without knowing its sign."
      }
     ],
     "sol": [
      {
       "p": "Signs are easiest to judge against $0$. Move every term to one side before doing anything else."
      },
      {
       "f": "[[plot -5 9 -18 16 | fn x^2-4x-12 | under x^2-4x-12 ; -5 -2 | under x^2-4x-12 ; 6 9 | pt -2,0 sw −2 | pt 6,0 se 6]]",
       "c": "With 0 on one side, you only need to see where the graph is above the x-axis."
      },
      {
       "w": "$x^2 - 4x - 12 > 0$",
       "r": "Subtract $4x$ and $12$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "the amount taken from both sides is $4x + 12$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$(x - 6)(x + 2) > 0$",
       "r": "Factor: $-6 \\times 2 = -12$ and $-6 + 2 = -4$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -6$, $q = 2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x < -2$ or $x > 6$",
       "r": "The parabola opens upward, so it is above the axis outside the roots.",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$a = 1$, roots $-2$ and $6$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "At $x = 7$, $49 > 40$ is true. At $x = 0$, $0 > 12$ is false."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x^2 > 25$ and writes $x > \\pm 5$. What is the correct answer?",
     "opts": [
      {
       "t": "$x > -5$",
       "fb": "Test $x = 0$: $0 > 25$ is false.",
       "ok": false,
       "y": "Turned $\\pm$ into one inequality that includes numbers near $0$."
      },
      {
       "t": "$-5 < x < 5$",
       "fb": "This solves $x^2 < 25$.",
       "ok": false,
       "y": "Chose the numbers whose squares are less than $25$."
      },
      {
       "t": "$x < -5$ or $x > 5$",
       "fb": "Large negative numbers also have a square greater than $25$.",
       "ok": true
      },
      {
       "t": "$x > 5$",
       "fb": "Test $x = -6$: $36 > 25$, so it is a solution too.",
       "ok": false,
       "y": "Kept only the positive side and lost the negative numbers."
      }
     ],
     "sol": [
      {
       "p": "Squaring hides the sign of $x$, so negative numbers can work too. Make one side $0$ and find where the graph is positive."
      },
      {
       "f": "[[nl -8 8 1 | (-oo,-5) U (5,oo)]]",
       "c": "Both parts are more than 5 away from 0."
      },
      {
       "w": "$x^2 - 25 > 0$, so $(x - 5)(x + 5) > 0$",
       "r": "Subtract $25$, then factor. The roots are $-5$ and $5$.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 5$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x < -5$ or $x > 5$",
       "r": "The graph opens upward, so it is positive outside the roots.",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$a = 1$, roots $-5$ and $5$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "Test $x = -6$, $0$ and $6$: the squares are $36$, $0$ and $36$, so only the outer two exceed $25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A quadratic $f$ has a negative leading coefficient and **no** real roots. What is the solution of $f(x) < 0$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "The graph opens downward and never touches the axis, so it is always below it.",
       "ok": true
      },
      {
       "t": "Only the $x$-value of the vertex",
       "fb": "The whole graph is below the axis, not one point.",
       "ok": false,
       "y": "Thought that only the turning point lies below the axis."
      },
      {
       "t": "It cannot be found without the equation",
       "fb": "The direction and the lack of roots are enough.",
       "ok": false,
       "y": "Looked for numbers when the shape of the graph is enough."
      },
      {
       "t": "No solution",
       "fb": "That is the solution of $f(x) > 0$.",
       "ok": false,
       "y": "Solved the opposite inequality, $f(x) > 0$."
      }
     ],
     "sol": [
      {
       "p": "No equation is given, so picture the graph. Its direction and its number of roots are enough."
      },
      {
       "f": "[[plot -4 6 -10 3 | fn -0.5(x-1)^2-1]]",
       "c": "An example. The whole graph is below the x-axis."
      },
      {
       "w": "The parabola opens downward",
       "r": "Use the sign of the leading coefficient.",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "the leading coefficient is negative"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "w": "No real roots, so it never meets the $x$-axis",
       "r": "The whole graph is on one side of the axis.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "there are no real zeros"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$f(x) < 0$ for all real $x$",
       "r": "A graph that opens downward and never meets the axis is entirely below it."
      },
      {
       "k": "An example: $-x^2 - 1$ has values $-1$, $-2$ and $-5$ at $x = 0$, $1$ and $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve and show",
     "stem": "Solve $x^2 - 2x - 15 \\le 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Give the solution as an inequality.",
       "sol": [
        {
         "p": "Find where the expression equals $0$. Those values cut the number line into parts, and the graph shows which part is not positive."
        },
        {
         "h": "Method 1: Sketch the graph"
        },
        {
         "w": "$x^2 - 2x - 15 = 0$, so $(x - 5)(x + 3) = 0$",
         "r": "Solve the equation first. The numbers $-5$ and $3$ have product $-15$ and sum $-2$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -5$, $q = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 5$ and $x = -3$",
         "r": "These are the $x$-intercepts of the graph.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x - 5$ and $x + 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$-3 \\le x \\le 5$",
         "r": "The graph opens upward, so it is on or below the axis between the intercepts.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1$, roots $-3$ and $5$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "h": "Method 2: Test each interval"
        },
        {
         "w": "$(x - 5)(x + 3) \\le 0$, with roots $-3$ and $5$",
         "r": "Factor. The roots split the number line into three intervals.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -5$, $q = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = -4$ gives $9$, $\\; x = 0$ gives $-15$, $\\; x = 6$ gives $9$",
         "r": "Substitute one value from each interval.",
         "m": "A1",
         "rules": [
          [
           "Sign between zeros",
           "a polynomial can only change sign at a zero",
           "the zeros are $-3$ and $5$"
          ]
         ],
         "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
        },
        {
         "w": "$-3 \\le x \\le 5$",
         "r": "Only the middle interval is negative. The roots are included because of $\\le$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -5 7 -18 10 | fn x^2-2x-15 | under x^2-2x-15 ; -3 5 | pt -3,0 ne −3 | pt 5,0 nw 5]]",
         "c": ""
        },
        {
         "k": "The endpoints give exactly $0$: $25 - 10 - 15 = 0$ and $9 + 6 - 15 = 0$."
        }
       ],
       "ans": "$-3 \\le x \\le 5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Show the solution on a number line.",
       "sol": [
        {
         "p": "Draw exactly what part (a) says: the two ends, and everything between them."
        },
        {
         "w": "[[nl -6 8 2 | [-3,5] ]]",
         "r": "Mark $-3$ and $5$ with closed circles, because $\\le$ includes them. Shade between them.",
         "m": "A1",
         "rules": [
          [
           "Circles on a number line",
           "$<$ and $>$: open circle; $\\le$ and $\\ge$: closed circle",
           "the sign is $\\le$, so both circles are closed"
          ]
         ],
         "y": "A closed circle marks an end value that is itself a solution."
        },
        {
         "k": "The number $0$ is shaded, and $0 - 0 - 15 \\le 0$ is true. The number $7$ is not, and $49 - 14 - 15 > 0$."
        }
       ],
       "ans": "Closed circles at $-3$ and $5$, shaded between them"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Negative leading coefficient",
     "stem": "Solve $-2x^2 + 7x + 4 < 0$.",
     "parts": [
      {
       "label": "",
       "marks": 4,
       "text": "",
       "sol": [
        {
         "p": "The $x^2$ term is negative. Either change every sign, turning the inequality round, or keep it and picture a graph that opens downward."
        },
        {
         "h": "Method 1: Make the leading coefficient positive"
        },
        {
         "w": "$2x^2 - 7x - 4 > 0$",
         "r": "Multiply every term by $-1$ and reverse the inequality sign.",
         "m": "M1",
         "rules": [
          [
           "Multiplying by a negative number",
           "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
           "the number is $-1$"
          ]
         ],
         "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
        },
        {
         "w": "$2x^2 - 8x + x - 4 > 0$",
         "r": "Split the middle term. The numbers $-8$ and $1$ have product $-8$ and sum $-7$.",
         "m": "",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 2$, $b = -7$, $c = -4$, $p = -8$, $q = 1$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$2x(x - 4) + 1(x - 4) > 0$, so $(2x + 1)(x - 4) > 0$",
         "r": "Factor each pair, then take out $x - 4$.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the common bracket is $x - 4$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "Roots $x = -\\tfrac12$ and $x = 4$",
         "r": "Solve $2x + 1 = 0$ and $x - 4 = 0$.",
         "m": "A1"
        },
        {
         "w": "$x < -\\tfrac12$ or $x > 4$",
         "r": "This parabola opens upward, so it is above the axis outside the roots.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 2$, roots $-\\tfrac12$ and $4$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "h": "Method 2: Keep the negative coefficient"
        },
        {
         "w": "$x = \\dfrac{-7 \\pm \\sqrt{7^2 - 4(-2)(4)}}{2(-2)}$",
         "r": "Solve $-2x^2 + 7x + 4 = 0$.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -2$, $b = 7$, $c = 4$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-7 \\pm \\sqrt{81}}{-4} = \\dfrac{-7 \\pm 9}{-4}$",
         "r": "Work out $49 + 32 = 81$.",
         "m": "A1"
        },
        {
         "w": "Roots $x = -\\tfrac12$ and $x = 4$",
         "r": "Divide $2$ and $-16$ by $-4$.",
         "m": "A1"
        },
        {
         "w": "$x < -\\tfrac12$ or $x > 4$",
         "r": "This parabola opens downward, so it is below the axis outside the roots.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = -2$, roots $-\\tfrac12$ and $4$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "h": "Then"
        },
        {
         "n": "Do not write $4 < x < -\\tfrac12$. No number is both greater than $4$ and less than $-\\tfrac12$."
        },
        {
         "f": "[[plot -3 6 -10 14 | fn -2x^2+7x+4 | under -2x^2+7x+4 ; -3 -0.5 | under -2x^2+7x+4 ; 4 6 | pt -0.5,0 nw −½ | pt 4,0 ne 4]]",
         "c": "The shaded parts are below the x-axis."
        },
        {
         "k": "In the original, $x = 5$ gives $-11 < 0$, true, and $x = 0$ gives $4 < 0$, false."
        }
       ],
       "ans": "$x < -\\tfrac12$ or $x > 4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two conditions",
     "stem": "A rectangle has width $x$ cm and length $x + 4$ cm. Its area is at least $45$ cm² and at most $96$ cm².\n\n[[geo auto 180 170 | poly 0,0 6,0 6,9 0,9 | side 6,0 0,0 x cm | side 6,9 6,0 x + 4 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x(x + 4) \\ge 45$ for the possible widths.",
       "sol": [
        {
         "p": "\"At least $45$\" gives an inequality in $x$. Solve it like any quadratic, then remember that a width cannot be negative."
        },
        {
         "w": "$x^2 + 4x - 45 \\ge 0$",
         "r": "Expand the left side and subtract $45$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "the sides are $x + 4$ and $x$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$(x + 9)(x - 5) \\ge 0$",
         "r": "Find two numbers with product $-45$ and sum $4$: they are $9$ and $-5$.",
         "m": "",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 9$, $q = -5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x \\le -9$ or $x \\ge 5$",
         "r": "The parabola opens upward, so it is on or above the axis outside the roots.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1$, roots $-9$ and $5$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "w": "$x \\ge 5$",
         "r": "A width is positive, so reject $x \\le -9$.",
         "m": "A1"
        },
        {
         "k": "A width of $5$ cm gives sides $5$ cm and $9$ cm, an area of exactly $45$ cm²."
        }
       ],
       "ans": "$x \\ge 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $x(x + 4) \\le 96$ for the possible widths.",
       "sol": [
        {
         "p": "This is the other limit on the same area. The inequality turns the other way, so the solutions lie between the roots."
        },
        {
         "w": "$x^2 + 4x - 96 \\le 0$, so $(x + 12)(x - 8) \\le 0$",
         "r": "Expand, subtract $96$, then factor: $12$ and $-8$ have product $-96$ and sum $4$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 12$, $q = -8$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$-12 \\le x \\le 8$",
         "r": "The parabola is on or below the axis between the roots.",
         "m": "",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = 1$, roots $-12$ and $8$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "w": "$0 < x \\le 8$",
         "r": "A width is positive, so keep only the positive values.",
         "m": "A1"
        },
        {
         "f": "[[nl 0 10 1 | x ≥ 5: [5,oo) | x ≤ 8: (0,8] | both: [5,8]]]",
         "c": "The width must satisfy both conditions."
        },
        {
         "k": "A width of $8$ cm gives sides $8$ cm and $12$ cm, an area of exactly $96$ cm²."
        }
       ],
       "ans": "$0 < x \\le 8$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find all possible **perimeters**.",
       "sol": [
        {
         "p": "Both area limits must hold, so overlap the two ranges of widths first. Then turn widths into perimeters."
        },
        {
         "w": "$5 \\le x \\le 8$",
         "r": "Both conditions must be true, so combine $x \\ge 5$ with $0 < x \\le 8$.",
         "m": "",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "this is an AND, so keep the overlap"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "w": "Perimeter $= 2x + 2(x + 4) = 4x + 8$",
         "r": "Add two widths and two lengths.",
         "m": "M1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "the sides are $x + 4$ and $x$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "w": "$4(5) + 8 = 28$ and $4(8) + 8 = 40$",
         "r": "The perimeter grows with $x$, so use the smallest and greatest widths.",
         "m": ""
        },
        {
         "w": "From $28$ cm to $40$ cm",
         "r": "State the range.",
         "m": "A1"
        },
        {
         "k": "The rectangles $5$ by $9$ and $8$ by $12$ have perimeters $28$ cm and $40$ cm."
        }
       ],
       "ans": "From $28$ cm to $40$ cm"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 6,
   "title": "The discriminant",
   "skills": "1.06",
   "topic": "Inequalities and the discriminant",
   "uses": [
    4,
    5
   ],
   "goal": "Use $b^2 - 4ac$ to count real solutions and to find unknown coefficients.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p6-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the discriminant of $2x^2 - 3x + 5 = 0$?",
     "opts": [
      {
       "t": "$-49$",
       "fb": "$(-3)^2$ is $+9$, not $-9$.",
       "ok": false,
       "y": "Squared $-3$ and kept the minus sign."
      },
      {
       "t": "$49$",
       "fb": "The formula subtracts $4ac$. This value adds it.",
       "ok": false,
       "y": "Added $4ac$ instead of taking it away."
      },
      {
       "t": "$-31$",
       "fb": "$(-3)^2 - 4(2)(5) = 9 - 40$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{-31}$",
       "fb": "The discriminant is the number under the root, without the root sign.",
       "ok": false,
       "y": "Included the square root sign from the quadratic formula."
      }
     ],
     "sol": [
      {
       "p": "The discriminant is the part of the quadratic formula under the root. Read the three coefficients with their signs."
      },
      {
       "w": "$\\Delta = (-3)^2 - 4(2)(5)$",
       "r": "Substitute into $b^2 - 4ac$.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 2$, $b = -3$, $c = 5$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$\\Delta = 9 - 40 = -31$",
       "r": "Work out the square and the product."
      },
      {
       "f": "[[plot -3 5 -2 18 | fn 2*x^2-3*x+5 | step 1 2]]",
       "c": "The discriminant is negative, and the graph never reaches the $x$-axis."
      },
      {
       "k": "The parabola $y = 2x^2 - 3x + 5$ has its lowest point above the axis, so a negative value is expected."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The parabola $y = ax^2 + bx + c$ touches the $x$-axis at exactly one point. What must be true?",
     "opts": [
      {
       "t": "$b^2 - 4ac = 1$",
       "fb": "A positive discriminant always means two intercepts.",
       "ok": false,
       "y": "Took \"exactly one\" to mean a discriminant of $1$."
      },
      {
       "t": "$c = 0$",
       "fb": "This makes the graph pass through the origin, which does not fix the number of intercepts.",
       "ok": false,
       "y": "Set the constant to zero, which only fixes where the graph meets the $y$-axis."
      },
      {
       "t": "$b^2 - 4ac > 0$",
       "fb": "Then the graph crosses the axis twice.",
       "ok": false,
       "y": "Chose the condition for two crossing points."
      },
      {
       "t": "$b^2 - 4ac = 0$",
       "fb": "The two solutions are equal, so the graph touches the axis once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Touching once means the two solutions have merged into one. Ask when the quadratic formula gives one value."
      },
      {
       "f": "[[plot -3 9 -3 8 | fn x^2 | fn (x-3)^2+2 | fn (x-6)^2-2]]",
       "c": "From left to right, the discriminant is zero, negative and positive."
      },
      {
       "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "r": "The $x$-intercepts come from the quadratic formula.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "the equation is $ax^2 + bx + c = 0$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$b^2 - 4ac = 0$ gives $x = \\dfrac{-b \\pm 0}{2a} = -\\dfrac{b}{2a}$",
       "r": "With $0$ under the root, both signs give the same value.",
       "rules": [
        [
         "Discriminant",
         "$b^2 - 4ac = 0$ gives one repeated root",
         "the graph touches the axis, so there is one repeated root"
        ]
       ],
       "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
      },
      {
       "w": "One intercept, at the vertex",
       "r": "The parabola touches the axis there and turns back."
      },
      {
       "k": "For $y = x^2 - 4x + 4$, which touches at $x = 2$, $16 - 4(1)(4) = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "For which condition does $x^2 + kx + 16 = 0$ have no real solutions?",
     "opts": [
      {
       "t": "$k^2 - 64 > 0$",
       "fb": "This gives two real solutions.",
       "ok": false,
       "y": "Chose the sign that gives two solutions."
      },
      {
       "t": "$k^2 - 16 < 0$",
       "fb": "$4ac$ is $4(1)(16) = 64$.",
       "ok": false,
       "y": "Left the $4$ out of $4ac$, or the $16$."
      },
      {
       "t": "$k - 64 < 0$",
       "fb": "The formula uses $b^2$, so $k$ is squared.",
       "ok": false,
       "y": "Forgot to square $b$."
      },
      {
       "t": "$k^2 - 64 < 0$",
       "fb": "The discriminant must be negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"No real solutions\" is a statement about the sign of the discriminant. Write it with $k$ in place."
      },
      {
       "f": "[[plot -12 6 -4 30 | fn x^2+6*x+16 | fd x^2+8*x+16 | tag 0.2,18 e k = 6 | tag -8.4,18 w k = 8 | step 2 5]]",
       "c": "With $k = 8$ the graph touches the axis. With $k = 6$ it stays above it."
      },
      {
       "w": "$k^2 - 4(1)(16) < 0$",
       "r": "Substitute into $b^2 - 4ac$ and make it negative.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = k$, $c = 16$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$k^2 - 64 < 0$",
       "r": "Multiply. This is true for $-8 < k < 8$."
      },
      {
       "k": "Take $k = 0$: $x^2 + 16 = 0$ has no real solutions, and $0 - 64 < 0$ is true."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The discriminant of a quadratic with integer coefficients is $49$. What does this tell you?",
     "opts": [
      {
       "t": "It has $49$ solutions",
       "fb": "The discriminant's sign gives the number of real solutions, which is at most two.",
       "ok": false,
       "y": "Read the value of the discriminant as a number of solutions."
      },
      {
       "t": "It has two rational solutions, so it factors with integers",
       "fb": "$\\sqrt{49} = 7$ is an integer, so the formula gives no root sign.",
       "ok": true
      },
      {
       "t": "It has one solution, $x = 7$",
       "fb": "Only a discriminant of $0$ gives one solution.",
       "ok": false,
       "y": "Confused a discriminant of $49$ with one of $0$."
      },
      {
       "t": "It has two irrational solutions",
       "fb": "The square root of $49$ is a whole number.",
       "ok": false,
       "y": "Treated a perfect square as if its root were irrational."
      }
     ],
     "sol": [
      {
       "p": "Look at what the root of the discriminant does inside the quadratic formula. Here $49$ is a perfect square."
      },
      {
       "w": "$x = \\dfrac{-b \\pm \\sqrt{49}}{2a} = \\dfrac{-b \\pm 7}{2a}$",
       "r": "Put the discriminant into the quadratic formula.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$b^2 - 4ac = 49$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$-b + 7$, $-b - 7$ and $2a$ are integers",
       "r": "The coefficients are integers, so both solutions are fractions of integers."
      },
      {
       "w": "Two different rational solutions",
       "r": "Rational solutions give factors with integer coefficients.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$49 > 0$, so there are two"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "f": "[[plot -3 5 -8 10 | fn 2*x^2-3*x-5 | dots -1,0 2.5,0 | tag 1.7,6.5 n a = 2, b = −3 | step 1 2]]",
       "c": "Let $a$ and $b$ be the first two coefficients. One example: $2x^2 - 3x - 5 = 0$ has the discriminant $49$ and two rational solutions."
      },
      {
       "k": "An example: $x^2 - 7x = 0$ has discriminant $49$, factors as $x(x - 7)$ and has two solutions."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Count the solutions",
     "stem": "Without solving, state how many real solutions each equation has.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$4x^2 - 12x + 9 = 0$",
       "sol": [
        {
         "p": "\"Without solving\" means that only the number of solutions is wanted. The sign of the discriminant gives it."
        },
        {
         "w": "$\\Delta = (-12)^2 - 4(4)(9) = 144 - 144 = 0$",
         "r": "Substitute into $b^2 - 4ac$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 4$, $b = -12$, $c = 9$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "One real solution",
         "r": "A discriminant of $0$ means one repeated solution.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 4 -2 8 | fn 4x^2-12x+9 | pt 1.5,0 s 3/2]]",
         "c": ""
        },
        {
         "k": "The expression is a square, $(2x - 3)^2$, which is $0$ only at $x = 1.5$."
        }
       ],
       "ans": "One"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$x^2 + 3x = 6$",
       "sol": [
        {
         "p": "The equation is not yet equal to $0$. Rearrange it before reading any coefficient."
        },
        {
         "w": "$x^2 + 3x - 6 = 0$",
         "r": "Subtract $6$ from both sides to get standard form.",
         "m": ""
        },
        {
         "w": "$\\Delta = 3^2 - 4(1)(-6) = 9 + 24 = 33$",
         "r": "Substitute into the discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = 3$, $c = -6$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "Two real solutions",
         "r": "The discriminant is positive.",
         "m": "A1"
        },
        {
         "n": "Using $c = 6$ gives $-15$ and the wrong conclusion. Always write the equation as $\\ldots = 0$ first."
        },
        {
         "f": "[[plot -6 3 -9 8 | fn x^2+3x-6 | pt -4.372,0 sw | pt 1.372,0 se]]",
         "c": ""
        },
        {
         "k": "The expression is $-6$ at $x = 0$ and $4$ at $x = 2$, so it has a root between them, and another on the negative side."
        }
       ],
       "ans": "Two"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the parameter",
     "stem": "The equation $kx^2 - 6x + (k + 8) = 0$ has exactly one real solution, and $k \\ne 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the possible values of $k$.",
       "sol": [
        {
         "p": "\"Exactly one real solution\" means that the discriminant is $0$. That gives a new equation in $k$."
        },
        {
         "w": "$\\Delta = 0$",
         "r": "One solution means a discriminant of $0$.",
         "m": "",
         "rules": [
          [
           "Discriminant",
           "$b^2 - 4ac = 0$ gives one repeated root",
           "$a = k$, $b = -6$, $c = k + 8$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
        },
        {
         "w": "$(-6)^2 - 4(k)(k + 8) = 0$",
         "r": "Put the three coefficients into the discriminant.",
         "m": "M1"
        },
        {
         "w": "$36 - 4k^2 - 32k = 0$",
         "r": "Expand $-4k(k + 8)$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-4k$ multiplies both $k$ and $8$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$k^2 + 8k - 9 = 0$",
         "r": "Divide every term by $-4$ and put the terms in order.",
         "m": ""
        },
        {
         "w": "$(k + 9)(k - 1) = 0$",
         "r": "The numbers $9$ and $-1$ have product $-9$ and sum $8$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 9$, $q = -1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$k = -9$ or $k = 1$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $k + 9$ and $k - 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "With $k = -9$ the equation is $-9x^2 - 6x - 1 = 0$, which is $-(3x + 1)^2 = 0$."
        }
       ],
       "ans": "$k = -9$ or $k = 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve the equation for the positive value of $k$.",
       "sol": [
        {
         "p": "\"The positive value\" picks one of the two answers from part (a). Put it back into the equation."
        },
        {
         "w": "$(1)x^2 - 6x + (1 + 8) = 0$, so $x^2 - 6x + 9 = 0$",
         "r": "Substitute $k = 1$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)^2 = 0$",
         "r": "Write it as a square, as expected for one solution.",
         "m": "",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 3$, with the minus sign"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x = 3$",
         "r": "Take the square root of both sides, then add $3$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -2 10 | fn x^2-6x+9 | pt 3,0 s 3]]",
         "c": "For k = 1 the graph touches the x-axis once."
        },
        {
         "k": "At $x = 3$ the three terms are $9$, $-18$ and $9$, and they cancel."
        }
       ],
       "ans": "$x = 3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A line and a parabola",
     "stem": "The line $y = mx - 5$ and the parabola $y = x^2 - 2x + 4$ are drawn on the same axes.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that they meet where $x^2 - (m + 2)x + 9 = 0$.",
       "sol": [
        {
         "p": "At a meeting point the line and the parabola have the same height, so set the two expressions equal."
        },
        {
         "w": "$x^2 - 2x + 4 = mx - 5$",
         "r": "At a meeting point the $y$-values are equal.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = x^2 - 2x + 4$, $g(x) = mx - 5$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x^2 - 2x - mx + 4 + 5 = 0$",
         "r": "Subtract $mx$ from both sides and add $5$ to both sides.",
         "m": "A1"
        },
        {
         "w": "$x^2 - (m + 2)x + 9 = 0$",
         "r": "Take $-x$ out of the two middle terms: $-2x - mx = -(m + 2)x$.",
         "m": "AG"
        },
        {
         "k": "Put $m = 4$ and $x = 3$ into both graphs: $9 - 6 + 4 = 7$ and $12 - 5 = 7$."
        }
       ],
       "ans": "$x^2 - (m + 2)x + 9 = 0$, as required"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the values of $m$ for which the line touches the parabola once.",
       "sol": [
        {
         "p": "Touching once means that the equation in part (a) has exactly one solution. Use its discriminant."
        },
        {
         "w": "$\\Delta = \\big(-(m + 2)\\big)^2 - 4(1)(9) = 0$",
         "r": "Set the discriminant of that equation to $0$.",
         "m": "M1",
         "rules": [
          [
           "Discriminant",
           "$b^2 - 4ac = 0$ gives one repeated root",
           "$a = 1$, $b = -(m + 2)$, $c = 9$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
        },
        {
         "w": "$(m + 2)^2 = 36$",
         "r": "Add $36$ to both sides.",
         "m": "A1"
        },
        {
         "w": "$m + 2 = \\pm 6$",
         "r": "Take both square roots.",
         "m": "",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$x$ is $m + 2$ here, and $a = 36$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$m = 4$ or $m = -8$",
         "r": "Subtract $2$: $6 - 2 = 4$ and $-6 - 2 = -8$.",
         "m": "A1"
        },
        {
         "k": "Each value of $m$ turns the equation into a perfect square, $(x - 3)^2 = 0$ or $(x + 3)^2 = 0$."
        }
       ],
       "ans": "$m = 4$ or $m = -8$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $m$ do they not meet?",
       "sol": [
        {
         "p": "Not meeting means no real solutions, so the same discriminant must now be negative."
        },
        {
         "w": "$(m + 2)^2 - 36 < 0$",
         "r": "No real solutions means a negative discriminant.",
         "m": "M1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = 1$, $b = -(m + 2)$, $c = 9$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$-6 < m + 2 < 6$",
         "r": "A square is less than $36$ when the number is between $-6$ and $6$.",
         "m": "",
         "rules": [
          [
           "Absolute value inside a bound",
           "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
           "$A = m + 2$, $k = 6$"
          ]
         ],
         "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
        },
        {
         "w": "$-8 < m < 4$",
         "r": "Subtract $2$ from all three parts.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 7 -8 26 | fn x^2-2x+4 | dash 4,-5 | dash -8,-5 | pt 3,7 e m = 4 | pt -3,19 e m = −8 | pt 0,-5 e (0, −5)]]",
         "c": "Lines through (0, −5) between these two do not meet the parabola."
        },
        {
         "k": "Try $m = 0$: the line $y = -5$ stays below the parabola, whose lowest height is $3$."
        }
       ],
       "ans": "$-8 < m < 4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 7,
   "title": "Transforming quadratic functions",
   "skills": "1.11",
   "topic": "Transformations",
   "uses": [
    3
   ],
   "goal": "Describe and apply translations, reflections, stretches and shrinks to a parabola.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p7-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How is the graph of $y = (x + 5)^2 - 2$ obtained from $y = x^2$?",
     "opts": [
      {
       "t": "Shift left $5$ and down $2$",
       "fb": "The square is $0$ at $x = -5$, so the vertex moves to $(-5, -2)$.",
       "ok": true
      },
      {
       "t": "Shift left $5$ and up $2$",
       "fb": "Subtracting $2$ outside lowers every point.",
       "ok": false,
       "y": "Read the $-2$ outside as a move upward."
      },
      {
       "t": "Shift right $5$ and down $2$",
       "fb": "A plus sign inside the bracket moves the graph left.",
       "ok": false,
       "y": "Read a plus inside the bracket as a move to the right."
      },
      {
       "t": "Shift right $5$ and up $2$",
       "fb": "Both directions are reversed.",
       "ok": false,
       "y": "Reversed both directions."
      }
     ],
     "sol": [
      {
       "p": "Compare the equation with $y = x^2$. One change is inside the bracket and one is outside."
      },
      {
       "f": "[[plot -10 5 -4 9 | fd x^2 | fn (x+5)^2-2 | arr 0,0 -4.8,-1.9 | pt -5,-2 s (−5, −2)]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "$y = \\big(x - (-5)\\big)^2 + (-2)$",
       "r": "Write the equation as a shift of $f(x) = x^2$.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = -5$, $k = -2$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "Left $5$ and down $2$",
       "r": "A negative $h$ means left, and a negative $k$ means down."
      },
      {
       "k": "The vertex should be where the square is $0$: at $x = -5$ the value is $-2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The graph of $y = f(x)$ is changed to $y = f(2x)$. What happens to it?",
     "opts": [
      {
       "t": "It shifts left $2$",
       "fb": "That is $y = f(x + 2)$.",
       "ok": false,
       "y": "Read a multiplication as an addition."
      },
      {
       "t": "It shrinks horizontally by a factor of $\\tfrac12$",
       "fb": "Each output now happens at half the original $x$-value.",
       "ok": true
      },
      {
       "t": "It stretches horizontally by a factor of $2$",
       "fb": "Multiplying inside the function has the opposite effect.",
       "ok": false,
       "y": "Expected a bigger number inside to make the graph wider."
      },
      {
       "t": "It stretches vertically by a factor of $2$",
       "fb": "That is $y = 2f(x)$.",
       "ok": false,
       "y": "Confused a change to the input with a change to the output."
      }
     ],
     "sol": [
      {
       "p": "The change is inside the function, so it acts on the inputs. Ask which $x$ now gives an old output."
      },
      {
       "f": "[[plot -6 6 -5 5 | fd x^2-4 | fn (2x)^2-4]]",
       "c": "An example with f(x) = x² − 4. The solid graph y = f(2x) is half as wide."
      },
      {
       "w": "$2x$ reaches each value twice as fast",
       "r": "Each output now happens at half the old input.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "inside $f$ the number is $2$, and nothing changes outside"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "Every point moves to half its old $x$-value",
       "r": "At half the old input, the input of $f$ is what it was before, so the height is the same."
      },
      {
       "w": "A horizontal shrink by a factor of $\\tfrac12$",
       "r": "The heights stay, and every $x$-value is halved."
      },
      {
       "k": "With $f(x) = x - 4$, the zero is at $x = 4$, and $f(2x) = 2x - 4$ has its zero at $x = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p7-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which equation reflects the graph of $y = f(x)$ in the $y$-axis?",
     "opts": [
      {
       "t": "$y = -f(x)$",
       "fb": "This changes the sign of the outputs, so it reflects in the $x$-axis.",
       "ok": false,
       "y": "Changed the sign of the outputs."
      },
      {
       "t": "$y = f(x) - 1$",
       "fb": "This shifts the graph down $1$.",
       "ok": false,
       "y": "Moved the graph down instead of reflecting it."
      },
      {
       "t": "$y = f(-x)$",
       "fb": "The point $(a, b)$ moves to $(-a, b)$.",
       "ok": true
      },
      {
       "t": "$y = -f(-x)$",
       "fb": "This reflects in both axes.",
       "ok": false,
       "y": "Reflected twice, in both axes."
      }
     ],
     "sol": [
      {
       "p": "A reflection in the $y$-axis swaps left and right. Decide which letter's sign has to change."
      },
      {
       "f": "[[plot -6 6 -2 4 | fd sqrt(x) ; 0 6 | fn sqrt(-x) ; -6 0]]",
       "c": "An example. The dashed graph is y = √x and the solid graph is y = √(−x)."
      },
      {
       "w": "$(a, b)$ moves to $(-a, b)$",
       "r": "A reflection in the $y$-axis changes the sign of $x$ and keeps $y$.",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "the mirror is the $y$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "w": "$y = f(-x)$",
       "r": "To get the output $b$ at $x = -a$, the input of $f$ must be $a$.",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "the number inside $f$ is $-1$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "n": "$y = -f(x)$ changes the sign of $y$ instead. That is a reflection in the $x$-axis."
      },
      {
       "k": "With $f(x) = x + 1$, the point $(1, 2)$ moves to $(-1, 2)$, and $f(-(-1)) = 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of $y = x^2$ is stretched vertically by a factor of $3$ and **then** shifted up $4$. What is the new equation?",
     "opts": [
      {
       "t": "$y = 3(x^2 + 4)$",
       "fb": "This shifts first, so the $4$ is stretched to $12$.",
       "ok": false,
       "y": "Shifted first, so the $4$ was stretched too."
      },
      {
       "t": "$y = 3x^2 + 4$",
       "fb": "Multiply the outputs by $3$, then add $4$.",
       "ok": true
      },
      {
       "t": "$y = 3(x + 4)^2$",
       "fb": "Adding $4$ inside the bracket shifts the graph left.",
       "ok": false,
       "y": "Put the $4$ inside the bracket, which moves the graph sideways."
      },
      {
       "t": "$y = (3x)^2 + 4$",
       "fb": "This is a horizontal shrink. It equals $9x^2 + 4$.",
       "ok": false,
       "y": "Put the $3$ inside the square."
      }
     ],
     "sol": [
      {
       "p": "The word \"then\" fixes the order. Apply one change at a time to the equation."
      },
      {
       "f": "[[plot -4 4 -1 11 | fd x^2 | fn 3x^2+4 | pt 0,4 se (0, 4)]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "$y = 3x^2$",
       "r": "Stretch first: multiply every output by $3$.",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "$a = 3$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "$y = 3x^2 + 4$",
       "r": "Then shift up: add $4$ to every output.",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$k = 4$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "n": "In the other order you would get $3(x^2 + 4) = 3x^2 + 12$, so the order matters."
      },
      {
       "k": "Follow the point $(1, 1)$: stretched to $(1, 3)$, then moved to $(1, 7)$, and $3 + 4 = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Move the vertex",
     "stem": "The graph of $f(x) = x^2$ is reflected in the $x$-axis, then shifted right $3$ and up $5$ to give $g$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the equation of $g$.",
       "sol": [
        {
         "p": "Apply the three changes to $y = x^2$ one at a time, in the order given."
        },
        {
         "w": "$y = -x^2$",
         "r": "Reflect in the $x$-axis: multiply the output by $-1$.",
         "m": "M1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$f(x) = x^2$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "$y = -(x - 3)^2$",
         "r": "Shift right $3$: replace $x$ with $x - 3$.",
         "m": "",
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
         "w": "$g(x) = -(x - 3)^2 + 5$",
         "r": "Shift up $5$: add $5$ to the output.",
         "m": "A1"
        },
        {
         "n": "The expanded form $g(x) = -x^2 + 6x - 4$ is also correct."
        },
        {
         "k": "The point $(1, 1)$ goes to $(1, -1)$, then to $(4, 4)$, and $g(4) = -1 + 5 = 4$."
        }
       ],
       "ans": "$g(x) = -(x - 3)^2 + 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the vertex of $g$ and whether it is a maximum or a minimum.",
       "sol": [
        {
         "p": "The form from part (a) shows the vertex, and its sign shows which way the parabola opens."
        },
        {
         "w": "Vertex $(3, 5)$",
         "r": "You can also move $(0, 0)$ right $3$ and up $5$.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = -1$, $h = 3$, $k = 5$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "Maximum",
         "r": "The parabola opens downward, so the vertex is the highest point.",
         "m": "A1",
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
         "f": "[[plot -4 8 -5 8 | grid | fd x^2 | fn -(x-3)^2+5 | pt 3,5 n (3, 5)]]",
         "c": "The dashed graph is f and the solid graph is g."
        },
        {
         "k": "A step to each side is lower: $g(2) = 4$ and $g(4) = 4$."
        }
       ],
       "ans": "$(3, 5)$, a maximum"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Follow a point",
     "stem": "The point $(6, -4)$ is on the graph of $y = f(x)$. Find the matching point on each graph.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$y = f(x - 2) + 1$",
       "sol": [
        {
         "p": "Work out which input makes $f$ receive $6$, the only input you know. Then change the output."
        },
        {
         "w": "$x = 6 + 2 = 8$, and $y = -4 + 1 = -3$",
         "r": "$f(x - 2)$ shifts right $2$, and $+1$ shifts up $1$.",
         "m": "",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$h = 2$, $k = 1$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$(8, -3)$",
         "r": "Write the new point.",
         "m": "A1"
        },
        {
         "k": "At $x = 8$ the new function is $f(6) + 1 = -4 + 1 = -3$."
        }
       ],
       "ans": "$(8, -3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$y = -3f(x)$",
       "sol": [
        {
         "p": "The $-3$ is outside $f$, so it changes only the height of the point."
        },
        {
         "w": "$x = 6$ is unchanged",
         "r": "The multiplication acts on the output alone.",
         "m": "M1"
        },
        {
         "w": "$y = -3f(6) = -3(-4) = 12$, so the point is $(6, 12)$",
         "r": "Multiply the $y$-coordinate by $-3$.",
         "m": "A1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "the number outside $f$ is $-3$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "k": "The height was below the axis and the factor is negative, so it should now be above, three times as far."
        }
       ],
       "ans": "$(6, 12)$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$y = 2f(3x) - 5$",
       "sol": [
        {
         "p": "The point tells you only $f(6) = -4$. So first choose $x$ to make the input of $f$ equal to $6$."
        },
        {
         "w": "$3x = 6$",
         "r": "Make the input of $f$ equal to $6$.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "inside $f$ the number is $3$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "$x = 2$",
         "r": "Divide both sides by $3$.",
         "m": "A1"
        },
        {
         "w": "$y = 2f(3 \\times 2) - 5 = 2f(6) - 5$",
         "r": "Substitute $x = 2$ into the new function.",
         "m": ""
        },
        {
         "w": "$y = 2(-4) - 5 = -8 - 5 = -13$, so the point is $(2, -13)$",
         "r": "Use $f(6) = -4$. Multiply before you subtract.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "$2 \\times (-4)$ comes before taking away $5$"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "n": "The $x$-coordinate is divided by $3$, not multiplied by $3$."
        },
        {
         "f": "[[plot -1 10 -15 14 | pt 6,-4 s (6, −4) | pt 8,-3 ne a | pt 6,12 ne b | pt 2,-13 e c | arr 6,-4 7.8,-3.1 | arr 6,-4 6,11.3 | arr 6,-4 2.2,-12.6]]",
         "c": "The point (6, −4) and its image in each part."
        },
        {
         "k": "Undo the changes: $(-13 + 5) \\div 2 = -4$, and $3 \\times 2 = 6$, the original point."
        }
       ],
       "ans": "$(2, -13)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Work backward",
     "stem": "The function $f(x) = 2x^2 - 12x + 11$ is given.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $f(x)$ in vertex form.",
       "sol": [
        {
         "p": "Vertex form has $x$ inside one square. The $2$ in front must come out of the $x$-terms first."
        },
        {
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$f(x) = 2(x^2 - 6x) + 11$",
         "r": "Take $2$ out of the first two terms.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read from right to left, with $2$ outside"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$f(x) = 2(x^2 - 6x + 9 - 9) + 11$",
         "r": "Halve $-6$ and square it: $(-3)^2 = 9$. Add and subtract $9$ inside the bracket.",
         "m": "",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$f(x) = 2(x - 3)^2 - 18 + 11$",
         "r": "Move $-9$ out of the bracket. It is multiplied by $2$.",
         "m": "A1"
        },
        {
         "w": "$f(x) = 2(x - 3)^2 - 7$",
         "r": "Combine $-18 + 11$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$h = -\\dfrac{-12}{2(2)} = 3$",
         "r": "Find the axis of symmetry.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = 2$, $b = -12$, and $h$ is its $x$-value"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$k = f(3) = 2(3)^2 - 12(3) + 11 = 18 - 36 + 11 = -7$",
         "r": "Substitute $x = 3$ to find $k$.",
         "m": "A1"
        },
        {
         "w": "$f(x) = 2(x - 3)^2 - 7$",
         "r": "Put the values into the form.",
         "m": "A1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 2$, $h = 3$, $k = -7$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "h": "Then"
        },
        {
         "k": "At $x = 0$ the new form gives $2(9) - 7 = 11$, the constant term of the original."
        }
       ],
       "ans": "$f(x) = 2(x - 3)^2 - 7$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Describe, in order, transformations that change $y = x^2$ into $y = f(x)$.",
       "sol": [
        {
         "p": "Each number in the vertex form is one change to $y = x^2$. Deal with the multiplication before the shift down."
        },
        {
         "w": "Vertical stretch by a factor of $2$: $\\; y = 2x^2$",
         "r": "The $2$ multiplies the output.",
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
         "w": "Shift right $3$: $\\; y = 2(x - 3)^2$",
         "r": "Replace $x$ with $x - 3$.",
         "m": "A1",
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
         "w": "Shift down $7$: $\\; y = 2(x - 3)^2 - 7$",
         "r": "Subtract $7$ from the output.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$k = -7$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "n": "The shift down must come after the stretch. Otherwise the $7$ would be doubled too."
        },
        {
         "f": "[[plot -3 7 -9 11 | fd x^2 | fn 2(x-3)^2-7 | pt 0,0 sw | pt 3,-7 s (3, −7)]]",
         "c": "The dashed graph is y = x²."
        },
        {
         "k": "The point $(1, 1)$ goes to $(1, 2)$, then $(4, 2)$, then $(4, -5)$, and $f(4) = -5$."
        }
       ],
       "ans": "Vertical stretch by $2$, then right $3$ and down $7$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The graph of $f$ is shrunk horizontally by a factor of $\\tfrac12$ to give $h$. Find the vertex of $h$.",
       "sol": [
        {
         "p": "A horizontal shrink changes only $x$-values. Either move the vertex, or rewrite the equation."
        },
        {
         "h": "Method 1: Move the vertex"
        },
        {
         "w": "The vertex of $f$ is $(3, -7)$",
         "r": "Use the vertex form from part (a).",
         "m": "",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$a = 2$, $h = 3$, $k = -7$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$\\left(\\tfrac12 \\times 3, \\; -7\\right)$",
         "r": "Multiply the $x$-coordinate by $\\tfrac12$ and keep $y$.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "inside the function the number is $2$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "$\\left(\\tfrac32, -7\\right)$",
         "r": "Write the coordinates.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the new equation"
        },
        {
         "w": "$f(2x) = 2(2x - 3)^2 - 7$",
         "r": "Replace $x$ with $2x$.",
         "m": "M1",
         "rules": [
          [
           "Transformations",
           "$y = a\\,f(b(x - h)) + k$",
           "inside the function the number is $2$"
          ]
         ],
         "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
        },
        {
         "w": "$2x - 3 = 0$ gives $x = \\tfrac32$, so the vertex is $\\left(\\tfrac32, -7\\right)$",
         "r": "The square is $0$ at the vertex.",
         "m": "A1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = 2x - 3$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -2 7 -9 11 | fd 2(x-3)^2-7 | fn 2(2x-3)^2-7 | pt 1.5,-7 s (3/2, −7)]]",
         "c": "The dashed graph is f and the solid graph is h."
        },
        {
         "k": "At $x = \\tfrac32$ the value is $f(3) = -7$, the old lowest value."
        }
       ],
       "ans": "$\\left(\\tfrac32, -7\\right)$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 8,
   "title": "Greatest distance between two graphs",
   "skills": "1.07",
   "topic": "Optimization and modeling",
   "uses": [
    1,
    3
   ],
   "goal": "Write the vertical distance between two graphs as a function, then find its greatest value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "The functions $f$ and $g$ are defined for $0 \\le x \\le 4$, and the graph of $f$ is above the graph of $g$. Which expression is the vertical distance between them?\n\n[[plot -1 5 -2 9 | fn -0.5x^2+2x+5 ; 0 4 | fn 0.4x^2-1.4x+2 ; 0 4 | dots 0,5 4,5 0,2 4,2.8 | seg 2.6,6.82 2.6,1.064 cc | tag 2.6,3.942 e d | tag 1,6.5 nw f | tag 0.5,1.4 s g]]",
     "opts": [
      {
       "t": "$g(x) - f(x)$",
       "fb": "This is negative on the interval, and a distance is not negative.",
       "ok": false,
       "y": "Subtracted in the wrong order, which gives a negative value."
      },
      {
       "t": "$f(x) + g(x)$",
       "fb": "Adding heights does not measure the gap between them.",
       "ok": false,
       "y": "Added the two heights instead of finding the gap."
      },
      {
       "t": "$f(4) - f(0)$",
       "fb": "This compares two points on the same graph.",
       "ok": false,
       "y": "Compared two points of one graph, not the two graphs."
      },
      {
       "t": "$f(x) - g(x)$",
       "fb": "Subtract the lower height from the upper height.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A distance between two graphs is measured straight up and down. Decide which height is the larger one."
      },
      {
       "w": "$d(x) = f(x) - g(x)$",
       "r": "Subtract the lower height from the upper height at the same $x$.",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "the upper graph is $f$ and the lower one is $g$"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "k": "In the picture at $x = 0$ the heights are $5$ and $2$, and $5 - 2 = 3$ is positive."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Two parabolas meet at $x = 1$ and $x = 7$, and the distance between them is a quadratic function of $x$. Where is the vertical distance greatest on $1 \\le x \\le 7$?",
     "opts": [
      {
       "t": "$x = 4$",
       "fb": "The distance is $0$ at both ends, so its vertex is halfway between them.",
       "ok": true
      },
      {
       "t": "At the vertex of the upper parabola",
       "fb": "The lower graph is changing too, so the gap can be greatest somewhere else.",
       "ok": false,
       "y": "Looked at one graph only instead of the gap."
      },
      {
       "t": "$x = 3$",
       "fb": "That is half of the width $6$. Start from $x = 1$ and add $3$.",
       "ok": false,
       "y": "Took half of the width without adding it to where the interval starts."
      },
      {
       "t": "$x = 7$",
       "fb": "The graphs meet there, so the distance is $0$.",
       "ok": false,
       "y": "Chose an end, where the two graphs meet."
      }
     ],
     "sol": [
      {
       "p": "The graphs meet at both ends, so the distance is $0$ there. A quadratic is symmetric about the point halfway between its zeros."
      },
      {
       "f": "[[plot -1 9 -3 14 | fn -0.4(x-4)^2+11 ; 1 7 | fn 0.5(x-4)^2+2.9 ; 1 7 | seg 4,11 4,2.9 cc | tag 4,6.95 e d | pt 1,7.4 w 1 | pt 7,7.4 e 7]]",
       "c": "An example. The greatest distance is halfway between the two meeting points."
      },
      {
       "w": "$d(1) = 0$ and $d(7) = 0$",
       "r": "Let $d$ be the distance, written $d(x)$. The graphs meet at these points, so these are its roots.",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "it is $0$ where the graphs meet"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "$x = \\dfrac{1 + 7}{2} = 4$",
       "r": "The greatest value is at the vertex, halfway between the roots.",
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
       "k": "With $d(x) = (x - 1)(7 - x)$, the values at $3$, $4$ and $5$ are $8$, $9$ and $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = 10 - x^2$ and $g(x) = x^2 - 4x$. Which is the distance $d(x) = f(x) - g(x)$?",
     "opts": [
      {
       "t": "$-2x^2 - 4x + 10$",
       "fb": "Change the sign of every term of $g$.",
       "ok": false,
       "y": "Kept the minus sign on $4x$ after subtracting."
      },
      {
       "t": "$-4x + 10$",
       "fb": "$-x^2 - x^2 = -2x^2$, so the squares do not cancel.",
       "ok": false,
       "y": "Lost the sign change on the $x^2$ term, so the squares cancelled."
      },
      {
       "t": "$-2x^2 + 4x + 10$",
       "fb": "Subtracting $-4x$ gives $+4x$.",
       "ok": true
      },
      {
       "t": "$2x^2 - 4x - 10$",
       "fb": "This is $g(x) - f(x)$.",
       "ok": false,
       "y": "Subtracted in the other order."
      }
     ],
     "sol": [
      {
       "p": "Subtract the whole of $g$. Brackets make sure that the minus sign reaches both of its terms."
      },
      {
       "f": "[[plot -3 5 -6 12 | fn 10-x^2 ; -1.45 3.45 | fd x^2-4*x ; -1.45 3.45 | seg 1,9 1,-3 cc | tag 1,4.5 e d(x) | tag -0.8,9.4 nw f | tag 2.6,-3.6 s g]]",
       "c": "The distance is measured from the lower graph up to the upper one."
      },
      {
       "w": "$d(x) = (10 - x^2) - (x^2 - 4x)$",
       "r": "Write each function in brackets."
      },
      {
       "w": "$d(x) = 10 - x^2 - x^2 + 4x$",
       "r": "The minus sign changes both signs inside the second bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the bracket is multiplied by $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$d(x) = -2x^2 + 4x + 10$",
       "r": "Combine like terms.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$p = -1$ and $q = -1$, with $x^2$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 1$: $f(1) - g(1) = 9 - (-3) = 12$, and $-2 + 4 + 10 = 12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The vertical distance between two graphs is $d(x) = -x^2 + 10x - 16$ for $2 \\le x \\le 4$. Where is it greatest?",
     "hint": "sketch",
     "opts": [
      {
       "t": "At $x = 3$",
       "fb": "This is the middle of the domain, not the vertex.",
       "ok": false,
       "y": "Took the middle of the domain as the answer."
      },
      {
       "t": "At $x = 4$",
       "fb": "The vertex is at $x = 5$, which is outside the domain. The distance is still increasing up to $x = 4$.",
       "ok": true
      },
      {
       "t": "At $x = 5$",
       "fb": "This is the vertex, but it is not in the domain $2 \\le x \\le 4$.",
       "ok": false,
       "y": "Used the vertex although it is outside the domain."
      },
      {
       "t": "At $x = 2$",
       "fb": "$d(2) = 0$.",
       "ok": false,
       "y": "Chose the end where the distance is $0$."
      }
     ],
     "sol": [
      {
       "p": "Find the vertex, then check whether it is inside the domain. If it is not, look at the two ends."
      },
      {
       "f": "[[plot 0 9 0 11 | fd -x^2+10x-16 ; 2 8 | fn -x^2+10x-16 ; 2 4 | pt 4,8 nw (4, 8) | pt 5,9 n (5, 9) | xl x | yl d(x)]]",
       "c": "The solid part is the allowed domain. The vertex at x = 5 is outside it."
      },
      {
       "w": "$x = -\\dfrac{10}{2(-1)} = 5$",
       "r": "Find the vertex. It is outside $2 \\le x \\le 4$.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -1$, $b = 10$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$d(2) = -4 + 20 - 16 = 0$ and $d(4) = -16 + 40 - 16 = 8$",
       "r": "The greatest value must then be at an end, so find both."
      },
      {
       "w": "$x = 4$",
       "r": "The distance increases all the way to $x = 4$.",
       "rules": [
        [
         "Increasing and decreasing",
         "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
         "it rises up to the vertex at $x = 5$"
        ]
       ],
       "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
      },
      {
       "k": "A point between gives less: $d(3) = 5$, below $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A line above a parabola",
     "stem": "Let $f(x) = x + 6$ and $g(x) = x^2$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-values where the graphs meet.",
       "sol": [
        {
         "p": "The graphs meet where both functions give the same height, so set them equal."
        },
        {
         "h": "Method 1: Factor"
        },
        {
         "w": "$x^2 = x + 6$, so $x^2 - x - 6 = 0$",
         "r": "Move every term to one side.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = x + 6$, $g(x) = x^2$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$(x - 3)(x + 2) = 0$",
         "r": "The numbers $-3$ and $2$ have product $-6$ and sum $-1$.",
         "m": "",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -3$, $q = 2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = -2$ and $x = 3$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x - 3$ and $x + 2$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y_1 = x + 6$ and $y_2 = x^2$",
         "r": "Graph both functions.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = x + 6$, $g(x) = x^2$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = -2$ and $x = 3$",
         "r": "Use G-Solv, then INTSECT, for each point.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Both graphs give $4$ at $x = -2$ and $9$ at $x = 3$."
        }
       ],
       "ans": "$x = -2$ and $x = 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest vertical distance between the graphs for $-2 \\le x \\le 3$.",
       "sol": [
        {
         "p": "Write the gap as one function, upper minus lower. Its greatest value is at the vertex of a parabola that opens downward."
        },
        {
         "f": "[[plot -4 5 -1 12 | fn x+6 ; -2 3 | fn x^2 ; -2 3 | seg 1.5,7.5 1.5,2.25 cc | tag 1.5,4.7 e d(x) | pt -2,4 nw (−2, 4) | pt 3,9 se (3, 9)]]",
         "c": "The distance is measured straight up, from the parabola to the line."
        },
        {
         "w": "$d(x) = x + 6 - x^2$",
         "r": "Let $d$ be the gap, written $d(x)$. The line is above here: at $x = 0$ the heights are $6$ and $0$.",
         "m": "M1",
         "rules": [
          [
           "Vertical distance",
           "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
           "upper $x + 6$, lower $x^2$"
          ]
         ],
         "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
        },
        {
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$x = -\\dfrac{1}{2(-1)} = 0.5$",
         "r": "Find the vertex. It is inside the domain.",
         "m": "A1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -1$, $b = 1$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$d(0.5) = 0.5 + 6 - 0.5^2 = 6.25$",
         "r": "Substitute to find the greatest distance.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$d(x) = -(x^2 - x) + 6 = -\\left(x - \\tfrac12\\right)^2 + \\tfrac14 + 6$",
         "r": "Take out $-1$, then halve $-1$ and square it: $\\tfrac14$.",
         "m": "A1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -1$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "Greatest distance $6.25$, at $x = 0.5$",
         "r": "The squared term is $0$ at best.",
         "m": "A1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = x - \\tfrac12$, and here it is subtracted"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "h": "Method 3: Graphing calculator"
        },
        {
         "w": "Maximum at $x = 0.5$",
         "r": "Graph $y = x + 6 - x^2$ and use G-Solv, then MAX.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so look for the maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Greatest distance $6.25$",
         "r": "Read the $y$-coordinate.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "n": "The question asks for the distance, $6.25$, not the value of $x$."
        },
        {
         "k": "Nearby gaps are smaller: $d(0) = 6$ and $d(1) = 6$."
        }
       ],
       "ans": "$6.25$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two parabolas",
     "stem": "Let $f(x) = -x^2 + 6x + 1$ and $g(x) = x^2 - 4x + 9$.",
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-values where the graphs meet.",
       "sol": [
        {
         "p": "The graphs meet where the two functions are equal. Set them equal and simplify before factoring."
        },
        {
         "h": "Method 1: Factor"
        },
        {
         "w": "$-x^2 + 6x + 1 = x^2 - 4x + 9$",
         "r": "Set $f(x) = g(x)$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = -x^2 + 6x + 1$, $g(x) = x^2 - 4x + 9$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$-2x^2 + 10x - 8 = 0$",
         "r": "Move every term to the left side.",
         "m": ""
        },
        {
         "w": "$x^2 - 5x + 4 = 0$, so $(x - 1)(x - 4) = 0$",
         "r": "Divide by $-2$, then factor.",
         "m": "",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -1$, $q = -4$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 1$ and $x = 4$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x - 1$ and $x - 4$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y_1 = -x^2 + 6x + 1$ and $y_2 = x^2 - 4x + 9$",
         "r": "Graph both functions.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = -x^2 + 6x + 1$, $g(x) = x^2 - 4x + 9$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$x = 1$ and $x = 4$",
         "r": "Use G-Solv, then INTSECT, for each point.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Both functions give $6$ at $x = 1$ and $9$ at $x = 4$."
        }
       ],
       "ans": "$x = 1$ and $x = 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest vertical distance between the graphs for $1 \\le x \\le 4$.",
       "sol": [
        {
         "p": "First find which graph is on top. Then subtract to get one quadratic, and find its highest point."
        },
        {
         "w": "$f(2) = 9$ and $g(2) = 5$",
         "r": "Test a value between $1$ and $4$. Here $f$ is above.",
         "m": ""
        },
        {
         "f": "[[plot -1 7 -1 13 | fn -x^2+6x+1 ; 1 4 | fn x^2-4x+9 ; 1 4 | seg 2,9 2,5 cc | tag 2,7 e d(x) | pt 1,6 w (1, 6) | pt 4,9 e (4, 9)]]",
         "c": "$f$ is above $g$ between the meeting points. The distance is measured straight up."
        },
        {
         "w": "$d(x) = (-x^2 + 6x + 1) - (x^2 - 4x + 9) = -2x^2 + 10x - 8$",
         "r": "Let $d$ be the gap, written $d(x)$. Subtract the lower function in brackets.",
         "m": "M1",
         "rules": [
          [
           "Vertical distance",
           "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
           "upper $f(x)$, lower $g(x)$"
          ]
         ],
         "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
        },
        {
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$x = -\\dfrac{10}{2(-2)} = 2.5$",
         "r": "Find the vertex. It is halfway between $1$ and $4$.",
         "m": "A1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$, $b = 10$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$d(2.5) = -2(6.25) + 25 - 8 = 4.5$",
         "r": "Substitute $x = 2.5$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "Maximum at $x = 2.5$",
         "r": "Graph $y = -2x^2 + 10x - 8$ and use G-Solv, then MAX.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so look for the maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Greatest distance $4.5$",
         "r": "Read the $y$-coordinate.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The gap at $x = 2$ and at $x = 3$ is $4$, a little less than $4.5$."
        }
       ],
       "ans": "$4.5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A restricted domain",
     "stem": "A road follows $y = 0.1x^2$ and a cable above it follows $y = 0.02x^2 + 0.4x + 6$, where $x$ and $y$ are in meters and $0 \\le x \\le 10$.\n\n[[plot 0 11 0 14 | fn 0.02x^2+0.4x+6 ; 0 10 | fn 0.1x^2 ; 0 10 | seg 4,7.92 4,1.6 cc | tag 4,4.76 e d(x) | tag 8,10.5 nw cable | tag 8,6.4 se road | xl x (m) | yl height y (m)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the vertical distance $d(x)$ from the road to the cable.",
       "sol": [
        {
         "p": "The distance is measured straight up, from the lower curve to the higher one. The cable is the higher one."
        },
        {
         "w": "$d(x) = (0.02x^2 + 0.4x + 6) - 0.1x^2$",
         "r": "Subtract the road from the cable.",
         "m": "M1",
         "rules": [
          [
           "Vertical distance",
           "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
           "the cable is above the road"
          ]
         ],
         "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
        },
        {
         "w": "$d(x) = -0.08x^2 + 0.4x + 6$",
         "r": "Combine $0.02x^2 - 0.1x^2$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$p = 0.02$ and $q = -0.1$, with $x^2$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 0$ the road is at $0$ m and the cable at $6$ m, and $d(0) = 6$."
        }
       ],
       "ans": "$d(x) = -0.08x^2 + 0.4x + 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the greatest distance.",
       "sol": [
        {
         "p": "The distance is a parabola that opens downward, so its greatest value is at the vertex, if that lies in $0 \\le x \\le 10$."
        },
        {
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$x = -\\dfrac{0.4}{2(-0.08)} = 2.5$",
         "r": "Find the vertex. It is inside $0 \\le x \\le 10$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -0.08$, $b = 0.4$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$d(2.5) = -0.08(6.25) + 0.4(2.5) + 6 = -0.5 + 1 + 6 = 6.5$ m",
         "r": "Substitute $x = 2.5$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = -0.08x^2 + 0.4x + 6$ for $0 \\le x \\le 10$",
         "r": "Graph the distance function and use G-Solv, then MAX.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so look for the maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "$6.5$ m",
         "r": "Read the $y$-coordinate of the maximum $(2.5, 6.5)$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The distance is less at both ends: $d(0) = 6$ and $d(10) = 2$."
        }
       ],
       "ans": "$6.5$ m"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A truck is $4$ m high. For what values of $x$ is there **not** enough space under the cable?",
       "sol": [
        {
         "p": "The truck fits only where the gap is at least its height. So solve \"gap less than $4$\", inside the road's domain."
        },
        {
         "w": "$-0.08x^2 + 0.4x + 6 < 4$",
         "r": "Not enough space means a distance below $4$ m.",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"less than\" means $<$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$-0.08x^2 + 0.4x + 2 = 0$",
         "r": "Find where the distance is exactly $4$: subtract $4$ from both sides.",
         "m": ""
        },
        {
         "w": "$x = \\dfrac{-0.4 \\pm \\sqrt{0.4^2 - 4(-0.08)(2)}}{2(-0.08)} = \\dfrac{-0.4 \\pm \\sqrt{0.8}}{-0.16}$",
         "r": "Substitute into the formula.",
         "m": "",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -0.08$, $b = 0.4$, $c = 2$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = 8.09$ $(8.09016\\ldots)$ or $x = -3.09$",
         "r": "Reject the negative value, because $0 \\le x \\le 10$.",
         "m": "A1"
        },
        {
         "w": "$8.09 < x \\le 10$",
         "r": "The distance is below $4$ m after this point, up to the end of the road.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "$a = -0.08$, so it is negative outside its roots"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$x = 8.09$ $(8.09016\\ldots)$",
         "r": "Graph $y_1 = d(x)$ and $y_2 = 4$, and use G-Solv, then INTSECT.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$f(x) = d(x)$, $g(x) = 4$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$8.09 < x \\le 10$",
         "r": "The graph of $d$ is below the line $y = 4$ to the right of this point.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot 0 11 0 8 | fd -0.08x^2+0.4x+6 ; 0 10 | fn -0.08x^2+0.4x+6 ; 8.09 10 | ha 4 | pt 2.5,6.5 n (2.5, 6.5) | pt 8.09,4 ne x = 8.09 | xl x (m) | yl gap d (m)]]",
         "c": "The solid part of the graph is below 4 m."
        },
        {
         "k": "At the end of the road $d(10) = 2$ m, too low for the truck, while $d(8) = 4.08$ m is just enough."
        }
       ],
       "ans": "$8.09 < x \\le 10$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 9,
   "title": "Greatest area under a curve",
   "skills": "1.08",
   "topic": "Optimization and modeling",
   "uses": [
    1,
    8
   ],
   "goal": "Write the area of a shape under a graph in terms of $x$, then find its greatest value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A rectangle has two corners on the $x$-axis and two corners on $y = 9 - x^2$, as shown. The right side is at $x$.\n\n[[plot -4 4 -1 10 | -1,0,9 | box -1.5 1.5 6.75]]\n\nWhat is the width of the rectangle?",
     "opts": [
      {
       "t": "$9 - x^2$",
       "fb": "This is the height.",
       "ok": false,
       "y": "Gave the height of the rectangle."
      },
      {
       "t": "$x^2$",
       "fb": "The width is a distance along the $x$-axis: $x - (-x)$.",
       "ok": false,
       "y": "Multiplied $x$ by itself instead of doubling it."
      },
      {
       "t": "$2x$",
       "fb": "The graph is symmetric, so the rectangle goes from $-x$ to $x$.",
       "ok": true
      },
      {
       "t": "$x$",
       "fb": "This is only the distance from the $y$-axis to the right side.",
       "ok": false,
       "y": "Measured only from the $y$-axis to the right side."
      }
     ],
     "sol": [
      {
       "p": "The width is a distance along the $x$-axis. Ask where the left side of the rectangle is."
      },
      {
       "f": "[[plot -4 4 -1 10 | -1,0,9 | box -1.5 1.5 6.75 | pt -1.5,0 s −x | pt 1.5,0 s x]]",
       "c": "The curve is symmetric, so the left side is at −x."
      },
      {
       "w": "Width $= x - (-x) = 2x$",
       "r": "Subtract the left end from the right end.",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 0$, so the two ends are $-x$ and $x$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "k": "At $x = 1$ the sides are at $-1$ and $1$, which are $2$ apart."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which function gives the area of a rectangle with width $2x$ and height $9 - x^2$?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$A(x) = 18x - x^3$",
       "fb": "The $2x$ must multiply both terms.",
       "ok": false,
       "y": "Multiplied only one term of the bracket by $2x$."
      },
      {
       "t": "$A(x) = 2x + 9 - x^2$",
       "fb": "Area is a product, not a sum.",
       "ok": false,
       "y": "Added the two sides instead of multiplying them."
      },
      {
       "t": "$A(x) = 9x - x^3$",
       "fb": "This uses half of the width.",
       "ok": false,
       "y": "Used only half of the width."
      },
      {
       "t": "$A(x) = 18x - 2x^3$",
       "fb": "Multiply the width by the height.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Area is width times height, and both are already written in terms of $x$."
      },
      {
       "f": "[[plot -4 4 -1 10 | -1,0,9 | box -1.5 1.5 6.75 | pt 1.5,6.75 ne (x, 9 − x²)]]",
       "c": "The width is 2x and the height is 9 − x²."
      },
      {
       "w": "$A(x) = 2x(9 - x^2)$",
       "r": "Multiply the width $2x$ by the height $9 - x^2$.",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 2x$, $w = 9 - x^2$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$A(x) = 18x - 2x^3$",
       "r": "Multiply $2x$ by each term.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2x$ multiplies both $9$ and $-x^2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$ the rectangle is $2$ by $8$, area $16$, and $18 - 2 = 16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A rectangle has two corners on the $x$-axis and two corners on $y = 9 - x^2$, as shown. The right side is at $x$. What values can $x$ take?\n\n[[plot -4 4 -1 10 | -1,0,9 | box -1.5 1.5 6.75 | pt 1.5,0 s x]]",
     "opts": [
      {
       "t": "$0 < x < 3$",
       "fb": "The width and the height must both be positive.",
       "ok": true
      },
      {
       "t": "$0 < x < 9$",
       "fb": "The graph meets the $x$-axis at $x = 3$, not $x = 9$.",
       "ok": false,
       "y": "Took the number under the square as the intercept."
      },
      {
       "t": "$x > 0$",
       "fb": "For $x > 3$ the height $9 - x^2$ is negative.",
       "ok": false,
       "y": "Forgot that the height becomes negative further right."
      },
      {
       "t": "$-3 < x < 3$",
       "fb": "A negative $x$ would give a negative width $2x$.",
       "ok": false,
       "y": "Allowed a negative width."
      }
     ],
     "sol": [
      {
       "p": "A real rectangle needs a positive width and a positive height. Turn each into an inequality."
      },
      {
       "w": "$2x > 0$, so $x > 0$",
       "r": "The width must be positive."
      },
      {
       "w": "$9 - x^2 > 0$, so $-3 < x < 3$",
       "r": "The height must be positive.",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$-x^2 + 9$ is positive between its roots $-3$ and $3$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "w": "$0 < x < 3$",
       "r": "Both conditions must be true.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "this is an AND, so keep the overlap"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "At $x = 2$ the sides are $4$ and $5$, but at $x = 4$ the height would be $-7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p9-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student finds that the area $A(x)$ has its maximum point at $(1.73, 20.8)$. The question asks for the **dimensions** of the largest rectangle, with width $2x$ and height $9 - x^2$. What is the answer?",
     "opts": [
      {
       "t": "$1.73$ by $20.8$",
       "fb": "$20.8$ is the greatest area, not a side.",
       "ok": false,
       "y": "Read the maximum point as two side lengths."
      },
      {
       "t": "$20.8$",
       "fb": "This is the area. The question asks for two lengths.",
       "ok": false,
       "y": "Gave the area when two lengths were asked for."
      },
      {
       "t": "$3.46$ by $6$",
       "fb": "Substitute $x = 1.73$ into the width and the height.",
       "ok": true
      },
      {
       "t": "$1.73$ by $6$",
       "fb": "The width is $2x$, not $x$.",
       "ok": false,
       "y": "Used $x$ as the whole width."
      }
     ],
     "sol": [
      {
       "p": "The maximum point gives $x$ and the area. \"Dimensions\" asks for the two side lengths, so put that $x$ into each side."
      },
      {
       "f": "[[plot -4 4 -1 10 | -1,0,9 | box -1.732 1.732 6 | pt 1.732,6 ne (1.73, 6)]]",
       "c": "The largest rectangle is 3.46 wide and 6 high."
      },
      {
       "w": "Width $= 2x = 2(1.7320\\ldots) = 3.46$",
       "r": "Substitute the unrounded $x$ into the width."
      },
      {
       "w": "Height $= 9 - x^2 = 9 - 3 = 6$",
       "r": "Substitute into the height, using $x = \\sqrt3$.",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "the sides are $2x$ and $9 - x^2$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "Multiply the sides: $3.4641 \\times 6 = 20.8$, the greatest area."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Under a line",
     "stem": "A rectangle has one corner at the origin, two sides along the axes, and its opposite corner $(x, y)$ on the line $y = 10 - 2x$, with $0 < x < 5$.\n\n[[plot -1 7 -1 11 | line -2,10 | box 0 2 6 | pt 2,6 ne (x, y)]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write its area as a function of $x$.",
       "sol": [
        {
         "p": "The corner on the line gives both sides of the rectangle. Use the line to write one side in terms of the other."
        },
        {
         "f": "[[plot -1 7 -1 11 | line -2,10 | box 0 2 6 | pt 2,6 ne (x, y) | name 1,3 A]]",
         "c": "The area A has sides x and y."
        },
        {
         "w": "Area $= x \\cdot y$",
         "r": "Let $A$ be the area. The rectangle goes from the origin to $(x, y)$, so its sides are $x$ and $y$.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = x$, $w = y$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$A(x) = x(10 - 2x) = 10x - 2x^2$",
         "r": "The corner is on the line, so substitute $y = 10 - 2x$ and expand.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "the corner $(x, y)$ is on $y = 10 - 2x$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "k": "At $x = 2$ the height is $6$, the area is $12$, and $20 - 8 = 12$."
        }
       ],
       "ans": "$A(x) = 10x - 2x^2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the greatest area.",
       "sol": [
        {
         "p": "The area is a quadratic with a negative $x^2$ term, so its greatest value is at the vertex."
        },
        {
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$x = -\\dfrac{10}{2(-2)} = 2.5$",
         "r": "Find the $x$-value of the vertex.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2$, $b = 10$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$A(2.5) = 10(2.5) - 2(2.5)^2 = 25 - 12.5 = 12.5$",
         "r": "Substitute $x = 2.5$ into the area.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$A(x) = -2(x^2 - 5x) = -2(x - 2.5)^2 + 12.5$",
         "r": "Take out $-2$. Halve $-5$ and square it: $6.25$, and $2 \\times 6.25 = 12.5$.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -5$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "Greatest area $12.5$",
         "r": "The squared term is $0$ at best, when $x = 2.5$.",
         "m": "A1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = x - 2.5$, and here it is subtracted"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "h": "Method 3: Graphing calculator"
        },
        {
         "w": "$y = 10x - 2x^2$ for $0 < x < 5$",
         "r": "Graph the area function and use G-Solv, then MAX.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so look for the maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Greatest area $12.5$",
         "r": "Read the $y$-coordinate of $(2.5, 12.5)$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot 0 6 0 15 | fn 10x-2x^2 ; 0 5 | pt 2.5,12.5 n (2.5, 12.5) | xl x | yl area A(x)]]",
         "c": ""
        },
        {
         "k": "The areas at $x = 2$ and $x = 3$ are both $12$, just under $12.5$."
        }
       ],
       "ans": "$12.5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Under a parabola",
     "stem": "A rectangle has its base on the $x$-axis and its two upper corners on $y = 16 - x^2$. Its right side is at $x$, where $0 < x < 4$.\n\n[[plot -5 5 -2 18 | -1,0,16 | box -1.8 1.8 12.76 | pt 1.8,0 s x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that its area is $A(x) = 32x - 2x^3$.",
       "sol": [
        {
         "p": "\"Show that\" means building the given result from the picture. Write the width and the height in terms of $x$, then multiply."
        },
        {
         "w": "Width $= x - (-x) = 2x$",
         "r": "The graph is symmetric, so the base goes from $-x$ to $x$.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "the axis is $x = 0$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Height $= 16 - x^2$",
         "r": "The upper corner is on the curve, so the height is its $y$-coordinate.",
         "m": ""
        },
        {
         "w": "$A(x) = 2x(16 - x^2)$",
         "r": "Multiply width by height.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = 2x$, $w = 16 - x^2$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$A(x) = 32x - 2x^3$",
         "r": "Expand the bracket.",
         "m": "AG"
        },
        {
         "k": "At $x = 1$ the rectangle is $2$ by $15$, area $30$, and $32 - 2 = 30$."
        }
       ],
       "ans": "$A(x) = 32x - 2x^3$, as required"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest area and the dimensions of that rectangle, to 3 significant figures.",
       "sol": [
        {
         "p": "This area is a cubic, so there is no axis of symmetry to use. Let the calculator find the highest point on $0 < x < 4$."
        },
        {
         "w": "$y = 32x - 2x^3$ for $0 < x < 4$",
         "r": "Graph the area function.",
         "m": "M1"
        },
        {
         "w": "Greatest area $49.3$ $(49.2672\\ldots)$, at $x = 2.30940\\ldots$",
         "r": "Use G-Solv, then MAX, and read both coordinates.",
         "m": "A1"
        },
        {
         "w": "Width $= 2(2.30940\\ldots) = 4.62$ and height $= 16 - (2.30940\\ldots)^2 = 10.7$",
         "r": "Substitute the unrounded $x$ into the width and the height.",
         "m": "A1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "the sides are $2x$ and $16 - x^2$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "n": "Keep $x$ unrounded until the end."
        },
        {
         "f": "[[plot 0 5 0 60 | fn 32x-2x^3 ; 0 4 | pt 2.309,49.27 n (2.31, 49.3) | xl x | yl area A(x)]]",
         "c": ""
        },
        {
         "k": "The sides multiply back to the area: $4.6188 \\times 10.6667 = 49.267$."
        }
       ],
       "ans": "$49.3$, with dimensions $4.62$ by $10.7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A triangle",
     "stem": "The points $O(0, 0)$, $P(x, 0)$ and $Q(x, y)$ form a triangle, where $Q$ is on $y = 8x - x^2$ and $0 < x < 8$.\n\n[[plot -1 9 -2 18 | -1,8,0 | tri 0,0 5,0 5,15]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the area of the triangle as a function of $x$.",
       "sol": [
        {
         "p": "The points make a right angle at $P$. So the two sides there are the base and the height."
        },
        {
         "f": "[[plot -1 9 -2 18 | -1,8,0 | tri 0,0 5,0 5,15 | name 3.6,4 A]]",
         "c": "The area A has base OP and height PQ."
        },
        {
         "w": "$A = \\tfrac12 xy$",
         "r": "Let $A$ be the area. The right angle is at $P$, so $OP = x$ is the base and $PQ = y$ is the height.",
         "m": "M1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "$b = x$, $h = y$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$A(x) = \\tfrac12 x(8x - x^2) = 4x^2 - \\tfrac12 x^3$",
         "r": "$Q$ is on the curve, so substitute $y = 8x - x^2$ and expand.",
         "m": "A1"
        },
        {
         "k": "At $x = 2$ the height is $12$, so the area is $12$, and $16 - 4 = 12$."
        }
       ],
       "ans": "$A(x) = 4x^2 - \\tfrac12 x^3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest area, and the coordinates of $Q$ when it happens. Give values to 3 significant figures.",
       "sol": [
        {
         "p": "The area is a cubic in $x$. Graph it to find its maximum, then go back to the curve for the height of $Q$."
        },
        {
         "w": "$y = 4x^2 - \\tfrac12 x^3$ for $0 < x < 8$",
         "r": "Graph the area function and use G-Solv, then MAX.",
         "m": "M1"
        },
        {
         "w": "Greatest area $37.9$ $(37.9259\\ldots)$, at $x = 5.33333\\ldots$",
         "r": "Read both coordinates of the maximum point.",
         "m": "A1"
        },
        {
         "w": "$y = 8(5.33333\\ldots) - (5.33333\\ldots)^2 = 14.2$ $(14.2222\\ldots)$, so $Q = (5.33, 14.2)$",
         "r": "Substitute the unrounded $x$ into the curve, not into the area.",
         "m": "A1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "here the point $Q$ is on the curve $y = 8x - x^2$"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "f": "[[plot 0 9 0 45 | fn 4x^2-0.5x^3 ; 0 8 | pt 4,32 se (4, 32) | pt 5.333,37.93 n (5.33, 37.9) | xl x | yl area A(x)]]",
         "c": ""
        },
        {
         "k": "Half of base times height, $\\tfrac12 \\times 5.333 \\times 14.222$, is $37.9$."
        }
       ],
       "ans": "Area $37.9$, with $Q = (5.33, 14.2)$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "A student says the greatest area must happen at $x = 4$, because the curve is highest there. Explain why this is not correct.",
       "sol": [
        {
         "p": "The claim looks only at the height. Area depends on two lengths, so compare the two areas."
        },
        {
         "w": "$A = \\tfrac12 \\times$ base $\\times$ height, and both change with $x$",
         "r": "The height is greatest at $x = 4$, but the base is still growing there.",
         "m": "R1",
         "rules": [
          [
           "Area of a triangle",
           "$A = \\dfrac12 bh$",
           "the base is $x$ and the height is $y$"
          ]
         ],
         "y": "A triangle is half of a rectangle with the same base and height."
        },
        {
         "w": "$A(4) = 4(4)^2 - \\tfrac12(4)^3 = 64 - 32 = 32$, and $32 < 37.9$",
         "r": "Compare the area at $x = 4$ with the greatest area.",
         "m": "A1"
        },
        {
         "k": "At $x = 5$ the area is $100 - 62.5 = 37.5$, already more than at $x = 4$."
        }
       ],
       "ans": "The base also changes, and $A(4) = 32$ is smaller"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 10,
   "title": "Practical problems with quadratics",
   "skills": "1.09",
   "topic": "Optimization and modeling",
   "uses": [
    1,
    3,
    5
   ],
   "goal": "Build a quadratic from a situation, solve it, and check that the answer makes sense.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A farmer has $60$ m of fence for three sides of a rectangular pen. A wall is the fourth side. Each side next to the wall is $x$ m long. How long is the side opposite the wall?\n\n[[geo auto 250 150 | poly 0,0 12,0 12,6 0,6 | bold -1.5,6 13.5,6 | tag 6,6 n wall | side 0,0 0,6 x | side 12,6 12,0 x | side 12,0 0,0 ?]]",
     "opts": [
      {
       "t": "$60 - x$",
       "fb": "There are two sides of length $x$.",
       "ok": false,
       "y": "Took away only one of the two sides of length $x$."
      },
      {
       "t": "$30 - x$",
       "fb": "This is for a fence on all four sides.",
       "ok": false,
       "y": "Fenced all four sides, although the wall is one of them."
      },
      {
       "t": "$\\dfrac{60}{x}$",
       "fb": "The fence length is a sum of sides, not a product.",
       "ok": false,
       "y": "Treated the fence length as an area."
      },
      {
       "t": "$60 - 2x$",
       "fb": "Two sides of length $x$ are taken from the $60$ m.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The wall replaces one side, so the fence makes only three sides. Subtract the two you know."
      },
      {
       "f": "[[geo auto 250 150 | poly 0,0 12,0 12,6 0,6 | bold -1.5,6 13.5,6 | tag 6,6 n wall | side 0,0 0,6 x | side 12,6 12,0 x | side 12,0 0,0 60 − 2x]]",
       "c": "The two sides next to the wall use 2x meters of the fence."
      },
      {
       "w": "$x + x + \\text{opposite side} = 60$",
       "r": "Add the three fenced sides."
      },
      {
       "w": "$\\text{opposite side} = 60 - 2x$",
       "r": "Subtract $2x$ from both sides."
      },
      {
       "k": "With $x = 10$ the opposite side is $40$, and $10 + 40 + 10 = 60$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p10-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A ball has height $h(t) = -5t^2 + 20t + 2$ meters after $t$ seconds. What does the $2$ represent?",
     "opts": [
      {
       "t": "The time when it lands",
       "fb": "That is the positive solution of $h(t) = 0$.",
       "ok": false,
       "y": "Confused the start with the time of landing."
      },
      {
       "t": "The height when it was thrown",
       "fb": "$h(0) = 2$.",
       "ok": true
      },
      {
       "t": "The greatest height",
       "fb": "That is $h(2) = 22$, the value at the vertex.",
       "ok": false,
       "y": "Confused the constant term with the value at the vertex."
      },
      {
       "t": "Its starting speed",
       "fb": "That is linked to the coefficient of $t$.",
       "ok": false,
       "y": "Linked the constant term to the speed."
      }
     ],
     "sol": [
      {
       "p": "The $2$ is the term without $t$. Ask at what time it is the only thing left."
      },
      {
       "f": "[[plot 0 5 0 26 | fn -5x^2+20x+2 ; 0 4.098 | pt 0,2 ne (0, 2) | pt 2,22 n | xl time t (s) | yl height (m)]]",
       "c": "At t = 0 the height is 2 m."
      },
      {
       "w": "$h(0) = -5(0)^2 + 20(0) + 2 = 2$",
       "r": "The ball is thrown at $t = 0$, so substitute it.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "$f$ is $h$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "w": "$2$ is the height at the start",
       "r": "It is in meters."
      },
      {
       "k": "The graph starts at the point $(0, 2)$, above the ground."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p10-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Solving a problem about the width of a garden gives $w = -14$ or $w = 9$. What should you conclude?",
     "opts": [
      {
       "t": "The width is $9$",
       "fb": "A width cannot be negative, so reject $-14$.",
       "ok": true
      },
      {
       "t": "The width is $14$ or $9$",
       "fb": "You cannot change the sign of a solution.",
       "ok": false,
       "y": "Changed the sign of a solution to make it fit."
      },
      {
       "t": "The problem has no answer",
       "fb": "One of the two values fits the situation.",
       "ok": false,
       "y": "Gave up although one value works."
      },
      {
       "t": "The width is $-14$ or $9$",
       "fb": "The equation has two solutions, but the problem allows only one.",
       "ok": false,
       "y": "Kept a solution that cannot be a length."
      }
     ],
     "sol": [
      {
       "p": "Solving the equation is not the last step. Test each value against what $w$ stands for."
      },
      {
       "w": "$w > 0$",
       "r": "A width is a positive length."
      },
      {
       "w": "$w = -14$ is rejected, so $w = 9$",
       "r": "Only one solution meets the condition.",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "a width is more than $0$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "k": "A garden can be $9$ units wide. It cannot be $-14$ units wide."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p10-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A shop sells $80$ mugs a week at $10$ dollars each. For each increase of $1$ dollar in the price it sells $4$ fewer. Which function gives the weekly revenue after $n$ increases?",
     "opts": [
      {
       "t": "$R = 10n(80 - 4n)$",
       "fb": "The price is $10 + n$, not $10n$.",
       "ok": false,
       "y": "Wrote the new price as $10$ times $n$."
      },
      {
       "t": "$R = (10 + n)(80 - 4n)$",
       "fb": "The price goes up by $n$ and the sales go down by $4n$.",
       "ok": true
      },
      {
       "t": "$R = (10 + 4n)(80 - n)$",
       "fb": "The $4$ belongs with the sales, not the price.",
       "ok": false,
       "y": "Put the $4$ on the price instead of on the sales."
      },
      {
       "t": "$R = (10 + n)(80 - n)$",
       "fb": "Each increase loses $4$ sales, not $1$.",
       "ok": false,
       "y": "Lost one sale for each increase instead of four."
      }
     ],
     "sol": [
      {
       "p": "Revenue is price times number sold. Write each of the two after $n$ increases."
      },
      {
       "w": "Price $= 10 + n$ and number sold $= 80 - 4n$",
       "r": "Each increase adds $1$ dollar and loses $4$ sales."
      },
      {
       "w": "$R = (10 + n)(80 - 4n)$",
       "r": "Multiply price by number sold.",
       "rules": [
        [
         "Revenue",
         "revenue $=$ price $\\times$ number sold",
         "price $10 + n$, number sold $80 - 4n$"
        ]
       ],
       "y": "Every item sold brings in the price once."
      },
      {
       "f": "[[plot -12 22 -120 960 | fn (10+x)*(80-4*x) ; -10 20 | pt 5,900 n (5, 900) | step 5 200 | xl increases n | yl revenue R (dollars)]]",
       "c": "The revenue rises at first and then falls."
      },
      {
       "k": "With $n = 1$, $11$ dollars times $76$ mugs is $836$, and the formula agrees."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A thrown ball",
     "stem": "A ball is thrown from a balcony. Its height is $h(t) = -4.9t^2 + 12t + 8$ meters after $t$ seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the greatest height and when it happens.",
       "sol": [
        {
         "p": "The height is a quadratic that opens downward, so the greatest height is at its vertex."
        },
        {
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$t = -\\dfrac{12}{2(-4.9)} = 1.22$ $(1.22448\\ldots)$ s",
         "r": "Find the time at the vertex.",
         "m": "A1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -4.9$, $b = 12$, with $t$ as the variable"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "$h(1.22448\\ldots) = -4.9(1.22448\\ldots)^2 + 12(1.22448\\ldots) + 8 = 15.3$ $(15.3469\\ldots)$ m",
         "r": "Substitute the unrounded time into $h$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$t = 1.22$ $(1.22448\\ldots)$ s",
         "r": "Graph $y = -4.9x^2 + 12x + 8$ and use G-Solv, then MAX. The $x$-coordinate is the time.",
         "m": "A1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so look for the maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Greatest height $15.3$ $(15.3469\\ldots)$ m",
         "r": "The $y$-coordinate is the height.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot 0 3.5 0 18 | fn -4.9x^2+12x+8 ; 0 2.99 | pt 0,8 se (0, 8) | pt 1.224,15.35 n (1.22, 15.3) | pt 2.99,0 ne 2.99 | xl time t (s) | yl height (m)]]",
         "c": ""
        },
        {
         "k": "At $t = 1$ and $t = 1.5$ the heights are about $15.1$ and $15.0$, both lower than $15.3$."
        }
       ],
       "ans": "$15.3$ m, at $t = 1.22$ s"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "When does the ball hit the ground?",
       "sol": [
        {
         "p": "\"Hits the ground\" is a statement about height. Set the height to $0$ and keep only a time after the throw."
        },
        {
         "w": "$-4.9t^2 + 12t + 8 = 0$",
         "r": "At the ground the height is $0$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f$ is $h$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$t = \\dfrac{-12 \\pm \\sqrt{12^2 - 4(-4.9)(8)}}{2(-4.9)} = \\dfrac{-12 \\pm \\sqrt{300.8}}{-9.8}$",
         "r": "Substitute into the formula.",
         "m": "",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = -4.9$, $b = 12$, $c = 8$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$t = 2.99$ $(2.99424\\ldots)$ s",
         "r": "Reject $t = -0.545$, because the ball is thrown at $t = 0$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$t = 2.99$ $(2.99424\\ldots)$ s",
         "r": "Graph $y = -4.9x^2 + 12x + 8$ and use G-Solv, then ROOT. Take the positive root.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The height changes sign from $h(2.9) = 1.59$ to $h(3) = -0.1$, so the landing is just before $3$ s."
        }
       ],
       "ans": "$2.99$ s"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Raise the price",
     "stem": "A cinema sells $200$ tickets a night at $12$ dollars each. For each increase of $0.50$ dollars in the price it sells $5$ fewer tickets. Let $n$ be the number of increases.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the revenue $R$ as a function of $n$.",
       "sol": [
        {
         "p": "Revenue is price times tickets. Each of the two changes by a fixed amount for every increase."
        },
        {
         "w": "Price $= 12 + 0.5n$ and tickets $= 200 - 5n$",
         "r": "Each increase adds $0.50$ dollars and loses $5$ tickets.",
         "m": "M1"
        },
        {
         "w": "$R(n) = (12 + 0.5n)(200 - 5n)$",
         "r": "Multiply price by number of tickets.",
         "m": "A1",
         "rules": [
          [
           "Revenue",
           "revenue $=$ price $\\times$ number sold",
           "price $12 + 0.5n$, number sold $200 - 5n$"
          ]
         ],
         "y": "Every item sold brings in the price once."
        },
        {
         "k": "With $n = 2$ the price is $13$ dollars and $190$ tickets sell, giving $2470$."
        }
       ],
       "ans": "$R(n) = (12 + 0.5n)(200 - 5n)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the ticket price that gives the greatest revenue, and that revenue.",
       "sol": [
        {
         "p": "The revenue is a quadratic in $n$ that opens downward. Its factors show the zeros, and the vertex is halfway between them."
        },
        {
         "h": "Method 1: Halfway between the zeros"
        },
        {
         "w": "$12 + 0.5n = 0$ gives $n = -24$, $\\;200 - 5n = 0$ gives $n = 40$",
         "r": "Find the zeros of $R$.",
         "m": "",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 12 + 0.5n$, $q = 200 - 5n$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$n = \\dfrac{-24 + 40}{2} = 8$",
         "r": "Find the midpoint.",
         "m": "M1",
         "rules": [
          [
           "Symmetry of a parabola",
           "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
           "$p = -24$, $q = 40$"
          ]
         ],
         "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
        },
        {
         "w": "Price $= 12 + 0.5(8) = 16$ dollars",
         "r": "Turn the number of increases into a price.",
         "m": "A1"
        },
        {
         "w": "$R(8) = 16 \\times (200 - 40) = 16 \\times 160 = 2560$ dollars",
         "r": "Substitute $n = 8$ into the revenue.",
         "m": "A1"
        },
        {
         "h": "Method 2: Axis of symmetry"
        },
        {
         "w": "$R(n) = 2400 - 60n + 100n - 2.5n^2 = -2.5n^2 + 40n + 2400$",
         "r": "Expand the brackets.",
         "m": "",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of one bracket times each term of the other"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$n = -\\dfrac{40}{2(-2.5)} = 8$",
         "r": "Find the vertex.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "$a = -2.5$, $b = 40$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "Price $= 12 + 0.5(8) = 16$ dollars",
         "r": "Turn $n$ into a price.",
         "m": "A1"
        },
        {
         "w": "$R(8) = -2.5(64) + 40(8) + 2400 = 2560$ dollars",
         "r": "Substitute $n = 8$.",
         "m": "A1"
        },
        {
         "h": "Method 3: Graphing calculator"
        },
        {
         "w": "Maximum at $(8, 2560)$",
         "r": "Graph $y = (12 + 0.5x)(200 - 5x)$ and use G-Solv, then MAX.",
         "m": "M1",
         "rules": [
          [
           "Vertex of a parabola",
           "opens upward: the vertex is the lowest point; opens downward: the highest",
           "it opens downward, so look for the maximum"
          ]
         ],
         "y": "A parabola turns only once, and it turns at its vertex."
        },
        {
         "w": "Price $= 12 + 0.5(8) = 16$ dollars",
         "r": "The $x$-coordinate is $n$, not the price.",
         "m": "A1"
        },
        {
         "w": "Revenue $2560$ dollars",
         "r": "Read the $y$-coordinate.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot 0 42 0 3000 | fn (12+0.5x)(200-5x) ; 0 40 | pt 8,2560 n (8, 2560) | xl number of increases n | yl revenue (dollars)]]",
         "c": ""
        },
        {
         "k": "Prices of $15.50$ and $16.50$ dollars each give $2557.50$, a little less."
        }
       ],
       "ans": "Price $16$ dollars, revenue $2560$ dollars"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A path around a pool",
     "stem": "A rectangular pool is $12$ m by $8$ m. A path of the same width $x$ m goes all the way around it. The path uses $69$ m² of tile.\n\n[[geo auto 270 190 | poly 0,0 17,0 17,13 0,13 | part 2.7,2.7 14.3,2.7 14.3,10.3 2.7,10.3 | side 2.7,10.3 14.3,10.3 12 m | side 14.3,10.3 14.3,2.7 8 m | name 8.5,5.9 pool | seg 8.5,0 8.5,2.7 | tag 8.5,1.35 e x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $4x^2 + 40x - 69 = 0$.",
       "sol": [
        {
         "p": "The path's area is what is left when the pool is taken from the large outside rectangle."
        },
        {
         "w": "Outside length $12 + 2x$ and outside width $8 + 2x$",
         "r": "The path adds $x$ at both ends of each side.",
         "m": ""
        },
        {
         "w": "$(12 + 2x)(8 + 2x) - 12 \\times 8 = 69$",
         "r": "Subtract the pool area from the total area.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "the outside one is $12 + 2x$ by $8 + 2x$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$96 + 24x + 16x + 4x^2 - 96 = 69$",
         "r": "Expand the brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of one bracket times each term of the other"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$4x^2 + 40x - 69 = 0$",
         "r": "Combine like terms and subtract $69$ from both sides.",
         "m": "AG"
        },
        {
         "k": "At $x = 1$ the path is $14 \\times 10 - 96 = 44$, and $4 + 40 = 44$."
        }
       ],
       "ans": "$4x^2 + 40x - 69 = 0$, as required"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the width of the path.",
       "sol": [
        {
         "p": "The equation is given, so solve it and keep the value that can be a width."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-40 \\pm \\sqrt{40^2 - 4(4)(-69)}}{2(4)} = \\dfrac{-40 \\pm \\sqrt{2704}}{8} = \\dfrac{-40 \\pm 52}{8}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 4$, $b = 40$, $c = -69$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = 1.5$ m",
         "r": "Reject $x = -11.5$, because a width is positive.",
         "m": "A1"
        },
        {
         "h": "Method 2: Factor"
        },
        {
         "w": "$(2x - 3)(2x + 23) = 0$",
         "r": "Find factors: expanding gives $4x^2 + 46x - 6x - 69$.",
         "m": "M1"
        },
        {
         "w": "$x = 1.5$ m",
         "r": "$2x - 3 = 0$ gives $1.5$. Reject $x = -11.5$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 2x - 3$, $q = 2x + 23$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 3: Graphing calculator"
        },
        {
         "w": "$y = 4x^2 + 40x - 69$",
         "r": "Graph the function and use G-Solv, then ROOT.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = 4x^2 + 40x - 69$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$x = 1.5$ m",
         "r": "Take the positive root.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "A $1.5$ m path makes the outside $15$ m by $11$ m, and $165 - 96 = 69$."
        }
       ],
       "ans": "$1.5$ m"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Tile for up to $100$ m² is available. Find the greatest path width that is a multiple of $0.1$ m.",
       "sol": [
        {
         "p": "\"Up to $100$ m²\" is an inequality. Solve it, then round the width so that the limit still holds."
        },
        {
         "w": "$4x^2 + 40x \\le 100$",
         "r": "The path area is $4x^2 + 40x$, and it can be at most $100$ m².",
         "m": "M1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "\"up to\" means $\\le$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "w": "$x = \\dfrac{-40 + \\sqrt{40^2 - 4(4)(-100)}}{2(4)} = 2.07$ $(2.07106\\ldots)$",
         "r": "Solve $4x^2 + 40x - 100 = 0$ for the positive value.",
         "m": "A1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 4$, $b = 40$, $c = -100$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = 2.0$ m",
         "r": "Round **down** to a multiple of $0.1$.",
         "m": "A1"
        },
        {
         "k": "At $2.0$ m the path is $96$ m², but at $2.1$ m it is $101.64$ m²."
        }
       ],
       "ans": "$2.0$ m"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": true
  },
  {
   "n": 11,
   "title": "Finite differences",
   "skills": "1.10",
   "topic": "Optimization and modeling",
   "uses": [
    10
   ],
   "goal": "Use differences in a table to recognize a quadratic or cubic model and to find its equation.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p11-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In a table with equally spaced $x$-values, the **second** differences are constant and not $0$. What kind of model fits exactly?",
     "opts": [
      {
       "t": "Quadratic",
       "fb": "A degree $2$ polynomial has constant second differences.",
       "ok": true
      },
      {
       "t": "Exponential",
       "fb": "An exponential has a constant ratio, not a constant difference.",
       "ok": false,
       "y": "Confused a constant difference with a constant ratio."
      },
      {
       "t": "Linear",
       "fb": "A linear model has constant first differences.",
       "ok": false,
       "y": "Took the first difference level for the second."
      },
      {
       "t": "Cubic",
       "fb": "A cubic needs constant third differences.",
       "ok": false,
       "y": "Chose the model that needs third differences."
      }
     ],
     "sol": [
      {
       "p": "Each time the differences are taken again, the degree of the pattern drops by one. Count how many times it takes."
      },
      {
       "w": "Degree $1$: first differences are constant",
       "r": "Start with the pattern for a linear function.",
       "rules": [
        [
         "Linear function",
         "equal steps in $x$ give equal changes in $y$, so $y = mx + b$",
         "equal steps in $x$ give equal changes"
        ]
       ],
       "y": "Each step of $1$ across adds the same $m$, which keeps every point on one straight line."
      },
      {
       "w": "Degree $2$: second differences are constant",
       "r": "Each extra degree needs one more level of differences.",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "the second differences are constant and not $0$"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "k": "For $y = x^2$ the outputs $0, 1, 4, 9$ have second differences $2, 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p11-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The $x$-values go up by $1$, and the constant second difference is $6$. What is $a$ in $y = ax^2 + bx + c$?",
     "opts": [
      {
       "t": "$6$",
       "fb": "The second difference is $2a$, not $a$.",
       "ok": false,
       "y": "Took the second difference to be $a$ itself."
      },
      {
       "t": "$3$",
       "fb": "For a step of $1$ the second difference is $2a$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "Divide by $2$ instead of multiplying.",
       "ok": false,
       "y": "Multiplied by $2$ instead of dividing."
      },
      {
       "t": "$1$",
       "fb": "Dividing by $6$ is for a cubic, where the third difference is $6a$.",
       "ok": false,
       "y": "Used the rule for third differences."
      }
     ],
     "sol": [
      {
       "p": "For steps of $1$, the second difference is linked to $a$ alone. Find that link with the general quadratic."
      },
      {
       "f": "[[geo auto 320 150 | name 0,2 c | name 3.4,2 a + b + c | name 7.6,2 4a + 2b + c | name 1.6,1 a + b | name 5.4,1 3a + b | name 3.5,0 2a | seg 0.2,1.75 1.2,1.25 | seg 3,1.75 2,1.25 | seg 3.8,1.75 4.8,1.25 | seg 7.2,1.75 6.1,1.25 | seg 2,0.75 3.1,0.25 | seg 5,0.75 3.9,0.25]]",
       "c": "Top row: the values at $x = 0, 1, 2$. Each lower row holds the differences."
      },
      {
       "w": "$y$: $\\; c, \\; a + b + c, \\; 4a + 2b + c$",
       "r": "Write the outputs at $x = 0, 1, 2$."
      },
      {
       "w": "First differences: $a + b$ and $3a + b$",
       "r": "Subtract neighboring outputs."
      },
      {
       "w": "Second difference: $(3a + b) - (a + b) = 2a$",
       "r": "Subtract again.",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "the step in $x$ is $1$"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "w": "$2a = 6$, so $a = 3$",
       "r": "Set it equal to the given value."
      },
      {
       "k": "For $y = 3x^2$ the outputs $0, 3, 12$ have differences $3$ and $9$, which differ by $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Look at this table.\n\n| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $4$\n| $y$ ¦ $1$ ¦ $3$ ¦ $9$ ¦ $33$\n\nA student finds the first differences $2, 6, 24$ and says that no quadratic can fit. What did they miss?",
     "opts": [
      {
       "t": "Three differences are always enough to decide",
       "fb": "They are, but only for equally spaced $x$-values.",
       "ok": false,
       "y": "Trusted the differences without checking the spacing."
      },
      {
       "t": "A quadratic must pass through the origin",
       "fb": "The constant term can be any number.",
       "ok": false,
       "y": "Thought a quadratic cannot have a constant term."
      },
      {
       "t": "The differences should be divided by $y$",
       "fb": "Dividing outputs tests an exponential model.",
       "ok": false,
       "y": "Suggested dividing, which tests an exponential model."
      },
      {
       "t": "The $x$-values are not equally spaced",
       "fb": "Differences can be compared only when the step in $x$ is constant. Here $x = 3$ is missing.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Differences are only meaningful when the $x$-steps are equal. Look at the top row of the table."
      },
      {
       "w": "Steps in $x$: $1, 1, 2$",
       "r": "The last step is $2$, because $x = 3$ is missing.",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "it needs equal steps, and these are not equal"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "w": "$c = 1$, $\\;a + b + 1 = 3$ and $4a + 2b + 1 = 9$",
       "r": "Call the unknown numbers $a$, $b$ and $c$ in $y = ax^2 + bx + c$. Use the first three points."
      },
      {
       "w": "$a + b = 2$ and $2a + b = 4$, so $a = 2$ and $b = 0$",
       "r": "Divide the second equation by $2$, then subtract."
      },
      {
       "w": "$2(4)^2 + 1 = 33$",
       "r": "The model $y = 2x^2 + 1$ also fits the last point."
      },
      {
       "k": "At $x = 3$ the model gives $19$, and then the differences $2, 6, 10, 14$ rise steadily."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For $x = 1, 2, 3, 4, 5, 6$ the outputs are $2, 9, 28, 65, 126, 217$. What do the differences show?",
     "opts": [
      {
       "t": "A cubic model, because the third differences are all $6$",
       "fb": "First: $7, 19, 37, 61, 91$. Second: $12, 18, 24, 30$. Third: $6, 6, 6$.",
       "ok": true
      },
      {
       "t": "An exponential model, because the outputs grow quickly",
       "fb": "The ratios $4.5, 3.1, 2.3, \\ldots$ are not constant.",
       "ok": false,
       "y": "Judged the model by how fast the outputs grow."
      },
      {
       "t": "A quadratic model, because the second differences go up evenly",
       "fb": "They would have to be constant, and here they are not.",
       "ok": false,
       "y": "Stopped at the second differences because they grow evenly."
      },
      {
       "t": "No polynomial model",
       "fb": "The third differences are constant.",
       "ok": false,
       "y": "Did not take the third differences."
      }
     ],
     "sol": [
      {
       "p": "Take differences again and again until one row is constant. The number of rows gives the degree."
      },
      {
       "w": "First differences: $7, 19, 37, 61, 91$",
       "r": "Subtract neighboring outputs."
      },
      {
       "w": "Second differences: $12, 18, 24, 30$",
       "r": "Subtract again. They are not constant."
      },
      {
       "w": "Third differences: $6, 6, 6$",
       "r": "Subtract again. They are constant.",
       "rules": [
        [
         "Third differences",
         "for equal steps in $x$, constant third differences mean a cubic",
         "the constant value is $6$"
        ]
       ],
       "y": "In $ax^3 + bx^2 + cx + d$ with steps of $1$, the third difference is always $6a$."
      },
      {
       "k": "The outputs are one more than the cubes: $1^3 + 1 = 2$, $2^3 + 1 = 9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Which model?",
     "stem": "| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$\n| $y$ ¦ $5$ ¦ $6$ ¦ $11$ ¦ $20$ ¦ $33$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that a quadratic model fits.",
       "sol": [
        {
         "p": "The $x$-steps are equal, so differences can be used. A quadratic is shown by constant second differences."
        },
        {
         "w": "$6 - 5, \\; 11 - 6, \\; 20 - 11, \\; 33 - 20$ gives $1, 5, 9, 13$",
         "r": "Subtract neighboring outputs.",
         "m": "M1"
        },
        {
         "w": "$5 - 1, \\; 9 - 5, \\; 13 - 9$ gives $4, 4, 4$",
         "r": "Subtract again.",
         "m": "R1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           "they are all $4$"
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "k": "The first differences rise by the same $4$ each time, so no other value can appear."
        }
       ],
       "ans": "The second differences are all $4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the equation.",
       "sol": [
        {
         "p": "The second difference gives the number on $x^2$ and the first table value gives the constant. One more point gives the rest."
        },
        {
         "h": "Method 1: Use the differences"
        },
        {
         "w": "$2a = 4$, so $a = 2$",
         "r": "Call the unknown numbers $a$, $b$ and $c$ in $y = ax^2 + bx + c$.",
         "m": "A1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           "the second difference is $4$, and it equals $2a$"
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "w": "$c = 5$",
         "r": "It is the output at $x = 0$.",
         "m": "",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the output at $x = 0$ is $5$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "$2(1)^2 + b(1) + 5 = 6$, so $b = -1$",
         "r": "Substitute the point $(1, 6)$.",
         "m": "M1"
        },
        {
         "w": "$y = 2x^2 - x + 5$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "h": "Method 2: Use three points"
        },
        {
         "w": "$c = 5$, $\\; a + b + 5 = 6$ and $4a + 2b + 5 = 11$",
         "r": "Call the unknown numbers $a$, $b$ and $c$. Substitute $(0, 5)$, $(1, 6)$ and $(2, 11)$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "each point is on the curve, so it satisfies the equation"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$a + b = 1$ and $2a + b = 3$, so $a = 2$ and $b = -1$",
         "r": "Divide the second equation by $2$, then subtract the first.",
         "m": "A1"
        },
        {
         "w": "$y = 2x^2 - x + 5$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "h": "Method 3: Quadratic regression"
        },
        {
         "w": "Enter $x$ in List 1 and $y$ in List 2",
         "r": "Use the Statistics menu: CALC, then REG, then X².",
         "m": "M1"
        },
        {
         "w": "$a = 2$, $b = -1$, $c = 5$",
         "r": "Read the coefficients. A value $R^2 = 1$ shows an exact fit.",
         "m": "A1"
        },
        {
         "w": "$y = 2x^2 - x + 5$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -1 5 -2 35 | fn 2x^2-x+5 | dots 0,5 1,6 2,11 3,20 4,33 | tag 0,28 e a = 2, b = −1, c = 5]]",
         "c": "The curve goes through every point in the table."
        },
        {
         "k": "At $x = 4$, a value not used in Method 2, the equation gives $32 - 4 + 5 = 33$."
        }
       ],
       "ans": "$y = 2x^2 - x + 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A matchstick pattern",
     "stem": "The first four figures in a pattern use $3$, $9$, $18$ and $30$ matchsticks. The second differences stay constant.\n\n[[geo auto 380 150 | seg 1.2,0 0.7,-0.866 | seg 1.2,0 1.7,-0.866 | seg 0.7,-0.866 1.7,-0.866 | seg 3.4,0 2.9,-0.866 | seg 3.4,0 3.9,-0.866 | seg 2.9,-0.866 3.9,-0.866 | seg 2.9,-0.866 2.4,-1.732 | seg 2.9,-0.866 3.4,-1.732 | seg 3.9,-0.866 3.4,-1.732 | seg 3.9,-0.866 4.4,-1.732 | seg 2.4,-1.732 3.4,-1.732 | seg 3.4,-1.732 4.4,-1.732 | seg 6.6,0 6.1,-0.866 | seg 6.6,0 7.1,-0.866 | seg 6.1,-0.866 7.1,-0.866 | seg 6.1,-0.866 5.6,-1.732 | seg 6.1,-0.866 6.6,-1.732 | seg 7.1,-0.866 6.6,-1.732 | seg 7.1,-0.866 7.6,-1.732 | seg 5.6,-1.732 6.6,-1.732 | seg 5.6,-1.732 5.1,-2.598 | seg 5.6,-1.732 6.1,-2.598 | seg 6.6,-1.732 7.6,-1.732 | seg 6.6,-1.732 6.1,-2.598 | seg 6.6,-1.732 7.1,-2.598 | seg 7.6,-1.732 7.1,-2.598 | seg 7.6,-1.732 8.1,-2.598 | seg 5.1,-2.598 6.1,-2.598 | seg 6.1,-2.598 7.1,-2.598 | seg 7.1,-2.598 8.1,-2.598 | seg 10.8,0 10.3,-0.866 | seg 10.8,0 11.3,-0.866 | seg 10.3,-0.866 11.3,-0.866 | seg 10.3,-0.866 9.8,-1.732 | seg 10.3,-0.866 10.8,-1.732 | seg 11.3,-0.866 10.8,-1.732 | seg 11.3,-0.866 11.8,-1.732 | seg 9.8,-1.732 10.8,-1.732 | seg 9.8,-1.732 9.3,-2.598 | seg 9.8,-1.732 10.3,-2.598 | seg 10.8,-1.732 11.8,-1.732 | seg 10.8,-1.732 10.3,-2.598 | seg 10.8,-1.732 11.3,-2.598 | seg 11.8,-1.732 11.3,-2.598 | seg 11.8,-1.732 12.3,-2.598 | seg 9.3,-2.598 10.3,-2.598 | seg 9.3,-2.598 8.8,-3.464 | seg 9.3,-2.598 9.8,-3.464 | seg 10.3,-2.598 11.3,-2.598 | seg 10.3,-2.598 9.8,-3.464 | seg 10.3,-2.598 10.8,-3.464 | seg 11.3,-2.598 12.3,-2.598 | seg 11.3,-2.598 10.8,-3.464 | seg 11.3,-2.598 11.8,-3.464 | seg 12.3,-2.598 11.8,-3.464 | seg 12.3,-2.598 12.8,-3.464 | seg 8.8,-3.464 9.8,-3.464 | seg 9.8,-3.464 10.8,-3.464 | seg 10.8,-3.464 11.8,-3.464 | seg 11.8,-3.464 12.8,-3.464 | tag 1.2,-0.866 s figure 1 | tag 3.4,-1.732 s figure 2 | tag 6.6,-2.598 s figure 3 | tag 10.8,-3.464 s figure 4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that these four values fit a quadratic model.",
       "sol": [
        {
         "p": "The figure numbers go up by $1$, so take differences twice and see whether they settle."
        },
        {
         "w": "$9 - 3, \\; 18 - 9, \\; 30 - 18$ gives $6, 9, 12$",
         "r": "Subtract neighboring values.",
         "m": "M1"
        },
        {
         "w": "$9 - 6, \\; 12 - 9$ gives $3, 3$",
         "r": "Subtract again.",
         "m": "R1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           "they are both $3$"
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "k": "Continuing the pattern, the next difference is $15$, so figure $5$ would use $45$ matchsticks."
        }
       ],
       "ans": "The second differences are both $3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find a formula for the number of matchsticks $L$ in figure $n$.",
       "sol": [
        {
         "p": "A quadratic has three unknown numbers. The second difference gives one, and two figures give the other two."
        },
        {
         "w": "$2a = 3$, so $a = 1.5$",
         "r": "Call the unknown numbers $a$, $b$ and $c$ in $L = an^2 + bn + c$.",
         "m": "A1",
         "rules": [
          [
           "Second differences",
           "for equal steps in $x$, constant second differences mean a quadratic",
           "the second difference is $3$, and it equals $2a$"
          ]
         ],
         "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
        },
        {
         "w": "$1.5 + b + c = 3$, so $b + c = 1.5$",
         "r": "Substitute $n = 1$ and $L = 3$.",
         "m": "M1"
        },
        {
         "w": "$1.5(4) + 2b + c = 9$, so $2b + c = 3$",
         "r": "Substitute $n = 2$ and $L = 9$.",
         "m": ""
        },
        {
         "w": "$b = 3 - 1.5 = 1.5$ and $c = 0$",
         "r": "Subtract the first equation from the second, then find $c$.",
         "m": ""
        },
        {
         "w": "$L = 1.5n^2 + 1.5n$",
         "r": "Write the model.",
         "m": "A1"
        },
        {
         "f": "[[plot -0.5 5 -4 36 | fn 1.5x^2+1.5x ; 0 4.5 | dots 1,3 2,9 3,18 4,30 | tag 0.2,30 e a = 1.5, b = 1.5, c = 0 | xl n | yl L]]",
         "c": "The curve goes through all four figures."
        },
        {
         "k": "Figures $3$ and $4$ were not used: $13.5 + 4.5 = 18$ and $24 + 6 = 30$."
        }
       ],
       "ans": "$L = 1.5n^2 + 1.5n$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Which figure uses $360$ matchsticks?",
       "sol": [
        {
         "p": "The number of matchsticks is known and the figure number is not. Set the formula equal to $360$."
        },
        {
         "w": "$1.5n^2 + 1.5n = 360$",
         "r": "Set the expression for $L$ equal to $360$.",
         "m": "M1"
        },
        {
         "w": "$n^2 + n - 240 = 0$, so $(n + 16)(n - 15) = 0$",
         "r": "Divide by $1.5$ and subtract $240$. Then $16$ and $-15$ have product $-240$ and sum $1$.",
         "m": "",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 16$, $q = -15$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$n = 15$, so figure $15$",
         "r": "Reject $n = -16$, because a figure number is positive.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $n + 16$ and $n - 15$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "Figure $15$ needs $1.5 \\times 15 \\times 16$ matchsticks, and that product is $360$."
        }
       ],
       "ans": "Figure $15$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a1-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A cubic model",
     "stem": "| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$\n| $y$ ¦ $-3$ ¦ $0$ ¦ $11$ ¦ $42$ ¦ $105$ ¦ $212$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that a cubic model fits.",
       "sol": [
        {
         "p": "The steps in $x$ are equal. A cubic needs constant third differences, so take differences three times."
        },
        {
         "w": "First differences: $3, 11, 31, 63, 107$",
         "r": "Subtract neighboring outputs, starting with $0 - (-3) = 3$.",
         "m": "M1"
        },
        {
         "w": "Second differences: $8, 20, 32, 44$",
         "r": "Subtract again. They are not constant, so the model is not quadratic.",
         "m": "A1"
        },
        {
         "w": "Third differences: $12, 12, 12$",
         "r": "Subtract again.",
         "m": "R1",
         "rules": [
          [
           "Third differences",
           "for equal steps in $x$, constant third differences mean a cubic",
           "they are all $12$"
          ]
         ],
         "y": "In $ax^3 + bx^2 + cx + d$ with steps of $1$, the third difference is always $6a$."
        },
        {
         "k": "The second differences rise by exactly $12$ each time: $8 + 12 = 20$, $20 + 12 = 32$."
        }
       ],
       "ans": "The third differences are all $12$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find the equation $y = ax^3 + bx^2 + cx + d$.",
       "sol": [
        {
         "p": "A cubic has four unknown numbers. The third difference and the value at $x = 0$ give two at once."
        },
        {
         "h": "Method 1: Use the differences"
        },
        {
         "w": "$6a = 12$, so $a = 2$",
         "r": "The constant third difference equals $6a$.",
         "m": "A1",
         "rules": [
          [
           "Third differences",
           "for equal steps in $x$, constant third differences mean a cubic",
           "the third difference is $12$"
          ]
         ],
         "y": "In $ax^3 + bx^2 + cx + d$ with steps of $1$, the third difference is always $6a$."
        },
        {
         "w": "$d = -3$",
         "r": "It is the output at $x = 0$.",
         "m": "",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "the output at $x = 0$ is $-3$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "$2 + b + c - 3 = 0$, so $b + c = 1$",
         "r": "Substitute the point $(1, 0)$.",
         "m": "M1"
        },
        {
         "w": "$16 + 4b + 2c - 3 = 11$, so $2b + c = -1$",
         "r": "Substitute the point $(2, 11)$, then divide by $2$.",
         "m": "A1"
        },
        {
         "w": "$b = -1 - 1 = -2$ and $c = 1 - (-2) = 3$",
         "r": "Subtract the first equation from the second, then find $c$.",
         "m": ""
        },
        {
         "w": "$y = 2x^3 - 2x^2 + 3x - 3$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "h": "Method 2: Cubic regression"
        },
        {
         "w": "Enter $x$ in List 1 and $y$ in List 2",
         "r": "Use the Statistics menu: CALC, then REG, then X³.",
         "m": "M1"
        },
        {
         "w": "$a = 2$ and $b = -2$",
         "r": "Read the first two coefficients.",
         "m": "A1"
        },
        {
         "w": "$c = 3$ and $d = -3$",
         "r": "Read the last two. A value $R^2 = 1$ shows an exact fit.",
         "m": "A1"
        },
        {
         "w": "$y = 2x^3 - 2x^2 + 3x - 3$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -1 6 -20 230 | fn 2x^3-2x^2+3x-3 | dots 0,-3 1,0 2,11 3,42 4,105 5,212]]",
         "c": "The curve goes through every point in the table."
        },
        {
         "k": "At $x = 5$ the equation gives $250 - 50 + 15 - 3 = 212$, the last table value."
        }
       ],
       "ans": "$y = 2x^3 - 2x^2 + 3x - 3$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "Classifying numbers",
   "skills": "1.12",
   "topic": "Complex numbers",
   "uses": [
    4
   ],
   "goal": "Name the number sets that a number belongs to, from natural numbers to complex numbers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p12-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which number is irrational?",
     "opts": [
      {
       "t": "$0.\\overline{27}$",
       "fb": "A repeating decimal is rational. This one is $\\tfrac{3}{11}$.",
       "ok": false,
       "y": "Took a repeating decimal to be irrational."
      },
      {
       "t": "$\\sqrt{12}$",
       "fb": "$\\sqrt{12} = 2\\sqrt3$, which cannot be written as a fraction of integers.",
       "ok": true
      },
      {
       "t": "$-\\tfrac{22}{7}$",
       "fb": "This is a fraction of integers.",
       "ok": false,
       "y": "Confused this fraction with $\\pi$, which it only approximates."
      },
      {
       "t": "$\\sqrt{16}$",
       "fb": "This is $4$, a natural number.",
       "ok": false,
       "y": "Saw a root sign and did not work it out."
      }
     ],
     "sol": [
      {
       "p": "\"Irrational\" means that it cannot be written as a fraction of integers. Simplify each number before judging it."
      },
      {
       "w": "$\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt3$",
       "r": "Look for a perfect square factor. A root is left over.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$\\sqrt{12} = \\sqrt4 \\cdot \\sqrt3$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "Each of the other three is a fraction of integers",
       "r": "$\\sqrt{16} = \\tfrac41$, $0.\\overline{27} = \\tfrac{3}{11}$, and $-\\tfrac{22}{7}$ is already one.",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "each has integers on top and bottom"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "As a decimal, $\\sqrt{12} = 3.4641\\ldots$ never settles into a repeating block."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p12-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which statement is true?",
     "opts": [
      {
       "t": "Every real number is rational",
       "fb": "$\\pi$ and $\\sqrt2$ are real and irrational.",
       "ok": false,
       "y": "Forgot the irrational numbers, which are real too."
      },
      {
       "t": "Every integer is a rational number",
       "fb": "Any integer $n$ can be written as $\\tfrac{n}{1}$.",
       "ok": true
      },
      {
       "t": "Every rational number is an integer",
       "fb": "$\\tfrac12$ is rational but not an integer.",
       "ok": false,
       "y": "Turned the statement round, although fractions such as $\\tfrac12$ are not integers."
      },
      {
       "t": "Some numbers are both rational and irrational",
       "fb": "Irrational means \"not rational\", so no number is both.",
       "ok": false,
       "y": "Missed that \"irrational\" is defined as \"not rational\"."
      }
     ],
     "sol": [
      {
       "p": "The number sets sit inside one another. Picture which set is inside which, then test each statement."
      },
      {
       "f": "[[geo auto 320 180 | poly 0,0 14,0 14,7 0,7 | part 1,1 9,1 9,6 1,6 | poly 2,1.7 6,1.7 6,4.4 2,4.4 | name 7,6.5 real | name 5,5.2 rational | name 4,3 integers | name 11.5,3.4 irrational]]",
       "c": "Every integer is inside the set of rational numbers."
      },
      {
       "w": "Natural $\\subset$ integer $\\subset$ rational $\\subset$ real",
       "r": "Each set is inside the next one.",
       "rules": [
        [
         "Number sets",
         "natural $\\subset$ integer $\\subset$ rational $\\subset$ real $\\subset$ complex",
         "read the chain from the left"
        ]
       ],
       "y": "Each set is built by adding new numbers to the one before it, so nothing is lost on the way."
      },
      {
       "w": "$n = \\dfrac{n}{1}$",
       "r": "Any integer is a fraction with denominator $1$, so it is rational.",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$p = n$, $q = 1$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "A test: the integer $-4$ is $\\tfrac{-4}{1}$, a fraction of integers."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p12-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which set does $\\sqrt{-25}$ belong to?",
     "opts": [
      {
       "t": "Irrational numbers",
       "fb": "Irrational numbers are real, and this number is not.",
       "ok": false,
       "y": "Put a non-real number among the irrational numbers, which are all real."
      },
      {
       "t": "No set, because it does not exist",
       "fb": "It is not a real number, but it is a complex number.",
       "ok": false,
       "y": "Thought that a number that is not real does not exist."
      },
      {
       "t": "Negative integers",
       "fb": "$(-5)^2 = 25$, so $\\sqrt{-25}$ is not $-5$.",
       "ok": false,
       "y": "Moved the minus sign outside the root."
      },
      {
       "t": "Imaginary numbers",
       "fb": "$\\sqrt{-25} = 5i$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A root of a negative number cannot be a real number. Write it using $i$."
      },
      {
       "w": "$\\sqrt{-25} = 5i$",
       "r": "Take the root of $25$, and the minus sign becomes $i$.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$k = 25$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "Imaginary",
       "r": "No real number has the square $-25$.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u$ is any real number, so $u^2$ cannot be $-25$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "Squaring gives $(5i)^2 = 25i^2 = -25$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$a$ is a rational number that is not $0$, and $b$ is irrational. What can you say about $ab$?",
     "opts": [
      {
       "t": "It can be either one",
       "fb": "This is true for two irrational numbers, such as $\\sqrt2 \\cdot \\sqrt2 = 2$.",
       "ok": false,
       "y": "Used a fact about two irrational numbers, but $a$ is rational."
      },
      {
       "t": "It is always irrational",
       "fb": "If $ab$ were rational, then $b = \\tfrac{ab}{a}$ would be rational too.",
       "ok": true
      },
      {
       "t": "It is always rational",
       "fb": "Try $2 \\cdot \\sqrt3 = 2\\sqrt3$.",
       "ok": false,
       "y": "Expected a rational factor to make the product rational."
      },
      {
       "t": "It is imaginary",
       "fb": "Both numbers are real, so their product is real.",
       "ok": false,
       "y": "Gave a real product an imaginary value."
      }
     ],
     "sol": [
      {
       "p": "\"Always\" is tested by asking what would happen if it failed. Suppose the product is rational."
      },
      {
       "w": "Suppose $ab = r$, where $r$ is rational",
       "r": "Name the product $r$."
      },
      {
       "w": "$b = \\dfrac{r}{a}$",
       "r": "Divide both sides by $a$, which is not $0$."
      },
      {
       "w": "$b$ would be rational",
       "r": "A rational number divided by a rational number is rational. But $b$ is irrational, so this is impossible.",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "a quotient of two fractions of integers is again one"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "For example $3 \\cdot \\sqrt2$ is irrational, and so is $\\tfrac12 \\cdot \\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sort the numbers",
     "stem": "Consider $-3$, $\\;0$, $\\;\\tfrac58$, $\\;\\sqrt7$, $\\;2i$, $\\;\\sqrt{49}$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Which are integers?",
       "sol": [
        {
         "p": "Some numbers are written in a disguise. Simplify each one, then ask if it is a whole number or its negative."
        },
        {
         "w": "$\\sqrt{49} = 7$",
         "r": "Simplify each number before you classify it.",
         "m": "M1"
        },
        {
         "w": "$-3$, $0$ and $\\sqrt{49}$",
         "r": "Integers are the whole numbers and their negatives.",
         "m": "A1",
         "rules": [
          [
           "Number sets",
           "natural $\\subset$ integer $\\subset$ rational $\\subset$ real $\\subset$ complex",
           "the integers come after the natural numbers"
          ]
         ],
         "y": "Each set is built by adding new numbers to the one before it, so nothing is lost on the way."
        },
        {
         "f": "[[nl -4 8 1 | {-3} U {0} U {0.625} U {2.646} U {7}]]",
         "c": "The real numbers in the list, from −3 to √49 = 7. The number 2i is not on the line."
        },
        {
         "k": "The others fail: $\\tfrac58$ is between $0$ and $1$, $\\sqrt7$ is between $2$ and $3$, and $2i$ is not real."
        }
       ],
       "ans": "$-3$, $0$, $\\sqrt{49}$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Which are real but not rational?",
       "sol": [
        {
         "p": "Look for a real number that no fraction can equal. A root of a number that is not a perfect square is one."
        },
        {
         "w": "$\\sqrt7$",
         "r": "$7$ is not a perfect square, so $\\sqrt7$ is not a fraction of integers.",
         "m": "A1",
         "rules": [
          [
           "Irrational number",
           "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
           "$\\sqrt7 = 2.6457\\ldots$"
          ]
         ],
         "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
        },
        {
         "k": "Its square is $7$, which lies between $4$ and $9$, so it is not a whole number."
        }
       ],
       "ans": "$\\sqrt7$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "Which are not real?",
       "sol": [
        {
         "p": "A number is not real when its square is negative. Only one number in the list involves $i$."
        },
        {
         "w": "$2i$",
         "r": "No real number has a negative square, and $(2i)^2 = -4$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$, so $(2i)^2 = 4(-1)$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "k": "Every other number in the list has a place on the number line."
        }
       ],
       "ans": "$2i$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Every set",
     "stem": "List **every** set that contains the number. Choose from natural, whole, integer, rational, irrational, real, imaginary.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$-\\sqrt{36}$",
       "sol": [
        {
         "p": "Work out the value first. The sets depend on the number, not on the way it is written."
        },
        {
         "w": "$-\\sqrt{36} = -6$",
         "r": "Find the root first, then apply the minus sign.",
         "m": "M1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$\\sqrt{36} = 6$ because $6^2 = 36$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "f": "[[geo auto 330 170 | plain 0,0 10,0 10,5 0,5 | poly 0.35,0.35 6.75,0.35 6.75,4.05 0.35,4.05 | part 0.7,0.7 3.7,0.7 3.7,3.1 0.7,3.1 | plain 10.6,0 15,0 15,5 10.6,5 | name 5,4.5 rational | name 3.5,3.5 integer | name 2.2,2.6 natural | name 12.8,4.5 irrational | dot 1.85,1.5 | tag 1.85,1.5 e 10 | dot 4.95,1.9 | tag 4.95,1.9 e −6 | dot 4.95,0.9 | tag 4.95,0.9 e −9]]",
         "c": "Every number in an inner box also belongs to the boxes around it."
        },
        {
         "w": "Integer, rational, real",
         "r": "It is negative, so it is not natural or whole.",
         "m": "A1",
         "rules": [
          [
           "Number sets",
           "natural $\\subset$ integer $\\subset$ rational $\\subset$ real $\\subset$ complex",
           "$-6$ is first reached at the integers"
          ]
         ],
         "y": "Each set is built by adding new numbers to the one before it, so nothing is lost on the way."
        },
        {
         "k": "As a fraction it is $\\tfrac{-6}{1}$, and it sits left of $0$ on the number line."
        }
       ],
       "ans": "Integer, rational, real"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(\\sqrt5)(\\sqrt{20})$",
       "sol": [
        {
         "p": "Two irrational-looking roots can multiply to something simple. Multiply before you classify."
        },
        {
         "w": "$(\\sqrt5)(\\sqrt{20}) = \\sqrt{100} = 10$",
         "r": "Put both numbers under one root.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "read from right to left, with $5$ and $20$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "Natural, whole, integer, rational, real",
         "r": "$10$ is a counting number.",
         "m": "A1",
         "rules": [
          [
           "Number sets",
           "natural $\\subset$ integer $\\subset$ rational $\\subset$ real $\\subset$ complex",
           "a natural number is in every later set"
          ]
         ],
         "y": "Each set is built by adding new numbers to the one before it, so nothing is lost on the way."
        },
        {
         "k": "Since $\\sqrt{20} = 2\\sqrt5$, the product is $2 \\times 5 = 10$."
        }
       ],
       "ans": "Natural, whole, integer, rational, real"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$(3i)^2$",
       "sol": [
        {
         "p": "Squaring acts on the $3$ and on the $i$. The result may belong to different sets from $3i$ itself."
        },
        {
         "w": "$(3i)^2 = 3^2 \\times i^2 = -9$",
         "r": "Square both factors.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$(3i)^2$ with the two factors $3$ and $i$"
          ],
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\nThe number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "Integer, rational, real",
         "r": "$-9$ is a negative whole number, so it is not imaginary.",
         "m": "A1"
        },
        {
         "k": "Also $3i \\times 3i = 9i^2 = -9$."
        }
       ],
       "ans": "Integer, rational, real"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "True or false?",
     "stem": "Decide whether each statement is true. Give a reason or a counterexample.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The sum of two irrational numbers is always irrational.",
       "sol": [
        {
         "p": "\"Always\" can be broken by one example. Look for two irrational numbers that cancel each other."
        },
        {
         "w": "Take $\\sqrt2$ and $-\\sqrt2$, which are both irrational",
         "r": "One counterexample is enough.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt2 + (-\\sqrt2) = 0$, which is rational, so the statement is false",
         "r": "$0 = \\tfrac01$ is a fraction of integers.",
         "m": "A1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p = 0$, $q = 1$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "k": "Another pair also works: $(1 + \\sqrt3) + (1 - \\sqrt3) = 2$."
        }
       ],
       "ans": "False"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "If $n$ is a natural number, then $\\sqrt{n}$ is either a natural number or irrational.",
       "sol": [
        {
         "p": "There are two cases for a natural number: it is a perfect square or it is not. Treat each one."
        },
        {
         "w": "If $n$ is a perfect square, then $\\sqrt{n}$ is a natural number",
         "r": "For example, $\\sqrt9 = 3$.",
         "m": "R1"
        },
        {
         "w": "If $n$ is not a perfect square, then $\\sqrt{n}$ is irrational, so the statement is true",
         "r": "Suppose $\\sqrt{n} = \\tfrac{p}{q}$ in lowest terms with $q > 1$. Then $n = \\tfrac{p^2}{q^2}$ is also in lowest terms, so it is not a whole number.",
         "m": "A1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "this shows that no fraction can be $\\sqrt{n}$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "k": "The first few roots fit: $\\sqrt1 = 1$, $\\sqrt2$ and $\\sqrt3$ are irrational, $\\sqrt4 = 2$."
        }
       ],
       "ans": "True"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Show that $0.\\overline{36}$ is rational.",
       "sol": [
        {
         "p": "A repeating decimal has an endless tail. Shift it by one whole block, so that two tails match and can be subtracted."
        },
        {
         "w": "Let $x = 0.363636\\ldots$",
         "r": "Name the number. The repeating block has $2$ digits.",
         "m": ""
        },
        {
         "w": "$100x = 36.363636\\ldots$",
         "r": "Multiply by $100$ to move one block past the decimal point.",
         "m": "M1",
         "rules": [
          [
           "Repeating decimal",
           "if a block of $n$ digits repeats, $10^n x - x$ is a whole number",
           "$n = 2$"
          ]
         ],
         "y": "Moving one full block lines up the endless tails, so subtracting removes them."
        },
        {
         "w": "$100x - x = 36$, so $99x = 36$",
         "r": "Subtract. The repeating parts cancel.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{36}{99} = \\dfrac{4}{11}$",
         "r": "Divide by $99$ and simplify. It is a fraction of integers.",
         "m": "A1",
         "rules": [
          [
           "Rational number",
           "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
           "$p = 4$, $q = 11$"
          ]
         ],
         "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
        },
        {
         "k": "Dividing, $4 \\div 11 = 0.363636\\ldots$, the number we started with."
        }
       ],
       "ans": "$0.\\overline{36} = \\tfrac{4}{11}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 13,
   "title": "Adding, subtracting and multiplying complex numbers",
   "skills": "1.13",
   "topic": "Complex numbers",
   "uses": [
    12
   ],
   "goal": "Combine complex numbers and write the result in the form $a + bi$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p13-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "In $z = 7 - 4i$, what is the imaginary part of $z$?",
     "opts": [
      {
       "t": "$4$",
       "fb": "Keep the sign: $7 - 4i = 7 + (-4)i$.",
       "ok": false,
       "y": "Lost the minus sign that belongs to the term."
      },
      {
       "t": "$-4$",
       "fb": "The imaginary part is the real number that multiplies $i$.",
       "ok": true
      },
      {
       "t": "$-4i$",
       "fb": "The imaginary part does not include $i$.",
       "ok": false,
       "y": "Kept the $i$ as part of the answer."
      },
      {
       "t": "$7$",
       "fb": "This is the real part.",
       "ok": false,
       "y": "Gave the real part."
      }
     ],
     "sol": [
      {
       "p": "A complex number has a real part and an imaginary part. The imaginary part is the number in front of $i$."
      },
      {
       "f": "[[plot -2 9 -6 3 | grid | arr 0,0 7,-4 | pt 7,-4 e 7 − 4i | xl real part | yl imaginary part]]",
       "c": "The real part is read along the horizontal axis and the imaginary part along the vertical axis."
      },
      {
       "w": "$7 - 4i = 7 + (-4)i$",
       "r": "Write the subtraction as adding a negative."
      },
      {
       "w": "The imaginary part is $-4$",
       "r": "It is the real number that multiplies $i$, without the $i$.",
       "rules": [
        [
         "Adding complex numbers",
         "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
         "the real part is $7$ and the imaginary part is $-4$"
        ]
       ],
       "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
      },
      {
       "k": "On the diagram the point is $4$ units below the horizontal axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p13-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(3 + 2i)(3 + 2i)$?",
     "opts": [
      {
       "t": "$9 + 4i$",
       "fb": "Squaring a sum also gives a middle term, $12i$.",
       "ok": false,
       "y": "Squared each term and left out the middle ones."
      },
      {
       "t": "$13 + 12i$",
       "fb": "$4i^2$ is $-4$, not $+4$.",
       "ok": false,
       "y": "Added $4$ instead of taking it away."
      },
      {
       "t": "$5 + 12i$",
       "fb": "$9 + 12i + 4i^2 = 9 + 12i - 4$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "The two middle terms are equal, so they add to $12i$.",
       "ok": false,
       "y": "Thought that the two middle terms cancel."
      }
     ],
     "sol": [
      {
       "p": "Multiply the two brackets term by term, then use what $i^2$ equals."
      },
      {
       "w": "$(3 + 2i)(3 + 2i) = 9 + 6i + 6i + 4i^2$",
       "r": "Multiply each term by each term.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "four products in all"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= 9 + 12i + 4(-1)$",
       "r": "Combine $6i + 6i$, and replace $i^2$.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$i^2 = -1$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$= 5 + 12i$",
       "r": "Combine the real parts."
      },
      {
       "k": "The modulus of a square is the modulus squared, and $|5 + 12i| = 13 = (\\sqrt{13})^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p13-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $i^{23}$?",
     "opts": [
      {
       "t": "$i$",
       "fb": "This is $i^{21}$ or $i^{25}$.",
       "ok": false,
       "y": "Used a remainder of $1$ instead of $3$."
      },
      {
       "t": "$1$",
       "fb": "This is $i^{24}$.",
       "ok": false,
       "y": "Treated $23$ as a multiple of $4$."
      },
      {
       "t": "$-i$",
       "fb": "The powers repeat every $4$, and $23 = 4 \\cdot 5 + 3$, so $i^{23} = i^3$.",
       "ok": true
      },
      {
       "t": "$-1$",
       "fb": "This is $i^{22}$.",
       "ok": false,
       "y": "Used a remainder of $2$."
      }
     ],
     "sol": [
      {
       "p": "Powers of $i$ go round in a cycle of four. Only the remainder after dividing by $4$ matters."
      },
      {
       "f": "[[plot -2 2 -2 2 | grid | pt 1,0 ne 1 | pt 0,1 ne i | pt -1,0 nw −1 | pt 0,-1 se −i | xl real part | yl imaginary part]]",
       "c": "Each power of i moves one quarter turn: i, −1, −i, 1, and then it repeats."
      },
      {
       "w": "$i^1 = i$, $\\; i^2 = -1$, $\\; i^3 = -i$, $\\; i^4 = 1$",
       "r": "The powers repeat every $4$.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$i^2 = -1$, then multiply by $i$ each time"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$23 = 4 \\times 5 + 3$",
       "r": "Divide the exponent by $4$. The remainder is $3$."
      },
      {
       "w": "$i^{23} = (i^4)^5 \\times i^3 = -i$",
       "r": "Each full cycle is $1$.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(i^4)^5 = i^{20}$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "One more factor of $i$ gives $i^{24} = 1$, and $-i \\times i = -i^2 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$a$ and $b$ are real, and $(a + 2) + (b - 1)i = 5 + 6i$. What are $a$ and $b$?",
     "opts": [
      {
       "t": "There is not enough information",
       "fb": "One complex equation gives two real equations.",
       "ok": false,
       "y": "Did not see that one complex equation is two real ones."
      },
      {
       "t": "$a = 3$, $b = 5$",
       "fb": "$b - 1 = 6$ gives $b = 7$.",
       "ok": false,
       "y": "Subtracted $1$ again instead of adding it."
      },
      {
       "t": "$a = 7$, $b = 5$",
       "fb": "Undo the $+2$ by subtracting and the $-1$ by adding.",
       "ok": false,
       "y": "Matched the parts the wrong way round, adding instead of subtracting."
      },
      {
       "t": "$a = 3$, $b = 7$",
       "fb": "The real parts match, and the imaginary parts match.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two complex numbers are equal only if both parts match. That gives one equation for each unknown."
      },
      {
       "w": "$a + 2 = 5$, so $a = 3$",
       "r": "Set the real parts equal.",
       "rules": [
        [
         "Equal complex numbers",
         "$a + bi = c + di$ only when $a = c$ and $b = d$",
         "the real parts are $a + 2$ and $5$"
        ]
       ],
       "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
      },
      {
       "w": "$b - 1 = 6$, so $b = 7$",
       "r": "Set the imaginary parts equal."
      },
      {
       "k": "Putting them back, $(3 + 2) + (7 - 1)i = 5 + 6i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Combine",
     "stem": "Let $z = 4 - 3i$ and $w = -1 + 5i$. Write each in the form $a + bi$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$z + w$",
       "sol": [
        {
         "p": "Real parts go with real parts and imaginary parts with imaginary parts, like collecting like terms."
        },
        {
         "w": "$(4 - 1) + (-3 + 5)i = 3 + 2i$",
         "r": "Add the real parts, then the imaginary parts.",
         "m": "A1",
         "rules": [
          [
           "Adding complex numbers",
           "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
           "the parts are $4$, $-3$ and $-1$, $5$"
          ]
         ],
         "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
        },
        {
         "f": "[[plot -3 6 -5 7 | grid | arr 0,0 4,-3 | arr 0,0 -1,5 | arr 0,0 3,2 | guide 4,-3 3,2 | guide -1,5 3,2 | pt 4,-3 e z | pt -1,5 n w | pt 3,2 e z + w | xl real part | yl imaginary part]]",
         "c": "Adding works like putting the two arrows end to end."
        },
        {
         "k": "Taking $w$ away again gives $(3 + 1) + (2 - 5)i = 4 - 3i$, which is $z$."
        }
       ],
       "ans": "$3 + 2i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$2z - w$",
       "sol": [
        {
         "p": "Double $z$ first. The minus sign then reaches both parts of $w$."
        },
        {
         "w": "$2(4 - 3i) - (-1 + 5i) = 8 - 6i + 1 - 5i$",
         "r": "Substitute, multiply by $2$ and subtract **both** parts of $w$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2$ and $-1$ each multiply both terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= 9 - 11i$",
         "r": "Combine the real parts and the imaginary parts.",
         "m": "A1",
         "rules": [
          [
           "Adding complex numbers",
           "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
           "$8 + 1$ and $-6 - 5$"
          ]
         ],
         "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
        },
        {
         "k": "Adding $w$ back gives $8 - 6i$, which is $2z$."
        }
       ],
       "ans": "$9 - 11i$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$zw$",
       "sol": [
        {
         "p": "A product of complex numbers expands like two brackets. Then $i^2$ turns the last term into a real number."
        },
        {
         "w": "$(4 - 3i)(-1 + 5i) = -4 + 20i + 3i - 15i^2$",
         "r": "Multiply each term by each term.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products in all"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= -4 + 23i - 15(-1)$",
         "r": "Combine $20i + 3i$, and replace $i^2$.",
         "m": "",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$= 11 + 23i$",
         "r": "Combine $-4 + 15$.",
         "m": "A1"
        },
        {
         "k": "The moduli multiply too: $25$ times $26$ is $650$, which equals $11^2 + 23^2$."
        }
       ],
       "ans": "$11 + 23i$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Powers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand $(2 - i)^3$.",
       "sol": [
        {
         "p": "A cube is a square times one more factor. Do it in two steps, or use the binomial pattern."
        },
        {
         "h": "Method 1: Multiply in two steps"
        },
        {
         "w": "$(2 - i)^2 = 4 - 4i + i^2 = 3 - 4i$",
         "r": "Square first.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 2$, $b = i$, with the minus sign"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$(3 - 4i)(2 - i) = 6 - 3i - 8i + 4i^2$",
         "r": "Multiply the square by the third factor.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products in all"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= 2 - 11i$",
         "r": "Replace $4i^2$ with $-4$ and combine.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "h": "Method 2: Binomial pattern"
        },
        {
         "w": "$(2 - i)^3 = 2^3 - 3(2^2)i + 3(2)i^2 - i^3$",
         "r": "Use the coefficients $1, 3, 3, 1$ with alternating signs.",
         "m": "M1",
         "rules": [
          [
           "Cube of a binomial",
           "$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$",
           "$a = 2$, $b = i$, with the minus sign"
          ]
         ],
         "y": "Multiply $(a \\pm b)^2$ by $(a \\pm b)$ once more. Each middle term then appears three times."
        },
        {
         "w": "$= 8 - 12i - 6 + i$",
         "r": "Use $i^2 = -1$ and $-i^3 = i$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$ and $i^3 = -i$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$= 2 - 11i$",
         "r": "Combine like parts.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Cubing also cubes the modulus, so $2^2 + 11^2$ should be $5^3$, and both are $125$."
        }
       ],
       "ans": "$2 - 11i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Simplify $i^{10} + i^{11} + i^{12} + i^{13}$.",
       "sol": [
        {
         "p": "Four powers in a row go once round the cycle. Reduce each one, or take out the smallest power."
        },
        {
         "h": "Method 1: Use the cycle of powers"
        },
        {
         "f": "[[geo auto 230 220 | circ 0,0 1 | arr -1.4,0 1.45,0 | arr 0,-1.4 0,1.45 | pt 1,0 ne 1 | pt 0,1 ne i | pt -1,0 nw −1 | pt 0,-1 se −i | tag 1.45,0 e Re | tag 0,1.45 n Im]]",
         "c": "Each multiplication by $i$ is a quarter turn, so four powers in a row cancel."
        },
        {
         "w": "$i^{10} = -1$, $\\; i^{11} = -i$, $\\; i^{12} = 1$, $\\; i^{13} = i$",
         "r": "Divide each exponent by $4$ and use the remainder.",
         "m": "M1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$, $i^3 = -i$, $i^4 = 1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$-1 - i + 1 + i = 0$",
         "r": "Add the four values.",
         "m": "A1"
        },
        {
         "h": "Method 2: Factor"
        },
        {
         "w": "$i^{10}(1 + i + i^2 + i^3)$",
         "r": "Take out the common factor $i^{10}$.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$i^{13} = i^{10} \\cdot i^3$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$= i^{10}(1 + i - 1 - i) = i^{10} \\times 0 = 0$",
         "r": "The four terms in the bracket cancel in pairs.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "Any four powers in a row are the same four numbers, $i$, $-1$, $-i$ and $1$, which cancel."
        }
       ],
       "ans": "$0$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Compare parts",
     "stem": "$a$ and $b$ are real numbers.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$ and $b$ if $(a + 3i)(2 - i) = 13 + bi$.",
       "sol": [
        {
         "p": "Expand the left side, then match it with the right side part by part."
        },
        {
         "w": "$(a + 3i)(2 - i) = 2a - ai + 6i - 3i^2$",
         "r": "Expand the left side.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products in all"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= (2a + 3) + (6 - a)i$",
         "r": "Use $-3i^2 = 3$, then group the parts.",
         "m": "",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$2a + 3 = 13$, so $a = 5$",
         "r": "Set the real parts equal.",
         "m": "A1",
         "rules": [
          [
           "Equal complex numbers",
           "$a + bi = c + di$ only when $a = c$ and $b = d$",
           "the right side is $13 + bi$"
          ]
         ],
         "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
        },
        {
         "w": "$b = 6 - a = 1$",
         "r": "Set the imaginary parts equal.",
         "m": "A1"
        },
        {
         "k": "With these values, $(5 + 3i)(2 - i) = 10 - 5i + 6i + 3 = 13 + i$."
        }
       ],
       "ans": "$a = 5$, $b = 1$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find both square roots of $-5 + 12i$ by solving $(a + bi)^2 = -5 + 12i$.",
       "sol": [
        {
         "p": "A square root of $-5 + 12i$ is a number whose square is that. Expand the square and match both parts."
        },
        {
         "w": "$(a + bi)^2 = (a^2 - b^2) + 2abi$",
         "r": "Expand the square and group the parts.",
         "m": "",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a$ with $bi$, and $(bi)^2 = -b^2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$a^2 - b^2 = -5$ and $2ab = 12$",
         "r": "Compare the real parts and the imaginary parts.",
         "m": "M1",
         "rules": [
          [
           "Equal complex numbers",
           "$a + bi = c + di$ only when $a = c$ and $b = d$",
           "the real part is $-5$ and the imaginary part is $12$"
          ]
         ],
         "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
        },
        {
         "w": "$b = \\dfrac{6}{a}$, so $a^2 - \\dfrac{36}{a^2} = -5$",
         "r": "Solve the second equation for $b$ and substitute into the first.",
         "m": "M1"
        },
        {
         "w": "$a^4 + 5a^2 - 36 = 0$",
         "r": "Multiply every term by $a^2$ and add $5a^2$ to both sides.",
         "m": ""
        },
        {
         "w": "$(a^2 + 9)(a^2 - 4) = 0$",
         "r": "The numbers $9$ and $-4$ have product $-36$ and sum $5$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "the variable is $a^2$, with $p = 9$, $q = -4$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$a^2 = 4$, so $a = \\pm 2$",
         "r": "Reject $a^2 = -9$, because $a$ is real.",
         "m": ""
        },
        {
         "w": "$a = 2$ gives $b = 3$, and $a = -2$ gives $b = -3$, so the roots are $2 + 3i$ and $-2 - 3i$",
         "r": "Substitute into $b = \\tfrac6a$.",
         "m": "A1"
        },
        {
         "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 2,3 | dot 2,3 | tag 2,3 ne 2 + 3i | arr 0,0 -2,-3 | dot -2,-3 | tag -2,-3 sw −2 − 3i]]",
         "c": "The two square roots are opposite each other."
        },
        {
         "k": "Squaring, $(2 + 3i)^2 = 4 + 12i - 9 = -5 + 12i$."
        }
       ],
       "ans": "$2 + 3i$ and $-2 - 3i$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Conjugate, modulus and division",
   "skills": "1.13, 1.14",
   "topic": "Complex numbers",
   "uses": [
    13
   ],
   "goal": "Find the conjugate and the modulus of a complex number, and use the conjugate to divide.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p14-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the complex conjugate of $-3 + 8i$?",
     "opts": [
      {
       "t": "$-3 - 8i$",
       "fb": "Only the sign of the imaginary part changes.",
       "ok": true
      },
      {
       "t": "$8 - 3i$",
       "fb": "The parts do not swap places.",
       "ok": false,
       "y": "Swapped the two parts."
      },
      {
       "t": "$3 + 8i$",
       "fb": "This changes the wrong part.",
       "ok": false,
       "y": "Changed the real part instead of the imaginary part."
      },
      {
       "t": "$3 - 8i$",
       "fb": "The real part keeps its sign.",
       "ok": false,
       "y": "Changed the sign of the real part as well."
      }
     ],
     "sol": [
      {
       "p": "The conjugate is the mirror partner of a complex number. Exactly one sign changes."
      },
      {
       "f": "[[plot -6 3 -10 10 | grid | arr 0,0 -3,8 | arr 0,0 -3,-8 | pt -3,8 w −3 + 8i | pt -3,-8 w −3 − 8i | xl real part | yl imaginary part]]",
       "c": "The conjugate is the reflection in the real axis."
      },
      {
       "w": "$-3 + 8i$ becomes $-3 - 8i$",
       "r": "Change the sign of the imaginary part only.",
       "rules": [
        [
         "Complex conjugate",
         "the conjugate of $a + bi$ is $a - bi$",
         "$a = -3$, $b = 8$"
        ]
       ],
       "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
      },
      {
       "k": "The product of the pair is real: $(-3)^2 + 8^2 = 73$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p14-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $|5 - 12i|$?",
     "opts": [
      {
       "t": "$17$",
       "fb": "Adding the parts is not the same as using the Pythagorean theorem.",
       "ok": false,
       "y": "Added the lengths of the two legs."
      },
      {
       "t": "$-7$",
       "fb": "The modulus is a distance from $0$, so it is not negative.",
       "ok": false,
       "y": "Allowed a distance to be negative."
      },
      {
       "t": "$13$",
       "fb": "$\\sqrt{5^2 + 12^2} = \\sqrt{169}$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{-119}$",
       "fb": "Square the number $-12$, not $-12i$. The parts are added.",
       "ok": false,
       "y": "Squared $-12i$ instead of $-12$."
      }
     ],
     "sol": [
      {
       "p": "The modulus is the distance from $0$. The two parts are the legs of a right triangle."
      },
      {
       "f": "[[plot -2 8 -14 2 | grid | seg 0,0 5,-12 cc | guide 0,0 5,0 | guide 5,0 5,-12 | tag 2.5,0 n 5 | tag 5,-6 e 12 | pt 5,-12 w 5 − 12i | xl real part | yl imaginary part]]",
       "c": "The modulus is the distance from 0, the hypotenuse of a triangle with legs 5 and 12."
      },
      {
       "w": "$|5 - 12i| = \\sqrt{5^2 + (-12)^2}$",
       "r": "Square each part, without the $i$.",
       "rules": [
        [
         "Modulus",
         "$|a + bi| = \\sqrt{a^2 + b^2}$",
         "the parts are $5$ and $-12$"
        ]
       ],
       "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
      },
      {
       "w": "$= \\sqrt{169} = 13$",
       "r": "Add, then take the root."
      },
      {
       "k": "A distance must be at least as long as each leg and no longer than $5 + 12 = 17$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p14-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To write $\\dfrac{4 + i}{2 - 3i}$ in the form $a + bi$, what do you multiply the top and bottom by?",
     "opts": [
      {
       "t": "$4 - i$",
       "fb": "This is the conjugate of the numerator, so $i$ stays in the denominator.",
       "ok": false,
       "y": "Used the conjugate of the top instead of the bottom."
      },
      {
       "t": "$2 - 3i$",
       "fb": "$(2 - 3i)^2$ still contains $i$.",
       "ok": false,
       "y": "Multiplied by the denominator itself."
      },
      {
       "t": "$2 + 3i$",
       "fb": "The conjugate of the denominator makes the denominator real.",
       "ok": true
      },
      {
       "t": "$3i$",
       "fb": "This leaves $i$ in the denominator.",
       "ok": false,
       "y": "Cancelled only the imaginary term."
      }
     ],
     "sol": [
      {
       "p": "Division is finished when $i$ is gone from the bottom. Look at the denominator, not the numerator."
      },
      {
       "w": "$(2 - 3i)(2 + 3i) = 4 - 9i^2 = 13$",
       "r": "Multiply the denominator by its conjugate.",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = 2$, $b = -3$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "Multiply the top and bottom by $2 + 3i$",
       "r": "The new denominator is the real number $13$.",
       "rules": [
        [
         "Equivalent fractions",
         "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
         "the same factor goes on top and bottom"
        ]
       ],
       "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
      },
      {
       "k": "The other choices leave an $i$ below: $(2 - 3i)^2 = -5 - 12i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p14-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A complex number $z$ satisfies $z = \\overline{z}$, where $\\overline{z}$ is the conjugate. What can you conclude?",
     "opts": [
      {
       "t": "$z$ is real",
       "fb": "$a + bi = a - bi$ gives $2bi = 0$, so $b = 0$.",
       "ok": true
      },
      {
       "t": "This is impossible",
       "fb": "It is true for every real number.",
       "ok": false,
       "y": "Missed that every real number works."
      },
      {
       "t": "$z$ is a multiple of $i$",
       "fb": "For those, $\\overline{z} = -z$.",
       "ok": false,
       "y": "Chose the numbers whose conjugate is their opposite."
      },
      {
       "t": "$z$ is $0$",
       "fb": "Any real number works, for example $z = 7$.",
       "ok": false,
       "y": "Took the one example $0$ for the only one."
      }
     ],
     "sol": [
      {
       "p": "Write both sides with a real part and an imaginary part, then compare them."
      },
      {
       "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 3,2 | dot 3,2 | tag 3,2 ne z | arr 0,0 3,-2 | dot 3,-2 | tag 3,-2 se conjugate | dash 3,-2 3,2 | tag 1.6,0 n a | tag 3,1 e b]]",
       "c": "Let $a$ be the real part and let $b$ be the imaginary part. The conjugate is the reflection in the real axis."
      },
      {
       "w": "$a + bi = a - bi$",
       "r": "Write $z = a + bi$ with real numbers $a$ and $b$."
      },
      {
       "w": "$2bi = 0$, so $b = 0$",
       "r": "Subtract $a$ from both sides and add $bi$ to both sides.",
       "rules": [
        [
         "Equal complex numbers",
         "$a + bi = c + di$ only when $a = c$ and $b = d$",
         "the imaginary parts $b$ and $-b$ must match"
        ]
       ],
       "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
      },
      {
       "w": "$z$ is real",
       "r": "With no imaginary part, only $a$ is left."
      },
      {
       "k": "The number $7$ is its own conjugate, but $7 + i$ is not."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Conjugate and modulus",
     "stem": "Let $z = 6 - 2i$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down $\\overline{z}$.",
       "sol": [
        {
         "p": "\"Write down\" means no working: change the sign of the imaginary part."
        },
        {
         "w": "$\\overline{z} = 6 + 2i$",
         "r": "Change $-2i$ to $+2i$.",
         "m": "A1",
         "rules": [
          [
           "Complex conjugate",
           "the conjugate of $a + bi$ is $a - bi$",
           "$a = 6$, $b = -2$"
          ]
         ],
         "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
        },
        {
         "f": "[[plot -2 8 -4 4 | grid | arr 0,0 6,-2 | arr 0,0 6,2 | pt 6,-2 s z | pt 6,2 n conjugate of z | xl real part | yl imaginary part]]",
         "c": ""
        },
        {
         "k": "The two add to $12$, a real number."
        }
       ],
       "ans": "$6 + 2i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $z\\,\\overline{z}$.",
       "sol": [
        {
         "p": "A number times its conjugate is a sum times a difference, so the $i$ terms should cancel."
        },
        {
         "h": "Method 1: Expand"
        },
        {
         "w": "$(6 - 2i)(6 + 2i) = 36 + 12i - 12i - 4i^2$",
         "r": "Multiply each term by each term.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products in all"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= 36 + 4 = 40$",
         "r": "The $i$ terms cancel, and $-4i^2 = 4$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "h": "Method 2: Use the conjugate rule"
        },
        {
         "w": "$(6 - 2i)(6 + 2i) = 6^2 + 2^2$",
         "r": "Square the two parts and add.",
         "m": "M1",
         "rules": [
          [
           "Conjugate product",
           "$(a + bi)(a - bi) = a^2 + b^2$",
           "$a = 6$, $b = 2$"
          ]
         ],
         "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
        },
        {
         "w": "$= 36 + 4 = 40$",
         "r": "Add the squares.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The result must be real and positive, and it is the square of the distance from $0$."
        }
       ],
       "ans": "$40$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find $|z|$ in simplest form.",
       "sol": [
        {
         "p": "The modulus needs only the two parts. \"Simplest form\" means take out any square factor."
        },
        {
         "w": "$|z| = \\sqrt{6^2 + (-2)^2} = \\sqrt{40}$",
         "r": "Square each part and add.",
         "m": "M1",
         "rules": [
          [
           "Modulus",
           "$|a + bi| = \\sqrt{a^2 + b^2}$",
           "the parts are $6$ and $-2$"
          ]
         ],
         "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
        },
        {
         "w": "$= \\sqrt{4 \\times 10} = 2\\sqrt{10}$",
         "r": "Take out the square factor $4$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$\\sqrt{40} = \\sqrt4 \\cdot \\sqrt{10}$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "Its square is $40$, which matches $z$ times its conjugate from part (b)."
        }
       ],
       "ans": "$2\\sqrt{10}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Divide",
     "stem": "Write each in the form $a + bi$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\dfrac{7 + 4i}{1 + 2i}$",
       "sol": [
        {
         "p": "There is an $i$ in the denominator. The conjugate of the denominator removes it."
        },
        {
         "w": "$\\dfrac{7 + 4i}{1 + 2i} \\times \\dfrac{1 - 2i}{1 - 2i}$",
         "r": "Multiply the top and bottom by the conjugate.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "the factor is $1 - 2i$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$= \\dfrac{7 - 14i + 4i - 8i^2}{1 - 4i^2}$",
         "r": "Expand the numerator and the denominator.",
         "m": "",
         "rules": [
          [
           "Conjugate product",
           "$(a + bi)(a - bi) = a^2 + b^2$",
           "the bottom has $a = 1$, $b = 2$"
          ]
         ],
         "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
        },
        {
         "w": "$= \\dfrac{15 - 10i}{5}$",
         "r": "The top is $7 + 8 - 10i$ and the bottom is $1 + 4$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$= 3 - 2i$",
         "r": "Divide both parts by $5$.",
         "m": "A1"
        },
        {
         "k": "Division is undone by multiplication: $(3 - 2i)(1 + 2i)$ expands to the numerator $7 + 4i$."
        }
       ],
       "ans": "$3 - 2i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\dfrac{5}{3 - i} + \\dfrac{i}{2}$",
       "sol": [
        {
         "p": "Two fractions can be added only when both are simple. Clear the $i$ from the first denominator before adding."
        },
        {
         "w": "$\\dfrac{5}{3 - i} \\times \\dfrac{3 + i}{3 + i} = \\dfrac{5(3 + i)}{9 - i^2}$",
         "r": "Multiply by the conjugate of the denominator.",
         "m": "M1",
         "rules": [
          [
           "Conjugate product",
           "$(a + bi)(a - bi) = a^2 + b^2$",
           "$a = 3$, $b = -1$"
          ]
         ],
         "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
        },
        {
         "w": "$= \\dfrac{5(3 + i)}{10} = \\dfrac{3 + i}{2}$",
         "r": "Use $9 - i^2 = 10$, then divide top and bottom by $5$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$\\dfrac{3 + i}{2} + \\dfrac{i}{2} = \\dfrac{3 + 2i}{2} = \\tfrac32 + i$",
         "r": "Add over the common denominator $2$.",
         "m": "A1",
         "rules": [
          [
           "Adding fractions",
           "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
           "$c = 2$"
          ]
         ],
         "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
        },
        {
         "k": "Multiplying the first part back, $\\tfrac{3 + i}{2}(3 - i) = \\tfrac{10}{2} = 5$."
        }
       ],
       "ans": "$\\tfrac32 + i$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve for z",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $(1 + i)z = 6 - 2i + z$, giving $z$ in the form $a + bi$.",
       "sol": [
        {
         "p": "The unknown $z$ is on both sides. Collect every $z$ term on the left, factor it out, then divide."
        },
        {
         "w": "$(1 + i)z - z = 6 - 2i$",
         "r": "Subtract $z$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$iz = 6 - 2i$",
         "r": "Take out the factor $z$, since $1 + i - 1 = i$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read from right to left"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$z = \\dfrac{6 - 2i}{i} \\times \\dfrac{-i}{-i}$",
         "r": "Divide by $i$, then multiply by the conjugate of $i$.",
         "m": "M1",
         "rules": [
          [
           "Equivalent fractions",
           "$\\dfrac{a}{b} = \\dfrac{ak}{bk}$, for $k \\ne 0$",
           "the factor is $-i$"
          ]
         ],
         "y": "Cutting every piece into $k$ smaller ones gives $k$ times as many pieces of the same whole."
        },
        {
         "w": "$z = \\dfrac{-6i + 2i^2}{-i^2} = -2 - 6i$",
         "r": "Expand, then simplify with $i^2 = -1$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "k": "Both sides of the first equation become $4 - 8i$."
        }
       ],
       "ans": "$z = -2 - 6i$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find $z = a + bi$ if $z + 2\\overline{z} = 9 + 4i$, then find $|z|$.",
       "sol": [
        {
         "p": "The equation mixes $z$ and its conjugate, so it cannot be solved for $z$ directly. Use two real unknowns."
        },
        {
         "w": "$(a + bi) + 2(a - bi) = 9 + 4i$",
         "r": "Substitute $z = a + bi$ and its conjugate $a - bi$.",
         "m": "M1"
        },
        {
         "w": "$3a - bi = 9 + 4i$",
         "r": "Combine the real parts and the imaginary parts.",
         "m": "",
         "rules": [
          [
           "Adding complex numbers",
           "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
           "real $a + 2a$, imaginary $b - 2b$"
          ]
         ],
         "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
        },
        {
         "w": "$3a = 9$ and $-b = 4$, so $a = 3$ and $b = -4$",
         "r": "Compare the parts.",
         "m": "A1",
         "rules": [
          [
           "Equal complex numbers",
           "$a + bi = c + di$ only when $a = c$ and $b = d$",
           "the right side has parts $9$ and $4$"
          ]
         ],
         "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
        },
        {
         "w": "$z = 3 - 4i$",
         "r": "Write $z$.",
         "m": "A1"
        },
        {
         "w": "$|z| = \\sqrt{3^2 + (-4)^2} = 5$",
         "r": "Find the distance from $0$.",
         "m": "A1",
         "rules": [
          [
           "Modulus",
           "$|a + bi| = \\sqrt{a^2 + b^2}$",
           "the parts are $3$ and $-4$"
          ]
         ],
         "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
        },
        {
         "f": "[[plot -2 5 -5 2 | grid | arr 0,0 3,-4 | pt 3,-4 e 3 − 4i | xl real part | yl imaginary part]]",
         "c": "The distance from 0 is 5."
        },
        {
         "k": "With this $z$ the left side is $3 - 4i + 6 + 8i$, which is $9 + 4i$."
        }
       ],
       "ans": "$z = 3 - 4i$, $|z| = 5$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 15,
   "title": "Quadratics with imaginary roots",
   "skills": "1.15",
   "topic": "Complex numbers",
   "uses": [
    4,
    6,
    13
   ],
   "goal": "Solve quadratic equations that have no real solutions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do you know that $x^2 + 2x + 10 = 0$ has imaginary roots?",
     "opts": [
      {
       "t": "Its constant term is positive",
       "fb": "$x^2 + 7x + 10 = 0$ has a positive constant and real roots.",
       "ok": false,
       "y": "Used a property of the coefficients that does not decide the type of root."
      },
      {
       "t": "Its discriminant is $-36$",
       "fb": "$4 - 40 = -36$ is negative.",
       "ok": true
      },
      {
       "t": "It does not factor with integers",
       "fb": "$x^2 + 2x - 5 = 0$ does not either, and its roots are real.",
       "ok": false,
       "y": "Thought that not factoring means no real roots."
      },
      {
       "t": "Its discriminant is $44$",
       "fb": "$4ac = 40$ is subtracted, not added.",
       "ok": false,
       "y": "Added $4ac$ instead of taking it away."
      }
     ],
     "sol": [
      {
       "p": "Imaginary roots come from the root of a negative number. In the quadratic formula, the discriminant sits under that root."
      },
      {
       "f": "[[plot -5 3 -2 20 | fn x^2+2x+10 | pt -1,9 s (−1, 9)]]",
       "c": "The graph never meets the x-axis."
      },
      {
       "w": "$\\Delta = 2^2 - 4(1)(10)$",
       "r": "Put the three coefficients into $b^2 - 4ac$.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = 2$, $c = 10$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$\\Delta = 4 - 40 = -36$",
       "r": "It is negative, so the root in the solutions is taken of a negative number."
      },
      {
       "w": "$x = \\dfrac{-2 \\pm \\sqrt{-36}}{2} = -1 \\pm 3i$",
       "r": "These are the imaginary roots.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$k = 36$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "k": "The roots add to $-2$, as the $2x$ term requires, and multiply to $1 + 9 = 10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What are the solutions of $x^2 + 49 = 0$?",
     "opts": [
      {
       "t": "$x = \\pm 49i$",
       "fb": "Take the square root of $49$ as well.",
       "ok": false,
       "y": "Did not take the root of $49$."
      },
      {
       "t": "$x = \\pm 7i$",
       "fb": "$x^2 = -49$, and $\\sqrt{-49} = 7i$.",
       "ok": true
      },
      {
       "t": "$x = 7i$ only",
       "fb": "$(-7i)^2$ is also $-49$.",
       "ok": false,
       "y": "Gave only one of the two square roots."
      },
      {
       "t": "$x = \\pm 7$",
       "fb": "$(\\pm7)^2 = 49$, so $x^2 + 49$ would be $98$.",
       "ok": false,
       "y": "Ignored the minus sign under the root."
      }
     ],
     "sol": [
      {
       "p": "Only $x^2$ and a number appear, so get $x^2$ on its own and take roots."
      },
      {
       "w": "$x^2 = -49$",
       "r": "Subtract $49$ from both sides."
      },
      {
       "w": "$x = \\pm\\sqrt{-49}$",
       "r": "Take both square roots.",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$u = x$, $k = 49$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "w": "$x = \\pm 7i$",
       "r": "Use $\\sqrt{49} = 7$."
      },
      {
       "f": "[[plot -10 10 -10 110 | fn x^2+49 | pt 0,49 se (0, 49) | step 2 20]]",
       "c": "The graph of $y = x^2 + 49$ never reaches the $x$-axis, so there are no real solutions."
      },
      {
       "k": "Squaring, $(7i)^2 = 49i^2 = -49$, and the same for $-7i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p15-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A quadratic with real coefficients has the root $4 - 3i$. What is the other root?",
     "opts": [
      {
       "t": "It cannot be found without the equation",
       "fb": "Real coefficients are enough to know this.",
       "ok": false,
       "y": "Thought that the whole equation was needed."
      },
      {
       "t": "$4 - 3i$ again",
       "fb": "A repeated root happens only when the discriminant is $0$, and then the root is real.",
       "ok": false,
       "y": "Repeated a root that is not real."
      },
      {
       "t": "$-4 + 3i$",
       "fb": "Only the sign of the imaginary part changes.",
       "ok": false,
       "y": "Changed the sign of the real part instead."
      },
      {
       "t": "$4 + 3i$",
       "fb": "The $\\pm$ in the formula produces a conjugate pair.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Real coefficients treat $i$ and $-i$ alike. So roots that are not real come as a pair."
      },
      {
       "f": "[[plot -2 7 -5 5 | grid | arr 0,0 4,-3 | arr 0,0 4,3 | pt 4,-3 e 4 − 3i | pt 4,3 e 4 + 3i | xl real part | yl imaginary part]]",
       "c": "The roots are reflections of each other in the real axis."
      },
      {
       "w": "The two roots differ only in the sign of $i$",
       "r": "The $\\pm$ in the solutions changes only the imaginary part.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "the given root is $4 - 3i$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "The other root is $4 + 3i$",
       "r": "Change the sign of the imaginary part."
      },
      {
       "k": "Their sum $8$ and product $25$ are both real, as real coefficients need."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p15-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "Solve $x^4 + 5x^2 - 36 = 0$. What is a good first step?",
     "opts": [
      {
       "t": "Use the quadratic formula to find $x$",
       "fb": "The formula would give $x^2$, not $x$.",
       "ok": false,
       "y": "Applied the formula as if the equation were a quadratic in $x$."
      },
      {
       "t": "Factor it as $(x^2 + 9)(x^2 - 4) = 0$",
       "fb": "It is a quadratic in $x^2$.",
       "ok": true
      },
      {
       "t": "Take the fourth root of both sides",
       "fb": "The left side has several terms.",
       "ok": false,
       "y": "Took a root of each side of a sum."
      },
      {
       "t": "Divide by $x^2$",
       "fb": "This leaves $x^2$ in a denominator.",
       "ok": false,
       "y": "Divided by a term that contains the unknown."
      }
     ],
     "sol": [
      {
       "p": "The powers are $x^4$ and $x^2$ only, so this is a quadratic in disguise. Treat $x^2$ as the unknown."
      },
      {
       "w": "$u^2 + 5u - 36 = 0$",
       "r": "Let $u$ be $x^2$, so that $x^4$ is $u^2$.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$x^4 = (x^2)^2$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$(u + 9)(u - 4) = 0$",
       "r": "The numbers $9$ and $-4$ have product $-36$ and sum $5$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 9$, $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x^2 = -9$ or $x^2 = 4$",
       "r": "So $x = \\pm 3i$ or $x = \\pm 2$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $u + 9$ and $u - 4$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -4 4 -45 40 | fn x^4+5*x^2-36 | pt -2,0 sw (−2, 0) | pt 2,0 se (2, 0) | tag 0,-24 e u = x² | step 1 10]]",
       "c": "Let $u$ be $x^2$, so the graph is $y = u^2 + 5u - 36$. Only the two real solutions show on the graph."
      },
      {
       "k": "The real root $x = 2$ fits the first equation, because $2^4$ and $5 \\cdot 2^2$ are $16$ and $20$, total $36$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$3x^2 + 48 = 0$",
       "sol": [
        {
         "p": "There is no $x$ term, so isolate $x^2$ and take roots. A negative value gives imaginary roots."
        },
        {
         "w": "$3x^2 = -48$, so $x^2 = -16$",
         "r": "Subtract $48$ from both sides, then divide by $3$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 4i$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$u = x$, $k = 16$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "k": "Squaring $4i$ gives $-16$, and three times that is exactly the opposite of $48$."
        }
       ],
       "ans": "$x = \\pm 4i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$x^2 - 6x + 13 = 0$",
       "sol": [
        {
         "p": "This does not factor with whole numbers. The formula or completing the square will show the imaginary part."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4(1)(13)}}{2(1)}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = -6$, $c = 13$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{6 \\pm \\sqrt{-16}}{2} = \\dfrac{6 \\pm 4i}{2}$",
         "r": "Work out $36 - 52 = -16$, and take its root.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$k = 16$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$x = 3 \\pm 2i$",
         "r": "Divide both terms by $2$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 - 6x + 9 = -13 + 9$",
         "r": "Subtract $13$, then add $(-3)^2 = 9$ to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = -6$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x - 3)^2 = -4$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x - 3 = \\pm 2i$, so $x = 3 \\pm 2i$",
         "r": "Take both square roots, then add $3$.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$u = x - 3$, $k = 4$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -1 7 -2 14 | fn x^2-6x+13 | pt 3,4 s (3, 4)]]",
         "c": "The graph does not meet the x-axis, so there are no real solutions."
        },
        {
         "k": "The roots add to $6$ and multiply to $9 + 4 = 13$."
        }
       ],
       "ans": "$x = 3 \\pm 2i$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact form",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $2x^2 + 4x + 7 = 0$ in the form $a + bi$.",
       "sol": [
        {
         "p": "The answer must have the form of a real part and an imaginary part, so expect a negative number under the root."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-4 \\pm \\sqrt{4^2 - 4(2)(7)}}{2(2)}$",
         "r": "Substitute into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 2$, $b = 4$, $c = 7$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-4 \\pm \\sqrt{-40}}{4}$",
         "r": "Work out $16 - 56 = -40$.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{-40} = 2\\sqrt{10}\\,i$",
         "r": "Take out the square factor $4$ and the $i$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$k = 40$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$x = \\dfrac{-4 \\pm 2\\sqrt{10}\\,i}{4} = -1 \\pm \\tfrac{\\sqrt{10}}{2}i$",
         "r": "Divide both terms by $4$.",
         "m": "A1",
         "rules": [
          [
           "Splitting a fraction",
           "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
           "the denominator is $4$"
          ]
         ],
         "y": "Dividing a sum by a number divides each part of the sum by it."
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 + 2x = -\\tfrac72$",
         "r": "Subtract $7$, then divide every term by $2$.",
         "m": "M1"
        },
        {
         "w": "$(x + 1)^2 = -\\tfrac72 + 1 = -\\tfrac52$",
         "r": "Add $1$ to both sides.",
         "m": "A1",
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
         "w": "$x + 1 = \\pm\\tfrac{\\sqrt{10}}{2}i$",
         "r": "Take both square roots. Write $\\tfrac52$ as $\\tfrac{10}{4}$.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$u = x + 1$, $k = \\tfrac52$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "w": "$x = -1 \\pm \\tfrac{\\sqrt{10}}{2}i$",
         "r": "Subtract $1$ from both sides.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "The two roots add to $-2$, which matches $-\\tfrac42$ from the equation."
        }
       ],
       "ans": "$x = -1 \\pm \\tfrac{\\sqrt{10}}{2}i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What does your answer tell you about the graph of $y = 2x^2 + 4x + 7$?",
       "sol": [
        {
         "p": "Real roots are where a graph meets the $x$-axis. These roots are not real, so think about where the graph lies."
        },
        {
         "w": "The graph has no $x$-intercepts",
         "r": "The roots are not real.",
         "m": "R1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "there are no real zeros"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "The whole graph is above the $x$-axis",
         "r": "The parabola opens upward.",
         "m": "A1",
         "rules": [
          [
           "Which way a parabola opens",
           "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
           "$a = 2$"
          ]
         ],
         "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
        },
        {
         "f": "[[plot -5 3 -2 20 | fn 2x^2+4x+7 | pt -1,5 s (−1, 5)]]",
         "c": ""
        },
        {
         "k": "The lowest point is at $x = -1$, where the height is $2 - 4 + 7 = 5$."
        }
       ],
       "ans": "It never meets the $x$-axis"
      }
     ],
     "marks": 6
    },
    {
     "id": "a1-p15-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A quartic in disguise",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find all solutions of $x^4 + 3x^2 - 10 = 0$.",
       "sol": [
        {
         "p": "Only even powers appear. Factor it as a quadratic whose unknown is $x^2$, then take square roots."
        },
        {
         "w": "$(x^2)^2 + 3(x^2) - 10 = 0$",
         "r": "Write $x^4$ as the square of $x^2$.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$x^4 = (x^2)^2$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$(x^2 + 5)(x^2 - 2) = 0$, so $x^2 = -5$ or $x^2 = 2$",
         "r": "The numbers $5$ and $-2$ have product $-10$ and sum $3$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "the unknown is $x^2$, with $p = 5$, $q = -2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x^2 = 2$ gives $x = \\pm\\sqrt2$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 2$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x^2 = -5$ gives $x = \\pm i\\sqrt5$",
         "r": "Do the same with the other value.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$u = x$, $k = 5$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "f": "[[plot -3 3 -14 14 | fn x^4+3x^2-10 | pt -1.414,0 nw −√2 | pt 1.414,0 ne √2]]",
         "c": "The graph shows only the two real solutions."
        },
        {
         "k": "A fourth degree equation can have four roots, and $(i\\sqrt5)^4 + 3(i\\sqrt5)^2 = 25 - 15 = 10$."
        }
       ],
       "ans": "$x = \\pm\\sqrt2$ or $x = \\pm i\\sqrt5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Hence write down all solutions of $(x - 1)^4 + 3(x - 1)^2 - 10 = 0$.",
       "sol": [
        {
         "p": "\"Hence\" means reuse part (a). The same pattern appears with $x - 1$ standing where $x$ stood."
        },
        {
         "w": "$x - 1$ takes the place of $x$",
         "r": "The equation has the same coefficients as in part (a).",
         "m": "M1"
        },
        {
         "w": "$x - 1 = \\pm\\sqrt2$, so $x = 1 \\pm \\sqrt2$",
         "r": "Use the real solutions, then add $1$.",
         "m": "A1"
        },
        {
         "w": "$x - 1 = \\pm i\\sqrt5$, so $x = 1 \\pm i\\sqrt5$",
         "r": "Use the imaginary solutions in the same way.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$h = 1$ moves every zero $1$ to the right"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "k": "At $x = 1 + \\sqrt2$ the bracket squared is $2$, and $4 + 6 - 10 = 0$."
        }
       ],
       "ans": "$x = 1 \\pm \\sqrt2$ or $x = 1 \\pm i\\sqrt5$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 16,
   "title": "A parabola from its imaginary roots",
   "skills": "1.16",
   "topic": "Complex numbers",
   "uses": [
    3,
    14,
    15
   ],
   "goal": "Find the equation of a parabola from one imaginary root and one point on its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a1-p16-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A parabola with real coefficients has the root $2 + 5i$. Which product should you start with?",
     "opts": [
      {
       "t": "$\\big(x - (2 + 5i)\\big)^2$",
       "fb": "This expands to an expression with imaginary coefficients.",
       "ok": false,
       "y": "Squared one factor, so the conjugate was never used."
      },
      {
       "t": "$\\big(x - (2 + 5i)\\big)\\big(x - (-2 - 5i)\\big)$",
       "fb": "$-2 - 5i$ is the opposite, not the conjugate.",
       "ok": false,
       "y": "Paired the root with its opposite instead of its conjugate."
      },
      {
       "t": "$\\big(x + (2 + 5i)\\big)\\big(x + (2 - 5i)\\big)$",
       "fb": "A root $r$ gives the factor $x - r$.",
       "ok": false,
       "y": "Added the root inside each factor."
      },
      {
       "t": "$\\big(x - (2 + 5i)\\big)\\big(x - (2 - 5i)\\big)$",
       "fb": "The conjugate must also be a root.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "One root that is not real brings a second one with it. Each root gives a factor."
      },
      {
       "f": "[[geo auto 230 230 | arr -6.5,0 6.5,0 | arr 0,-6.5 0,6.5 | tag 6.5,0 e Re | tag 0,6.5 n Im | arr 0,0 2,5 | dot 2,5 | tag 2,5 e 2 + 5i | arr 0,0 2,-5 | dot 2,-5 | tag 2,-5 e 2 − 5i]]",
       "c": "With real coefficients, the roots are mirror images."
      },
      {
       "w": "The other root is $2 - 5i$",
       "r": "The coefficients are real.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 2$, $q = 5$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "$\\big(x - (2 + 5i)\\big)\\big(x - (2 - 5i)\\big)$",
       "r": "Each root gives a factor.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "the zeros are $2 + 5i$ and $2 - 5i$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$= (x - 2)^2 - (5i)^2 = x^2 - 4x + 29$",
       "r": "Group $x - 2$, then multiply.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x - 2$, $b = 5i$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 0$ the expanded form gives $29$, and $(2 + 5i)(2 - 5i) = 29$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p16-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The roots of a quadratic are $3 \\pm 4i$. What are their sum and product?",
     "opts": [
      {
       "t": "Sum $6$, product $-7$",
       "fb": "$-16i^2 = +16$.",
       "ok": false,
       "y": "Kept the minus sign from $i^2$ in the product."
      },
      {
       "t": "Sum $3$, product $12$",
       "fb": "Add and multiply the two complete roots.",
       "ok": false,
       "y": "Used only parts of each root."
      },
      {
       "t": "Sum $8i$, product $25$",
       "fb": "Adding conjugates cancels the imaginary parts.",
       "ok": false,
       "y": "Subtracted the roots instead of adding them."
      },
      {
       "t": "Sum $6$, product $25$",
       "fb": "The imaginary parts cancel in the sum, and $9 + 16 = 25$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Add the two roots and multiply them. The imaginary parts should disappear in both."
      },
      {
       "f": "[[geo auto 230 230 | arr -5.5,0 5.5,0 | arr 0,-5.5 0,5.5 | tag 5.5,0 e Re | tag 0,5.5 n Im | arr 0,0 3,4 | dot 3,4 | tag 3,4 e 3 + 4i | arr 0,0 3,-4 | dot 3,-4 | tag 3,-4 e 3 − 4i]]",
       "c": "The imaginary parts cancel in the sum."
      },
      {
       "w": "$(3 + 4i) + (3 - 4i) = 6$",
       "r": "Add the roots. The imaginary parts cancel.",
       "rules": [
        [
         "Adding complex numbers",
         "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
         "$4i$ and $-4i$ cancel"
        ]
       ],
       "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
      },
      {
       "w": "$(3 + 4i)(3 - 4i) = 9 + 16 = 25$",
       "r": "Multiply the roots.",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = 3$, $b = 4$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "Sum $6$, product $25$",
       "r": "A quadratic with these roots is $x^2 - 6x + 25$."
      },
      {
       "k": "The discriminant of $x^2 - 6x + 25$ is $36 - 100 = -64$, and $\\sqrt{-64} = 8i$, so the roots are $3 \\pm 4i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p16-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A parabola $y = f(x)$ has roots $-1 \\pm 2i$. What is the $x$-coordinate of its vertex?",
     "opts": [
      {
       "t": "$2$",
       "fb": "This comes from the imaginary part.",
       "ok": false,
       "y": "Used the imaginary part as a position on the $x$-axis."
      },
      {
       "t": "$-1$",
       "fb": "The axis of symmetry is the real part of the roots.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "Keep the sign of the real part.",
       "ok": false,
       "y": "Lost the minus sign of the real part."
      },
      {
       "t": "It has no vertex, because the roots are imaginary",
       "fb": "Every parabola has a vertex.",
       "ok": false,
       "y": "Thought that a parabola without real roots has no vertex."
      }
     ],
     "sol": [
      {
       "p": "The vertex lies on the axis of symmetry, halfway between the two roots. That holds even when they are not real."
      },
      {
       "f": "[[plot -5 3 -2 14 | fn (x+1)^2+4 | va -1 | pt -1,4 se]]",
       "c": "An example, y = (x + 1)² + 4. The axis of symmetry is x = −1."
      },
      {
       "w": "$\\dfrac{(-1 + 2i) + (-1 - 2i)}{2} = -1$",
       "r": "The average of the two roots. The imaginary parts cancel.",
       "rules": [
        [
         "Sum and product of solutions",
         "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
         "the sum is $-2$, and the axis is at half of it"
        ]
       ],
       "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
      },
      {
       "w": "$x = -1$",
       "r": "The vertex is on the axis of symmetry.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "it is half the sum of the roots"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "k": "In the example $y = (x + 1)^2 + 4$, the roots are $-1 \\pm 2i$ and the vertex is at $x = -1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p16-m4",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A parabola has roots $\\pm 3i$ and passes through $(1, 20)$. A student writes $y = x^2 + 9$. What did they forget?",
     "opts": [
      {
       "t": "To multiply by $a$ and use the point",
       "fb": "$a(1 + 9) = 20$ gives $a = 2$.",
       "ok": true
      },
      {
       "t": "To write $x^2 - 9$",
       "fb": "$(x - 3i)(x + 3i) = x^2 + 9$ is correct.",
       "ok": false,
       "y": "Doubted the factors, although they are right."
      },
      {
       "t": "To add $10$ to get the right output at $x = 1$",
       "fb": "This would change the roots.",
       "ok": false,
       "y": "Added a constant, which changes where the roots are."
      },
      {
       "t": "To add a middle term",
       "fb": "The roots add to $0$, so there is no $x$-term.",
       "ok": false,
       "y": "Looked for a term that the roots cancel."
      }
     ],
     "sol": [
      {
       "p": "Many parabolas share the same two roots. The extra point decides which one."
      },
      {
       "w": "$y = a(x - 3i)(x + 3i) = a(x^2 + 9)$",
       "r": "Include a number $a$ in front.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a$ here is $x$, and $b$ is $3i$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$20 = a(1^2 + 9)$",
       "r": "Substitute the point $(1, 20)$.",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "the point $(1, 20)$ is on the curve"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$a = 2$, so $y = 2(x^2 + 9)$",
       "r": "Solve for $a$."
      },
      {
       "f": "[[plot -4 4 -3 40 | fn 2*(x^2+9) | fd x^2+9 | pt 1,20 e (1, 20) | step 1 5]]",
       "c": "The dashed graph is $y = x^2 + 9$. It misses the point."
      },
      {
       "k": "At $x = 1$ the new equation gives $2 \\times 10 = 20$, but $x^2 + 9$ gives only $10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p16-f1",
     "type": "frq",
     "level": "Basic",
     "title": "From a root to an equation",
     "stem": "A quadratic with real coefficients and leading coefficient $1$ has the root $1 + 3i$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write down the other root.",
       "sol": [
        {
         "p": "\"Write down\" means that one fact is enough: the coefficients are real."
        },
        {
         "w": "$1 - 3i$",
         "r": "Change the sign of the imaginary part.",
         "m": "A1",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "$p = 1$, $q = 3$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "k": "The sum of the two roots is $2$, a real number."
        }
       ],
       "ans": "$1 - 3i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the quadratic in the form $x^2 + bx + c$.",
       "sol": [
        {
         "p": "With both roots known, their sum and product give the coefficients. Multiplying the factors also works."
        },
        {
         "h": "Method 1: Sum and product of the roots"
        },
        {
         "w": "$(1 + 3i) + (1 - 3i) = 2$",
         "r": "Add the roots.",
         "m": "A1"
        },
        {
         "w": "$(1 + 3i)(1 - 3i) = 1 + 9 = 10$",
         "r": "Multiply the roots.",
         "m": "A1",
         "rules": [
          [
           "Conjugate product",
           "$(a + bi)(a - bi) = a^2 + b^2$",
           "$a = 1$, $b = 3$"
          ]
         ],
         "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
        },
        {
         "w": "$x^2 - 2x + 10$",
         "r": "Subtract the sum times $x$ and add the product.",
         "m": "A1",
         "rules": [
          [
           "Sum and product of solutions",
           "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
           "with $1$ in front, $b = -2$ and $c = 10$"
          ]
         ],
         "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
        },
        {
         "h": "Method 2: Multiply the factors"
        },
        {
         "w": "$\\big(x - (1 + 3i)\\big)\\big(x - (1 - 3i)\\big)$",
         "r": "Each root gives a factor.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "the zeros are $1 \\pm 3i$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$= (x - 1)^2 - (3i)^2$",
         "r": "Group $x - 1$, then multiply.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x - 1$, $b = 3i$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$= x^2 - 2x + 10$",
         "r": "Expand, with $-(3i)^2 = 9$.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -3 5 -2 20 | fn x^2-2x+10 | pt 1,9 s (1, 9)]]",
         "c": ""
        },
        {
         "k": "The discriminant $4 - 40 = -36$ gives $\\sqrt{-36} = 6i$, so the roots are $1 \\pm 3i$."
        }
       ],
       "ans": "$x^2 - 2x + 10$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a1-p16-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use a point",
     "stem": "A parabola has the root $-2 + i$ and passes through $(0, 15)$. Its coefficients are real.",
     "parts": [
      {
       "label": "",
       "marks": 5,
       "text": "Find its equation in the form $y = ax^2 + bx + c$.",
       "sol": [
        {
         "p": "Use the conjugate to get both roots. The point then fixes the number in front."
        },
        {
         "h": "Method 1: Sum and product of the roots"
        },
        {
         "w": "The other root is $-2 - i$",
         "r": "The coefficients are real.",
         "m": "A1",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "$p = -2$, $q = 1$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "w": "Sum $= -4$ and product $= 4 + 1 = 5$",
         "r": "Add and multiply the two roots.",
         "m": "M1",
         "rules": [
          [
           "Conjugate product",
           "$(a + bi)(a - bi) = a^2 + b^2$",
           "$a = -2$, $b = 1$"
          ]
         ],
         "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
        },
        {
         "w": "$y = a(x^2 + 4x + 5)$",
         "r": "Subtract the sum times $x$ and add the product, with $a$ in front.",
         "m": "A1",
         "rules": [
          [
           "Sum and product of solutions",
           "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
           "sum $-4$, product $5$"
          ]
         ],
         "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
        },
        {
         "w": "$15 = a(0 + 0 + 5)$, so $a = 3$",
         "r": "Substitute the point $(0, 15)$.",
         "m": "M1"
        },
        {
         "w": "$y = 3x^2 + 12x + 15$",
         "r": "Multiply each term by $3$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Vertex form"
        },
        {
         "w": "$y = a(x + 2)^2 + k$",
         "r": "Call the height of the vertex $k$. The axis of symmetry is the real part of the roots.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = -2$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$a(i)^2 + k = 0$, so $k = a$",
         "r": "Substitute the root $x = -2 + i$, so that $x + 2 = i$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$15 = a(0 + 2)^2 + a = 5a$",
         "r": "Substitute the point $(0, 15)$.",
         "m": "M1"
        },
        {
         "w": "$a = 3$ and $k = 3$",
         "r": "Divide by $5$.",
         "m": "A1"
        },
        {
         "w": "$y = 3(x + 2)^2 + 3 = 3x^2 + 12x + 15$",
         "r": "Expand and combine like terms.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -6 2 -2 20 | fn 3(x+2)^2+3 | pt -2,3 s (−2, 3) | pt 0,15 e (0, 15) | tag -5,18 e k = 3]]",
         "c": "The height of the vertex is k = 3."
        },
        {
         "k": "At $x = 0$ the equation gives $15$, and $12^2 - 4(3)(15) = -36$ confirms roots that are not real."
        }
       ],
       "ans": "$y = 3x^2 + 12x + 15$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a1-p16-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From the vertex",
     "stem": "A parabola has its vertex at $(3, 8)$ and one of its roots is $3 + 2i$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find its equation in vertex form.",
       "sol": [
        {
         "p": "The vertex is given, so vertex form needs only the number in front. A root is a point with height $0$."
        },
        {
         "w": "$y = a(x - 3)^2 + 8$",
         "r": "Call the number in front $a$, and put in the vertex.",
         "m": "M1",
         "rules": [
          [
           "Vertex form",
           "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
           "$h = 3$, $k = 8$"
          ]
         ],
         "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
        },
        {
         "w": "$0 = a(3 + 2i - 3)^2 + 8 = a(2i)^2 + 8$",
         "r": "Substitute the root $x = 3 + 2i$ and $y = 0$.",
         "m": "M1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "a root makes $y = 0$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "$-4a + 8 = 0$, so $a = 2$",
         "r": "Use $(2i)^2 = -4$, then solve.",
         "m": "",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$i^2 = -1$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$y = 2(x - 3)^2 + 8$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -2 24 | fn 2(x-3)^2+8 | pt 3,8 s (3, 8) | tag 4.6,21 e a = 2]]",
         "c": "The number in front is a = 2."
        },
        {
         "k": "The other root, $3 - 2i$, gives $2(-2i)^2 + 8 = 0$ as well."
        }
       ],
       "ans": "$y = 2(x - 3)^2 + 8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The graph is reflected in the $x$-axis. Explain what happens to the roots.",
       "sol": [
        {
         "p": "A reflection in the $x$-axis changes the sign of every height. Ask what that does to the places where the height is $0$."
        },
        {
         "w": "$y = -2(x - 3)^2 - 8$",
         "r": "Multiply every output by $-1$.",
         "m": "M1",
         "rules": [
          [
           "Reflection in the x-axis",
           "$y = -f(x)$",
           "$f(x) = 2(x - 3)^2 + 8$"
          ]
         ],
         "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
        },
        {
         "w": "The roots stay $3 \\pm 2i$",
         "r": "$-f(x) = 0$ exactly when $f(x) = 0$.",
         "m": "R1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "the zeros of $-f$ and $f$ are the same"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "f": "[[plot -1 7 -24 24 | fd 2(x-3)^2+8 | fn -2(x-3)^2-8 | pt 3,-8 n (3, −8)]]",
         "c": "The reflected graph does not meet the x-axis either."
        },
        {
         "k": "The root still works in the new equation, since $(2i)^2 = -4$ makes $-2(-4)$ equal to $8$."
        }
       ],
       "ans": "They stay $3 \\pm 2i$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The original graph is shifted down until it touches the $x$-axis. State the shift and the new root.",
       "sol": [
        {
         "p": "Touching the axis means the vertex is on it. Move the vertex straight down."
        },
        {
         "w": "Shift down $8$: $\\; y = 2(x - 3)^2$",
         "r": "Move $(3, 8)$ to $(3, 0)$.",
         "m": "A1",
         "rules": [
          [
           "Shifting a graph",
           "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
           "$k = -8$"
          ]
         ],
         "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
        },
        {
         "w": "$2(x - 3)^2 = 0$, so $x = 3$",
         "r": "Solve for the new root. It is a repeated real root.",
         "m": "A1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$u = x - 3$ is $0$ only at $x = 3$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot -1 7 -4 24 | fd 2(x-3)^2+8 | fn 2(x-3)^2 | pt 3,0 s (3, 0) | arr 3,7.6 3,0.9]]",
         "c": ""
        },
        {
         "k": "The new discriminant is $144 - 144 = 0$ for $2x^2 - 12x + 18$, which means one repeated root."
        }
       ],
       "ans": "Down $8$, with the root $x = 3$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "a1-a-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A calculator shows that $y = f(x)$ and $y = 5$ meet at $x = -1.2$ and $x = 4.7$. What do these values solve?",
   "opts": [
    {
     "t": "$f(x) = 5$",
     "fb": "At a meeting point both graphs have the same output.",
     "ok": true
    },
    {
     "t": "$f(x) = 0$",
     "fb": "That needs the graph of $f$ to meet the $x$-axis.",
     "ok": false,
     "y": "Confused meeting the line $y = 5$ with meeting the $x$-axis."
    },
    {
     "t": "$f(x) > 5$",
     "fb": "The meeting points give equality only.",
     "ok": false,
     "y": "Read a meeting point as a whole region."
    },
    {
     "t": "$f(5) = x$",
     "fb": "The $5$ is an output here, not an input.",
     "ok": false,
     "y": "Put the output $5$ in the place of the input."
    }
   ],
   "sol": [
    {
     "p": "The two graphs meet where their heights are equal. Write that as an equation."
    },
    {
     "f": "[[plot -4 7 -6 12 | fn 0.8(x+1.2)(x-4.7)+5 | dash 0,5 | pt -1.2,5 sw −1.2 | pt 4.7,5 se 4.7]]",
     "c": "An example. The graphs meet where f(x) = 5."
    },
    {
     "w": "$y = f(x)$ and $y = 5$ meet, so $f(x) = 5$",
     "r": "At a meeting point both graphs have the same height.",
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
     "w": "$f(-1.2) = 5$ and $f(4.7) = 5$",
     "r": "The $x$-coordinates are the solutions."
    },
    {
     "k": "In the sketch, the dashed line at height $5$ cuts the curve at exactly those two places."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the complete solution of $x(x - 3) = 2(x - 3)$?",
   "opts": [
    {
     "t": "$x = -3$ or $x = -2$",
     "fb": "$x - 3 = 0$ gives $x = 3$.",
     "ok": false,
     "y": "Changed the signs when reading the roots from the factors."
    },
    {
     "t": "$x = 0$ or $x = 3$",
     "fb": "The right side is not $0$.",
     "ok": false,
     "y": "Set the factors of the left side to zero although the right side is not zero."
    },
    {
     "t": "$x = 3$ or $x = 2$",
     "fb": "Move everything to one side: $(x - 3)(x - 2) = 0$.",
     "ok": true
    },
    {
     "t": "$x = 2$",
     "fb": "Dividing by $x - 3$ loses the solution $x = 3$.",
     "ok": false,
     "y": "Divided by a factor that can be zero."
    }
   ],
   "sol": [
    {
     "p": "The factor $x - 3$ is on both sides. Do not divide by it, because it might be $0$. Move everything to one side."
    },
    {
     "f": "[[plot -2 5 -6 9 | fn x(x-3) | dash 2,-6 | pt 2,-2 e x = 2 | pt 3,0 se x = 3]]",
     "c": "The graphs of y = x(x − 3) and y = 2(x − 3) meet twice."
    },
    {
     "w": "$x(x - 3) - 2(x - 3) = 0$",
     "r": "Subtract $2(x - 3)$ from both sides."
    },
    {
     "w": "$(x - 3)(x - 2) = 0$",
     "r": "Take out the common factor $x - 3$.",
     "rules": [
      [
       "Factoring by grouping",
       "$ax + ay + bx + by = (a + b)(x + y)$",
       "the common bracket is $x - 3$"
      ]
     ],
     "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
    },
    {
     "w": "$x = 3$ or $x = 2$",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$p = x - 3$, $q = x - 2$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "At $x = 3$ both sides are $0$, and at $x = 2$ both sides are $-2$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has the solution $x \\le -1$ or $x \\ge 6$?",
   "opts": [
    {
     "t": "$-x^2 + 5x + 6 \\ge 0$",
     "fb": "A negative leading coefficient makes this true between the roots.",
     "ok": false,
     "y": "Ignored that the negative $x^2$ term turns the parabola over."
    },
    {
     "t": "$x^2 - 5x - 6 \\le 0$",
     "fb": "This gives the values between the roots.",
     "ok": false,
     "y": "Chose the sign that gives the middle interval."
    },
    {
     "t": "$x^2 - 5x - 6 \\ge 0$",
     "fb": "$(x + 1)(x - 6)$ is positive or zero outside the roots.",
     "ok": true
    },
    {
     "t": "$x^2 + 5x - 6 \\ge 0$",
     "fb": "This has the roots $-6$ and $1$.",
     "ok": false,
     "y": "Swapped the signs of the two roots."
    }
   ],
   "sol": [
    {
     "p": "The solution lies outside two numbers. Those numbers are the roots, and the graph must be above the axis out there."
    },
    {
     "f": "[[plot -4 9 -15 12 | fn x^2-5x-6 | under x^2-5x-6 ; -4 -1 | under x^2-5x-6 ; 6 9 | pt -1,0 sw −1 | pt 6,0 se 6]]",
     "c": ""
    },
    {
     "w": "The factors are $(x + 1)(x - 6)$",
     "r": "Work backward from the ends, $-1$ and $6$.",
     "rules": [
      [
       "Factor theorem",
       "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
       "the zeros are $-1$ and $6$"
      ]
     ],
     "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
    },
    {
     "w": "$(x + 1)(x - 6) = x^2 - 5x - 6$",
     "r": "Expand and combine like terms.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "each term of one bracket times each term of the other"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$x^2 - 5x - 6 \\ge 0$",
     "r": "This parabola opens upward, so it is on or above the axis outside the roots.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "$a = 1$, roots $-1$ and $6$"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "k": "At $x = 7$ the value is $8$, which is not negative. At $x = 0$ it is $-6$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "The graph of $y = x^2$ has been transformed. The new parabola has the vertex $(2, -3)$ and passes through $(3, -7)$. What is its equation?",
   "opts": [
    {
     "t": "$y = 4(x - 2)^2 - 3$",
     "fb": "The graph goes down from the vertex, so $a$ is negative.",
     "ok": false,
     "y": "Chose a positive number in front, so the graph would open upward."
    },
    {
     "t": "$y = -4(x - 2)^2 - 3$",
     "fb": "Moving $1$ from the vertex changes the height by $a = -4$.",
     "ok": true
    },
    {
     "t": "$y = -7(x - 2)^2 - 3$",
     "fb": "At $x = 3$ this gives $-10$.",
     "ok": false,
     "y": "Used the height of the point as the number in front."
    },
    {
     "t": "$y = -4(x + 2)^2 - 3$",
     "fb": "The vertex would be at $x = -2$.",
     "ok": false,
     "y": "Changed the sign of the $x$-coordinate of the vertex."
    }
   ],
   "sol": [
    {
     "p": "The vertex and one more point fix a parabola. Start with vertex form."
    },
    {
     "f": "[[plot -1 5 -12 2 | fn -4(x-2)^2-3 | grid | pt 2,-3 n (2, −3) | pt 3,-7 e (3, −7)]]",
     "c": ""
    },
    {
     "w": "$y = a(x - 2)^2 - 3$",
     "r": "Call the number in front $a$, and put in the vertex.",
     "rules": [
      [
       "Vertex form",
       "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
       "$h = 2$, $k = -3$"
      ]
     ],
     "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
    },
    {
     "w": "$-7 = a(3 - 2)^2 - 3$",
     "r": "Substitute the point $(3, -7)$.",
     "rules": [
      [
       "Point on a line",
       "a point is on a line when its coordinates make the equation true",
       "the point $(3, -7)$ is on the curve"
      ]
     ],
     "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
    },
    {
     "w": "$a = -4$, so $y = -4(x - 2)^2 - 3$",
     "r": "Add $3$ to both sides."
    },
    {
     "k": "At $x = 1$, on the other side of the vertex, the value is also $-7$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A quadratic is $f(x) = (x - 5)^2 + m$. For which $m$ does $f(x) = 0$ have two real solutions?",
   "opts": [
    {
     "t": "$m = 0$",
     "fb": "Then there is one repeated solution.",
     "ok": false,
     "y": "Chose the case with one repeated root."
    },
    {
     "t": "$m < 0$",
     "fb": "The vertex $(5, m)$ must be below the $x$-axis.",
     "ok": true
    },
    {
     "t": "$m > 0$",
     "fb": "Then the graph stays above the axis.",
     "ok": false,
     "y": "Chose the side where the vertex is above the axis."
    },
    {
     "t": "$m < 5$",
     "fb": "Compare the height of the vertex with $0$, not with $5$.",
     "ok": false,
     "y": "Compared with the $5$ instead of with $0$."
    }
   ],
   "sol": [
    {
     "p": "Move $m$ to the other side. Then ask when a square root gives two different numbers."
    },
    {
     "f": "[[plot 0 10 -6 9 | fn (x-5)^2-4 | fd (x-5)^2+3 | pt 3,0 sw | pt 7,0 se]]",
     "c": "The vertex must be below the x-axis. The solid graph has m = −4 and the dashed graph has m = 3."
    },
    {
     "w": "$(x - 5)^2 = -m$",
     "r": "Set $f(x) = 0$ and subtract $m$ from both sides."
    },
    {
     "w": "$x = 5 \\pm \\sqrt{-m}$",
     "r": "Take both square roots.",
     "rules": [
      [
       "Square roots of a number",
       "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
       "$x$ is $x - 5$ here, and $a = -m$"
      ]
     ],
     "y": "A negative number squared is positive, so both signs give back $a$."
    },
    {
     "w": "$-m > 0$, so $m < 0$",
     "r": "The number under the root must be positive.",
     "rules": [
      [
       "Multiplying by a negative number",
       "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
       "the sign turns round"
      ]
     ],
     "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
    },
    {
     "k": "With $m = -4$ the solutions are $3$ and $7$. With $m = 3$ there are none."
    }
   ],
   "marks": 1,
   "pages": [
    3,
    6
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-m6",
   "type": "mcq",
   "kind": "Definition",
   "stem": "The solutions of $ax^2 + bx + c = 0$ are $\\dfrac{-3 \\pm \\sqrt{-20}}{4}$. Which form is correct?",
   "opts": [
    {
     "t": "$-\\tfrac34 \\pm \\tfrac{\\sqrt{20}}{4}$",
     "fb": "The minus sign under the root cannot be dropped.",
     "ok": false,
     "y": "Lost the minus sign under the root, and with it the $i$."
    },
    {
     "t": "$-\\tfrac34 \\pm 5i$",
     "fb": "$\\sqrt{20}$ is $2\\sqrt5$, not $20$.",
     "ok": false,
     "y": "Did not take the root of $20$."
    },
    {
     "t": "$-\\tfrac34 \\pm \\tfrac{\\sqrt5}{2}i$",
     "fb": "$\\sqrt{-20} = 2i\\sqrt5$, then divide by $4$.",
     "ok": true
    },
    {
     "t": "$-3 \\pm \\tfrac{\\sqrt5}{2}i$",
     "fb": "The $-3$ is divided by $4$ too.",
     "ok": false,
     "y": "Divided only one of the two terms by $4$."
    }
   ],
   "sol": [
    {
     "p": "A negative number under the root gives an imaginary part. Take out $i$, then divide both terms."
    },
    {
     "w": "$\\sqrt{-20} = 2\\sqrt5\\,i$",
     "r": "Take out the square factor $4$ and the $i$.",
     "rules": [
      [
       "Imaginary unit",
       "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
       "$k = 20$"
      ]
     ],
     "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
    },
    {
     "w": "$\\dfrac{-3 \\pm 2\\sqrt5\\,i}{4} = -\\dfrac34 \\pm \\dfrac{2\\sqrt5}{4}i$",
     "r": "Divide both terms by $4$.",
     "rules": [
      [
       "Splitting a fraction",
       "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
       "the denominator is $4$"
      ]
     ],
     "y": "Dividing a sum by a number divides each part of the sum by it."
    },
    {
     "w": "$-\\tfrac34 \\pm \\tfrac{\\sqrt5}{2}i$",
     "r": "Write $\\tfrac24$ as $\\tfrac12$."
    },
    {
     "k": "Both forms are about $-0.75 \\pm 1.118i$."
    }
   ],
   "marks": 1,
   "pages": [
    4,
    15
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A table has $x = 0, 2, 4, 6$ and constant second differences of $8$. What is the coefficient of $x^2$?",
   "opts": [
    {
     "t": "$8$",
     "fb": "This is the second difference itself.",
     "ok": false,
     "y": "Took the second difference to be the coefficient."
    },
    {
     "t": "$1$",
     "fb": "For a step of $h$, the second difference is $2ah^2$. Here $8a = 8$.",
     "ok": true
    },
    {
     "t": "$2$",
     "fb": "Dividing by the step once is not enough. Use $h^2 = 4$.",
     "ok": false,
     "y": "Divided by the step only once."
    },
    {
     "t": "$4$",
     "fb": "$2a = 8$ is true only for a step of $1$.",
     "ok": false,
     "y": "Used the rule for a step of $1$."
    }
   ],
   "sol": [
    {
     "p": "The rule for second differences depends on the step in $x$. Here the step is $2$, not $1$."
    },
    {
     "f": "[[geo auto 320 130 | name 0,2 0 | name 3,2 4 | name 6,2 16 | name 9,2 36 | name 1.5,1 4 | name 4.5,1 12 | name 7.5,1 20 | name 3,0 8 | name 6,0 8 | tag -1.2,2 w x² | seg 0.3,1.75 1.2,1.25 | seg 2.7,1.75 1.8,1.25 | seg 3.3,1.75 4.2,1.25 | seg 5.7,1.75 4.8,1.25 | seg 6.3,1.75 7.2,1.25 | seg 8.7,1.75 7.8,1.25 | seg 1.8,0.75 2.7,0.25 | seg 4.2,0.75 3.3,0.25 | seg 4.8,0.75 5.7,0.25 | seg 7.2,0.75 6.3,0.25]]",
     "c": "Differences of $x^2$ when $x$ goes up in steps of $2$."
    },
    {
     "w": "$x^2$ at $0, 2, 4, 6$ gives $0, 4, 16, 36$",
     "r": "See what $y = x^2$ does with a step of $2$."
    },
    {
     "w": "First differences $4, 12, 20$, second differences $8, 8$",
     "r": "So a number $1$ in front of $x^2$ gives a second difference of $8$.",
     "rules": [
      [
       "Second differences",
       "for equal steps in $x$, constant second differences mean a quadratic",
       "the step is $2$, so the value is $4$ times as large"
      ]
     ],
     "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
    },
    {
     "w": "The coefficient is $1$",
     "r": "In general, for a step of $h$ the second difference is $2ah^2$, where $a$ is the number in front of $x^2$."
    },
    {
     "k": "With $a = 4$ the outputs would be $0, 16, 64$, whose second difference is $32$, not $8$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$z$ is an imaginary number of the form $bi$, where $b$ is a nonzero integer. What kind of number is $z^2$?",
   "opts": [
    {
     "t": "A negative integer",
     "fb": "$(bi)^2 = -b^2$.",
     "ok": true
    },
    {
     "t": "A positive integer",
     "fb": "$i^2 = -1$ makes it negative.",
     "ok": false,
     "y": "Forgot the minus sign that $i^2$ brings."
    },
    {
     "t": "Imaginary",
     "fb": "The square of $i$ is real.",
     "ok": false,
     "y": "Thought that squaring keeps a number imaginary."
    },
    {
     "t": "Irrational",
     "fb": "$b^2$ is an integer.",
     "ok": false,
     "y": "Thought that an integer squared could be irrational."
    }
   ],
   "sol": [
    {
     "p": "Write $z$ as $bi$ and square it. The square of $i$ decides the sign."
    },
    {
     "w": "$z^2 = (bi)^2 = b^2 i^2$",
     "r": "Square both factors.",
     "rules": [
      [
       "Power of a product",
       "$(ab)^n = a^n b^n$",
       "$(bi)^2$ with the factors $b$ and $i$"
      ]
     ],
     "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
    },
    {
     "w": "$z^2 = -b^2$",
     "r": "Replace $i^2$.",
     "rules": [
      [
       "Imaginary unit",
       "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
       "$i^2 = -1$"
      ]
     ],
     "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
    },
    {
     "w": "A negative integer",
     "r": "$b$ is a nonzero integer, so $b^2$ is a positive integer."
    },
    {
     "k": "With $z = 3i$ the square is $-9$."
    }
   ],
   "marks": 1,
   "pages": [
    12,
    13
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is always true for a complex number $z = a + bi$ with $a$ and $b$ real?",
   "opts": [
    {
     "t": "$z + \\overline{z} = 0$",
     "fb": "The sum is $2a$.",
     "ok": false,
     "y": "Thought that the real parts cancel too, but only the imaginary parts do."
    },
    {
     "t": "$|z| = a + b$",
     "fb": "The modulus is $\\sqrt{a^2 + b^2}$.",
     "ok": false,
     "y": "Added the parts instead of using the Pythagorean theorem."
    },
    {
     "t": "$z\\,\\overline{z} = |z|^2$",
     "fb": "Both sides equal $a^2 + b^2$.",
     "ok": true
    },
    {
     "t": "$z\\,\\overline{z} = z^2$",
     "fb": "This is true only for real $z$.",
     "ok": false,
     "y": "Forgot that the conjugate differs from the number itself."
    }
   ],
   "sol": [
    {
     "p": "Both options use the conjugate. Write $z$ with its two parts and compute each side."
    },
    {
     "f": "[[geo auto 230 180 | arr -1,0 5.4,0 | arr 0,-1 0,4.6 | tag 5.4,0 e Re | tag 0,4.6 n Im | poly 0,0 4,0 4,3 | rt 4,0 0,0 4,3 | side 4,0 0,0 a | side 4,3 4,0 b | side 0,0 4,3 ∣z∣ | dot 4,3 | tag 4,3 ne z]]",
     "c": "The modulus is the hypotenuse, so $|z|^2 = a^2 + b^2$."
    },
    {
     "w": "$z\\overline{z} = (a + bi)(a - bi) = a^2 + b^2$",
     "r": "Multiply $z$ by its conjugate.",
     "rules": [
      [
       "Conjugate product",
       "$(a + bi)(a - bi) = a^2 + b^2$",
       "the parts are $a$ and $b$"
      ]
     ],
     "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
    },
    {
     "w": "$|z|^2 = a^2 + b^2$",
     "r": "Square the modulus. The two results are the same.",
     "rules": [
      [
       "Modulus",
       "$|a + bi| = \\sqrt{a^2 + b^2}$",
       "squaring removes the root"
      ]
     ],
     "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
    },
    {
     "k": "With $z = 3 + 4i$, both sides are $25$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want the greatest value of a quadratic $A(x)$ on a domain $p \\le x \\le q$. What must you check after finding the vertex?",
   "hint": "sketch",
   "opts": [
    {
     "t": "Nothing, because the vertex always gives the greatest value",
     "fb": "This is false for an upward parabola, or when the vertex is outside the domain.",
     "ok": false,
     "y": "Assumed that every vertex is a highest point inside the domain."
    },
    {
     "t": "Whether the vertex is inside the domain",
     "fb": "If it is outside, the greatest value is at an endpoint.",
     "ok": true
    },
    {
     "t": "Whether the roots are integers",
     "fb": "Roots do not have to be integers.",
     "ok": false,
     "y": "Worried about the roots, which do not decide the greatest value."
    },
    {
     "t": "Whether $A(0)$ is positive",
     "fb": "This does not affect where the greatest value is.",
     "ok": false,
     "y": "Looked at a value that may not even be in the domain."
    }
   ],
   "sol": [
    {
     "p": "The vertex is only the answer if it is allowed. Compare its position with the ends of the domain."
    },
    {
     "f": "[[plot 0 9 0 11 | fd -0.4(x-6)^2+9 | fn -0.4(x-6)^2+9 ; 2 4 | va 2 | va 4 | tag 2,0 ne p | tag 4,0 ne q | noxt | noyt]]",
     "c": "Here the vertex is outside the domain, so the greatest value is at an endpoint."
    },
    {
     "w": "Find the $x$-coordinate of the vertex",
     "r": "It is $-\\dfrac{b}{2a}$ for a quadratic with coefficients $a$ and $b$.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "the vertex is on this line"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "w": "Is it between $p$ and $q$?",
     "r": "If it is, and the parabola opens downward, the greatest value is there."
    },
    {
     "w": "If not, compare $A(p)$ and $A(q)$",
     "r": "The greatest value is then at an end.",
     "rules": [
      [
       "Increasing and decreasing",
       "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
       "on one side of the vertex the values only rise or only fall"
      ]
     ],
     "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
    },
    {
     "k": "For $A(x) = 10x - x^2$ on $1 \\le x \\le 3$, the vertex $x = 5$ is outside, and the largest value is $A(3) = 21$."
    }
   ],
   "marks": 1,
   "pages": [
    8,
    9
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Graph and solve",
   "stem": "Use a graphing calculator. Let $f(x) = 0.4x^2 - 1.5x - 3$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $f(x) = 0$ to 3 significant figures.",
     "sol": [
      {
       "p": "\"To 3 significant figures\" points to a calculator or the formula, since the roots will not be neat."
      },
      {
       "h": "Method 1: Graphing calculator"
      },
      {
       "w": "$x = -1.44$ $(-1.44397\\ldots)$",
       "r": "Graph $y = 0.4x^2 - 1.5x - 3$ and use G-Solv, then ROOT.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f(x) = 0.4x^2 - 1.5x - 3$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = 5.19$ $(5.19397\\ldots)$",
       "r": "Move right to the second root.",
       "m": "A1"
      },
      {
       "h": "Method 2: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{1.5 \\pm \\sqrt{(-1.5)^2 - 4(0.4)(-3)}}{2(0.4)}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 0.4$, $b = -1.5$, $c = -3$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{1.5 \\pm \\sqrt{7.05}}{0.8}$, so $x = -1.44$ or $x = 5.19$",
       "r": "Work out $2.25 + 4.8 = 7.05$, then evaluate.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -4 8 -6 9 | fn 0.4x^2-1.5x-3 | pt -1.443,0 sw −1.44 | pt 5.193,0 se 5.19]]",
       "c": ""
      },
      {
       "k": "The two roots add to $3.75$, which is $1.5 \\div 0.4$."
      }
     ],
     "ans": "$x = -1.44$ or $x = 5.19$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $f(x) = 2x - 7$ to 3 significant figures.",
     "sol": [
      {
       "p": "This asks where the parabola meets a line. Graph both, or move everything to one side."
      },
      {
       "h": "Method 1: Graphing calculator"
      },
      {
       "w": "$y_1 = 0.4x^2 - 1.5x - 3$ and $y_2 = 2x - 7$",
       "r": "Graph both sides of the equation.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$g(x) = 2x - 7$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 1.35$ $(1.35165\\ldots)$ or $x = 7.40$ $(7.39834\\ldots)$",
       "r": "Use G-Solv, then INTSECT, for each point.",
       "m": "A1"
      },
      {
       "h": "Method 2: Quadratic formula"
      },
      {
       "w": "$0.4x^2 - 3.5x + 4 = 0$",
       "r": "Subtract $2x$ and add $7$ on both sides.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{3.5 \\pm \\sqrt{(-3.5)^2 - 4(0.4)(4)}}{2(0.4)} = \\dfrac{3.5 \\pm \\sqrt{5.85}}{0.8}$",
       "r": "Substitute into the formula.",
       "m": "",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 0.4$, $b = -3.5$, $c = 4$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 1.35$ or $x = 7.40$",
       "r": "Evaluate both values.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -3 10 -9 14 | fn 0.4x^2-1.5x-3 | dash 2,-7 | pt 1.35,-4.296 s x = 1.35 | pt 7.4,7.805 nw x = 7.40]]",
       "c": ""
      },
      {
       "k": "The roots add to $8.75$, which is $3.5 \\div 0.4$."
      }
     ],
     "ans": "$x = 1.35$ or $x = 7.40$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Factor first",
   "stem": "Solve each equation.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$10x^2 + 11x - 6 = 0$",
     "sol": [
      {
       "p": "The coefficient of $x^2$ is $10$. Split the middle term, or use the quadratic formula."
      },
      {
       "h": "Method 1: Split the middle term"
      },
      {
       "w": "$10 \\times (-6) = -60$",
       "r": "Multiply $10$ by $-6$. Two numbers with product $-60$ and sum $11$ are $15$ and $-4$.",
       "m": ""
      },
      {
       "w": "$10x^2 + 15x - 4x - 6 = 0$",
       "r": "Replace $11x$ with $15x - 4x$.",
       "m": "M1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$a = 10$, $b = 11$, $c = -6$, $p = 15$, $q = -4$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$5x(2x + 3) - 2(2x + 3) = 0$, so $(2x + 3)(5x - 2) = 0$",
       "r": "Factor each pair, then take out $2x + 3$.",
       "m": "A1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the common bracket is $2x + 3$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$x = -\\tfrac32$ or $x = \\tfrac25$",
       "r": "Solve $2x + 3 = 0$ and $5x - 2 = 0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = 2x + 3$, $q = 5x - 2$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "h": "Method 2: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{-11 \\pm \\sqrt{11^2 - 4(10)(-6)}}{2(10)}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 10$, $b = 11$, $c = -6$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{-11 \\pm \\sqrt{361}}{20} = \\dfrac{-11 \\pm 19}{20}$",
       "r": "Work out $121 + 240 = 361 = 19^2$.",
       "m": "A1"
      },
      {
       "w": "$x = -\\tfrac32$ or $x = \\tfrac25$",
       "r": "Use $-$ and then $+$.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "k": "The product of the roots is $-\\tfrac35$, the same as $-6 \\div 10$."
      }
     ],
     "ans": "$x = -\\tfrac32$ or $x = \\tfrac25$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$(x + 4)^2 = 3(x + 4)$",
     "sol": [
      {
       "p": "Both sides contain $x + 4$. Treat it as one block and do not divide by it."
      },
      {
       "h": "Method 1: Take out the common factor"
      },
      {
       "w": "$(x + 4)^2 - 3(x + 4) = 0$, so $(x + 4)(x + 1) = 0$",
       "r": "Move every term to one side, then take out $x + 4$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "the factor is $x + 4$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x = -4$ or $x = -1$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 4$, $q = x + 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "h": "Method 2: Expand"
      },
      {
       "w": "$x^2 + 8x + 16 = 3x + 12$, so $x^2 + 5x + 4 = 0$",
       "r": "Expand both sides, then move every term to the left.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 4$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$(x + 4)(x + 1) = 0$, so $x = -4$ or $x = -1$",
       "r": "The numbers $4$ and $1$ have product $4$ and sum $5$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 4$, $q = 1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "h": "Then"
      },
      {
       "n": "Dividing both sides by $x + 4$ loses the solution $x = -4$."
      },
      {
       "k": "Put each value back: $x = -4$ gives $0 = 0$, and $x = -1$ gives $9 = 9$."
      }
     ],
     "ans": "$x = -4$ or $x = -1$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Least value",
   "stem": "Let $f(x) = 4x^2 - 24x + 41$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ in vertex form.",
     "sol": [
      {
       "p": "Vertex form has $x$ in one square. Take the $4$ out of the $x$ terms first."
      },
      {
       "h": "Method 1: Complete the square"
      },
      {
       "w": "$f(x) = 4(x^2 - 6x) + 41$",
       "r": "Take $4$ out of the first two terms.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read from right to left, with $4$ outside"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$f(x) = 4(x^2 - 6x + 9 - 9) + 41 = 4(x - 3)^2 - 36 + 41$",
       "r": "Add and subtract $9$. Outside the bracket, $-9$ is multiplied by $4$.",
       "m": "A1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -6$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$f(x) = 4(x - 3)^2 + 5$",
       "r": "Combine $-36 + 41$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Find the vertex first"
      },
      {
       "w": "$-\\dfrac{-24}{2(4)} = 3$",
       "r": "Find the axis of symmetry.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 4$, $b = -24$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$f(3) = 4(9) - 24(3) + 41 = 36 - 72 + 41 = 5$",
       "r": "Substitute $x = 3$.",
       "m": "A1"
      },
      {
       "w": "$f(x) = 4(x - 3)^2 + 5$",
       "r": "Put the vertex $(3, 5)$ into vertex form.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = 4$, $h = 3$, $k = 5$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -1 7 -2 22 | fn 4(x-3)^2+5 | pt 3,5 s (3, 5)]]",
       "c": ""
      },
      {
       "k": "At $x = 0$ the new form gives $36 + 5 = 41$, the constant of the original."
      }
     ],
     "ans": "$4(x - 3)^2 + 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the greatest value of $\\dfrac{10}{f(x)}$.",
     "sol": [
      {
       "p": "A fraction with a positive top is largest when its bottom is smallest. Part (a) gives the smallest bottom."
      },
      {
       "w": "$f(x) \\ge 5$",
       "r": "The least value of $f$ is $5$, so the denominator is never below $5$.",
       "m": "M1",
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
       "w": "$\\dfrac{10}{f(3)} = \\dfrac{10}{5} = 2$",
       "r": "Use the least value, at $x = 3$.",
       "m": "A1"
      },
      {
       "k": "At $x = 2$ the fraction is $\\tfrac{10}{9}$, which is smaller than $2$."
      }
     ],
     "ans": "$2$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Exact solutions",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Solve $\\dfrac{x}{x - 1} = \\dfrac{x + 4}{3}$. Give exact answers.",
     "sol": [
      {
       "p": "The unknown is on both sides, under a fraction. Clear the denominators first."
      },
      {
       "w": "$3x = (x + 4)(x - 1)$",
       "r": "Multiply both sides by $3(x - 1)$.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x$, $b = x - 1$, $c = x + 4$, $d = 3$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$3x = x^2 + 3x - 4$",
       "r": "Expand the right side.",
       "m": "",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of one bracket times each term of the other"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 - 4 = 0$",
       "r": "Subtract $3x$ from both sides.",
       "m": "A1"
      },
      {
       "w": "$x = \\pm 2$",
       "r": "Take both square roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 4$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x \\ne 1$, so both solutions are valid",
       "r": "The denominator $x - 1$ is $0$ only at $x = 1$.",
       "m": "R1",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x = 1$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "k": "At $x = -2$ the sides are $\\tfrac{-2}{-3}$ and $\\tfrac23$, which agree."
      }
     ],
     "ans": "$x = 2$ or $x = -2$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f5",
   "type": "frq",
   "level": "Advanced",
   "title": "A domain",
   "stem": "The function $g(x) = \\sqrt{10 + 3x - x^2}$ gives real values only when the expression under the root is not negative.",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find the domain of $g$.",
     "sol": [
      {
       "p": "A square root needs a number that is not negative underneath. That is a quadratic inequality."
      },
      {
       "w": "$10 + 3x - x^2 \\ge 0$",
       "r": "The number under the root cannot be negative.",
       "m": "M1",
       "rules": [
        [
         "Even root domain",
         "an even root needs $\\text{radicand} \\ge 0$",
         "the radicand is $10 + 3x - x^2$"
        ]
       ],
       "y": "No real number has a negative square or fourth power, so there is no real even root of a negative number."
      },
      {
       "f": "[[plot -4 7 -8 14 | fn 10+3x-x^2 | under 10+3x-x^2 ; -2 5 | pt -2,0 nw −2 | pt 5,0 ne 5]]",
       "c": "The expression under the root is not negative between −2 and 5."
      },
      {
       "w": "$x^2 - 3x - 10 \\le 0$",
       "r": "Multiply every term by $-1$ and reverse the inequality.",
       "m": "",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "the sign turns round"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$(x - 5)(x + 2) \\le 0$",
       "r": "The numbers $-5$ and $2$ have product $-10$ and sum $-3$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -5$, $q = 2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "Roots $x = -2$ and $x = 5$",
       "r": "Set each factor equal to $0$.",
       "m": "A1"
      },
      {
       "w": "$-2 \\le x \\le 5$",
       "r": "The parabola opens upward, so it is on or below the axis between the roots.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$a = 1$, roots $-2$ and $5$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "n": "Interval notation, $[-2, 5]$, is also accepted."
      },
      {
       "k": "At $x = 0$ the number under the root is $10$, but at $x = 6$ it is $-8$."
      }
     ],
     "ans": "$-2 \\le x \\le 5$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f6",
   "type": "frq",
   "level": "Advanced",
   "title": "Always positive",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find the values of $k$ for which $x^2 + 2kx + (5k + 6) > 0$ for every real $x$.",
     "sol": [
      {
       "p": "\"Positive for every $x$\" means that the graph never reaches the axis. Its discriminant must be negative."
      },
      {
       "h": "Method 1: Discriminant"
      },
      {
       "w": "$\\Delta < 0$",
       "r": "The parabola opens upward, so it stays above the axis if it has no real roots.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "the equation has no real roots"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$(2k)^2 - 4(1)(5k + 6) < 0$, so $4k^2 - 20k - 24 < 0$",
       "r": "Substitute the coefficients into $b^2 - 4ac$ and expand.",
       "m": "A1"
      },
      {
       "w": "$(k - 6)(k + 1) < 0$",
       "r": "Divide by $4$, then factor.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the variable is $k$, with $p = -6$, $q = 1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[plot -4 9 -54 26 | fn 4*x^2-20*x-24 | dots -1,0 6,0 | xl k | yl discriminant | step 1 10]]",
       "c": "The discriminant is negative between its zeros."
      },
      {
       "w": "$-1 < k < 6$",
       "r": "This quadratic in $k$ is negative between its roots.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "$a = 1$, roots $-1$ and $6$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "h": "Method 2: Complete the square"
      },
      {
       "w": "$x^2 + 2kx + 5k + 6 = (x + k)^2 - k^2 + 5k + 6$",
       "r": "Half of $2k$ is $k$. Add and subtract $k^2$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = 2k$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$-k^2 + 5k + 6 > 0$",
       "r": "The least value, at $x = -k$, must be positive.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x + k$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "$(k - 6)(k + 1) < 0$",
       "r": "Multiply by $-1$, reverse the inequality, and factor.",
       "m": "A1"
      },
      {
       "w": "$-1 < k < 6$",
       "r": "The quadratic in $k$ is negative between its roots.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "k": "With $k = 0$ the expression is $x^2 + 6$, always positive. With $k = 7$ it is $-8$ at $x = -7$."
      }
     ],
     "ans": "$-1 < k < 6$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Two transformations",
   "stem": "The graph of $f(x) = x^2 - 4$ is changed to $g(x) = -f(x + 1)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the two transformations.",
     "sol": [
      {
       "p": "Compare $g$ with $f$: one change is inside the bracket and one is outside."
      },
      {
       "w": "Shift left $1$",
       "r": "Here $x$ is replaced by $x + 1$, which moves the graph in the negative $x$ direction.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = -1$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "Reflection in the $x$-axis",
       "r": "The minus sign is outside the function, so every output changes sign.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "$y = -f(x + 1)$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "f": "[[plot -5 5 -6 6 | grid | fd x^2-4 | fn -(x+1)^2+4]]",
       "c": "The dashed graph is f and the solid graph is g."
      },
      {
       "k": "The point $(2, 0)$ of $f$ goes to $(1, 0)$, and $g(1) = -f(2) = 0$."
      }
     ],
     "ans": "Left $1$, and a reflection in the $x$-axis"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the vertex and the $x$-intercepts of $g$.",
     "sol": [
      {
       "p": "Move the key points of $f$ with the two changes, or find the new equation."
      },
      {
       "h": "Method 1: Move the points"
      },
      {
       "w": "$(0, -4)$ moves to $(-1, -4)$, then to $(-1, 4)$",
       "r": "Start from the vertex of $f$. Subtract $1$ from $x$, then change the sign of $y$.",
       "m": "A1",
       "rules": [
        [
         "Reflecting a point",
         "$x$-axis: $(x, y) \\to (x, -y)$, $y$-axis: $(x, y) \\to (-x, y)$",
         "the mirror is the $x$-axis"
        ]
       ],
       "y": "The mirror image is the same distance from the mirror on the other side, so only the distance measured from that axis changes sign."
      },
      {
       "w": "$x^2 - 4 = 0$ gives $x = \\pm 2$",
       "r": "Find the $x$-intercepts of $f$.",
       "m": "M1"
      },
      {
       "w": "$x = -3$ and $x = 1$",
       "r": "Shift each intercept left $1$. The reflection does not move them.",
       "m": "A1"
      },
      {
       "h": "Method 2: Find the equation of g"
      },
      {
       "w": "$g(x) = -(x + 1)^2 + 4$",
       "r": "Substitute $x + 1$ into $f$, then multiply by $-1$.",
       "m": "M1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "the number in front is $-1$, and $x$ becomes $x + 1$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "Vertex $(-1, 4)$",
       "r": "Read it from the vertex form.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = -1$, $h = -1$, $k = 4$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$(x + 1)^2 = 4$, so $x = -3$ or $x = 1$",
       "r": "Set $g(x) = 0$ and solve.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -5 5 -6 6 | fn -(x+1)^2+4 | grid | pt -1,4 n (−1, 4) | pt -3,0 nw −3 | pt 1,0 ne 1]]",
       "c": ""
      },
      {
       "k": "The vertex is halfway between the intercepts: $(-3 + 1) \\div 2 = -1$."
      }
     ],
     "ans": "Vertex $(-1, 4)$, intercepts $x = -3$ and $x = 1$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "The widest gap",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find the greatest vertical distance between $y = 5 - x^2$ and $y = x^2 - 6x + 5$ for $0 \\le x \\le 3$.",
     "sol": [
      {
       "p": "First decide which curve is on top. Then the gap is one quadratic, and its greatest value is at the vertex."
      },
      {
       "w": "At $x = 1$ the heights are $4$ and $0$",
       "r": "Test a value. The curve $y = 5 - x^2$ is above.",
       "m": ""
      },
      {
       "w": "$d(x) = (5 - x^2) - (x^2 - 6x + 5)$",
       "r": "Let $d$ be the gap, written $d(x)$. Subtract the lower curve.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "upper $5 - x^2$, lower $x^2 - 6x + 5$"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "$d(x) = -2x^2 + 6x$",
       "r": "Combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$-x^2$ with $-x^2$, and $5$ with $-5$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "h": "Method 1: Axis of symmetry"
      },
      {
       "w": "$x = -\\dfrac{6}{2(-2)} = 1.5$",
       "r": "Find the vertex. It is inside $0 \\le x \\le 3$.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -2$, $b = 6$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$d(1.5) = -2(2.25) + 6(1.5) = -4.5 + 9 = 4.5$",
       "r": "Substitute $x = 1.5$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Graphing calculator"
      },
      {
       "w": "$y = -2x^2 + 6x$ for $0 \\le x \\le 3$",
       "r": "Graph the distance and use G-Solv, then MAX.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "it opens downward, so look for the maximum"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "Greatest distance $4.5$",
       "r": "Read the $y$-coordinate of $(1.5, 4.5)$.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -1 5 -6 8 | fn 5-x^2 ; 0 3 | fn x^2-6x+5 ; 0 3 | seg 1.5,2.75 1.5,-1.75 cc | tag 1.5,0.5 e d = 4.5 | pt 0,5 ne (0, 5) | pt 3,-4 se (3, −4)]]",
       "c": "The widest gap d is at x = 1.5."
      },
      {
       "k": "The gap is $4$ at both $x = 1$ and $x = 2$, a little less than $4.5$."
      }
     ],
     "ans": "$4.5$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Largest rectangle",
   "stem": "A rectangle has its base on the $x$-axis and its two upper corners on $y = 6 - 0.5x^2$.\n\n[[plot -4.5 4.5 -1 8 | -0.5,0,6 | box -2.6 2.6 2.62 | pt 2.6,0 s x]]",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find the greatest possible area.",
     "sol": [
      {
       "p": "Both sides of the rectangle depend on where its right side is. Write the area with one letter, then maximize it."
      },
      {
       "w": "Width $= 2x$ and height $= 6 - 0.5x^2$",
       "r": "The curve is symmetric, so the base goes from $-x$ to $x$.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is $x = 0$"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "$A(x) = 2x(6 - 0.5x^2) = 12x - x^3$",
       "r": "Let $A$ be the area, written $A(x)$. Multiply width by height.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 2x$, $w = 6 - 0.5x^2$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$y = 12x - x^3$ for $0 < x < \\sqrt{12}$",
       "r": "Graph the area where both sides are positive, and use G-Solv, then MAX.",
       "m": "M1"
      },
      {
       "w": "Greatest area $16$, at $x = 2$",
       "r": "Read the maximum point $(2, 16)$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 4 0 20 | fn 2x(6-0.5x^2) ; 0 3.464 | pt 2,16 n (2, 16) | xl x | yl area A(x)]]",
       "c": ""
      },
      {
       "k": "The sides are then $4$ and $4$, so the area is $16$. At $x = 1$ it is only $11$."
      }
     ],
     "ans": "$16$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Two trains",
   "stem": "Two trains leave the same station at the same time. One travels north at $x$ km/h, and the other travels east $20$ km/h faster. After $2$ hours they are $200$ km apart.\n\n[[geo auto 250 170 | poly 0,0 8,0 0,6 | rt 0,0 0,6 8,0 | side 8,0 0,0 2(x + 20) | side 0,6 8,0 200 km | side 0,0 0,6 2x | tag 0,0 sw station]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $x^2 + 20x - 4800 = 0$.",
     "sol": [
      {
       "p": "The two trains move at right angles, so their distances and the gap make a right triangle."
      },
      {
       "w": "Distances $2x$ and $2(x + 20)$",
       "r": "Distance is speed times time, and the time is $2$ hours.",
       "m": "",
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
       "w": "$(2x)^2 + \\big(2(x + 20)\\big)^2 = 200^2$",
       "r": "North and east are perpendicular.",
       "m": "M1",
       "rules": [
        [
         "Pythagorean theorem",
         "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
         "the legs are $2x$ and $2(x + 20)$, and the hypotenuse is $200$"
        ]
       ],
       "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
      },
      {
       "w": "$4x^2 + 4(x^2 + 40x + 400) = 40000$",
       "r": "Square each term.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 20$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$2x^2 + 40x - 9600 = 0$",
       "r": "Divide by $4$, combine like terms and subtract $10000$.",
       "m": "A1"
      },
      {
       "w": "$x^2 + 20x - 4800 = 0$",
       "r": "Divide every term by $2$.",
       "m": "AG"
      },
      {
       "k": "At $x = 60$ the distances are $120$ and $160$ km, and the gap is $200$ km."
      }
     ],
     "ans": "$x^2 + 20x - 4800 = 0$, as required"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the speed of each train.",
     "sol": [
      {
       "p": "Solve the equation from part (a), then keep only the value that can be a speed."
      },
      {
       "h": "Method 1: Factor"
      },
      {
       "w": "$(x - 60)(x + 80) = 0$",
       "r": "The numbers $80$ and $-60$ have product $-4800$ and sum $20$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -60$, $q = 80$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 60$, so the speeds are $60$ km/h and $80$ km/h",
       "r": "Reject $x = -80$. The other train is $20$ km/h faster.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $x - 60$ and $x + 80$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "h": "Method 2: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{-20 \\pm \\sqrt{20^2 - 4(1)(-4800)}}{2(1)} = \\dfrac{-20 \\pm 140}{2}$",
       "r": "Substitute into the formula. Here $\\sqrt{19600} = 140$.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = 20$, $c = -4800$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 60$, so the speeds are $60$ km/h and $80$ km/h",
       "r": "Reject $x = -80$, then add $20$.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "k": "The distances $120$, $160$ and $200$ are $40$ times $3$, $4$ and $5$."
      }
     ],
     "ans": "$60$ km/h and $80$ km/h"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Handshakes",
   "stem": "In a group, each person shakes hands once with every other person. For $1, 2, 3, 4, 5$ people there are $0, 1, 3, 6, 10$ handshakes.\n\n[[geo auto 170 160 | seg -1.763,-2.427 1.763,-2.427 | seg -1.763,-2.427 2.853,0.927 | seg -1.763,-2.427 0,3 | seg -1.763,-2.427 -2.853,0.927 | seg 1.763,-2.427 2.853,0.927 | seg 1.763,-2.427 0,3 | seg 1.763,-2.427 -2.853,0.927 | seg 2.853,0.927 0,3 | seg 2.853,0.927 -2.853,0.927 | seg 0,3 -2.853,0.927 | dot -1.763,-2.427 | dot 1.763,-2.427 | dot 2.853,0.927 | dot 0,3 | dot -2.853,0.927]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Use differences to explain why the model is quadratic.",
     "sol": [
      {
       "p": "The numbers of people go up by $1$. Look at the differences twice."
      },
      {
       "w": "$1 - 0, \\; 3 - 1, \\; 6 - 3, \\; 10 - 6$ gives $1, 2, 3, 4$",
       "r": "Subtract neighboring values.",
       "m": "M1"
      },
      {
       "w": "$2 - 1, \\; 3 - 2, \\; 4 - 3$ gives $1, 1, 1$",
       "r": "Subtract again. The second differences are constant.",
       "m": "R1",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "they are all $1$"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "k": "The first differences go up by exactly $1$: a new person shakes one more hand than the last one did."
      }
     ],
     "ans": "The second differences are all $1$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find a formula for the number of handshakes $H$ between $n$ people.",
     "sol": [
      {
       "p": "Constant second differences mean $H = an^2 + bn + c$. You can also count the handshakes directly."
      },
      {
       "h": "Method 1: Use the differences"
      },
      {
       "w": "$2a = 1$, so $a = 0.5$",
       "r": "Let $a$, $b$ and $c$ be the three constants. For a step of $1$, the second difference is $2a$.",
       "m": "A1",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "the second difference is $1$"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "w": "$0.5 + b + c = 0$ and $0.5(4) + 2b + c = 1$",
       "r": "Substitute $n = 1$, $H = 0$ and $n = 2$, $H = 1$ into $H = an^2 + bn + c$.",
       "m": "M1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "each row of the data must satisfy the formula"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$b + c = -0.5$ and $2b + c = -1$, so $b = -0.5$ and $c = 0$",
       "r": "Subtract the first equation from the second.",
       "m": "",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "here they are subtracted"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$H = 0.5n^2 - 0.5n$",
       "r": "Put the three values in.",
       "m": "A1"
      },
      {
       "h": "Method 2: Count the handshakes"
      },
      {
       "w": "$n(n - 1)$",
       "r": "Each of the $n$ people shakes hands with $n - 1$ others.",
       "m": "M1",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$n$ choices for one person, then $n - 1$ for the other"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "w": "$H = \\dfrac{n(n - 1)}{2}$",
       "r": "This counts every handshake twice, once for each person, so divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$H = 0.5n^2 - 0.5n$",
       "r": "Expand the brackets and combine like terms.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot 0 6 -1 11 | fn 0.5x^2-0.5x ; 0.5 5.5 | dots 1,0 2,1 3,3 4,6 5,10 | tag 0.4,9 e a = 0.5, b = −0.5, c = 0 | xl n | yl H]]",
       "c": "The five counts lie on the parabola."
      },
      {
       "k": "For six people the formula gives $15$, which is the number of pairs you can choose from six."
      }
     ],
     "ans": "$H = 0.5n^2 - 0.5n$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f12",
   "type": "frq",
   "level": "Basic",
   "title": "Name the sets",
   "stem": "Give the smallest set that contains each number. Choose from natural, integer, rational, irrational and imaginary.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "$\\sqrt{\\tfrac{4}{9}}$",
     "sol": [
      {
       "p": "Take the root first, then decide which family the result belongs to."
      },
      {
       "w": "$\\sqrt{\\tfrac49} = \\dfrac{\\sqrt4}{\\sqrt9} = \\tfrac23$",
       "r": "Take the root of the top and of the bottom.",
       "m": "A1",
       "rules": [
        [
         "Quotient of roots",
         "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
         "$a = 4$, $b = 9$"
        ]
       ],
       "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
      },
      {
       "w": "Rational",
       "r": "A fraction of two integers that is not a whole number.",
       "m": "",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$p = 2$, $q = 3$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      },
      {
       "k": "Multiplying $\\tfrac23$ by itself returns the number under the root, $\\tfrac49$."
      }
     ],
     "ans": "Rational"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "$\\sqrt{18}$",
     "sol": [
      {
       "p": "Take out the largest square factor, then see whether a root remains."
      },
      {
       "w": "$\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt2$",
       "r": "Split off the square factor $9$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 9$, $b = 2$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "Irrational",
       "r": "The number $2$ is not a perfect square, so the decimals never end or repeat.",
       "m": "",
       "rules": [
        [
         "Irrational number",
         "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
         "$\\sqrt2$ is irrational"
        ]
       ],
       "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
      },
      {
       "k": "On a calculator it is $4.2426\\ldots$, with no repeating block."
      }
     ],
     "ans": "Irrational"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "$i^6 - 2$",
     "sol": [
      {
       "p": "Simplify the power of $i$ before you name the number."
      },
      {
       "w": "$i^6 = i^4 \\times i^2 = 1 \\times (-1) = -1$",
       "r": "Split the power into $i^4$ and $i^2$.",
       "m": "",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$i^2 = -1$, so $i^4 = 1$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$i^6 - 2 = -3$, an integer",
       "r": "It is a whole number below zero, so it is not natural.",
       "m": "A1",
       "rules": [
        [
         "Number sets",
         "natural $\\subset$ integer $\\subset$ rational $\\subset$ real $\\subset$ complex",
         "$-3$ is in the integers but not in the natural numbers"
        ]
       ],
       "y": "Each set is built by adding new numbers to the one before it, so nothing is lost on the way."
      },
      {
       "k": "Another route: $i^6 = (i^2)^3 = (-1)^3 = -1$."
      }
     ],
     "ans": "Integer"
    }
   ],
   "marks": 3,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Real or not?",
   "stem": "Let $z = 1 + ki$ and $w = 4 - 2i$, where $k$ is real.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $zw$ in the form $a + bi$.",
     "sol": [
      {
       "p": "Multiply the two brackets as usual, then replace $i^2$."
      },
      {
       "w": "$(1 + ki)(4 - 2i) = 4 - 2i + 4ki - 2ki^2$",
       "r": "Multiply each term by each term.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "four products in all"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= 4 - 2i + 4ki + 2k$",
       "r": "Replace $i^2$ with $-1$.",
       "m": "A1",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$-2ki^2 = 2k$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$= (4 + 2k) + (4k - 2)i$",
       "r": "Group the real parts and the imaginary parts.",
       "m": "A1",
       "rules": [
        [
         "Adding complex numbers",
         "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
         "real with real, imaginary with imaginary"
        ]
       ],
       "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
      },
      {
       "k": "With $k = 0$ the product is $4 - 2i$, which is just $w$."
      }
     ],
     "ans": "$(4 + 2k) + (4k - 2)i$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $k$ if $zw$ is real, and find $zw$ in that case.",
     "sol": [
      {
       "p": "A real number has no imaginary part. Set that part of part (a) to zero."
      },
      {
       "w": "$4k - 2 = 0$, so $k = \\tfrac12$",
       "r": "The imaginary part must vanish.",
       "m": "M1",
       "rules": [
        [
         "Equal complex numbers",
         "$a + bi = c + di$ only when $a = c$ and $b = d$",
         "the imaginary parts of $zw$ and of a real number are both $0$"
        ]
       ],
       "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
      },
      {
       "w": "$zw = 4 + 2\\left(\\tfrac12\\right) = 5$",
       "r": "Substitute $k = \\tfrac12$ into the real part.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 7 -3 3 | grid | arr 0,0 5,0 | pt 5,0 n zw = 5 | xl real part | yl imaginary part]]",
       "c": "A real number lies on the horizontal axis."
      },
      {
       "k": "Multiplying out $\\left(1 + \\tfrac12 i\\right)(4 - 2i)$ gives $4 - 2i + 2i + 1 = 5$."
      }
     ],
     "ans": "$k = \\tfrac12$, $zw = 5$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Quotient and modulus",
   "stem": "Let $z = \\dfrac{10}{3 - 4i}$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $z$ in the form $a + bi$.",
     "sol": [
      {
       "p": "An $i$ in the denominator is removed with the conjugate."
      },
      {
       "w": "$z = \\dfrac{10}{3 - 4i} \\times \\dfrac{3 + 4i}{3 + 4i}$",
       "r": "Multiply the top and bottom by the conjugate of the denominator.",
       "m": "M1",
       "rules": [
        [
         "Complex conjugate",
         "the conjugate of $a + bi$ is $a - bi$",
         "the conjugate of $3 - 4i$ is $3 + 4i$"
        ]
       ],
       "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
      },
      {
       "w": "$z = \\dfrac{30 + 40i}{25}$",
       "r": "The bottom is $3^2 + 4^2$, and it is real.",
       "m": "A1",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = 3$, $b = 4$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "$z = \\tfrac65 + \\tfrac85 i$",
       "r": "Divide both parts by $25$ and simplify the fractions.",
       "m": "A1",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "the denominator is $25$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "f": "[[plot -1 4 -1 3 | grid | arr 0,0 1.2,1.6 | pt 1.2,1.6 e 6/5 + 8/5 i | xl real part | yl imaginary part]]",
       "c": ""
      },
      {
       "k": "Multiplying back, $\\left(\\tfrac65 + \\tfrac85 i\\right)(3 - 4i)$ gives $\\tfrac{18 + 32}{5} = 10$."
      }
     ],
     "ans": "$\\tfrac65 + \\tfrac85 i$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $|z|$.",
     "sol": [
      {
       "p": "The modulus is the distance from the origin. Use your two parts, or divide the moduli."
      },
      {
       "h": "Method 1: Modulus formula"
      },
      {
       "w": "$|z| = \\sqrt{\\left(\\tfrac65\\right)^2 + \\left(\\tfrac85\\right)^2} = \\sqrt{\\tfrac{36 + 64}{25}}$",
       "r": "Substitute the two parts.",
       "m": "M1",
       "rules": [
        [
         "Modulus",
         "$|a + bi| = \\sqrt{a^2 + b^2}$",
         "$a = \\tfrac65$, $b = \\tfrac85$"
        ]
       ],
       "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
      },
      {
       "w": "$= \\sqrt4 = 2$",
       "r": "The fraction is $\\tfrac{100}{25} = 4$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Divide the moduli"
      },
      {
       "w": "$|z| = \\dfrac{|10|}{|3 - 4i|} = \\dfrac{10}{\\sqrt{3^2 + (-4)^2}}$",
       "r": "Take the size of the top and of the bottom separately.",
       "m": "M1",
       "rules": [
        [
         "Modulus of a quotient",
         "$\\left|\\dfrac{z}{w}\\right| = \\dfrac{|z|}{|w|}$",
         "the top is $10$ and the bottom is $3 - 4i$"
        ]
       ],
       "y": "Since $\\dfrac zw \\times w = z$ and sizes multiply, $\\left|\\dfrac zw\\right| \\times |w| = |z|$."
      },
      {
       "w": "$= \\dfrac{10}{5} = 2$",
       "r": "Work out $\\sqrt{25} = 5$.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "k": "The point is $(1.2, 1.6)$, a $3$-$4$-$5$ triangle scaled by $0.4$, so its long side is $2$."
      }
     ],
     "ans": "$2$"
    }
   ],
   "marks": 5,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Imaginary roots",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Solve $5x^2 - 2x + 1 = 0$ in the form $a + bi$.",
     "sol": [
      {
       "p": "This does not factor with real numbers, so use the formula or complete the square."
      },
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{2 \\pm \\sqrt{(-2)^2 - 4(5)(1)}}{2(5)}$",
       "r": "Substitute the coefficients into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 5$, $b = -2$, $c = 1$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{2 \\pm \\sqrt{-16}}{10}$",
       "r": "Work out $4 - 20 = -16$.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{2 \\pm 4i}{10}$",
       "r": "Take the root of $16$ and put $i$ beside it.",
       "m": "A1",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$k = 16$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$x = \\tfrac15 \\pm \\tfrac25 i$",
       "r": "Divide both terms by $10$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Complete the square"
      },
      {
       "w": "$x^2 - \\tfrac25 x = -\\tfrac15$",
       "r": "Subtract $1$, then divide every term by $5$.",
       "m": "M1"
      },
      {
       "w": "$\\left(x - \\tfrac15\\right)^2 = -\\tfrac{4}{25}$",
       "r": "Add $\\tfrac{1}{25}$ to both sides. On the right, $-\\tfrac15 + \\tfrac1{25} = -\\tfrac4{25}$.",
       "m": "A1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -\\tfrac25$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$x - \\tfrac15 = \\pm\\tfrac25 i$",
       "r": "Take both square roots.",
       "m": "A1",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = \\tfrac{4}{25}$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "w": "$x = \\tfrac15 \\pm \\tfrac25 i$",
       "r": "Add $\\tfrac15$ to both sides.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -1.5 2 -1 6 | fn 5x^2-2x+1 | pt 0.2,0.8 s]]",
       "c": "The graph does not meet the x-axis."
      },
      {
       "k": "The two roots add to $\\tfrac25$ and multiply to $\\tfrac1{25} + \\tfrac4{25} = \\tfrac15$, matching $x^2 - \\tfrac25 x + \\tfrac15$."
      }
     ],
     "ans": "$x = \\tfrac15 \\pm \\tfrac25 i$"
    }
   ],
   "marks": 4,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f16",
   "type": "frq",
   "level": "On-level",
   "title": "From root to equation",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "A parabola with real coefficients has the root $5 - 2i$ and passes through $(3, -16)$. Find its equation in the form $y = ax^2 + bx + c$.",
     "sol": [
      {
       "p": "Real coefficients mean that complex roots come in pairs. Two roots give the quadratic up to a constant."
      },
      {
       "w": "Sum $= (5 - 2i) + (5 + 2i) = 10$ and product $= 25 - 4i^2 = 29$",
       "r": "The other root is $5 + 2i$.",
       "m": "",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 5$, $q = 2$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "$y = a(x^2 - 10x + 29)$",
       "r": "Build the quadratic from the sum and the product, with a constant $a$ in front.",
       "m": "M1",
       "rules": [
        [
         "Sum and product of solutions",
         "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
         "a sum of $10$ and a product of $29$"
        ]
       ],
       "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
      },
      {
       "w": "$-16 = a(3^2 - 10(3) + 29)$",
       "r": "Substitute the point $(3, -16)$.",
       "m": "M1",
       "rules": [
        [
         "Point on a line",
         "a point is on a line when its coordinates make the equation true",
         "the point is on the curve"
        ]
       ],
       "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
      },
      {
       "w": "$8a = -16$, so $a = -2$",
       "r": "Work out $9 - 30 + 29 = 8$.",
       "m": "A1"
      },
      {
       "w": "$y = -2x^2 + 20x - 58$",
       "r": "Multiply each term by $-2$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 -24 2 | fn -2(x-5)^2-8 | pt 5,-8 n (5, −8) | pt 3,-16 w (3, −16)]]",
       "c": ""
      },
      {
       "k": "The new equation gives $-18 + 60 - 58 = -16$ at $x = 3$, and its discriminant $400 - 464$ is negative, as it must be."
      }
     ],
     "ans": "$y = -2x^2 + 20x - 58$"
    }
   ],
   "marks": 4,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A bridge arch",
   "stem": "The arch of a bridge is modeled by $y = -0.05(x - 20)^2 + 20$, where $x$ and $y$ are in meters and the road is at $y = 0$.\n\n[[plot 0 44 0 24 | fn -0.05(x-20)^2+20 ; 0 40 | xl x (m) | yl height y (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe how $y = -0.05x^2$ is moved to give this graph.",
     "sol": [
      {
       "p": "Compare with vertex form: the number with $x$ moves sideways, the number added moves up or down."
      },
      {
       "w": "Right $20$",
       "r": "$x$ is replaced by $x - 20$.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$h = 20$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "w": "Up $20$",
       "r": "$20$ is added to the output.",
       "m": "A1",
       "rules": [
        [
         "Shifting a graph",
         "$f(x) + k$ moves it up $k$, and $f(x - h)$ moves it right $h$",
         "$k = 20$"
        ]
       ],
       "y": "Adding outside changes each output; taking from $x$ makes the same output happen later."
      },
      {
       "k": "The vertex moves from $(0, 0)$ to $(20, 20)$, the top of the arch in the sketch."
      }
     ],
     "ans": "Right $20$ and up $20$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "How wide is the arch at road level?",
     "sol": [
      {
       "p": "The road is at height zero, so the width is the distance between the two zeros."
      },
      {
       "w": "$-0.05(x - 20)^2 + 20 = 0$, so $(x - 20)^2 = 400$",
       "r": "Subtract $20$, then divide by $-0.05$.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the arch meets the road where $y = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x - 20 = \\pm 20$, so $x = 0$ or $x = 40$",
       "r": "Take both square roots.",
       "m": "",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 400$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "Width $= 40 - 0 = 40$ m",
       "r": "Subtract the left end from the right end.",
       "m": "A1"
      },
      {
       "k": "The two ends are each $20$ m from the axis $x = 20$."
      }
     ],
     "ans": "$40$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For which values of $x$ is the arch at least $15$ m high?",
     "sol": [
      {
       "p": "\"At least\" means that the height is $15$ or more. Solve the inequality."
      },
      {
       "w": "$-0.05(x - 20)^2 + 20 \\ge 15$",
       "r": "Write the condition on $y$.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at least $15$ means $y \\ge 15$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "$(x - 20)^2 \\le 100$",
       "r": "Subtract $20$, then divide by $-0.05$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a negative number",
         "if $a < b$ and $c < 0$, then $ac > bc$, and the same for dividing",
         "the sign turns round"
        ]
       ],
       "y": "A negative factor flips the number line about $0$, so the order turns round: $2 < 3$ but $-2 > -3$."
      },
      {
       "w": "$-10 \\le x - 20 \\le 10$",
       "r": "A square is at most $100$ when the number is from $-10$ to $10$.",
       "m": "",
       "rules": [
        [
         "Absolute value inside a bound",
         "$|A| < k$ means $-k < A < k$, for $k > 0$; the same with $\\le$",
         "the number is $x - 20$ and the bound is $10$"
        ]
       ],
       "y": "The numbers less than $k$ units from $0$ are the ones between $-k$ and $k$."
      },
      {
       "w": "$10 \\le x \\le 30$",
       "r": "Add $20$ to all three parts.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 44 0 24 | fn -0.05(x-20)^2+20 ; 0 40 | ha 15 | pt 10,15 nw 10 | pt 30,15 ne 30 | xl x (m) | yl height y (m)]]",
       "c": ""
      },
      {
       "k": "At the middle, $x = 20$, the height is $20$ m. At $x = 5$ it is only $8.75$ m."
      }
     ],
     "ans": "$10 \\le x \\le 30$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A second arch has half the width and the same height. Write its equation, if it also starts at $x = 0$.",
     "sol": [
      {
       "p": "Half the width at the same height is a horizontal squeeze. You can also build the new arch from its vertex."
      },
      {
       "h": "Method 1: Horizontal shrink"
      },
      {
       "w": "$y = f(2x)$",
       "r": "Let $f$ be the function of the first arch. The factor is $\\tfrac12$.",
       "m": "M1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$b = 2$, so every width is halved"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "$y = -0.05(2x - 20)^2 + 20$",
       "r": "Put $2x$ where $x$ was.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the new vertex"
      },
      {
       "w": "$y = a(x - 10)^2 + 20$ and $0 = a(0 - 10)^2 + 20$",
       "r": "Call the number in front $a$. The new arch runs from $0$ to $20$, so the top is at $(10, 20)$.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 10$, $k = 20$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$100a = -20$, so $a = -0.2$ and $y = -0.2(x - 10)^2 + 20$",
       "r": "Solve for the number in front.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "n": "The two forms are equal, because $(2x - 20)^2 = 4(x - 10)^2$ and $-0.05 \\times 4 = -0.2$."
      },
      {
       "f": "[[plot 0 44 0 24 | fd -0.05(x-20)^2+20 ; 0 40 | fn -0.2(x-10)^2+20 ; 0 20 | pt 10,20 n (10, 20) | tag 23,8 e f | tag 3,3 e a = −0.2 | xl x (m) | yl height y (m)]]",
       "c": "The first arch f is dashed, and the new arch is solid."
      },
      {
       "k": "At $x = 5$ the new height is $15$ m, the same as the first arch at $x = 10$."
      }
     ],
     "ans": "$y = -0.05(2x - 20)^2 + 20$, which is $y = -0.2(x - 10)^2 + 20$"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    5,
    7
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "One parameter",
   "stem": "Let $f(x) = x^2 - 6x + c$, where $c$ is real.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write $f(x)$ in vertex form.",
     "sol": [
      {
       "p": "Halve the number with $x$ to build a perfect square."
      },
      {
       "w": "$f(x) = x^2 - 6x + 9 - 9 + c$",
       "r": "Add and subtract $9$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$b = -6$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$f(x) = (x - 3)^2 + c - 9$",
       "r": "Write the first three terms as a square.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "read from right to left, with $x - 3$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "At $x = 0$ this gives $9 + c - 9 = c$, the constant term."
      }
     ],
     "ans": "$f(x) = (x - 3)^2 + c - 9$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $c$ does $f(x) = 0$ have two different real solutions?",
     "sol": [
      {
       "p": "Two different real solutions means the discriminant is positive, or the vertex is below the axis."
      },
      {
       "h": "Method 1: Discriminant"
      },
      {
       "w": "$(-6)^2 - 4(1)(c) > 0$",
       "r": "Substitute into $\\Delta = b^2 - 4ac$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "there are two distinct real roots"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$36 > 4c$, so $c < 9$",
       "r": "Add $4c$ to both sides, then divide by $4$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the vertex"
      },
      {
       "w": "$c - 9 < 0$",
       "r": "The graph opens upward, so its vertex $(3, c - 9)$ must lie below the $x$-axis.",
       "m": "M1",
       "rules": [
        [
         "Which way a parabola opens",
         "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
         "the number in front of $x^2$ is $1$"
        ]
       ],
       "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
      },
      {
       "w": "$c < 9$",
       "r": "Add $9$ to both sides.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "k": "With $c = 9$ there is only the double root $3$, and with $c = 10$ there is none."
      }
     ],
     "ans": "$c < 9$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $f(x) = 0$ exactly when $c = 2$.",
     "sol": [
      {
       "p": "The vertex form from part (a) needs only a square root."
      },
      {
       "h": "Method 1: Use the vertex form"
      },
      {
       "w": "$(x - 3)^2 = 7$",
       "r": "Substitute $c = 2$ and add $7$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$x = 3 \\pm \\sqrt7$",
       "r": "Take both square roots, then add $3$.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 7$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "h": "Method 2: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4(1)(2)}}{2} = \\dfrac{6 \\pm \\sqrt{28}}{2}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -6$, $c = 2$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 3 \\pm \\sqrt7$",
       "r": "Use $\\sqrt{28} = 2\\sqrt7$, then divide both terms by $2$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 4$, $b = 7$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "h": "Then"
      },
      {
       "k": "Their sum is $6$ and their product is $9 - 7 = 2$, as $x^2 - 6x + 2$ requires."
      }
     ],
     "ans": "$x = 3 \\pm \\sqrt7$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The solutions of $f(x) = 0$ differ by $4$. Find $c$.",
     "sol": [
      {
       "p": "The two roots sit the same distance on each side of the axis. A gap of $4$ fixes them."
      },
      {
       "h": "Method 1: Use the vertex form"
      },
      {
       "w": "$x = 3 \\pm \\sqrt{9 - c}$",
       "r": "Solve $(x - 3)^2 = 9 - c$.",
       "m": "M1"
      },
      {
       "w": "$2\\sqrt{9 - c} = 4$",
       "r": "Subtract the smaller solution from the larger one.",
       "m": "A1"
      },
      {
       "w": "$9 - c = 4$, so $c = 5$",
       "r": "Divide by $2$, then square both sides.",
       "m": "A1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "the sides are $\\sqrt{9 - c}$ and $2$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "h": "Method 2: Use symmetry"
      },
      {
       "w": "$x = 3 - 2 = 1$ and $x = 3 + 2 = 5$",
       "r": "Each root is $2$ from the axis.",
       "m": "M1",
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
       "w": "$(x - 1)(x - 5) = x^2 - 6x + 5$",
       "r": "Multiply the factors.",
       "m": "A1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "the zeros are $1$ and $5$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$c = 5$",
       "r": "Compare with $x^2 - 6x + c$.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -1 7 -6 8 | fn x^2-6x+5 | pt 1,0 sw 1 | pt 5,0 se 5]]",
       "c": "With c = 5 the solutions are 1 and 5, which differ by 4."
      },
      {
       "k": "The value $5$ is below $9$, so the two roots are real and different, and $5 - 1 = 4$."
      }
     ],
     "ans": "$c = 5$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    4,
    6
   ],
   "calc": false
  },
  {
   "id": "a1-a-s-f19",
   "type": "frq",
   "level": "Multistage",
   "title": "A greenhouse",
   "stem": "The cross section of a greenhouse roof is $y = 9 - x^2$, where $x$ and $y$ are in meters. The floor is the $x$-axis.\n\n[[plot -4 4 -1 10 | fn 9-x^2 ; -3 3 | box -1.2 1.2 7.56 | noyt | xl x (m) | yl height y (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the width of the floor.",
     "sol": [
      {
       "p": "The floor meets the roof where the height is zero."
      },
      {
       "w": "$9 - x^2 = 0$, so $x = \\pm 3$",
       "r": "Move $x^2$ across and take both square roots.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$y = 0$ on the floor"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$3 - (-3) = 6$ m",
       "r": "Subtract the left end from the right end.",
       "m": "A1"
      },
      {
       "k": "The roof is symmetric, so the width is twice the distance $3$ from the middle."
      }
     ],
     "ans": "$6$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "A rectangular door has its base on the floor and its upper corners on the roof. It must be $2.4$ m wide. Find its height and area.",
     "sol": [
      {
       "p": "The door is centered, so its corners are half a width from the middle."
      },
      {
       "w": "$x = \\dfrac{2.4}{2} = 1.2$",
       "r": "The door goes from $-1.2$ to $1.2$.",
       "m": "M1",
       "rules": [
        [
         "Symmetry of a parabola",
         "points at the same height are equally far from the axis, so the axis is $x = \\dfrac{p + q}{2}$",
         "the axis is the $y$-axis"
        ]
       ],
       "y": "A parabola folds onto itself along its axis, so each point has a partner straight across."
      },
      {
       "w": "Height $= 9 - 1.2^2 = 7.56$ m",
       "r": "Substitute $x = 1.2$ into the roof equation.",
       "m": "A1"
      },
      {
       "w": "Area $= 2.4 \\times 7.56 = 18.1$ $(18.144)$ m²",
       "r": "Multiply width by height.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 2.4$, $w = 7.56$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "The left corner $x = -1.2$ gives the same height, so both corners touch the roof."
      }
     ],
     "ans": "Height $7.56$ m, area $18.1$ m²"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the greatest possible area of such a door, and its width.",
     "sol": [
      {
       "p": "Let one corner move. The width and height both follow from it, and then the area can be maximized."
      },
      {
       "w": "$A(x) = 2x(9 - x^2) = 18x - 2x^3$",
       "r": "Let $A$ be the area, written $A(x)$, with $x$ the right corner.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 2x$, $w = 9 - x^2$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "Greatest area $20.8$ $(20.7846\\ldots)$ m²",
       "r": "Graph the area for $0 < x < 3$ and use G-Solv, then MAX.",
       "m": "A1"
      },
      {
       "w": "Width $= 2 \\times 1.73205\\ldots = 3.46$ m",
       "r": "The maximum is at half the width.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 3.5 0 25 | fn 18x-2x^3 ; 0 3 | pt 1.732,20.78 n (1.73, 20.8) | xl x | yl area A(x) (m²)]]",
       "c": ""
      },
      {
       "k": "The door in part (b) had area $18.1$ m², and this larger door beats it."
      }
     ],
     "ans": "$20.8$ m², with width $3.46$ m"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A pipe follows $y = 2x + 1$ inside the greenhouse. Find the greatest vertical distance from the pipe to the roof for $0 \\le x \\le 2$.",
     "sol": [
      {
       "p": "The vertical gap is the top minus the bottom. Find where it is largest, inside the allowed values."
      },
      {
       "w": "$d(x) = (9 - x^2) - (2x + 1) = -x^2 - 2x + 8$",
       "r": "Let $d$ be the gap, written $d(x)$. Subtract the pipe from the roof.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "upper $9 - x^2$, lower $2x + 1$"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "The vertex is at $x = -\\dfrac{-2}{2(-1)} = -1$",
       "r": "It lies outside $0 \\le x \\le 2$, so check the ends.",
       "m": "A1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "the coefficients are $-1$ and $-2$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$d(0) = 8$ and $d(2) = 0$, so the greatest distance is $8$ m",
       "r": "Compare the two ends.",
       "m": "A1",
       "rules": [
        [
         "Increasing and decreasing",
         "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
         "the gap only falls to the right of its vertex"
        ]
       ],
       "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
      },
      {
       "f": "[[plot -4 4 -1 10 | fn 9-x^2 ; -3 3 | fd 2x+1 ; 0 2 | seg 0,1 0,9 cc | tag 0.1,6 e d = 8 | pt 0,1 e (0, 1) | pt 0,9 ne (0, 9) | pt 2,5 ne (2, 5)]]",
       "c": "The widest gap d is at x = 0."
      },
      {
       "k": "At $x = 1$ the roof is at $8$ and the pipe at $3$, a gap of $5$, which is smaller."
      }
     ],
     "ans": "$8$ m, at $x = 0$"
    }
   ],
   "marks": 11,
   "pages": [
    8,
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a1-a-s-f20",
   "type": "frq",
   "level": "Multistage",
   "title": "A conjugate pair",
   "stem": "The equation $x^2 - 4x + 20 = 0$ has the roots $z$ and $\\overline{z}$, where $z$ has a positive imaginary part.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $z$.",
     "sol": [
      {
       "p": "The roots are not real, so expect a conjugate pair. Choose the one above the real axis."
      },
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4(1)(20)}}{2(1)} = \\dfrac{4 \\pm \\sqrt{-64}}{2}$",
       "r": "Substitute into the formula. Here $16 - 80 = -64$.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = 20$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm 8i}{2}$",
       "r": "The root of $-64$ is $8i$.",
       "m": "A1",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$k = 64$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$z = 2 + 4i$",
       "r": "Divide both terms by $2$ and take the root with the positive imaginary part.",
       "m": "A1"
      },
      {
       "h": "Method 2: Complete the square"
      },
      {
       "w": "$x^2 - 4x + 4 = -20 + 4$",
       "r": "Subtract $20$, then add $4$ to both sides.",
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
       "w": "$(x - 2)^2 = -16$",
       "r": "Write the left side as a square.",
       "m": "A1"
      },
      {
       "w": "$x = 2 \\pm 4i$, so $z = 2 + 4i$",
       "r": "Take both square roots.",
       "m": "A1",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 16$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -2 5 -5 5 | grid | arr 0,0 2,4 | arr 0,0 2,-4 | pt 2,4 e z = 2 + 4i | pt 2,-4 e 2 − 4i | xl real part | yl imaginary part]]",
       "c": ""
      },
      {
       "k": "The roots add to $4$ and multiply to $4 + 16 = 20$."
      }
     ],
     "ans": "$z = 2 + 4i$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $|z|$ in simplest form.",
     "sol": [
      {
       "p": "The modulus is the length of the arrow to $z$."
      },
      {
       "w": "$|z| = \\sqrt{2^2 + 4^2} = \\sqrt{20}$",
       "r": "Substitute the two parts of $z$.",
       "m": "M1",
       "rules": [
        [
         "Modulus",
         "$|a + bi| = \\sqrt{a^2 + b^2}$",
         "the real part is $2$ and the imaginary part is $4$"
        ]
       ],
       "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
      },
      {
       "w": "$= 2\\sqrt5$",
       "r": "Take out the square factor $4$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 4$, $b = 5$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "Since $z \\overline{z} = 20$ is the product of the roots, $|z|^2 = 20$."
      }
     ],
     "ans": "$2\\sqrt5$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Write $\\dfrac{z}{\\overline{z}}$ in the form $a + bi$.",
     "sol": [
      {
       "p": "Dividing by a complex number: multiply top and bottom by the conjugate of the bottom."
      },
      {
       "w": "$\\dfrac{2 + 4i}{2 - 4i} \\times \\dfrac{2 + 4i}{2 + 4i}$",
       "r": "Here the conjugate of the bottom is $z$ itself.",
       "m": "M1",
       "rules": [
        [
         "Complex conjugate",
         "the conjugate of $a + bi$ is $a - bi$",
         "the conjugate of $2 - 4i$ is $2 + 4i$"
        ]
       ],
       "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
      },
      {
       "w": "$= \\dfrac{-12 + 16i}{20}$",
       "r": "The top is $(2 + 4i)^2$ and the bottom is $4 + 16$.",
       "m": "A1",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = 2$, $b = 4$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "$= -\\tfrac35 + \\tfrac45 i$",
       "r": "Divide both parts by $20$ and simplify the fractions.",
       "m": "A1"
      },
      {
       "k": "The size of the answer is $1$, as it should be when the top and bottom have equal size."
      }
     ],
     "ans": "$-\\tfrac35 + \\tfrac45 i$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A parabola has the same roots and passes through $(0, 5)$. Find its equation.",
     "sol": [
      {
       "p": "The same roots give the same quadratic, times a constant. The point fixes the constant."
      },
      {
       "w": "$y = a(x^2 - 4x + 20)$ and $5 = a(20)$",
       "r": "Call the constant in front $a$, and substitute $(0, 5)$.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "the same two zeros give the same factors"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$a = \\tfrac14$, so $y = \\tfrac14 x^2 - x + 5$",
       "r": "Divide by $20$, then multiply each term by the result.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 8 -1 16 | fn 0.25x^2-x+5 | pt 0,5 w (0, 5) | pt 2,4 s (2, 4) | tag -2,14 e a = 1/4]]",
       "c": "The graph passes through (0, 5) and never meets the x-axis."
      },
      {
       "k": "Its vertex is at height $4$, above the axis, so it has no real zeros."
      }
     ],
     "ans": "$y = \\tfrac14 x^2 - x + 5$"
    }
   ],
   "marks": 10,
   "pages": [
    13,
    14,
    15,
    16
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "a1-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The graphs of $f(x) = x^2 - 2x - 3$ and $g(x) = x + 1$ are shown. What are the solutions of $f(x) = g(x)$?\n\n[[plot -3 6 -5 8 | grid | fn x^2-2x-3 | fn x+1 | pt -1,0 nw | pt 4,5 e | tag 4.6,6.8 e f | tag 2,3 nw g]]",
   "opts": [
    {
     "t": "$x = -1$ and $x = 3$",
     "fb": "Which equation do the $x$-intercepts of $f$ solve?",
     "ok": false,
     "y": "These solve $f(x) = 0$. The line $g$ was not used."
    },
    {
     "t": "$x = 0$ and $x = 5$",
     "fb": "Is a solution an input or an output here?",
     "ok": false,
     "y": "Gave the heights of the meeting points instead of the $x$-values."
    },
    {
     "t": "$x = -1$ and $x = 4$",
     "fb": "The graphs meet at $(-1, 0)$ and $(4, 5)$.",
     "ok": true
    },
    {
     "t": "$x = 1$",
     "fb": "Does the vertex of $f$ lie on $g$?",
     "ok": false,
     "y": "Gave the axis of symmetry of the parabola."
    }
   ],
   "sol": [
    {
     "p": "An equation of the form $f(x) = g(x)$ asks where the two graphs have the same height."
    },
    {
     "w": "The graphs meet at $(-1, 0)$ and $(4, 5)$",
     "r": "Read both meeting points from the graph.",
     "rules": [
      [
       "Intersections",
       "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
       "$f(x) = g(x)$"
      ]
     ],
     "y": "At a meeting point both graphs have the same height for the same input."
    },
    {
     "w": "$x = -1$ and $x = 4$",
     "r": "Keep the $x$-coordinates. They are the inputs that work."
    },
    {
     "k": "$f(4) = 16 - 8 - 3 = 5$ and $g(4) = 5$. Also $f(-1) = 1 + 2 - 3 = 0 = g(-1)$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The equation $x^2 + bx - 18 = 0$ has the solution $x = 9$. What is the other solution?",
   "opts": [
    {
     "t": "$x = -9$",
     "fb": "Is there a term in $x$?",
     "ok": false,
     "y": "Used a pair $\\pm 9$. That happens only when $b = 0$ and the constant is $-81$."
    },
    {
     "t": "$x = -2$",
     "fb": "The two solutions multiply to $-18$.",
     "ok": true
    },
    {
     "t": "$x = 2$",
     "fb": "What sign must the product of the solutions have?",
     "ok": false,
     "y": "Ignored the minus sign in $-18$."
    },
    {
     "t": "$x = -27$",
     "fb": "Does this pair give the product $-18$?",
     "ok": false,
     "y": "Subtracted $9$ from $-18$ instead of dividing."
    }
   ],
   "sol": [
    {
     "p": "One solution gives one factor. The constant term then forces the other factor, so $b$ is not needed."
    },
    {
     "w": "$x^2 + bx - 18 = (x - 9)(x + 2)$",
     "r": "Use the factor $x - 9$. The constants must multiply to $-18$.",
     "rules": [
      [
       "Factoring a trinomial",
       "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
       "product $-18$"
      ]
     ],
     "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
    },
    {
     "w": "$x + 2 = 0$, so $x = -2$",
     "r": "Set the second factor equal to $0$.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$x - 9 = 0$ or $x + 2 = 0$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "Expanding gives $x^2 - 7x - 18$, and both $81 - 63 - 18$ and $4 + 14 - 18$ are $0$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "How many integers satisfy $x^2 - x - 12 < 0$?",
   "opts": [
    {
     "t": "$8$",
     "fb": "Is the inequality true at $x = -3$ and $x = 4$?",
     "ok": false,
     "y": "Counted the two zeros, where the expression is equal to $0$."
    },
    {
     "t": "Infinitely many",
     "fb": "Is the expression negative outside the zeros or between them?",
     "ok": false,
     "y": "Took $x < -3$ or $x > 4$, which is where the expression is positive."
    },
    {
     "t": "$6$",
     "fb": "The integers are $-2, -1, 0, 1, 2, 3$.",
     "ok": true
    },
    {
     "t": "$7$",
     "fb": "List the integers between the zeros.",
     "ok": false,
     "y": "Subtracted, $4 - (-3) = 7$. That is the length of the interval, not the number of integers."
    }
   ],
   "sol": [
    {
     "p": "Find where the expression is $0$ first. The parabola opens upward, so decide which side of the zeros is negative."
    },
    {
     "w": "$(x - 4)(x + 3) < 0$",
     "r": "Factor the left side.",
     "rules": [
      [
       "Factoring a trinomial",
       "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
       "product $-12$, sum $-1$"
      ]
     ],
     "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
    },
    {
     "w": "$-3 < x < 4$",
     "r": "The parabola is below the axis between its zeros.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "zeros $-3$ and $4$, opens upward"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "w": "$-2, -1, 0, 1, 2, 3$",
     "r": "List the integers and leave out the ends."
    },
    {
     "f": "[[nl -5 6 1 | (-3,4)]]",
     "c": ""
    },
    {
     "k": "The largest one gives $9 - 3 - 12 = -6$, and the next integer gives $16 - 4 - 12 = 0$, which is not negative."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "The vertex of $y = f(x)$ is $(4, -6)$. What is the vertex of $y = 2f(x - 3)$?",
   "opts": [
    {
     "t": "$(8, -9)$",
     "fb": "Which number changes the heights?",
     "ok": false,
     "y": "Swapped the roles: doubled the $x$-value and took $3$ from the $y$-value."
    },
    {
     "t": "$(7, -3)$",
     "fb": "What does a factor of $2$ outside do to a height?",
     "ok": false,
     "y": "Halved the height. That is what a factor of $\\tfrac12$ would do."
    },
    {
     "t": "$(7, -12)$",
     "fb": "The graph moves right $3$, and every height is doubled.",
     "ok": true
    },
    {
     "t": "$(1, -12)$",
     "fb": "Which input now gives the old input $4$?",
     "ok": false,
     "y": "Moved left. Subtracting inside the bracket moves the graph to the right."
    }
   ],
   "sol": [
    {
     "p": "The number inside the bracket changes the $x$-coordinate. The number outside changes the $y$-coordinate."
    },
    {
     "f": "[[plot -1 12 -14 10 | fn (x-4)^2-6 | fd 2*((x-7)^2-6) | pt 4,-6 sw (4, −6) | pt 7,-12 se (?, ?) | step 1 2]]",
     "c": "One example of $f$ is solid and the new graph is dashed."
    },
    {
     "w": "$x - 3 = 4$, so $x = 7$",
     "r": "Find the input that sends $4$ into $f$.",
     "rules": [
      [
       "Transformations",
       "$y = a\\,f(b(x - h)) + k$",
       "right $3$"
      ]
     ],
     "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
    },
    {
     "w": "$y = 2 \\times (-6) = -12$",
     "r": "Multiply the old height by $2$.",
     "rules": [
      [
       "Transformations",
       "$y = a\\,f(b(x - h)) + k$",
       "vertical stretch by a factor of $2$"
      ]
     ],
     "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
    },
    {
     "k": "Put $x = 7$ into the new rule: $2f(7 - 3) = 2f(4) = -12$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The parabola $y = ax^2 + bx + c$ has its vertex at $(4, -2)$ and passes through $(0, 6)$. What do you know about $b^2 - 4ac$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "It cannot be known without the equation",
     "fb": "Sketch the two points.",
     "ok": false,
     "y": "The picture is enough to count the crossings."
    },
    {
     "t": "It is negative",
     "fb": "How many times does the graph cross the $x$-axis?",
     "ok": false,
     "y": "Used the sign of the vertex height. The discriminant counts the crossings."
    },
    {
     "t": "It is zero",
     "fb": "Is the vertex on the $x$-axis?",
     "ok": false,
     "y": "This would need the vertex to be on the $x$-axis."
    },
    {
     "t": "It is positive",
     "fb": "The parabola opens upward from a point below the $x$-axis.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The discriminant tells how many times the graph meets the $x$-axis. A quick sketch can show the same thing."
    },
    {
     "f": "[[plot -2 10 -4 8 | noyt | fn 0.5(x-4)^2-2 | pt 4,-2 s (4, −2) | pt 0,6 ne (0, 6)]]",
     "c": ""
    },
    {
     "w": "The point $(0, 6)$ is above the vertex $(4, -2)$, so the parabola opens upward",
     "r": "Compare the two heights.",
     "rules": [
      [
       "Which way a parabola opens",
       "$y = ax^2 + \\cdots$: $a > 0$ opens upward, $a < 0$ opens downward",
       "the vertex is the lowest point"
      ]
     ],
     "y": "Far from the axis the $x^2$ term outweighs the others, so its sign sets the direction of both ends."
    },
    {
     "w": "It crosses the $x$-axis twice, so $b^2 - 4ac > 0$",
     "r": "It starts below the axis and rises on both sides.",
     "rules": [
      [
       "Discriminant test",
       "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
       "two real solutions"
      ]
     ],
     "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
    },
    {
     "k": "The equation is $y = \\tfrac12(x - 4)^2 - 2 = \\tfrac12x^2 - 4x + 6$, and $16 - 12 = 4$."
    }
   ],
   "marks": 1,
   "pages": [
    3,
    6
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The quadratic formula gives $x = \\dfrac{-6 \\pm \\sqrt{36 - 40}}{2}$. Which equation was solved?",
   "opts": [
    {
     "t": "$2x^2 + 6x + 5 = 0$",
     "fb": "What does the bottom of the formula contain?",
     "ok": false,
     "y": "Matched $36 - 40$ but not the bottom, which would be $2a = 4$."
    },
    {
     "t": "$x^2 + 6x + 10 = 0$",
     "fb": "$a = 1$, $b = 6$ and $c = 10$.",
     "ok": true
    },
    {
     "t": "$x^2 + 6x - 10 = 0$",
     "fb": "What is $-4ac$ when $c$ is negative?",
     "ok": false,
     "y": "With $c = -10$ the root would contain $36 + 40$."
    },
    {
     "t": "$x^2 - 6x + 10 = 0$",
     "fb": "The formula starts with $-b$.",
     "ok": false,
     "y": "Read $-6$ as $b$. Here $-b = -6$, so $b = 6$."
    }
   ],
   "sol": [
    {
     "p": "Match each place in the formula. The bottom gives $a$, then the first number gives $b$, then the root gives $c$."
    },
    {
     "w": "$2a = 2$ and $-b = -6$, so $a = 1$ and $b = 6$",
     "r": "Read the bottom and the first number on the top.",
     "rules": [
      [
       "Quadratic formula",
       "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "$2a = 2$, $-b = -6$"
      ]
     ],
     "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
    },
    {
     "w": "$4ac = 40$, so $c = 10$",
     "r": "Compare with $b^2 - 4ac$ under the root.",
     "rules": [
      [
       "Discriminant",
       "$b^2 - 4ac = 0$ gives one repeated root",
       "$b^2 = 36$, $4ac = 40$"
      ]
     ],
     "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
    },
    {
     "k": "Completing the square gives $(x + 3)^2 = -1$, so $x = -3 \\pm i$, the same as $\\tfrac{-6 \\pm 2i}{2}$."
    }
   ],
   "marks": 1,
   "pages": [
    4,
    15
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "A quadratic model fits this table exactly. What is the missing value?\n\n| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ |\n| $y$ | $4$ | $7$ | $14$ | $25$ | ? |",
   "opts": [
    {
     "t": "$29$",
     "fb": "What does the constant $4$ tell you to add it to?",
     "ok": false,
     "y": "Added the second difference, $4$, straight to $25$."
    },
    {
     "t": "$50$",
     "fb": "Compare $4$ with $7$. Do the values double?",
     "ok": false,
     "y": "Doubled the last value, as in an exponential pattern."
    },
    {
     "t": "$36$",
     "fb": "Are the first differences constant?",
     "ok": false,
     "y": "Added $11$ again. In a quadratic the first differences keep changing."
    },
    {
     "t": "$40$",
     "fb": "The first differences are $3, 7, 11$, so the next one is $15$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A quadratic has constant second differences. Find that constant, then work back up to the missing value."
    },
    {
     "w": "First differences: $3, 7, 11$",
     "r": "Subtract neighbors in the $y$ row."
    },
    {
     "w": "The second differences are $4$, so the next first difference is $15$",
     "r": "Continue the pattern $3, 7, 11$.",
     "rules": [
      [
       "Second differences",
       "for equal steps in $x$, constant second differences mean a quadratic",
       "constant and equal to $4$"
      ]
     ],
     "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
    },
    {
     "w": "$25 + 15 = 40$",
     "r": "Add it to the last value."
    },
    {
     "k": "The model $y = 2x^2 - 3x + 5$ gives $4$, $7$, $14$, $25$ and then $50 - 15 + 5 = 40$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which of these is an integer?",
   "opts": [
    {
     "t": "$(3 + 2i)(3 - 2i)$",
     "fb": "$9 - 4i^2 = 9 + 4 = 13$.",
     "ok": true
    },
    {
     "t": "$\\sqrt2 \\cdot \\sqrt3$",
     "fb": "Is $6$ a perfect square?",
     "ok": false,
     "y": "This is $\\sqrt6$, an irrational number."
    },
    {
     "t": "$(1 + i)^2$",
     "fb": "Expand and use $i^2 = -1$.",
     "ok": false,
     "y": "This is $1 + 2i - 1 = 2i$, an imaginary number."
    },
    {
     "t": "$i^5$",
     "fb": "$i^4 = 1$, so what is left?",
     "ok": false,
     "y": "This is $i$. Only even powers of $i$ are real."
    }
   ],
   "sol": [
    {
     "p": "Work out each number before naming its set. Look for the product in which the $i$ terms cancel."
    },
    {
     "w": "$(3 + 2i)(3 - 2i) = 9 - 4i^2$",
     "r": "Multiply. The terms $-6i$ and $6i$ cancel.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = 3$, $b = 2i$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$= 9 + 4 = 13$",
     "r": "Replace $i^2$ with $-1$.",
     "rules": [
      [
       "Imaginary unit",
       "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
       "$i^2 = -1$"
      ]
     ],
     "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
    },
    {
     "k": "The others are $2i$, $i$ and $\\sqrt6 \\approx 2.45$. None of them is an integer."
    }
   ],
   "marks": 1,
   "pages": [
    12,
    13
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which complex number has the same modulus as $7 + i$?",
   "opts": [
    {
     "t": "$5 - 5i$",
     "fb": "$5^2 + (-5)^2 = 50$, and $7^2 + 1^2 = 50$.",
     "ok": true
    },
    {
     "t": "$-7 + 7i$",
     "fb": "Work out $(-7)^2 + 7^2$.",
     "ok": false,
     "y": "Matched only the size of the real part."
    },
    {
     "t": "$4 + 4i$",
     "fb": "Is the modulus the sum of the two parts?",
     "ok": false,
     "y": "Kept the sum $7 + 1 = 8$ the same."
    },
    {
     "t": "$4\\sqrt3$",
     "fb": "What is the square of the coefficient of $i$?",
     "ok": false,
     "y": "Used $i^2 = -1$ in the modulus and got $49 - 1 = 48$. The modulus uses the coefficient $1$, not $i$."
    }
   ],
   "sol": [
    {
     "p": "The modulus uses only the squares of the two parts. So compare the sums of squares, with no roots needed."
    },
    {
     "w": "$7^2 + 1^2 = 50$",
     "r": "Square the two parts of $7 + i$ and add.",
     "rules": [
      [
       "Modulus",
       "$|a + bi| = \\sqrt{a^2 + b^2}$",
       "$a = 7$, $b = 1$"
      ]
     ],
     "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
    },
    {
     "w": "$5^2 + (-5)^2 = 50$",
     "r": "Find the option with the same sum.",
     "rules": [
      [
       "Modulus",
       "$|a + bi| = \\sqrt{a^2 + b^2}$",
       "$a = 5$, $b = -5$"
      ]
     ],
     "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
    },
    {
     "f": "[[geo auto 240 240 | circ 0,0 7.071 | arr -9,0 9,0 | arr 0,-9 0,9 | tag 9,0 e Re | tag 0,9 n Im | seg 0,0 7,1 | seg 0,0 5,-5 | pt 7,1 ne 7 + i | pt 5,-5 se 5 − 5i]]",
     "c": "Equal moduli are at the same distance from the origin."
    },
    {
     "k": "Both moduli are $\\sqrt{50} \\approx 7.07$. The others are $5.66$, $9.90$ and $6.93$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A vertical segment is drawn at $x$, from the line $y = 2x$ up to the curve $y = 8x - x^2$. For which $x$ is the segment longest?\n\n[[plot -1 9 -2 18 | fn 8x-x^2 ; 0 8 | fn 2x ; 0 7 | seg 2,4 2,12 cc]]",
   "opts": [
    {
     "t": "$x = 3$",
     "fb": "The length is $6x - x^2$, with its vertex at $x = 3$.",
     "ok": true
    },
    {
     "t": "$x = 6$",
     "fb": "How long is the segment there?",
     "ok": false,
     "y": "This is where the graphs meet, so the length is $0$."
    },
    {
     "t": "$x = 4$",
     "fb": "Is the bottom end of the segment always at the same height?",
     "ok": false,
     "y": "Used the vertex of the parabola. The line also rises, so the longest segment is not there."
    },
    {
     "t": "$x = 5$",
     "fb": "Compare the lengths at $x = 3$ and $x = 5$.",
     "ok": false,
     "y": "The length there is $5$, but it is $9$ at $x = 3$."
    }
   ],
   "sol": [
    {
     "p": "The length changes at both ends. Write it as one function of $x$ before looking for the greatest value."
    },
    {
     "w": "$(8x - x^2) - 2x = 6x - x^2$",
     "r": "Subtract the lower graph from the upper graph.",
     "rules": [
      [
       "Vertical distance",
       "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
       "upper $8x - x^2$, lower $2x$"
      ]
     ],
     "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
    },
    {
     "w": "$x = -\\dfrac{6}{2(-1)} = 3$",
     "r": "Find the vertex of the length function.",
     "rules": [
      [
       "Axis of symmetry",
       "$x = -\\dfrac{b}{2a}$",
       "$a = -1$, $b = 6$"
      ]
     ],
     "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
    },
    {
     "k": "The graphs meet at $x = 0$ and $x = 6$, and $3$ is halfway between them."
    }
   ],
   "marks": 1,
   "pages": [
    8,
    9
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "A curve that opens downward",
   "stem": "Use a graphing calculator. Let $g(x) = -0.3x^2 + 2x + 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve $g(x) = 6$ to 3 significant figures.",
     "sol": [
      {
       "p": "The right side is not $0$, so draw a second graph at that height and look for the meeting points."
      },
      {
       "w": "[[plot -4 10 -4 9 | fn -0.3x^2+2x+4 | fn 6 | pt 1.225,6 nw (1.23, 6) | pt 5.442,6 ne (5.44, 6)]]",
       "r": "Graph $y = g(x)$ and $y = 6$.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$g(x) = 6$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 1.23$ or $x = 5.44$",
       "r": "Use G-Solv, then ISCT, for both points.",
       "m": "A1"
      },
      {
       "k": "The axis of symmetry is $x = \\tfrac{2}{0.6} = 3.33$, halfway between $1.23$ and $5.44$."
      }
     ],
     "ans": "$x = 1.23$ or $x = 5.44$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $g(x) = x$ to 3 significant figures.",
     "sol": [
      {
       "p": "This time the second graph is a sloping line. Zoom out until both meeting points can be seen."
      },
      {
       "w": "[[plot -5 10 -5 9 | fn -0.3x^2+2x+4 | fn x | pt -2.347,-2.347 se (−2.35, −2.35) | pt 5.681,5.681 se (5.68, 5.68)]]",
       "r": "Graph $y = g(x)$ and $y = x$.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$g(x) = x$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = -2.35$ or $x = 5.68$",
       "r": "Read the $x$-values of both points.",
       "m": "A1"
      },
      {
       "k": "With the formula, $-0.3x^2 + x + 4 = 0$ gives $\\dfrac{1 \\pm \\sqrt{5.8}}{0.6}$, the same values."
      }
     ],
     "ans": "$x = -2.35$ or $x = 5.68$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "From equation to solutions and back",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $8x^2 + 2x = 15$ by factoring.",
     "sol": [
      {
       "p": "Factoring helps only when one side is $0$. Move the $15$ first."
      },
      {
       "w": "$8x^2 + 2x - 15 = 0$",
       "r": "Subtract $15$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$(4x - 5)(2x + 3) = 0$",
       "r": "Split $2x$ into $12x - 10x$ and factor by grouping.",
       "m": "A1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "product $8 \\times (-15) = -120$, sum $2$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$x = \\tfrac54$ or $x = -\\tfrac32$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$4x - 5 = 0$ or $2x + 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Put $\\tfrac54$ into the left side to get $12.5 + 2.5$, and $-\\tfrac32$ to get $18 - 3$. Both make $15$."
      }
     ],
     "ans": "$x = \\tfrac54$ or $x = -\\tfrac32$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write a quadratic equation with integer coefficients that has the solutions $x = 0$ and $x = -\\tfrac53$.",
     "sol": [
      {
       "p": "Go backward: turn each solution into a factor. Clear the fraction so that the coefficients are integers."
      },
      {
       "w": "$x = -\\tfrac53$ comes from $3x + 5 = 0$",
       "r": "Multiply by $3$ and add $5$.",
       "m": "M1"
      },
      {
       "w": "$x(3x + 5) = 0$, so $3x^2 + 5x = 0$",
       "r": "Multiply the two factors. The solution $0$ comes from the factor $x$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "factors $x$ and $3x + 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "$3 \\times \\tfrac{25}{9} - \\tfrac{25}{3} = 0$. Any integer multiple of this equation is also correct."
      }
     ],
     "ans": "$3x^2 + 5x = 0$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Greatest value",
   "stem": "Let $f(x) = -2x^2 - 16x - 21$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $f(x)$ in vertex form.",
     "sol": [
      {
       "p": "The coefficient of $x^2$ is not $1$. Take $-2$ out of the first two terms and leave $-21$ alone."
      },
      {
       "w": "$-2(x^2 + 8x) - 21$",
       "r": "Factor $-2$ out of the terms with $x$.",
       "m": "M1"
      },
      {
       "w": "$-2(x^2 + 8x + 16) - 21 + 32$",
       "r": "Add $16$ inside. That takes away $32$ outside, so add $32$ back.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $8$ is $4$, and $4^2 = 16$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$-2(x + 4)^2 + 11$",
       "r": "Write the bracket as a square and add the numbers.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -4$, $k = 11$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "The axis is $x = -\\tfrac{-16}{-4} = -4$, and $f(-4) = -32 + 64 - 21 = 11$."
      }
     ],
     "ans": "$-2(x + 4)^2 + 11$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $c$ does $f(x) = c$ have no real solutions?",
     "sol": [
      {
       "p": "Think of $c$ as a horizontal line. It must miss the parabola, so its highest point matters."
      },
      {
       "w": "The greatest value of $f$ is $f(-4) = 11$",
       "r": "Use the vertex. The parabola opens downward.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "$x = -4$"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$c > 11$",
       "r": "A line above the vertex never meets the graph.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 1 -22 18 | noyt | fn -2(x+4)^2+11 | dash 0,14 | tag 0,14 ne c | pt -4,11 n (−4, 11)]]",
       "c": ""
      },
      {
       "k": "$-2x^2 - 16x - 21 = c$ has the discriminant $256 - 8(21 + c) = 88 - 8c$, negative when $c > 11$."
      }
     ],
     "ans": "$c > 11$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A number and its reciprocal",
   "stem": "",
   "hint": "unknown",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "A positive number is $4$ more than its reciprocal. Find the exact value of the number.",
     "sol": [
      {
       "p": "Write the sentence as an equation. Clear the fraction, and a quadratic appears that does not factor."
      },
      {
       "w": "$x = \\dfrac1x + 4$",
       "r": "Let $x$ be the number. Its reciprocal is $\\tfrac1x$.",
       "m": "M1",
       "rules": [
        [
         "Reciprocal",
         "the reciprocal of $\\dfrac{a}{b}$ is $\\dfrac{b}{a}$, and their product is $1$",
         "$x \\ne 0$"
        ]
       ],
       "y": "$\\dfrac{a}{b} \\cdot \\dfrac{b}{a} = \\dfrac{ab}{ab}$, and a number over itself is $1$."
      },
      {
       "w": "$x^2 - 4x - 1 = 0$",
       "r": "Multiply every term by $x$ and collect the terms on one side.",
       "m": "A1"
      },
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{16 + 4}}{2} = 2 \\pm \\sqrt5$",
       "r": "Substitute, then use $\\sqrt{20} = 2\\sqrt5$.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = -1$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 2 + \\sqrt5$",
       "r": "Reject $2 - \\sqrt5$, because it is negative.",
       "m": "A1"
      },
      {
       "h": "Method 2: Complete the square"
      },
      {
       "w": "$(x - 2)^2 = 5$",
       "r": "Add $1$, then add $4$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-4$ is $-2$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$x = 2 + \\sqrt5$",
       "r": "Take the positive root only, because $2 - \\sqrt5 < 0$.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 7 -5 9 | grid | fn 1/x+4 ; -3 -0.1 | fn 1/x+4 ; 0.1 7 | fd x | pt 4.236,4.236 se 2 + √5]]",
       "c": "The positive solution is where $y = x$ meets $y = \\dfrac1x + 4$."
      },
      {
       "k": "$x \\approx 4.236$ and $\\tfrac1x \\approx 0.236$, which differ by $4$."
      }
     ],
     "ans": "$2 + \\sqrt5$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f5",
   "type": "frq",
   "level": "Advanced",
   "title": "From solution to inequality",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "The solution of $-x^2 + bx + c \\ge 0$ is $-3 \\le x \\le 7$. Find $b$ and $c$.",
     "sol": [
      {
       "p": "The ends of the solution are the zeros of the quadratic. The leading coefficient is already known."
      },
      {
       "w": "The zeros are $x = -3$ and $x = 7$",
       "r": "The expression is $0$ at the ends of the interval.",
       "m": "M1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "it opens downward, so it is positive between the zeros"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "w": "$-x^2 + bx + c = -(x + 3)(x - 7)$",
       "r": "Write the factors and keep the leading coefficient $-1$.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$-3$ and $7$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$= -(x^2 - 4x - 21) = -x^2 + 4x + 21$",
       "r": "Expand, then change every sign.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the factor $-1$ multiplies all three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$b = 4$ and $c = 21$",
       "r": "Compare the coefficients.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 9 -10 28 | noyt | fn -x^2+4x+21 | pt -3,0 nw (−3, 0) | pt 7,0 ne (7, 0)]]",
       "c": ""
      },
      {
       "k": "At $x = 0$, inside the interval, the value is $21 \\ge 0$. At $x = 8$ it is $-64 + 32 + 21 = -11$."
      }
     ],
     "ans": "$b = 4$, $c = 21$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f6",
   "type": "frq",
   "level": "Advanced",
   "title": "Two different solutions",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find the values of $k$ for which $kx^2 + 4x + (k - 3) = 0$ has two different real solutions.",
     "sol": [
      {
       "p": "The number of solutions depends on the discriminant. It becomes a second quadratic, this time in $k$. Look also at the coefficient of $x^2$."
      },
      {
       "w": "$16 - 4k(k - 3) > 0$",
       "r": "Two different real solutions need a positive discriminant.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = k$, $b = 4$, $c = k - 3$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$k^2 - 3k - 4 < 0$, so $(k - 4)(k + 1) < 0$",
       "r": "Expand, divide by $-4$ and flip the sign, then factor.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-4$, sum $-3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[plot -3 6 -8 8 | fn x^2-3*x-4 | dots -1,0 4,0 | xl k | step 1 2]]",
       "c": "The graph of $y = k^2 - 3k - 4$ is below the axis between $-1$ and $4$."
      },
      {
       "w": "$-1 < k < 4$",
       "r": "The graph in $k$ opens upward, so it is negative between its zeros.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "zeros $-1$ and $4$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "w": "$k \\ne 0$",
       "r": "For $k = 0$ the equation is $4x - 3 = 0$, which has only one solution.",
       "m": "R1"
      },
      {
       "k": "$k = 1$ gives $x^2 + 4x - 2 = 0$ with the discriminant $24$. $k = 5$ gives $16 - 40$, which is negative."
      }
     ],
     "ans": "$-1 < k < 4$, $k \\ne 0$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Find the stretch",
   "stem": "The graph of $g(x) = a(x + 3)^2 + 4$ passes through $(-1, 2)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $a$.",
     "sol": [
      {
       "p": "Only one number is unknown, so one point on the graph is enough to find it."
      },
      {
       "w": "$a(-1 + 3)^2 + 4 = 2$",
       "r": "Put in $x = -1$ and $g(x) = 2$.",
       "m": "M1",
       "rules": [
        [
         "Function notation",
         "$f(a)$ is the output when the input is $a$",
         "the input $-1$ gives the output $2$"
        ]
       ],
       "y": "The brackets name what goes into the rule."
      },
      {
       "w": "$4a = -2$, so $a = -\\tfrac12$",
       "r": "Subtract $4$, then divide by $4$.",
       "m": "A1"
      },
      {
       "k": "The point is below the vertex $(-3, 4)$, so the parabola opens downward and $a$ must be negative."
      }
     ],
     "ans": "$a = -\\tfrac12$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Describe, in order, transformations that change $y = x^2$ into $y = -\\tfrac12(x + 3)^2 + 4$.",
     "sol": [
      {
       "p": "Read the numbers from the inside to the outside. Do the shift up last, so that it is not stretched."
      },
      {
       "w": "Shift left $3$",
       "r": "$x + 3$ is inside the square, so the graph moves in the negative direction.",
       "m": "A1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$x^2 \\to (x + 3)^2$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "Shrink vertically by a factor of $\\tfrac12$ and reflect in the $x$-axis",
       "r": "The factor $-\\tfrac12$ halves each height and changes its sign.",
       "m": "A1",
       "rules": [
        [
         "Reflection in the x-axis",
         "$y = -f(x)$",
         "$(x + 3)^2 \\to -\\tfrac12(x + 3)^2$"
        ]
       ],
       "y": "Each point $(x, y)$ moves to $(x, -y)$, the same distance on the other side of the axis."
      },
      {
       "w": "Shift up $4$",
       "r": "The $4$ is added at the end.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 4 -5 8 | grid | fd x^2 | fn -0.5(x+3)^2+4 | pt -3,4 n (−3, 4) | pt -1,2 ne (−1, 2)]]",
       "c": ""
      },
      {
       "k": "Follow the point $(2, 4)$ on $y = x^2$: it goes to $(-1, 4)$, then $(-1, -2)$, then $(-1, 2)$, which is on the graph."
      }
     ],
     "ans": "Left $3$; vertical shrink by $\\tfrac12$ and reflection in the $x$-axis; up $4$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Work back from the gap",
   "stem": "",
   "hint": "sketch",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "For $0 \\le x \\le 3$, the greatest vertical distance between $y = k - x^2$ and $y = x^2 - 4x$ is $10$, and the first graph is above the second. Find $k$.",
     "sol": [
      {
       "p": "Write the distance as usual, with $k$ still in it. Its vertex does not depend on $k$, so find that first."
      },
      {
       "f": "[[plot -1 4 -5 10 | fn 8-x^2 ; 0 3 | fn x^2-4x ; 0 3 | seg 1,-3 1,7 cc | tag 1,2 e 10 | pt 1,7 ne (1, 7) | pt 1,-3 s (1, −3)]]",
       "c": ""
      },
      {
       "w": "$(k - x^2) - (x^2 - 4x) = -2x^2 + 4x + k$",
       "r": "Subtract the lower graph from the upper graph.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "upper $k - x^2$, lower $x^2 - 4x$"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "The vertex is at $x = -\\dfrac{4}{2(-2)} = 1$",
       "r": "This is inside $0 \\le x \\le 3$, and the parabola opens downward.",
       "m": "A1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -2$, $b = 4$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$-2 + 4 + k = 10$",
       "r": "Put $x = 1$ into the distance and set it equal to $10$.",
       "m": "M1"
      },
      {
       "w": "$k = 8$",
       "r": "Subtract $2$.",
       "m": "A1"
      },
      {
       "k": "With $k = 8$ the heights at $x = 1$ are $7$ and $-3$. At the ends the gaps are $8$ and $2$, both smaller."
      }
     ],
     "ans": "$k = 8$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A rectangle above a curve",
   "stem": "A rectangle has its top side on the line $y = 12$ and its two lower corners on $y = x^2$.\n\n[[plot -4.5 4.5 -1 14 | fn x^2 | fn 12 | seg -2.5,6.25 2.5,6.25 cc | seg 2.5,6.25 2.5,12 cc | seg -2.5,12 -2.5,6.25 cc | pt 2.5,6.25 e (x, x²)]]",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find the greatest possible area.",
     "sol": [
      {
       "p": "Call the $x$-value of the right corner $x$. The height goes from the curve up to the line, not down to the axis."
      },
      {
       "w": "Width $2x$, height $12 - x^2$",
       "r": "Use symmetry for the width, and subtract the curve from the line for the height.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "upper $12$, lower $x^2$"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "$A(x) = 2x(12 - x^2)$",
       "r": "Let $A$ be the area, written $A(x)$, for $0 < x < \\sqrt{12}$.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 2x$, $w = 12 - x^2$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "The maximum point is $(2, 32)$",
       "r": "Graph $A$ and use G-Solv, then MAX.",
       "m": "M1"
      },
      {
       "f": "[[plot 0 4 0 40 | fn 24x-2x^3 ; 0 3.464 | pt 2,32 n (2, 32) | xl x | yl area A(x)]]",
       "c": ""
      },
      {
       "w": "The greatest area is $32$",
       "r": "Read the second coordinate.",
       "m": "A1"
      },
      {
       "k": "At $x = 2$ the rectangle is $4$ by $8$. Nearby, $x = 1.9$ gives $31.9$ and $x = 2.1$ gives $31.9$."
      }
     ],
     "ans": "$32$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "An open box",
   "stem": "A rectangular sheet of card is $30$ cm by $20$ cm. A square of side $x$ cm is cut from each corner, and the sides are folded up to make a box. The base of the box has area $264$ cm².\n\n[[geo auto 260 190 | poly 0,0 30,0 30,20 0,20 | plain 4,4 26,4 26,16 4,16 | dash 4,0 4,4 | dash 0,4 4,4 | dash 26,0 26,4 | dash 26,4 30,4 | dash 26,16 30,16 | dash 26,16 26,20 | dash 4,16 4,20 | dash 0,16 4,16 | side 30,0 0,0 30 cm | side 30,20 30,0 20 cm | tag 0,18 w x | name 15,10 base]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $x^2 - 25x + 84 = 0$.",
     "sol": [
      {
       "p": "Each side of the sheet loses a square at both ends. Write the base from that, then use its area."
      },
      {
       "w": "The base is $30 - 2x$ by $20 - 2x$",
       "r": "Take away two squares from each side.",
       "m": "M1"
      },
      {
       "w": "$(30 - 2x)(20 - 2x) = 264$",
       "r": "Multiply the length by the width.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 30 - 2x$, $w = 20 - 2x$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$4x^2 - 100x + 600 = 264$, so $x^2 - 25x + 84 = 0$",
       "r": "Expand, subtract $264$, then divide every term by $4$.",
       "m": "AG"
      },
      {
       "w": "The division gives $\\dfrac{336}{4} = 84$ and $\\dfrac{100}{4} = 25$",
       "r": "Show how the coefficients come out.",
       "m": "A1"
      },
      {
       "k": "For $x = 0$ the base would be the whole sheet, $600$ cm², which matches the constant before subtracting."
      }
     ],
     "ans": "$x^2 - 25x + 84 = 0$, as required"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Solve, then test both answers against the size of the sheet."
      },
      {
       "w": "$(x - 21)(x - 4) = 0$, so $x = 21$ or $x = 4$",
       "r": "Find two numbers that multiply to $84$ and add to $-25$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $84$, sum $-25$"
        ],
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 21 = 0$ or $x - 4 = 0$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 4$",
       "r": "Reject $21$. Two squares of $21$ cm do not fit on a $20$ cm side.",
       "m": "A1"
      },
      {
       "k": "The base is $22$ by $12$, and $22 \\times 12 = 264$."
      }
     ],
     "ans": "$x = 4$"
    }
   ],
   "marks": 5,
   "pages": [
    10
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Stopping distance",
   "stem": "The table shows the stopping distance $y$ meters of a car at a speed of $x$ km/h.\n\n| $x$ | $0$ | $10$ | $20$ | $30$ | $40$ |\n| $y$ | $0$ | $8$ | $26$ | $54$ | $92$ |",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Explain why a quadratic model fits the data.",
     "sol": [
      {
       "p": "The speeds are equally spaced, so differences can be used. Go down two rows."
      },
      {
       "w": "First differences: $8, 18, 28, 38$",
       "r": "Subtract neighbors.",
       "m": "M1"
      },
      {
       "w": "The second differences are all $10$",
       "r": "Subtract again. They are constant and not zero, so the model is quadratic.",
       "m": "R1",
       "rules": [
        [
         "Second differences",
         "for equal steps in $x$, constant second differences mean a quadratic",
         "equal steps of $10$ in $x$"
        ]
       ],
       "y": "In $ax^2 + bx + c$ with steps of $1$, each change is $2a$ more than the one before."
      },
      {
       "k": "The first differences rise steadily, so the model is not linear."
      }
     ],
     "ans": "The second differences are all $10$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the model in the form $y = ax^2 + bx + c$.",
     "sol": [
      {
       "p": "The step in $x$ is $10$, not $1$. It is safer to use three points than the shortcut for steps of $1$."
      },
      {
       "w": "$c = 0$, because $y = 0$ when $x = 0$",
       "r": "Use the first column.",
       "m": "A1"
      },
      {
       "w": "$100a + 10b = 8$ and $400a + 20b = 26$",
       "r": "Put in $(10, 8)$ and $(20, 26)$.",
       "m": "M1"
      },
      {
       "w": "$200a = 10$, so $a = 0.05$ and $b = 0.3$",
       "r": "Subtract twice the first equation from the second, then find $b$.",
       "m": "A1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "the first equation is multiplied by $-2$"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$y = 0.05x^2 + 0.3x$",
       "r": "Write the model.",
       "m": ""
      },
      {
       "k": "The unused point $(40, 92)$ fits: $0.05 \\times 1600 + 12 = 80 + 12 = 92$."
      }
     ],
     "ans": "$y = 0.05x^2 + 0.3x$"
    }
   ],
   "marks": 5,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f12",
   "type": "frq",
   "level": "Basic",
   "title": "Give an example",
   "stem": "Write down one number that fits each description.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "A rational number between $-2$ and $-1$",
     "sol": [
      {
       "p": "A rational number can be a fraction. Choose one that is not a whole number."
      },
      {
       "w": "$-\\tfrac32$",
       "r": "It is a fraction of two integers, and $-2 < -1.5 < -1$.",
       "m": "A1",
       "rules": [
        [
         "Rational number",
         "can be written as $\\dfrac{p}{q}$ with integers $p$ and $q$, $q \\ne 0$",
         "$p = -3$, $q = 2$"
        ]
       ],
       "y": "A rational number is a ratio of whole amounts. Its decimal ends or repeats."
      }
     ],
     "ans": "For example, $-\\tfrac32$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "An irrational number between $4$ and $5$",
     "sol": [
      {
       "p": "Roots of numbers that are not perfect squares are irrational. Square both ends to see which roots fit."
      },
      {
       "w": "$\\sqrt{17}$",
       "r": "$17$ is between $16$ and $25$, and it is not a perfect square.",
       "m": "A1",
       "rules": [
        [
         "Irrational number",
         "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
         "the root of any whole number from $17$ to $24$ works"
        ]
       ],
       "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
      },
      {
       "k": "$\\sqrt{17} \\approx 4.123$, and its decimals do not end or repeat."
      }
     ],
     "ans": "For example, $\\sqrt{17}$"
    },
    {
     "label": "c",
     "marks": 1,
     "text": "An imaginary number whose square is $-9$",
     "sol": [
      {
       "p": "No real number has a negative square, so $i$ must be part of the answer."
      },
      {
       "w": "$3i$",
       "r": "$(3i)^2 = 9i^2 = -9$",
       "m": "A1",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$i^2 = -1$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "k": "$-3i$ also works, because $(-3i)^2 = 9i^2$."
      }
     ],
     "ans": "$3i$ or $-3i$"
    }
   ],
   "marks": 3,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Powers and unknowns",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Let $z = 3 - 2i$. Write $z^2 - 6z$ in the form $a + bi$.",
     "sol": [
      {
       "p": "Work out the square and the multiple separately, then combine the real parts and the imaginary parts."
      },
      {
       "w": "$z^2 = 9 - 12i + 4i^2 = 5 - 12i$",
       "r": "Square the bracket and use $i^2 = -1$.",
       "m": "M1A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3$, $b = 2i$"
        ],
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$4i^2 = -4$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$.\nThe number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$z^2 - 6z = 5 - 12i - 18 + 12i = -13$",
       "r": "Subtract $6z = 18 - 12i$. The imaginary parts cancel.",
       "m": "A1",
       "rules": [
        [
         "Adding complex numbers",
         "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
         "real parts $5 - 18$, imaginary parts $-12 + 12$"
        ]
       ],
       "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
      },
      {
       "k": "Factor first instead: $z(z - 6)$ is $(3 - 2i)(-3 - 2i)$, which also gives $-9 - 4 = -13$."
      }
     ],
     "ans": "$-13$, which is $-13 + 0i$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The real numbers $p$ and $q$ satisfy $p(1 + i) + q(2 - i) = 7 + i$. Find $p$ and $q$.",
     "sol": [
      {
       "p": "Two complex numbers are equal only when both parts match. That gives two equations for two unknowns."
      },
      {
       "w": "$p + 2q = 7$ and $p - q = 1$",
       "r": "Compare the real parts, then the imaginary parts.",
       "m": "M1",
       "rules": [
        [
         "Equal complex numbers",
         "$a + bi = c + di$ only when $a = c$ and $b = d$",
         "real part $7$, imaginary part $1$"
        ]
       ],
       "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
      },
      {
       "w": "$3q = 6$, so $q = 2$ and $p = 3$",
       "r": "Subtract the second equation from the first.",
       "m": "A1"
      },
      {
       "k": "With these values the left side is $3 + 3i$ plus $4 - 2i$, which is $7 + i$."
      }
     ],
     "ans": "$p = 3$, $q = 2$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Solve, then measure",
   "stem": "The complex number $z$ satisfies $(2 + i)z = 9 - 3i$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write $z$ in the form $a + bi$.",
     "sol": [
      {
       "p": "Get $z$ alone by dividing. Then make the bottom real with the conjugate."
      },
      {
       "w": "$z = \\dfrac{9 - 3i}{2 + i} \\cdot \\dfrac{2 - i}{2 - i}$",
       "r": "Divide by $2 + i$, then multiply the top and bottom by its conjugate.",
       "m": "M1",
       "rules": [
        [
         "Complex conjugate",
         "the conjugate of $a + bi$ is $a - bi$",
         "the conjugate of $2 + i$ is $2 - i$"
        ]
       ],
       "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
      },
      {
       "w": "$= \\dfrac{18 - 9i - 6i + 3i^2}{4 + 1} = \\dfrac{15 - 15i}{5}$",
       "r": "Multiply out and use $i^2 = -1$.",
       "m": "A1",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = 2$, $b = 1$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "$= 3 - 3i$",
       "r": "Divide both parts by $5$.",
       "m": "A1"
      },
      {
       "k": "Multiply the answer by $2 + i$: the products $6$, $-6i$, $3i$ and $3$ add to $9 - 3i$."
      }
     ],
     "ans": "$3 - 3i$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find $|z|$ in simplest form.",
     "sol": [
      {
       "p": "There is no need for the answer to part (a). The modulus of a quotient is the quotient of the moduli."
      },
      {
       "h": "Method 1: From the equation"
      },
      {
       "f": "[[geo auto 230 200 | arr -3.9,0 3.95,0 | arr 0,-3.9 0,3.95 | tag 3.95,0 e x | tag 0,3.95 n y | poly 0,0 3,0 3,-3 | rt 3,0 0,0 3,-3 | dot 3,-3 | tag 1.5,0 n 3 | tag 3,-1.5 e −3 | tag 1.5,-1.5 sw ∣z∣ | tag 3,-3 se 3 − 3i]]",
       "c": "The modulus is the hypotenuse."
      },
      {
       "w": "$|z| = \\dfrac{|9 - 3i|}{|2 + i|} = \\dfrac{\\sqrt{90}}{\\sqrt5}$",
       "r": "Find the modulus of each number.",
       "m": "M1",
       "rules": [
        [
         "Modulus of a quotient",
         "$\\left|\\dfrac{z}{w}\\right| = \\dfrac{|z|}{|w|}$",
         "$9 - 3i$ over $2 + i$"
        ],
        [
         "Modulus",
         "$|a + bi| = \\sqrt{a^2 + b^2}$",
         "$81 + 9 = 90$ and $4 + 1 = 5$"
        ]
       ],
       "y": "Since $\\dfrac zw \\times w = z$ and sizes multiply, $\\left|\\dfrac zw\\right| \\times |w| = |z|$.\nIt is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
      },
      {
       "w": "$= \\sqrt{18} = 3\\sqrt2$",
       "r": "Divide under one root and take out $\\sqrt9$.",
       "m": "A1"
      },
      {
       "h": "Method 2: From $z = 3 - 3i$"
      },
      {
       "w": "$|z| = \\sqrt{3^2 + (-3)^2} = \\sqrt{18}$",
       "r": "Square the two parts and add.",
       "m": "M1",
       "rules": [
        [
         "Modulus",
         "$|a + bi| = \\sqrt{a^2 + b^2}$",
         "$a = 3$, $b = -3$"
        ]
       ],
       "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
      },
      {
       "w": "$= 3\\sqrt2$",
       "r": "Use $18 = 9 \\times 2$.",
       "m": "A1"
      },
      {
       "k": "$3\\sqrt2 \\approx 4.24$, a little more than $3$, the size of each part."
      }
     ],
     "ans": "$3\\sqrt2$"
    }
   ],
   "marks": 5,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Can the ball reach it?",
   "stem": "The height of a ball is $h = 20t - 5t^2$ meters after $t$ seconds.",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Solve $20t - 5t^2 = 25$ in the form $a + bi$. What does your answer say about the ball?",
     "sol": [
      {
       "p": "Set the equation up with $0$ on one side. The kind of solutions will tell you whether the height is reached."
      },
      {
       "w": "$t^2 - 4t + 5 = 0$",
       "r": "Move all the terms to one side and divide by $5$.",
       "m": "M1"
      },
      {
       "w": "$t = \\dfrac{4 \\pm \\sqrt{16 - 20}}{2} = \\dfrac{4 \\pm 2i}{2}$",
       "r": "Substitute into the formula, with $\\sqrt{-4} = 2i$.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = 5$"
        ],
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$k = 4$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$.\nThe number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$t = 2 \\pm i$",
       "r": "Divide both terms by $2$.",
       "m": "A1"
      },
      {
       "w": "No real time gives $25$ m, so the ball never reaches that height",
       "r": "A time must be a real number.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 5 0 30 | fn 20x-5x^2 ; 0 4 | dash 0,25 | pt 2,20 s (2, 20) | xl t (s) | yl h (m)]]",
       "c": ""
      },
      {
       "k": "The greatest height is at $t = 2$: $40 - 20 = 20$ m, which is less than $25$ m."
      }
     ],
     "ans": "$t = 2 \\pm i$; the ball never reaches $25$ m"
    }
   ],
   "marks": 4,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f16",
   "type": "frq",
   "level": "On-level",
   "title": "Roots and a least value",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "A parabola with real coefficients has the roots $4 \\pm 3i$, and its least value is $18$. Find its equation in the form $y = ax^2 + bx + c$.",
     "sol": [
      {
       "p": "The roots fix everything except the stretch. The least value is at the vertex, which is halfway between the roots."
      },
      {
       "w": "$(x - 4)^2 + 9 = x^2 - 8x + 25$",
       "r": "Build the quadratic with these roots: $x - 4 = \\pm 3i$, so $(x - 4)^2 = -9$.",
       "m": "M1",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$(3i)^2 = -9$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$y = a\\left((x - 4)^2 + 9\\right)$ has its vertex at $(4, 9a)$",
       "r": "Put the stretch in front. The square is $0$ at $x = 4$.",
       "m": "M1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 4$, $k = 9a$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$9a = 18$, so $a = 2$",
       "r": "Use the least value.",
       "m": "A1"
      },
      {
       "w": "$y = 2x^2 - 16x + 50$",
       "r": "Multiply $x^2 - 8x + 25$ by $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 9 -5 50 | fn 2x^2-16x+50 | pt 4,18 s (4, 18)]]",
       "c": ""
      },
      {
       "k": "The sum of the roots is $\\tfrac{16}{2} = 8$ and the product is $\\tfrac{50}{2} = 25 = 4^2 + 3^2$."
      }
     ],
     "ans": "$y = 2x^2 - 16x + 50$"
    }
   ],
   "marks": 4,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A cold night",
   "stem": "The temperature on a mountain is modeled by $T = 0.5(x - 6)^2 - 8$, where $T$ is in °C and $x$ is the number of hours after midnight, for $0 \\le x \\le 12$.\n\n[[plot 0 13 -10 12 | fn 0.5(x-6)^2-8 ; 0 12 | xl x (hours) | yl T (°C) | step 2 5]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the two times when the temperature is $0$ °C.",
     "sol": [
      {
       "p": "These are the $x$-intercepts of the graph. The equation is already a square and a number, so undo it."
      },
      {
       "f": "[[plot 0 13 -10 12 | fn 0.5(x-6)^2-8 ; 0 12 | step 2 5 | xl x (hours) | yl T (°C) | pt 2,0 ne (?, 0) | pt 10,0 nw (?, 0)]]",
       "c": "The temperature is $0$ where the graph crosses the axis."
      },
      {
       "w": "$0.5(x - 6)^2 = 8$, so $(x - 6)^2 = 16$",
       "r": "Set $T = 0$, add $8$, then multiply by $2$.",
       "m": "M1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$T = 0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x = 6 \\pm 4$, so $x = 2$ and $x = 10$",
       "r": "Take both square roots. The times are 2 a.m. and 10 a.m.",
       "m": "A1"
      },
      {
       "k": "On the graph the curve crosses the $x$-axis at $2$ and at $10$, the same distance from $6$."
      }
     ],
     "ans": "$x = 2$ (2 a.m.) and $x = 10$ (10 a.m.)"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe how $y = 0.5x^2$ is moved to give this graph, and state the lowest temperature.",
     "sol": [
      {
       "p": "The stretch is the same, so only shifts are needed. The vertex moves with them."
      },
      {
       "w": "Right $6$ and down $8$",
       "r": "Read the numbers inside and outside the square.",
       "m": "A1",
       "rules": [
        [
         "Transformations",
         "$y = a\\,f(b(x - h)) + k$",
         "$(0, 0) \\to (6, -8)$"
        ]
       ],
       "y": "Changes outside $f$ act on the outputs. Changes inside act on the inputs, so they move the graph sideways and in the opposite sense."
      },
      {
       "w": "The lowest temperature is $-8$ °C",
       "r": "The vertex is the lowest point of a parabola that opens upward.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 6$, $k = -8$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "Any other time adds a positive number to $-8$, because a square is not negative."
      }
     ],
     "ans": "Right $6$ and down $8$; $-8$ °C"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For which values of $x$ is the temperature at most $-3.5$ °C?",
     "sol": [
      {
       "p": "\"At most\" means that the graph is at or below a horizontal line. Find where they meet, then choose inside or outside."
      },
      {
       "f": "[[plot 0 13 -10 12 | fn 0.5(x-6)^2-8 ; 0 12 | step 2 5 | xl x (hours) | yl T (°C) | ha -3.5 | pt 3,-3.5 sw (?, −3.5) | pt 9,-3.5 se (?, −3.5)]]",
       "c": "Look for the part on or below the dashed line."
      },
      {
       "w": "$0.5(x - 6)^2 - 8 \\le -3.5$, so $(x - 6)^2 \\le 9$",
       "r": "Add $8$ and multiply by $2$.",
       "m": "M1",
       "rules": [
        [
         "Words for inequalities",
         "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
         "at most means $\\le$"
        ]
       ],
       "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
      },
      {
       "w": "The ends are $x = 6 \\pm 3$, which are $3$ and $9$",
       "r": "Solve the matching equation.",
       "m": "A1"
      },
      {
       "w": "$3 \\le x \\le 9$",
       "r": "The graph opens upward, so it is below the line between the ends.",
       "m": "A1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "zeros $3$ and $9$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "k": "At $x = 6$, inside, the temperature is $-8$. At $x = 10$, outside, it is $0$, which is too warm."
      }
     ],
     "ans": "$3 \\le x \\le 9$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "On the next night, every temperature comes $2$ hours later and is $3$ °C warmer. Write the equation for that night.",
     "sol": [
      {
       "p": "\"Later\" changes the input and \"warmer\" changes the output. Move the vertex and keep the stretch."
      },
      {
       "w": "The vertex moves from $(6, -8)$ to $(8, -5)$",
       "r": "Add $2$ to the time and $3$ to the temperature.",
       "m": "M1",
       "rules": [
        [
         "Translation rule",
         "$(x, y) \\to (x + a, y + b)$, where $a$ is the move across and $b$ the move up",
         "right $2$, up $3$"
        ]
       ],
       "y": "Every point moves $a$ units across and $b$ units up, so the shape, the size and the way it faces all stay the same."
      },
      {
       "f": "[[plot 0 15 -10 14 | fd 0.5(x-6)^2-8 ; 0 12 | fn 0.5(x-8)^2-5 ; 2 14 | arr 6,-8 8,-5 | pt 6,-8 sw (6, −8) | pt 8,-5 e (8, −5) | step 2 5 | xl x (hours) | yl T (°C)]]",
       "c": "The whole curve moves $2$ right and $3$ up."
      },
      {
       "w": "$T = 0.5(x - 8)^2 - 5$",
       "r": "Write the new vertex in the equation.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$a = 0.5$, $h = 8$, $k = -5$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "On the first night $T = 0$ at $x = 10$. The new equation gives $0.5 \\times 16 - 5 = 3$ at $x = 12$."
      }
     ],
     "ans": "$T = 0.5(x - 8)^2 - 5$"
    }
   ],
   "marks": 9,
   "pages": [
    1,
    5,
    7
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "A missing coefficient",
   "stem": "Let $f(x) = 2x^2 + bx + 8$, where $b$ is real.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "For which values of $b$ does $f(x) = 0$ have exactly one real solution?",
     "sol": [
      {
       "p": "\"Exactly one\" is a condition on the discriminant. The unknown is squared there, so expect two values."
      },
      {
       "w": "$b^2 - 4(2)(8) = 0$",
       "r": "Set the discriminant equal to $0$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 2$, $c = 8$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$b^2 = 64$, so $b = \\pm 8$",
       "r": "Take both square roots.",
       "m": "A1"
      },
      {
       "k": "For $b = 8$: $2x^2 + 8x + 8 = 2(x + 2)^2$. For $b = -8$ it is $2(x - 2)^2$. Each has one zero."
      }
     ],
     "ans": "$b = 8$ or $b = -8$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write $f(x)$ in vertex form when $b = -12$.",
     "sol": [
      {
       "p": "Take the $2$ out of the first two terms, then complete the square inside the bracket."
      },
      {
       "w": "$2(x^2 - 6x) + 8 = 2(x^2 - 6x + 9) + 8 - 18$",
       "r": "Add $9$ inside. That adds $18$, so subtract $18$ outside.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-6$ is $-3$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$= 2(x - 3)^2 - 10$",
       "r": "Write the square and add the numbers.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 3$, $k = -10$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "Put $x = 0$ into the answer: $2 \\times 9 - 10 = 8$, the constant term."
      }
     ],
     "ans": "$2(x - 3)^2 - 10$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Solve $f(x) = 0$ exactly when $b = -12$.",
     "sol": [
      {
       "p": "Every coefficient of $2x^2 - 12x + 8$ is even. Make the numbers smaller before using the formula."
      },
      {
       "w": "$x^2 - 6x + 4 = 0$, so $x = \\dfrac{6 \\pm \\sqrt{36 - 16}}{2}$",
       "r": "Divide by $2$, then substitute.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -6$, $c = 4$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 3 \\pm \\sqrt5$",
       "r": "Use $\\sqrt{20} = 2\\sqrt5$ and divide both terms by $2$.",
       "m": "A1"
      },
      {
       "k": "The sum of the solutions is $6$ and the product is $9 - 5 = 4$, as in $x^2 - 6x + 4$."
      }
     ],
     "ans": "$x = 3 \\pm \\sqrt5$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "The line $y = mx$ meets the graph of $y = 2x^2 - 12x + 8$ at exactly one point. Find the possible values of $m$.",
     "sol": [
      {
       "p": "Set the two expressions equal. One meeting point means that the new quadratic has one solution."
      },
      {
       "w": "$2x^2 - (12 + m)x + 8 = 0$",
       "r": "Set $2x^2 - 12x + 8 = mx$ and collect the terms with $x$.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$2x^2 - 12x + 8 = mx$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$(12 + m)^2 - 64 = 0$",
       "r": "Set the discriminant equal to $0$.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 2$, $b = -(12 + m)$, $c = 8$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$12 + m = \\pm 8$, so $m = -4$ or $m = -20$",
       "r": "Take both roots, then subtract $12$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 7 -45 45 | noyt | fn 2x^2-12x+8 | fn -4x | fn -20x ; -2.2 2.2 | pt 2,-8 ne | pt -2,40 ne]]",
       "c": ""
      },
      {
       "k": "For $m = -4$: $2x^2 - 8x + 8 = 2(x - 2)^2$, one solution. For $m = -20$: $2x^2 + 8x + 8 = 2(x + 2)^2$."
      }
     ],
     "ans": "$m = -4$ or $m = -20$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    4,
    6
   ],
   "calc": false
  },
  {
   "id": "a1-b-s-f19",
   "type": "frq",
   "level": "Multistage",
   "title": "Price, revenue and profit",
   "stem": "A workshop sells $x$ chairs a week when the price of each chair is $60 - 2x$ dollars. The graph shows this price. A rectangle is drawn under it.\n\n[[plot 0 34 0 70 | fn 60-2x ; 0 30 | box 0 10 40 | pt 10,40 ne (x, 60 − 2x) | xl x (chairs) | yl price (dollars) | step 5 10]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Explain why the area of the rectangle is the weekly revenue, and write the revenue $R(x)$.",
     "sol": [
      {
       "p": "Look at what each side of the rectangle measures, then multiply."
      },
      {
       "w": "The width is the number of chairs and the height is the price of each, so the area is chairs times price",
       "r": "Name each side in the context.",
       "m": "R1",
       "rules": [
        [
         "Revenue",
         "revenue $=$ price $\\times$ number sold",
         "$x$ chairs at $60 - 2x$ dollars"
        ]
       ],
       "y": "Every item sold brings in the price once."
      },
      {
       "w": "$R(x) = x(60 - 2x) = 60x - 2x^2$",
       "r": "Multiply the two sides.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = x$, $w = 60 - 2x$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "For $x = 10$ the price is $40$ dollars, and $R(10) = 600 - 200 = 400 = 10 \\times 40$."
      }
     ],
     "ans": "$R(x) = 60x - 2x^2$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the greatest weekly revenue and the price that gives it.",
     "sol": [
      {
       "p": "The revenue is a parabola that opens downward. Its vertex gives the number of chairs, not yet the price."
      },
      {
       "w": "$x = -\\dfrac{60}{2(-2)} = 15$",
       "r": "Find the axis of symmetry of $60x - 2x^2$.",
       "m": "M1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -2$, $b = 60$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$900 - 450 = 450$ dollars",
       "r": "Put $x = 15$ into the revenue.",
       "m": "A1"
      },
      {
       "w": "The price is $60 - 2(15) = 30$ dollars",
       "r": "Go back to the price for $15$ chairs.",
       "m": "A1"
      },
      {
       "k": "$15 \\times 30 = 450$. With $14$ or $16$ chairs the revenue is $448$ dollars, a little less."
      }
     ],
     "ans": "$450$ dollars, at a price of $30$ dollars"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "The weekly cost of making $x$ chairs is $12x + 160$ dollars. For which numbers of chairs is the revenue equal to the cost?",
     "sol": [
      {
       "p": "Equal revenue and cost means that two graphs meet. Set the two expressions equal."
      },
      {
       "w": "$60x - 2x^2 = 12x + 160$",
       "r": "Use the revenue $x(60 - 2x)$ and the given cost.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "revenue and cost"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x^2 - 24x + 80 = 0$",
       "r": "Collect the terms on one side and divide by $2$.",
       "m": "A1"
      },
      {
       "w": "$(x - 4)(x - 20) = 0$, so $x = 4$ or $x = 20$",
       "r": "Factor. Both values are possible numbers of chairs.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 4 = 0$ or $x - 20 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "For $4$ chairs both are $208$ dollars. For $20$ chairs both are $400$ dollars."
      }
     ],
     "ans": "$4$ chairs and $20$ chairs"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Find the greatest weekly profit. Profit is revenue minus cost.",
     "sol": [
      {
       "p": "On a graph the profit is the vertical distance from the cost line up to the revenue curve."
      },
      {
       "w": "$(60x - 2x^2) - (12x + 160) = -2x^2 + 48x - 160$",
       "r": "Subtract the whole cost, in a bracket.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "upper $60x - 2x^2$, lower $12x + 160$"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "$x = -\\dfrac{48}{2(-2)} = 12$",
       "r": "Find the axis of symmetry of the profit.",
       "m": "A1",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = -2$, $b = 48$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "w": "$-288 + 576 - 160 = 128$ dollars",
       "r": "Put in $x = 12$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 30 0 550 | fn 60x-2x^2 ; 0 30 | fn 12x+160 ; 0 28 | seg 12,304 12,432 cc | tag 12,365 e 128 | xl x (chairs) | yl dollars | step 5 100]]",
       "c": ""
      },
      {
       "k": "The revenue is $432$ and the cost is $304$, a difference of $128$. And $12$ is halfway between $4$ and $20$."
      }
     ],
     "ans": "$128$ dollars, with $12$ chairs"
    }
   ],
   "marks": 11,
   "pages": [
    8,
    9,
    10
   ],
   "calc": true
  },
  {
   "id": "a1-b-s-f20",
   "type": "frq",
   "level": "Multistage",
   "title": "One root, many uses",
   "stem": "Let $z = 1 + 3i$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $z$ is a solution of $x^2 - 2x + 10 = 0$.",
     "sol": [
      {
       "p": "Put the number into the left side and see whether it becomes $0$. Do the square first."
      },
      {
       "w": "$z^2 = 1 + 6i + 9i^2 = -8 + 6i$",
       "r": "Square the bracket and use $i^2 = -1$.",
       "m": "M1A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 1$, $b = 3i$"
        ],
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$9i^2 = -9$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$.\nThe number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$-8 + 6i - 2 - 6i + 10$",
       "r": "Subtract $2z = 2 + 6i$ and add $10$.",
       "m": "M1",
       "rules": [
        [
         "Adding complex numbers",
         "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
         "real parts $-8 - 2 + 10$, imaginary parts $6 - 6$"
        ]
       ],
       "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
      },
      {
       "w": "$= 0$, so $z$ is a solution",
       "r": "The left side equals the right side.",
       "m": "AG"
      },
      {
       "k": "The formula gives $\\dfrac{2 \\pm \\sqrt{4 - 40}}{2} = 1 \\pm 3i$."
      }
     ],
     "ans": "$z^2 - 2z + 10 = 0$, as required"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write down the other solution of $x^2 - 2x + 10 = 0$, and find $|z|$.",
     "sol": [
      {
       "p": "The coefficients are real, so the second solution needs no new working."
      },
      {
       "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 1,3 | dot 1,3 | tag 1,3 e 1 + 3i | arr 0,0 1,-3 | dot 1,-3 | tag 1,-3 e 1 − 3i]]",
       "c": "The roots are mirror images. The modulus is the length of the arrow."
      },
      {
       "w": "The other solution is $1 - 3i$",
       "r": "Change the sign of the imaginary part.",
       "m": "A1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$1 + 3i$ and $1 - 3i$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "$|z| = \\sqrt{1^2 + 3^2} = \\sqrt{10}$",
       "r": "Square the two parts and add.",
       "m": "A1",
       "rules": [
        [
         "Modulus",
         "$|a + bi| = \\sqrt{a^2 + b^2}$",
         "$a = 1$, $b = 3$"
        ]
       ],
       "y": "It is the distance from $0$ to the point $(a, b)$, by the Pythagorean theorem."
      },
      {
       "k": "The product of the solutions is the constant term, $10$, and it is also $|z|^2$."
      }
     ],
     "ans": "$1 - 3i$, and $|z| = \\sqrt{10}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Write $\\dfrac{7 + i}{z}$ in the form $a + bi$.",
     "sol": [
      {
       "p": "The bottom is $1 + 3i$. Multiply by its conjugate, so that the bottom becomes a real number."
      },
      {
       "w": "$\\dfrac{7 + i}{1 + 3i} \\cdot \\dfrac{1 - 3i}{1 - 3i}$",
       "r": "Multiply the top and bottom by $1 - 3i$.",
       "m": "M1",
       "rules": [
        [
         "Complex conjugate",
         "the conjugate of $a + bi$ is $a - bi$",
         "the conjugate of $1 + 3i$ is $1 - 3i$"
        ]
       ],
       "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
      },
      {
       "w": "$= \\dfrac{7 - 21i + i - 3i^2}{1 + 9} = \\dfrac{10 - 20i}{10}$",
       "r": "Expand and use $-3i^2 = 3$.",
       "m": "A1",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = 1$, $b = 3$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "$= 1 - 2i$",
       "r": "Divide both parts by $10$.",
       "m": "A1"
      },
      {
       "k": "Undo the division: $1 - 2i$ times $z$ gives $1 + 3i - 2i + 6$, which is $7 + i$."
      }
     ],
     "ans": "$1 - 2i$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A parabola with real coefficients has $z$ as a root, and its vertex is $(1, -18)$. Find its equation.",
     "sol": [
      {
       "p": "The roots give $x^2 - 2x + 10$ up to a factor. The vertex decides the factor."
      },
      {
       "w": "$1 - 2 + 10 = 9$, and $\\dfrac{-18}{9} = -2$",
       "r": "Find the height of $x^2 - 2x + 10$ at $x = 1$, then compare it with $-18$.",
       "m": "M1",
       "rules": [
        [
         "Stretching a graph",
         "$y = a\\,f(x)$: $|a| > 1$ stretches it, $0 < |a| < 1$ flattens it",
         "the factor is $-2$"
        ]
       ],
       "y": "Every height is multiplied by $a$ while the inputs stay where they are."
      },
      {
       "w": "$y = -2(x^2 - 2x + 10) = -2x^2 + 4x - 20$",
       "r": "Multiply all three terms by $-2$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 6 -70 5 | fn -2*x^2+4*x-20 | pt 1,-18 n (1, −18) | step 1 10]]",
       "c": "The graph never reaches the $x$-axis, as expected for imaginary roots."
      },
      {
       "k": "In vertex form it is $-2(x - 1)^2 - 18$. It opens downward from below the axis, so it has no real zeros."
      }
     ],
     "ans": "$y = -2x^2 + 4x - 20$"
    }
   ],
   "marks": 10,
   "pages": [
    13,
    14,
    15,
    16
   ],
   "calc": false
  }
 ]
};
