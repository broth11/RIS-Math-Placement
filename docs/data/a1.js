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
       "ok": false
      },
      {
       "t": "$x = 1$",
       "fb": "That is the $x$-coordinate of the lowest point. The graph is at $y = -4$ there, not at $0$.",
       "ok": false
      },
      {
       "t": "$x = -3$",
       "fb": "That is the $y$-intercept, where $x = 0$.",
       "ok": false
      },
      {
       "t": "$x = -1$ and $x = 3$",
       "fb": "$f(x) = 0$ where the graph meets the $x$-axis.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$f(-1) = 0$ and $f(3) = 0$",
       "r": "Read the two $x$-intercepts."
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
       "ok": false
      },
      {
       "t": "$y = x^2 + 3x + 7$ and $y = 0$",
       "fb": "Moving $7$ to the left side changes its sign, so it should be $x^2 + 3x - 7$.",
       "ok": false
      },
      {
       "t": "$y = x^2$ and $y = 3x + 7$",
       "fb": "Moving $3x$ to the right side changes its sign, so it should be $-3x + 7$.",
       "ok": false
      },
      {
       "t": "$y = x^2 + 3x$ and $y = 7$",
       "fb": "The $x$-coordinates of the points where they meet make both sides equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Left side $=$ right side",
       "r": "Graph one side as each function."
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
       "ok": false
      },
      {
       "t": "It has no real solutions",
       "fb": "The lowest point is above the $x$-axis, so the graph never reaches $y = 0$.",
       "ok": true
      },
      {
       "t": "Its solutions are $x = 3$ and $x = 2$",
       "fb": "These are the coordinates of the lowest point, not two $x$-intercepts.",
       "ok": false
      },
      {
       "t": "Its only solution is $x = 3$",
       "fb": "That would need the lowest point to be on the $x$-axis.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Lowest value $2 > 0$",
       "r": "The value $0$ is never reached."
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
       "ok": false
      },
      {
       "t": "A quadratic always has two solutions, so $x = -5$ is the other one",
       "fb": "The intercepts are symmetric about $x = 10$, not about $x = 0$.",
       "ok": false
      },
      {
       "t": "Nothing, because the graph touches the axis there",
       "fb": "The graph crosses the axis at $x = 5$, so it must come back.",
       "ok": false
      },
      {
       "t": "The second intercept, $x = 15$, is outside the window",
       "fb": "Always check that the window shows both sides of the parabola.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$2(x - 5)(x - 15) = 0$",
       "r": "The axis of symmetry is $x = 10$."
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
         "w": "Graph $y = x^2 - 4x - 3$ and find where $y = 0$",
         "r": "Use the root (zero) command.",
         "m": 1
        },
        {
         "w": "$x = -0.646$ or $x = 4.65$",
         "r": "Run the command for each intercept.",
         "m": 1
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
         "w": "Graph $y = -0.5x^2 + 3x + 1$ and find where $y = 0$",
         "r": "The parabola opens downward.",
         "m": 1
        },
        {
         "w": "$x = -0.317$ or $x = 6.32$",
         "r": "Check that the window shows both intercepts.",
         "m": 1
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
         "w": "Graph both functions and use the intersection command",
         "r": "Each meeting point has $f(x) = g(x)$.",
         "m": 1
        },
        {
         "w": "$(1.44, -3.12)$",
         "r": "First intersection.",
         "m": 1
        },
        {
         "w": "$(5.56, 5.12)$",
         "r": "Second intersection.",
         "m": 1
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
         "w": "$x^2 - 5x + 2 = 2x - 6$",
         "r": "Set the functions equal.",
         "m": 1
        },
        {
         "w": "$x^2 - 7x + 8 = 0$",
         "r": "Move every term to one side.",
         "m": 1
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the coordinates of the lowest point of the graph.",
       "sol": [
        {
         "w": "Use the minimum command, or complete the square to get $(x - 4)^2 - 6$",
         "r": "Either method works.",
         "m": 1
        },
        {
         "w": "$(4, -6)$",
         "r": "Read both coordinates.",
         "m": 1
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
         "w": "The line $y = c$ must touch the parabola once",
         "r": "Think of a horizontal line moving up and down.",
         "m": 1
        },
        {
         "w": "$c = -6$",
         "r": "It touches at the lowest point.",
         "m": 1
        },
        {
         "w": "$x = 4$",
         "r": "The $x$-coordinate of that point.",
         "m": 1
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
         "w": "$c > -6$ gives two solutions",
         "r": "The line must be above the lowest point.",
         "m": 1
        },
        {
         "w": "$c < 10$ keeps both positive, so $-6 < c < 10$",
         "r": "At $c = f(0) = 10$ the smaller solution is $0$.",
         "m": 1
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
       "ok": false
      },
      {
       "t": "You can always split an equation at the brackets",
       "fb": "This fails for other numbers. For example, $(x-4)(2x+1) = 6$ cannot be split.",
       "ok": false
      },
      {
       "t": "A product is $0$ only when at least one factor is $0$",
       "fb": "This is the zero-product property, and it is true only for $0$.",
       "ok": true
      },
      {
       "t": "The factors are equal to each other",
       "fb": "Nothing says that $x - 4 = 2x + 1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x - 4 = 0$ or $2x + 1 = 0$",
       "r": "So $x = 4$ or $x = -\\tfrac12$."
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
       "ok": false
      },
      {
       "t": "The solution $x = 0$ was lost",
       "fb": "Dividing by $x$ is not allowed when $x$ could be $0$.",
       "ok": true
      },
      {
       "t": "The answer should be $x = -5$",
       "fb": "$25 = -25$ is false.",
       "ok": false
      },
      {
       "t": "They should have taken a square root first",
       "fb": "That gives $x = \\pm\\sqrt{5x}$, which does not help.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x(x - 5) = 0$",
       "r": "Move everything to one side, then factor."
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
       "ok": false
      },
      {
       "t": "Divide both sides by $x - 3$",
       "fb": "This puts the variable in a denominator and does not isolate $x$.",
       "ok": false
      },
      {
       "t": "Set $x - 3 = 2$ and $x + 2 = 7$",
       "fb": "Many pairs of numbers multiply to $14$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - x - 20 = 0$",
       "r": "Then $(x - 5)(x + 4) = 0$."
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
       "ok": false
      },
      {
       "t": "$(3x - 2)(x - 5) = 0$",
       "fb": "The second factor gives $x = 5$.",
       "ok": false
      },
      {
       "t": "$(2x - 3)(x + 5) = 0$",
       "fb": "$2x - 3 = 0$ gives $x = \\tfrac32$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = \\tfrac23$ means $3x - 2 = 0$",
       "r": "Work backward from each solution."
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
         "w": "$(x + 7)(x - 4) = 0$",
         "r": "Find two numbers with product $-28$ and sum $3$.",
         "m": 1
        },
        {
         "w": "$x = -7$ or $x = 4$",
         "r": "Set each factor equal to $0$.",
         "m": 1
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
         "w": "$3x(2x - 5) = 0$",
         "r": "Move the terms to one side and take out $3x$.",
         "m": 1
        },
        {
         "w": "$x = 0$ or $x = \\tfrac52$",
         "r": "Set each factor equal to $0$.",
         "m": 1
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
         "w": "$6x^2 - 9x + 2x - 3 = 0$",
         "r": "Split the middle term: $-9 \\cdot 2 = -18 = 6 \\cdot (-3)$.",
         "m": 1
        },
        {
         "w": "$(3x + 1)(2x - 3) = 0$",
         "r": "Factor by grouping.",
         "m": 1
        },
        {
         "w": "$x = -\\tfrac13$ or $x = \\tfrac32$",
         "r": "Set each factor equal to $0$.",
         "m": 1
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
         "w": "$x^2 + 5x - 24 = 0$",
         "r": "Expand and subtract $18$.",
         "m": 1
        },
        {
         "w": "$(x + 8)(x - 3) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x = -8$ or $x = 3$",
         "r": "Set each factor equal to $0$.",
         "m": 1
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
         "w": "$2(16) + 4k - 12 = 0$",
         "r": "A solution makes the equation true.",
         "m": 1
        },
        {
         "w": "$k = -5$",
         "r": "$4k = -20$.",
         "m": 1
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
         "w": "$2x^2 - 5x - 12 = (x - 4)(2x + 3)$",
         "r": "$x = 4$ gives the factor $x - 4$.",
         "m": 1
        },
        {
         "w": "$x = -\\tfrac32$",
         "r": "Solve $2x + 3 = 0$.",
         "m": 1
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
         "w": "Let $x = y^2$, so $y^2 = 4$ or $y^2 = -\\tfrac32$",
         "r": "The equation is the same quadratic in $y^2$.",
         "m": 1
        },
        {
         "w": "$y^2 = -\\tfrac32$ has no real solution",
         "r": "A real square is never negative.",
         "m": 1
        },
        {
         "w": "$y = \\pm 2$",
         "r": "Take both square roots of $4$.",
         "m": 1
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
       "ok": false
      },
      {
       "t": "$-25$",
       "fb": "A square is never negative: $(-5)^2 = 25$.",
       "ok": false
      },
      {
       "t": "$100$",
       "fb": "Halve the coefficient before you square it.",
       "ok": false
      },
      {
       "t": "$25$",
       "fb": "Halve $-10$ to get $-5$, then square it.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 10x + 25 = (x - 5)^2$",
       "r": "The half goes inside the bracket."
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
       "ok": false
      },
      {
       "t": "$(-3, -7)$",
       "fb": "The number added outside the square is $+7$.",
       "ok": false
      },
      {
       "t": "$(-3, 7)$",
       "fb": "The square is $0$ when $x = -3$, and then $y = 7$.",
       "ok": true
      },
      {
       "t": "$(3, 7)$",
       "fb": "$x + 3 = 0$ when $x = -3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = a(x - h)^2 + k$ has vertex $(h, k)$",
       "r": "Here $h = -3$ and $k = 7$."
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
       "ok": false
      },
      {
       "t": "They should add $16$, not subtract it",
       "fb": "Adding $48$ inside must be balanced by subtracting $48$ outside.",
       "ok": false
      },
      {
       "t": "The $7$ should also be divided by $3$",
       "fb": "The $7$ was left outside the bracket, so it does not change.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3(x + 4)^2 + 7 - 48 = 3(x + 4)^2 - 41$",
       "r": "$3 \\cdot 16 = 48$."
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
       "ok": false
      },
      {
       "t": "The least value of $f$ is $2$",
       "fb": "$2$ is the $x$-value where the least value happens.",
       "ok": false
      },
      {
       "t": "The least value of $f$ is $4$",
       "fb": "$3(x-2)^2$ is never negative, and it is $0$ when $x = 2$.",
       "ok": true
      },
      {
       "t": "The greatest value of $f$ is $4$",
       "fb": "The coefficient $3$ is positive, so the graph opens upward.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3(x - 2)^2 \\ge 0$, so $f(x) \\ge 4$",
       "r": "Equality holds at $x = 2$."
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
         "w": "$x^2 + 8x + 16 = -5 + 16$",
         "r": "Move the $5$, then add $4^2$ to both sides.",
         "m": 1
        },
        {
         "w": "$(x + 4)^2 = 11$",
         "r": "Write the left side as a square.",
         "m": 1
        },
        {
         "w": "$x = -4 \\pm \\sqrt{11}$",
         "r": "Take both square roots.",
         "m": 1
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
         "w": "$y = (x + 4)^2 - 11$, so the vertex is $(-4, -11)$",
         "r": "Use the square from part (a).",
         "m": 1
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
         "w": "$-3(x^2 - 6x) - 20$",
         "r": "Factor $-3$ from the first two terms only.",
         "m": 1
        },
        {
         "w": "$-3(x^2 - 6x + 9) - 20 + 27$",
         "r": "Adding $9$ inside changes the total by $-27$.",
         "m": 1
        },
        {
         "w": "$-3(x - 3)^2 + 7$",
         "r": "Write the square.",
         "m": 1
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
         "w": "$f(x) \\le 7$",
         "r": "The graph opens downward from the vertex $(3, 7)$.",
         "m": 1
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
         "w": "$(x - 3)^2 = \\tfrac73$",
         "r": "Rearrange the vertex form.",
         "m": 1
        },
        {
         "w": "$x = 3 \\pm \\sqrt{\\tfrac73}$",
         "r": "Take both square roots.",
         "m": 1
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
         "w": "$x^2 - 2px + p^2 - p^2 + p + 6$",
         "r": "Add and subtract $p^2$.",
         "m": 1
        },
        {
         "w": "$(x - p)^2 - p^2 + p + 6$",
         "r": "Write the square.",
         "m": 1
        },
        {
         "w": "$(p, \\; -p^2 + p + 6)$",
         "r": "Read the vertex.",
         "m": 1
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
         "w": "$-p^2 + p + 6 = 0$, so $(p - 3)(p + 2) = 0$",
         "r": "The $y$-coordinate must be $0$.",
         "m": 1
        },
        {
         "w": "$p = 3$ or $p = -2$",
         "r": "Solve.",
         "m": 1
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
         "w": "$-p^2 + p + 6 = -\\left(p - \\tfrac12\\right)^2 + \\tfrac{25}{4}$",
         "r": "Complete the square in $p$.",
         "m": 1
        },
        {
         "w": "$\\tfrac{25}{4}$, when $p = \\tfrac12$",
         "r": "The square is $0$ there.",
         "m": 1
        }
       ],
       "ans": "$\\tfrac{25}{4}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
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
       "ok": false
      },
      {
       "t": "$a = 3$, $b = 5$, $c = -2$",
       "fb": "$b$ is the coefficient of $x$, not the first number on the right.",
       "ok": false
      },
      {
       "t": "$a = 3$, $b = 2$, $c = -5$",
       "fb": "In standard form the equation is $3x^2 + 2x - 5 = 0$.",
       "ok": true
      },
      {
       "t": "$a = 3$, $b = 2$, $c = 5$",
       "fb": "Moving $5$ to the left side makes it $-5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3x^2 + 2x - 5 = 0$",
       "r": "Write it in standard form first."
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
       "ok": false
      },
      {
       "t": "The denominator should be $1$",
       "fb": "The denominator is $2a = 2$.",
       "ok": false
      },
      {
       "t": "$36$ should be $-36$",
       "fb": "$(-6)^2 = 36$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = \\dfrac{6 \\pm \\sqrt{20}}{2} = 3 \\pm \\sqrt5$",
       "r": "The opposite of $-6$ is $6$."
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
       "ok": false
      },
      {
       "t": "$x = 4$",
       "fb": "The whole numerator is divided by $3$.",
       "ok": false
      },
      {
       "t": "$x = \\tfrac43$",
       "fb": "The solutions are the same distance on each side of $\\tfrac43$.",
       "ok": true
      },
      {
       "t": "$x = -\\tfrac43$",
       "fb": "The value in front of $\\pm$ is $+\\tfrac43$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = \\tfrac43 \\pm \\tfrac{\\sqrt{10}}{3}$",
       "r": "Split the fraction. The first part is $-\\tfrac{b}{2a}$."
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
       "ok": false
      },
      {
       "t": "$(x + 2)^2 = 13$",
       "fb": "Take square roots of both sides.",
       "ok": false
      },
      {
       "t": "$x^2 - 9x + 20 = 0$",
       "fb": "This factors quickly as $(x-4)(x-5)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b^2 - 4ac = 49 + 80 = 129$",
       "r": "$129$ is not a square, so it does not factor with integers."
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
         "w": "$a = 1$, $b = 5$, $c = 2$",
         "r": "Read them from standard form.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{25 - 8}}{2}$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{17}}{2}$",
         "r": "$17$ has no square factor.",
         "m": 1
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
         "w": "$x = \\dfrac{4 \\pm \\sqrt{16 + 40}}{4}$",
         "r": "$-4ac = -4(2)(-5) = 40$.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{4 \\pm 2\\sqrt{14}}{4}$",
         "r": "$\\sqrt{56} = 2\\sqrt{14}$.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{2 \\pm \\sqrt{14}}{2}$",
         "r": "Divide every term by $2$.",
         "m": 1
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
         "w": "$(x + 2) + x = 3x(x + 2)$",
         "r": "Multiply every term by $x(x + 2)$.",
         "m": 1
        },
        {
         "w": "$3x^2 + 4x - 2 = 0$",
         "r": "Expand and collect on one side.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{-4 \\pm \\sqrt{16 + 24}}{6}$",
         "r": "Substitute into the formula.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{-4 \\pm 2\\sqrt{10}}{6} = \\dfrac{-2 \\pm \\sqrt{10}}{3}$",
         "r": "$\\sqrt{40} = 2\\sqrt{10}$, then divide by $2$.",
         "m": 1
        },
        {
         "w": "Neither value is $0$ or $-2$, so both are valid",
         "r": "Check the values that make a denominator $0$.",
         "m": 1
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
         "w": "$r + s = \\dfrac{-b - b}{2a}$",
         "r": "The square roots are opposites, so they cancel.",
         "m": 1
        },
        {
         "w": "$= \\dfrac{-2b}{2a} = -\\dfrac{b}{a}$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$rs = \\dfrac{(-b)^2 - \\left(\\sqrt{b^2 - 4ac}\\right)^2}{4a^2}$",
         "r": "This is a sum times a difference.",
         "m": 1
        },
        {
         "w": "$= \\dfrac{b^2 - b^2 + 4ac}{4a^2}$",
         "r": "Subtract the whole expression under the root.",
         "m": 1
        },
        {
         "w": "$= \\dfrac{4ac}{4a^2} = \\dfrac{c}{a}$",
         "r": "Simplify.",
         "m": 1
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
         "w": "$\\dfrac1r + \\dfrac1s = \\dfrac{r + s}{rs}$",
         "r": "Add the fractions.",
         "m": 1
        },
        {
         "w": "$\\dfrac{4}{5/3} = \\dfrac{12}{5}$",
         "r": "$r + s = 4$ and $rs = \\tfrac53$.",
         "m": 1
        }
       ],
       "ans": "$\\dfrac{12}{5}$"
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
       "ok": false
      },
      {
       "t": "$x < 3$",
       "fb": "To the left of $x = -2$ the graph is above the axis again.",
       "ok": false
      },
      {
       "t": "$x < -2$ or $x > 3$",
       "fb": "There the graph is above the axis, so $f(x) > 0$.",
       "ok": false
      },
      {
       "t": "$-2 < x < 3$",
       "fb": "The graph is below the $x$-axis between its intercepts.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Below the axis from $x = -2$ to $x = 3$",
       "r": "The endpoints give $f(x) = 0$, so they are not included."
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
       "ok": false
      },
      {
       "t": "Solve $x^2 = 12$",
       "fb": "The $4x$ term cannot be dropped.",
       "ok": false
      },
      {
       "t": "Rewrite it as $x^2 - 4x - 12 > 0$",
       "fb": "With $0$ on one side you can use roots and signs.",
       "ok": true
      },
      {
       "t": "Divide both sides by $x$",
       "fb": "$x$ could be negative, which would reverse the inequality.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x - 6)(x + 2) > 0$",
       "r": "Then find the roots and test the intervals."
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
       "ok": false
      },
      {
       "t": "$-5 < x < 5$",
       "fb": "This solves $x^2 < 25$.",
       "ok": false
      },
      {
       "t": "$x < -5$ or $x > 5$",
       "fb": "Large negative numbers also have a square greater than $25$.",
       "ok": true
      },
      {
       "t": "$x > 5$",
       "fb": "Test $x = -6$: $36 > 25$, so it is a solution too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x - 5)(x + 5) > 0$",
       "r": "Positive outside the roots."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A quadratic $f$ has a negative leading coefficient and **no** real roots. What is the solution of $f(x) < 0$?",
     "opts": [
      {
       "t": "All real numbers",
       "fb": "The graph opens downward and never touches the axis, so it is always below it.",
       "ok": true
      },
      {
       "t": "Only the $x$-value of the vertex",
       "fb": "The whole graph is below the axis, not one point.",
       "ok": false
      },
      {
       "t": "It cannot be found without the equation",
       "fb": "The direction and the lack of roots are enough.",
       "ok": false
      },
      {
       "t": "No solution",
       "fb": "That is the solution of $f(x) > 0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "The graph lies entirely below the $x$-axis",
       "r": "Sketch it to see this."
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
         "w": "$(x - 5)(x + 3) \\le 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "Roots: $x = -3$ and $x = 5$",
         "r": "These split the number line into three parts.",
         "m": 1
        },
        {
         "w": "$-3 \\le x \\le 5$",
         "r": "The graph opens upward, so it is below the axis between the roots.",
         "m": 1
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
         "w": "[[nl -6 8 2 | [-3,5] ]]",
         "r": "Closed circles, because the endpoints are included.",
         "m": 1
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
         "w": "$2x^2 - 7x - 4 > 0$",
         "r": "Multiply by $-1$ and reverse the inequality.",
         "m": 1
        },
        {
         "w": "$(2x + 1)(x - 4) > 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "Roots: $x = -\\tfrac12$ and $x = 4$",
         "r": "Set each factor equal to $0$.",
         "m": 1
        },
        {
         "w": "$x < -\\tfrac12$ or $x > 4$",
         "r": "The upward parabola is above the axis outside the roots.",
         "m": 1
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
     "stem": "A rectangle has width $x$ cm and length $x + 4$ cm. Its area is at least $45$ cm² and at most $96$ cm².",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x(x + 4) \\ge 45$ for the possible widths.",
       "sol": [
        {
         "w": "$x^2 + 4x - 45 \\ge 0$",
         "r": "Move $45$ to the left side.",
         "m": 1
        },
        {
         "w": "$(x + 9)(x - 5) \\ge 0$, so $x \\le -9$ or $x \\ge 5$",
         "r": "Positive outside the roots.",
         "m": 1
        },
        {
         "w": "$x \\ge 5$",
         "r": "A width is positive.",
         "m": 1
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
         "w": "$(x + 12)(x - 8) \\le 0$",
         "r": "Rearrange and factor.",
         "m": 1
        },
        {
         "w": "$0 < x \\le 8$",
         "r": "Keep the positive part of $-12 \\le x \\le 8$.",
         "m": 1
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
         "w": "$5 \\le x \\le 8$",
         "r": "Both conditions must hold.",
         "m": 1
        },
        {
         "w": "$P = 4x + 8$, so $28 \\le P \\le 40$",
         "r": "Substitute the two ends.",
         "m": 1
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
       "ok": false
      },
      {
       "t": "$49$",
       "fb": "The formula subtracts $4ac$. This value adds it.",
       "ok": false
      },
      {
       "t": "$-31$",
       "fb": "$(-3)^2 - 4(2)(5) = 9 - 40$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{-31}$",
       "fb": "The discriminant is the number under the root, without the root sign.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b^2 - 4ac = 9 - 40 = -31$",
       "r": "So there are no real solutions."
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
       "ok": false
      },
      {
       "t": "$c = 0$",
       "fb": "This makes the graph pass through the origin, which does not fix the number of intercepts.",
       "ok": false
      },
      {
       "t": "$b^2 - 4ac > 0$",
       "fb": "Then the graph crosses the axis twice.",
       "ok": false
      },
      {
       "t": "$b^2 - 4ac = 0$",
       "fb": "The two solutions are equal, so the graph touches the axis once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x = \\dfrac{-b \\pm 0}{2a}$",
       "r": "One repeated solution."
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
       "ok": false
      },
      {
       "t": "$k^2 - 16 < 0$",
       "fb": "$4ac$ is $4(1)(16) = 64$.",
       "ok": false
      },
      {
       "t": "$k - 64 < 0$",
       "fb": "The formula uses $b^2$, so $k$ is squared.",
       "ok": false
      },
      {
       "t": "$k^2 - 64 < 0$",
       "fb": "The discriminant must be negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$k^2 - 4(1)(16) < 0$",
       "r": "Then solve the inequality for $k$."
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
       "ok": false
      },
      {
       "t": "It has two rational solutions, so it factors with integers",
       "fb": "$\\sqrt{49} = 7$ is an integer, so the formula gives no root sign.",
       "ok": true
      },
      {
       "t": "It has one solution, $x = 7$",
       "fb": "Only a discriminant of $0$ gives one solution.",
       "ok": false
      },
      {
       "t": "It has two irrational solutions",
       "fb": "The square root of $49$ is a whole number.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = \\dfrac{-b \\pm 7}{2a}$",
       "r": "Both values are fractions of integers."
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
         "w": "$144 - 144 = 0$",
         "r": "Find $b^2 - 4ac$.",
         "m": 1
        },
        {
         "w": "One real solution",
         "r": "The discriminant is $0$.",
         "m": 1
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
         "w": "$9 - 4(1)(-6) = 33$",
         "r": "Write it as $x^2 + 3x - 6 = 0$ first.",
         "m": 1
        },
        {
         "w": "Two real solutions",
         "r": "The discriminant is positive.",
         "m": 1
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
         "w": "$(-6)^2 - 4k(k + 8) = 0$",
         "r": "One solution means a discriminant of $0$.",
         "m": 1
        },
        {
         "w": "$36 - 4k^2 - 32k = 0$",
         "r": "Expand.",
         "m": 1
        },
        {
         "w": "$k^2 + 8k - 9 = 0$, so $(k + 9)(k - 1) = 0$",
         "r": "Divide by $-4$ and factor.",
         "m": 1
        },
        {
         "w": "$k = -9$ or $k = 1$",
         "r": "Solve.",
         "m": 1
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
         "w": "$x^2 - 6x + 9 = 0$",
         "r": "Substitute $k = 1$.",
         "m": 1
        },
        {
         "w": "$(x - 3)^2 = 0$, so $x = 3$",
         "r": "A repeated solution, as expected.",
         "m": 1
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
         "w": "$x^2 - 2x + 4 = mx - 5$",
         "r": "Set the expressions equal.",
         "m": 1
        },
        {
         "w": "$x^2 - 2x - mx + 9 = 0$, so $x^2 - (m + 2)x + 9 = 0$",
         "r": "Collect terms and factor out $x$.",
         "m": 1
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
         "w": "$(m + 2)^2 - 36 = 0$",
         "r": "The discriminant must be $0$.",
         "m": 1
        },
        {
         "w": "$m + 2 = \\pm 6$",
         "r": "Take both square roots.",
         "m": 1
        },
        {
         "w": "$m = 4$ or $m = -8$",
         "r": "Subtract $2$.",
         "m": 1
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
         "w": "$(m + 2)^2 < 36$",
         "r": "The discriminant must be negative.",
         "m": 1
        },
        {
         "w": "$-8 < m < 4$",
         "r": "Between the two values from part (b).",
         "m": 1
        }
       ],
       "ans": "$-8 < m < 4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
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
       "ok": false
      },
      {
       "t": "Shift right $5$ and down $2$",
       "fb": "A plus sign inside the bracket moves the graph left.",
       "ok": false
      },
      {
       "t": "Shift right $5$ and up $2$",
       "fb": "Both directions are reversed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Vertex $(-5, -2)$",
       "r": "Compare it with the vertex $(0, 0)$ of $y = x^2$."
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
       "ok": false
      },
      {
       "t": "It shrinks horizontally by a factor of $\\tfrac12$",
       "fb": "Each output now happens at half the original $x$-value.",
       "ok": true
      },
      {
       "t": "It stretches horizontally by a factor of $2$",
       "fb": "Multiplying inside the function has the opposite effect.",
       "ok": false
      },
      {
       "t": "It stretches vertically by a factor of $2$",
       "fb": "That is $y = 2f(x)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "The point $(a, b)$ moves to $\\left(\\tfrac{a}{2}, b\\right)$",
       "r": "To get the same input, $x$ is halved."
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
       "ok": false
      },
      {
       "t": "$y = f(x) - 1$",
       "fb": "This shifts the graph down $1$.",
       "ok": false
      },
      {
       "t": "$y = f(-x)$",
       "fb": "The point $(a, b)$ moves to $(-a, b)$.",
       "ok": true
      },
      {
       "t": "$y = -f(-x)$",
       "fb": "This reflects in both axes.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x$ is replaced by $-x$",
       "r": "Horizontal changes happen inside the function."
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
       "ok": false
      },
      {
       "t": "$y = 3x^2 + 4$",
       "fb": "Multiply the outputs by $3$, then add $4$.",
       "ok": true
      },
      {
       "t": "$y = 3(x + 4)^2$",
       "fb": "Adding $4$ inside the bracket shifts the graph left.",
       "ok": false
      },
      {
       "t": "$y = (3x)^2 + 4$",
       "fb": "This is a horizontal shrink. It equals $9x^2 + 4$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 \\to 3x^2 \\to 3x^2 + 4$",
       "r": "Apply the changes in the given order."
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
         "w": "$-x^2$",
         "r": "The reflection changes the sign of the output.",
         "m": 1
        },
        {
         "w": "$g(x) = -(x - 3)^2 + 5$",
         "r": "Shift right with $x - 3$, and up with $+5$.",
         "m": 1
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
         "w": "$(3, 5)$",
         "r": "The vertex $(0,0)$ moves right $3$ and up $5$.",
         "m": 1
        },
        {
         "w": "Maximum",
         "r": "The parabola opens downward.",
         "m": 1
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
         "w": "$(8, -3)$",
         "r": "Right $2$ and up $1$.",
         "m": 1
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
         "w": "$x$ stays $6$",
         "r": "The change is outside the function.",
         "m": 1
        },
        {
         "w": "$(6, 12)$",
         "r": "$-3 \\cdot (-4) = 12$.",
         "m": 1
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
         "w": "$3x = 6$, so $x = 2$",
         "r": "The input of $f$ must still be $6$.",
         "m": 1
        },
        {
         "w": "$2(-4) - 5$",
         "r": "Multiply the output first, then subtract.",
         "m": 1
        },
        {
         "w": "$(2, -13)$",
         "r": "Combine.",
         "m": 1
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
         "w": "$2(x^2 - 6x) + 11$",
         "r": "Factor $2$ from the first two terms.",
         "m": 1
        },
        {
         "w": "$2(x - 3)^2 - 18 + 11$",
         "r": "$2 \\cdot 9 = 18$ must be subtracted.",
         "m": 1
        },
        {
         "w": "$2(x - 3)^2 - 7$",
         "r": "Simplify.",
         "m": 1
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
         "w": "Vertical stretch by a factor of $2$",
         "r": "The coefficient of the square.",
         "m": 1
        },
        {
         "w": "Shift right $3$",
         "r": "$x - 3$ inside the bracket.",
         "m": 1
        },
        {
         "w": "Shift down $7$",
         "r": "$-7$ outside. It must come after the stretch.",
         "m": 1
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
         "w": "$h(x) = f(2x)$",
         "r": "A shrink by $\\tfrac12$ replaces $x$ with $2x$.",
         "m": 1
        },
        {
         "w": "$\\left(\\tfrac32, -7\\right)$",
         "r": "Halve the $x$-coordinate and keep the $y$-coordinate.",
         "m": 1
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
     "stem": "On $0 \\le x \\le 4$ the graph of $f$ is above the graph of $g$. Which expression is the vertical distance between them?",
     "opts": [
      {
       "t": "$g(x) - f(x)$",
       "fb": "This is negative on the interval, and a distance is not negative.",
       "ok": false
      },
      {
       "t": "$f(x) + g(x)$",
       "fb": "Adding heights does not measure the gap between them.",
       "ok": false
      },
      {
       "t": "$f(4) - f(0)$",
       "fb": "This compares two points on the same graph.",
       "ok": false
      },
      {
       "t": "$f(x) - g(x)$",
       "fb": "Subtract the lower height from the upper height.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Upper $-$ lower",
       "r": "Both heights are taken at the same $x$."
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
       "ok": false
      },
      {
       "t": "$x = 3$",
       "fb": "That is half of the width $6$. Start from $x = 1$ and add $3$.",
       "ok": false
      },
      {
       "t": "$x = 7$",
       "fb": "The graphs meet there, so the distance is $0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{1 + 7}{2} = 4$",
       "r": "The axis of symmetry of the distance function."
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
       "ok": false
      },
      {
       "t": "$-4x + 10$",
       "fb": "$-x^2 - x^2 = -2x^2$, so the squares do not cancel.",
       "ok": false
      },
      {
       "t": "$-2x^2 + 4x + 10$",
       "fb": "Subtracting $-4x$ gives $+4x$.",
       "ok": true
      },
      {
       "t": "$2x^2 - 4x - 10$",
       "fb": "This is $g(x) - f(x)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$10 - x^2 - x^2 + 4x$",
       "r": "Put $g$ in brackets before you subtract."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The vertical distance between two graphs is $d(x) = -x^2 + 10x - 16$ for $2 \\le x \\le 4$. Where is it greatest?",
     "opts": [
      {
       "t": "At $x = 3$",
       "fb": "This is the middle of the domain, not the vertex.",
       "ok": false
      },
      {
       "t": "At $x = 4$",
       "fb": "The vertex is at $x = 5$, which is outside the domain. The distance is still increasing up to $x = 4$.",
       "ok": true
      },
      {
       "t": "At $x = 5$",
       "fb": "This is the vertex, but it is not in the domain $2 \\le x \\le 4$.",
       "ok": false
      },
      {
       "t": "At $x = 2$",
       "fb": "$d(2) = 0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$d(4) = 8$ and $d(3) = 5$",
       "r": "Always compare the vertex with the domain."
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-values where the graphs meet.",
       "sol": [
        {
         "w": "$x^2 - x - 6 = 0$",
         "r": "Set them equal.",
         "m": 1
        },
        {
         "w": "$x = -2$ and $x = 3$",
         "r": "Factor, or use the intersection command.",
         "m": 1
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
         "w": "$d(x) = x + 6 - x^2$",
         "r": "The line is the upper graph.",
         "m": 1
        },
        {
         "w": "Greatest at $x = 0.5$",
         "r": "Use the maximum command, or go halfway between the roots.",
         "m": 1
        },
        {
         "w": "$d(0.5) = 6.25$",
         "r": "Substitute.",
         "m": 1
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the $x$-values where the graphs meet.",
       "sol": [
        {
         "w": "$-2x^2 + 10x - 8 = 0$",
         "r": "Set $f(x) - g(x) = 0$.",
         "m": 1
        },
        {
         "w": "$x = 1$ and $x = 4$",
         "r": "Divide by $-2$ and factor.",
         "m": 1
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
         "w": "$d(x) = -2x^2 + 10x - 8$",
         "r": "$f$ is above $g$: test $x = 2$, where $f = 9$ and $g = 5$.",
         "m": 1
        },
        {
         "w": "Vertex at $x = 2.5$",
         "r": "Halfway between $1$ and $4$.",
         "m": 1
        },
        {
         "w": "$d(2.5) = 4.5$",
         "r": "Substitute.",
         "m": 1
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
     "stem": "A road follows $y = 0.1x^2$ and a cable above it follows $y = 0.02x^2 + 0.4x + 6$, where $x$ and $y$ are in meters and $0 \\le x \\le 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the vertical distance $d(x)$ from the road to the cable.",
       "sol": [
        {
         "w": "$d(x) = 0.02x^2 + 0.4x + 6 - 0.1x^2$",
         "r": "Cable minus road.",
         "m": 1
        },
        {
         "w": "$d(x) = -0.08x^2 + 0.4x + 6$",
         "r": "Combine like terms.",
         "m": 1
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
         "w": "Vertex at $x = \\dfrac{0.4}{0.16} = 2.5$",
         "r": "This is inside the domain.",
         "m": 1
        },
        {
         "w": "$d(2.5) = 6.5$ m",
         "r": "Substitute, or use the maximum command.",
         "m": 1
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
         "w": "$-0.08x^2 + 0.4x + 6 < 4$",
         "r": "Not enough space means a distance under $4$ m.",
         "m": 1
        },
        {
         "w": "$d(x) = 4$ at $x = 8.09$",
         "r": "Use the intersection command. The other solution is negative.",
         "m": 1
        },
        {
         "w": "$8.09 < x \\le 12$",
         "r": "The distance keeps decreasing after that point.",
         "m": 1
        }
       ],
       "ans": "$8.09 < x \\le 12$"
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
       "ok": false
      },
      {
       "t": "$x^2$",
       "fb": "The width is a distance along the $x$-axis: $x - (-x)$.",
       "ok": false
      },
      {
       "t": "$2x$",
       "fb": "The graph is symmetric, so the rectangle goes from $-x$ to $x$.",
       "ok": true
      },
      {
       "t": "$x$",
       "fb": "This is only the distance from the $y$-axis to the right side.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x - (-x) = 2x$",
       "r": "Right end minus left end."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which function gives the area of a rectangle with width $2x$ and height $9 - x^2$?",
     "opts": [
      {
       "t": "$A(x) = 18x - x^3$",
       "fb": "The $2x$ must multiply both terms.",
       "ok": false
      },
      {
       "t": "$A(x) = 2x + 9 - x^2$",
       "fb": "Area is a product, not a sum.",
       "ok": false
      },
      {
       "t": "$A(x) = 9x - x^3$",
       "fb": "This uses half of the width.",
       "ok": false
      },
      {
       "t": "$A(x) = 18x - 2x^3$",
       "fb": "Multiply the width by the height.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$2x(9 - x^2) = 18x - 2x^3$",
       "r": "Distribute."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For that rectangle under $y = 9 - x^2$, what values can $x$ take?",
     "opts": [
      {
       "t": "$0 < x < 3$",
       "fb": "The width and the height must both be positive.",
       "ok": true
      },
      {
       "t": "$0 < x < 9$",
       "fb": "The graph meets the $x$-axis at $x = 3$, not $x = 9$.",
       "ok": false
      },
      {
       "t": "$x > 0$",
       "fb": "For $x > 3$ the height $9 - x^2$ is negative.",
       "ok": false
      },
      {
       "t": "$-3 < x < 3$",
       "fb": "A negative $x$ would give a negative width $2x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2x > 0$ and $9 - x^2 > 0$",
       "r": "Combine both conditions."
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
       "ok": false
      },
      {
       "t": "$20.8$",
       "fb": "This is the area. The question asks for two lengths.",
       "ok": false
      },
      {
       "t": "$3.46$ by $6$",
       "fb": "Substitute $x = 1.73$ into the width and the height.",
       "ok": true
      },
      {
       "t": "$1.73$ by $6$",
       "fb": "The width is $2x$, not $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2\\sqrt3 \\approx 3.46$ and $9 - 3 = 6$",
       "r": "The product is $20.8$, which checks."
      }
     ],
     "marks": 1
    },
    {
     "id": "a1-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Under a line",
     "stem": "A rectangle has one corner at the origin, two sides along the axes, and its opposite corner $(x, y)$ on the line $y = 10 - 2x$, with $0 < x < 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write its area as a function of $x$.",
       "sol": [
        {
         "w": "$A = xy$",
         "r": "Width $x$ and height $y$.",
         "m": 1
        },
        {
         "w": "$A(x) = x(10 - 2x)$",
         "r": "Substitute the height.",
         "m": 1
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
         "w": "Vertex at $x = 2.5$",
         "r": "Halfway between the roots $0$ and $5$.",
         "m": 1
        },
        {
         "w": "$A(2.5) = 12.5$",
         "r": "Substitute.",
         "m": 1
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
     "stem": "A rectangle has its base on the $x$-axis and its two upper corners on $y = 16 - x^2$. Its right side is at $x$, where $0 < x < 4$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that its area is $A(x) = 32x - 2x^3$.",
       "sol": [
        {
         "w": "Width $2x$, height $16 - x^2$",
         "r": "The graph is symmetric about the $y$-axis.",
         "m": 1
        },
        {
         "w": "$A(x) = 2x(16 - x^2) = 32x - 2x^3$",
         "r": "Multiply.",
         "m": 1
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
         "w": "Greatest at $x = 2.309\\ldots$",
         "r": "Use the maximum command on $0 < x < 4$.",
         "m": 1
        },
        {
         "w": "Area $= 49.3$",
         "r": "Read the $y$-value.",
         "m": 1
        },
        {
         "w": "$4.62$ by $10.7$",
         "r": "Use $2x$ and $16 - x^2$ with the unrounded $x$.",
         "m": 1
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
         "w": "$A = \\tfrac12 \\cdot x \\cdot y$",
         "r": "The right angle is at $P$.",
         "m": 1
        },
        {
         "w": "$A(x) = \\tfrac12 x(8x - x^2) = 4x^2 - \\tfrac12 x^3$",
         "r": "Substitute for $y$.",
         "m": 1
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
         "w": "Greatest at $x = 5.333\\ldots$",
         "r": "Use the maximum command.",
         "m": 1
        },
        {
         "w": "Area $= 37.9$",
         "r": "Read the $y$-value of the maximum.",
         "m": 1
        },
        {
         "w": "$Q = (5.33, 14.2)$",
         "r": "$8x - x^2$ at the unrounded $x$.",
         "m": 1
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
         "w": "At $x = 4$ the height is greatest, but the area also depends on the base",
         "r": "Area is $\\tfrac12 \\cdot$ base $\\cdot$ height.",
         "m": 1
        },
        {
         "w": "Moving past $x = 4$, the base grows faster than the height falls, and $A(4) = 32 < 37.9$",
         "r": "Compare the two areas.",
         "m": 1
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
     "stem": "A farmer has $60$ m of fence for three sides of a rectangular pen. A wall is the fourth side. Each side next to the wall is $x$ m long. How long is the side opposite the wall?",
     "opts": [
      {
       "t": "$60 - x$",
       "fb": "There are two sides of length $x$.",
       "ok": false
      },
      {
       "t": "$30 - x$",
       "fb": "This is for a fence on all four sides.",
       "ok": false
      },
      {
       "t": "$\\dfrac{60}{x}$",
       "fb": "The fence length is a sum of sides, not a product.",
       "ok": false
      },
      {
       "t": "$60 - 2x$",
       "fb": "Two sides of length $x$ are taken from the $60$ m.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x + x + L = 60$",
       "r": "Solve for $L$."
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
       "ok": false
      },
      {
       "t": "The height when it was thrown",
       "fb": "$h(0) = 2$.",
       "ok": true
      },
      {
       "t": "The greatest height",
       "fb": "That is $h(2) = 22$, the value at the vertex.",
       "ok": false
      },
      {
       "t": "Its starting speed",
       "fb": "That is linked to the coefficient of $t$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$h(0) = 2$",
       "r": "Substitute $t = 0$."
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
       "ok": false
      },
      {
       "t": "The problem has no answer",
       "fb": "One of the two values fits the situation.",
       "ok": false
      },
      {
       "t": "The width is $-14$ or $9$",
       "fb": "The equation has two solutions, but the problem allows only one.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$w > 0$, so $w = 9$",
       "r": "Check each solution against the context."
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
       "ok": false
      },
      {
       "t": "$R = (10 + n)(80 - 4n)$",
       "fb": "The price goes up by $n$ and the sales go down by $4n$.",
       "ok": true
      },
      {
       "t": "$R = (10 + 4n)(80 - n)$",
       "fb": "The $4$ belongs with the sales, not the price.",
       "ok": false
      },
      {
       "t": "$R = (10 + n)(80 - n)$",
       "fb": "Each increase loses $4$ sales, not $1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Revenue $=$ price $\\times$ number sold",
       "r": "Write each one in terms of $n$."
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
         "w": "$t = 1.22$ s",
         "r": "Use the maximum command.",
         "m": 1
        },
        {
         "w": "$15.3$ m",
         "r": "The $y$-value there.",
         "m": 1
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
         "w": "$-4.9t^2 + 12t + 8 = 0$",
         "r": "The ground is $h = 0$.",
         "m": 1
        },
        {
         "w": "$t = 2.99$ s",
         "r": "Reject the negative solution.",
         "m": 1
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
         "w": "Price $12 + 0.5n$ and tickets $200 - 5n$",
         "r": "Write each quantity in terms of $n$.",
         "m": 1
        },
        {
         "w": "$R(n) = (12 + 0.5n)(200 - 5n)$",
         "r": "Multiply.",
         "m": 1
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
         "w": "Greatest at $n = 8$",
         "r": "Halfway between the zeros $n = -24$ and $n = 40$.",
         "m": 1
        },
        {
         "w": "Price $= 12 + 0.5(8) = 16$ dollars",
         "r": "Convert $n$ to a price.",
         "m": 1
        },
        {
         "w": "Revenue $= 16 \\cdot 160 = 2560$ dollars",
         "r": "Substitute into $R$.",
         "m": 1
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
     "stem": "A rectangular pool is $12$ m by $8$ m. A path of the same width $x$ m goes all the way around it. The path uses $69$ m² of tile.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $4x^2 + 40x - 69 = 0$.",
       "sol": [
        {
         "w": "$(12 + 2x)(8 + 2x) - 96 = 69$",
         "r": "Total area minus pool area.",
         "m": 1
        },
        {
         "w": "$96 + 40x + 4x^2 - 96 = 69$, so $4x^2 + 40x - 69 = 0$",
         "r": "Expand and rearrange.",
         "m": 1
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
         "w": "$x = 1.5$ or $x = -11.5$",
         "r": "Use the formula or a graph.",
         "m": 1
        },
        {
         "w": "$x = 1.5$ m",
         "r": "A width is positive.",
         "m": 1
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
         "w": "$4x^2 + 40x \\le 100$",
         "r": "The path area is at most $100$.",
         "m": 1
        },
        {
         "w": "$x \\le 2.07$",
         "r": "Solve $4x^2 + 40x - 100 = 0$ and keep the positive solution.",
         "m": 1
        },
        {
         "w": "$x = 2.0$ m",
         "r": "Round down, because $2.1$ needs more than $100$ m².",
         "m": 1
        }
       ],
       "ans": "$2.0$ m"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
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
       "ok": false
      },
      {
       "t": "Linear",
       "fb": "A linear model has constant first differences.",
       "ok": false
      },
      {
       "t": "Cubic",
       "fb": "A cubic needs constant third differences.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Constant differences at level $n$ mean degree $n$",
       "r": "Here $n = 2$."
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
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "For a step of $1$ the second difference is $2a$.",
       "ok": true
      },
      {
       "t": "$12$",
       "fb": "Divide by $2$ instead of multiplying.",
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "Dividing by $6$ is for a cubic, where the third difference is $6a$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2a = 6$",
       "r": "So $a = 3$."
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
       "ok": false
      },
      {
       "t": "A quadratic must pass through the origin",
       "fb": "The constant term can be any number.",
       "ok": false
      },
      {
       "t": "The differences should be divided by $y$",
       "fb": "Dividing outputs tests an exponential model.",
       "ok": false
      },
      {
       "t": "The $x$-values are not equally spaced",
       "fb": "Differences can be compared only when the step in $x$ is constant. Here $x = 3$ is missing.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$y = 2x^2 + 1$ fits every point",
       "r": "At $x = 3$ it gives $19$."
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
       "ok": false
      },
      {
       "t": "A quadratic model, because the second differences go up evenly",
       "fb": "They would have to be constant, and here they are not.",
       "ok": false
      },
      {
       "t": "No polynomial model",
       "fb": "The third differences are constant.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = x^3 + 1$",
       "r": "Third difference $6 = 6a$ gives $a = 1$."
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
         "w": "First differences: $1, 5, 9, 13$",
         "r": "Subtract neighboring outputs.",
         "m": 1
        },
        {
         "w": "Second differences: $4, 4, 4$, which are constant",
         "r": "Constant second differences mean quadratic.",
         "m": 1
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
         "w": "$2a = 4$, so $a = 2$",
         "r": "The $x$-step is $1$.",
         "m": 1
        },
        {
         "w": "$c = 5$",
         "r": "The output at $x = 0$.",
         "m": 1
        },
        {
         "w": "$2 + b + 5 = 6$, so $b = -1$",
         "r": "Use the point $(1, 6)$.",
         "m": 1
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
     "stem": "The first four figures in a pattern use $3$, $9$, $18$ and $30$ matchsticks. The second differences stay constant.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that these four values fit a quadratic model.",
       "sol": [
        {
         "w": "First differences: $6, 9, 12$",
         "r": "Subtract neighbors.",
         "m": 1
        },
        {
         "w": "Second differences: $3, 3$",
         "r": "They are constant.",
         "m": 1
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
         "w": "$2a = 3$, so $a = 1.5$",
         "r": "Half of the second difference.",
         "m": 1
        },
        {
         "w": "$1.5 + b + c = 3$ and $6 + 2b + c = 9$",
         "r": "Use figures $1$ and $2$.",
         "m": 1
        },
        {
         "w": "$b = 1.5$ and $c = 0$",
         "r": "Subtract the equations.",
         "m": 1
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
         "w": "$1.5n^2 + 1.5n = 360$",
         "r": "Set $L = 360$.",
         "m": 1
        },
        {
         "w": "$n = 15$",
         "r": "Reject $n = -16$.",
         "m": 1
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
         "w": "First differences: $3, 11, 31, 63, 107$",
         "r": "Subtract neighbors.",
         "m": 1
        },
        {
         "w": "Second differences: $8, 20, 32, 44$",
         "r": "Subtract again.",
         "m": 1
        },
        {
         "w": "Third differences: $12, 12, 12$",
         "r": "Constant third differences mean cubic.",
         "m": 1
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
         "w": "$6a = 12$, so $a = 2$",
         "r": "For a cubic, the third difference is $6a$.",
         "m": 1
        },
        {
         "w": "$d = -3$",
         "r": "The output at $x = 0$.",
         "m": 1
        },
        {
         "w": "$2 + b + c - 3 = 0$ and $16 + 4b + 2c - 3 = 11$",
         "r": "Use $x = 1$ and $x = 2$.",
         "m": 1
        },
        {
         "w": "$b + c = 1$ and $2b + c = -1$, so $b = -2$ and $c = 3$",
         "r": "Subtract the equations.",
         "m": 1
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
       "ok": false
      },
      {
       "t": "$\\sqrt{12}$",
       "fb": "$\\sqrt{12} = 2\\sqrt3$, which cannot be written as a fraction of integers.",
       "ok": true
      },
      {
       "t": "$-\\tfrac{22}{7}$",
       "fb": "This is a fraction of integers.",
       "ok": false
      },
      {
       "t": "$\\sqrt{16}$",
       "fb": "This is $4$, a natural number.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$12$ is not a perfect square",
       "r": "So its square root is irrational."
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
       "ok": false
      },
      {
       "t": "Every integer is a rational number",
       "fb": "Any integer $n$ can be written as $\\tfrac{n}{1}$.",
       "ok": true
      },
      {
       "t": "Every rational number is an integer",
       "fb": "$\\tfrac12$ is rational but not an integer.",
       "ok": false
      },
      {
       "t": "Some numbers are both rational and irrational",
       "fb": "Irrational means \"not rational\", so no number is both.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Natural $\\subset$ integer $\\subset$ rational $\\subset$ real",
       "r": "Each set contains the one before it."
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
       "ok": false
      },
      {
       "t": "No set, because it does not exist",
       "fb": "It is not a real number, but it is a complex number.",
       "ok": false
      },
      {
       "t": "Negative integers",
       "fb": "$(-5)^2 = 25$, so $\\sqrt{-25}$ is not $-5$.",
       "ok": false
      },
      {
       "t": "Imaginary numbers",
       "fb": "$\\sqrt{-25} = 5i$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{-25} = 5\\sqrt{-1} = 5i$",
       "r": "No real number has a negative square."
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
       "ok": false
      },
      {
       "t": "It is always irrational",
       "fb": "If $ab$ were rational, then $b = \\tfrac{ab}{a}$ would be rational too.",
       "ok": true
      },
      {
       "t": "It is always rational",
       "fb": "Try $2 \\cdot \\sqrt3 = 2\\sqrt3$.",
       "ok": false
      },
      {
       "t": "It is imaginary",
       "fb": "Both numbers are real, so their product is real.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Dividing a rational by a rational gives a rational",
       "r": "So $ab$ cannot be rational."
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
         "w": "$\\sqrt{49} = 7$",
         "r": "Simplify first.",
         "m": 1
        },
        {
         "w": "$-3$, $0$ and $\\sqrt{49}$",
         "r": "Integers have no fractional part.",
         "m": 1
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
         "w": "$\\sqrt7$",
         "r": "$7$ is not a perfect square.",
         "m": 1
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
         "w": "$2i$",
         "r": "$(2i)^2 = -4$ is negative.",
         "m": 1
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
         "w": "$-\\sqrt{36} = -6$",
         "r": "Simplify first.",
         "m": 1
        },
        {
         "w": "Integer, rational, real",
         "r": "It is negative, so it is not natural or whole.",
         "m": 1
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
         "w": "$\\sqrt{100} = 10$",
         "r": "Multiply under the root.",
         "m": 1
        },
        {
         "w": "Natural, whole, integer, rational, real",
         "r": "$10$ is a counting number.",
         "m": 1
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
         "w": "$9i^2 = -9$",
         "r": "$i^2 = -1$.",
         "m": 1
        },
        {
         "w": "Integer, rational, real",
         "r": "The square is real, even though $3i$ is imaginary.",
         "m": 1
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
         "w": "False",
         "r": "One counterexample is enough.",
         "m": 1
        },
        {
         "w": "$\\sqrt2 + (-\\sqrt2) = 0$, which is rational",
         "r": "Both numbers are irrational.",
         "m": 1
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
         "w": "True",
         "r": "Test $n = 9$ and $n = 10$.",
         "m": 1
        },
        {
         "w": "If $n$ is a perfect square, the root is natural. If not, the root is irrational",
         "r": "There is no fraction in lowest terms whose square is a whole number that is not a perfect square.",
         "m": 1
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
         "w": "Let $x = 0.3636\\ldots$, so $100x = 36.3636\\ldots$",
         "r": "Move the repeating block past the point.",
         "m": 1
        },
        {
         "w": "$99x = 36$",
         "r": "Subtract, so the repeating parts cancel.",
         "m": 1
        },
        {
         "w": "$x = \\tfrac{36}{99} = \\tfrac{4}{11}$",
         "r": "A fraction of integers is rational.",
         "m": 1
        }
       ],
       "ans": "$0.\\overline{36} = \\tfrac{4}{11}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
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
       "ok": false
      },
      {
       "t": "$-4$",
       "fb": "The imaginary part is the real number that multiplies $i$.",
       "ok": true
      },
      {
       "t": "$-4i$",
       "fb": "The imaginary part does not include $i$.",
       "ok": false
      },
      {
       "t": "$7$",
       "fb": "This is the real part.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$z = a + bi$ with $b = -4$",
       "r": "Compare it with standard form."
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
       "ok": false
      },
      {
       "t": "$13 + 12i$",
       "fb": "$4i^2$ is $-4$, not $+4$.",
       "ok": false
      },
      {
       "t": "$5 + 12i$",
       "fb": "$9 + 12i + 4i^2 = 9 + 12i - 4$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "The two middle terms are equal, so they add to $12i$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$9 + 6i + 6i + 4i^2$",
       "r": "Replace $i^2$ with $-1$."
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
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "This is $i^{24}$.",
       "ok": false
      },
      {
       "t": "$-i$",
       "fb": "The powers repeat every $4$, and $23 = 4 \\cdot 5 + 3$, so $i^{23} = i^3$.",
       "ok": true
      },
      {
       "t": "$-1$",
       "fb": "This is $i^{22}$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$i^{23} = (i^4)^5 \\cdot i^3 = -i$",
       "r": "Divide the exponent by $4$ and use the remainder."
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
       "ok": false
      },
      {
       "t": "$a = 3$, $b = 5$",
       "fb": "$b - 1 = 6$ gives $b = 7$.",
       "ok": false
      },
      {
       "t": "$a = 7$, $b = 5$",
       "fb": "Undo the $+2$ by subtracting and the $-1$ by adding.",
       "ok": false
      },
      {
       "t": "$a = 3$, $b = 7$",
       "fb": "The real parts match, and the imaginary parts match.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$a + 2 = 5$ and $b - 1 = 6$",
       "r": "Equal complex numbers have equal parts."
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
         "w": "$3 + 2i$",
         "r": "Add the real parts, then the imaginary parts.",
         "m": 1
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
         "w": "$8 - 6i + 1 - 5i$",
         "r": "Subtract both parts of $w$.",
         "m": 1
        },
        {
         "w": "$9 - 11i$",
         "r": "Combine.",
         "m": 1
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
         "w": "$-4 + 20i + 3i - 15i^2$",
         "r": "Four products.",
         "m": 1
        },
        {
         "w": "$11 + 23i$",
         "r": "$-15i^2 = 15$.",
         "m": 1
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
         "w": "$(2 - i)^2 = 4 - 4i + i^2 = 3 - 4i$",
         "r": "Square first.",
         "m": 1
        },
        {
         "w": "$(3 - 4i)(2 - i) = 6 - 3i - 8i + 4i^2$",
         "r": "Multiply by the last factor.",
         "m": 1
        },
        {
         "w": "$2 - 11i$",
         "r": "$4i^2 = -4$.",
         "m": 1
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
         "w": "$-1 - i + 1 + i$",
         "r": "Use the remainders $2, 3, 0, 1$.",
         "m": 1
        },
        {
         "w": "$0$",
         "r": "Any four powers in a row add to $0$.",
         "m": 1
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
         "w": "$2a - ai + 6i - 3i^2 = (2a + 3) + (6 - a)i$",
         "r": "Expand and group the parts.",
         "m": 1
        },
        {
         "w": "$2a + 3 = 13$, so $a = 5$",
         "r": "Match the real parts.",
         "m": 1
        },
        {
         "w": "$b = 6 - 5 = 1$",
         "r": "Match the imaginary parts.",
         "m": 1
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
         "w": "$a^2 - b^2 = -5$ and $2ab = 12$",
         "r": "Match the parts of $a^2 + 2abi - b^2$.",
         "m": 1
        },
        {
         "w": "$b = \\tfrac6a$, so $a^2 - \\tfrac{36}{a^2} = -5$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$a^4 + 5a^2 - 36 = 0$, so $(a^2 + 9)(a^2 - 4) = 0$",
         "r": "Multiply by $a^2$ and factor.",
         "m": 1
        },
        {
         "w": "$a = \\pm2$ and $b = \\pm3$, giving $\\pm(2 + 3i)$",
         "r": "$a$ is real, so $a^2 = 4$. The signs match because $ab = 6$.",
         "m": 1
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
       "ok": false
      },
      {
       "t": "$3 + 8i$",
       "fb": "This changes the wrong part.",
       "ok": false
      },
      {
       "t": "$3 - 8i$",
       "fb": "The real part keeps its sign.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$a + bi \\to a - bi$",
       "r": "Change the sign of $b$ only."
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
       "ok": false
      },
      {
       "t": "$-7$",
       "fb": "The modulus is a distance from $0$, so it is not negative.",
       "ok": false
      },
      {
       "t": "$13$",
       "fb": "$\\sqrt{5^2 + 12^2} = \\sqrt{169}$.",
       "ok": true
      },
      {
       "t": "$\\sqrt{-119}$",
       "fb": "Square the number $-12$, not $-12i$. The parts are added.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$|a + bi| = \\sqrt{a^2 + b^2}$",
       "r": "It is the distance from $0$ in the complex plane."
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
       "ok": false
      },
      {
       "t": "$2 - 3i$",
       "fb": "$(2 - 3i)^2$ still contains $i$.",
       "ok": false
      },
      {
       "t": "$2 + 3i$",
       "fb": "The conjugate of the denominator makes the denominator real.",
       "ok": true
      },
      {
       "t": "$3i$",
       "fb": "This leaves $i$ in the denominator.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(2 - 3i)(2 + 3i) = 4 + 9 = 13$",
       "r": "A real denominator."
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
       "ok": false
      },
      {
       "t": "$z$ is a multiple of $i$",
       "fb": "For those, $\\overline{z} = -z$.",
       "ok": false
      },
      {
       "t": "$z$ is $0$",
       "fb": "Any real number works, for example $z = 7$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b = -b$, so $b = 0$",
       "r": "Compare the imaginary parts."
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
         "w": "$6 + 2i$",
         "r": "Change the sign of the imaginary part.",
         "m": 1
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
         "w": "$36 - 4i^2$",
         "r": "A sum times a difference.",
         "m": 1
        },
        {
         "w": "$40$",
         "r": "$-4i^2 = 4$.",
         "m": 1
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
         "w": "$\\sqrt{36 + 4} = \\sqrt{40}$",
         "r": "This is the square root of part (b).",
         "m": 1
        },
        {
         "w": "$2\\sqrt{10}$",
         "r": "$40 = 4 \\cdot 10$.",
         "m": 1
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
         "w": "$\\dfrac{(7 + 4i)(1 - 2i)}{(1 + 2i)(1 - 2i)}$",
         "r": "Multiply by the conjugate of the denominator.",
         "m": 1
        },
        {
         "w": "$\\dfrac{7 - 14i + 4i + 8}{5}$",
         "r": "$-8i^2 = 8$, and $1 + 4 = 5$.",
         "m": 1
        },
        {
         "w": "$3 - 2i$",
         "r": "Divide both parts by $5$.",
         "m": 1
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
         "w": "$\\dfrac{5(3 + i)}{10} = \\dfrac{3 + i}{2}$",
         "r": "Multiply by the conjugate.",
         "m": 1
        },
        {
         "w": "$\\dfrac{3 + i}{2} + \\dfrac{i}{2}$",
         "r": "Both fractions have denominator $2$.",
         "m": 1
        },
        {
         "w": "$\\tfrac32 + i$",
         "r": "Combine.",
         "m": 1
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
         "w": "$(1 + i)z - z = 6 - 2i$",
         "r": "Collect the terms in $z$.",
         "m": 1
        },
        {
         "w": "$iz = 6 - 2i$",
         "r": "$1 + i - 1 = i$.",
         "m": 1
        },
        {
         "w": "$z = \\dfrac{6 - 2i}{i} \\cdot \\dfrac{-i}{-i} = \\dfrac{-6i + 2i^2}{1}$",
         "r": "Multiply by the conjugate of $i$.",
         "m": 1
        },
        {
         "w": "$z = -2 - 6i$",
         "r": "$2i^2 = -2$.",
         "m": 1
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
         "w": "$(a + bi) + 2(a - bi) = 3a - bi$",
         "r": "Write both in terms of $a$ and $b$.",
         "m": 1
        },
        {
         "w": "$3a = 9$ and $-b = 4$",
         "r": "Match the parts.",
         "m": 1
        },
        {
         "w": "$z = 3 - 4i$",
         "r": "Solve.",
         "m": 1
        },
        {
         "w": "$|z| = \\sqrt{9 + 16} = 5$",
         "r": "Use the modulus formula.",
         "m": 1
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
       "ok": false
      },
      {
       "t": "Its discriminant is $-36$",
       "fb": "$4 - 40 = -36$ is negative.",
       "ok": true
      },
      {
       "t": "It does not factor with integers",
       "fb": "$x^2 + 2x - 5 = 0$ does not either, and its roots are real.",
       "ok": false
      },
      {
       "t": "Its discriminant is $44$",
       "fb": "$4ac = 40$ is subtracted, not added.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b^2 - 4ac = 4 - 40 < 0$",
       "r": "A negative number is under the root."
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
       "ok": false
      },
      {
       "t": "$x = \\pm 7i$",
       "fb": "$x^2 = -49$, and $\\sqrt{-49} = 7i$.",
       "ok": true
      },
      {
       "t": "$x = 7i$ only",
       "fb": "$(-7i)^2$ is also $-49$.",
       "ok": false
      },
      {
       "t": "$x = \\pm 7$",
       "fb": "$(\\pm7)^2 = 49$, so $x^2 + 49$ would be $98$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = \\pm\\sqrt{-49}$",
       "r": "Take both square roots."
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
       "ok": false
      },
      {
       "t": "$4 - 3i$ again",
       "fb": "A repeated root happens only when the discriminant is $0$, and then the root is real.",
       "ok": false
      },
      {
       "t": "$-4 + 3i$",
       "fb": "Only the sign of the imaginary part changes.",
       "ok": false
      },
      {
       "t": "$4 + 3i$",
       "fb": "The $\\pm$ in the formula produces a conjugate pair.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x = \\dfrac{-b \\pm \\sqrt{D}}{2a}$ with $D < 0$",
       "r": "The two roots differ only in the sign of the imaginary part."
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
       "ok": false
      },
      {
       "t": "Factor it as $(x^2 + 9)(x^2 - 4) = 0$",
       "fb": "It is a quadratic in $x^2$.",
       "ok": true
      },
      {
       "t": "Take the fourth root of both sides",
       "fb": "The left side has several terms.",
       "ok": false
      },
      {
       "t": "Divide by $x^2$",
       "fb": "This leaves $x^2$ in a denominator.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Let $u = x^2$: $u^2 + 5u - 36 = 0$",
       "r": "Then $x = \\pm 3i$ or $x = \\pm 2$."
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
         "w": "$x^2 = -16$",
         "r": "Isolate the square.",
         "m": 1
        },
        {
         "w": "$x = \\pm 4i$",
         "r": "$\\sqrt{-16} = 4i$.",
         "m": 1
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
         "w": "$x = \\dfrac{6 \\pm \\sqrt{36 - 52}}{2}$",
         "r": "Use the formula.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{6 \\pm 4i}{2}$",
         "r": "$\\sqrt{-16} = 4i$.",
         "m": 1
        },
        {
         "w": "$x = 3 \\pm 2i$",
         "r": "Divide both terms by $2$.",
         "m": 1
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
         "w": "$x = \\dfrac{-4 \\pm \\sqrt{16 - 56}}{4}$",
         "r": "Use the formula.",
         "m": 1
        },
        {
         "w": "$\\sqrt{-40} = 2i\\sqrt{10}$",
         "r": "Take out $i$, then the factor $4$.",
         "m": 1
        },
        {
         "w": "$x = \\dfrac{-4 \\pm 2i\\sqrt{10}}{4}$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$x = -1 \\pm \\tfrac{\\sqrt{10}}{2}i$",
         "r": "Divide both terms by $4$.",
         "m": 1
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
         "w": "There are no $x$-intercepts",
         "r": "The roots are not real.",
         "m": 1
        },
        {
         "w": "The graph is entirely above the $x$-axis",
         "r": "It opens upward.",
         "m": 1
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
         "w": "$u^2 + 3u - 10 = 0$ with $u = x^2$",
         "r": "It is a quadratic in $x^2$.",
         "m": 1
        },
        {
         "w": "$(u + 5)(u - 2) = 0$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "$x^2 = 2$ gives $x = \\pm\\sqrt2$",
         "r": "Two real solutions.",
         "m": 1
        },
        {
         "w": "$x^2 = -5$ gives $x = \\pm i\\sqrt5$",
         "r": "Two imaginary solutions.",
         "m": 1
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
         "w": "$x - 1$ takes the values from part (a)",
         "r": "The equation is the same with $x$ replaced by $x - 1$.",
         "m": 1
        },
        {
         "w": "$x = 1 \\pm \\sqrt2$",
         "r": "Add $1$ to the real values.",
         "m": 1
        },
        {
         "w": "$x = 1 \\pm i\\sqrt5$",
         "r": "Add $1$ to the imaginary values.",
         "m": 1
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
       "ok": false
      },
      {
       "t": "$\\big(x - (2 + 5i)\\big)\\big(x - (-2 - 5i)\\big)$",
       "fb": "$-2 - 5i$ is the opposite, not the conjugate.",
       "ok": false
      },
      {
       "t": "$\\big(x + (2 + 5i)\\big)\\big(x + (2 - 5i)\\big)$",
       "fb": "A root $r$ gives the factor $x - r$.",
       "ok": false
      },
      {
       "t": "$\\big(x - (2 + 5i)\\big)\\big(x - (2 - 5i)\\big)$",
       "fb": "The conjugate must also be a root.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 4x + 29$",
       "r": "The product has real coefficients."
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
       "ok": false
      },
      {
       "t": "Sum $3$, product $12$",
       "fb": "Add and multiply the two complete roots.",
       "ok": false
      },
      {
       "t": "Sum $8i$, product $25$",
       "fb": "Adding conjugates cancels the imaginary parts.",
       "ok": false
      },
      {
       "t": "Sum $6$, product $25$",
       "fb": "The imaginary parts cancel in the sum, and $9 + 16 = 25$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x^2 - (\\text{sum})x + \\text{product} = x^2 - 6x + 25$",
       "r": "This is a quick way to the equation."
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
       "ok": false
      },
      {
       "t": "$-1$",
       "fb": "The axis of symmetry is the real part of the roots.",
       "ok": true
      },
      {
       "t": "$1$",
       "fb": "Keep the sign of the real part.",
       "ok": false
      },
      {
       "t": "It has no vertex, because the roots are imaginary",
       "fb": "Every parabola has a vertex.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = -\\tfrac{b}{2a}$",
       "r": "In $\\tfrac{-b \\pm \\sqrt{D}}{2a}$ this is the real part."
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
       "ok": false
      },
      {
       "t": "To add $10$ to get the right output at $x = 1$",
       "fb": "This would change the roots.",
       "ok": false
      },
      {
       "t": "To add a middle term",
       "fb": "The roots add to $0$, so there is no $x$-term.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = 2(x^2 + 9)$",
       "r": "It has the same roots and passes through $(1, 20)$."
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
         "w": "$1 - 3i$",
         "r": "The conjugate.",
         "m": 1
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
         "w": "Sum of the roots: $2$",
         "r": "The imaginary parts cancel.",
         "m": 1
        },
        {
         "w": "Product: $1 + 9 = 10$",
         "r": "$(1 + 3i)(1 - 3i)$.",
         "m": 1
        },
        {
         "w": "$x^2 - 2x + 10$",
         "r": "Use $x^2 - (\\text{sum})x + \\text{product}$.",
         "m": 1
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
         "w": "The other root is $-2 - i$",
         "r": "Real coefficients give conjugate roots.",
         "m": 1
        },
        {
         "w": "Sum $-4$ and product $4 + 1 = 5$",
         "r": "Combine the roots.",
         "m": 1
        },
        {
         "w": "$y = a(x^2 + 4x + 5)$",
         "r": "Keep $a$, because it is unknown.",
         "m": 1
        },
        {
         "w": "$5a = 15$, so $a = 3$",
         "r": "Substitute $(0, 15)$.",
         "m": 1
        },
        {
         "w": "$y = 3x^2 + 12x + 15$",
         "r": "Expand.",
         "m": 1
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
         "w": "$y = a(x - 3)^2 + 8$",
         "r": "Use the vertex.",
         "m": 1
        },
        {
         "w": "$a(2i)^2 + 8 = 0$",
         "r": "Substitute $x = 3 + 2i$ and $y = 0$.",
         "m": 1
        },
        {
         "w": "$-4a + 8 = 0$, so $y = 2(x - 3)^2 + 8$",
         "r": "Solve for $a$.",
         "m": 1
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
         "w": "The new equation is $y = -2(x - 3)^2 - 8$",
         "r": "Change the sign of every output.",
         "m": 1
        },
        {
         "w": "The roots do not change, because $-f(x) = 0$ exactly when $f(x) = 0$",
         "r": "Compare the two equations.",
         "m": 1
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
         "w": "Shift down $8$",
         "r": "The vertex moves to $(3, 0)$.",
         "m": 1
        },
        {
         "w": "One repeated real root, $x = 3$",
         "r": "$2(x - 3)^2 = 0$.",
         "m": 1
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
   "id": "a1-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A calculator shows that $y = f(x)$ and $y = 5$ meet at $x = -1.2$ and $x = 4.7$. What do these values solve?",
   "opts": [
    {
     "t": "$f(x) > 5$",
     "fb": "The meeting points give equality only.",
     "ok": false
    },
    {
     "t": "$f(x) = 5$",
     "fb": "At a meeting point both graphs have the same output.",
     "ok": true
    },
    {
     "t": "$f(x) = 0$",
     "fb": "That needs the graph of $f$ to meet the $x$-axis.",
     "ok": false
    },
    {
     "t": "$f(5) = x$",
     "fb": "The $5$ is an output here, not an input.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$f(-1.2) = 5$ and $f(4.7) = 5$",
     "r": "Read an intersection as an equation."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": true
  },
  {
   "id": "a1-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the complete solution of $x(x - 3) = 2(x - 3)$?",
   "opts": [
    {
     "t": "$x = 0$ or $x = 3$",
     "fb": "The right side is not $0$.",
     "ok": false
    },
    {
     "t": "$x = -3$ or $x = -2$",
     "fb": "$x - 3 = 0$ gives $x = 3$.",
     "ok": false
    },
    {
     "t": "$x = 3$ or $x = 2$",
     "fb": "Move everything to one side: $(x - 3)(x - 2) = 0$.",
     "ok": true
    },
    {
     "t": "$x = 2$",
     "fb": "Dividing by $x - 3$ loses the solution $x = 3$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(x - 3)(x - 2) = 0$",
     "r": "Factor out $x - 3$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a1-s-m3",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which inequality has the solution $x \\le -1$ or $x \\ge 6$?",
   "opts": [
    {
     "t": "$x^2 - 5x - 6 \\le 0$",
     "fb": "This gives the values between the roots.",
     "ok": false
    },
    {
     "t": "$x^2 - 5x - 6 \\ge 0$",
     "fb": "$(x + 1)(x - 6)$ is positive or zero outside the roots.",
     "ok": true
    },
    {
     "t": "$x^2 + 5x - 6 \\ge 0$",
     "fb": "This has the roots $-6$ and $1$.",
     "ok": false
    },
    {
     "t": "$-x^2 + 5x + 6 \\ge 0$",
     "fb": "A negative leading coefficient makes this true between the roots.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(x + 1)(x - 6) \\ge 0$",
     "r": "Work backward from the roots."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a1-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "The graph of $y = x^2$ has been transformed. The new parabola has the vertex $(2, -3)$ and passes through $(3, -7)$. What is its equation?",
   "opts": [
    {
     "t": "$y = -7(x - 2)^2 - 3$",
     "fb": "At $x = 3$ this gives $-10$.",
     "ok": false
    },
    {
     "t": "$y = 4(x - 2)^2 - 3$",
     "fb": "The graph goes down from the vertex, so $a$ is negative.",
     "ok": false
    },
    {
     "t": "$y = -4(x - 2)^2 - 3$",
     "fb": "Moving $1$ from the vertex changes the height by $a = -4$.",
     "ok": true
    },
    {
     "t": "$y = -4(x + 2)^2 - 3$",
     "fb": "The vertex would be at $x = -2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$a(3 - 2)^2 - 3 = -7$",
     "r": "Solve for $a$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a1-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A quadratic is $f(x) = (x - 5)^2 + m$. For which $m$ does $f(x) = 0$ have two real solutions?",
   "opts": [
    {
     "t": "$m > 0$",
     "fb": "Then the graph stays above the axis.",
     "ok": false
    },
    {
     "t": "$m < 5$",
     "fb": "Compare the height of the vertex with $0$, not with $5$.",
     "ok": false
    },
    {
     "t": "$m < 0$",
     "fb": "The vertex $(5, m)$ must be below the $x$-axis.",
     "ok": true
    },
    {
     "t": "$m = 0$",
     "fb": "Then there is one repeated solution.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(x - 5)^2 = -m$",
     "r": "This needs $-m > 0$."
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
   "id": "a1-s-m6",
   "type": "mcq",
   "kind": "Definition",
   "stem": "The solutions of $ax^2 + bx + c = 0$ are $\\dfrac{-3 \\pm \\sqrt{-20}}{4}$. Which form is correct?",
   "opts": [
    {
     "t": "$-\\tfrac34 \\pm \\tfrac{\\sqrt{20}}{4}$",
     "fb": "The minus sign under the root cannot be dropped.",
     "ok": false
    },
    {
     "t": "$-\\tfrac34 \\pm 5i$",
     "fb": "$\\sqrt{20}$ is $2\\sqrt5$, not $20$.",
     "ok": false
    },
    {
     "t": "$-3 \\pm \\tfrac{\\sqrt5}{2}i$",
     "fb": "The $-3$ is divided by $4$ too.",
     "ok": false
    },
    {
     "t": "$-\\tfrac34 \\pm \\tfrac{\\sqrt5}{2}i$",
     "fb": "$\\sqrt{-20} = 2i\\sqrt5$, then divide by $4$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{-3 \\pm 2i\\sqrt5}{4}$",
     "r": "Split the fraction."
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
   "id": "a1-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A table has $x = 0, 2, 4, 6$ and constant second differences of $8$. What is the coefficient of $x^2$?",
   "opts": [
    {
     "t": "$8$",
     "fb": "This is the second difference itself.",
     "ok": false
    },
    {
     "t": "$1$",
     "fb": "For a step of $h$, the second difference is $2ah^2$. Here $8a = 8$.",
     "ok": true
    },
    {
     "t": "$2$",
     "fb": "Dividing by the step once is not enough. Use $h^2 = 4$.",
     "ok": false
    },
    {
     "t": "$4$",
     "fb": "$2a = 8$ is true only for a step of $1$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2a(2)^2 = 8$",
     "r": "Check with $y = x^2$: $0, 4, 16, 36$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a1-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$z$ is an imaginary number of the form $bi$, where $b$ is a nonzero integer. What kind of number is $z^2$?",
   "opts": [
    {
     "t": "Irrational",
     "fb": "$b^2$ is an integer.",
     "ok": false
    },
    {
     "t": "Imaginary",
     "fb": "The square of $i$ is real.",
     "ok": false
    },
    {
     "t": "A negative integer",
     "fb": "$(bi)^2 = -b^2$.",
     "ok": true
    },
    {
     "t": "A positive integer",
     "fb": "$i^2 = -1$ makes it negative.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$z^2 = b^2 i^2 = -b^2$",
     "r": "$b^2$ is a positive integer."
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
   "id": "a1-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is always true for a complex number $z = a + bi$ with $a$ and $b$ real?",
   "opts": [
    {
     "t": "$z\\,\\overline{z} = |z|^2$",
     "fb": "Both sides equal $a^2 + b^2$.",
     "ok": true
    },
    {
     "t": "$|z| = a + b$",
     "fb": "The modulus is $\\sqrt{a^2 + b^2}$.",
     "ok": false
    },
    {
     "t": "$z\\,\\overline{z} = z^2$",
     "fb": "This is true only for real $z$.",
     "ok": false
    },
    {
     "t": "$z + \\overline{z} = 0$",
     "fb": "The sum is $2a$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(a + bi)(a - bi) = a^2 + b^2$",
     "r": "A sum times a difference."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "a1-s-m10",
   "type": "mcq",
   "kind": "First step",
   "stem": "You want the greatest value of a quadratic $A(x)$ on a domain $p \\le x \\le q$. What must you check after finding the vertex?",
   "opts": [
    {
     "t": "Nothing, because the vertex always gives the greatest value",
     "fb": "This is false for an upward parabola, or when the vertex is outside the domain.",
     "ok": false
    },
    {
     "t": "Whether the vertex is inside the domain",
     "fb": "If it is outside, the greatest value is at an endpoint.",
     "ok": true
    },
    {
     "t": "Whether the roots are integers",
     "fb": "Roots do not have to be integers.",
     "ok": false
    },
    {
     "t": "Whether $A(0)$ is positive",
     "fb": "This does not affect where the greatest value is.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Compare $A(p)$, $A(q)$ and the vertex",
     "r": "Keep only points inside the domain."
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
   "id": "a1-s-f1",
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
       "w": "$x = -1.44$",
       "r": "First root.",
       "m": 1
      },
      {
       "w": "$x = 5.19$",
       "r": "Second root.",
       "m": 1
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
       "w": "Graph $y = 2x - 7$ and use the intersection command",
       "r": "$f(x) = 2x - 7$ where the graphs meet.",
       "m": 1
      },
      {
       "w": "$x = 1.35$ or $x = 7.40$",
       "r": "Read the $x$-coordinates.",
       "m": 1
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
   "id": "a1-s-f2",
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
       "w": "$10x^2 + 15x - 4x - 6 = 0$",
       "r": "$15 \\cdot (-4) = -60$ and $15 - 4 = 11$.",
       "m": 1
      },
      {
       "w": "$(2x + 3)(5x - 2) = 0$",
       "r": "Factor by grouping.",
       "m": 1
      },
      {
       "w": "$x = -\\tfrac32$ or $x = \\tfrac25$",
       "r": "Solve each factor.",
       "m": 1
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
       "w": "$(x + 4)(x + 4 - 3) = 0$",
       "r": "Move all terms to one side and factor out $x + 4$.",
       "m": 1
      },
      {
       "w": "$x = -4$ or $x = -1$",
       "r": "Solve each factor.",
       "m": 1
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
   "id": "a1-s-f3",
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
       "w": "$4(x^2 - 6x) + 41$",
       "r": "Factor $4$ from the first two terms.",
       "m": 1
      },
      {
       "w": "$4(x - 3)^2 - 36 + 41$",
       "r": "$4 \\cdot 9 = 36$.",
       "m": 1
      },
      {
       "w": "$4(x - 3)^2 + 5$",
       "r": "Simplify.",
       "m": 1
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
       "w": "$f(x)$ is least at $5$",
       "r": "The fraction is greatest when its positive denominator is least.",
       "m": 1
      },
      {
       "w": "$\\dfrac{10}{5} = 2$",
       "r": "It happens at $x = 3$.",
       "m": 1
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
   "id": "a1-s-f4",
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
       "w": "$3x = (x + 4)(x - 1)$",
       "r": "Cross multiply.",
       "m": 1
      },
      {
       "w": "$x^2 - 4 = 0$",
       "r": "$x^2 + 3x - 4 - 3x = 0$.",
       "m": 1
      },
      {
       "w": "$x = \\pm 2$",
       "r": "Take both square roots.",
       "m": 1
      },
      {
       "w": "Neither value is $1$, so both are valid",
       "r": "Check the denominator.",
       "m": 1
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
   "id": "a1-s-f5",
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
       "w": "$10 + 3x - x^2 \\ge 0$",
       "r": "The condition for a real square root.",
       "m": 1
      },
      {
       "w": "$x^2 - 3x - 10 \\le 0$",
       "r": "Multiply by $-1$ and reverse the inequality.",
       "m": 1
      },
      {
       "w": "$(x - 5)(x + 2) \\le 0$",
       "r": "Factor.",
       "m": 1
      },
      {
       "w": "$-2 \\le x \\le 5$",
       "r": "Between the roots.",
       "m": 1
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
   "id": "a1-s-f6",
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
       "w": "The discriminant must be negative",
       "r": "An upward parabola with no roots is always positive.",
       "m": 1
      },
      {
       "w": "$4k^2 - 4(5k + 6) < 0$",
       "r": "Substitute.",
       "m": 1
      },
      {
       "w": "$k^2 - 5k - 6 < 0$, so $(k - 6)(k + 1) < 0$",
       "r": "Divide by $4$ and factor.",
       "m": 1
      },
      {
       "w": "$-1 < k < 6$",
       "r": "Between the roots.",
       "m": 1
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
   "id": "a1-s-f7",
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
       "w": "Shift left $1$",
       "r": "$x + 1$ inside the function.",
       "m": 1
      },
      {
       "w": "Reflect in the $x$-axis",
       "r": "The minus sign is outside.",
       "m": 1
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
       "w": "Vertex $(0, -4)$ moves to $(-1, 4)$",
       "r": "Left $1$, then change the sign of the output.",
       "m": 1
      },
      {
       "w": "The intercepts $x = \\pm2$ move left $1$",
       "r": "Points on the $x$-axis do not move in the reflection.",
       "m": 1
      },
      {
       "w": "$x = -3$ and $x = 1$",
       "r": "Subtract $1$ from each.",
       "m": 1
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
   "id": "a1-s-f8",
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
       "w": "$d(x) = 5 - x^2 - (x^2 - 6x + 5)$",
       "r": "Upper minus lower: at $x = 1$ the heights are $4$ and $0$.",
       "m": 1
      },
      {
       "w": "$d(x) = -2x^2 + 6x$",
       "r": "Simplify.",
       "m": 1
      },
      {
       "w": "Vertex at $x = 1.5$",
       "r": "Halfway between the roots $0$ and $3$.",
       "m": 1
      },
      {
       "w": "$d(1.5) = 4.5$",
       "r": "Substitute.",
       "m": 1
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
   "id": "a1-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Largest rectangle",
   "stem": "A rectangle has its base on the $x$-axis and its two upper corners on $y = 6 - 0.5x^2$.",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find the greatest possible area.",
     "sol": [
      {
       "w": "$A(x) = 2x(6 - 0.5x^2)$",
       "r": "Width $2x$, height $6 - 0.5x^2$.",
       "m": 1
      },
      {
       "w": "$A(x) = 12x - x^3$",
       "r": "Expand.",
       "m": 1
      },
      {
       "w": "Greatest at $x = 2$",
       "r": "Use the maximum command for $0 < x < \\sqrt{12}$.",
       "m": 1
      },
      {
       "w": "$A(2) = 16$",
       "r": "Substitute.",
       "m": 1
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
   "id": "a1-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Two trains",
   "stem": "Two trains leave the same station at the same time. One travels north at $x$ km/h, and the other travels east $20$ km/h faster. After $2$ hours they are $200$ km apart.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that $x^2 + 20x - 4800 = 0$.",
     "sol": [
      {
       "w": "Distances $2x$ and $2(x + 20)$",
       "r": "Distance is speed times time.",
       "m": 1
      },
      {
       "w": "$4x^2 + 4(x + 20)^2 = 40000$",
       "r": "Use the Pythagorean theorem.",
       "m": 1
      },
      {
       "w": "$2x^2 + 40x + 400 = 10000$, so $x^2 + 20x - 4800 = 0$",
       "r": "Divide by $4$, expand, then divide by $2$.",
       "m": 1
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
       "w": "$x = 60$ or $x = -80$",
       "r": "$(x - 60)(x + 80) = 0$.",
       "m": 1
      },
      {
       "w": "$60$ km/h and $80$ km/h",
       "r": "A speed is positive.",
       "m": 1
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
   "id": "a1-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Handshakes",
   "stem": "In a group, each person shakes hands once with every other person. For $1, 2, 3, 4, 5$ people there are $0, 1, 3, 6, 10$ handshakes.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Use differences to explain why the model is quadratic.",
     "sol": [
      {
       "w": "First differences: $1, 2, 3, 4$",
       "r": "Subtract neighbors.",
       "m": 1
      },
      {
       "w": "Second differences: $1, 1, 1$",
       "r": "They are constant.",
       "m": 1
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
       "w": "$2a = 1$, so $a = 0.5$",
       "r": "Half of the second difference.",
       "m": 1
      },
      {
       "w": "$0.5 + b + c = 0$ and $2 + 2b + c = 1$",
       "r": "Use $n = 1$ and $n = 2$.",
       "m": 1
      },
      {
       "w": "$b = -0.5$, $c = 0$",
       "r": "Subtract the equations.",
       "m": 1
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
   "id": "a1-s-f12",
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
       "w": "$\\tfrac23$, so rational",
       "r": "Take the root of the top and the bottom.",
       "m": 1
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
       "w": "$3\\sqrt2$, so irrational",
       "r": "$18$ is not a perfect square.",
       "m": 1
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
       "w": "$-1 - 2 = -3$, so integer",
       "r": "$i^6 = i^2 = -1$.",
       "m": 1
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
   "id": "a1-s-f13",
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
       "w": "$4 - 2i + 4ki - 2ki^2$",
       "r": "Four products.",
       "m": 1
      },
      {
       "w": "$-2ki^2 = 2k$",
       "r": "$i^2 = -1$.",
       "m": 1
      },
      {
       "w": "$(4 + 2k) + (4k - 2)i$",
       "r": "Group the parts.",
       "m": 1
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
       "w": "$4k - 2 = 0$, so $k = \\tfrac12$",
       "r": "The imaginary part must be $0$.",
       "m": 1
      },
      {
       "w": "$zw = 5$",
       "r": "$4 + 2 \\cdot \\tfrac12$.",
       "m": 1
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
   "id": "a1-s-f14",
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
       "w": "$\\dfrac{10(3 + 4i)}{25}$",
       "r": "Multiply by the conjugate: $9 + 16 = 25$.",
       "m": 1
      },
      {
       "w": "$\\dfrac{30 + 40i}{25}$",
       "r": "Expand.",
       "m": 1
      },
      {
       "w": "$\\tfrac65 + \\tfrac85 i$",
       "r": "Divide both parts.",
       "m": 1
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
       "w": "$\\sqrt{\\tfrac{36}{25} + \\tfrac{64}{25}}$",
       "r": "Use the modulus formula.",
       "m": 1
      },
      {
       "w": "$\\sqrt4 = 2$",
       "r": "This is also $\\tfrac{10}{|3 - 4i|} = \\tfrac{10}{5}$.",
       "m": 1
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
   "id": "a1-s-f15",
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
       "w": "$x = \\dfrac{2 \\pm \\sqrt{4 - 20}}{10}$",
       "r": "Use the formula.",
       "m": 1
      },
      {
       "w": "$\\sqrt{-16} = 4i$",
       "r": "Take out $i$.",
       "m": 1
      },
      {
       "w": "$x = \\dfrac{2 \\pm 4i}{10}$",
       "r": "Substitute.",
       "m": 1
      },
      {
       "w": "$x = \\tfrac15 \\pm \\tfrac25 i$",
       "r": "Divide both parts.",
       "m": 1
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
   "id": "a1-s-f16",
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
       "w": "$y = a(x^2 - 10x + 29)$",
       "r": "Sum $10$ and product $25 + 4 = 29$.",
       "m": 1
      },
      {
       "w": "$a(9 - 30 + 29) = -16$",
       "r": "Substitute the point.",
       "m": 1
      },
      {
       "w": "$8a = -16$, so $a = -2$",
       "r": "Solve.",
       "m": 1
      },
      {
       "w": "$y = -2x^2 + 20x - 58$",
       "r": "Expand.",
       "m": 1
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
   "id": "a1-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A bridge arch",
   "stem": "The arch of a bridge is modeled by $y = -0.05(x - 20)^2 + 20$, where $x$ and $y$ are in meters and the road is at $y = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe how $y = -0.05x^2$ is moved to give this graph.",
     "sol": [
      {
       "w": "Right $20$",
       "r": "$x - 20$ inside the bracket.",
       "m": 1
      },
      {
       "w": "Up $20$",
       "r": "$+20$ outside.",
       "m": 1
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
       "w": "$(x - 20)^2 = 400$, so $x = 0$ or $x = 40$",
       "r": "Set $y = 0$.",
       "m": 1
      },
      {
       "w": "$40$ m",
       "r": "Subtract.",
       "m": 1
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
       "w": "$-0.05(x - 20)^2 + 20 \\ge 15$",
       "r": "Write the condition.",
       "m": 1
      },
      {
       "w": "$(x - 20)^2 \\le 100$",
       "r": "Dividing by $-0.05$ reverses the inequality.",
       "m": 1
      },
      {
       "w": "$10 \\le x \\le 30$",
       "r": "Within $10$ m of the center.",
       "m": 1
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
       "w": "$y = f(2x)$, where $f$ is the first arch",
       "r": "Halving the width is a horizontal shrink by $\\tfrac12$.",
       "m": 1
      },
      {
       "w": "$y = -0.05(2x - 20)^2 + 20$",
       "r": "Replace $x$ with $2x$.",
       "m": 1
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
   "id": "a1-s-f18",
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
       "w": "$(x - 3)^2 - 9 + c$",
       "r": "Half of $-6$ is $-3$.",
       "m": 1
      },
      {
       "w": "Vertex $(3, c - 9)$",
       "r": "Read it from the form.",
       "m": 1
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
       "w": "$36 - 4c > 0$",
       "r": "The discriminant must be positive.",
       "m": 1
      },
      {
       "w": "$c < 9$",
       "r": "This agrees with a vertex below the axis.",
       "m": 1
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
       "w": "$(x - 3)^2 = 7$",
       "r": "Use the vertex form.",
       "m": 1
      },
      {
       "w": "$x = 3 \\pm \\sqrt7$",
       "r": "Take both roots.",
       "m": 1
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
       "w": "The solutions are $3 \\pm \\sqrt{9 - c}$",
       "r": "From $(x - 3)^2 = 9 - c$.",
       "m": 1
      },
      {
       "w": "$2\\sqrt{9 - c} = 4$",
       "r": "The difference between them.",
       "m": 1
      },
      {
       "w": "$9 - c = 4$, so $c = 5$",
       "r": "Check: $x^2 - 6x + 5$ has the roots $1$ and $5$.",
       "m": 1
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
   "id": "a1-s-f19",
   "type": "frq",
   "level": "Multistage",
   "title": "A greenhouse",
   "stem": "The cross section of a greenhouse roof is $y = 9 - x^2$, where $x$ and $y$ are in meters. The floor is the $x$-axis.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the width of the floor.",
     "sol": [
      {
       "w": "$9 - x^2 = 0$, so $x = \\pm3$",
       "r": "The roof meets the floor.",
       "m": 1
      },
      {
       "w": "$6$ m",
       "r": "From $-3$ to $3$.",
       "m": 1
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
       "w": "$x = 1.2$",
       "r": "Half of the width.",
       "m": 1
      },
      {
       "w": "Height $= 9 - 1.44 = 7.56$ m",
       "r": "Substitute.",
       "m": 1
      },
      {
       "w": "Area $= 2.4 \\cdot 7.56 = 18.1$ m²",
       "r": "Multiply.",
       "m": 1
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
       "w": "$A(x) = 2x(9 - x^2)$",
       "r": "Width times height.",
       "m": 1
      },
      {
       "w": "Greatest area $20.8$ m²",
       "r": "Use the maximum command.",
       "m": 1
      },
      {
       "w": "Width $3.46$ m",
       "r": "Double the $x$-value $1.732$.",
       "m": 1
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
       "w": "$d(x) = 9 - x^2 - 2x - 1 = -x^2 - 2x + 8$",
       "r": "Roof minus pipe.",
       "m": 1
      },
      {
       "w": "The vertex is at $x = -1$, outside the domain",
       "r": "So check the endpoints.",
       "m": 1
      },
      {
       "w": "$d(0) = 8$ m, and $d(2) = 0$",
       "r": "The distance decreases on this domain.",
       "m": 1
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
   "id": "a1-s-f20",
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
       "w": "$x = \\dfrac{4 \\pm \\sqrt{16 - 80}}{2}$",
       "r": "Use the formula.",
       "m": 1
      },
      {
       "w": "$\\sqrt{-64} = 8i$",
       "r": "Take out $i$.",
       "m": 1
      },
      {
       "w": "$z = 2 + 4i$",
       "r": "Divide by $2$ and take the positive imaginary part.",
       "m": 1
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
       "w": "$\\sqrt{4 + 16}$",
       "r": "Use the modulus formula.",
       "m": 1
      },
      {
       "w": "$2\\sqrt5$",
       "r": "$20 = 4 \\cdot 5$.",
       "m": 1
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
       "w": "$\\dfrac{(2 + 4i)^2}{(2 - 4i)(2 + 4i)}$",
       "r": "Multiply by the conjugate of the denominator.",
       "m": 1
      },
      {
       "w": "$\\dfrac{-12 + 16i}{20}$",
       "r": "$4 + 16i - 16 = -12 + 16i$.",
       "m": 1
      },
      {
       "w": "$-\\tfrac35 + \\tfrac45 i$",
       "r": "Divide both parts.",
       "m": 1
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
       "w": "$y = a(x^2 - 4x + 20)$ and $20a = 5$",
       "r": "Same roots, unknown $a$.",
       "m": 1
      },
      {
       "w": "$y = \\tfrac14 x^2 - x + 5$",
       "r": "$a = \\tfrac14$.",
       "m": 1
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
 ]
};
