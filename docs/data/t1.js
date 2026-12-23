window.UNITS=window.UNITS||{};
window.UNITS.t1={
 "id": "t1",
 "no": 1,
 "title": "Polynomial Functions",
 "pages": [
  {
   "n": 1,
   "title": "Degree, type and leading coefficient",
   "skills": "1.01",
   "topic": "Graphs",
   "uses": [],
   "goal": "Decide whether a function is a polynomial, and name its degree, type and leading coefficient.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p1-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which of these is a polynomial function?",
     "opts": [
      {
       "t": "$h(x) = 4\\sqrt{x} - 5$",
       "fb": "$\\sqrt{x} = x^{1/2}$, and $\\tfrac12$ is not a whole number.",
       "ok": false
      },
      {
       "t": "$g(x) = 3x^{-2} + 1$",
       "fb": "The exponent $-2$ is negative.",
       "ok": false
      },
      {
       "t": "$k(x) = 2^x + x$",
       "fb": "The variable is in the exponent, so this is exponential.",
       "ok": false
      },
      {
       "t": "$f(x) = \\sqrt{2}\\,x^3 - x$",
       "fb": "Every power of $x$ is a whole number. A coefficient may be any real number.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt{2}\\,x^3 - x^1$",
       "r": "Check each exponent of $x$: they are $3$ and $1$. A polynomial needs whole-number exponents."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the leading coefficient of $f(x) = 6x - 2x^2 + 7x^3 - 4$?",
     "opts": [
      {
       "t": "$6$",
       "fb": "This is the first term as written, not the term of greatest degree.",
       "ok": false
      },
      {
       "t": "$-4$",
       "fb": "This is the constant term.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "$3$ is the degree, not the leading coefficient.",
       "ok": false
      },
      {
       "t": "$7$",
       "fb": "In standard form the first term is $7x^3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$f(x) = 7x^3 - 2x^2 + 6x - 4$",
       "r": "Write the terms from the greatest power to the least."
      },
      {
       "w": "Leading coefficient $7$",
       "r": "It multiplies the term of greatest degree."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p1-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the degree of $f(x) = x^2(x - 3)(x + 1)$?",
     "opts": [
      {
       "t": "$3$",
       "fb": "This counts the number of factors, not their degrees.",
       "ok": false
      },
      {
       "t": "$2$",
       "fb": "This counts only $x^2$.",
       "ok": false
      },
      {
       "t": "$5$",
       "fb": "Each bracket has degree $1$.",
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "The degrees of the factors add: $2 + 1 + 1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x^2 \\cdot x \\cdot x = x^4$",
       "r": "Multiply the highest-degree term of each factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Standard form",
     "stem": "$p(x) = 3x - 2x^4 + 7$",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Write $p(x)$ in standard form.",
       "sol": [
        {
         "w": "$p(x) = -2x^4 + 3x + 7$",
         "r": "Order the terms from the greatest power to the least.",
         "m": "A1"
        }
       ],
       "ans": "$-2x^4 + 3x + 7$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the degree and the type of $p(x)$.",
       "sol": [
        {
         "w": "Degree $4$",
         "r": "The greatest exponent of $x$ is $4$.",
         "m": "A1"
        },
        {
         "w": "Quartic",
         "r": "A polynomial of degree $4$ is called quartic.",
         "m": "A1"
        }
       ],
       "ans": "Degree $4$, quartic"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "State the leading coefficient.",
       "sol": [
        {
         "w": "$-2$",
         "r": "Take the number on the term of degree $4$, with its sign.",
         "m": "A1"
        }
       ],
       "ans": "$-2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From factored form",
     "stem": "$q(x) = -3x(x - 4)^2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the degree of $q(x)$ and name its type.",
       "sol": [
        {
         "w": "$x \\cdot x^2 = x^3$",
         "r": "Multiply the highest power of $x$ from each factor.",
         "m": "M1"
        },
        {
         "w": "Degree $3$, cubic",
         "r": "A polynomial of degree $3$ is called cubic.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -35 25 | fn -3x(x-4)^2]]",
         "c": "The graph of this cubic falls to the right, because the leading coefficient is negative."
        }
       ],
       "ans": "Degree $3$, cubic"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the leading coefficient and the constant term.",
       "sol": [
        {
         "h": "Method 1: Expand"
        },
        {
         "w": "$-3x(x^2 - 8x + 16) = -3x^3 + 24x^2 - 48x$",
         "r": "Square the bracket, then multiply by $-3x$.",
         "m": "M1"
        },
        {
         "w": "Leading coefficient $-3$, constant term $0$",
         "r": "There is no term without $x$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Use only the end terms"
        },
        {
         "w": "$-3x \\cdot x^2 = -3x^3$ and $-3(0)(0 - 4)^2 = 0$",
         "r": "The leading term comes from the leading terms of the factors, and the constant term is $q(0)$.",
         "m": "M1"
        },
        {
         "w": "Leading coefficient $-3$, constant term $0$",
         "r": "Read both values.",
         "m": "A1"
        }
       ],
       "ans": "Leading coefficient $-3$, constant term $0$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Missing coefficients",
     "stem": "$r(x) = (k - 2)x^4 + 5x^3 - x + 1$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which value of $k$ is $r(x)$ a cubic function? Explain.",
       "sol": [
        {
         "w": "$k - 2 = 0$",
         "r": "A cubic has no $x^4$ term, so its coefficient must be zero.",
         "m": "M1"
        },
        {
         "w": "$k = 2$",
         "r": "Add $2$ to both sides.",
         "m": "A1"
        }
       ],
       "ans": "$k = 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For $k \\ne 2$, find $k$ so that the leading coefficient is $-4$.",
       "sol": [
        {
         "w": "$k - 2 = -4$",
         "r": "Set the coefficient of $x^4$ equal to $-4$.",
         "m": "M1"
        },
        {
         "w": "$k = -2$",
         "r": "Add $2$ to both sides.",
         "m": "A1"
        }
       ],
       "ans": "$k = -2$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Evaluating polynomials",
   "skills": "1.02",
   "topic": "Graphs",
   "uses": [
    1
   ],
   "goal": "Find the value of a polynomial for a given input, including negative inputs.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = -x^2 + 2x$. What is $f(-3)$?",
     "opts": [
      {
       "t": "$-15$",
       "fb": "$-(-3)^2 = -9$ and $2(-3) = -6$.",
       "ok": true
      },
      {
       "t": "$-3$",
       "fb": "$-9 + 6$ uses $+6$, but $2(-3) = -6$.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "This squares to get $+9$ and keeps it positive. The minus sign is outside the square.",
       "ok": false
      },
      {
       "t": "$15$",
       "fb": "Both terms are negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$f(-3) = -(-3)^2 + 2(-3)$",
       "r": "Put brackets around $-3$."
      },
      {
       "w": "$= -9 - 6 = -15$",
       "r": "Square first, then apply the minus sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What does $f(0)$ give for any polynomial $f$?",
     "opts": [
      {
       "t": "A zero of the function",
       "fb": "A zero is an input that gives output $0$.",
       "ok": false
      },
      {
       "t": "The leading coefficient",
       "fb": "That multiplies the highest power, which becomes $0$.",
       "ok": false
      },
      {
       "t": "The constant term, which is the $y$-intercept",
       "fb": "Every term with $x$ becomes $0$.",
       "ok": true
      },
      {
       "t": "Always $0$",
       "fb": "Only if there is no constant term.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 4 -4 9 | fn x^3-2x^2-x+4 | pt 0,4 nw (0, 4)]]",
       "c": "An example with constant term 4: the graph crosses the y-axis at 4."
      },
      {
       "w": "$f(0) = a_n(0)^n + \\dots + a_1(0) + a_0 = a_0$",
       "r": "All the terms containing $x$ vanish."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p2-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$g(2) = 0$ for a polynomial $g$. What does this tell you?",
     "opts": [
      {
       "t": "The degree of $g$ is $2$",
       "fb": "One value does not give the degree.",
       "ok": false
      },
      {
       "t": "The graph crosses or touches the $x$-axis at $x = 2$",
       "fb": "The point $(2, 0)$ is on the graph.",
       "ok": true
      },
      {
       "t": "The graph crosses the $y$-axis at $2$",
       "fb": "The $y$-intercept is $g(0)$.",
       "ok": false
      },
      {
       "t": "$g(0) = 2$",
       "fb": "The input and output are swapped.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 4 -7 7 | fn (x-2)(x+1)^2/2 | pt 2,0 se (2, 0)]]",
       "c": "An example of a graph with g(2) = 0."
      },
      {
       "w": "$(2, g(2)) = (2, 0)$",
       "r": "A point with output $0$ lies on the $x$-axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Substitute",
     "stem": "$f(x) = 2x^3 - x^2 + 4$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $f(2)$.",
       "sol": [
        {
         "w": "$f(2) = 2(2)^3 - (2)^2 + 4$",
         "r": "Replace every $x$ with $2$.",
         "m": "M1"
        },
        {
         "w": "$f(2) = 16 - 4 + 4 = 16$",
         "r": "Work out powers, then multiply, then add.",
         "m": "A1"
        }
       ],
       "ans": "$16$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $f(-1)$.",
       "sol": [
        {
         "w": "$f(-1) = 2(-1)^3 - (-1)^2 + 4$",
         "r": "Keep $-1$ in brackets.",
         "m": "M1"
        },
        {
         "w": "$f(-1) = -2 - 1 + 4 = 1$",
         "r": "$(-1)^3 = -1$ and $(-1)^2 = 1$.",
         "m": "A1"
        }
       ],
       "ans": "$1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Fractions and unknowns",
     "stem": "$g(x) = 4x^3 - 2x + k$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Given that $g(1) = 5$, find $k$.",
       "sol": [
        {
         "w": "$4(1)^3 - 2(1) + k = 5$",
         "r": "Substitute $x = 1$ and set the result equal to $5$.",
         "m": "M1"
        },
        {
         "w": "$k = 3$",
         "r": "$2 + k = 5$.",
         "m": "A1"
        }
       ],
       "ans": "$k = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Hence find $g\\left(\\tfrac12\\right)$.",
       "sol": [
        {
         "w": "$g\\left(\\tfrac12\\right) = 4\\left(\\tfrac12\\right)^3 - 2\\left(\\tfrac12\\right) + 3$",
         "r": "Use $k = 3$.",
         "m": "M1"
        },
        {
         "w": "$= \\tfrac12 - 1 + 3 = \\tfrac52$",
         "r": "$4 \\times \\tfrac18 = \\tfrac12$.",
         "m": "A1"
        }
       ],
       "ans": "$\\dfrac52$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A model",
     "stem": "The volume of a box, in cm$^3$, is $V(x) = x(20 - 2x)(14 - 2x)$, where $x$ cm is the height.\n\n[[solid box 9 6 2.5 | w 20 − 2x | d 14 − 2x | h x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $V(3)$.",
       "sol": [
        {
         "w": "$V(3) = 3(20 - 6)(14 - 6)$",
         "r": "Substitute $x = 3$ in each factor.",
         "m": "M1"
        },
        {
         "w": "$V(3) = 3 \\times 14 \\times 8 = 336$ cm$^3$",
         "r": "Multiply.",
         "m": "A1"
        }
       ],
       "ans": "$336$ cm$^3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why $x = 8$ gives no real box.",
       "sol": [
        {
         "w": "$14 - 2(8) = -2$",
         "r": "Test each side length at $x = 8$.",
         "m": "M1"
        },
        {
         "w": "A side cannot have a negative length, so $x = 8$ is not possible.",
         "r": "The domain is $0 < x < 7$.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 8 0 400 | fn x(20-2x)(14-2x) ; 0 7 | pt 3,336 e (3, 336) | xl height x (cm) | yl volume (cm³)]]",
         "c": "The model only makes sense for x between 0 and 7."
        }
       ],
       "ans": "One side would be $-2$ cm long"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "End behavior",
   "skills": "1.03",
   "topic": "Graphs",
   "uses": [
    1
   ],
   "goal": "Describe what a polynomial graph does far to the left and far to the right.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which two facts decide the end behavior of a polynomial?",
     "opts": [
      {
       "t": "Its constant term and its degree",
       "fb": "The constant only moves the graph up or down.",
       "ok": false
      },
      {
       "t": "Its degree and its leading coefficient",
       "fb": "The leading term is far larger than the rest when $|x|$ is large.",
       "ok": true
      },
      {
       "t": "Its zeros and its $y$-intercept",
       "fb": "These describe the middle of the graph.",
       "ok": false
      },
      {
       "t": "The number of terms and the constant term",
       "fb": "Neither affects large values of $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -9 9 | fn x^4-3x^2-1 | fd -x^3+3x]]",
       "c": "The solid graph has even degree and a positive leading coefficient. The dashed graph has odd degree and a negative leading coefficient."
      },
      {
       "w": "$f(x) \\approx a_n x^n$ for large $|x|$",
       "r": "The term of greatest degree dominates."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p3-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which describes $f(x) = -2x^5 + 4x^2$?",
     "opts": [
      {
       "t": "Up on the left, down on the right",
       "fb": "Odd degree with a negative leading coefficient.",
       "ok": true
      },
      {
       "t": "Down on both sides",
       "fb": "That needs an even degree.",
       "ok": false
      },
      {
       "t": "Up on both sides",
       "fb": "That needs an even degree and a positive coefficient.",
       "ok": false
      },
      {
       "t": "Down on the left, up on the right",
       "fb": "This is odd degree with a positive coefficient.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 4 -40 40 | fn -2x^5+4x^2]]",
       "c": ""
      },
      {
       "w": "$x \\to -\\infty$: $-2x^5 \\to +\\infty$",
       "r": "A negative number to an odd power is negative, and $-2$ times it is positive."
      },
      {
       "w": "$x \\to +\\infty$: $-2x^5 \\to -\\infty$",
       "r": "A positive power times $-2$ is negative."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What happens to $g(x) = 7x^2 - x^4$ as $x \\to \\infty$?",
     "opts": [
      {
       "t": "$g(x) \\to \\infty$",
       "fb": "$7x^2$ is not the leading term.",
       "ok": false
      },
      {
       "t": "$g(x) \\to -\\infty$",
       "fb": "The leading term is $-x^4$, even though it is written second.",
       "ok": true
      },
      {
       "t": "$g(x) \\to 7$",
       "fb": "A polynomial has no horizontal asymptote.",
       "ok": false
      },
      {
       "t": "$g(x) \\to 0$",
       "fb": "A polynomial of degree at least $1$ does not level off.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -25 15 | fn 7x^2-x^4]]",
       "c": "Both ends of the graph go down."
      },
      {
       "w": "$g(x) = -x^4 + 7x^2$",
       "r": "Write in standard form first."
      },
      {
       "w": "Leading term $-x^4 \\to -\\infty$",
       "r": "Even degree, negative coefficient."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "State the ends",
     "stem": "$f(x) = 3x^4 - 8x + 1$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete: as $x \\to -\\infty$, $f(x) \\to \\,?$, and as $x \\to +\\infty$, $f(x) \\to \\,?$",
       "sol": [
        {
         "w": "Degree $4$ is even and $a = 3 > 0$",
         "r": "Find the leading term $3x^4$.",
         "m": "M1"
        },
        {
         "w": "$f(x) \\to +\\infty$ at both ends",
         "r": "An even power is positive on both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 3 -10 25 | fn 3x^4-8x+1]]",
         "c": ""
        }
       ],
       "ans": "$f(x) \\to \\infty$ at both ends"
      }
     ],
     "marks": 2
    },
    {
     "id": "t1-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factored form",
     "stem": "$g(x) = -x(x + 2)(x - 5)$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the leading term of $g(x)$.",
       "sol": [
        {
         "w": "$-x \\cdot x \\cdot x$",
         "r": "Multiply the leading terms of the three factors.",
         "m": "M1"
        },
        {
         "w": "$-x^3$",
         "r": "Keep the negative sign.",
         "m": "A1"
        }
       ],
       "ans": "$-x^3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the end behavior of $g$.",
       "sol": [
        {
         "w": "As $x \\to -\\infty$, $g(x) \\to +\\infty$",
         "r": "$-x^3$ is positive when $x$ is negative.",
         "m": "A1"
        },
        {
         "w": "As $x \\to +\\infty$, $g(x) \\to -\\infty$",
         "r": "$-x^3$ is negative when $x$ is positive.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 7 -20 35 | fn -x(x+2)(x-5) | pt -2,0 sw −2 | pt 5,0 ne 5]]",
         "c": ""
        }
       ],
       "ans": "Up on the left, down on the right"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Work backwards",
     "stem": "The graph of $y = h(x)$ is shown.\n\n[[plot -4 4 -10 10 | -1,0,5,0,-4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State whether the degree of $h$ is odd or even, and the sign of its leading coefficient. Give reasons.",
       "sol": [
        {
         "w": "Even degree",
         "r": "Both ends point the same way.",
         "m": "R1"
        },
        {
         "w": "Negative leading coefficient",
         "r": "Both ends point down.",
         "m": "R1"
        }
       ],
       "ans": "Even degree, negative leading coefficient"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What is the least possible degree of $h$? Explain.",
       "sol": [
        {
         "w": "The graph crosses the $x$-axis $4$ times",
         "r": "Count the zeros: $-2, -1, 1, 2$.",
         "m": "M1"
        },
        {
         "w": "Least degree $4$",
         "r": "A polynomial of degree $n$ has at most $n$ zeros.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 4 -10 10 | -1,0,5,0,-4 | pt -2,0 nw | pt -1,0 nw | pt 1,0 ne | pt 2,0 ne]]",
         "c": "The graph crosses the x-axis 4 times."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Sketching from zeros and end behavior",
   "skills": "1.04",
   "topic": "Graphs",
   "uses": [
    1,
    2,
    3
   ],
   "goal": "Sketch a polynomial using its zeros, its $y$-intercept, its end behavior and a few points.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What are the zeros of $f(x) = (x - 2)(x + 1)(x + 3)$?",
     "opts": [
      {
       "t": "$-3, -1, 2$",
       "fb": "Each factor is $0$ at the opposite sign.",
       "ok": true
      },
      {
       "t": "$-6$ only",
       "fb": "That is the $y$-intercept.",
       "ok": false
      },
      {
       "t": "$-2, 1, 3$",
       "fb": "The signs are reversed.",
       "ok": false
      },
      {
       "t": "$2, 1, 3$",
       "fb": "$x + 1 = 0$ gives $x = -1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 4 -10 14 | fn (x-2)(x+1)(x+3) | pt -3,0 nw −3 | pt -1,0 ne −1 | pt 2,0 nw 2]]",
       "c": ""
      },
      {
       "w": "$x - 2 = 0$, $x + 1 = 0$ or $x + 3 = 0$",
       "r": "A product is zero when a factor is zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the $y$-intercept of $f(x) = (x - 2)(x + 1)(x + 3)$?",
     "opts": [
      {
       "t": "$0$",
       "fb": "$0$ is not a zero of $f$.",
       "ok": false
      },
      {
       "t": "$-6$",
       "fb": "$f(0) = (-2)(1)(3)$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "This is a zero, an $x$-value.",
       "ok": false
      },
      {
       "t": "$6$",
       "fb": "One factor is negative at $x = 0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 4 -10 14 | fn (x-2)(x+1)(x+3) | pt 0,-6 w (0, −6)]]",
       "c": ""
      },
      {
       "w": "$f(0) = (-2)(1)(3) = -6$",
       "r": "Substitute $x = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p4-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which function has this graph?\n\n[[plot -4 4 -8 8 | 1,0,-4,0]]",
     "opts": [
      {
       "t": "$y = x(x - 4)$",
       "fb": "Its zeros are $0$ and $4$.",
       "ok": false
      },
      {
       "t": "$y = -x(x - 2)(x + 2)$",
       "fb": "This would fall on the right.",
       "ok": false
      },
      {
       "t": "$y = x(x - 2)(x + 2)$",
       "fb": "Zeros $-2, 0, 2$, rising on the right.",
       "ok": true
      },
      {
       "t": "$y = x^2 - 4$",
       "fb": "A parabola has at most two zeros.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Zeros $-2, 0, 2$",
       "r": "Read the $x$-intercepts, which give factors $x + 2$, $x$ and $x - 2$."
      },
      {
       "w": "Rises to the right",
       "r": "So the leading coefficient is positive."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Zeros and intercept",
     "stem": "$f(x) = (x + 2)(x - 1)(x - 3)$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the zeros and the $y$-intercept.",
       "sol": [
        {
         "w": "$x = -2, 1, 3$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "w": "$f(0) = (2)(-1)(-3) = 6$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        }
       ],
       "ans": "Zeros $-2, 1, 3$; $y$-intercept $6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch $y = f(x)$.\n\n[[plot -4 5 -10 10 | grid]]",
       "sol": [
        {
         "w": "Cubic with positive leading coefficient: down on the left, up on the right",
         "r": "Decide the end behavior first.",
         "m": "M1"
        },
        {
         "w": "Draw through $(-2,0)$, $(0,6)$, $(1,0)$ and $(3,0)$",
         "r": "Join the points with one smooth curve.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 5 -10 10 | fn (x+2)(x-1)(x-3) | grid | pt -2,0 nw −2 | pt 1,0 ne 1 | pt 3,0 se 3 | pt 0,6 w (0, 6)]]",
         "c": ""
        }
       ],
       "ans": "A cubic through $(-2,0)$, $(0,6)$, $(1,0)$, $(3,0)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Table first",
     "stem": "$g(x) = -x^3 + 4x$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Complete a table of values for $x = -3, -1, 1, 3$.",
       "sol": [
        {
         "w": "$g(-3) = 27 - 12 = 15$, $g(-1) = 1 - 4 = -3$",
         "r": "Substitute into $-x^3 + 4x$.",
         "m": "M1"
        },
        {
         "w": "$g(1) = 3$, $g(3) = -15$",
         "r": "$g$ has opposite values at opposite inputs.",
         "m": "A1"
        }
       ],
       "ans": "$15, -3, 3, -15$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the zeros of $g$.",
       "sol": [
        {
         "w": "$-x(x^2 - 4) = -x(x - 2)(x + 2) = 0$",
         "r": "Take out $-x$, then use the difference of squares.",
         "m": "M1"
        },
        {
         "w": "$x = -2, 0, 2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        }
       ],
       "ans": "$-2, 0, 2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Sketch $y = g(x)$.\n\n[[plot -4 4 -16 16 | grid]]",
       "sol": [
        {
         "w": "Up on the left, down on the right",
         "r": "The leading term is $-x^3$.",
         "m": "M1"
        },
        {
         "w": "[[plot -4 4 -16 16 | fn -x^3+4x | grid | pt -2,0 ne −2 | pt 0,0 se | pt 2,0 ne 2 | pt -3,15 e (−3, 15) | pt 3,-15 w (3, −15)]]",
         "r": "Draw through the zeros and the table points.",
         "m": "A1"
        }
       ],
       "ans": "A cubic through $(-2,0)$, $(0,0)$, $(2,0)$, falling at both far ends"
      }
     ],
     "marks": 6
    },
    {
     "id": "t1-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A repeated factor",
     "stem": "$h(x) = (x + 1)(x - 2)^2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the intercepts of $y = h(x)$.",
       "sol": [
        {
         "w": "Zeros $-1$ and $2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "w": "$h(0) = (1)(-2)^2 = 4$",
         "r": "Substitute $x = 0$.",
         "m": "A1"
        }
       ],
       "ans": "$x$-intercepts $-1, 2$; $y$-intercept $4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch the graph, showing clearly what happens at each zero.\n\n[[plot -3 4 -6 8 | grid]]",
       "sol": [
        {
         "w": "The graph crosses at $x = -1$ and touches at $x = 2$",
         "r": "$(x - 2)^2$ is never negative, so the sign does not change at $2$.",
         "m": "R1"
        },
        {
         "w": "Down on the left, up on the right",
         "r": "The leading term is $x^3$.",
         "m": "M1"
        },
        {
         "w": "[[plot -3 4 -6 8 | fn (x+1)(x-2)^2 | grid | pt -1,0 nw −1 | pt 2,0 s 2 | pt 0,4 ne (0, 4)]]",
         "r": "Join the intercepts with a smooth curve.",
         "m": "A1"
        }
       ],
       "ans": "Crosses at $(-1,0)$, touches at $(2,0)$, passes through $(0,4)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Increasing, decreasing, positive and negative",
   "skills": "1.05",
   "topic": "Graphs",
   "uses": [
    4
   ],
   "goal": "Use interval notation to say where a graph rises, falls, and lies above or below the $x$-axis.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p5-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "When is a function positive on an interval?",
     "opts": [
      {
       "t": "When its graph is right of the $y$-axis",
       "fb": "That only describes $x$.",
       "ok": false
      },
      {
       "t": "When its graph is above the $x$-axis there",
       "fb": "Positive describes the output values.",
       "ok": true
      },
      {
       "t": "When its graph rises from left to right there",
       "fb": "That is increasing.",
       "ok": false
      },
      {
       "t": "When $x$ is positive there",
       "fb": "The sign of $x$ does not decide the sign of $f(x)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 6 -6 7 | fn x^2-2x-3 | under x^2-2x-3 ; -4 -1 | under x^2-2x-3 ; 3 6]]",
       "c": "An example. The function is positive where its graph is above the x-axis."
      },
      {
       "w": "$f(x) > 0$",
       "r": "The $y$-value of each point is greater than zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The graph shows $y = f(x) = x^2 - 4$. On which interval is $f$ decreasing?\n\n[[plot -5 5 -6 8 | 1,0,-4 | @ -2,0 2,0 0,-4]]",
     "opts": [
      {
       "t": "$(-\\infty, -4)$",
       "fb": "Intervals for increasing and decreasing use $x$-values.",
       "ok": false
      },
      {
       "t": "$(0, \\infty)$",
       "fb": "There the graph rises.",
       "ok": false
      },
      {
       "t": "$(-\\infty, 0)$",
       "fb": "The graph falls until the vertex at $x = 0$.",
       "ok": true
      },
      {
       "t": "$(-2, 2)$",
       "fb": "This is where $f$ is negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Vertex at $x = 0$",
       "r": "The graph changes from falling to rising."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For the same $f(x) = x^2 - 4$, where is $f(x) < 0$?",
     "opts": [
      {
       "t": "$(-2, 2)$",
       "fb": "The graph is below the $x$-axis between its zeros.",
       "ok": true
      },
      {
       "t": "$(-\\infty, 0)$",
       "fb": "This is where $f$ decreases.",
       "ok": false
      },
      {
       "t": "$[-2, 2]$",
       "fb": "At $\\pm 2$ the value is $0$, not negative.",
       "ok": false
      },
      {
       "t": "$(-\\infty, -2) \\cup (2, \\infty)$",
       "fb": "There $f$ is positive.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 5 -6 8 | fn x^2-4 | under x^2-4 ; -2 2 | pt -2,0 nw −2 | pt 2,0 ne 2]]",
       "c": "The shaded part shows where the graph is below the x-axis."
      },
      {
       "w": "$x^2 - 4 = 0$ at $x = \\pm2$",
       "r": "Find where the graph meets the axis."
      },
      {
       "w": "$f(0) = -4 < 0$",
       "r": "Test one point between."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the signs",
     "stem": "The graph of $y = f(x) = (x + 1)(x - 3)$ is shown.\n\n[[plot -4 6 -6 8 | 1,-2,-3 | @ -1,0 3,0 1,-4]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State where $f(x) > 0$.",
       "sol": [
        {
         "w": "Zeros at $x = -1$ and $x = 3$",
         "r": "The sign can only change at a zero.",
         "m": "M1"
        },
        {
         "w": "$(-\\infty, -1) \\cup (3, \\infty)$",
         "r": "The graph is above the axis outside the zeros.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 6 -6 8 | fn x^2-2x-3 | under x^2-2x-3 ; -4 -1 | under x^2-2x-3 ; 3 6]]",
         "c": "The shaded parts show where f(x) > 0."
        }
       ],
       "ans": "$(-\\infty, -1) \\cup (3, \\infty)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State where $f$ is increasing and where it is decreasing.",
       "sol": [
        {
         "w": "Vertex at $x = 1$",
         "r": "It is halfway between the zeros.",
         "m": "M1"
        },
        {
         "w": "Decreasing on $(-\\infty, 1)$, increasing on $(1, \\infty)$",
         "r": "Read the graph from left to right.",
         "m": "A1"
        }
       ],
       "ans": "Decreasing $(-\\infty, 1)$, increasing $(1, \\infty)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A cubic",
     "stem": "The graph of $y = g(x) = x^3 - 3x$ is shown, with turning points marked.\n\n[[plot -3 3 -5 5 | 1,0,-3,0 | @ -1,2 1,-2]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the intervals where $g$ is increasing and decreasing.",
       "sol": [
        {
         "w": "Increasing on $(-\\infty, -1) \\cup (1, \\infty)$",
         "r": "The graph rises up to the first turning point and after the second.",
         "m": "A1"
        },
        {
         "w": "Decreasing on $(-1, 1)$",
         "r": "The graph falls between the turning points.",
         "m": "A1"
        }
       ],
       "ans": "Increasing $(-\\infty,-1) \\cup (1,\\infty)$; decreasing $(-1,1)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the zeros, then state where $g(x) < 0$.",
       "sol": [
        {
         "w": "$x(x^2 - 3) = 0$, so $x = 0, \\pm\\sqrt3$",
         "r": "Take out the common factor $x$.",
         "m": "M1"
        },
        {
         "w": "Below the axis left of $-\\sqrt3$",
         "r": "$g(-2) = -2 < 0$.",
         "m": "A1"
        },
        {
         "w": "$(-\\infty, -\\sqrt3) \\cup (0, \\sqrt3)$",
         "r": "Test $g(1) = -2 < 0$ as well.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 3 -5 5 | fn x^3-3x | under x^3-3x ; -3 -1.732 | under x^3-3x ; 0 1.732 | pt -1.732,0 nw −√3 | pt 1.732,0 ne √3 | pt 0,0 ne]]",
         "c": "The shaded parts show where g(x) < 0."
        }
       ],
       "ans": "$(-\\infty, -\\sqrt3) \\cup (0, \\sqrt3)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t1-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "From factors",
     "stem": "$h(x) = -(x + 2)(x - 1)^2$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Without a graph, find where $h(x) > 0$.",
       "sol": [
        {
         "w": "Zeros $-2$ and $1$ split the line into three intervals",
         "r": "A polynomial can only change sign at a zero.",
         "m": "M1"
        },
        {
         "w": "$h(-3) = 16$, $h(0) = -2$, $h(2) = -4$",
         "r": "Test one value in each interval.",
         "m": "M1"
        },
        {
         "w": "$h(x) > 0$ on $(-\\infty, -2)$",
         "r": "Only the first test value is positive.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 3 -10 12 | fn -(x+2)(x-1)^2 | under -(x+2)(x-1)^2 ; -4 -2 | pt -2,0 ne −2 | pt 1,0 n 1]]",
         "c": ""
        }
       ],
       "ans": "$(-\\infty, -2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain why the sign of $h$ does not change at $x = 1$.",
       "sol": [
        {
         "w": "$(x - 1)^2 \\ge 0$ for every $x$",
         "r": "A square is never negative.",
         "m": "R1"
        },
        {
         "w": "So the sign of $h$ near $1$ depends only on $-(x + 2)$, which stays negative",
         "r": "$-(x+2) < 0$ near $x = 1$.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 3 -10 12 | fn -(x+2)(x-1)^2 | pt 1,0 n 1]]",
         "c": "The graph touches the axis at x = 1 and stays below it on both sides."
        }
       ],
       "ans": "The repeated factor is squared, so it cannot change sign"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Adding and subtracting polynomials",
   "skills": "1.06",
   "topic": "Operations",
   "uses": [
    1
   ],
   "goal": "Combine like terms, and subtract a whole polynomial correctly.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p6-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(3x^2 + 2x) - (x^2 - 5x)$?",
     "opts": [
      {
       "t": "$2x^2 + 7x^2$",
       "fb": "$7x$ is not a squared term.",
       "ok": false
      },
      {
       "t": "$2x^2 - 3x$",
       "fb": "The minus sign must change both signs in the second bracket.",
       "ok": false
      },
      {
       "t": "$2x^2 + 7x$",
       "fb": "$2x - (-5x) = 7x$.",
       "ok": true
      },
      {
       "t": "$4x^2 - 3x$",
       "fb": "This adds instead of subtracting.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3x^2 + 2x - x^2 + 5x$",
       "r": "Change every sign in the bracket being subtracted."
      },
      {
       "w": "$2x^2 + 7x$",
       "r": "Combine like terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which are like terms?",
     "opts": [
      {
       "t": "$x^2y$ and $xy^2$",
       "fb": "The exponents sit on different letters.",
       "ok": false
      },
      {
       "t": "$4x^3$ and $-x^3$",
       "fb": "Same variable and same exponent.",
       "ok": true
      },
      {
       "t": "$4x^3$ and $4x^2$",
       "fb": "The exponents differ.",
       "ok": false
      },
      {
       "t": "$4x$ and $4$",
       "fb": "One has no $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4x^3 - x^3 = 3x^3$",
       "r": "Only the coefficients are added."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p6-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The sum of two cubics can never be which of these?",
     "opts": [
      {
       "t": "Degree $2$",
       "fb": "The $x^3$ terms can cancel.",
       "ok": false
      },
      {
       "t": "Degree $4$",
       "fb": "Adding cannot create a higher power.",
       "ok": true
      },
      {
       "t": "A constant",
       "fb": "All the $x$ terms can cancel.",
       "ok": false
      },
      {
       "t": "Degree $3$",
       "fb": "It usually is.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x^3 + x) + (-x^3 + 2) = x + 2$",
       "r": "Leading terms may cancel, but no new higher power appears."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Add and subtract",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(-5x^2 + 2x - 9) + (8x^2 + 5x - 1)$",
       "sol": [
        {
         "w": "$(-5x^2 + 8x^2) + (2x + 5x) + (-9 - 1)$",
         "r": "Group like terms.",
         "m": "M1"
        },
        {
         "w": "$3x^2 + 7x - 10$",
         "r": "Add the coefficients.",
         "m": "A1"
        }
       ],
       "ans": "$3x^2 + 7x - 10$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(2x^3 - x + 4) - (5x^3 + 3x - 2)$",
       "sol": [
        {
         "w": "$2x^3 - x + 4 - 5x^3 - 3x + 2$",
         "r": "Change the sign of each term in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$-3x^3 - 4x + 6$",
         "r": "Combine like terms.",
         "m": "A1"
        }
       ],
       "ans": "$-3x^3 - 4x + 6$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Subtract from",
     "stem": "$A(x) = 6x^4 - 2x^2 + 1$ and $B(x) = x^4 + 3x^3 - 2x^2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Subtract $B(x)$ from $A(x)$.",
       "sol": [
        {
         "w": "$6x^4 - 2x^2 + 1 - x^4 - 3x^3 + 2x^2$",
         "r": "\"Subtract $B$ from $A$\" means $A - B$.",
         "m": "M1"
        },
        {
         "w": "$5x^4 - 3x^3 + 1$",
         "r": "The $x^2$ terms cancel.",
         "m": "A1"
        }
       ],
       "ans": "$5x^4 - 3x^3 + 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $2B(x) + A(x)$.",
       "sol": [
        {
         "w": "$2x^4 + 6x^3 - 4x^2 + 6x^4 - 2x^2 + 1$",
         "r": "Double every term of $B$ first.",
         "m": "M1"
        },
        {
         "w": "$8x^4 + 6x^3 - 6x^2 + 1$",
         "r": "Combine like terms.",
         "m": "A1"
        }
       ],
       "ans": "$8x^4 + 6x^3 - 6x^2 + 1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the polynomial",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $P(x)$ if $P(x) + (x^3 - 4x + 7) = 3x^3 + x^2 - 1$.",
       "sol": [
        {
         "w": "$P(x) = (3x^3 + x^2 - 1) - (x^3 - 4x + 7)$",
         "r": "Subtract the known polynomial from both sides.",
         "m": "M1"
        },
        {
         "w": "$= 3x^3 + x^2 - 1 - x^3 + 4x - 7$",
         "r": "Change every sign in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$P(x) = 2x^3 + x^2 + 4x - 8$",
         "r": "Combine like terms.",
         "m": "A1"
        }
       ],
       "ans": "$2x^3 + x^2 + 4x - 8$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "A rectangle has length $3x^2 + 2$ and perimeter $10x^2 + 6x$. Find its width.\n\n[[geo auto 220 120 | poly 0,0 9,0 9,5 0,5 | side 9,0 0,0 3x² + 2 | side 9,5 9,0 w]]",
       "sol": [
        {
         "w": "$2W = 10x^2 + 6x - 2(3x^2 + 2)$",
         "r": "Perimeter $= 2L + 2W$.",
         "m": "M1"
        },
        {
         "w": "$W = 2x^2 + 3x - 2$",
         "r": "$2W = 4x^2 + 6x - 4$, then halve.",
         "m": "A1"
        }
       ],
       "ans": "$2x^2 + 3x - 2$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "Multiplying polynomials",
   "skills": "1.07",
   "topic": "Operations",
   "uses": [
    6
   ],
   "goal": "Multiply every term by every term, including three brackets.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How many products do you write first when expanding $(x + 2)(x^2 - x + 3)$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "Each must multiply the whole trinomial.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "Both terms of the binomial must be used.",
       "ok": false
      },
      {
       "t": "$6$",
       "fb": "Each of the $2$ terms multiplies each of the $3$ terms.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "Count pairs, do not add the numbers of terms.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x² −x 3 | x 2 | x³ −x² 3x ; 2x² −2x 6]]",
       "c": "There are 2 × 3 = 6 parts."
      },
      {
       "w": "$2 \\times 3 = 6$",
       "r": "Every term of one bracket meets every term of the other."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(x - 4)(x + 6)$?",
     "opts": [
      {
       "t": "$x^2 + 10x - 24$",
       "fb": "$-4x + 6x$ is not $10x$.",
       "ok": false
      },
      {
       "t": "$x^2 - 24$",
       "fb": "The two middle products are missing.",
       "ok": false
      },
      {
       "t": "$x^2 + 2x - 24$",
       "fb": "$6x - 4x = 2x$.",
       "ok": true
      },
      {
       "t": "$x^2 - 2x - 24$",
       "fb": "The middle terms add to $+2x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x −4 | x 6 | x² −4x ; 6x −24]]",
       "c": "The middle parts add to 2x."
      },
      {
       "w": "$x^2 + 6x - 4x - 24$",
       "r": "Multiply each term by each term."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the constant term of $(x - 1)(x + 2)(x - 5)$?",
     "opts": [
      {
       "t": "$-10$",
       "fb": "Two negatives give a positive.",
       "ok": false
      },
      {
       "t": "$10$",
       "fb": "$(-1)(2)(-5) = 10$.",
       "ok": true
      },
      {
       "t": "$-4$",
       "fb": "Constants multiply, they do not add.",
       "ok": false
      },
      {
       "t": "$5$",
       "fb": "All three constants are used.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(-1)(2)(-5) = 10$",
       "r": "Only the three constants give a term with no $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two brackets",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$4x^3(2x^2 + 5x - 3)$",
       "sol": [
        {
         "w": "$4x^3 \\cdot 2x^2 + 4x^3 \\cdot 5x - 4x^3 \\cdot 3$",
         "r": "Multiply each term by $4x^3$.",
         "m": "M1"
        },
        {
         "w": "$8x^5 + 20x^4 - 12x^3$",
         "r": "Add the exponents.",
         "m": "A1"
        },
        {
         "f": "[[area 2x² 5x −3 | 4x³ | 8x⁵ 20x⁴ −12x³]]",
         "c": ""
        }
       ],
       "ans": "$8x^5 + 20x^4 - 12x^3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(2x - 3)(x + 5)$",
       "sol": [
        {
         "w": "$2x^2 + 10x - 3x - 15$",
         "r": "Multiply each term by each term.",
         "m": "M1"
        },
        {
         "w": "$2x^2 + 7x - 15$",
         "r": "Combine the $x$ terms.",
         "m": "A1"
        },
        {
         "f": "[[area 2x −3 | x 5 | 2x² −3x ; 10x −15]]",
         "c": ""
        }
       ],
       "ans": "$2x^2 + 7x - 15$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Binomial times trinomial",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand $(x + 3)(2x^2 - 5x + 4)$.",
       "sol": [
        {
         "h": "Method 1: Distribute"
        },
        {
         "w": "$x(2x^2 - 5x + 4) + 3(2x^2 - 5x + 4)$",
         "r": "Give each term of the binomial the whole trinomial.",
         "m": "M1"
        },
        {
         "w": "$2x^3 - 5x^2 + 4x + 6x^2 - 15x + 12$",
         "r": "Multiply out both brackets.",
         "m": "M1"
        },
        {
         "w": "$2x^3 + x^2 - 11x + 12$",
         "r": "Combine like terms.",
         "m": "A1"
        },
        {
         "h": "Method 2: Grid"
        },
        {
         "w": "Row $x$: $2x^3, -5x^2, 4x$",
         "r": "Put the trinomial across the top of a grid and fill the first row.",
         "m": "M1"
        },
        {
         "w": "Row $3$: $6x^2, -15x, 12$",
         "r": "Fill the second row.",
         "m": "M1"
        },
        {
         "w": "$2x^3 + x^2 - 11x + 12$",
         "r": "Add the matching boxes.",
         "m": "A1"
        },
        {
         "f": "[[area 2x² −5x 4 | x 3 | 2x³ −5x² 4x ; 6x² −15x 12]]",
         "c": ""
        }
       ],
       "ans": "$2x^3 + x^2 - 11x + 12$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Three brackets",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Expand $(x + 1)(x - 3)(2x + 1)$.",
       "sol": [
        {
         "w": "$(x + 1)(x - 3) = x^2 - 2x - 3$",
         "r": "Multiply two brackets first.",
         "m": "M1"
        },
        {
         "w": "$(x^2 - 2x - 3)(2x + 1)$",
         "r": "Keep the third bracket.",
         "m": "A1"
        },
        {
         "w": "$2x^3 + x^2 - 4x^2 - 2x - 6x - 3$",
         "r": "Multiply each term by $2x$ and by $1$.",
         "m": "M1"
        },
        {
         "w": "$2x^3 - 3x^2 - 8x - 3$",
         "r": "Combine like terms.",
         "m": "A1"
        },
        {
         "f": "[[area x² −2x −3 | 2x 1 | 2x³ −4x² −6x ; x² −2x −3]]",
         "c": "First expand (x + 1)(x − 3) = x² − 2x − 3, then multiply by 2x + 1."
        }
       ],
       "ans": "$2x^3 - 3x^2 - 8x - 3$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Special products",
   "skills": "1.08",
   "topic": "Operations",
   "uses": [
    7
   ],
   "goal": "Square a binomial, multiply a sum by a difference, and cube a binomial.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p8-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(3m - 5)^2$?",
     "opts": [
      {
       "t": "$9m^2 - 30m + 25$",
       "fb": "The middle term is $2(3m)(-5)$.",
       "ok": true
      },
      {
       "t": "$3m^2 - 30m + 25$",
       "fb": "$(3m)^2 = 9m^2$.",
       "ok": false
      },
      {
       "t": "$9m^2 + 25$",
       "fb": "The middle term is missing.",
       "ok": false
      },
      {
       "t": "$9m^2 - 25$",
       "fb": "This is $(3m - 5)(3m + 5)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area 3m −5 | 3m −5 | 9m² −15m ; −15m 25]]",
       "c": "The middle parts add to −30m."
      },
      {
       "w": "$(3m)^2 - 2(3m)(5) + 5^2$",
       "r": "Use $(a - b)^2 = a^2 - 2ab + b^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which product has no middle term?",
     "opts": [
      {
       "t": "$(x + 9)(x - 9)$",
       "fb": "The terms $-9x$ and $9x$ cancel.",
       "ok": true
      },
      {
       "t": "$(x + 9)(x + 2)$",
       "fb": "The middle term is $11x$.",
       "ok": false
      },
      {
       "t": "$(x - 9)^2$",
       "fb": "The middle term is $-18x$.",
       "ok": false
      },
      {
       "t": "$(x + 9)^2$",
       "fb": "The middle term is $18x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 9 | x −9 | x² 9x ; −9x −81]]",
       "c": "The middle parts add to 0."
      },
      {
       "w": "$(a + b)(a - b) = a^2 - b^2$",
       "r": "The difference of squares pattern."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p8-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In the expansion of $(x + 2)^3$, what is the coefficient of $x$?",
     "opts": [
      {
       "t": "$6$",
       "fb": "This is the coefficient of $x^2$.",
       "ok": false
      },
      {
       "t": "$12$",
       "fb": "$3ab^2 = 3(x)(2)^2$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "This is the constant term.",
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "The factor $3$ is missing.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^3 + 3x^2(2) + 3x(2)^2 + 2^3$",
       "r": "Use $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two patterns",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(x + 7)^2$",
       "sol": [
        {
         "w": "$x^2 + 2(x)(7) + 7^2$",
         "r": "Use $(a+b)^2 = a^2 + 2ab + b^2$.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 14x + 49$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "f": "[[area x 7 | x 7 | x² 7x ; 7x 49]]",
         "c": ""
        }
       ],
       "ans": "$x^2 + 14x + 49$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(3x - 4)(3x + 4)$",
       "sol": [
        {
         "w": "$(3x)^2 - 4^2$",
         "r": "Use $(a - b)(a + b) = a^2 - b^2$.",
         "m": "M1"
        },
        {
         "w": "$9x^2 - 16$",
         "r": "Square $3x$ and $4$.",
         "m": "A1"
        },
        {
         "f": "[[area 3x −4 | 3x 4 | 9x² −12x ; 12x −16]]",
         "c": ""
        }
       ],
       "ans": "$9x^2 - 16$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A cube",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand $(2x - 1)^3$.",
       "sol": [
        {
         "h": "Method 1: Cube pattern"
        },
        {
         "w": "$(2x)^3 - 3(2x)^2(1) + 3(2x)(1)^2 - 1^3$",
         "r": "Use $(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$.",
         "m": "M1"
        },
        {
         "w": "$8x^3 - 3(4x^2) + 6x - 1$",
         "r": "Work out the powers.",
         "m": "M1"
        },
        {
         "w": "$8x^3 - 12x^2 + 6x - 1$",
         "r": "Finish the multiplication.",
         "m": "A1"
        },
        {
         "h": "Method 2: Square, then multiply"
        },
        {
         "w": "$(2x - 1)^2 = 4x^2 - 4x + 1$",
         "r": "Square the binomial first.",
         "m": "M1"
        },
        {
         "w": "$(4x^2 - 4x + 1)(2x - 1)$",
         "r": "Multiply by the third factor.",
         "m": "M1"
        },
        {
         "w": "$8x^3 - 12x^2 + 6x - 1$",
         "r": "Combine like terms.",
         "m": "A1"
        }
       ],
       "ans": "$8x^3 - 12x^2 + 6x - 1$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Combine patterns",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $(x + 5)^2 - (x - 5)^2$.",
       "sol": [
        {
         "w": "$(x^2 + 10x + 25) - (x^2 - 10x + 25)$",
         "r": "Expand each square inside its own bracket.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 10x + 25 - x^2 + 10x - 25$",
         "r": "Change every sign in the second bracket.",
         "m": "M1"
        },
        {
         "w": "$20x$",
         "r": "The squares and constants cancel.",
         "m": "A1"
        }
       ],
       "ans": "$20x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use a special product to work out $103 \\times 97$.",
       "sol": [
        {
         "w": "$(100 + 3)(100 - 3) = 100^2 - 3^2$",
         "r": "Write both numbers about $100$.",
         "m": "M1"
        },
        {
         "w": "$10\\,000 - 9 = 9991$",
         "r": "Subtract.",
         "m": "A1"
        }
       ],
       "ans": "$9991$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Taking out the greatest common factor",
   "skills": "1.09",
   "topic": "Factoring",
   "uses": [
    7
   ],
   "goal": "Take out the greatest factor that every term shares.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the greatest common factor of $6x^4 - 9x^3 + 3x^2$?",
     "opts": [
      {
       "t": "$x^2$",
       "fb": "The numbers also share a factor of $3$.",
       "ok": false
      },
      {
       "t": "$3x$",
       "fb": "A greater power, $x^2$, divides all terms.",
       "ok": false
      },
      {
       "t": "$6x^4$",
       "fb": "This does not divide the other terms.",
       "ok": false
      },
      {
       "t": "$3x^2$",
       "fb": "$3$ divides every coefficient and $x^2$ divides every power.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\gcd(6, 9, 3) = 3$ and the least power is $x^2$",
       "r": "Treat numbers and powers separately."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the correct factorization of $4x^3 + 2x$?",
     "opts": [
      {
       "t": "$x(4x^2 + 2)$",
       "fb": "$2$ is still a common factor.",
       "ok": false
      },
      {
       "t": "$2x(2x^2 + 1)$",
       "fb": "Expanding gives back both terms.",
       "ok": true
      },
      {
       "t": "$2x(2x^2)$",
       "fb": "The $1$ from $2x \\div 2x$ is missing.",
       "ok": false
      },
      {
       "t": "$2x(2x^3 + 1)$",
       "fb": "$4x^3 \\div 2x = 2x^2$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area 2x² 1 | 2x | 4x³ 2x]]",
       "c": "The second part has area 2x, so its width is 1."
      },
      {
       "w": "$4x^3 + 2x = 2x(2x^2) + 2x(1)$",
       "r": "Write each term as $2x$ times something."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p9-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is fully factored?",
     "opts": [
      {
       "t": "$5x(x^2 - 3x)$",
       "fb": "$x$ is still common inside the bracket.",
       "ok": false
      },
      {
       "t": "$x^2(5x - 15)$",
       "fb": "$5$ is still common.",
       "ok": false
      },
      {
       "t": "$5(x^3 - 3x^2)$",
       "fb": "$x^2$ is still common.",
       "ok": false
      },
      {
       "t": "$5x^2(x - 3)$",
       "fb": "No common factor remains in the bracket.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$5x^3 - 15x^2 = 5x^2(x - 3)$",
       "r": "Take out the greatest common factor in one step."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One variable",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$8x^3 - 12x$",
       "sol": [
        {
         "w": "Common factor $4x$",
         "r": "$4$ divides $8$ and $12$, and $x$ is in both terms.",
         "m": "M1"
        },
        {
         "w": "$4x(2x^2 - 3)$",
         "r": "Divide each term by $4x$.",
         "m": "A1"
        }
       ],
       "ans": "$4x(2x^2 - 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$7x^5 + 14x^4 - 21x^3$",
       "sol": [
        {
         "w": "Common factor $7x^3$",
         "r": "Take the lowest power of $x$.",
         "m": "M1"
        },
        {
         "w": "$7x^3(x^2 + 2x - 3)$",
         "r": "Divide each term.",
         "m": "A1"
        },
        {
         "w": "$7x^3(x + 3)(x - 1)$",
         "r": "The bracket still factors: $3$ and $-1$.",
         "m": ""
        }
       ],
       "ans": "$7x^3(x + 3)(x - 1)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Negative leading term",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $-2x^4 + 10x^3 - 4x^2$ with a negative common factor.",
       "sol": [
        {
         "w": "Common factor $-2x^2$",
         "r": "Include the minus sign so that the bracket starts positive.",
         "m": "M1"
        },
        {
         "w": "$-2x^2(x^2 - 5x + 2)$",
         "r": "Every sign inside changes.",
         "m": "A1"
        }
       ],
       "ans": "$-2x^2(x^2 - 5x + 2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Factor $6x^3y^2 - 15x^2y^3$.",
       "sol": [
        {
         "w": "Common factor $3x^2y^2$",
         "r": "Take each letter to its lowest power.",
         "m": "M1"
        },
        {
         "w": "$3x^2y^2(2x - 5y)$",
         "r": "Divide both terms.",
         "m": "A1"
        }
       ],
       "ans": "$3x^2y^2(2x - 5y)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A common bracket",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $4x^2(x - 5) - 9(x - 5)$ completely.",
       "sol": [
        {
         "w": "$(x - 5)(4x^2 - 9)$",
         "r": "Take out the common bracket.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)(2x - 3)(2x + 3)$",
         "r": "The second factor is a difference of squares.",
         "m": "A1"
        }
       ],
       "ans": "$(x - 5)(2x - 3)(2x + 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The surface area of a solid is $S = 2\\pi r^2 + 2\\pi r h$. Write $S$ in factored form and find $h$ when $S = 80\\pi$ and $r = 4$.\n\n[[solid cyl 4 6 | r r | h h]]",
       "sol": [
        {
         "w": "$S = 2\\pi r(r + h)$",
         "r": "Take out $2\\pi r$.",
         "m": "M1"
        },
        {
         "w": "$80\\pi = 8\\pi(4 + h)$, so $h = 6$",
         "r": "Divide by $8\\pi$, then subtract $4$.",
         "m": "A1"
        }
       ],
       "ans": "$S = 2\\pi r(r + h)$, $h = 6$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Factoring by grouping",
   "skills": "1.10",
   "topic": "Factoring",
   "uses": [
    9
   ],
   "goal": "Factor four terms by pairing them so that a bracket appears twice.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you begin to factor $x^3 + 2x^2 + 3x + 6$ by grouping?",
     "opts": [
      {
       "t": "$x^2(x + 2) + 3(x + 2)$",
       "fb": "Each pair gives the same bracket.",
       "ok": true
      },
      {
       "t": "$(x^3 + 6) + (2x^2 + 3x)$",
       "fb": "These pairs give no common bracket.",
       "ok": false
      },
      {
       "t": "$x^2(x + 2) + 6(x + 3)$",
       "fb": "$3x + 6 = 3(x + 2)$.",
       "ok": false
      },
      {
       "t": "$x(x^2 + 2x + 3) + 6$",
       "fb": "This leaves no repeated bracket.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[area x 2 | x² 3 | x³ 2x² ; 3x 6]]",
       "c": "Each row has the common factor x + 2."
      },
      {
       "w": "$(x^3 + 2x^2) + (3x + 6)$",
       "r": "Group the first two and last two terms."
      },
      {
       "w": "$x^2(x + 2) + 3(x + 2)$",
       "r": "Factor each group."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p10-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which equals $-9n - 18$?",
     "opts": [
      {
       "t": "$-9(n + 18)$",
       "fb": "$18$ must also be divided by $9$.",
       "ok": false
      },
      {
       "t": "$-9(n + 2)$",
       "fb": "Both signs change when a negative is taken out.",
       "ok": true
      },
      {
       "t": "$9(n - 2)$",
       "fb": "The first term would be $+9n$.",
       "ok": false
      },
      {
       "t": "$-9(n - 2)$",
       "fb": "This gives $+18$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-9 \\cdot n + (-9) \\cdot 2$",
       "r": "Divide each term by $-9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p10-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$x^2(x - 3) - 4(x - 3)$ equals which complete factorization?",
     "opts": [
      {
       "t": "$(x^2 - 3)(x - 4)$",
       "fb": "The common factor is $x - 3$.",
       "ok": false
      },
      {
       "t": "$(x - 3)(x - 2)(x + 2)$",
       "fb": "$x^2 - 4$ is a difference of squares.",
       "ok": true
      },
      {
       "t": "$(x - 3)^2(x^2 - 4)$",
       "fb": "The bracket appears once, not squared.",
       "ok": false
      },
      {
       "t": "$(x - 3)(x^2 - 4)$",
       "fb": "This is correct but not complete.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x - 3)(x^2 - 4)$",
       "r": "Take out the common bracket."
      },
      {
       "w": "$(x - 3)(x - 2)(x + 2)$",
       "r": "Factor the difference of squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Positive terms",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $x^3 + 5x^2 + 2x + 10$.",
       "sol": [
        {
         "w": "$(x^3 + 5x^2) + (2x + 10)$",
         "r": "Group in pairs.",
         "m": "M1"
        },
        {
         "w": "$x^2(x + 5) + 2(x + 5)$",
         "r": "Take the common factor from each pair.",
         "m": "M1"
        },
        {
         "w": "$(x + 5)(x^2 + 2)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "f": "[[area x 5 | x² 2 | x³ 5x² ; 2x 10]]",
         "c": ""
        }
       ],
       "ans": "$(x + 5)(x^2 + 2)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Watch the signs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Factor completely $x^3 - 5x^2 - 16x + 80$.",
       "sol": [
        {
         "w": "$x^2(x - 5) - 16x + 80$",
         "r": "Factor the first pair.",
         "m": "M1"
        },
        {
         "w": "$x^2(x - 5) - 16(x - 5)$",
         "r": "Take out $-16$ so that the bracket matches.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)(x^2 - 16)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$(x - 5)(x - 4)(x + 4)$",
         "r": "Factor the difference of squares.",
         "m": "A1"
        }
       ],
       "ans": "$(x - 5)(x - 4)(x + 4)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Regroup",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $6x^3 - 8 + 3x^2 - 16x$.",
       "sol": [
        {
         "w": "$6x^3 + 3x^2 - 16x - 8$",
         "r": "Write in standard form first.",
         "m": "M1"
        },
        {
         "w": "$3x^2(2x + 1) - 8(2x + 1)$",
         "r": "Factor each pair.",
         "m": "M1"
        },
        {
         "w": "$(2x + 1)(3x^2 - 8)$",
         "r": "$3x^2 - 8$ does not factor over the rationals.",
         "m": "A1"
        }
       ],
       "ans": "$(2x + 1)(3x^2 - 8)$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Sum and difference of cubes",
   "skills": "1.11",
   "topic": "Factoring",
   "uses": [
    8,
    9
   ],
   "goal": "Recognize two cubes and use the matching pattern.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the factorization of $a^3 - b^3$?\n\n[[solid box 5 5 5 | w a | box 2.5 2.5 2.5 | w b]]",
     "opts": [
      {
       "t": "$(a - b)^3$",
       "fb": "Expanding this gives middle terms.",
       "ok": false
      },
      {
       "t": "$(a - b)(a^2 - ab + b^2)$",
       "fb": "For a difference, the middle sign is positive.",
       "ok": false
      },
      {
       "t": "$(a - b)(a^2 + ab + b^2)$",
       "fb": "The first sign matches, and the next is opposite.",
       "ok": true
      },
      {
       "t": "$(a + b)(a^2 - ab + b^2)$",
       "fb": "This is $a^3 + b^3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(a - b)(a^2 + ab + b^2) = a^3 - b^3$",
       "r": "Expanding makes the middle terms cancel."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p11-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Write $27x^3 + 8$ as a sum of cubes.",
     "opts": [
      {
       "t": "$(9x)^3 + 2^3$",
       "fb": "$9^3 = 729$.",
       "ok": false
      },
      {
       "t": "$27(x^3) + 2^3$",
       "fb": "The whole first term must be one cube.",
       "ok": false
      },
      {
       "t": "$(3x)^3 + 4^3$",
       "fb": "$4^3 = 64$.",
       "ok": false
      },
      {
       "t": "$(3x)^3 + 2^3$",
       "fb": "$27x^3 = (3x)^3$ and $8 = 2^3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\sqrt[3]{27x^3} = 3x$ and $\\sqrt[3]{8} = 2$",
       "r": "Take the cube root of each term."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $x^3 + 64$ as $(x + 4)^3$. What is correct?",
     "opts": [
      {
       "t": "$(x + 4)(x^2 - 4x + 16)$",
       "fb": "$(x+4)^3$ has extra terms $12x^2 + 48x$.",
       "ok": true
      },
      {
       "t": "$(x + 4)(x^2 + 4x + 16)$",
       "fb": "For a sum, the middle sign is negative.",
       "ok": false
      },
      {
       "t": "$(x + 4)(x^2 - 8x + 16)$",
       "fb": "The middle term is $ab$, not $2ab$.",
       "ok": false
      },
      {
       "t": "$(x - 4)(x^2 + 4x + 16)$",
       "fb": "This is $x^3 - 64$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^3 + 4^3 = (x + 4)(x^2 - 4x + 16)$",
       "r": "Use $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Difference",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $m^3 - 216$.",
       "sol": [
        {
         "w": "$m^3 - 6^3$",
         "r": "$216 = 6^3$.",
         "m": "M1"
        },
        {
         "w": "$(m - 6)(m^2 + 6m + 36)$",
         "r": "Use $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ with $a = m$ and $b = 6$.",
         "m": "M1A1"
        }
       ],
       "ans": "$(m - 6)(m^2 + 6m + 36)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "With coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $8x^3 + 27$.",
       "sol": [
        {
         "w": "$(2x)^3 + 3^3$",
         "r": "Identify $a = 2x$ and $b = 3$.",
         "m": "M1"
        },
        {
         "w": "$(2x + 3)\\left((2x)^2 - (2x)(3) + 3^2\\right)$",
         "r": "Substitute into the sum pattern.",
         "m": "M1"
        },
        {
         "w": "$(2x + 3)(4x^2 - 6x + 9)$",
         "r": "Work out each term.",
         "m": "A1"
        }
       ],
       "ans": "$(2x + 3)(4x^2 - 6x + 9)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two steps",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor completely $2x^4 - 54x$.",
       "sol": [
        {
         "w": "$2x(x^3 - 27)$",
         "r": "Take out the greatest common factor first.",
         "m": "M1"
        },
        {
         "w": "$2x(x^3 - 3^3)$",
         "r": "Recognize the cube.",
         "m": "M1"
        },
        {
         "w": "$2x(x - 3)(x^2 + 3x + 9)$",
         "r": "Apply the difference pattern.",
         "m": "A1"
        }
       ],
       "ans": "$2x(x - 3)(x^2 + 3x + 9)$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Quadratic form",
   "skills": "1.12",
   "topic": "Factoring",
   "uses": [
    9
   ],
   "goal": "Factor expressions such as $x^4 - 5x^2 + 4$ by treating $x^2$ as one variable.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p12-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which substitution turns $x^4 + 9x^2 + 20$ into a quadratic?",
     "opts": [
      {
       "t": "$u = x^2$",
       "fb": "Then $x^4 = u^2$.",
       "ok": true
      },
      {
       "t": "$u = x^4$",
       "fb": "Then $x^2$ is $\\sqrt{u}$.",
       "ok": false
      },
      {
       "t": "$u = x$",
       "fb": "Nothing changes.",
       "ok": false
      },
      {
       "t": "$u = 9x^2$",
       "fb": "The $9$ is a coefficient of the middle term.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$u^2 + 9u + 20$",
       "r": "Replace $x^2$ with $u$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p12-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $x^4 - 13x^2 + 36$ as $(x^2 - 4)(x^2 - 9)$ and stops. What is the complete form?",
     "opts": [
      {
       "t": "$(x - 2)^2(x - 3)^2$",
       "fb": "$x^2 - 4$ is not $(x - 2)^2$.",
       "ok": false
      },
      {
       "t": "$(x - 2)(x + 2)(x - 3)(x + 3)$",
       "fb": "Both factors are differences of squares.",
       "ok": true
      },
      {
       "t": "$(x - 4)(x - 9)$",
       "fb": "That has degree $2$, not $4$.",
       "ok": false
      },
      {
       "t": "$(x^2 - 4)(x^2 - 9)$",
       "fb": "Both brackets still factor.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 - 4 = (x - 2)(x + 2)$, $x^2 - 9 = (x - 3)(x + 3)$",
       "r": "Use the difference of squares twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p12-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is in quadratic form?",
     "opts": [
      {
       "t": "$x^3 - 7x - 8$",
       "fb": "$x^3$ is not the square of $x$.",
       "ok": false
      },
      {
       "t": "$x^6 - 7x^2 - 8$",
       "fb": "$x^6$ is not the square of $x^2$.",
       "ok": false
      },
      {
       "t": "$x^4 - 7x^3 - 8$",
       "fb": "$x^4$ is not the square of $x^3$.",
       "ok": false
      },
      {
       "t": "$x^6 - 7x^3 - 8$",
       "fb": "With $u = x^3$ it is $u^2 - 7u - 8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x^6 = (x^3)^2$",
       "r": "The first exponent is twice the middle one."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A sum",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $x^4 + 10x^2 + 21$.",
       "sol": [
        {
         "w": "Let $u = x^2$: $u^2 + 10u + 21$",
         "r": "Substitute $u = x^2$.",
         "m": "M1"
        },
        {
         "w": "$(u + 3)(u + 7)$",
         "r": "$3 \\times 7 = 21$ and $3 + 7 = 10$.",
         "m": "M1"
        },
        {
         "w": "$(x^2 + 3)(x^2 + 7)$",
         "r": "Put $x^2$ back.",
         "m": "A1"
        },
        {
         "f": "[[area x² 7 | x² 3 | x⁴ 7x² ; 3x² 21]]",
         "c": ""
        }
       ],
       "ans": "$(x^2 + 3)(x^2 + 7)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Complete the factorization",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Factor completely $x^4 - 26x^2 + 25$.",
       "sol": [
        {
         "w": "$u^2 - 26u + 25$ with $u = x^2$",
         "r": "Replace $x^2$ with $u$.",
         "m": "M1"
        },
        {
         "w": "$(u - 1)(u - 25)$",
         "r": "The numbers are $-1$ and $-25$.",
         "m": "M1"
        },
        {
         "w": "$(x^2 - 1)(x^2 - 25)$",
         "r": "Put $x^2$ back.",
         "m": "A1"
        },
        {
         "w": "$(x - 1)(x + 1)(x - 5)(x + 5)$",
         "r": "Factor both differences of squares.",
         "m": "A1"
        }
       ],
       "ans": "$(x - 1)(x + 1)(x - 5)(x + 5)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Degree six",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Factor completely $x^6 - 7x^3 - 8$.",
       "sol": [
        {
         "w": "$(x^3 - 8)(x^3 + 1)$",
         "r": "With $u = x^3$, factor $u^2 - 7u - 8 = (u - 8)(u + 1)$.",
         "m": "M1A1"
        },
        {
         "w": "$(x - 2)(x^2 + 2x + 4)$",
         "r": "Use the difference of cubes on $x^3 - 8$.",
         "m": "A1"
        },
        {
         "w": "$(x - 2)(x^2 + 2x + 4)(x + 1)(x^2 - x + 1)$",
         "r": "Use the sum of cubes on $x^3 + 1$.",
         "m": "A1"
        }
       ],
       "ans": "$(x - 2)(x + 1)(x^2 + 2x + 4)(x^2 - x + 1)$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Factoring completely",
   "skills": "1.13",
   "topic": "Factoring",
   "uses": [
    9,
    10,
    11,
    12
   ],
   "goal": "Choose a method, then keep going until nothing factors further.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p13-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to factor $3x^3 - 12x$?",
     "opts": [
      {
       "t": "Use the difference of cubes",
       "fb": "$12x$ is not a cube.",
       "ok": false
      },
      {
       "t": "Take the square root of each term",
       "fb": "That is not factoring.",
       "ok": false
      },
      {
       "t": "Take out $3x$",
       "fb": "Always look for a common factor first.",
       "ok": true
      },
      {
       "t": "Group the terms",
       "fb": "There are only two terms.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3x(x^2 - 4) = 3x(x - 2)(x + 2)$",
       "r": "Common factor first, then difference of squares."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p13-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which method suits four terms with no common factor?",
     "opts": [
      {
       "t": "Difference of squares",
       "fb": "That needs two terms.",
       "ok": false
      },
      {
       "t": "Grouping",
       "fb": "Pair the terms to find a repeated bracket.",
       "ok": true
      },
      {
       "t": "Sum of cubes",
       "fb": "That needs two terms.",
       "ok": false
      },
      {
       "t": "Quadratic form",
       "fb": "That needs three terms.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$ax + ay + bx + by = (a + b)(x + y)$",
       "r": "Grouping works on four terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p13-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which factor cannot be factored further using rational numbers?",
     "opts": [
      {
       "t": "$x^2 - 6x + 9$",
       "fb": "This is $(x - 3)^2$.",
       "ok": false
      },
      {
       "t": "$x^3 + 8$",
       "fb": "This is a sum of cubes.",
       "ok": false
      },
      {
       "t": "$x^2 + 9$",
       "fb": "A sum of two squares does not factor.",
       "ok": true
      },
      {
       "t": "$x^2 - 9$",
       "fb": "This is $(x - 3)(x + 3)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^2 + 9 = 0$ has no real solution",
       "r": "So it has no real linear factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Common factor first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor completely $x^3 + 2x^2 - 15x$.",
       "sol": [
        {
         "w": "$x(x^2 + 2x - 15)$",
         "r": "Take out $x$.",
         "m": "M1"
        },
        {
         "w": "$5 \\times (-3) = -15$ and $5 + (-3) = 2$",
         "r": "Find the two numbers for the trinomial.",
         "m": "M1"
        },
        {
         "w": "$x(x + 5)(x - 3)$",
         "r": "Write the factors.",
         "m": "A1"
        }
       ],
       "ans": "$x(x + 5)(x - 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Factor completely $3m^4 - 192m^2$.",
       "sol": [
        {
         "w": "$3m^2(m^2 - 64)$",
         "r": "Take out $3m^2$.",
         "m": "M1"
        },
        {
         "w": "$m^2 - 8^2$",
         "r": "$64 = 8^2$.",
         "m": "M1"
        },
        {
         "w": "$3m^2(m - 8)(m + 8)$",
         "r": "Use the difference of squares.",
         "m": "A1"
        }
       ],
       "ans": "$3m^2(m - 8)(m + 8)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t1-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Leading coefficient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor completely $3y^3 - 21y^2 + 30y$.",
       "sol": [
        {
         "w": "$3y(y^2 - 7y + 10)$",
         "r": "Take out $3y$.",
         "m": "M1"
        },
        {
         "w": "$-2$ and $-5$ multiply to $10$ and add to $-7$",
         "r": "Choose the pair.",
         "m": "M1"
        },
        {
         "w": "$3y(y - 2)(y - 5)$",
         "r": "Write the factors.",
         "m": "A1"
        }
       ],
       "ans": "$3y(y - 2)(y - 5)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Factor completely $3x^3 + 2x^2 - 8x$.",
       "sol": [
        {
         "w": "$x(3x^2 + 2x - 8)$",
         "r": "Take out $x$.",
         "m": "M1"
        },
        {
         "w": "$x(3x^2 + 6x - 4x - 8)$",
         "r": "$ac = -24$, and $6 + (-4) = 2$.",
         "m": "M1"
        },
        {
         "w": "$x(3x - 4)(x + 2)$",
         "r": "Group and factor.",
         "m": "A1"
        }
       ],
       "ans": "$x(3x - 4)(x + 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t1-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Several methods",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Factor completely $3a^4 - 5a^3 - 81a + 135$.",
       "sol": [
        {
         "w": "$a^3(3a - 5) - 27(3a - 5)$",
         "r": "Group in pairs, taking $-27$ from the second pair.",
         "m": "M1"
        },
        {
         "w": "$(3a - 5)(a^3 - 27)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$(3a - 5)(a^3 - 3^3)$",
         "r": "The second factor is a difference of cubes.",
         "m": "M1"
        },
        {
         "w": "$(3a - 5)(a - 3)(a^2 + 3a + 9)$",
         "r": "Apply the pattern.",
         "m": "A1"
        }
       ],
       "ans": "$(3a - 5)(a - 3)(a^2 + 3a + 9)$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Solving by factoring",
   "skills": "1.14",
   "topic": "Solving",
   "uses": [
    13
   ],
   "goal": "Make one side zero, factor, and use the zero-product property.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p14-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step to solve $x^3 = 4x$?",
     "opts": [
      {
       "t": "Take the cube root of both sides",
       "fb": "$\\sqrt[3]{4x}$ still contains $x$.",
       "ok": false
      },
      {
       "t": "Divide both sides by $x$",
       "fb": "This loses the solution $x = 0$.",
       "ok": false
      },
      {
       "t": "Subtract $4x$ from both sides",
       "fb": "One side must be zero.",
       "ok": true
      },
      {
       "t": "Set $x = 4$",
       "fb": "Zero-product needs a zero on one side.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -4 4 -14 14 | fn x^3 | dash 4,0 | pt -2,-8 e (−2, −8) | pt 0,0 se | pt 2,8 w (2, 8)]]",
       "c": "The graphs of y = x³ and y = 4x meet at three points. Dividing by x would lose x = 0."
      },
      {
       "w": "$x^3 - 4x = 0$",
       "r": "Collect everything on one side."
      },
      {
       "w": "$x(x - 2)(x + 2) = 0$",
       "r": "Factor completely."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p14-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "If $ab = 0$, what must be true?",
     "opts": [
      {
       "t": "$a = 1$ and $b = 0$",
       "fb": "Only $b = 0$ is needed.",
       "ok": false
      },
      {
       "t": "$a = 0$ and $b = 0$",
       "fb": "One is enough.",
       "ok": false
      },
      {
       "t": "$a = 0$ or $b = 0$",
       "fb": "A product is zero only if a factor is zero.",
       "ok": true
      },
      {
       "t": "$a = -b$",
       "fb": "That makes the sum zero.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$a = 0$ or $b = 0$",
       "r": "This is the zero-product property."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p14-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $(x - 2)(x + 3) = 6$ by setting $x - 2 = 6$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "$x = 8$ gives $6 \\times 11 = 66$.",
       "ok": false
      },
      {
       "t": "The right side must be $0$",
       "fb": "The property only works with zero.",
       "ok": true
      },
      {
       "t": "The signs of the factors are wrong",
       "fb": "The factors are copied correctly.",
       "ok": false
      },
      {
       "t": "Only $x + 3 = 6$ should be used",
       "fb": "Neither is valid.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -6 5 -9 9 | fn (x-2)(x+3) | dash 0,6 | pt -4,6 sw x = −4 | pt 3,6 se x = 3]]",
       "c": "The graph meets y = 6 at x = −4 and x = 3."
      },
      {
       "w": "$x^2 + x - 12 = 0$, so $(x + 4)(x - 3) = 0$",
       "r": "Expand, subtract $6$, then factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Already factored",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $2x(x - 5)(x + 7) = 0$.",
       "sol": [
        {
         "w": "$2x = 0$, $x - 5 = 0$ or $x + 7 = 0$",
         "r": "Set each factor equal to zero.",
         "m": "M1"
        },
        {
         "w": "$x = 0, 5, -7$",
         "r": "Solve each equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 7 -200 320 | fn 2x(x-5)(x+7) | pt -7,0 nw −7 | pt 0,0 ne 0 | pt 5,0 nw 5]]",
         "c": ""
        }
       ],
       "ans": "$x = -7, 0, 5$"
      }
     ],
     "marks": 2
    },
    {
     "id": "t1-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Group first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $n^3 + 3n^2 - 4n - 12 = 0$.",
       "sol": [
        {
         "w": "$n^2(n + 3) - 4(n + 3) = 0$",
         "r": "Factor by grouping.",
         "m": "M1"
        },
        {
         "w": "$(n + 3)(n^2 - 4) = 0$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$(n + 3)(n - 2)(n + 2) = 0$",
         "r": "Factor the difference of squares.",
         "m": "A1"
        },
        {
         "w": "$n = -3, 2, -2$",
         "r": "Set each factor equal to zero.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -16 10 | fn (x+3)(x+2)(x-2) | pt -3,0 nw −3 | pt -2,0 ne −2 | pt 2,0 nw 2]]",
         "c": ""
        }
       ],
       "ans": "$n = -3, -2, 2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Rearrange first",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^4 + 36 = 13x^2$.",
       "sol": [
        {
         "w": "$x^4 - 13x^2 + 36 = 0$",
         "r": "Subtract $13x^2$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$(x^2 - 4)(x^2 - 9) = 0$",
         "r": "Factor in quadratic form.",
         "m": "M1"
        },
        {
         "w": "$(x - 2)(x + 2)(x - 3)(x + 3) = 0$",
         "r": "Factor each difference of squares.",
         "m": "A1"
        },
        {
         "w": "$x = \\pm 2, \\pm 3$",
         "r": "Set each factor equal to zero.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -10 45 | fn x^4-13x^2+36 | pt -3,0 sw −3 | pt -2,0 ne −2 | pt 2,0 nw 2 | pt 3,0 se 3]]",
         "c": ""
        }
       ],
       "ans": "$x = \\pm2, \\pm3$"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 15,
   "title": "Repeated roots and the graph",
   "skills": "1.15",
   "topic": "Solving",
   "uses": [
    4,
    14
   ],
   "goal": "See how a repeated factor changes the way a graph meets the $x$-axis.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p15-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How does the graph of $y = (x - 3)^2(x + 1)$ behave at $x = 3$?",
     "opts": [
      {
       "t": "It does not meet the axis",
       "fb": "$y = 0$ when $x = 3$.",
       "ok": false
      },
      {
       "t": "It touches the axis and turns back",
       "fb": "An even power does not change sign.",
       "ok": true
      },
      {
       "t": "It has a vertical asymptote",
       "fb": "A polynomial has none.",
       "ok": false
      },
      {
       "t": "It crosses the axis",
       "fb": "The factor $(x - 3)^2$ is never negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -2 5 -5 11 | fn (x-3)^2(x+1) | pt 3,0 s 3 | pt -1,0 nw −1]]",
       "c": ""
      },
      {
       "w": "$(x - 3)^2 \\ge 0$",
       "r": "So the sign of $y$ is the same on both sides of $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p15-m2",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which equation has a repeated root?",
     "opts": [
      {
       "t": "$x^2 + 9 = 0$",
       "fb": "It has no real root.",
       "ok": false
      },
      {
       "t": "$x^2 - 9 = 0$",
       "fb": "Roots $3$ and $-3$ are different.",
       "ok": false
      },
      {
       "t": "$x^2 - 6x + 8 = 0$",
       "fb": "Roots $2$ and $4$.",
       "ok": false
      },
      {
       "t": "$x^2 - 6x + 9 = 0$",
       "fb": "It is $(x - 3)^2 = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -2 10 | fn x^2-6x+9 | pt 3,0 s 3]]",
       "c": "At a repeated root the graph touches the x-axis."
      },
      {
       "w": "$b^2 - 4ac = 36 - 36 = 0$",
       "r": "A zero discriminant gives one repeated root."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p15-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The graph touches the $x$-axis at $x = -2$. Which factor must the polynomial contain?",
     "opts": [
      {
       "t": "$(x + 2)^2$",
       "fb": "Touching needs an even power.",
       "ok": true
      },
      {
       "t": "$x + 2$",
       "fb": "A single factor makes the graph cross.",
       "ok": false
      },
      {
       "t": "$(x - 2)^2$",
       "fb": "This touches at $x = 2$.",
       "ok": false
      },
      {
       "t": "$x^2 + 4$",
       "fb": "This has no real zero.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -5 3 -3 10 | fn (x+2)^2 | pt -2,0 s −2]]",
       "c": "The simplest example, y = (x + 2)²."
      },
      {
       "w": "$x = -2$ gives factor $x + 2$",
       "r": "Touching means the power is even."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Roots and behavior",
     "stem": "$f(x) = (x + 4)(x - 1)^2$",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the roots of $f(x) = 0$ and say which is repeated.",
       "sol": [
        {
         "w": "$x = -4$ and $x = 1$",
         "r": "Set each factor equal to zero.",
         "m": "A1"
        },
        {
         "w": "$x = 1$ is repeated (twice)",
         "r": "Its factor is squared.",
         "m": "A1"
        }
       ],
       "ans": "$-4$, and $1$ (repeated)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the graph at each root.",
       "sol": [
        {
         "w": "Crosses the axis at $x = -4$",
         "r": "The factor appears once.",
         "m": "A1"
        },
        {
         "w": "Touches and turns at $x = 1$",
         "r": "The factor appears twice.",
         "m": "A1"
        },
        {
         "f": "[[plot -6 4 -10 22 | fn (x+4)(x-1)^2 | pt -4,0 nw −4 | pt 1,0 s 1]]",
         "c": ""
        }
       ],
       "ans": "Crosses at $-4$, touches at $1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor to find it",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^3 - 6x^2 + 9x = 0$.",
       "sol": [
        {
         "w": "$x(x^2 - 6x + 9) = 0$",
         "r": "Take out $x$.",
         "m": "M1"
        },
        {
         "w": "$x(x - 3)^2 = 0$",
         "r": "The trinomial is a perfect square.",
         "m": "M1"
        },
        {
         "w": "$x = 0$ or $x = 3$ (repeated)",
         "r": "Set each factor to zero.",
         "m": "A1"
        }
       ],
       "ans": "$0$, and $3$ (repeated)"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Sketch $y = x^3 - 6x^2 + 9x$.\n\n[[plot -2 6 -4 8 | grid]]",
       "sol": [
        {
         "w": "Crosses at $0$, touches at $3$, rises to the right",
         "r": "Use the roots and the leading term $x^3$.",
         "m": "M1"
        },
        {
         "w": "[[plot -2 6 -4 8 | fn x(x-3)^2 | grid | pt 0,0 se | pt 3,0 s 3 | pt 1,4 n (1, 4)]]",
         "r": "Draw a smooth curve through $(1, 4)$.",
         "m": "A1"
        }
       ],
       "ans": "A cubic crossing at $(0,0)$ and touching at $(3,0)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t1-p15-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Write the equation",
     "stem": "The graph of a cubic touches the $x$-axis at $x = 2$, crosses it at $x = -1$, and passes through $(0, 8)$.\n\n[[plot -3 5 -6 12 | grid | pt -1,0 nw −1 | pt 2,0 s 2 | pt 0,8 ne (0, 8)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the equation in factored form.",
       "sol": [
        {
         "w": "$y = a(x + 1)(x - 2)^2$",
         "r": "A touching root gives a squared factor.",
         "m": "M1"
        },
        {
         "w": "$8 = a(1)(4)$",
         "r": "Substitute $(0, 8)$.",
         "m": "M1"
        },
        {
         "w": "$y = 2(x + 1)(x - 2)^2$",
         "r": "$a = 2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 5 -6 12 | fn 2(x+1)(x-2)^2 | grid | pt -1,0 nw −1 | pt 2,0 s 2 | pt 0,8 ne (0, 8)]]",
         "c": ""
        }
       ],
       "ans": "$y = 2(x + 1)(x - 2)^2$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 16,
   "title": "Solving with a calculator",
   "skills": "1.16",
   "topic": "Solving",
   "uses": [
    14
   ],
   "goal": "Find zeros and intersections of polynomial graphs on a GDC.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p16-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which Casio fx-CG50 command finds the zeros of a graph?",
     "opts": [
      {
       "t": "G-Solv, then Y-ICPT",
       "fb": "That finds where $x = 0$.",
       "ok": false
      },
      {
       "t": "G-Solv, then ROOT",
       "fb": "ROOT gives the $x$-intercepts one at a time.",
       "ok": true
      },
      {
       "t": "V-Window",
       "fb": "This only changes the viewing window.",
       "ok": false
      },
      {
       "t": "G-Solv, then MAX",
       "fb": "That finds a highest point.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Graph mode, draw, SHIFT F5 (G-Solv), F1 (ROOT)",
       "r": "Press the right arrow to move to the next root."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p16-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How can you solve $x^3 = 2x + 1$ with graphs?",
     "opts": [
      {
       "t": "Graph $y = x^3$ and read its zeros",
       "fb": "This solves $x^3 = 0$.",
       "ok": false
      },
      {
       "t": "Find the maximum of $y = x^3$",
       "fb": "A maximum does not solve the equation.",
       "ok": false
      },
      {
       "t": "Graph both sides and read the $y$-coordinates",
       "fb": "The solutions are $x$-values.",
       "ok": false
      },
      {
       "t": "Graph both sides and find the $x$-coordinates of the intersections",
       "fb": "Intersections are where both sides are equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "f": "[[plot -3 3 -5 7 | fn x^3 | dash 2,1 | pt -1,-1 nw | pt -0.618,-0.236 nw | pt 1.618,4.236 w]]",
       "c": "The x-coordinates of the three marked points are the solutions."
      },
      {
       "w": "$y_1 = x^3$, $y_2 = 2x + 1$",
       "r": "Use G-Solv INTSECT."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p16-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A GDC window shows only one root of a cubic. What should you check?",
     "opts": [
      {
       "t": "The viewing window",
       "fb": "Other roots may lie off screen.",
       "ok": true
      },
      {
       "t": "The angle unit",
       "fb": "This affects trigonometry only.",
       "ok": false
      },
      {
       "t": "The number of decimal places",
       "fb": "This does not hide roots.",
       "ok": false
      },
      {
       "t": "That a cubic can only have one root",
       "fb": "A cubic can have up to three.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Zoom out or widen $x_{\\min}$ and $x_{\\max}$",
       "r": "Use the degree and end behavior to know what to expect."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p16-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Zeros",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^3 - 4x^2 + x + 2 = 0$, giving answers to $3$ significant figures.",
       "sol": [
        {
         "w": "$y = x^3 - 4x^2 + x + 2$",
         "r": "Enter the function and draw it.",
         "m": "M1"
        },
        {
         "w": "G-Solv ROOT: $x = -0.562 \\ldots$, $x = 1$, $x = 3.561 \\ldots$",
         "r": "Read all three roots.",
         "m": "A1A1"
        },
        {
         "f": "[[plot -2 5 -7 6 | fn x^3-4x^2+x+2 | pt -0.562,0 nw −0.562 | pt 1,0 ne 1.00 | pt 3.562,0 se 3.56]]",
         "c": ""
        }
       ],
       "ans": "$x = -0.562, 1.00, 3.56$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p16-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Intersections",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^4 - 2x = 3x^2$.",
       "sol": [
        {
         "w": "$y_1 = x^4 - 2x$ and $y_2 = 3x^2$",
         "r": "Graph each side.",
         "m": "M1"
        },
        {
         "w": "G-Solv INTSECT: $x = -1, 0, 2$",
         "r": "Read the $x$-coordinate of each intersection.",
         "m": "A1A1"
        },
        {
         "f": "[[plot -3 4 -4 18 | fn x^4-2x | fd 3x^2 | pt -1,3 w (−1, 3) | pt 0,0 s | pt 2,12 e (2, 12)]]",
         "c": ""
        }
       ],
       "ans": "$x = -1, 0, 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Explain how to check the solution $x = 2$ by substitution.",
       "sol": [
        {
         "w": "Left: $2^4 - 2(2) = 12$",
         "r": "Substitute into the left side.",
         "m": "M1"
        },
        {
         "w": "Right: $3(2)^2 = 12$, so both sides agree",
         "r": "Substitute into the right side.",
         "m": "R1"
        }
       ],
       "ans": "Both sides equal $12$"
      }
     ],
     "marks": 5
    },
    {
     "id": "t1-p16-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A box",
     "stem": "A box has volume $V(x) = x(30 - 2x)(20 - 2x)$ cm$^3$, where $0 < x < 10$.\n\n[[solid box 10 7 3 | w 30 − 2x | d 20 − 2x | h x]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the values of $x$ that give $V = 800$.",
       "sol": [
        {
         "w": "$y_1 = x(30 - 2x)(20 - 2x)$ and $y_2 = 800$",
         "r": "Graph both in the window $0 \\le x \\le 10$.",
         "m": "M1"
        },
        {
         "w": "G-Solv INTSECT: $x = 1.87 \\ldots$ and $x = 6.36 \\ldots$",
         "r": "Read both intersections.",
         "m": "A1A1"
        },
        {
         "f": "[[plot 0 12 0 1300 | fn x(30-2x)(20-2x) ; 0 10 | ha 800 | pt 1.875,800 nw 1.88 | pt 6.361,800 ne 6.36 | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        }
       ],
       "ans": "$x = 1.88$ cm or $6.36$ cm"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the maximum volume, to $3$ significant figures.",
       "sol": [
        {
         "w": "G-Solv MAX on $y_1$",
         "r": "Find the highest point in $0 < x < 10$.",
         "m": "M1"
        },
        {
         "w": "$V \\approx 1060$ cm$^3$ at $x \\approx 3.92$",
         "r": "Read the $y$-coordinate.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 12 0 1300 | fn x(30-2x)(20-2x) ; 0 10 | pt 3.924,1056.3 n maximum | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        }
       ],
       "ans": "$1060$ cm$^3$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 17,
   "title": "Polynomials from given roots",
   "skills": "1.17",
   "topic": "Modeling",
   "uses": [
    7,
    14
   ],
   "goal": "Build a polynomial from its roots, and use a point to find the leading coefficient.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p17-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which factor corresponds to a root of $-4$?",
     "opts": [
      {
       "t": "$x + 4$",
       "fb": "It equals $0$ when $x = -4$.",
       "ok": true
      },
      {
       "t": "$x^2 - 4$",
       "fb": "Its roots are $\\pm2$.",
       "ok": false
      },
      {
       "t": "$4x$",
       "fb": "This has root $0$.",
       "ok": false
      },
      {
       "t": "$x - 4$",
       "fb": "This has root $4$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x - (-4) = x + 4$",
       "r": "A root $r$ gives the factor $x - r$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p17-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A polynomial with rational coefficients has the root $\\sqrt{11}$. Which other root must it have?",
     "opts": [
      {
       "t": "$\\dfrac{1}{\\sqrt{11}}$",
       "fb": "The reciprocal is not forced.",
       "ok": false
      },
      {
       "t": "$11$",
       "fb": "Squaring is not required.",
       "ok": false
      },
      {
       "t": "None",
       "fb": "Then the coefficients would be irrational.",
       "ok": false
      },
      {
       "t": "$-\\sqrt{11}$",
       "fb": "Irrational square roots come in conjugate pairs.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(x - \\sqrt{11})(x + \\sqrt{11}) = x^2 - 11$",
       "r": "Together the two roots give rational coefficients."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p17-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Roots $1$ and $5$, and $f(0) = 10$. What is $f(x)$?",
     "opts": [
      {
       "t": "$(x - 1)(x - 5)$",
       "fb": "This gives $f(0) = 5$.",
       "ok": false
      },
      {
       "t": "$2(x - 1)(x - 5)$",
       "fb": "$2(-1)(-5) = 10$.",
       "ok": true
      },
      {
       "t": "$2(x + 1)(x + 5)$",
       "fb": "The roots would be $-1$ and $-5$.",
       "ok": false
      },
      {
       "t": "$10(x - 1)(x - 5)$",
       "fb": "This gives $f(0) = 50$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot -1 7 -10 14 | fn 2(x-1)(x-5) | pt 1,0 ne 1 | pt 5,0 nw 5 | pt 0,10 e (0, 10)]]",
       "c": ""
      },
      {
       "w": "$f(x) = a(x - 1)(x - 5)$ and $5a = 10$",
       "r": "Use the point to find $a$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p17-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Integer roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write, in factored form, the polynomial of least degree with leading coefficient $1$ and zeros $-3$, $2$ and $4$. Then expand it.",
       "sol": [
        {
         "w": "$f(x) = (x + 3)(x - 2)(x - 4)$",
         "r": "One factor for each zero.",
         "m": "A1"
        },
        {
         "w": "$(x + 3)(x^2 - 6x + 8)$",
         "r": "Multiply two factors first.",
         "m": "M1"
        },
        {
         "w": "$f(x) = x^3 - 3x^2 - 10x + 24$",
         "r": "Expand and collect terms.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 6 -20 40 | fn (x+3)(x-2)(x-4) | pt -3,0 nw −3 | pt 2,0 ne 2 | pt 4,0 se 4]]",
         "c": ""
        }
       ],
       "ans": "$(x + 3)(x - 2)(x - 4) = x^3 - 3x^2 - 10x + 24$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p17-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A surd root",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the polynomial of least degree with rational coefficients, leading coefficient $1$, and zeros $5$ and $\\sqrt3$.",
       "sol": [
        {
         "w": "$-\\sqrt3$ is also a zero",
         "r": "Surd roots come in pairs.",
         "m": "M1"
        },
        {
         "w": "$(x - 5)(x^2 - 3)$",
         "r": "$(x - \\sqrt3)(x + \\sqrt3) = x^2 - 3$.",
         "m": "A1"
        },
        {
         "w": "$x^3 - 5x^2 - 3x + 15$",
         "r": "Multiply out the two brackets.",
         "m": "A1"
        }
       ],
       "ans": "$x^3 - 5x^2 - 3x + 15$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p17-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Use a point",
     "stem": "A cubic has zeros $-1$, $2$ and $4$, and its graph passes through $(1, -12)$.\n\n[[plot -3 6 -20 12 | grid | pt -1,0 nw −1 | pt 2,0 ne 2 | pt 4,0 ne 4 | pt 1,-12 e (1, −12)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the function in factored form.",
       "sol": [
        {
         "w": "$f(x) = a(x + 1)(x - 2)(x - 4)$",
         "r": "Keep an unknown leading coefficient.",
         "m": "M1"
        },
        {
         "w": "$-12 = a(2)(-1)(-3)$",
         "r": "Substitute $(1, -12)$.",
         "m": "M1"
        },
        {
         "w": "$f(x) = -2(x + 1)(x - 2)(x - 4)$",
         "r": "$6a = -12$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 6 -20 12 | fn -2(x+1)(x-2)(x-4) | grid | pt -1,0 ne −1 | pt 2,0 nw 2 | pt 4,0 ne 4 | pt 1,-12 e (1, −12)]]",
         "c": ""
        }
       ],
       "ans": "$f(x) = -2(x + 1)(x - 2)(x - 4)$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 18,
   "title": "Polynomial regression",
   "skills": "1.18",
   "topic": "Modeling",
   "uses": [
    1,
    16
   ],
   "goal": "Fit a polynomial to data on a GDC and judge the predictions.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p18-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Data rises, then falls, then rises again. Which model is the best first try?",
     "opts": [
      {
       "t": "Linear",
       "fb": "A line never turns.",
       "ok": false
      },
      {
       "t": "Constant",
       "fb": "A constant does not change.",
       "ok": false
      },
      {
       "t": "Cubic",
       "fb": "A cubic can turn twice.",
       "ok": true
      },
      {
       "t": "Quadratic",
       "fb": "A parabola turns once.",
       "ok": false
      }
     ],
     "sol": [
      {
       "f": "[[plot 0 8 0 10 | dots 1,2 2,5.5 3,6.5 4,5.5 5,4.5 6,5 7,8 | fd 0.15*(x-4.2)^3-1.15*(x-4.2)+5.3]]",
       "c": "An example of data that rises, falls and rises again."
      },
      {
       "w": "Two turning points",
       "r": "A polynomial of degree $n$ has at most $n - 1$ turns."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p18-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A model is fitted to data for $1 \\le x \\le 6$. Which prediction is least reliable?",
     "opts": [
      {
       "t": "At $x = 20$",
       "fb": "This is extrapolation far outside the data.",
       "ok": true
      },
      {
       "t": "At $x = 3$",
       "fb": "This is inside the data.",
       "ok": false
      },
      {
       "t": "At $x = 5.5$",
       "fb": "This is inside the data.",
       "ok": false
      },
      {
       "t": "At $x = 2$",
       "fb": "This is inside the data.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Interpolation is inside the data; extrapolation is outside",
       "r": "The pattern may not continue."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p18-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "On the Casio fx-CG50, where do you enter paired data for regression?",
     "opts": [
      {
       "t": "In the Graph mode function list",
       "fb": "That is for equations.",
       "ok": false
      },
      {
       "t": "In the Run-Matrix mode",
       "fb": "That does calculations.",
       "ok": false
      },
      {
       "t": "In the Table mode",
       "fb": "That evaluates a function.",
       "ok": false
      },
      {
       "t": "In the lists of Statistics mode",
       "fb": "List 1 holds $x$ and List 2 holds $y$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Statistics, enter List 1 and List 2, CALC, REG, then X^3 or X^2",
       "r": "Set up the graph to see the fit."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p18-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A quadratic model",
     "stem": "| $x$ ¦ $0$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ |\n| $y$ ¦ $2$ ¦ $7$ ¦ $10$ ¦ $11$ ¦ $10$ |\n\n[[plot 0 7 0 14 | dots 0,2 1,7 2,10 3,11 4,10]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a quadratic regression model.",
       "sol": [
        {
         "w": "Enter the lists, then choose REG, X^2",
         "r": "Use quadratic regression.",
         "m": "M1"
        },
        {
         "w": "$y = -x^2 + 6x + 2$",
         "r": "The calculator gives $a = -1$, $b = 6$, $c = 2$.",
         "m": "A1"
        }
       ],
       "ans": "$y = -x^2 + 6x + 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Predict $y$ when $x = 2.5$.",
       "sol": [
        {
         "w": "$y = -(2.5)^2 + 6(2.5) + 2$",
         "r": "Substitute into the model.",
         "m": "M1"
        },
        {
         "w": "$y = 10.75$",
         "r": "Work it out.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 7 0 14 | fn -x^2+6x+2 | dots 0,2 1,7 2,10 3,11 4,10 | pt 2.5,10.75 nw (2.5, 10.75)]]",
         "c": ""
        }
       ],
       "ans": "$10.75$"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p18-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A cubic model",
     "stem": "| $t$ ¦ $1$ ¦ $2$ ¦ $3$ ¦ $4$ ¦ $5$ |\n| $h$ ¦ $6$ ¦ $11$ ¦ $12$ ¦ $15$ ¦ $26$ |\n\n[[plot 0 9 0 30 | dots 1,6 2,11 3,12 4,15 5,26 | xl t | yl h]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find a cubic regression model for $h$.",
       "sol": [
        {
         "w": "REG, X^3 with the two lists",
         "r": "Use cubic regression.",
         "m": "M1"
        },
        {
         "w": "$h = t^3 - 8t^2 + 22t - 9$",
         "r": "Read $a$, $b$, $c$ and $d$.",
         "m": "A1"
        }
       ],
       "ans": "$h = t^3 - 8t^2 + 22t - 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Use the model to predict $h$ at $t = 8$, and comment on reliability.",
       "sol": [
        {
         "w": "$h = 512 - 512 + 176 - 9 = 167$",
         "r": "Substitute $t = 8$.",
         "m": "A1"
        },
        {
         "w": "Unreliable, because $8$ is outside the data range $1$ to $5$",
         "r": "This is extrapolation.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 9 0 180 | fn x^3-8x^2+22x-9 ; 1 8.2 | dots 1,6 2,11 3,12 4,15 5,26 | pt 8,167 w (8, 167) | xl t | yl h]]",
         "c": "The prediction at t = 8 is far outside the data."
        }
       ],
       "ans": "$167$, unreliable"
      }
     ],
     "marks": 4
    },
    {
     "id": "t1-p18-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Choose the model",
     "stem": "| $x$ ¦ $-2$ ¦ $-1$ ¦ $0$ ¦ $1$ ¦ $2$ |\n| $y$ ¦ $-1$ ¦ $3$ ¦ $1$ ¦ $-1$ ¦ $3$ |\n\n[[plot -3 3 -5 5 | grid | dots -2,-1 -1,3 0,1 1,-1 2,3]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Explain why a cubic is a sensible model, then find it.",
       "sol": [
        {
         "w": "The values rise, fall, then rise, so there are two turns",
         "r": "Look at the pattern in $y$.",
         "m": "R1"
        },
        {
         "w": "Cubic regression with the two lists",
         "r": "Use REG, X^3.",
         "m": "M1"
        },
        {
         "w": "$y = x^3 - 3x + 1$",
         "r": "Read the coefficients.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 3 -5 5 | fn x^3-3x+1 | grid | dots -2,-1 -1,3 0,1 1,-1 2,3]]",
         "c": ""
        }
       ],
       "ans": "$y = x^3 - 3x + 1$"
      }
     ],
     "marks": 3
    }
   ],
   "calc": true,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "t1-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the degree of $(x^2 + 1)(x^3 - 2)$?",
   "opts": [
    {
     "t": "$2$",
     "fb": "This is only the first factor.",
     "ok": false
    },
    {
     "t": "$5$",
     "fb": "Degrees add when polynomials are multiplied.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "This is only the larger degree.",
     "ok": false
    },
    {
     "t": "$6$",
     "fb": "Degrees do not multiply.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$x^2 \\cdot x^3 = x^5$",
     "r": "Multiply the leading terms."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t1-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A polynomial graph falls on the left and rises on the right. Which is possible?",
   "opts": [
    {
     "t": "$f(x) = x^4$",
     "fb": "This rises on both sides.",
     "ok": false
    },
    {
     "t": "$f(x) = -x^4$",
     "fb": "This falls on both sides.",
     "ok": false
    },
    {
     "t": "$f(x) = -x^3$",
     "fb": "This rises on the left.",
     "ok": false
    },
    {
     "t": "$f(x) = 2x^3 - x$",
     "fb": "Odd degree with a positive leading coefficient.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[plot -3 3 -6 6 | fn 2x^3-x]]",
     "c": "The graph of f(x) = 2x³ − x."
    },
    {
     "w": "Odd degree, $a > 0$",
     "r": "The ends point in opposite directions, up on the right."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t1-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A graph is above the $x$-axis and falling at $x = 2$. Which is true there?",
   "opts": [
    {
     "t": "$f(2) = 0$",
     "fb": "It is above the axis, not on it.",
     "ok": false
    },
    {
     "t": "$f(2) > 0$ and $f$ is decreasing",
     "fb": "Position and direction are separate facts.",
     "ok": true
    },
    {
     "t": "$f(2) < 0$ and $f$ is decreasing",
     "fb": "Above the axis means positive.",
     "ok": false
    },
    {
     "t": "$f(2) > 0$ and $f$ is increasing",
     "fb": "Falling means decreasing.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -1 5 -3 6 | fn (x-3)^2-0.5 | pt 2,0.5 ne x = 2]]",
     "c": "An example: at x = 2 the graph is above the axis and going down."
    },
    {
     "w": "Above the axis: $f(2) > 0$. Falling: decreasing.",
     "r": "Read each property separately."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t1-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is $(x - 6)^2$?",
   "opts": [
    {
     "t": "$x^2 - 36$",
     "fb": "This is $(x - 6)(x + 6)$.",
     "ok": false
    },
    {
     "t": "$x^2 - 12x + 36$",
     "fb": "The middle term is $2(x)(-6)$.",
     "ok": true
    },
    {
     "t": "$x^2 - 6x + 36$",
     "fb": "The middle term is doubled.",
     "ok": false
    },
    {
     "t": "$x^2 + 36$",
     "fb": "The middle term is missing.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[area x −6 | x −6 | x² −6x ; −6x 36]]",
     "c": ""
    },
    {
     "w": "$x^2 - 2(6x) + 36$",
     "r": "Use the square of a difference."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t1-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which has $(x + 1)$ as a factor?",
   "opts": [
    {
     "t": "$x^3 - 1$",
     "fb": "Its factor is $x - 1$.",
     "ok": false
    },
    {
     "t": "$x^3 + 1$",
     "fb": "$x^3 + 1 = (x + 1)(x^2 - x + 1)$.",
     "ok": true
    },
    {
     "t": "$x^3 + x + 1$",
     "fb": "It is not $0$ at $x = -1$.",
     "ok": false
    },
    {
     "t": "$x^2 + 1$",
     "fb": "It has no real zero.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(-1)^3 + 1 = 0$",
     "r": "A factor $x + 1$ means $x = -1$ is a zero."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "t1-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "How many different real solutions does $x^4 + 5x^2 + 4 = 0$ have?",
   "opts": [
    {
     "t": "$4$",
     "fb": "That would need positive values of $x^2$.",
     "ok": false
    },
    {
     "t": "$1$",
     "fb": "$x = 0$ gives $4$, not $0$.",
     "ok": false
    },
    {
     "t": "$2$",
     "fb": "$x^2 = -1$ and $x^2 = -4$ have no real roots.",
     "ok": false
    },
    {
     "t": "$0$",
     "fb": "Every term is positive or zero, and $4 > 0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "f": "[[plot -3 3 -2 14 | fn x^4+5x^2+4]]",
     "c": "The graph of y = x⁴ + 5x² + 4 never meets the x-axis."
    },
    {
     "w": "$(x^2 + 1)(x^2 + 4) = 0$",
     "r": "Neither factor can be zero for real $x$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "t1-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which cubic has zeros $0$, $3$ and $-3$?",
   "opts": [
    {
     "t": "$x^3 - 3x$",
     "fb": "Its zeros are $0$ and $\\pm\\sqrt3$.",
     "ok": false
    },
    {
     "t": "$x^3 + 9x$",
     "fb": "Its only real zero is $0$.",
     "ok": false
    },
    {
     "t": "$x^3 - 9x$",
     "fb": "It is $x(x - 3)(x + 3)$.",
     "ok": true
    },
    {
     "t": "$x^2 - 9$",
     "fb": "It does not have $0$ as a zero.",
     "ok": false
    }
   ],
   "sol": [
    {
     "f": "[[plot -5 5 -14 14 | fn x^3-9x | pt -3,0 nw −3 | pt 0,0 ne | pt 3,0 se 3]]",
     "c": ""
    },
    {
     "w": "$x(x - 3)(x + 3) = x^3 - 9x$",
     "r": "Multiply the factors."
    }
   ],
   "marks": 1,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "t1-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Read a polynomial",
   "stem": "$f(x) = -(x + 3)(x - 1)(x - 4)$\n\n[[plot -5 6 -20 20 | -1,2,11,-12 | @ -3,0 1,0 4,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "State the end behavior.",
     "sol": [
      {
       "w": "Leading term $-x^3$",
       "r": "Multiply the leading terms.",
       "m": "M1"
      },
      {
       "w": "$f(x) \\to \\infty$ as $x \\to -\\infty$, and $f(x) \\to -\\infty$ as $x \\to \\infty$",
       "r": "Odd degree, negative coefficient.",
       "m": "A1"
      }
     ],
     "ans": "Up on the left, down on the right"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State where $f(x) \\ge 0$.",
     "sol": [
      {
       "w": "Zeros $-3, 1, 4$",
       "r": "Split the line at the zeros.",
       "m": "M1"
      },
      {
       "w": "$(-\\infty, -3] \\cup [1, 4]$",
       "r": "The graph is on or above the axis there.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 6 -20 20 | -1,2,11,-12 | under -(x+3)(x-1)(x-4) ; -5 -3 | under -(x+3)(x-1)(x-4) ; 1 4 | pt -3,0 ne −3 | pt 1,0 nw 1 | pt 4,0 ne 4]]",
       "c": "The shaded parts are above the x-axis."
      }
     ],
     "ans": "$(-\\infty, -3] \\cup [1, 4]$"
    }
   ],
   "marks": 4,
   "pages": [
    3,
    5
   ],
   "calc": false
  },
  {
   "id": "t1-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Expand",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Expand and simplify $(x - 3)^2(x + 2)$.",
     "sol": [
      {
       "w": "$(x^2 - 6x + 9)(x + 2)$",
       "r": "Square the binomial first.",
       "m": "M1"
      },
      {
       "w": "$x^3 + 2x^2 - 6x^2 - 12x + 9x + 18$",
       "r": "Multiply each term.",
       "m": "M1"
      },
      {
       "w": "$x^3 - 4x^2 - 3x + 18$",
       "r": "Collect like terms.",
       "m": "A1"
      }
     ],
     "ans": "$x^3 - 4x^2 - 3x + 18$"
    }
   ],
   "marks": 3,
   "pages": [
    7,
    8
   ],
   "calc": false
  },
  {
   "id": "t1-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Factor with cubes",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor completely $5x^4 + 40x$.",
     "sol": [
      {
       "w": "$5x(x^3 + 8)$",
       "r": "Take out $5x$.",
       "m": "M1"
      },
      {
       "w": "$5x(x + 2)(x^2 - 2x + 4)$",
       "r": "Use the sum of cubes.",
       "m": "M1A1"
      }
     ],
     "ans": "$5x(x + 2)(x^2 - 2x + 4)$"
    }
   ],
   "marks": 3,
   "pages": [
    9,
    11
   ],
   "calc": false
  },
  {
   "id": "t1-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Group and solve",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2x^3 + 3x^2 - 8x - 12 = 0$.",
     "sol": [
      {
       "w": "$x^2(2x + 3) - 4(2x + 3) = 0$",
       "r": "Factor in pairs.",
       "m": "M1"
      },
      {
       "w": "$(2x + 3)(x^2 - 4) = 0$",
       "r": "Take out the common bracket.",
       "m": "A1"
      },
      {
       "w": "$(2x + 3)(x - 2)(x + 2) = 0$",
       "r": "Difference of squares.",
       "m": "A1"
      },
      {
       "w": "$x = -\\tfrac32, 2, -2$",
       "r": "Set each factor to zero.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 3 -16 8 | fn 2x^3+3x^2-8x-12 | pt -2,0 nw −2 | pt -1.5,0 ne −3/2 | pt 2,0 nw 2]]",
       "c": ""
      }
     ],
     "ans": "$x = -2, -\\dfrac32, 2$"
    }
   ],
   "marks": 4,
   "pages": [
    10,
    14
   ],
   "calc": false
  },
  {
   "id": "t1-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Quadratic form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^4 - 3x^2 - 4 = 0$ for real $x$.",
     "sol": [
      {
       "w": "$(x^2 - 4)(x^2 + 1) = 0$",
       "r": "Factor with $u = x^2$.",
       "m": "M1"
      },
      {
       "w": "$x^2 = 4$ or $x^2 = -1$",
       "r": "Set each factor to zero.",
       "m": "A1"
      },
      {
       "w": "$x^2 = -1$ has no real solution",
       "r": "A square cannot be negative.",
       "m": "R1"
      },
      {
       "w": "$x = \\pm 2$",
       "r": "Take both square roots of $4$.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 3 -8 12 | fn x^4-3x^2-4 | pt -2,0 ne −2 | pt 2,0 nw 2]]",
       "c": ""
      }
     ],
     "ans": "$x = \\pm 2$"
    }
   ],
   "marks": 4,
   "pages": [
    12,
    14
   ],
   "calc": false
  },
  {
   "id": "t1-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Build a function",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "A cubic has zeros $-2$, $0$ and $5$ and passes through $(1, -24)$. Find it in factored form.",
     "sol": [
      {
       "w": "$f(x) = ax(x + 2)(x - 5)$",
       "r": "Write one factor for each zero.",
       "m": "M1"
      },
      {
       "w": "$-24 = a(1)(3)(-4)$",
       "r": "Substitute $(1, -24)$.",
       "m": "M1"
      },
      {
       "w": "$f(x) = 2x(x + 2)(x - 5)$",
       "r": "$-12a = -24$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 7 -45 30 | fn 2x(x+2)(x-5) | pt -2,0 nw −2 | pt 0,0 ne 0 | pt 5,0 se 5 | pt 1,-24 e (1, −24)]]",
       "c": ""
      }
     ],
     "ans": "$f(x) = 2x(x + 2)(x - 5)$"
    }
   ],
   "marks": 3,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "t1-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Sketch a double root",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Sketch $y = (x - 1)^2(x + 3)$, showing all intercepts.\n\n[[plot -5 4 -4 12 | grid]]",
     "sol": [
      {
       "w": "$x$-intercepts $1$ (touch) and $-3$ (cross)",
       "r": "Read the factors and their powers.",
       "m": "M1A1"
      },
      {
       "w": "$y$-intercept $3$",
       "r": "$(-1)^2(3) = 3$.",
       "m": "A1"
      },
      {
       "w": "[[plot -5 4 -4 12 | fn (x-1)^2(x+3) | grid | pt -3,0 nw −3 | pt 1,0 s 1 | pt 0,3 e (0, 3)]]",
       "r": "Leading term $x^3$: down on the left, up on the right.",
       "m": "A1"
      }
     ],
     "ans": "Crosses at $(-3,0)$, touches at $(1,0)$, passes through $(0,3)$"
    }
   ],
   "marks": 4,
   "pages": [
    4,
    15
   ],
   "calc": false
  },
  {
   "id": "t1-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "One polynomial, four ways",
   "stem": "$p(x) = x^3 - x^2 - 6x$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor $p(x)$ completely.",
     "sol": [
      {
       "w": "$x(x^2 - x - 6)$",
       "r": "Take out $x$.",
       "m": "M1"
      },
      {
       "w": "$x(x - 3)(x + 2)$",
       "r": "Numbers with product $-6$ and sum $-1$.",
       "m": "M1A1"
      }
     ],
     "ans": "$x(x - 3)(x + 2)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $p(x) = 0$.",
     "sol": [
      {
       "w": "$x = 0$, $x - 3 = 0$ or $x + 2 = 0$",
       "r": "Zero-product property.",
       "m": "M1"
      },
      {
       "w": "$x = -2, 0, 3$",
       "r": "Solve each.",
       "m": "A1"
      }
     ],
     "ans": "$-2, 0, 3$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "State where $p(x) > 0$.",
     "sol": [
      {
       "w": "$p(-1) = 4 > 0$ and $p(1) = -6 < 0$",
       "r": "Test between the zeros.",
       "m": "M1"
      },
      {
       "w": "$(-2, 0) \\cup (3, \\infty)$",
       "r": "Positive on the first middle interval and to the right of $3$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 5 -10 8 | fn x^3-x^2-6x | under x^3-x^2-6x ; -2 0 | under x^3-x^2-6x ; 3 5]]",
       "c": "The shaded parts are above the x-axis."
      }
     ],
     "ans": "$(-2, 0) \\cup (3, \\infty)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Sketch $y = p(x)$.\n\n[[plot -4 5 -10 8 | grid]]",
     "sol": [
      {
       "w": "Down on the left, up on the right, through $-2$, $0$, $3$",
       "r": "Use the leading term $x^3$.",
       "m": "M1"
      },
      {
       "w": "[[plot -4 5 -10 8 | fn x^3-x^2-6x | grid | pt -2,0 nw −2 | pt 0,0 ne 0 | pt 3,0 se 3]]",
       "r": "Draw a smooth curve.",
       "m": "A1"
      }
     ],
     "ans": "A cubic through $(-2,0)$, $(0,0)$, $(3,0)$"
    }
   ],
   "marks": 9,
   "pages": [
    13,
    14,
    17
   ],
   "calc": false
  },
  {
   "id": "t1-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "An open box",
   "stem": "Squares of side $x$ cm are cut from the corners of a $16$ cm by $10$ cm sheet, and the sides are folded up.\n\n[[geo auto 290 210 | poly 2.2,0 13.8,0 13.8,2.2 16,2.2 16,7.8 13.8,7.8 13.8,10 2.2,10 2.2,7.8 0,7.8 0,2.2 2.2,2.2 | dash 2.2,2.2 13.8,2.2 | dash 13.8,2.2 13.8,7.8 | dash 13.8,7.8 2.2,7.8 | dash 2.2,7.8 2.2,2.2 | dash 0,0 2.2,0 | dash 0,0 0,2.2 | dash 13.8,10 16,10 | dash 16,10 16,7.8 | dash 13.8,0 16,0 | dash 16,0 16,2.2 | dash 0,10 2.2,10 | dash 0,10 0,7.8 | side 16,-1.2 0,-1.2 16 cm | dim 0,-1.2 16,-1.2 | side 17.28,10 17.28,0 10 cm | dim 17.28,0 17.28,10 | side 0,7.8 0,10 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the volume $V(x)$ in factored form and state the possible values of $x$.",
     "sol": [
      {
       "w": "$V(x) = x(16 - 2x)(10 - 2x)$",
       "r": "Length, width and height.",
       "m": "A1"
      },
      {
       "w": "$0 < x < 5$",
       "r": "Every side must be positive.",
       "m": "A1"
      },
      {
       "f": "[[solid box 9 5 2.2 | w 16 − 2x | d 10 − 2x | h x]]",
       "c": "The open box after folding."
      }
     ],
     "ans": "$V = x(16 - 2x)(10 - 2x)$, $0 < x < 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Expand $V(x)$.",
     "sol": [
      {
       "w": "$(16 - 2x)(10 - 2x) = 160 - 52x + 4x^2$",
       "r": "Multiply the two brackets.",
       "m": "M1"
      },
      {
       "w": "$x(4x^2 - 52x + 160)$",
       "r": "Multiply by $x$.",
       "m": "M1"
      },
      {
       "w": "$V(x) = 4x^3 - 52x^2 + 160x$",
       "r": "Write in standard form.",
       "m": "A1"
      }
     ],
     "ans": "$4x^3 - 52x^2 + 160x$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Use a calculator to find the greatest volume.",
     "sol": [
      {
       "w": "G-Solv MAX on $y = V(x)$ for $0 < x < 5$",
       "r": "Graph the volume.",
       "m": "M1"
      },
      {
       "w": "$x \\approx 2$, $V = 144$ cm$^3$",
       "r": "Read the maximum.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 6 0 170 | fn x(16-2x)(10-2x) ; 0 5 | pt 2,144 n (2, 144) | xl x (cm) | yl volume (cm³)]]",
       "c": ""
      }
     ],
     "ans": "$144$ cm$^3$ at $x = 2$"
    }
   ],
   "marks": 7,
   "pages": [
    7,
    9,
    16
   ],
   "calc": true
  }
 ]
};
