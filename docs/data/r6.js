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
       "ok": false
      },
      {
       "t": "$x = 7$",
       "fb": "$x + 7 = 0$ gives $x = -7$.",
       "ok": false
      },
      {
       "t": "$x = -7$",
       "fb": "The square is $0$ when $x = -7$.",
       "ok": true
      },
      {
       "t": "$y = -1$",
       "fb": "The axis of symmetry is a vertical line.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -10 2 -3 8 | fn 4(x+7)^2-1 | va -7 | pt -7,-1 se (−7, −1)]]",
       "c": ""
      },
      {
       "w": "$y = a(x - h)^2 + k$ has the axis $x = h$",
       "r": "Compare with vertex form."
      },
      {
       "w": "$x + 7 = x - (-7)$, so $h = -7$",
       "r": "Write the axis as the equation $x = -7$."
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
       "ok": false
      },
      {
       "t": "$y = 3x^2$",
       "fb": "This stretches the graph vertically, so it looks narrower.",
       "ok": false
      },
      {
       "t": "$y = -x^2$",
       "fb": "This reflects the graph but keeps its shape.",
       "ok": false
      },
      {
       "t": "$y = \\dfrac{1}{3}x^2$",
       "fb": "Every height is one third as large, so the graph is flatter.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -1 9 | fn 1/3*x^2 | fd x^2]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "At $x = 3$: $\\; x^2 = 9$ but $\\dfrac{1}{3}x^2 = 3$",
       "r": "Compare the heights at one value of $x$."
      },
      {
       "w": "$0 < |a| < 1$ gives a vertical compression",
       "r": "The graph looks wider."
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
       "ok": false
      },
      {
       "t": "It moves down $2$",
       "fb": "$+2$ outside the square moves the graph up.",
       "ok": false
      },
      {
       "t": "There is no mistake",
       "fb": "At $x = -5$ the square is $100$, not $0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 9 -1 10 | fn (x-5)^2+2 | fd x^2 | pt 5,2 s (5, 2)]]",
       "c": "The dashed graph is y = x²."
      },
      {
       "w": "$x - 5 = 0$, so $x = 5$",
       "r": "Find where the square is $0$."
      },
      {
       "w": "Vertex $(5, 2)$",
       "r": "From $(0, 0)$ this is right $5$ and up $2$."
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
         "w": "Vertex $(-1, -4)$ and axis $x = -1$",
         "r": "$h = -1$ and $k = -4$.",
         "m": "A1"
        },
        {
         "w": "$(0, -3)$, $(-2, -3)$, $(1, 0)$ and $(-3, 0)$",
         "r": "$a = 1$: from the vertex go over $1$ and up $1$, then over $2$ and up $4$, on both sides.",
         "m": "M1"
        },
        {
         "w": "[[plot -5 4 -5 6 | grid | fn (x+1)^2-4 | va -1 | pt -1,-4 se (−1, −4)]]",
         "r": "Join the points with a smooth curve.",
         "m": "A1"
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
         "w": "$y = -2(0 - 3)^2 + 10 = -2(9) + 10$",
         "r": "Put $x = 0$. Square before you multiply.",
         "m": "M1"
        },
        {
         "w": "$y = -8$, so $(0, -8)$",
         "r": "Add $-18 + 10$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -12 12 | fn -2(x-3)^2+10 | pt 0,-8 e (0, −8) | pt 3,10 n (3, 10)]]",
         "c": ""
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
         "w": "Reflection in the $x$-axis",
         "r": "$a$ is negative.",
         "m": "A1"
        },
        {
         "w": "Vertical compression by a factor of $\\dfrac{1}{2}$",
         "r": "$|a| = \\tfrac12$.",
         "m": "A1"
        },
        {
         "w": "Shift right $2$",
         "r": "$h = 2$.",
         "m": "A1"
        },
        {
         "w": "Shift up $5$",
         "r": "$k = 5$.",
         "m": "A1"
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
         "w": "Vertex $(2, 5)$",
         "r": "Start at $(h, k)$.",
         "m": "A1"
        },
        {
         "w": "$(4, 3)$ and $(0, 3)$, $\\; (6, -3)$ and $(-2, -3)$",
         "r": "Over $2$: down $\\tfrac12(4) = 2$. Over $4$: down $\\tfrac12(16) = 8$.",
         "m": "M1"
        },
        {
         "w": "[[plot -3 7 -4 7 | grid | fn -0.5(x-2)^2+5 | pt 2,5 n (2, 5) | pt 0,3 nw (0, 3) | pt 4,3 ne (4, 3)]]",
         "r": "Join the points with a smooth curve that opens downward.",
         "m": "A1"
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
         "w": "Vertex: $(-2 - 4, -1 + 6) = (-6, 5)$",
         "r": "Move the vertex.",
         "m": "M1"
        },
        {
         "w": "$y = 3(x + 6)^2 + 5$",
         "r": "The value of $a$ does not change when the graph moves.",
         "m": "A1"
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
         "w": "$y = -\\left(3(x + 6)^2 + 5\\right)$",
         "r": "A reflection in the $x$-axis changes the sign of every height.",
         "m": "M1"
        },
        {
         "w": "$y = -3(x + 6)^2 - 5$",
         "r": "Both terms change sign. The vertex is $(-6, -5)$.",
         "m": "A1"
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
         "w": "The vertex, $(-6, -5)$, is below the $x$-axis",
         "r": "Find the highest point.",
         "m": "M1"
        },
        {
         "w": "None, because the graph opens downward from there",
         "r": "Every height is $-5$ or less.",
         "m": "R1"
        },
        {
         "f": "[[plot -9 2 -16 6 | fn -3(x+6)^2-5 | fd 3(x+6)^2+5 | pt -6,-5 ne (−6, −5)]]",
         "c": "The final graph is solid. It opens downward from (−6, −5)."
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
       "ok": false
      },
      {
       "t": "$y = a(x + 3)^2 + 8$",
       "fb": "Put the vertex into vertex form and keep $a$ unknown.",
       "ok": true
      },
      {
       "t": "$y = (x + 3)^2 + 8$",
       "fb": "You do not know yet that $a = 1$.",
       "ok": false
      },
      {
       "t": "$y = a(x - 3)^2 + 8$",
       "fb": "$x - (-3) = x + 3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$y = a(x + 3)^2 + 8$",
       "r": "Use $h = -3$ and $k = 8$."
      },
      {
       "w": "$0 = a(1 + 3)^2 + 8$",
       "r": "Substitute the other point."
      },
      {
       "w": "$16a = -8$, so $a = -\\dfrac{1}{2}$",
       "r": "Solve for $a$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p2-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The vertex of a parabola is $(2, 6)$, and it passes through $(5, 1)$. What do you know about $a$?",
     "opts": [
      {
       "t": "$a < 0$",
       "fb": "The other point is lower than the vertex, so the parabola opens downward.",
       "ok": true
      },
      {
       "t": "$a = 0$",
       "fb": "Then it would be a horizontal line.",
       "ok": false
      },
      {
       "t": "$a > 0$",
       "fb": "Then every other point would be higher than $6$.",
       "ok": false
      },
      {
       "t": "You cannot tell",
       "fb": "One more point is enough.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 7 -5 8 | fn -5/9*(x-2)^2+6 | pt 2,6 n (2, 6) | pt 5,1 e (5, 1)]]",
       "c": "The graph goes down from the vertex, so it opens downward."
      },
      {
       "w": "$1 < 6$",
       "r": "Compare the heights of the point and the vertex."
      },
      {
       "w": "The vertex is the highest point, so $a < 0$",
       "r": "Use this to check the sign of your answer."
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
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$9 \\times \\left(-\\tfrac13\\right) + 3 = 0$, not $-6$.",
       "ok": false
      },
      {
       "t": "$-6 - 3 = -9$, so $a = -1$",
       "fb": "Subtract $3$ from both sides before dividing.",
       "ok": true
      },
      {
       "t": "$(4 - 1)^2$ is $6$",
       "fb": "$3^2 = 9$ is right.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$9a = -6 - 3 = -9$",
       "r": "Subtract $3$ from both sides."
      },
      {
       "w": "$a = -1$",
       "r": "Divide both sides by $9$."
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
         "w": "$y = a(x - 1)^2 + 4$",
         "r": "Put the vertex into vertex form.",
         "m": "M1"
        },
        {
         "w": "$12 = a(3 - 1)^2 + 4$, so $4a = 8$ and $a = 2$",
         "r": "Substitute the point, subtract $4$, then divide by $4$.",
         "m": "A1"
        },
        {
         "w": "$y = 2(x - 1)^2 + 4$",
         "r": "Write the equation with this value of $a$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 5 -1 15 | fn 2(x-1)^2+4 | pt 1,4 s (1, 4) | pt 3,12 e (3, 12)]]",
         "c": ""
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
         "w": "$a = -1$, $h = -5$ and $k = 0$",
         "r": "The same shape and direction means the same value of $a$.",
         "m": "M1"
        },
        {
         "w": "$y = -(x + 5)^2$",
         "r": "$x - (-5) = x + 5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 3 -8 3 | fn -(x+5)^2 | fd -x^2 | pt -5,0 nw (−5, 0)]]",
         "c": ""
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
         "w": "$y = a(x + 3)^2 + 5$",
         "r": "The vertex is $(-3, 5)$.",
         "m": "M1"
        },
        {
         "w": "$1 = a(-1 + 3)^2 + 5$, so $4a = -4$ and $a = -1$",
         "r": "Substitute $(-1, 1)$, subtract $5$, then divide by $4$.",
         "m": "A1"
        },
        {
         "w": "$y = -(x + 3)^2 + 5$",
         "r": "Write the equation. It opens downward, so $a < 0$ is right.",
         "m": "A1"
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
         "w": "$y = -(x^2 + 6x + 9) + 5$",
         "r": "Expand the square first.",
         "m": "M1"
        },
        {
         "w": "$y = -x^2 - 6x - 4$",
         "r": "Change every sign in the bracket, then add $5$.",
         "m": "A1"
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
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the vertex.",
       "sol": [
        {
         "w": "Axis: $x = \\dfrac{-1 + 5}{2} = 2$",
         "r": "Two points at the same height are the same distance from the axis.",
         "m": "M1"
        },
        {
         "w": "Vertex $(2, -2)$",
         "r": "The minimum value is the $y$-coordinate of the vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 7 -4 10 | fn (x-2)^2-2 | va 2 | pt -1,7 w (−1, 7) | pt 5,7 e (5, 7) | pt 2,-2 se (2, −2)]]",
         "c": "The axis of symmetry is halfway between the two points at the same height."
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
         "w": "$y = a(x - 2)^2 - 2$",
         "r": "Put the vertex into vertex form.",
         "m": "M1"
        },
        {
         "w": "$7 = a(5 - 2)^2 - 2$, so $9a = 9$ and $a = 1$",
         "r": "Substitute $(5, 7)$, then solve.",
         "m": "A1"
        },
        {
         "w": "$y = (x - 2)^2 - 2$",
         "r": "Write the equation.",
         "m": "A1"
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
         "w": "$(p - 2)^2 - 2 = 14$, so $(p - 2)^2 = 16$",
         "r": "Substitute the point and isolate the square.",
         "m": "M1"
        },
        {
         "w": "$p = 6$",
         "r": "$p - 2 = 4$ or $p - 2 = -4$. Reject $p = -2$, because $p > 0$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$-3$ and $8$",
       "fb": "The signs change: $x - 3 = 0$ gives $x = 3$.",
       "ok": false
      },
      {
       "t": "$3$ and $-8$",
       "fb": "Each factor is $0$ at one of these values.",
       "ok": true
      },
      {
       "t": "$2$, $3$ and $-8$",
       "fb": "$2$ is a stretch factor, not an intercept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -11 6 -70 25 | fn 2(x-3)(x+8) | pt 3,0 nw 3 | pt -8,0 ne −8]]",
       "c": ""
      },
      {
       "w": "$2(x - 3)(x + 8) = 0$",
       "r": "On the $x$-axis, $y = 0$."
      },
      {
       "w": "$x = 3$ or $x = -8$",
       "r": "Set each factor that contains $x$ equal to $0$."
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
       "ok": false
      },
      {
       "t": "Multiply $p$ and $q$",
       "fb": "This gives the $y$-intercept when $a = 1$.",
       "ok": false
      },
      {
       "t": "Put $x = 0$",
       "fb": "This gives the $y$-intercept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -6 8 | fn (x-1)(x-5) | va 3 | pt 1,0 ne p | pt 5,0 nw q | pt 3,-4 se vertex]]",
       "c": "The vertex is halfway between p and q."
      },
      {
       "w": "$x = \\dfrac{p + q}{2}$",
       "r": "Find the axis of symmetry."
      },
      {
       "w": "Substitute this $x$ into the equation",
       "r": "The result is the $y$-coordinate of the vertex."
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
       "ok": false
      },
      {
       "t": "It touches the axis once, at $x = -1$",
       "fb": "The two intercepts are the same.",
       "ok": true
      },
      {
       "t": "It never meets the axis",
       "fb": "At $x = -1$ the height is $0$.",
       "ok": false
      },
      {
       "t": "It crosses the axis at $x = 1$ and $x = -1$",
       "fb": "Both factors are $x + 1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 2 -8 3 | fn -3(x+1)^2 | pt -1,0 n (−1, 0)]]",
       "c": ""
      },
      {
       "w": "$y = -3(x + 1)(x + 1)$",
       "r": "Write it in intercept form. $p = q = -1$."
      },
      {
       "w": "Vertex $(-1, 0)$",
       "r": "The vertex is on the $x$-axis."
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
         "w": "$(-4, 0)$ and $(2, 0)$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{-4 + 2}{2} = -1$",
         "r": "The axis is halfway between them.",
         "m": "A1"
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
         "w": "$f(-1) = (-1 + 4)(-1 - 2) = 3(-3) = -9$",
         "r": "Substitute the axis value.",
         "m": "M1"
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
         "w": "$y = a(x + 1)(x - 5)$",
         "r": "Put the intercepts into intercept form.",
         "m": "M1"
        },
        {
         "w": "$16 = a(3 + 1)(3 - 5)$, so $-8a = 16$ and $a = -2$",
         "r": "Substitute the point, then divide by $-8$.",
         "m": "A1"
        },
        {
         "w": "$y = -2(x + 1)(x - 5)$",
         "r": "Write the equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 7 -8 21 | fn -2(x+1)(x-5) | pt -1,0 nw (−1, 0) | pt 5,0 ne (5, 0) | pt 3,16 ne (3, 16)]]",
         "c": ""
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
         "w": "$y = a(x + 4)(x - 2)$",
         "r": "Read the $x$-intercepts, $-4$ and $2$.",
         "m": "M1"
        },
        {
         "w": "$-4 = a(0 + 4)(0 - 2)$, so $-8a = -4$ and $a = \\dfrac{1}{2}$",
         "r": "Substitute the $y$-intercept, $(0, -4)$.",
         "m": "A1"
        },
        {
         "w": "$y = \\dfrac{1}{2}(x + 4)(x - 2)$",
         "r": "Write the equation.",
         "m": "A1"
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
         "w": "$y = ax(x - 12)$",
         "r": "The intercepts are $0$ and $12$.",
         "m": "M1"
        },
        {
         "w": "$9 = a(6)(6 - 12)$, so $-36a = 9$ and $a = -\\dfrac{1}{4}$",
         "r": "The vertex is halfway, at $x = 6$, with height $9$.",
         "m": "A1"
        },
        {
         "w": "$y = -\\dfrac{1}{4}x(x - 12)$",
         "r": "Write the equation.",
         "m": "A1"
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
         "w": "The sides of the truck are at $x = 4$ and $x = 8$",
         "r": "The middle is $x = 6$, and half of the width is $2$ m.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac{1}{4}(4)(4 - 12) = 8$ m",
         "r": "Find the height of the arch at the side of the truck.",
         "m": "A1"
        },
        {
         "w": "It fits, because $8 > 7.5$",
         "r": "The lowest part of the arch above the truck is $0.5$ m higher.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 13 0 10 | fn -0.25x(x-12) ; 0 12 | seg 4,0 4,7.5 | seg 4,7.5 8,7.5 | seg 8,7.5 8,0 | pt 4,8 nw (4, 8) | pt 8,8 ne (8, 8) | xl x (m) | yl height (m)]]",
         "c": "At the sides of the truck the arch is 8 m high, and the truck is 7.5 m high."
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
         "w": "$h = 6$ and $k = 9$, with the same $a = -\\dfrac{1}{4}$",
         "r": "$a$ is the same in every form.",
         "m": "M1"
        },
        {
         "w": "$y = -\\dfrac{1}{4}(x - 6)^2 + 9$",
         "r": "Check: at $x = 0$ the height is $-9 + 9 = 0$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "$x = \\dfrac{16}{2} = 8$",
       "fb": "Divide by $2a = 4$, not by $a$.",
       "ok": false
      },
      {
       "t": "$x = -\\dfrac{16}{2(2)} = -4$",
       "fb": "$b$ is $-16$, so $-b$ is $+16$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = -\\dfrac{b}{2a}$",
       "r": "Write the formula for the axis of symmetry."
      },
      {
       "w": "$x = -\\dfrac{-16}{2(2)} = \\dfrac{16}{4} = 4$",
       "r": "Substitute $b$ with its sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of $y = x^2 - 4x + 1$ has the axis $x = 2$. Which point is the reflection of the $y$-intercept?",
     "opts": [
      {
       "t": "$(2, 1)$",
       "fb": "This is on the axis itself.",
       "ok": false
      },
      {
       "t": "$(4, 1)$",
       "fb": "$(0, 1)$ is $2$ units left of the axis, so its partner is $2$ units right.",
       "ok": true
      },
      {
       "t": "$(-4, 1)$",
       "fb": "The axis is $x = 2$, not $x = -2$.",
       "ok": false
      },
      {
       "t": "$(0, -1)$",
       "fb": "Reflect across a vertical line, so the height stays $1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 6 -4 7 | fn x^2-4x+1 | va 2 | ha 1 | pt 0,1 nw (0, 1) | pt 4,1 ne (4, 1)]]",
       "c": ""
      },
      {
       "w": "$y$-intercept: $(0, 1)$",
       "r": "Put $x = 0$."
      },
      {
       "w": "$2 + 2 = 4$, so $(4, 1)$",
       "r": "Go the same distance on the other side at the same height."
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
       "ok": false
      },
      {
       "t": "To substitute $x = 3$ to find $y$",
       "fb": "$y = -9 + 18 = 9$, so the vertex is $(3, 9)$.",
       "ok": true
      },
      {
       "t": "To use the $y$-intercept",
       "fb": "The $y$-intercept is $0$, but the vertex is not there.",
       "ok": false
      },
      {
       "t": "To change the sign of $3$",
       "fb": "$-\\tfrac{6}{2(-1)} = 3$ is right.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -2 11 | fn -x^2+6x | va 3 | pt 3,9 ne (3, 9)]]",
       "c": ""
      },
      {
       "w": "$y = -(3)^2 + 6(3)$",
       "r": "Substitute the axis value into the equation."
      },
      {
       "w": "$y = -9 + 18 = 9$, so the vertex is $(3, 9)$",
       "r": "$-(3)^2$ is $-9$, because only the $3$ is squared."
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
         "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{4}{2(1)} = -2$",
         "r": "Substitute $a = 1$ and $b = 4$.",
         "m": "M1"
        },
        {
         "w": "$y = (-2)^2 + 4(-2) - 1 = 4 - 8 - 1 = -5$",
         "r": "Substitute $x = -2$.",
         "m": "M1"
        },
        {
         "w": "Axis $x = -2$, vertex $(-2, -5)$",
         "r": "Write the axis as an equation.",
         "m": "A1"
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
         "w": "$(0, -1)$",
         "r": "Put $x = 0$.",
         "m": "A1"
        },
        {
         "w": "$(-4, -1)$",
         "r": "Go $2$ units to the other side of the axis.",
         "m": "A1"
        },
        {
         "w": "[[plot -6 3 -6 6 | grid | fn x^2+4x-1 | va -2 | pt -2,-5 se (−2, −5) | pt 0,-1 e (0, −1) | pt -4,-1 w (−4, −1)]]",
         "r": "Draw a smooth curve through the three points.",
         "m": "A1"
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
         "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{8}{2(-2)} = 2$",
         "r": "Find the axis with $a = -2$ and $b = 8$.",
         "m": "M1"
        },
        {
         "w": "$y = -2(2)^2 + 8(2) - 3 = -8 + 16 - 3 = 5$",
         "r": "Find the height of the vertex.",
         "m": "M1"
        },
        {
         "w": "Vertex $(2, 5)$",
         "r": "It is a maximum, because $a < 0$.",
         "m": "A1"
        },
        {
         "w": "$(0, -3)$ and its reflection $(4, -3)$",
         "r": "Put $x = 0$, then reflect across $x = 2$.",
         "m": "A1"
        },
        {
         "w": "[[plot -2 6 -6 7 | grid | fn -2x^2+8x-3 | va 2 | pt 2,5 ne (2, 5) | pt 0,-3 e (0, −3) | pt 4,-3 w (4, −3)]]",
         "r": "Draw a smooth curve that opens downward.",
         "m": "A1"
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
         "w": "The greatest value is $5$",
         "r": "The vertex is the highest point.",
         "m": "M1"
        },
        {
         "w": "$y \\le 5$, or $(-\\infty, 5]$",
         "r": "$5$ is included.",
         "m": "A1"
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
         "w": "$-\\dfrac{b}{2(1)} = -3$",
         "r": "Use $x = -\\tfrac{b}{2a}$ with $a = 1$.",
         "m": "M1"
        },
        {
         "w": "$b = 6$",
         "r": "Multiply both sides by $-2$.",
         "m": "A1"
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
         "w": "$9 = 1^2 + 6(1) + c$",
         "r": "Substitute the point $(1, 9)$.",
         "m": "M1"
        },
        {
         "w": "$c = 2$",
         "r": "Subtract $7$ from both sides.",
         "m": "A1"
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
         "w": "$y = (-3)^2 + 6(-3) + 2 = 9 - 18 + 2 = -7$",
         "r": "The least value is at the vertex, where $x = -3$.",
         "m": "M1A1"
        },
        {
         "w": "$(-7, 9)$",
         "r": "$(1, 9)$ is $4$ units right of the axis, so go $4$ units left of it.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 3 -9 12 | fn x^2+6x+2 | va -3 | pt 1,9 e (1, 9) | pt -7,9 w (−7, 9) | pt -3,-7 se (−3, −7)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "$y + 10 = -2x^2 + 12x$",
       "fb": "This is standard form with the constant moved.",
       "ok": false
      },
      {
       "t": "$y = -2x^2 + 12x - 10$",
       "fb": "Standard form shows the $y$-intercept, $-10$.",
       "ok": false
      },
      {
       "t": "$y = -2(x - 3)^2 + 8$",
       "fb": "Vertex form shows that the maximum is $8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -10 11 | fn -2(x-3)^2+8 | pt 3,8 n (3, 8)]]",
       "c": "The vertex (3, 8) can be read from the vertex form."
      },
      {
       "w": "$-2(x - 3)^2 \\le 0$",
       "r": "A square is never negative, so this term is never positive."
      },
      {
       "w": "$y \\le 8$",
       "r": "The maximum is $k = 8$, at $x = 3$."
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
       "ok": false
      },
      {
       "t": "$y = 3x^2 - 12x + 36 + 5$",
       "fb": "Take out the $3$ before you complete the square.",
       "ok": false
      },
      {
       "t": "$y = 3(x^2 - 4x + 5)$",
       "fb": "The $5$ was not divided by $3$, so it cannot go inside.",
       "ok": false
      },
      {
       "t": "$y = 3(x^2 - 4x) + 5$",
       "fb": "Take $3$ out of the first two terms only.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$y = 3(x^2 - 4x) + 5$",
       "r": "The coefficient of $x^2$ inside the bracket must be $1$."
      },
      {
       "w": "$y = 3(x^2 - 4x + 4 - 4) + 5$",
       "r": "Halve $-4$ and square it. Add and subtract $4$."
      },
      {
       "w": "$y = 3(x - 2)^2 - 12 + 5 = 3(x - 2)^2 - 7$",
       "r": "$3 \\times (-4) = -12$."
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
       "ok": false
      },
      {
       "t": "Subtracting $9$",
       "fb": "$(x + 3)^2$ has an extra $9$, so the answer is $(x + 3)^2 - 8$.",
       "ok": true
      },
      {
       "t": "Multiplying by $2$",
       "fb": "The coefficient of $x^2$ is $1$.",
       "ok": false
      },
      {
       "t": "Nothing is missing",
       "fb": "At $x = 0$ the left side is $1$, but the right side is $10$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -7 1 -9 6 | fn x^2+6x+1 | pt -3,-8 se (−3, −8)]]",
       "c": ""
      },
      {
       "w": "$x^2 + 6x + 9 - 9 + 1$",
       "r": "Add $9$ to make the square, and subtract it to keep the value."
      },
      {
       "w": "$(x + 3)^2 - 8$",
       "r": "Combine $-9 + 1$."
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
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$y = x^2 - 8x + 16 - 16 + 3$",
         "r": "Halve $-8$ and square it. Add and subtract $16$.",
         "m": "M1"
        },
        {
         "w": "$y = (x - 4)^2 - 13$",
         "r": "Write the square and combine $-16 + 3$.",
         "m": "A1"
        },
        {
         "w": "Vertex $(4, -13)$",
         "r": "Read $(h, k)$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-8}{2(1)} = 4$",
         "r": "Find the axis of symmetry.",
         "m": "M1"
        },
        {
         "w": "$y = 4^2 - 8(4) + 3 = 16 - 32 + 3 = -13$, so the vertex is $(4, -13)$",
         "r": "Substitute $x = 4$.",
         "m": "A1"
        },
        {
         "w": "$y = (x - 4)^2 - 13$",
         "r": "Use $a = 1$ with this vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 10 -15 8 | fn x^2-8x+3 | pt 4,-13 se (4, −13)]]",
         "c": ""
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
         "w": "$y = x^2 - 6x + 2x - 12$",
         "r": "Write all four products.",
         "m": "M1"
        },
        {
         "w": "$y = x^2 - 4x - 12$",
         "r": "Combine the middle terms.",
         "m": "A1"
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
         "h": "Method 1: Complete the square"
        },
        {
         "w": "$y = -2(x^2 + 6x) - 11$",
         "r": "Take $-2$ out of the first two terms.",
         "m": "M1"
        },
        {
         "w": "$y = -2(x^2 + 6x + 9 - 9) - 11$",
         "r": "Halve $6$ and square it. Add and subtract $9$.",
         "m": "M1"
        },
        {
         "w": "$y = -2(x + 3)^2 + 18 - 11$",
         "r": "$-2 \\times (-9) = +18$.",
         "m": "A1"
        },
        {
         "w": "$y = -2(x + 3)^2 + 7$",
         "r": "Combine $18 - 11$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Find the vertex first"
        },
        {
         "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-12}{2(-2)} = -3$",
         "r": "Find the axis with $a = -2$ and $b = -12$.",
         "m": "M1"
        },
        {
         "w": "$y = -2(-3)^2 - 12(-3) - 11$",
         "r": "Substitute $x = -3$.",
         "m": "M1"
        },
        {
         "w": "$y = -18 + 36 - 11 = 7$",
         "r": "Work out each term. The vertex is $(-3, 7)$.",
         "m": "A1"
        },
        {
         "w": "$y = -2(x + 3)^2 + 7$",
         "r": "Use $a = -2$ with this vertex.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 1 -12 9 | fn -2x^2-12x-11 | pt -3,7 n (−3, 7)]]",
         "c": ""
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
         "w": "(i) $y = (x - 5)(x + 3)$: the zeros are $5$ and $-3$",
         "r": "Intercept form shows the zeros.",
         "m": "A1"
        },
        {
         "w": "(ii) $y = x^2 - 2x - 15$: the $y$-intercept is $-15$",
         "r": "In standard form it is $c$.",
         "m": "A1"
        },
        {
         "w": "(iii) $y = (x - 1)^2 - 16$: the minimum is $-16$",
         "r": "Vertex form shows it as $k$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 8 -18 8 | fn x^2-2x-15 | pt -3,0 ne (−3, 0) | pt 5,0 nw (5, 0) | pt 0,-15 w (0, −15) | pt 1,-16 se (1, −16)]]",
         "c": ""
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
         "w": "$3(x^2 - 4x - 12)$",
         "r": "Take out the GCF.",
         "m": "M1"
        },
        {
         "w": "$3(x - 6)(x + 2)$",
         "r": "Two numbers with product $-12$ and sum $-4$ are $-6$ and $2$.",
         "m": "A1"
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
         "w": "$3(x^2 - 4x + 4 - 4) - 36$",
         "r": "Take $3$ out of the first two terms and complete the square.",
         "m": "M1"
        },
        {
         "w": "$3(x - 2)^2 - 12 - 36$",
         "r": "$3 \\times (-4) = -12$.",
         "m": "A1"
        },
        {
         "w": "$3(x - 2)^2 - 48$",
         "r": "Combine the numbers.",
         "m": "A1"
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
         "w": "$y = 3(x - 2)^2 - 48 + m$",
         "r": "Adding $m$ moves the graph up by $m$.",
         "m": "M1"
        },
        {
         "w": "$m = 48$",
         "r": "The vertex must be on the $x$-axis, so $-48 + m = 0$.",
         "m": "A1"
        },
        {
         "w": "$y = 3(x - 2)^2$",
         "r": "Substitute $m = 48$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 8 -55 30 | fn 3x^2-12x-36 | fd 3(x-2)^2 | pt 2,-48 se (2, −48) | pt 2,0 ne (2, 0)]]",
         "c": "Moving the graph up 48 puts the vertex on the x-axis."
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
       "ok": false
      },
      {
       "t": "The points where the graph crosses the $x$-axis",
       "fb": "There $f(x) = 0$.",
       "ok": false
      },
      {
       "t": "The $y$-values where the graph is above the $x$-axis",
       "fb": "Solutions are $x$-values.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 6 -6 7 | fn x^2-2x-3 | under x^2-2x-3 ; -4 -1 | under x^2-2x-3 ; 3 6]]",
       "c": "An example. The shaded parts show where the graph is above the x-axis."
      },
      {
       "w": "$f(x) > 0$ means that the height is positive",
       "r": "Look at the parts of the graph above the $x$-axis."
      },
      {
       "w": "Give the $x$-values of those parts",
       "r": "Read them along the $x$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p6-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A parabola opens downward and has the zeros $-2$ and $4$. Where is $f(x) > 0$?",
     "opts": [
      {
       "t": "$x > 4$",
       "fb": "The graph goes down after $4$.",
       "ok": false
      },
      {
       "t": "Nowhere",
       "fb": "The vertex is above the axis, between the zeros.",
       "ok": false
      },
      {
       "t": "$x < -2$ or $x > 4$",
       "fb": "The graph is below the axis there.",
       "ok": false
      },
      {
       "t": "$-2 < x < 4$",
       "fb": "The graph is above the axis between the zeros.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 7 -6 11 | fn -(x+2)(x-4) | under -(x+2)(x-4) ; -2 4 | pt -2,0 nw −2 | pt 4,0 ne 4]]",
       "c": "The graph is above the x-axis between −2 and 4."
      },
      {
       "w": "Opens downward: the highest point is between the zeros",
       "r": "Sketch the shape."
      },
      {
       "w": "$-2 < x < 4$",
       "r": "The zeros are not included, because $f = 0$ there."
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
       "ok": false
      },
      {
       "t": "Find the vertex",
       "fb": "This gives only the lowest point.",
       "ok": false
      },
      {
       "t": "Solve $x^2 - 6x + 12 = 0$",
       "fb": "This is $f(x) = 0$.",
       "ok": false
      }
     ],
     "sol": [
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
       "r": "Factor, then set each factor equal to $0$."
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
         "w": "$f(x) = 0$: $\\; x = -1$ and $x = 3$",
         "r": "Read the $x$-intercepts.",
         "m": "A1"
        },
        {
         "w": "$f(x) = 5$: $\\; x = -2$ and $x = 4$",
         "r": "Look along the height $y = 5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -6 7 | grid | 1,-2,-3 | ha 5 | pt -2,5 nw (−2, 5) | pt 4,5 ne (4, 5) | pt -1,0 sw (−1, 0) | pt 3,0 se (3, 0)]]",
         "c": ""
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
         "w": "$f(x) < 0$: $\\; -1 < x < 3$",
         "r": "The graph is below the $x$-axis between the zeros.",
         "m": "A1"
        },
        {
         "w": "$f(x) > 0$: $\\; x < -1$ or $x > 3$",
         "r": "The graph is above the axis outside the zeros.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 6 -6 7 | grid | 1,-2,-3 | under x^2-2x-3 ; -1 3]]",
         "c": "The shaded part shows where the graph is below the x-axis."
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $g(x) = 5$, and explain the result on the graph.",
       "sol": [
        {
         "w": "$-x^2 + 2x + 8 = 5$, so $x^2 - 2x - 3 = 0$",
         "r": "Subtract $5$, then multiply by $-1$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$",
         "r": "Factor, then set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "w": "The graph meets the line $y = 5$ at $(3, 5)$ and $(-1, 5)$",
         "r": "Each solution is the $x$-coordinate of a meeting point.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 6 -4 11 | fn -x^2+2x+8 | ha 5 | pt -1,5 nw (−1, 5) | pt 3,5 ne (3, 5)]]",
         "c": ""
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
         "w": "$-(x^2 - 2x - 8) = -(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$",
         "r": "Find the zeros.",
         "m": "M1"
        },
        {
         "w": "The graph opens downward",
         "r": "$a = -1$, so the graph is above the axis between the zeros.",
         "m": "M1"
        },
        {
         "w": "$-2 \\le x \\le 4$",
         "r": "Include the zeros, because of $\\ge$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 6 -4 11 | fn -x^2+2x+8 | under -x^2+2x+8 ; -2 4 | pt -2,0 nw (−2, 0) | pt 4,0 ne (4, 0)]]",
         "c": ""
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
         "w": "$f(x) = x^2 - 4x + 4 - 4 + 7 = (x - 2)^2 + 3$",
         "r": "Complete the square.",
         "m": "M1"
        },
        {
         "w": "$(x - 2)^2 \\ge 0$, so $f(x) \\ge 3 > 0$",
         "r": "A square is never negative.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 7 -1 15 | fn x^2-4x+7 | pt 2,3 s (2, 3)]]",
         "c": ""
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
         "w": "$x^2 - 4x - 5 = 0$ at the ends",
         "r": "Set $f(x) = 12$ and subtract $12$.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$",
         "r": "Factor, then solve.",
         "m": "A1"
        },
        {
         "w": "$-1 < x < 5$",
         "r": "The parabola opens upward, so it is below $12$ between these values.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 7 -1 15 | fn x^2-4x+7 | dash 0,12 | pt -1,12 nw (−1, 12) | pt 5,12 ne (5, 12)]]",
         "c": ""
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
         "w": "$x = 2 + 3 = 5$ and $x = 2 - 3 = -1$",
         "r": "The solutions are the same distance from the axis, $x = 2$.",
         "m": "M1"
        },
        {
         "w": "$k = f(5) = 25 - 20 + 7$",
         "r": "Substitute one of them.",
         "m": "M1"
        },
        {
         "w": "$k = 12$",
         "r": "Check: $f(-1) = 1 + 4 + 7 = 12$.",
         "m": "A1"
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
       "ok": false
      },
      {
       "t": "The ball travels for $2$ seconds and lands $21$ m away",
       "fb": "The second coordinate is a height, not a distance.",
       "ok": false
      },
      {
       "t": "The ball lands after $21$ seconds",
       "fb": "It lands when $h(t) = 0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 5 0 24 | fn -4.25(x-2)^2+21 ; 0 4.222 | pt 2,21 n (2, 21) | xl time (s) | yl height (m)]]",
       "c": ""
      },
      {
       "w": "Input: time in seconds. Output: height in meters.",
       "r": "Read the units of each coordinate."
      },
      {
       "w": "$(2, 21)$ is the highest point",
       "r": "A path in the air opens downward."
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
       "ok": false
      },
      {
       "t": "Find $x = -\\dfrac{b}{2a}$",
       "fb": "The greatest value is at the vertex.",
       "ok": true
      },
      {
       "t": "Solve $P(x) = 0$",
       "fb": "This gives the prices with no profit.",
       "ok": false
      },
      {
       "t": "Find $P(0)$",
       "fb": "This is the profit when the price is $0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 20 -170 280 | fn -4x^2+80x-150 | pt 10,250 n (10, 250) | xl price x | yl profit]]",
       "c": "The greatest profit is at the vertex."
      },
      {
       "w": "$x = -\\dfrac{80}{2(-4)} = 10$",
       "r": "Find the $x$-coordinate of the vertex."
      },
      {
       "w": "$P(10) = -400 + 800 - 150 = 250$",
       "r": "Substitute to find the greatest profit."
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
       "ok": false
      },
      {
       "t": "The model is wrong",
       "fb": "A model can have values outside its domain.",
       "ok": false
      },
      {
       "t": "The rocket is launched at $t = -0.5$",
       "fb": "The model starts at $t = 0$.",
       "ok": false
      },
      {
       "t": "The rocket lands after $9$ seconds",
       "fb": "Time starts at $t = 0$, so only the positive value has a meaning.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 11 -20 110 | fd -4.4(x+0.5)(x-9) ; -0.5 0 | fn -4.4(x+0.5)(x-9) ; 0 9 | pt -0.5,0 nw −0.5 | pt 9,0 ne 9]]",
       "c": "The solid part, with t ≥ 0, describes the rocket."
      },
      {
       "w": "Domain: $t \\ge 0$",
       "r": "Negative times are before the launch."
      },
      {
       "w": "$t = 9$",
       "r": "At this time the height is $0$ again."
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
         "w": "$-5t^2 + 6t = 0$, so $t(-5t + 6) = 0$",
         "r": "On the ground, $h = 0$. Take out the common factor.",
         "m": "M1"
        },
        {
         "w": "$t = 1.2$ s",
         "r": "$t = 0$ is the start of the jump.",
         "m": "A1"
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
         "h": "Method 1: Axis of symmetry"
        },
        {
         "w": "$t = -\\dfrac{b}{2a} = -\\dfrac{6}{2(-5)} = 0.6$",
         "r": "Find when the frog is at its highest.",
         "m": "M1"
        },
        {
         "w": "$h(0.6) = -5(0.6)^2 + 6(0.6)$",
         "r": "Substitute into the model.",
         "m": "M1"
        },
        {
         "w": "$h = 1.8$ m",
         "r": "$-1.8 + 3.6 = 1.8$.",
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
         "r": "The $y$-coordinate is the height.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 1.5 0 2.2 | fn 6x-5x^2 ; 0 1.2 | pt 0.6,1.8 n (0.6, 1.8) | pt 1.2,0 ne (1.2, 0) | xl time (s) | yl height (m)]]",
         "c": ""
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
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write its height, $h(t)$, in vertex form.",
       "sol": [
        {
         "w": "$h(t) = a(t - 5)^2 + 31$",
         "r": "The vertex is $(5, 31)$.",
         "m": "M1"
        },
        {
         "w": "$6 = a(0 - 5)^2 + 31$, so $25a = -25$ and $a = -1$",
         "r": "At $t = 0$ the height is $6$.",
         "m": "A1"
        },
        {
         "w": "$h(t) = -(t - 5)^2 + 31$",
         "r": "Write the model.",
         "m": "A1"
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
         "h": "Method 1: Square roots"
        },
        {
         "w": "$-(t - 5)^2 + 31 = 0$, so $(t - 5)^2 = 31$",
         "r": "Set $h = 0$ and isolate the square.",
         "m": "M1"
        },
        {
         "w": "$t = 5 \\pm \\sqrt{31}$",
         "r": "Take both square roots.",
         "m": "A1"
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
         "m": "A1"
        },
        {
         "w": "$t = 10.6$ s",
         "r": "The other root is negative, so it is before the start.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 36 | fn -(x-5)^2+31 ; 0 10.568 | pt 0,6 e (0, 6) | pt 5,31 n (5, 31) | pt 10.568,0 ne (10.6, 0) | xl time (s) | yl height (m)]]",
         "c": ""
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
         "w": "$-(t - 5)^2 + 31 = 22$, so $(t - 5)^2 = 9$ and $t = 2$ or $t = 8$",
         "r": "Find when the height is exactly $22$ m.",
         "m": "M1"
        },
        {
         "w": "$8 - 2 = 6$ s",
         "r": "The drone is higher than $22$ m between these times.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 36 | fn -(x-5)^2+31 ; 0 10.568 | ha 22 | pt 2,22 nw (2, 22) | pt 8,22 ne (8, 22) | xl time (s) | yl height (m)]]",
         "c": ""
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
         "w": "Price $200 + 10n$ and tickets $300 - 10n$",
         "r": "Write both amounts after $n$ increases.",
         "m": "M1"
        },
        {
         "w": "$R = (200 + 10n)(300 - 10n)$",
         "r": "Income is price times tickets.",
         "m": "M1"
        },
        {
         "w": "$R = 60\\,000 - 2000n + 3000n - 100n^2 = -100n^2 + 1000n + 60\\,000$",
         "r": "Expand and combine like terms.",
         "m": "A1"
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
         "w": "$n = -\\dfrac{b}{2a} = -\\dfrac{1000}{2(-100)} = 5$",
         "r": "Find the $n$-coordinate of the vertex.",
         "m": "M1"
        },
        {
         "w": "Price $= 200 + 10(5) = 250$ baht",
         "r": "Change $n$ to a price.",
         "m": "A1"
        },
        {
         "w": "$R = 250 \\times 250 = 62\\,500$ baht",
         "r": "Tickets: $300 - 50 = 250$.",
         "m": "A1"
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
         "w": "$-100n^2 + 1000n = 0$, so $-100n(n - 10) = 0$ and $n = 0$ or $n = 10$",
         "r": "Set $R = 60\\,000$.",
         "m": "M1"
        },
        {
         "w": "$0 \\le n \\le 10$",
         "r": "The graph opens downward, so it is above this value between the two solutions.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 14 50000 65000 | fn -100x^2+1000x+60000 ; 0 14 | ha 60000 | pt 5,62500 n (5, 62 500) | pt 10,60000 ne (10, 60 000) | xl n | yl income (baht)]]",
         "c": ""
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
       "ok": false
      },
      {
       "t": "Find the vertex of the parabola",
       "fb": "This is not needed.",
       "ok": false
      },
      {
       "t": "Write $x^2 - 2x = x + 4$",
       "fb": "Both sides equal $y$ at a meeting point.",
       "ok": true
      },
      {
       "t": "Write $x^2 - 2x = 0$ and $x + 4 = 0$",
       "fb": "This finds where each graph meets the $x$-axis.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 6 -3 11 | fn x^2-2x | dash 1,4 | pt 4,8 e (4, 8) | pt -1,3 w (−1, 3)]]",
       "c": "At each meeting point the two y-values are equal."
      },
      {
       "w": "$x^2 - 3x - 4 = 0$",
       "r": "Subtract $x$ and $4$ from both sides."
      },
      {
       "w": "$(x - 4)(x + 1) = 0$, so $x = 4$ or $x = -1$",
       "r": "Factor and solve."
      },
      {
       "w": "$(4, 8)$ and $(-1, 3)$",
       "r": "Substitute into $y = x + 4$."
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
       "ok": false
      },
      {
       "t": "The line and the parabola do not meet",
       "fb": "There are no real solutions.",
       "ok": true
      },
      {
       "t": "They meet at one point",
       "fb": "This needs a discriminant of $0$.",
       "ok": false
      },
      {
       "t": "They meet at two points",
       "fb": "This needs a positive discriminant.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 5 -3 8 | fn x^2-2x+3 | dash 1,-2]]",
       "c": "An example of a line that misses the parabola."
      },
      {
       "w": "$b^2 - 4ac < 0$",
       "r": "The equation has no real solution."
      },
      {
       "w": "No meeting point",
       "r": "Each real solution is the $x$-coordinate of a meeting point."
      }
     ],
     "marks": 1
    },
    {
     "id": "r6-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves a line and parabola system and gives the answer \"$x = 2$ and $x = 5$\". What is missing?",
     "opts": [
      {
       "t": "Nothing is missing",
       "fb": "Two unknowns need two values for each solution.",
       "ok": false
      },
      {
       "t": "The vertex",
       "fb": "The vertex is usually not a solution.",
       "ok": false
      },
      {
       "t": "A third solution",
       "fb": "A line and a parabola meet at most twice.",
       "ok": false
      },
      {
       "t": "The $y$-coordinate for each $x$",
       "fb": "Each solution of a system is a point.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Substitute $x = 2$ into the line",
       "r": "The line is easier to use than the parabola."
      },
      {
       "w": "Substitute $x = 5$ into the line",
       "r": "Write both answers as points $(x, y)$."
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
         "w": "$x^2 = 2x + 8$, so $x^2 - 2x - 8 = 0$",
         "r": "Set the two expressions for $y$ equal, then make one side $0$.",
         "m": "M1"
        },
        {
         "w": "$(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$",
         "r": "Factor, then set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "w": "$y = 2(4) + 8 = 16$ and $y = 2(-2) + 8 = 4$",
         "r": "Substitute each $x$ into the line.",
         "m": "M1"
        },
        {
         "w": "$(4, 16)$ and $(-2, 4)$",
         "r": "Check in $y = x^2$: $4^2 = 16$ and $(-2)^2 = 4$.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 7 -2 20 | fn x^2 | dash 2,8 | pt 4,16 e (4, 16) | pt -2,4 w (−2, 4)]]",
         "c": ""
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
         "w": "$(-2, 0)$",
         "r": "Read the first meeting point.",
         "m": "A1"
        },
        {
         "w": "$(1, 3)$",
         "r": "Read the second meeting point.",
         "m": "A1"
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
         "w": "$x^2 + 3x - 4 = -x + 1$, so $x^2 + 4x - 5 = 0$",
         "r": "Set the expressions equal. Add $x$ and subtract $1$.",
         "m": "M1"
        },
        {
         "w": "$(x + 5)(x - 1) = 0$, so $x = -5$ or $x = 1$",
         "r": "Factor and solve.",
         "m": "A1"
        },
        {
         "w": "$y = -(-5) + 1 = 6$ and $y = -1 + 1 = 0$",
         "r": "Substitute into the line.",
         "m": "M1"
        },
        {
         "w": "$(-5, 6)$ and $(1, 0)$",
         "r": "Write each solution as a point.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 3 -8 9 | fn x^2+3x-4 | dash -1,1 | pt -5,6 e (−5, 6) | pt 1,0 ne (1, 0)]]",
         "c": ""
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
         "w": "$y = 2x$",
         "r": "Write the line with $y$ alone.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 4x + 9 = 2x$, so $x^2 - 6x + 9 = 0$",
         "r": "Set the expressions equal and make one side $0$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)^2 = 0$, so $x = 3$",
         "r": "The left side is a perfect square, so there is one solution.",
         "m": "A1"
        },
        {
         "w": "$(3, 6)$",
         "r": "$y = 2(3)$. The line touches the parabola at this point.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 7 -1 14 | fn x^2-4x+9 | dash 2,0 | pt 3,6 se (3, 6)]]",
         "c": "The line touches the parabola at one point."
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
         "w": "$x^2 - 2x + 3 = 2x + k$, so $x^2 - 4x + (3 - k) = 0$",
         "r": "Set the expressions equal and make one side $0$.",
         "m": "M1"
        },
        {
         "w": "$(-4)^2 - 4(1)(3 - k) = 0$",
         "r": "One meeting point means that the discriminant is $0$.",
         "m": "M1"
        },
        {
         "w": "$16 - 12 + 4k = 0$, so $k = -1$",
         "r": "Expand, then solve.",
         "m": "A1"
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
         "w": "$x^2 - 4x + 4 = 0$, so $(x - 2)^2 = 0$ and $x = 2$",
         "r": "Substitute $k = -1$.",
         "m": "M1"
        },
        {
         "w": "$y = 2(2) - 1 = 3$, so $(2, 3)$",
         "r": "Use the line.",
         "m": "A1"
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
         "w": "$x^2 - 4x - 5 = 0$",
         "r": "Substitute $k = 8$: $3 - 8 = -5$.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$",
         "r": "Factor and solve.",
         "m": "A1"
        },
        {
         "w": "$(5, 18)$ and $(-1, 6)$",
         "r": "Use $y = 2x + 8$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 7 -4 21 | fn x^2-2x+3 | dash 2,-1 | dash 2,8 | pt 2,3 se (2, 3) | pt 5,18 e (5, 18) | pt -1,6 w (−1, 6)]]",
         "c": "The lower line has k = −1 and the upper line has k = 8."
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
   "id": "r6-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which function has the graph of $y = x^2$ moved right $1$ and down $6$?",
   "opts": [
    {
     "t": "$y = (x - 6)^2 - 1$",
     "fb": "This moves right $6$ and down $1$.",
     "ok": false
    },
    {
     "t": "$y = (x - 1)^2 - 6$",
     "fb": "The vertex is $(1, -6)$.",
     "ok": true
    },
    {
     "t": "$y = (x + 1)^2 - 6$",
     "fb": "This moves left $1$.",
     "ok": false
    },
    {
     "t": "$y = (x - 1)^2 + 6$",
     "fb": "This moves up $6$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 6 -7 6 | fn (x-1)^2-6 | fd x^2 | pt 1,-6 se (1, −6)]]",
     "c": "The dashed graph is y = x²."
    },
    {
     "w": "Vertex: $(0 + 1, 0 - 6) = (1, -6)$",
     "r": "Move the vertex."
    },
    {
     "w": "$y = (x - 1)^2 - 6$",
     "r": "Put $h = 1$ and $k = -6$ into vertex form."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r6-s-m2",
   "type": "mcq",
   "kind": "First step",
   "stem": "The vertex is $(4, -1)$ and another point is $(6, 11)$. Which equation finds $a$?",
   "opts": [
    {
     "t": "$-1 = a(4 - 6)^2 + 11$",
     "fb": "The point and the vertex are swapped.",
     "ok": false
    },
    {
     "t": "$11 = a(6 - 4) - 1$",
     "fb": "The bracket must be squared.",
     "ok": false
    },
    {
     "t": "$11 = a(6 - 4)^2 - 1$",
     "fb": "The vertex gives $h$ and $k$, and the other point gives $x$ and $y$.",
     "ok": true
    },
    {
     "t": "$11 = a(6 + 4)^2 - 1$",
     "fb": "$h = 4$ gives $x - 4$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$y = a(x - 4)^2 - 1$",
     "r": "Put the vertex into vertex form."
    },
    {
     "w": "$11 = 4a - 1$, so $a = 3$",
     "r": "Substitute $(6, 11)$ and solve."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r6-s-m3",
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
     "ok": false
    },
    {
     "t": "$x = 6$",
     "fb": "This is half of the distance between the intercepts.",
     "ok": false
    },
    {
     "t": "$x = -5$",
     "fb": "$-5$ is the stretch factor.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 12 -40 210 | fn -5(x+2)(x-10) | va 4 | pt -2,0 nw −2 | pt 10,0 ne 10]]",
     "c": ""
    },
    {
     "w": "Intercepts: $-2$ and $10$",
     "r": "Set each factor equal to $0$."
    },
    {
     "w": "$x = \\dfrac{-2 + 10}{2} = 4$",
     "r": "Find the mean."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "r6-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student says that $y = -3x^2 + 6x + 1$ has its axis at $x = -1$. What went wrong?",
   "opts": [
    {
     "t": "They should use $c$",
     "fb": "The axis depends on $a$ and $b$ only.",
     "ok": false
    },
    {
     "t": "They should divide by $a$ only",
     "fb": "The formula divides by $2a$.",
     "ok": false
    },
    {
     "t": "Nothing went wrong",
     "fb": "The heights at $x = 0$ and $x = 2$ are both $1$, so the axis is $x = 1$.",
     "ok": false
    },
    {
     "t": "They lost a minus sign: $-\\dfrac{6}{2(-3)} = 1$",
     "fb": "Two negatives make a positive.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[plot -2 4 -8 6 | fn -3x^2+6x+1 | va 1 | pt 1,4 ne (1, 4)]]",
     "c": ""
    },
    {
     "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{6}{2(-3)}$",
     "r": "Substitute $a = -3$ and $b = 6$."
    },
    {
     "w": "$x = -\\dfrac{6}{-6} = 1$",
     "r": "Work out the bottom first."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "r6-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "You need the zeros of a quadratic function without any more working. Which form do you want?",
   "opts": [
    {
     "t": "$y = ax^2 + bx + c$",
     "fb": "This shows the $y$-intercept.",
     "ok": false
    },
    {
     "t": "Any form, because they are equal",
     "fb": "They are equal, but each one shows something different.",
     "ok": false
    },
    {
     "t": "$y = a(x - p)(x - q)$",
     "fb": "The zeros are $p$ and $q$.",
     "ok": true
    },
    {
     "t": "$y = a(x - h)^2 + k$",
     "fb": "This shows the vertex.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$a(x - p)(x - q) = 0$",
     "r": "Zeros are where $y = 0$."
    },
    {
     "w": "$x = p$ or $x = q$",
     "r": "Each factor gives one zero."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r6-s-m6",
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
     "t": "$-9 < x < -2$",
     "fb": "The zeros are $2$ and $9$.",
     "ok": false
    },
    {
     "t": "$x < 9$",
     "fb": "At $x = 0$, $f(0) = 18$ is positive.",
     "ok": false
    },
    {
     "t": "$x < 2$ or $x > 9$",
     "fb": "The graph is above the axis there.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot 0 11 -14 12 | fn (x-2)(x-9) | under (x-2)(x-9) ; 2 9 | pt 2,0 ne 2 | pt 9,0 nw 9]]",
     "c": "The graph is below the x-axis between 2 and 9."
    },
    {
     "w": "Zeros: $2$ and $9$",
     "r": "Set each factor equal to $0$."
    },
    {
     "w": "$f(5) = 3 \\times (-4) = -12 < 0$",
     "r": "Test a value between the zeros."
    },
    {
     "w": "$2 < x < 9$",
     "r": "The sign stays the same between the zeros."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "r6-s-m7",
   "type": "mcq",
   "kind": "Definition",
   "stem": "For a ball with height $h(t)$, what does $h(0)$ give?",
   "opts": [
    {
     "t": "The greatest height",
     "fb": "That is at the vertex.",
     "ok": false
    },
    {
     "t": "The height at the start",
     "fb": "At the start, $t = 0$.",
     "ok": true
    },
    {
     "t": "The time when the ball lands",
     "fb": "That is a solution of $h(t) = 0$.",
     "ok": false
    },
    {
     "t": "The speed of the ball",
     "fb": "$h$ gives a height, not a speed.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$t = 0$ is the start",
     "r": "The input is time."
    },
    {
     "w": "$h(0)$ is the height at that time",
     "r": "On a graph, it is the vertical intercept."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r6-s-m8",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "At most how many points can a line and a parabola share?",
   "opts": [
    {
     "t": "$3$",
     "fb": "A quadratic equation cannot have three solutions.",
     "ok": false
    },
    {
     "t": "$1$",
     "fb": "A line can cut through a parabola twice.",
     "ok": false
    },
    {
     "t": "There is no limit",
     "fb": "That is possible only for two equal graphs.",
     "ok": false
    },
    {
     "t": "$2$",
     "fb": "Setting them equal gives a quadratic equation, which has at most two solutions.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 5 -4 9 | fn x^2 | dash 1,4 | dash 2,-1 | dash 0.5,-2]]",
     "c": "A line can meet a parabola at 2, 1 or 0 points."
    },
    {
     "w": "$ax^2 + bx + c = mx + d$",
     "r": "Set the two expressions equal."
    },
    {
     "w": "This is a quadratic equation in $x$",
     "r": "It has $0$, $1$ or $2$ real solutions."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "r6-s-f1",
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
       "w": "Vertical stretch by a factor of $2$",
       "r": "$a = 2$.",
       "m": "A1"
      },
      {
       "w": "Shift left $3$",
       "r": "$h = -3$.",
       "m": "A1"
      },
      {
       "w": "Shift down $5$",
       "r": "$k = -5$.",
       "m": "A1"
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
       "w": "Vertex $(-3, -5)$",
       "r": "Start at $(h, k)$.",
       "m": "A1"
      },
      {
       "w": "$(-2, -3)$, $(-4, -3)$, $(-1, 3)$ and $(-5, 3)$",
       "r": "Over $1$: up $2$. Over $2$: up $8$.",
       "m": "M1"
      },
      {
       "w": "[[plot -7 2 -6 6 | grid | fn 2(x+3)^2-5 | pt -3,-5 se (−3, −5) | pt -1,3 e (−1, 3) | pt -5,3 w (−5, 3)]]",
       "r": "Join the points with a smooth curve.",
       "m": "A1"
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
   "id": "r6-s-f2",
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
       "w": "$y = a(x + 2)^2 + 9$",
       "r": "Put the vertex into vertex form.",
       "m": "M1"
      },
      {
       "w": "$-3 = a(0 + 2)^2 + 9$, so $4a = -12$ and $a = -3$",
       "r": "Substitute $(0, -3)$ and solve.",
       "m": "A1"
      },
      {
       "w": "$y = -3(x + 2)^2 + 9$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 2 -7 11 | fn -3(x+2)^2+9 | pt -2,9 n (−2, 9) | pt 0,-3 e (0, −3)]]",
       "c": ""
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
   "id": "r6-s-f3",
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
       "w": "$y = a(x + 3)(x - 1)$",
       "r": "Each root gives a factor.",
       "m": "M1"
      },
      {
       "w": "$10 = a(2 + 3)(2 - 1)$, so $5a = 10$ and $a = 2$",
       "r": "Substitute the point and solve.",
       "m": "A1"
      },
      {
       "w": "$y = 2(x + 3)(x - 1)$",
       "r": "Write the equation.",
       "m": "A1"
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
       "w": "$x = \\dfrac{-3 + 1}{2} = -1$",
       "r": "The axis is halfway between the roots.",
       "m": "M1"
      },
      {
       "w": "$y = 2(2)(-2) = -8$, so $(-1, -8)$",
       "r": "Substitute $x = -1$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 4 -10 13 | fn 2(x+3)(x-1) | pt -3,0 sw (−3, 0) | pt 1,0 se (1, 0) | pt 2,10 w (2, 10) | pt -1,-8 s (−1, −8)]]",
       "c": ""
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
   "id": "r6-s-f4",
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
       "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{-6}{2(1)} = 3$",
       "r": "Find the axis with $a = 1$ and $b = -6$.",
       "m": "M1"
      },
      {
       "w": "$y = 3^2 - 6(3) + 4 = 9 - 18 + 4 = -5$",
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
       "r": "Put $x = 0$, then reflect across $x = 3$.",
       "m": "A1"
      },
      {
       "w": "[[plot -2 8 -6 7 | grid | fn x^2-6x+4 | va 3 | pt 3,-5 se (3, −5) | pt 0,4 w (0, 4) | pt 6,4 e (6, 4)]]",
       "r": "Draw a smooth curve through the points.",
       "m": "A1"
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
   "id": "r6-s-f5",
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
       "h": "Method 1: Complete the square"
      },
      {
       "w": "$y = 4(x^2 + 2x) - 1$",
       "r": "Take $4$ out of the first two terms.",
       "m": "M1"
      },
      {
       "w": "$y = 4(x^2 + 2x + 1 - 1) - 1$",
       "r": "Halve $2$ and square it. Add and subtract $1$.",
       "m": "M1"
      },
      {
       "w": "$y = 4(x + 1)^2 - 4 - 1$",
       "r": "$4 \\times (-1) = -4$.",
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
       "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{8}{2(4)} = -1$",
       "r": "Find the axis with $a = 4$ and $b = 8$.",
       "m": "M1"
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
       "r": "Use $a = 4$ with the vertex $(-1, -5)$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 2 -6 8 | fn 4(x+1)^2-5 | pt -1,-5 se (−1, −5)]]",
       "c": ""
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
   "id": "r6-s-f6",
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
       "w": "$(x + 6)(x - 4) = 0$, so $x = -6$ or $x = 4$",
       "r": "Find the zeros.",
       "m": "M1"
      },
      {
       "w": "The graph opens upward",
       "r": "So it is below the axis between the zeros.",
       "m": "M1"
      },
      {
       "w": "$-6 \\le x \\le 4$",
       "r": "Include the zeros.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 6 -28 12 | fn x^2+2x-24 | under x^2+2x-24 ; -6 4 | pt -6,0 ne (−6, 0) | pt 4,0 nw (4, 0)]]",
       "c": ""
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
       "w": "$x^2 + 2x - 15 = 0$, so $(x + 5)(x - 3) = 0$",
       "r": "Add $9$ to both sides, then factor.",
       "m": "M1"
      },
      {
       "w": "$x = -5$ or $x = 3$",
       "r": "Set each factor equal to $0$.",
       "m": "A1"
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
   "id": "r6-s-f7",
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
       "w": "$-0.4x(x - 8) = 0$",
       "r": "Set $h = 0$ and take out $-0.4x$.",
       "m": "M1"
      },
      {
       "w": "$x = 8$ m",
       "r": "$x = 0$ is the nozzle itself.",
       "m": "A1"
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
       "h": "Method 1: Symmetry"
      },
      {
       "w": "$x = \\dfrac{0 + 8}{2} = 4$",
       "r": "The highest point is halfway.",
       "m": "M1"
      },
      {
       "w": "$h(4) = -0.4(16) + 3.2(4) = 6.4$ m",
       "r": "Substitute $x = 4$.",
       "m": "A1"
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
   "id": "r6-s-f8",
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
       "w": "$x^2 - x - 6 = 3x - 1$, so $x^2 - 4x - 5 = 0$",
       "r": "Set the expressions equal and make one side $0$.",
       "m": "M1"
      },
      {
       "w": "$(x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$",
       "r": "Factor and solve.",
       "m": "A1"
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
   "id": "r6-s-f9",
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
       "w": "$-(x^2 + 2x - 8) = -(x + 4)(x - 2)$",
       "r": "Take out $-1$, then factor.",
       "m": "M1"
      },
      {
       "w": "$x = -4$ and $x = 2$",
       "r": "Set each factor equal to $0$.",
       "m": "A1"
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
       "w": "$-(x^2 + 2x + 1 - 1) + 8$",
       "r": "Take $-1$ out of the first two terms and complete the square.",
       "m": "M1"
      },
      {
       "w": "$-(x + 1)^2 + 1 + 8$",
       "r": "$-1 \\times (-1) = +1$.",
       "m": "A1"
      },
      {
       "w": "$-(x + 1)^2 + 9$",
       "r": "Combine the numbers.",
       "m": "A1"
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
       "w": "Vertex $(-1, 9)$ and $y$-intercept $(0, 8)$",
       "r": "Read them from vertex form and standard form.",
       "m": "A1"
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
       "w": "From $(-1, 9)$ to $(0, 0)$",
       "r": "Compare the two vertices.",
       "m": "M1"
      },
      {
       "w": "Right $1$ and down $9$",
       "r": "The result is $y = -x^2$.",
       "m": "A1"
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
   "id": "r6-s-f10",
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
       "w": "$y = a(x - 4)^2 + 4$",
       "r": "The vertex is $(4, 4)$.",
       "m": "M1"
      },
      {
       "w": "$2 = a(0 - 4)^2 + 4$, so $16a = -2$ and $a = -\\dfrac{1}{8}$",
       "r": "The ball starts at $(0, 2)$.",
       "m": "A1"
      },
      {
       "w": "$y = -\\dfrac{1}{8}(x - 4)^2 + 4$",
       "r": "Write the model.",
       "m": "A1"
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
       "m": "A1"
      },
      {
       "w": "$x = 6.76$ $(6.7568\\ldots)$ m",
       "r": "On the way down $x > 4$, so use $+$.",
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
       "m": "A1"
      },
      {
       "w": "$x = 6.76$ m",
       "r": "Use the second point, on the way down.",
       "m": "A1"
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
       "w": "$y = -\\dfrac{1}{8}(1 - 4)^2 + 4$",
       "r": "Substitute $x = 1$.",
       "m": "M1"
      },
      {
       "w": "$y = -\\dfrac{9}{8} + 4 = 2.875$ m",
       "r": "Work out the height of the ball.",
       "m": "A1"
      },
      {
       "w": "Yes, because $2.875 > 2.8$",
       "r": "The ball is $0.075$ m higher.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 9 0 6 | fn -1/8*(x-4)^2+4 ; 0 9 | seg 1,0 1,2.8 | pt 1,2.875 nw | pt 4,4 n (4, 4) | pt 6.757,3.05 ne (6.76, 3.05) | tag 1,1.4 e defender | xl distance (m) | yl height (m)]]",
       "c": ""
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
       "w": "$-\\dfrac{1}{8}(x - 4)^2 + 4 = -\\dfrac{1}{4}x + 5.5$",
       "r": "At a meeting point the heights are equal.",
       "m": "M1"
      },
      {
       "w": "$(x - 4)^2 - 32 = 2x - 44$, so $x^2 - 10x + 28 = 0$",
       "r": "Multiply every term by $-8$, then expand and make one side $0$.",
       "m": "A1"
      },
      {
       "w": "$b^2 - 4ac = 100 - 112 = -12 < 0$, so they do not meet",
       "r": "There is no real solution.",
       "m": "R1"
      },
      {
       "f": "[[plot 0 9 0 6 | fn -1/8*(x-4)^2+4 ; 0 9 | dash -0.25,5.5 | xl distance (m) | yl height (m)]]",
       "c": ""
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
