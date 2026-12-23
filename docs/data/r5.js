window.UNITS=window.UNITS||{};
window.UNITS.r5={
 "id": "r5",
 "no": 5,
 "title": "Quadratic Equations",
 "pages": [
  {
   "n": 1,
   "title": "Simplifying radicals",
   "skills": "4.01",
   "topic": "Radicals",
   "uses": [],
   "goal": "Take square factors out of a square root, and take the root of a fraction.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p1-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to simplify $\\sqrt{72}$?",
     "opts": [
      {
       "t": "Write it as $\\sqrt{8 \\times 9}$ and stop at $3\\sqrt{8}$",
       "fb": "$8$ still contains the square factor $4$.",
       "ok": false
      },
      {
       "t": "Write it as $\\sqrt{70} + \\sqrt{2}$",
       "fb": "A root cannot be split over addition.",
       "ok": false
      },
      {
       "t": "Divide $72$ by $2$",
       "fb": "A square root is not half of a number.",
       "ok": false
      },
      {
       "t": "Write it as $\\sqrt{36 \\times 2}$",
       "fb": "$36$ is the greatest square that divides $72$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{72} = \\sqrt{36 \\times 2}$",
       "r": "Look for the greatest perfect square factor."
      },
      {
       "w": "$= \\sqrt{36} \\times \\sqrt{2}$",
       "r": "Use $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$."
      },
      {
       "w": "$= 6\\sqrt{2}$",
       "r": "$\\sqrt{36} = 6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\sqrt{9 + 16} = 3 + 4 = 7$. What is wrong?",
     "opts": [
      {
       "t": "The answer should be $\\sqrt{7}$",
       "fb": "Add the numbers under the root first.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "$7^2 = 49$, but $9 + 16 = 25$.",
       "ok": false
      },
      {
       "t": "$\\sqrt{9}$ is not $3$",
       "fb": "$\\sqrt9 = 3$ is right.",
       "ok": false
      },
      {
       "t": "A root cannot be split over a sum",
       "fb": "$\\sqrt{9 + 16} = \\sqrt{25} = 5$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{9 + 16} = \\sqrt{25}$",
       "r": "Work out the sum under the root first."
      },
      {
       "w": "$= 5$",
       "r": "The rule $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ is for products only."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which expression is in simplest form?",
     "opts": [
      {
       "t": "$\\sqrt{\\dfrac{3}{4}}$",
       "fb": "A simplified radical has no fraction under the root. This is $\\tfrac{\\sqrt3}{2}$.",
       "ok": false
      },
      {
       "t": "$5\\sqrt{6}$",
       "fb": "$6$ has no square factor other than $1$.",
       "ok": true
      },
      {
       "t": "$2\\sqrt{12}$",
       "fb": "$12 = 4 \\times 3$, so this is $4\\sqrt3$.",
       "ok": false
      },
      {
       "t": "$\\sqrt{45}$",
       "fb": "$45 = 9 \\times 5$, so this is $3\\sqrt5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$6 = 2 \\times 3$",
       "r": "No prime appears twice, so $6$ has no perfect square factor."
      },
      {
       "w": "$5\\sqrt{6}$",
       "r": "There is also no fraction under the root and no root in a denominator."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Square factors",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{50}$",
       "sol": [
        {
         "w": "$\\sqrt{25 \\times 2}$",
         "r": "$25$ is the greatest square that divides $50$.",
         "m": "M1"
        },
        {
         "w": "$5\\sqrt{2}$",
         "r": "$\\sqrt{25} = 5$.",
         "m": "A1"
        }
       ],
       "ans": "$5\\sqrt{2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$3\\sqrt{48}$",
       "sol": [
        {
         "w": "$3\\sqrt{16 \\times 3} = 3 \\times 4\\sqrt{3}$",
         "r": "$16$ is the greatest square that divides $48$.",
         "m": "M1"
        },
        {
         "w": "$12\\sqrt{3}$",
         "r": "Multiply the numbers outside the root.",
         "m": "A1"
        }
       ],
       "ans": "$12\\sqrt{3}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\sqrt{\\dfrac{7}{16}}$",
       "sol": [
        {
         "w": "$\\dfrac{\\sqrt{7}}{\\sqrt{16}}$",
         "r": "Use $\\sqrt{\\tfrac{a}{b}} = \\tfrac{\\sqrt a}{\\sqrt b}$.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{\\sqrt{7}}{4}$",
         "r": "$\\sqrt{16} = 4$, and $\\sqrt7$ is already simple.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{\\sqrt{7}}{4}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r5-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "With variables",
     "stem": "Simplify. All the variables are positive.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{20x^2y}$",
       "sol": [
        {
         "w": "$\\sqrt{4 \\times 5 \\times x^2 \\times y}$",
         "r": "Look for square factors in the number and in the variables.",
         "m": "M1"
        },
        {
         "w": "$2x\\sqrt{5y}$",
         "r": "$\\sqrt4 = 2$ and $\\sqrt{x^2} = x$.",
         "m": "A1"
        }
       ],
       "ans": "$2x\\sqrt{5y}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\sqrt{98a^3}$",
       "sol": [
        {
         "w": "$\\sqrt{49 \\times 2 \\times a^2 \\times a}$",
         "r": "$98 = 49 \\times 2$ and $a^3 = a^2 \\times a$.",
         "m": "M1"
        },
        {
         "w": "$\\sqrt{49} \\times \\sqrt{a^2} \\times \\sqrt{2a}$",
         "r": "Separate the square factors.",
         "m": "M1"
        },
        {
         "w": "$7a\\sqrt{2a}$",
         "r": "Take the root of each square.",
         "m": "A1"
        }
       ],
       "ans": "$7a\\sqrt{2a}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\sqrt{\\dfrac{5x}{45x^3}}$",
       "sol": [
        {
         "w": "$\\sqrt{\\dfrac{1}{9x^2}}$",
         "r": "Simplify the fraction under the root first.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{1}{3x}$",
         "r": "Take the root of the top and of the bottom.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{1}{3x}$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r5-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Compare and explain",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Put $4\\sqrt{3}$, $\\; 7$ and $3\\sqrt{5}$ in order, from least to greatest, without a calculator.",
       "sol": [
        {
         "w": "$4\\sqrt{3} = \\sqrt{16 \\times 3} = \\sqrt{48}$, $\\; 7 = \\sqrt{49}$, $\\; 3\\sqrt{5} = \\sqrt{45}$",
         "r": "Write each number as one square root.",
         "m": "M1"
        },
        {
         "w": "$3\\sqrt{5} < 4\\sqrt{3} < 7$",
         "r": "$45 < 48 < 49$.",
         "m": "A1"
        }
       ],
       "ans": "$3\\sqrt{5}$, $4\\sqrt{3}$, $7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The area of a square is $108$ cm$^2$. Find its perimeter in simplest radical form.\n\n[[geo auto 130 130 | poly 0,0 5,0 5,5 0,5 | name 2.5,2.5 108 cm²]]",
       "sol": [
        {
         "w": "Side $= \\sqrt{108} = \\sqrt{36 \\times 3} = 6\\sqrt{3}$ cm",
         "r": "The side is the square root of the area.",
         "m": "M1"
        },
        {
         "w": "$P = 4 \\times 6\\sqrt{3} = 24\\sqrt{3}$ cm",
         "r": "Multiply the side by $4$.",
         "m": "A1"
        }
       ],
       "ans": "$24\\sqrt{3}$ cm"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the smallest whole number $n > 1$ for which $\\sqrt{18n}$ is a whole number, and the next one.",
       "sol": [
        {
         "w": "$18n = 9 \\times 2n$, so $\\sqrt{18n} = 3\\sqrt{2n}$",
         "r": "Take out the square factor.",
         "m": "M1"
        },
        {
         "w": "$2n$ must be a perfect square: $n = 2$ gives $\\sqrt{36} = 6$",
         "r": "$2 \\times 2 = 4$ is a square.",
         "m": "A1"
        },
        {
         "w": "$n = 8$ gives $\\sqrt{144} = 12$",
         "r": "The next even square is $16 = 2 \\times 8$.",
         "m": "A1"
        }
       ],
       "ans": "$n = 2$, then $n = 8$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Operations with radicals",
   "skills": "4.02, 4.03",
   "topic": "Radicals",
   "uses": [
    1
   ],
   "goal": "Add, subtract and multiply radicals, and remove roots from denominators.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which can be combined into one term?",
     "opts": [
      {
       "t": "$5\\sqrt{3} + 2\\sqrt{5}$",
       "fb": "The roots are different and already simple.",
       "ok": false
      },
      {
       "t": "$5 + 2\\sqrt{3}$",
       "fb": "A whole number and a root are not like terms.",
       "ok": false
      },
      {
       "t": "$\\sqrt{3} + \\sqrt{7}$",
       "fb": "This is not $\\sqrt{10}$.",
       "ok": false
      },
      {
       "t": "$5\\sqrt{3} + 2\\sqrt{3}$",
       "fb": "The roots are the same, so add the numbers in front: $7\\sqrt3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$5\\sqrt{3} + 2\\sqrt{3} = (5 + 2)\\sqrt{3}$",
       "r": "Treat $\\sqrt3$ like a variable."
      },
      {
       "w": "$7\\sqrt{3}$",
       "r": "Only like radicals combine."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What do you multiply by to rationalize the denominator of $\\dfrac{4}{\\sqrt{6}}$?",
     "opts": [
      {
       "t": "$\\dfrac{4}{4}$",
       "fb": "This does not remove the root.",
       "ok": false
      },
      {
       "t": "$\\dfrac{\\sqrt{6}}{\\sqrt{6}}$",
       "fb": "This equals $1$, and $\\sqrt6 \\times \\sqrt6 = 6$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{6}{6}$",
       "fb": "The root would stay in the denominator.",
       "ok": false
      },
      {
       "t": "$\\sqrt{6}$",
       "fb": "Multiplying only the top changes the value.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{4}{\\sqrt{6}} \\times \\dfrac{\\sqrt{6}}{\\sqrt{6}} = \\dfrac{4\\sqrt{6}}{6}$",
       "r": "Multiply the top and the bottom by the same root."
      },
      {
       "w": "$\\dfrac{2\\sqrt{6}}{3}$",
       "r": "Divide $4$ and $6$ by $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $\\sqrt{8} + \\sqrt{2} = \\sqrt{10}$. What is the correct value?",
     "opts": [
      {
       "t": "$4$",
       "fb": "This is $\\sqrt8 \\times \\sqrt2$.",
       "ok": false
      },
      {
       "t": "$\\sqrt{10}$",
       "fb": "Roots do not add in this way.",
       "ok": false
      },
      {
       "t": "$3\\sqrt{2}$",
       "fb": "$\\sqrt8 = 2\\sqrt2$, and $2\\sqrt2 + \\sqrt2 = 3\\sqrt2$.",
       "ok": true
      },
      {
       "t": "$5\\sqrt{2}$",
       "fb": "$\\sqrt8$ is $2\\sqrt2$, not $4\\sqrt2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$",
       "r": "Simplify first. The roots may become the same."
      },
      {
       "w": "$2\\sqrt{2} + \\sqrt{2} = 3\\sqrt{2}$",
       "r": "Combine like radicals."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Add, subtract, multiply",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{27} + 4\\sqrt{3}$",
       "sol": [
        {
         "w": "$\\sqrt{9 \\times 3} + 4\\sqrt{3} = 3\\sqrt{3} + 4\\sqrt{3}$",
         "r": "Simplify $\\sqrt{27}$ first.",
         "m": "M1"
        },
        {
         "w": "$7\\sqrt{3}$",
         "r": "Combine like radicals.",
         "m": "A1"
        }
       ],
       "ans": "$7\\sqrt{3}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\sqrt{6} \\times \\sqrt{10}$",
       "sol": [
        {
         "w": "$\\sqrt{60} = \\sqrt{4 \\times 15}$",
         "r": "Use $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$, then look for a square factor.",
         "m": "M1"
        },
        {
         "w": "$2\\sqrt{15}$",
         "r": "$\\sqrt4 = 2$.",
         "m": "A1"
        }
       ],
       "ans": "$2\\sqrt{15}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r5-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rationalize and expand",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{10}{\\sqrt{5}}$",
       "sol": [
        {
         "w": "$\\dfrac{10}{\\sqrt{5}} \\times \\dfrac{\\sqrt{5}}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5}$",
         "r": "Multiply the top and the bottom by $\\sqrt5$.",
         "m": "M1"
        },
        {
         "w": "$2\\sqrt{5}$",
         "r": "Divide $10$ by $5$.",
         "m": "A1"
        }
       ],
       "ans": "$2\\sqrt{5}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$\\sqrt{\\dfrac{9}{8}}$",
       "sol": [
        {
         "w": "$\\dfrac{\\sqrt{9}}{\\sqrt{8}} = \\dfrac{3}{2\\sqrt{2}}$",
         "r": "Take the root of the top and of the bottom, and simplify.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3}{2\\sqrt{2}} \\times \\dfrac{\\sqrt{2}}{\\sqrt{2}}$",
         "r": "Multiply by $\\tfrac{\\sqrt2}{\\sqrt2}$ to remove the root from the bottom.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{3\\sqrt{2}}{4}$",
         "r": "$2 \\times 2 = 4$ on the bottom.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac{3\\sqrt{2}}{4}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$\\sqrt{2}\\left(5 - \\sqrt{8}\\right)$",
       "sol": [
        {
         "w": "$5\\sqrt{2} - \\sqrt{16}$",
         "r": "Multiply both terms by $\\sqrt2$.",
         "m": "M1"
        },
        {
         "w": "$5\\sqrt{2} - 4$",
         "r": "$\\sqrt{16} = 4$. The two terms are not like terms.",
         "m": "A1"
        }
       ],
       "ans": "$5\\sqrt{2} - 4$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r5-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two-term brackets",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Expand and simplify $(3 + \\sqrt{7})(3 - \\sqrt{7})$.",
       "sol": [
        {
         "w": "$3^2 - (\\sqrt{7})^2$",
         "r": "Use $(a + b)(a - b) = a^2 - b^2$.",
         "m": "M1"
        },
        {
         "w": "$9 - 7 = 2$",
         "r": "The answer has no root.",
         "m": "A1"
        }
       ],
       "ans": "$2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Use part (a) to rationalize the denominator of $\\dfrac{4}{3 + \\sqrt{7}}$.",
       "sol": [
        {
         "w": "$\\dfrac{4}{3 + \\sqrt{7}} \\times \\dfrac{3 - \\sqrt{7}}{3 - \\sqrt{7}}$",
         "r": "Multiply the top and the bottom by the bracket with the other sign.",
         "m": "M1"
        },
        {
         "w": "$\\dfrac{4(3 - \\sqrt{7})}{2}$",
         "r": "The denominator is $2$, from part (a).",
         "m": "A1"
        },
        {
         "w": "$6 - 2\\sqrt{7}$",
         "r": "Divide $4$ by $2$, then expand.",
         "m": "A1"
        }
       ],
       "ans": "$6 - 2\\sqrt{7}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "A rectangle has sides $(\\sqrt{12} + 1)$ cm and $(\\sqrt{12} - 1)$ cm. Find its area and its perimeter.\n\n[[geo auto 220 120 | poly 0,0 8,0 8,4.6 0,4.6 | side 8,0 0,0 √12 + 1 | side 8,4.6 8,0 √12 − 1]]",
       "sol": [
        {
         "w": "Area $= (\\sqrt{12})^2 - 1^2 = 11$ cm$^2$",
         "r": "Use the difference of squares pattern.",
         "m": "A1"
        },
        {
         "w": "$P = 2(\\sqrt{12} + 1) + 2(\\sqrt{12} - 1) = 4\\sqrt{12}$",
         "r": "Add two of each side. The $+2$ and $-2$ cancel.",
         "m": "M1"
        },
        {
         "w": "$4\\sqrt{12} = 4 \\times 2\\sqrt{3} = 8\\sqrt{3}$ cm",
         "r": "Simplify the root.",
         "m": "A1"
        }
       ],
       "ans": "Area $11$ cm$^2$, perimeter $8\\sqrt{3}$ cm"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "Reading quadratic graphs",
   "skills": "4.04, 4.05, 4.06",
   "topic": "Quadratic graphs",
   "uses": [
    "r2.3"
   ],
   "goal": "Read the vertex, intercepts and solutions of a quadratic from its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What are the $x$-intercepts of $y = f(x)$ also called?",
     "opts": [
      {
       "t": "The zeros of $f$, or the solutions of $f(x) = 0$",
       "fb": "At an $x$-intercept the output is $0$.",
       "ok": true
      },
      {
       "t": "The axis of symmetry",
       "fb": "This is the vertical line through the vertex.",
       "ok": false
      },
      {
       "t": "The vertex of $f$",
       "fb": "The vertex is the highest or lowest point.",
       "ok": false
      },
      {
       "t": "The maximum values of $f$",
       "fb": "These are $y$-values.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 6 -6 7 | fn x^2-2x-3 | pt -1,0 sw zero | pt 3,0 se zero]]",
       "c": "An example. The zeros are where the graph crosses the x-axis."
      },
      {
       "w": "On the $x$-axis, $y = 0$",
       "r": "So $f(x) = 0$ at each $x$-intercept."
      },
      {
       "w": "Zeros, roots, solutions of $f(x) = 0$",
       "r": "These words all describe the same $x$-values."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A parabola crosses the $x$-axis at $x = -2$ and $x = 6$. Where is its axis of symmetry?",
     "opts": [
      {
       "t": "$x = 2$",
       "fb": "It is halfway between the zeros: $\\tfrac{-2 + 6}{2} = 2$.",
       "ok": true
      },
      {
       "t": "$x = 4$",
       "fb": "This is half of the distance between the zeros.",
       "ok": false
      },
      {
       "t": "$x = 0$",
       "fb": "The zeros are not the same distance from $0$.",
       "ok": false
      },
      {
       "t": "$y = 2$",
       "fb": "The axis of symmetry is a vertical line.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 8 -10 6 | fn 0.5(x+2)(x-6) | va 2 | pt -2,0 nw −2 | pt 6,0 ne 6]]",
       "c": "The axis is halfway between the x-intercepts."
      },
      {
       "w": "$x = \\dfrac{-2 + 6}{2} = 2$",
       "r": "The axis is halfway between two points at the same height."
      },
      {
       "w": "The vertex is on the line $x = 2$",
       "r": "Write the axis as an equation."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p3-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A parabola opens upward and its vertex is $(3, 5)$. How many solutions does $f(x) = 0$ have?",
     "opts": [
      {
       "t": "One",
       "fb": "The vertex would have to be on the $x$-axis.",
       "ok": false
      },
      {
       "t": "Two",
       "fb": "The graph would have to go below the $x$-axis.",
       "ok": false
      },
      {
       "t": "None",
       "fb": "The lowest point is above the $x$-axis.",
       "ok": true
      },
      {
       "t": "Five",
       "fb": "$5$ is the least value of $f$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -2 11 | fn (x-3)^2+5 | pt 3,5 s (3, 5)]]",
       "c": "The whole graph is above the x-axis."
      },
      {
       "w": "Least value of $f$ is $5$",
       "r": "The parabola opens upward, so the vertex is the lowest point."
      },
      {
       "w": "$5 > 0$, so $f(x)$ is never $0$",
       "r": "The graph does not meet the $x$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Key features",
     "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | 1,-2,-3]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the $x$-intercepts, the $y$-intercept and the vertex.",
       "sol": [
        {
         "w": "$(-1, 0)$ and $(3, 0)$",
         "r": "Read where the graph meets the $x$-axis.",
         "m": "A1"
        },
        {
         "w": "$(0, -3)$",
         "r": "Read where the graph meets the $y$-axis.",
         "m": "A1"
        },
        {
         "w": "$(1, -4)$",
         "r": "Read the lowest point.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | 1,-2,-3 | pt -1,0 sw (−1, 0) | pt 3,0 se (3, 0) | pt 0,-3 w (0, −3) | pt 1,-4 s (1, −4)]]",
         "c": ""
        }
       ],
       "ans": "$(-1, 0)$, $(3, 0)$; $(0, -3)$; $(1, -4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the solutions of $f(x) = 0$ and the minimum value of $f$.",
       "sol": [
        {
         "w": "$x = -1$ and $x = 3$",
         "r": "The solutions are the $x$-coordinates of the $x$-intercepts.",
         "m": "A1"
        },
        {
         "w": "Minimum value $-4$",
         "r": "It is the $y$-coordinate of the vertex.",
         "m": "A1"
        }
       ],
       "ans": "$x = -1$, $x = 3$; minimum $-4$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r5-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Other heights",
     "stem": "The graph shows $y = g(x)$.\n\n[[plot -8 8 -6 6 | grid | -1,-4,1]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write the vertex and say if it is a maximum or a minimum.",
       "sol": [
        {
         "w": "$(-2, 5)$",
         "r": "Read the highest point.",
         "m": "A1"
        },
        {
         "w": "Maximum",
         "r": "The parabola opens downward.",
         "m": "A1"
        }
       ],
       "ans": "$(-2, 5)$, a maximum"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $g(x) = 4$ from the graph.",
       "sol": [
        {
         "w": "Draw the line $y = 4$",
         "r": "$4$ is an output, so look at that height.",
         "m": "M1"
        },
        {
         "w": "$x = -3$ and $x = -1$",
         "r": "The line meets the graph at $(-3, 4)$ and $(-1, 4)$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 8 -6 6 | grid | -1,-4,1 | ha 4 | pt -3,4 nw (−3, 4) | pt -1,4 ne (−1, 4)]]",
         "c": ""
        }
       ],
       "ans": "$x = -3$ and $x = -1$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "The rule is $g(x) = -x^2 - 4x + 1$. Use a calculator to solve $g(x) = 0$ to $2$ decimal places.",
       "sol": [
        {
         "h": "Method 1: Graphing calculator"
        },
        {
         "w": "$y = -x^2 - 4x + 1$",
         "r": "Enter the rule and draw the graph.",
         "m": "M1"
        },
        {
         "w": "$x = -4.24$ $(-4.2360\\ldots)$ and $x = 0.24$ $(0.23606\\ldots)$",
         "r": "Use G-Solv, then ROOT, for each intercept.",
         "m": "A1"
        },
        {
         "h": "Method 2: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4(-1)(1)}}{2(-1)} = \\dfrac{4 \\pm \\sqrt{20}}{-2}$",
         "r": "Substitute $a = -1$, $b = -4$ and $c = 1$.",
         "m": "M1"
        },
        {
         "w": "$x = -4.24$ and $x = 0.24$",
         "r": "Evaluate both values.",
         "m": "A1"
        }
       ],
       "ans": "$x = -4.24$ and $x = 0.24$"
      }
     ],
     "marks": 6
    },
    {
     "id": "r5-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Use the symmetry",
     "stem": "A parabola has its vertex at $(4, -9)$, and one of its $x$-intercepts is $(1, 0)$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the other $x$-intercept.",
       "sol": [
        {
         "w": "$4 - 1 = 3$",
         "r": "The known intercept is $3$ units left of the axis of symmetry, $x = 4$.",
         "m": "M1"
        },
        {
         "w": "$4 + 3 = 7$, so $(7, 0)$",
         "r": "The other one is $3$ units to the right.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 10 -11 9 | fn (x-1)(x-7) | va 4 | pt 4,-9 se (4, −9) | pt 1,0 ne (1, 0) | pt 7,0 nw (7, 0)]]",
         "c": "The two x-intercepts are the same distance from the axis, x = 4."
        }
       ],
       "ans": "$(7, 0)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which values of $k$ does $f(x) = k$ have two solutions, one solution and no solution?",
       "sol": [
        {
         "w": "Two: $k > -9$. One: $k = -9$.",
         "r": "The parabola opens upward, because the vertex is below its $x$-intercepts.",
         "m": "A1"
        },
        {
         "w": "None: $k < -9$",
         "r": "The graph never goes below $-9$.",
         "m": "A1"
        }
       ],
       "ans": "Two for $k > -9$, one for $k = -9$, none for $k < -9$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$f(0) = 7$. Find another point with the same height, then solve $f(x) \\le 0$.",
       "sol": [
        {
         "w": "$(8, 7)$",
         "r": "$0$ is $4$ units left of the axis, so go $4$ units right of it.",
         "m": "A1"
        },
        {
         "w": "The graph is on or below the $x$-axis between the intercepts",
         "r": "The vertex, at $x = 4$, is below the axis.",
         "m": "M1"
        },
        {
         "w": "$1 \\le x \\le 7$",
         "r": "Include the intercepts, because of $\\le$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 10 -11 9 | fn (x-1)(x-7) | ha 7 | pt 0,7 ne (0, 7) | pt 8,7 nw (8, 7) | pt 1,0 ne (1, 0) | pt 7,0 nw (7, 0)]]",
         "c": ""
        }
       ],
       "ans": "$(8, 7)$; $1 \\le x \\le 7$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 4,
   "title": "Solving with square roots",
   "skills": "4.07, 4.08",
   "topic": "Solving quadratic equations",
   "uses": [
    1,
    3
   ],
   "goal": "Isolate the square, take both square roots, and give exact or rounded answers.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p4-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x^2 = 49$ and writes $x = 7$. What is missing?",
     "opts": [
      {
       "t": "$x = -7$",
       "fb": "$(-7)^2 = 49$ too.",
       "ok": true
      },
      {
       "t": "$x = 0$",
       "fb": "$0^2 = 0$, not $49$.",
       "ok": false
      },
      {
       "t": "Nothing is missing",
       "fb": "$\\sqrt{49} = 7$, but the equation has two solutions.",
       "ok": false
      },
      {
       "t": "$x = 24.5$",
       "fb": "A square root is not half.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -10 10 -10 65 | fn x^2 | dash 0,49 | pt -7,49 ne (−7, 49) | pt 7,49 nw (7, 49)]]",
       "c": ""
      },
      {
       "w": "$x = \\pm\\sqrt{49}$",
       "r": "Both a positive and a negative number have the square $49$."
      },
      {
       "w": "$x = 7$ or $x = -7$",
       "r": "Write both."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to solve $3(x - 2)^2 = 48$?",
     "opts": [
      {
       "t": "Take the square root of both sides",
       "fb": "The $3$ would then become $\\sqrt3$, which is harder.",
       "ok": false
      },
      {
       "t": "Add $2$ to both sides",
       "fb": "The $2$ is inside the square.",
       "ok": false
      },
      {
       "t": "Divide both sides by $3$",
       "fb": "This leaves the square alone: $(x - 2)^2 = 16$.",
       "ok": true
      },
      {
       "t": "Expand the bracket",
       "fb": "This works, but it is longer.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x - 2)^2 = 16$",
       "r": "Divide both sides by $3$."
      },
      {
       "w": "$x - 2 = \\pm 4$",
       "r": "Take both square roots."
      },
      {
       "w": "$x = 6$ or $x = -2$",
       "r": "Add $2$ in each case."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many real solutions does $x^2 + 10 = 3$ have?",
     "opts": [
      {
       "t": "None",
       "fb": "$x^2 = -7$, and a square is never negative.",
       "ok": true
      },
      {
       "t": "One",
       "fb": "This happens when $x^2 = 0$.",
       "ok": false
      },
      {
       "t": "Two, $x = \\pm\\sqrt{7}$",
       "fb": "$(\\sqrt7)^2 + 10 = 17$, not $3$.",
       "ok": false
      },
      {
       "t": "Two",
       "fb": "This needs $x^2$ to equal a positive number.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -1 30 | fn x^2+10 | dash 0,3]]",
       "c": "The graph of y = x² + 10 never reaches y = 3."
      },
      {
       "w": "$x^2 = 3 - 10 = -7$",
       "r": "Subtract $10$ from both sides."
      },
      {
       "w": "$x^2 \\ge 0$ for every real $x$",
       "r": "So there is no real solution."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Isolate and root",
     "stem": "Solve each equation. Give exact answers.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 121 = 0$",
       "sol": [
        {
         "w": "$x^2 = 121$",
         "r": "Add $121$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 11$",
         "r": "Take both square roots.",
         "m": "A1"
        },
        {
         "f": "[[plot -14 14 -140 40 | fn x^2-121 | pt -11,0 ne (−11, 0) | pt 11,0 nw (11, 0)]]",
         "c": ""
        }
       ],
       "ans": "$x = 11$ or $x = -11$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$4x^2 - 5 = 67$",
       "sol": [
        {
         "w": "$4x^2 = 72$, so $x^2 = 18$",
         "r": "Add $5$, then divide by $4$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm\\sqrt{18}$",
         "r": "Take both square roots.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 3\\sqrt{2}$",
         "r": "$18 = 9 \\times 2$.",
         "m": "A1"
        }
       ],
       "ans": "$x = \\pm 3\\sqrt{2}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r5-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Brackets",
     "stem": "Solve each equation. If there is no real solution, say so.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$(x + 5)^2 = 12$. Give exact answers.",
       "sol": [
        {
         "w": "$x + 5 = \\pm\\sqrt{12}$",
         "r": "Take both square roots.",
         "m": "M1"
        },
        {
         "w": "$x + 5 = \\pm 2\\sqrt{3}$",
         "r": "$12 = 4 \\times 3$.",
         "m": "A1"
        },
        {
         "w": "$x = -5 \\pm 2\\sqrt{3}$",
         "r": "Subtract $5$ from both sides.",
         "m": "A1"
        }
       ],
       "ans": "$x = -5 \\pm 2\\sqrt{3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$2(3x - 1)^2 - 7 = 43$",
       "sol": [
        {
         "w": "$2(3x - 1)^2 = 50$, so $(3x - 1)^2 = 25$",
         "r": "Add $7$, then divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$3x - 1 = 5$ or $3x - 1 = -5$",
         "r": "Take both square roots.",
         "m": "M1"
        },
        {
         "w": "$x = 2$ or $x = -\\dfrac{4}{3}$",
         "r": "Add $1$, then divide by $3$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 2$ or $x = -\\dfrac{4}{3}$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$(x - 4)^2 + 9 = 0$",
       "sol": [
        {
         "w": "$(x - 4)^2 = -9$",
         "r": "Subtract $9$ from both sides.",
         "m": "M1"
        },
        {
         "w": "No real solution",
         "r": "A square is never negative.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 8 -1 20 | fn (x-4)^2+9 | pt 4,9 s (4, 9)]]",
         "c": "The graph of y = (x − 4)² + 9 never meets the x-axis."
        }
       ],
       "ans": "No real solution"
      }
     ],
     "marks": 8
    },
    {
     "id": "r5-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Falling and growing",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "A stone falls from a bridge. Its height after $t$ seconds is $h = 45 - 4.9t^2$ meters. When does it reach the water, at $h = 0$? Give your answer to $2$ decimal places.",
       "sol": [
        {
         "h": "Method 1: Square roots"
        },
        {
         "w": "$4.9t^2 = 45$, so $t^2 = \\dfrac{45}{4.9}$",
         "r": "Set $h = 0$ and isolate the square.",
         "m": "M1"
        },
        {
         "w": "$t = \\pm\\sqrt{\\dfrac{45}{4.9}} = \\pm 3.03$ $(3.0304\\ldots)$",
         "r": "Take both square roots.",
         "m": "A1"
        },
        {
         "w": "$t = 3.03$ s",
         "r": "Time is positive, so reject the negative value.",
         "m": "R1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = 45 - 4.9x^2$",
         "r": "Graph the height.",
         "m": "M1"
        },
        {
         "w": "$x = 3.03$ $(3.0304\\ldots)$",
         "r": "Use G-Solv, then ROOT, and move to the positive root.",
         "m": "A1"
        },
        {
         "w": "$t = 3.03$ s",
         "r": "The other root is negative, and time is positive.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 4 0 50 | fn 45-4.9x^2 ; 0 3.0305 | pt 0,45 ne (0, 45) | pt 3.03,0 ne (3.03, 0) | xl time (s) | yl height (m)]]",
         "c": ""
        }
       ],
       "ans": "$3.03$ seconds"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "A square garden is made $3$ m longer on every side. The new garden has an area of $200$ m$^2$. Find the side of the first garden, exactly and to $3$ significant figures.\n\n[[geo auto 180 180 | poly 0,0 9,0 9,9 0,9 | part 0,3 6,3 6,9 0,9 | name 3,6 s by s | side 6,9 9,9 3 m | side 0,0 0,3 3 m]]",
       "sol": [
        {
         "w": "$(x + 3)^2 = 200$",
         "r": "Let $x$ m be the first side. The new side is $x + 3$.",
         "m": "M1"
        },
        {
         "w": "$x + 3 = \\pm\\sqrt{200} = \\pm 10\\sqrt{2}$",
         "r": "Take both square roots. $200 = 100 \\times 2$.",
         "m": "A1"
        },
        {
         "w": "$x = 10\\sqrt{2} - 3$",
         "r": "Subtract $3$. The other value is negative, so reject it.",
         "m": "A1"
        },
        {
         "w": "$x = 11.1$ $(11.142\\ldots)$ m",
         "r": "Evaluate and round.",
         "m": "A1"
        }
       ],
       "ans": "$10\\sqrt{2} - 3 \\approx 11.1$ m"
      }
     ],
     "marks": 7
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 5,
   "title": "Solving by factoring",
   "skills": "4.11",
   "topic": "Solving quadratic equations",
   "uses": [
    "r4.6",
    "r4.8"
   ],
   "goal": "Make one side $0$, factor, and use the zero-product property.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why must one side be $0$ before you use factors to solve?",
     "opts": [
      {
       "t": "So that the equation is shorter",
       "fb": "The length does not matter.",
       "ok": false
      },
      {
       "t": "So that you can divide by $x$",
       "fb": "Dividing by $x$ can lose a solution.",
       "ok": false
      },
      {
       "t": "If a product is $0$, at least one factor is $0$",
       "fb": "No other number has this property.",
       "ok": true
      },
      {
       "t": "Because every quadratic has the solution $0$",
       "fb": "Most do not.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$AB = 0$ means $A = 0$ or $B = 0$",
       "r": "This is the zero-product property."
      },
      {
       "w": "$AB = 6$ could be $1 \\times 6$, $2 \\times 3$, $\\tfrac12 \\times 12, \\ldots$",
       "r": "For other numbers there are too many possibilities."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $(x - 2)(x + 5) = 8$ by writing $x - 2 = 8$ or $x + 5 = 8$. What should they do first?",
     "opts": [
      {
       "t": "Divide both sides by $8$",
       "fb": "The right side would be $1$, not $0$.",
       "ok": false
      },
      {
       "t": "Take the square root of both sides",
       "fb": "The left side is not a square.",
       "ok": false
      },
      {
       "t": "Expand and subtract $8$ from both sides",
       "fb": "This makes one side $0$: $x^2 + 3x - 18 = 0$.",
       "ok": true
      },
      {
       "t": "Write $x - 2 = 0$ or $x + 5 = 0$",
       "fb": "The product is $8$, not $0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 + 3x - 10 = 8$",
       "r": "Expand the left side."
      },
      {
       "w": "$x^2 + 3x - 18 = 0$",
       "r": "Subtract $8$ from both sides."
      },
      {
       "w": "$(x + 6)(x - 3) = 0$, so $x = -6$ or $x = 3$",
       "r": "Factor, then set each factor equal to $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The solutions of a quadratic equation are $x = 4$ and $x = -1$. Which equation could it be?",
     "opts": [
      {
       "t": "$x^2 - 3x - 4 = 0$",
       "fb": "It factors as $(x - 4)(x + 1) = 0$.",
       "ok": true
      },
      {
       "t": "$x^2 + 3x - 4 = 0$",
       "fb": "Its solutions are $-4$ and $1$.",
       "ok": false
      },
      {
       "t": "$x^2 - 4x - 1 = 0$",
       "fb": "The solutions are not the coefficients.",
       "ok": false
      },
      {
       "t": "$x^2 - 5x + 4 = 0$",
       "fb": "Its solutions are $4$ and $1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 6 -8 8 | fn x^2-3x-4 | pt 4,0 nw (4, 0) | pt -1,0 ne (−1, 0)]]",
       "c": ""
      },
      {
       "w": "$(x - 4)(x + 1) = 0$",
       "r": "Each solution gives a factor with the opposite sign."
      },
      {
       "w": "$x^2 + x - 4x - 4 = x^2 - 3x - 4$",
       "r": "Expand and combine."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor and solve",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 9x + 20 = 0$",
       "sol": [
        {
         "w": "$(x - 4)(x - 5) = 0$",
         "r": "Two numbers with product $20$ and sum $-9$ are $-4$ and $-5$.",
         "m": "M1"
        },
        {
         "w": "$x = 4$ or $x = 5$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -3 9 | fn x^2-9x+20 | pt 4,0 sw 4 | pt 5,0 se 5]]",
         "c": ""
        }
       ],
       "ans": "$x = 4$ or $x = 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$3x^2 + 12x = 0$",
       "sol": [
        {
         "w": "$3x(x + 4) = 0$",
         "r": "Take out the GCF, $3x$.",
         "m": "M1"
        },
        {
         "w": "$x = 0$ or $x = -4$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "n": "Dividing by $x$ loses the solution $x = 0$."
        },
        {
         "f": "[[plot -6 2 -14 8 | fn 3x^2+12x | pt -4,0 sw (−4, 0) | pt 0,0 se (0, 0)]]",
         "c": ""
        }
       ],
       "ans": "$x = 0$ or $x = -4$"
      }
     ],
     "marks": 4
    },
    {
     "id": "r5-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Rearrange first",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x^2 = 2x + 35$",
       "sol": [
        {
         "w": "$x^2 - 2x - 35 = 0$",
         "r": "Subtract $2x$ and $35$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$(x - 7)(x + 5) = 0$",
         "r": "Two numbers with product $-35$ and sum $-2$ are $-7$ and $5$.",
         "m": "A1"
        },
        {
         "w": "$x = 7$ or $x = -5$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 9 -10 65 | fn x^2 | dash 2,35 | pt 7,49 nw (7, 49) | pt -5,25 n (−5, 25)]]",
         "c": "The solutions are where y = x² meets y = 2x + 35."
        }
       ],
       "ans": "$x = 7$ or $x = -5$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$3x^2 + 10x = 8$",
       "sol": [
        {
         "w": "$3x^2 + 10x - 8 = 0$",
         "r": "Subtract $8$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$3x^2 + 12x - 2x - 8 = 3x(x + 4) - 2(x + 4)$",
         "r": "$12 \\times (-2) = -24 = ac$ and $12 + (-2) = 10$.",
         "m": "M1"
        },
        {
         "w": "$(3x - 2)(x + 4) = 0$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{2}{3}$ or $x = -4$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        }
       ],
       "ans": "$x = \\dfrac{2}{3}$ or $x = -4$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r5-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A frame and a product",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "The product of two consecutive positive odd numbers is $143$. Find them.",
       "sol": [
        {
         "w": "$n(n + 2) = 143$",
         "r": "Let $n$ be the smaller number.",
         "m": "M1"
        },
        {
         "w": "$n^2 + 2n - 143 = 0$, so $(n + 13)(n - 11) = 0$",
         "r": "Make one side $0$. $13 \\times (-11) = -143$ and $13 - 11 = 2$.",
         "m": "M1A1"
        },
        {
         "w": "$n = 11$, so the numbers are $11$ and $13$",
         "r": "Reject $n = -13$, because the numbers are positive.",
         "m": "A1"
        }
       ],
       "ans": "$11$ and $13$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "A picture is $8$ cm by $5$ cm. A frame of equal width $x$ cm goes all around it. The total area of the picture and frame is $88$ cm$^2$. Find $x$.\n\n[[geo auto 250 180 | poly 0,0 11,0 11,8 0,8 | part 1.5,1.5 9.5,1.5 9.5,6.5 1.5,6.5 | side 1.5,1.5 9.5,1.5 8 cm | side 9.5,1.5 9.5,6.5 5 cm | name 5.5,0.75 x | name 5.5,4 picture]]",
       "sol": [
        {
         "w": "$(8 + 2x)(5 + 2x) = 88$",
         "r": "The frame adds $x$ at both ends of each side.",
         "m": "M1"
        },
        {
         "w": "$4x^2 + 26x + 40 = 88$, so $4x^2 + 26x - 48 = 0$",
         "r": "Expand, then subtract $88$.",
         "m": "A1"
        },
        {
         "w": "$2(2x^2 + 13x - 24) = 2(2x - 3)(x + 8) = 0$",
         "r": "Take out $2$, then factor.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{3}{2}$",
         "r": "Reject $x = -8$, because a width is positive. Check: $11 \\times 8 = 88$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 1.5$ cm"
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
   "title": "Completing the square",
   "skills": "4.09, 4.10",
   "topic": "Solving quadratic equations",
   "uses": [
    4
   ],
   "goal": "Make a perfect square trinomial, then solve by taking square roots.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which number makes $x^2 + 14x + \\square$ a perfect square?",
     "opts": [
      {
       "t": "$7$",
       "fb": "Square the half as well.",
       "ok": false
      },
      {
       "t": "$49$",
       "fb": "Half of $14$ is $7$, and $7^2 = 49$.",
       "ok": true
      },
      {
       "t": "$196$",
       "fb": "Halve $14$ before you square it.",
       "ok": false
      },
      {
       "t": "$28$",
       "fb": "Halve and square. Do not double.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 7 | x 7 | x² 7x ; 7x 49]]",
       "c": "Half of 14 goes on each side. The missing corner is 7 × 7 = 49."
      },
      {
       "w": "$\\dfrac{14}{2} = 7$",
       "r": "Halve the coefficient of $x$."
      },
      {
       "w": "$7^2 = 49$, so $x^2 + 14x + 49 = (x + 7)^2$",
       "r": "Square the half."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^2 - 6x = 2$, then $x^2 - 6x + 9 = 2$. What is wrong?",
     "opts": [
      {
       "t": "$9$ must be added to both sides",
       "fb": "The right side should be $11$.",
       "ok": true
      },
      {
       "t": "$9$ should be $-9$",
       "fb": "$(-3)^2 = 9$ is positive.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "The left side went up by $9$, so the equation is no longer balanced.",
       "ok": false
      },
      {
       "t": "$9$ should be $36$",
       "fb": "Halve $-6$ before you square it.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x −3 | x −3 | x² −3x ; −3x 9]]",
       "c": ""
      },
      {
       "w": "$x^2 - 6x + 9 = 2 + 9$",
       "r": "Do the same to both sides."
      },
      {
       "w": "$(x - 3)^2 = 11$",
       "r": "Write the left side as a square."
      },
      {
       "w": "$x = 3 \\pm \\sqrt{11}$",
       "r": "Take both roots, then add $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p6-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which equation is equivalent to $x^2 + 8x - 5 = 0$?",
     "opts": [
      {
       "t": "$(x + 4)^2 = 5$",
       "fb": "The $16$ must be added on the right too.",
       "ok": false
      },
      {
       "t": "$(x + 4)^2 = 11$",
       "fb": "$5 + 16 = 21$, not $16 - 5$.",
       "ok": false
      },
      {
       "t": "$(x + 8)^2 = 69$",
       "fb": "Halve $8$ first.",
       "ok": false
      },
      {
       "t": "$(x + 4)^2 = 21$",
       "fb": "Add $5$, then add $16$ to both sides.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[area x 4 | x 4 | x² 4x ; 4x 16]]",
       "c": "The corner that completes the square is 16, and 5 + 16 = 21."
      },
      {
       "w": "$x^2 + 8x = 5$",
       "r": "Add $5$ to both sides."
      },
      {
       "w": "$x^2 + 8x + 16 = 21$",
       "r": "Add $4^2 = 16$ to both sides."
      },
      {
       "w": "$(x + 4)^2 = 21$",
       "r": "Write the left side as a square."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Square and solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $c$ so that $x^2 - 18x + c$ is a perfect square, and factor it.",
       "sol": [
        {
         "w": "$c = \\left(\\dfrac{-18}{2}\\right)^2 = 81$",
         "r": "Halve $-18$ and square it.",
         "m": "A1"
        },
        {
         "w": "$x^2 - 18x + 81 = (x - 9)^2$",
         "r": "The half, $-9$, goes in the bracket.",
         "m": "A1"
        },
        {
         "f": "[[area x −9 | x −9 | x² −9x ; −9x 81]]",
         "c": ""
        }
       ],
       "ans": "$c = 81$, $(x - 9)^2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $x^2 + 4x = 21$ by completing the square.",
       "sol": [
        {
         "f": "[[area x 2 | x 2 | x² 2x ; 2x 4]]",
         "c": ""
        },
        {
         "w": "$x^2 + 4x + 4 = 21 + 4$",
         "r": "Halve $4$ and square it. Add $4$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$(x + 2)^2 = 25$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x + 2 = \\pm 5$, so $x = 3$ or $x = -7$",
         "r": "Take both square roots, then subtract $2$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 3$ or $x = -7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "r5-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact answers",
     "stem": "Solve by completing the square. Give exact answers.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "$x^2 - 10x + 7 = 0$",
       "sol": [
        {
         "w": "$x^2 - 10x = -7$",
         "r": "Subtract $7$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 10x + 25 = -7 + 25$",
         "r": "Halve $-10$ and square it. Add $25$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)^2 = 18$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x = 5 \\pm \\sqrt{18} = 5 \\pm 3\\sqrt{2}$",
         "r": "Take both roots, add $5$, and simplify.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 12 -20 12 | fn x^2-10x+7 | pt 0.757,0 ne 5 − 3√2 | pt 9.243,0 se 5 + 3√2]]",
         "c": ""
        }
       ],
       "ans": "$x = 5 \\pm 3\\sqrt{2}$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "$2x^2 + 12x - 8 = 0$",
       "sol": [
        {
         "w": "$x^2 + 6x - 4 = 0$, so $x^2 + 6x = 4$",
         "r": "Divide every term by $2$, then add $4$.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 6x + 9 = 4 + 9$",
         "r": "Halve $6$ and square it. Add $9$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)^2 = 13$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x = -3 \\pm \\sqrt{13}$",
         "r": "Take both roots, then subtract $3$.",
         "m": "A1"
        }
       ],
       "ans": "$x = -3 \\pm \\sqrt{13}$"
      }
     ],
     "marks": 8
    },
    {
     "id": "r5-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Odd coefficients and proof",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^2 + 5x + 1 = 0$ by completing the square.",
       "sol": [
        {
         "w": "$x^2 + 5x = -1$",
         "r": "Subtract $1$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 5x + \\dfrac{25}{4} = -1 + \\dfrac{25}{4}$",
         "r": "Half of $5$ is $\\tfrac52$, and $\\left(\\tfrac52\\right)^2 = \\tfrac{25}{4}$.",
         "m": "M1"
        },
        {
         "w": "$\\left(x + \\dfrac{5}{2}\\right)^2 = \\dfrac{21}{4}$",
         "r": "$-1 = -\\tfrac44$.",
         "m": "A1"
        },
        {
         "w": "$x = -\\dfrac{5}{2} \\pm \\dfrac{\\sqrt{21}}{2} = \\dfrac{-5 \\pm \\sqrt{21}}{2}$",
         "r": "Take both roots. $\\sqrt{\\tfrac{21}{4}} = \\tfrac{\\sqrt{21}}{2}$.",
         "m": "A1"
        }
       ],
       "ans": "$x = \\dfrac{-5 \\pm \\sqrt{21}}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $x^2 - 8x + 20$ is never less than $4$.",
       "sol": [
        {
         "w": "$x^2 - 8x + 16 - 16 + 20$",
         "r": "Halve $-8$ and square it. Add and subtract $16$, because there is only one side.",
         "m": "M1"
        },
        {
         "w": "$= (x - 4)^2 + 4$",
         "r": "Write the first three terms as a square.",
         "m": "A1"
        },
        {
         "w": "$(x - 4)^2 \\ge 0$, so $(x - 4)^2 + 4 \\ge 4$",
         "r": "A square is never negative.",
         "m": "R1"
        },
        {
         "f": "[[plot -1 9 -1 14 | fn (x-4)^2+4 | pt 4,4 s (4, 4)]]",
         "c": ""
        }
       ],
       "ans": "$(x - 4)^2 + 4 \\ge 4$ (AG)"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which values of $c$ does $x^2 + 2x = c$ have real solutions?",
       "sol": [
        {
         "w": "$(x + 1)^2 = c + 1$",
         "r": "Add $1$ to both sides to complete the square.",
         "m": "M1"
        },
        {
         "w": "$c + 1 \\ge 0$, so $c \\ge -1$",
         "r": "A square equals a number that is not negative.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 3 -4 6 | fn x^2+2x | dash 0,-1 | pt -1,-1 s (−1, −1)]]",
         "c": "A horizontal line y = c meets the graph only when c ≥ −1."
        }
       ],
       "ans": "$c \\ge -1$"
      }
     ],
     "marks": 9
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "The quadratic formula and the discriminant",
   "skills": "4.12, 4.13",
   "topic": "Solving quadratic equations",
   "uses": [
    1,
    6
   ],
   "goal": "Solve any quadratic equation with the formula, and use $b^2 - 4ac$ to count the solutions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What are $a$, $b$ and $c$ for $2x^2 = 7x - 3$?",
     "opts": [
      {
       "t": "$a = 2$, $b = -7$, $c = 3$",
       "fb": "In standard form it is $2x^2 - 7x + 3 = 0$.",
       "ok": true
      },
      {
       "t": "$a = -2$, $b = -7$, $c = 3$",
       "fb": "If $a = -2$, then $b = 7$ and $c = -3$.",
       "ok": false
      },
      {
       "t": "$a = 2$, $b = 7$, $c = -3$",
       "fb": "Move all the terms to one side first.",
       "ok": false
      },
      {
       "t": "$a = 2$, $b = -7$, $c = -3$",
       "fb": "Adding $3$ to both sides gives $+3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2x^2 - 7x + 3 = 0$",
       "r": "Subtract $7x$ and add $3$, so that one side is $0$."
      },
      {
       "w": "$a = 2$, $b = -7$, $c = 3$",
       "r": "Read the coefficients with their signs."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student uses the formula for $x^2 - 4x - 1 = 0$ and writes $x = \\dfrac{-4 \\pm \\sqrt{16 + 4}}{2}$. What is wrong?",
     "opts": [
      {
       "t": "The $+4$ should be $-4$",
       "fb": "$-4(1)(-1) = +4$ is right.",
       "ok": false
      },
      {
       "t": "$-b$ should be $+4$",
       "fb": "$b = -4$, so $-b = 4$.",
       "ok": true
      },
      {
       "t": "The denominator should be $1$",
       "fb": "$2a = 2$ is right.",
       "ok": false
      },
      {
       "t": "The $16$ should be $-16$",
       "fb": "$(-4)^2 = 16$ is right.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 4(1)(-1)}}{2(1)}$",
       "r": "Put $b$ in brackets, with its sign."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{20}}{2} = 2 \\pm \\sqrt{5}$",
       "r": "$\\sqrt{20} = 2\\sqrt5$, then divide both terms by $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The discriminant of a quadratic equation is $0$. What does this mean?",
     "opts": [
      {
       "t": "The solution is $x = 0$",
       "fb": "The solution is $-\\tfrac{b}{2a}$, which is $0$ only when $b = 0$.",
       "ok": false
      },
      {
       "t": "There are two real solutions",
       "fb": "This needs a positive discriminant.",
       "ok": false
      },
      {
       "t": "There is no real solution",
       "fb": "This needs a negative discriminant.",
       "ok": false
      },
      {
       "t": "There is exactly one real solution",
       "fb": "The $\\pm$ part adds and subtracts $0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 6 -1 8 | fn (x-2)^2 | pt 2,0 se (2, 0)]]",
       "c": "An example. The graph touches the x-axis once."
      },
      {
       "w": "$x = \\dfrac{-b \\pm \\sqrt{0}}{2a} = -\\dfrac{b}{2a}$",
       "r": "Both signs give the same value."
      },
      {
       "w": "The parabola touches the $x$-axis at its vertex",
       "r": "One solution, one $x$-intercept."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the formula",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $3x^2 + 7x + 2 = 0$ with the quadratic formula.",
       "sol": [
        {
         "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{-7 \\pm \\sqrt{7^2 - 4(3)(2)}}{2(3)}$",
         "r": "Substitute $a = 3$, $b = 7$ and $c = 2$.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{-7 \\pm \\sqrt{25}}{6} = \\dfrac{-7 \\pm 5}{6}$",
         "r": "$49 - 24 = 25$.",
         "m": "A1"
        },
        {
         "w": "$x = -\\dfrac{1}{3}$ or $x = -2$",
         "r": "Use $+$, then $-$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 2 -4 6 | fn 3x^2+7x+2 | pt -2,0 nw −2 | pt -0.333,0 sw −⅓]]",
         "c": ""
        }
       ],
       "ans": "$x = -\\dfrac{1}{3}$ or $x = -2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the discriminant of $5x^2 - 2x + 1 = 0$. How many real solutions are there?",
       "sol": [
        {
         "w": "$b^2 - 4ac = (-2)^2 - 4(5)(1) = 4 - 20 = -16$",
         "r": "Substitute $a = 5$, $b = -2$ and $c = 1$.",
         "m": "A1"
        },
        {
         "w": "$-16 < 0$, so there are no real solutions",
         "r": "A negative number has no real square root.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 3 -1 8 | fn 5x^2-2x+1]]",
         "c": "The graph never meets the x-axis."
        }
       ],
       "ans": "$-16$; none"
      }
     ],
     "marks": 5
    },
    {
     "id": "r5-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Exact and rounded",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $2x^2 - 6x - 5 = 0$. Give exact answers and answers to $3$ significant figures.",
       "sol": [
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4(2)(-5)}}{2(2)}$",
         "r": "Substitute $a = 2$, $b = -6$ and $c = -5$.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{6 \\pm \\sqrt{76}}{4} = \\dfrac{6 \\pm 2\\sqrt{19}}{4}$",
         "r": "$36 + 40 = 76 = 4 \\times 19$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{3 \\pm \\sqrt{19}}{2}$",
         "r": "Divide every term by $2$.",
         "m": "A1"
        },
        {
         "w": "$x = 3.68$ $(3.6794\\ldots)$ or $x = -0.679$ $(-0.67944\\ldots)$",
         "r": "Evaluate each value.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 - 3x = \\dfrac{5}{2}$, so $\\left(x - \\dfrac{3}{2}\\right)^2 = \\dfrac{5}{2} + \\dfrac{9}{4}$",
         "r": "Divide by $2$, then add $\\left(\\tfrac32\\right)^2 = \\tfrac94$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$\\left(x - \\dfrac{3}{2}\\right)^2 = \\dfrac{19}{4}$",
         "r": "$\\tfrac52 = \\tfrac{10}{4}$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{3 \\pm \\sqrt{19}}{2}$",
         "r": "Take both roots, then add $\\tfrac32$.",
         "m": "A1"
        },
        {
         "w": "$x = 3.68$ or $x = -0.679$",
         "r": "Evaluate each value. You can check with G-Solv, then ROOT.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 5 -11 6 | fn 2x^2-6x-5 | pt 3.679,0 nw 3.68 | pt -0.679,0 ne −0.679]]",
         "c": ""
        }
       ],
       "ans": "$x = \\dfrac{3 \\pm \\sqrt{19}}{2}$, so $x \\approx 3.68$ or $x \\approx -0.679$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $x(x + 6) = -9$, and check the number of solutions with the discriminant.",
       "sol": [
        {
         "w": "$x^2 + 6x + 9 = 0$",
         "r": "Expand, then add $9$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$b^2 - 4ac = 6^2 - 4(1)(9) = 0$, so there is one solution",
         "r": "Substitute $a = 1$, $b = 6$ and $c = 9$.",
         "m": "A1"
        },
        {
         "w": "$x = -\\dfrac{b}{2a} = -\\dfrac{6}{2} = -3$",
         "r": "The $\\pm$ part is $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 1 -2 9 | fn x^2+6x+9 | pt -3,0 s (−3, 0)]]",
         "c": ""
        }
       ],
       "ans": "$x = -3$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r5-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Unknown coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the values of $k$ for which $x^2 + kx + 16 = 0$ has exactly one real solution.",
       "sol": [
        {
         "w": "$b^2 - 4ac = k^2 - 4(1)(16) = 0$",
         "r": "One solution means that the discriminant is $0$.",
         "m": "M1"
        },
        {
         "w": "$k^2 = 64$",
         "r": "Add $64$ to both sides.",
         "m": "A1"
        },
        {
         "w": "$k = 8$ or $k = -8$",
         "r": "Take both square roots.",
         "m": "A1"
        }
       ],
       "ans": "$k = \\pm 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For which values of $m$ does $3x^2 - 6x + m = 0$ have two real solutions?",
       "sol": [
        {
         "w": "$(-6)^2 - 4(3)(m) > 0$",
         "r": "Two solutions need a positive discriminant.",
         "m": "M1"
        },
        {
         "w": "$36 - 12m > 0$",
         "r": "Work out each product.",
         "m": "A1"
        },
        {
         "w": "$-12m > -36$, so $m < 3$",
         "r": "Divide by $-12$ and reverse the symbol.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 4 -5 9 | fn 3x^2-6x | fd 3x^2-6x+3 | fd 3x^2-6x+6]]",
         "c": "The solid graph has m = 0. The dashed graphs have m = 3 and m = 6. Only values of m less than 3 give two x-intercepts."
        }
       ],
       "ans": "$m < 3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Explain why $x^2 + bx - 7 = 0$ has two real solutions for every value of $b$.",
       "sol": [
        {
         "w": "$b^2 - 4(1)(-7) = b^2 + 28$",
         "r": "Find the discriminant.",
         "m": "M1"
        },
        {
         "w": "$b^2 \\ge 0$, so $b^2 + 28 > 0$",
         "r": "A square is never negative, so the discriminant is always positive.",
         "m": "R1"
        }
       ],
       "ans": "The discriminant, $b^2 + 28$, is always positive."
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
   "title": "Choosing a method and real-life problems",
   "skills": "4.14, 4.15",
   "topic": "Solving quadratic equations",
   "uses": [
    4,
    5,
    6,
    7
   ],
   "goal": "Pick an efficient method, and use quadratic equations in context.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "r5-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which method is quickest for $(x - 9)^2 = 20$?",
     "opts": [
      {
       "t": "Complete the square",
       "fb": "The square is already complete.",
       "ok": false
      },
      {
       "t": "Use the quadratic formula",
       "fb": "This works, but you must expand first.",
       "ok": false
      },
      {
       "t": "Take square roots",
       "fb": "The square is already alone on one side.",
       "ok": true
      },
      {
       "t": "Factor",
       "fb": "You would have to expand, and $x^2 - 18x + 61$ does not factor.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x - 9 = \\pm\\sqrt{20}$",
       "r": "Take both square roots."
      },
      {
       "w": "$x = 9 \\pm 2\\sqrt{5}$",
       "r": "Add $9$. $\\sqrt{20} = 2\\sqrt5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "For $5x^2 + 3x - 4 = 0$ the discriminant is $89$. What does this tell you about the method?",
     "opts": [
      {
       "t": "Factoring with whole numbers will not work, so use the formula",
       "fb": "$89$ is not a perfect square.",
       "ok": true
      },
      {
       "t": "Factoring is quickest",
       "fb": "Factoring needs a discriminant that is a perfect square.",
       "ok": false
      },
      {
       "t": "There is no solution",
       "fb": "$89$ is positive, so there are two real solutions.",
       "ok": false
      },
      {
       "t": "Square roots alone are enough",
       "fb": "There is an $x$-term.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$b^2 - 4ac = 3^2 - 4(5)(-4) = 9 + 80 = 89$",
       "r": "Find the discriminant first."
      },
      {
       "w": "$\\sqrt{89}$ is not a whole number",
       "r": "So the solutions are irrational, and the formula gives them exactly."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "An equation for the width of a path gives $x = 2$ and $x = -15$. What should the answer be?",
     "opts": [
      {
       "t": "Both $2$ and $-15$",
       "fb": "Both solve the equation, but only one fits the situation.",
       "ok": false
      },
      {
       "t": "$2$ only",
       "fb": "A width cannot be negative.",
       "ok": true
      },
      {
       "t": "$-15$ only",
       "fb": "This is the value to reject.",
       "ok": false
      },
      {
       "t": "$2$ and $15$",
       "fb": "You cannot change the sign of a solution.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Width $> 0$",
       "r": "Compare each solution with the situation."
      },
      {
       "w": "$x = 2$",
       "r": "Reject $x = -15$ and give the reason."
      }
     ],
     "marks": 1
    },
    {
     "id": "r5-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Which method?",
     "stem": "Solve each equation. Say which method you use.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 5x = 0$",
       "sol": [
        {
         "w": "$x(x - 5) = 0$",
         "r": "Factor, because there is no constant term.",
         "m": "M1"
        },
        {
         "w": "$x = 0$ or $x = 5$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 7 -8 8 | fn x^2-5x | pt 0,0 ne (0, 0) | pt 5,0 nw (5, 0)]]",
         "c": ""
        }
       ],
       "ans": "$x = 0$ or $x = 5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$2x^2 = 90$",
       "sol": [
        {
         "w": "$x^2 = 45$",
         "r": "Isolate the square and use square roots, because there is no $x$-term.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm\\sqrt{45} = \\pm 3\\sqrt{5}$",
         "r": "Take both square roots and simplify.",
         "m": "A1"
        }
       ],
       "ans": "$x = \\pm 3\\sqrt{5}$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "$x^2 + 3x - 5 = 0$. Give answers to $2$ decimal places.",
       "sol": [
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{-3 \\pm \\sqrt{3^2 - 4(1)(-5)}}{2(1)}$",
         "r": "No two whole numbers have product $-5$ and sum $3$, so use the formula.",
         "m": "M1"
        },
        {
         "w": "$x = \\dfrac{-3 \\pm \\sqrt{29}}{2}$",
         "r": "$9 + 20 = 29$.",
         "m": "A1"
        },
        {
         "w": "$x = 1.19$ $(1.1925\\ldots)$ or $x = -4.19$ $(-4.1925\\ldots)$",
         "r": "Evaluate both values.",
         "m": "A1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = x^2 + 3x - 5$",
         "r": "Graph the left side.",
         "m": "M1"
        },
        {
         "w": "$x = 1.19$ $(1.1925\\ldots)$",
         "r": "Use G-Solv, then ROOT.",
         "m": "A1"
        },
        {
         "w": "$x = -4.19$ $(-4.1925\\ldots)$",
         "r": "Move to the other root.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 3 -9 7 | fn x^2+3x-5 | pt 1.193,0 se 1.19 | pt -4.193,0 sw −4.19]]",
         "c": ""
        }
       ],
       "ans": "$x = 1.19$ or $x = -4.19$"
      }
     ],
     "marks": 7
    },
    {
     "id": "r5-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A ball in the air",
     "stem": "The height of a ball is $h(t) = -5t^2 + 18t + 2$ meters after $t$ seconds.\n\n[[plot 0 4.5 0 21 | noxt | noyt | fn -5x^2+18x+2 ; 0 3.708 | xl time (s) | yl height (m)]]",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "What is its height when it is thrown?",
       "sol": [
        {
         "w": "$h(0) = 2$ m",
         "r": "At the start, $t = 0$.",
         "m": "A1"
        }
       ],
       "ans": "$2$ m"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "When does it hit the ground? Give your answer to $3$ significant figures.",
       "sol": [
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$t = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{-18 \\pm \\sqrt{18^2 - 4(-5)(2)}}{2(-5)}$",
         "r": "On the ground $h = 0$. Substitute $a = -5$, $b = 18$ and $c = 2$.",
         "m": "M1"
        },
        {
         "w": "$t = 3.71$ $(3.7078\\ldots)$ or $t = -0.108$ $(-0.10787\\ldots)$",
         "r": "$324 + 40 = 364$. Evaluate both values.",
         "m": "A1"
        },
        {
         "w": "$t = 3.71$ s",
         "r": "Reject the negative time.",
         "m": "R1"
        },
        {
         "h": "Method 2: Graphing calculator"
        },
        {
         "w": "$y = -5x^2 + 18x + 2$",
         "r": "Graph the height for $0 \\le x \\le 5$ and $-5 \\le y \\le 20$.",
         "m": "M1"
        },
        {
         "w": "$x = 3.71$ $(3.7078\\ldots)$",
         "r": "Use G-Solv, then ROOT.",
         "m": "A1"
        },
        {
         "w": "$t = 3.71$ s",
         "r": "Use the positive root, because time is positive.",
         "m": "R1"
        }
       ],
       "ans": "$3.71$ seconds"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "At what times is the ball $15$ m above the ground?",
       "sol": [
        {
         "w": "$-5t^2 + 18t + 2 = 15$, so $5t^2 - 18t + 13 = 0$",
         "r": "Set $h = 15$, then move all the terms to one side.",
         "m": "M1"
        },
        {
         "w": "$(5t - 13)(t - 1) = 0$",
         "r": "$-13 \\times (-5) = 65 = ac$ and $-13 - 5 = -18$.",
         "m": "M1"
        },
        {
         "w": "$t = 1$ s and $t = 2.6$ s",
         "r": "The ball passes this height going up and coming down.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 4.5 0 21 | fn -5x^2+18x+2 ; 0 3.708 | ha 15 | pt 1,15 nw (1, 15) | pt 2.6,15 ne (2.6, 15) | pt 0,2 e (0, 2) | pt 3.708,0 ne (3.71, 0) | xl time (s) | yl height (m)]]",
         "c": ""
        }
       ],
       "ans": "$t = 1$ s and $t = 2.6$ s"
      }
     ],
     "marks": 7
    },
    {
     "id": "r5-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Area and speed",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "The length of a rectangle is $4$ m more than its width. Its area is $50$ m$^2$. Find the width, exactly and to $3$ significant figures.\n\n[[geo auto 220 130 | poly 0,0 9.35,0 9.35,5.35 0,5.35 | side 9.35,0 0,0 w + 4 | side 9.35,5.35 9.35,0 w | name 4.7,2.7 50 m²]]",
       "sol": [
        {
         "w": "$w(w + 4) = 50$",
         "r": "Let $w$ m be the width.",
         "m": "M1"
        },
        {
         "w": "$w^2 + 4w + 4 = 54$, so $(w + 2)^2 = 54$",
         "r": "The coefficient of $w$ is even, so completing the square is quick. Add $4$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$w = -2 \\pm \\sqrt{54} = -2 \\pm 3\\sqrt{6}$",
         "r": "Take both roots, then subtract $2$.",
         "m": "A1"
        },
        {
         "w": "$w = 3\\sqrt{6} - 2 = 5.35$ $(5.3484\\ldots)$ m",
         "r": "Reject the negative value.",
         "m": "A1"
        }
       ],
       "ans": "$3\\sqrt{6} - 2 \\approx 5.35$ m"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "The sides of a right triangle are $x$, $x + 7$ and $x + 8$. Find $x$.\n\n[[geo auto 170 200 | poly 0,0 5,0 5,12 | rt 5,0 0,0 5,12 | side 5,0 0,0 x | side 5,12 5,0 x + 7 | side 0,0 5,12 x + 8]]",
       "sol": [
        {
         "w": "$x^2 + (x + 7)^2 = (x + 8)^2$",
         "r": "Use the Pythagorean theorem. The longest side is $x + 8$.",
         "m": "M1"
        },
        {
         "w": "$2x^2 + 14x + 49 = x^2 + 16x + 64$, so $x^2 - 2x - 15 = 0$",
         "r": "Expand both sides, then make one side $0$.",
         "m": "A1"
        },
        {
         "w": "$(x - 5)(x + 3) = 0$",
         "r": "Two numbers with product $-15$ and sum $-2$ are $-5$ and $3$.",
         "m": "M1"
        },
        {
         "w": "$x = 5$",
         "r": "Reject $-3$, because a length is positive. Check: $5^2 + 12^2 = 13^2$.",
         "m": "A1"
        }
       ],
       "ans": "$x = 5$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "r5-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is equal to $2\\sqrt{7}$?",
   "opts": [
    {
     "t": "$\\sqrt{49}$",
     "fb": "This is $7$.",
     "ok": false
    },
    {
     "t": "$\\sqrt{28}$",
     "fb": "$2\\sqrt7 = \\sqrt4 \\times \\sqrt7$.",
     "ok": true
    },
    {
     "t": "$\\sqrt{9}$",
     "fb": "Do not add the numbers.",
     "ok": false
    },
    {
     "t": "$\\sqrt{14}$",
     "fb": "The $2$ must be squared before it goes under the root.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$2 = \\sqrt{4}$",
     "r": "Write the $2$ as a square root."
    },
    {
     "w": "$\\sqrt{4} \\times \\sqrt{7} = \\sqrt{28}$",
     "r": "Multiply under one root."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r5-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A student says $\\dfrac{6}{\\sqrt{3}} = \\sqrt{2}$. What is the correct value?",
   "opts": [
    {
     "t": "$3\\sqrt{2}$",
     "fb": "$\\sqrt3 \\times \\sqrt3 = 3$, so the root left on top is $\\sqrt3$.",
     "ok": false
    },
    {
     "t": "$2$",
     "fb": "This divides by $3$, not by $\\sqrt3$.",
     "ok": false
    },
    {
     "t": "$2\\sqrt{3}$",
     "fb": "Multiply the top and the bottom by $\\sqrt3$: $\\tfrac{6\\sqrt3}{3}$.",
     "ok": true
    },
    {
     "t": "$\\sqrt{2}$",
     "fb": "$6$ is not $\\sqrt6$, so you cannot divide the numbers like this.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\dfrac{6}{\\sqrt{3}} \\times \\dfrac{\\sqrt{3}}{\\sqrt{3}} = \\dfrac{6\\sqrt{3}}{3}$",
     "r": "Rationalize the denominator."
    },
    {
     "w": "$2\\sqrt{3}$",
     "r": "Divide $6$ by $3$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r5-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The graph shows $y = f(x)$. How many solutions does $f(x) = 4$ have?\n\n[[plot -8 8 -6 6 | grid | -1,2,3]]",
   "opts": [
    {
     "t": "Three",
     "fb": "A line meets a parabola at most twice.",
     "ok": false
    },
    {
     "t": "Two",
     "fb": "This is true for heights below $4$.",
     "ok": false
    },
    {
     "t": "One",
     "fb": "The highest point is $(1, 4)$, so the line $y = 4$ touches the graph once.",
     "ok": true
    },
    {
     "t": "None",
     "fb": "The graph reaches the height $4$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -8 8 -6 6 | grid | -1,2,3 | ha 4 | pt 1,4 n (1, 4)]]",
     "c": "The line y = 4 touches the graph only at the vertex."
    },
    {
     "w": "Vertex $(1, 4)$",
     "r": "Read the highest point."
    },
    {
     "w": "$y = 4$ touches the graph only at $x = 1$",
     "r": "So there is one solution."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r5-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "What is the first step to solve $5x^2 + 2 = 47$ with square roots?",
   "opts": [
    {
     "t": "Divide only $5x^2$ by $5$",
     "fb": "Every term must be divided.",
     "ok": false
    },
    {
     "t": "Subtract $2$ from both sides",
     "fb": "Then divide by $5$ to isolate $x^2$.",
     "ok": true
    },
    {
     "t": "Take the square root of every term",
     "fb": "A root cannot be split over a sum.",
     "ok": false
    },
    {
     "t": "Subtract $5$ from both sides",
     "fb": "The $5$ multiplies $x^2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$5x^2 = 45$, so $x^2 = 9$",
     "r": "Subtract $2$, then divide by $5$."
    },
    {
     "w": "$x = \\pm 3$",
     "r": "Take both square roots."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r5-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is the complete solution of $x(x + 2) = 6(x + 2)$?",
   "opts": [
    {
     "t": "$x = 6$ or $x = -2$",
     "fb": "Move everything to one side: $(x + 2)(x - 6) = 0$.",
     "ok": true
    },
    {
     "t": "$x = 6$",
     "fb": "Dividing by $x + 2$ loses a solution.",
     "ok": false
    },
    {
     "t": "$x = 0$ or $x = -2$",
     "fb": "The right side is not $0$.",
     "ok": false
    },
    {
     "t": "$x = -6$ or $x = 2$",
     "fb": "The signs are reversed.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -4 8 -10 65 | fn x(x+2) | dash 6,12 | pt 6,48 nw (6, 48) | pt -2,0 s (−2, 0)]]",
     "c": ""
    },
    {
     "w": "$x(x + 2) - 6(x + 2) = 0$",
     "r": "Subtract $6(x + 2)$ from both sides."
    },
    {
     "w": "$(x + 2)(x - 6) = 0$",
     "r": "Take out the common bracket."
    },
    {
     "w": "$x = -2$ or $x = 6$",
     "r": "Set each factor equal to $0$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r5-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Completing the square turns $x^2 - 2x - 8 = 0$ into which equation?",
   "opts": [
    {
     "t": "$(x - 2)^2 = 12$",
     "fb": "Halve $-2$ first.",
     "ok": false
    },
    {
     "t": "$(x - 1)^2 = 9$",
     "fb": "Add $8$, then add $1$ to both sides.",
     "ok": true
    },
    {
     "t": "$(x + 1)^2 = 9$",
     "fb": "Half of $-2$ is $-1$.",
     "ok": false
    },
    {
     "t": "$(x - 1)^2 = 8$",
     "fb": "The $1$ must be added on the right too.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[area x −1 | x −1 | x² −x ; −x 1]]",
     "c": ""
    },
    {
     "w": "$x^2 - 2x + 1 = 8 + 1$",
     "r": "Halve $-2$ and square it."
    },
    {
     "w": "$(x - 1)^2 = 9$",
     "r": "Write the left side as a square."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "r5-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has two real solutions?",
   "opts": [
    {
     "t": "$x^2 + 3x - 1 = 0$",
     "fb": "$9 + 4 = 13$ is positive.",
     "ok": true
    },
    {
     "t": "$x^2 + 3x + 4 = 0$",
     "fb": "$9 - 16 = -7$ is negative.",
     "ok": false
    },
    {
     "t": "$x^2 + 5 = 0$",
     "fb": "$0 - 20 = -20$ is negative.",
     "ok": false
    },
    {
     "t": "$x^2 + 6x + 9 = 0$",
     "fb": "$36 - 36 = 0$, so there is one solution.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$b^2 - 4ac = 3^2 - 4(1)(-1) = 13$",
     "r": "Find the discriminant."
    },
    {
     "w": "$13 > 0$, so there are two real solutions",
     "r": "A positive discriminant gives two values."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r5-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Simplify",
   "stem": "Simplify. $x$ is positive.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\sqrt{75x^2}$",
     "sol": [
      {
       "w": "$\\sqrt{25 \\times 3 \\times x^2}$",
       "r": "Find the square factors.",
       "m": "M1"
      },
      {
       "w": "$5x\\sqrt{3}$",
       "r": "$\\sqrt{25} = 5$ and $\\sqrt{x^2} = x$.",
       "m": "A1"
      }
     ],
     "ans": "$5x\\sqrt{3}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\sqrt{\\dfrac{32}{49}}$",
     "sol": [
      {
       "w": "$\\dfrac{\\sqrt{16 \\times 2}}{\\sqrt{49}}$",
       "r": "Take the root of the top and of the bottom.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{4\\sqrt{2}}{7}$",
       "r": "$\\sqrt{16} = 4$ and $\\sqrt{49} = 7$.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{4\\sqrt{2}}{7}$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "r5-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Combine and rationalize",
   "stem": "Simplify.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$3\\sqrt{20} - \\sqrt{45} + \\sqrt{5}$",
     "sol": [
      {
       "w": "$3 \\times 2\\sqrt{5} - 3\\sqrt{5} + \\sqrt{5}$",
       "r": "$20 = 4 \\times 5$ and $45 = 9 \\times 5$.",
       "m": "M1A1"
      },
      {
       "w": "$6\\sqrt{5} - 3\\sqrt{5} + \\sqrt{5} = 4\\sqrt{5}$",
       "r": "Combine like radicals: $6 - 3 + 1 = 4$.",
       "m": "A1"
      }
     ],
     "ans": "$4\\sqrt{5}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$\\dfrac{\\sqrt{3}}{\\sqrt{10}}$",
     "sol": [
      {
       "w": "$\\dfrac{\\sqrt{3}}{\\sqrt{10}} \\times \\dfrac{\\sqrt{10}}{\\sqrt{10}}$",
       "r": "Multiply the top and the bottom by $\\sqrt{10}$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{\\sqrt{30}}{10}$",
       "r": "$3 \\times 10 = 30$ has no square factor.",
       "m": "A1"
      }
     ],
     "ans": "$\\dfrac{\\sqrt{30}}{10}$"
    }
   ],
   "marks": 5,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "r5-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "From a graph",
   "stem": "The graph shows $y = f(x)$.\n\n[[plot -8 8 -6 6 | grid | 0.5,2,-2.5]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the zeros, the axis of symmetry and the minimum value.",
     "sol": [
      {
       "w": "$x = -5$ and $x = 1$",
       "r": "Read the $x$-intercepts.",
       "m": "A1"
      },
      {
       "w": "$x = -2$",
       "r": "The axis is halfway between the zeros: $\\tfrac{-5 + 1}{2} = -2$.",
       "m": "A1"
      },
      {
       "w": "$-4.5$",
       "r": "The vertex is halfway between $-4$ and $-5$ on the $y$-axis.",
       "m": "A1"
      }
     ],
     "ans": "$-5$ and $1$; $x = -2$; $-4.5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $k$ does $f(x) = k$ have no solution?",
     "sol": [
      {
       "w": "The least value of $f$ is $-4.5$",
       "r": "The line $y = k$ must be below the vertex.",
       "m": "M1"
      },
      {
       "w": "$k < -4.5$",
       "r": "At $k = -4.5$ there is one solution.",
       "m": "A1"
      },
      {
       "f": "[[plot -8 8 -6 6 | grid | 0.5,2,-2.5 | pt -5,0 sw (−5, 0) | pt 1,0 se (1, 0) | pt -2,-4.5 s (−2, −4.5)]]",
       "c": ""
      }
     ],
     "ans": "$k < -4.5$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": true
  },
  {
   "id": "r5-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Square roots",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $3(x + 1)^2 = 60$. Give exact answers.",
     "sol": [
      {
       "w": "$(x + 1)^2 = 20$",
       "r": "Divide both sides by $3$.",
       "m": "M1"
      },
      {
       "w": "$x + 1 = \\pm\\sqrt{20} = \\pm 2\\sqrt{5}$",
       "r": "Take both square roots and simplify.",
       "m": "M1"
      },
      {
       "w": "$x = -1 \\pm 2\\sqrt{5}$",
       "r": "Subtract $1$ from both sides.",
       "m": "A1"
      }
     ],
     "ans": "$x = -1 \\pm 2\\sqrt{5}$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "Write the greater solution to $1$ decimal place.",
     "sol": [
      {
       "w": "$-1 + 2\\sqrt{5} = 3.5$ $(3.4721\\ldots)$",
       "r": "Evaluate the value with $+$.",
       "m": "A1"
      }
     ],
     "ans": "$3.5$"
    }
   ],
   "marks": 4,
   "pages": [
    4
   ],
   "calc": true
  },
  {
   "id": "r5-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Factor",
   "stem": "Solve each equation by factoring.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$x^2 + 6x = 27$",
     "sol": [
      {
       "w": "$x^2 + 6x - 27 = 0$, so $(x + 9)(x - 3) = 0$",
       "r": "Make one side $0$. $9 \\times (-3) = -27$ and $9 - 3 = 6$.",
       "m": "M1"
      },
      {
       "w": "$x = -9$ or $x = 3$",
       "r": "Set each factor equal to $0$.",
       "m": "A1"
      },
      {
       "f": "[[plot -11 5 -40 12 | fn x^2+6x-27 | pt -9,0 ne (−9, 0) | pt 3,0 nw (3, 0)]]",
       "c": ""
      }
     ],
     "ans": "$x = -9$ or $x = 3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$4x^2 - 12x + 5 = 0$",
     "sol": [
      {
       "w": "$4x^2 - 2x - 10x + 5 = 2x(2x - 1) - 5(2x - 1)$",
       "r": "$-2 \\times (-10) = 20 = ac$ and $-2 - 10 = -12$.",
       "m": "M1"
      },
      {
       "w": "$(2x - 5)(2x - 1) = 0$",
       "r": "Take out the common bracket.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{5}{2}$ or $x = \\dfrac{1}{2}$",
       "r": "Set each factor equal to $0$.",
       "m": "A1"
      }
     ],
     "ans": "$x = \\dfrac{5}{2}$ or $x = \\dfrac{1}{2}$"
    }
   ],
   "marks": 5,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "r5-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Complete the square",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^2 + 12x + 8 = 0$ by completing the square.",
     "sol": [
      {
       "f": "[[area x 6 | x 6 | x² 6x ; 6x 36]]",
       "c": ""
      },
      {
       "w": "$x^2 + 12x = -8$",
       "r": "Subtract $8$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$x^2 + 12x + 36 = -8 + 36$",
       "r": "Halve $12$ and square it. Add $36$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$(x + 6)^2 = 28$",
       "r": "Write the left side as a square.",
       "m": "A1"
      },
      {
       "w": "$x = -6 \\pm \\sqrt{28} = -6 \\pm 2\\sqrt{7}$",
       "r": "Take both roots, subtract $6$, and simplify.",
       "m": "A1"
      }
     ],
     "ans": "$x = -6 \\pm 2\\sqrt{7}$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "r5-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "The formula",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $4x^2 + 5x - 3 = 0$ to $3$ significant figures.",
     "sol": [
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} = \\dfrac{-5 \\pm \\sqrt{5^2 - 4(4)(-3)}}{2(4)}$",
       "r": "Substitute $a = 4$, $b = 5$ and $c = -3$.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{-5 \\pm \\sqrt{73}}{8}$",
       "r": "$25 + 48 = 73$.",
       "m": "A1"
      },
      {
       "w": "$x = 0.443$ $(0.44300\\ldots)$",
       "r": "Use $+$.",
       "m": "A1"
      },
      {
       "w": "$x = -1.69$ $(-1.6930\\ldots)$",
       "r": "Use $-$.",
       "m": "A1"
      },
      {
       "h": "Method 2: Graphing calculator"
      },
      {
       "w": "$y = 4x^2 + 5x - 3$",
       "r": "Graph the left side.",
       "m": "M1"
      },
      {
       "w": "G-Solv, then ROOT",
       "r": "The roots are the $x$-intercepts.",
       "m": "M1"
      },
      {
       "w": "$x = -1.69$ $(-1.6930\\ldots)$",
       "r": "Read the first root.",
       "m": "A1"
      },
      {
       "w": "$x = 0.443$ $(0.44300\\ldots)$",
       "r": "Move right to the second root.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 2 -6 6 | fn 4x^2+5x-3 | pt 0.443,0 se 0.443 | pt -1.693,0 sw −1.69]]",
       "c": ""
      }
     ],
     "ans": "$x = 0.443$ or $x = -1.69$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": true
  },
  {
   "id": "r5-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "A sports field",
   "stem": "A field is $80$ m by $50$ m. A path of equal width $x$ m is built all around the outside. The total area of the field and path is $4600$ m$^2$.\n\n[[geo auto 280 190 | poly 0,0 90,0 90,60 0,60 | part 5,5 85,5 85,55 5,55 | side 5,5 85,5 80 m | side 85,5 85,55 50 m | name 45,2.5 x | name 45,30 field]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an equation for $x$ in the form $ax^2 + bx + c = 0$.",
     "sol": [
      {
       "w": "$(80 + 2x)(50 + 2x) = 4600$",
       "r": "The path adds $x$ at both ends of each side.",
       "m": "M1"
      },
      {
       "w": "$4x^2 + 260x - 600 = 0$",
       "r": "Expand to $4x^2 + 260x + 4000$, then subtract $4600$. $x^2 + 65x - 150 = 0$ is also correct.",
       "m": "A1"
      }
     ],
     "ans": "$4x^2 + 260x - 600 = 0$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the width of the path to $3$ significant figures.",
     "sol": [
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{-65 \\pm \\sqrt{65^2 - 4(1)(-150)}}{2(1)}$",
       "r": "Divide by $4$ first, then use $a = 1$, $b = 65$ and $c = -150$.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{-65 \\pm \\sqrt{4825}}{2}$",
       "r": "$4225 + 600 = 4825$.",
       "m": "A1"
      },
      {
       "w": "$x = 2.23$ $(2.2311\\ldots)$ m",
       "r": "Reject the negative value, because a width is positive.",
       "m": "A1"
      },
      {
       "h": "Method 2: Graphing calculator"
      },
      {
       "w": "$y = x^2 + 65x - 150$",
       "r": "Graph the left side near $x = 0$.",
       "m": "M1"
      },
      {
       "w": "$x = 2.23$ $(2.2311\\ldots)$",
       "r": "Use G-Solv, then ROOT.",
       "m": "A1"
      },
      {
       "w": "Width $2.23$ m",
       "r": "The other root is negative.",
       "m": "A1"
      }
     ],
     "ans": "$2.23$ m"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": true
  },
  {
   "id": "r5-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "One equation, three methods",
   "stem": "Consider $x^2 - 6x + k = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve it when $k = 5$ by factoring.",
     "sol": [
      {
       "w": "$(x - 1)(x - 5) = 0$",
       "r": "Two numbers with product $5$ and sum $-6$ are $-1$ and $-5$.",
       "m": "M1"
      },
      {
       "w": "$x = 1$ or $x = 5$",
       "r": "Set each factor equal to $0$.",
       "m": "A1"
      }
     ],
     "ans": "$x = 1$ or $x = 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve it when $k = 1$ by completing the square.",
     "sol": [
      {
       "w": "$x^2 - 6x + 9 = -1 + 9$",
       "r": "Subtract $1$, then add $9$ to both sides.",
       "m": "M1"
      },
      {
       "w": "$(x - 3)^2 = 8$",
       "r": "Write the left side as a square.",
       "m": "A1"
      },
      {
       "w": "$x = 3 \\pm \\sqrt{8} = 3 \\pm 2\\sqrt{2}$",
       "r": "Take both roots, add $3$, and simplify.",
       "m": "A1"
      }
     ],
     "ans": "$x = 3 \\pm 2\\sqrt{2}$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "For which values of $k$ are there two, one and no real solutions?",
     "sol": [
      {
       "w": "$b^2 - 4ac = (-6)^2 - 4(1)(k) = 36 - 4k$",
       "r": "Find the discriminant.",
       "m": "M1"
      },
      {
       "w": "Two solutions if $36 - 4k > 0$, so $k < 9$",
       "r": "Solve for $k$. Reverse the symbol when you divide by $-4$.",
       "m": "A1"
      },
      {
       "w": "One if $k = 9$, and none if $k > 9$",
       "r": "The discriminant is $0$, then negative.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 7 -6 10 | fn x^2-6x+5 | fd x^2-6x+9 | fd x^2-6x+13 | tag 3,-4 s k = 5 | tag 3,0 n k = 9 | tag 3,4 n k = 13]]",
       "c": ""
      }
     ],
     "ans": "Two for $k < 9$, one for $k = 9$, none for $k > 9$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Show that the two solutions always add to $6$.",
     "sol": [
      {
       "w": "$x = \\dfrac{6 \\pm \\sqrt{36 - 4k}}{2} = 3 \\pm \\dfrac{\\sqrt{36 - 4k}}{2}$",
       "r": "Use the quadratic formula with $a = 1$, $b = -6$ and $c = k$.",
       "m": "M1"
      },
      {
       "w": "The $\\pm$ parts cancel in the sum, so it is $3 + 3 = 6$",
       "r": "Add the solution with $+$ and the solution with $-$.",
       "m": "A1"
      }
     ],
     "ans": "$3 + 3 = 6$ (AG)"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    4,
    6,
    7
   ],
   "calc": true
  },
  {
   "id": "r5-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A garden by a wall",
   "stem": "A gardener has $28$ m of fence for three sides of a rectangular garden. The fourth side is a wall. The two sides that meet the wall are each $x$ m long.\n\n[[geo auto 260 160 | poly 0,0 14,0 14,7 0,7 | bold -1.5,7 15.5,7 | name 7,3.5 garden | tag 7,7 n wall | side 0,0 0,7 x | side 14,7 14,0 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that the area is $A = 28x - 2x^2$.",
     "sol": [
      {
       "f": "[[geo auto 260 160 | poly 0,0 14,0 14,7 0,7 | bold -1.5,7 15.5,7 | name 7,3.5 garden | tag 7,7 n wall | side 0,0 0,7 x | side 14,7 14,0 x | side 14,0 0,0 28 − 2x]]",
       "c": "The third side uses the rest of the fence."
      },
      {
       "w": "The third side is $28 - 2x$",
       "r": "Two sides of $x$ m use $2x$ m of fence.",
       "m": "M1"
      },
      {
       "w": "$A = x(28 - 2x) = 28x - 2x^2$",
       "r": "Area is length times width.",
       "m": "A1"
      }
     ],
     "ans": "$A = 28x - 2x^2$ (AG)"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find the values of $x$ that give an area of $90$ m$^2$.",
     "sol": [
      {
       "w": "$28x - 2x^2 = 90$, so $x^2 - 14x + 45 = 0$",
       "r": "Move all the terms to one side, then divide by $2$.",
       "m": "M1"
      },
      {
       "w": "$(x - 5)(x - 9) = 0$",
       "r": "Two numbers with product $45$ and sum $-14$ are $-5$ and $-9$.",
       "m": "A1"
      },
      {
       "w": "$x = 5$ or $x = 9$",
       "r": "Both work: the third side is $18$ m or $10$ m.",
       "m": "A1"
      }
     ],
     "ans": "$x = 5$ or $x = 9$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Use symmetry to find the greatest area.",
     "sol": [
      {
       "w": "$x = \\dfrac{5 + 9}{2} = 7$",
       "r": "The two values have the same area, so the axis of symmetry is halfway between them.",
       "m": "M1"
      },
      {
       "w": "$A = 28(7) - 2(7)^2 = 196 - 98$",
       "r": "Substitute $x = 7$.",
       "m": "M1"
      },
      {
       "w": "$98$ m$^2$",
       "r": "The graph opens downward, so the vertex is a maximum.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 16 0 120 | fn 28x-2x^2 ; 0 14 | ha 90 | pt 5,90 nw (5, 90) | pt 9,90 ne (9, 90) | pt 7,98 n (7, 98) | xl x (m) | yl area (m²)]]",
       "c": ""
      }
     ],
     "ans": "$98$ m$^2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Can the area be $100$ m$^2$? Use the discriminant.",
     "sol": [
      {
       "w": "$x^2 - 14x + 50 = 0$ has $b^2 - 4ac = 196 - 200 = -4$",
       "r": "Set the area equal to $100$ and simplify.",
       "m": "M1"
      },
      {
       "w": "$-4 < 0$, so it is not possible",
       "r": "There is no real solution. This agrees with part (c).",
       "m": "R1"
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    5,
    8
   ],
   "calc": true
  }
 ]
};
