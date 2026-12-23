window.UNITS=window.UNITS||{};
window.UNITS.a2={
 "id": "a2",
 "no": 2,
 "title": "Polynomials",
 "pages": [
  {
   "n": 1,
   "title": "Recognizing polynomials and end behavior",
   "skills": "2.01, 2.02",
   "topic": "Polynomial basics",
   "uses": [],
   "goal": "Decide whether an expression is a polynomial, and use its leading term to describe its graph at both ends.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which expression is a polynomial?",
     "opts": [
      {
       "t": "$x^3 + \\dfrac{4}{x}$",
       "fb": "$\\tfrac4x = 4x^{-1}$ has a negative exponent.",
       "ok": false
      },
      {
       "t": "$\\tfrac12 x^4 - \\sqrt3\\,x + 7$",
       "fb": "The exponents are whole numbers. Coefficients can be any real numbers.",
       "ok": true
      },
      {
       "t": "$5\\sqrt{x} - 2$",
       "fb": "$\\sqrt{x} = x^{1/2}$ has a fractional exponent.",
       "ok": false
      },
      {
       "t": "$3^x + x^2$",
       "fb": "The variable is in an exponent.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Every exponent of $x$ is $0, 1, 2, \\ldots$",
       "r": "Check the exponents, not the coefficients."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which describes the end behavior of $f(x) = -2x^5 + 9x^4 - 1$?",
     "opts": [
      {
       "t": "As $x \\to \\infty$, $f(x) \\to \\infty$. As $x \\to -\\infty$, $f(x) \\to -\\infty$",
       "fb": "This is for a positive leading coefficient.",
       "ok": false
      },
      {
       "t": "As $x \\to \\infty$, $f(x) \\to -\\infty$. As $x \\to -\\infty$, $f(x) \\to \\infty$",
       "fb": "The degree is odd and the leading coefficient is negative.",
       "ok": true
      },
      {
       "t": "As $x \\to \\pm\\infty$, $f(x) \\to -\\infty$",
       "fb": "Both ends match only when the degree is even.",
       "ok": false
      },
      {
       "t": "As $x \\to \\pm\\infty$, $f(x) \\to \\infty$",
       "fb": "The degree is $5$, not $4$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-2x^5$ controls both ends",
       "r": "Far from $0$, the highest power is much larger than the rest."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What are the degree and the leading coefficient of $g(x) = (3 - x)(2x + 1)^2$?",
     "opts": [
      {
       "t": "Degree $3$, leading coefficient $-4$",
       "fb": "The leading term is $(-x)(2x)^2 = -4x^3$.",
       "ok": true
      },
      {
       "t": "Degree $3$, leading coefficient $-2$",
       "fb": "The $2x$ is squared, which gives $4x^2$.",
       "ok": false
      },
      {
       "t": "Degree $3$, leading coefficient $4$",
       "fb": "The first factor contributes $-x$.",
       "ok": false
      },
      {
       "t": "Degree $2$, leading coefficient $4$",
       "fb": "The first factor adds one more $x$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(-x) \\cdot (2x)^2 = -4x^3$",
       "r": "Multiply the leading terms of the factors."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph of a polynomial $f$ goes up at both ends. What must be true?",
     "opts": [
      {
       "t": "The degree is even and the leading coefficient is positive",
       "fb": "Matching ends need an even degree, and \"up\" needs a positive leading coefficient.",
       "ok": true
      },
      {
       "t": "$f(x)$ is never negative",
       "fb": "The graph can go below the axis in the middle.",
       "ok": false
      },
      {
       "t": "The degree is $2$",
       "fb": "Degree $4$, $6$ and so on can also go up at both ends.",
       "ok": false
      },
      {
       "t": "The constant term is positive",
       "fb": "The constant term gives only the $y$-intercept.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Compare $x^2$, $x^4$, $x^6$",
       "r": "All of them rise at both ends."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read the polynomial",
     "stem": "Let $f(x) = 4x - 3x^4 + x^2 - 8$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the degree and the leading coefficient.",
       "sol": [
        {
         "w": "$-3x^4 + x^2 + 4x - 8$",
         "r": "Write it in standard form.",
         "m": 1
        },
        {
         "w": "Degree $4$, leading coefficient $-3$",
         "r": "Read the first term.",
         "m": 1
        }
       ],
       "ans": "Degree $4$, leading coefficient $-3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the end behavior.",
       "sol": [
        {
         "w": "The degree is even, so both ends go the same way",
         "r": "Even powers are positive on both sides.",
         "m": 1
        },
        {
         "w": "$f(x) \\to -\\infty$ as $x \\to \\pm\\infty$",
         "r": "The leading coefficient is negative.",
         "m": 1
        }
       ],
       "ans": "$f(x) \\to -\\infty$ at both ends"
      }
     ],
     "marks": 4
    },
    {
     "id": "a2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "From factored form",
     "stem": "Let $g(x) = -2(x - 1)(x + 4)^2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the degree and the leading term without expanding completely.",
       "sol": [
        {
         "w": "$-2 \\cdot x \\cdot x^2$",
         "r": "Multiply the leading terms of the factors.",
         "m": 1
        },
        {
         "w": "$-2x^3$, so the degree is $3$",
         "r": "Add the exponents.",
         "m": 1
        }
       ],
       "ans": "Degree $3$, leading term $-2x^3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the $y$-intercept.",
       "sol": [
        {
         "w": "$-2(-1)(16) = 32$",
         "r": "Substitute $x = 0$.",
         "m": 1
        }
       ],
       "ans": "$32$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Describe the end behavior.",
       "sol": [
        {
         "w": "$g(x) \\to -\\infty$ as $x \\to \\infty$",
         "r": "Negative leading coefficient.",
         "m": 1
        },
        {
         "w": "$g(x) \\to \\infty$ as $x \\to -\\infty$",
         "r": "The degree is odd, so the ends are opposite.",
         "m": 1
        }
       ],
       "ans": "Up on the left, down on the right"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Conditions on a constant",
     "stem": "Let $h(x) = (k - 3)x^4 + (k^2 - 9)x^3 + 5x - 1$, where $k$ is a constant.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "For which values of $k$ does the graph go down at both ends?",
       "sol": [
        {
         "w": "$k - 3 < 0$",
         "r": "The degree is $4$, so the sign of $k - 3$ decides.",
         "m": 1
        },
        {
         "w": "$k < 3$",
         "r": "Solve.",
         "m": 1
        }
       ],
       "ans": "$k < 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the degree of $h$ when $k = 3$.",
       "sol": [
        {
         "w": "$0x^4 + 0x^3 + 5x - 1$",
         "r": "Both coefficients become $0$.",
         "m": 1
        },
        {
         "w": "Degree $1$",
         "r": "The graph is a line.",
         "m": 1
        }
       ],
       "ans": "$1$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "For another value of $k$ there is no $x^3$ term, but $h$ still has degree $4$. Find $k$ and describe the end behavior.",
       "sol": [
        {
         "w": "$k^2 - 9 = 0$ gives $k = \\pm3$",
         "r": "The $x^3$ coefficient must be $0$.",
         "m": 1
        },
        {
         "w": "$k = -3$",
         "r": "$k = 3$ also removes the $x^4$ term.",
         "m": 1
        },
        {
         "w": "$-6x^4$ leads, so $h(x) \\to -\\infty$ at both ends",
         "r": "Even degree, negative coefficient.",
         "m": 1
        }
       ],
       "ans": "$k = -3$, down at both ends"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 2,
   "title": "Adding, subtracting and multiplying polynomials",
   "skills": "2.03",
   "topic": "Polynomial operations",
   "uses": [
    1
   ],
   "goal": "Combine polynomials of any length and write the result in standard form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p2-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "How many products do you write when you expand $(x^2 - 2x + 3)(x^3 + x - 4)$, before combining like terms?",
     "opts": [
      {
       "t": "$5$",
       "fb": "This is the degree of the product, not the number of products.",
       "ok": false
      },
      {
       "t": "$6$",
       "fb": "The numbers of terms are multiplied, not added.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "Every term must multiply every term, not only its partner.",
       "ok": false
      },
      {
       "t": "$9$",
       "fb": "Each of the three terms multiplies each of the other three.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$3 \\times 3 = 9$",
       "r": "A grid with three rows and three columns keeps track of them."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p2-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $(x^3 - 2x) - (4x^3 - 5x + 1)$?",
     "opts": [
      {
       "t": "$-3x^6 + 3x^2 - 1$",
       "fb": "Exponents do not change when you add or subtract.",
       "ok": false
      },
      {
       "t": "$-3x^3 + 3x - 1$",
       "fb": "All three signs in the second bracket change.",
       "ok": true
      },
      {
       "t": "$-3x^3 - 7x + 1$",
       "fb": "Only the first sign was changed.",
       "ok": false
      },
      {
       "t": "$-3x^3 + 3x + 1$",
       "fb": "The $+1$ is subtracted too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^3 - 2x - 4x^3 + 5x - 1$",
       "r": "Then combine like terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p2-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$P$ has degree $3$ and $Q$ has degree $4$. What is the degree of $P(x) \\cdot Q(x)$?",
     "opts": [
      {
       "t": "It depends on the coefficients",
       "fb": "The product of two nonzero leading coefficients is never $0$.",
       "ok": false
      },
      {
       "t": "$7$",
       "fb": "The leading terms multiply, so their exponents add.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "This is the degree of $P + Q$.",
       "ok": false
      },
      {
       "t": "$12$",
       "fb": "Exponents add when you multiply powers.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^3 \\cdot x^4 = x^7$",
       "r": "No other product has a power this high."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p2-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "In the expansion of $(x + 2)(x^2 + kx - 5)$ there is no $x^2$ term. What is $k$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "$k + 2$ must be $0$.",
       "ok": false
      },
      {
       "t": "$\\tfrac52$",
       "fb": "This removes the $x$ term, $(2k - 5)x$.",
       "ok": false
      },
      {
       "t": "$-2$",
       "fb": "The $x^2$ terms are $kx^2 + 2x^2$, so $k + 2 = 0$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The factor $2$ also makes an $x^2$ term.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(k + 2)x^2 = 0x^2$",
       "r": "Collect only the terms you need."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand and simplify $(x - 3)(x^2 + 4x - 2)$.",
       "sol": [
        {
         "w": "$x^3 + 4x^2 - 2x$",
         "r": "Multiply by $x$.",
         "m": 1
        },
        {
         "w": "$-3x^2 - 12x + 6$",
         "r": "Multiply by $-3$.",
         "m": 1
        },
        {
         "w": "$x^3 + x^2 - 14x + 6$",
         "r": "Combine like terms.",
         "m": 1
        }
       ],
       "ans": "$x^3 + x^2 - 14x + 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Simplify $(2x^4 - x^2 + 6) - (x^4 + 3x^3 - x^2)$.",
       "sol": [
        {
         "w": "$2x^4 - x^2 + 6 - x^4 - 3x^3 + x^2$",
         "r": "Change every sign in the second bracket.",
         "m": 1
        },
        {
         "w": "$x^4 - 3x^3 + 6$",
         "r": "The $x^2$ terms cancel.",
         "m": 1
        }
       ],
       "ans": "$x^4 - 3x^3 + 6$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two operations",
     "stem": "Let $P(x) = 2x^2 - x + 3$ and $Q(x) = x^2 + 2x - 1$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $P(x) \\cdot Q(x)$.",
       "sol": [
        {
         "w": "$2x^4 + 4x^3 - 2x^2$ and $-x^3 - 2x^2 + x$",
         "r": "Multiply by $2x^2$ and by $-x$.",
         "m": 1
        },
        {
         "w": "$3x^2 + 6x - 3$",
         "r": "Multiply by $3$.",
         "m": 1
        },
        {
         "w": "$2x^4 + 3x^3 - x^2 + 7x - 3$",
         "r": "Combine.",
         "m": 1
        }
       ],
       "ans": "$2x^4 + 3x^3 - x^2 + 7x - 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $[Q(x)]^2 - P(x)$.",
       "sol": [
        {
         "w": "$x^4 + 4x^3 + 2x^2 - 4x + 1$",
         "r": "Square $Q$ by multiplying it by itself.",
         "m": 2
        },
        {
         "w": "$x^4 + 4x^3 - 3x + (1 - 3) = x^4 + 4x^3 - 3x - 2$",
         "r": "Subtract every term of $P$.",
         "m": 1
        }
       ],
       "ans": "$x^4 + 4x^3 - 3x - 2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "An open box",
     "stem": "Squares of side $x$ cm are cut from the corners of a $30$ cm by $20$ cm card. The sides are folded up to make an open box.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the volume $V(x)$ in standard form.",
       "sol": [
        {
         "w": "$V = x(30 - 2x)(20 - 2x)$",
         "r": "Two squares are cut from each length.",
         "m": 1
        },
        {
         "w": "$(30 - 2x)(20 - 2x) = 600 - 100x + 4x^2$",
         "r": "Expand the base area.",
         "m": 1
        },
        {
         "w": "$V(x) = 4x^3 - 100x^2 + 600x$",
         "r": "Multiply by the height $x$.",
         "m": 1
        }
       ],
       "ans": "$V(x) = 4x^3 - 100x^2 + 600x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the area of card that remains as a polynomial.",
       "sol": [
        {
         "w": "$600 - 4x^2$",
         "r": "Four squares are removed from the whole card.",
         "m": 2
        }
       ],
       "ans": "$600 - 4x^2$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "State the domain of $V$ in this context.",
       "sol": [
        {
         "w": "$20 - 2x > 0$",
         "r": "Every length must be positive. The shorter side gives the limit.",
         "m": 1
        },
        {
         "w": "$0 < x < 10$",
         "r": "Combine with $x > 0$.",
         "m": 1
        }
       ],
       "ans": "$0 < x < 10$"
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
   "title": "Pascal's triangle and binomial powers",
   "skills": "2.05",
   "topic": "Polynomial operations",
   "uses": [
    2
   ],
   "goal": "Expand $(a + b)^n$ with the numbers in Pascal's triangle.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p3-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which row of Pascal's triangle gives the coefficients of $(a + b)^4$?",
     "opts": [
      {
       "t": "$1, 4, 4, 1$",
       "fb": "Each inner number is the sum of the two above it: $3 + 3 = 6$.",
       "ok": false
      },
      {
       "t": "$1, 3, 3, 1$",
       "fb": "These are for $(a + b)^3$.",
       "ok": false
      },
      {
       "t": "$1, 4, 6, 4, 1$",
       "fb": "The second number matches the power, and there are $5$ terms.",
       "ok": true
      },
      {
       "t": "$1, 5, 10, 10, 5, 1$",
       "fb": "These are for $(a + b)^5$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$1, \\; 1+3, \\; 3+3, \\; 3+1, \\; 1$",
       "r": "Build it from the row for $n = 3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p3-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the $x^3$ term of $(2x + 1)^4$?",
     "opts": [
      {
       "t": "$8x^3$",
       "fb": "The $2$ is raised to the power $3$ as well.",
       "ok": false
      },
      {
       "t": "$32x^3$",
       "fb": "$4(2x)^3(1) = 4 \\cdot 8x^3$.",
       "ok": true
      },
      {
       "t": "$64x^3$",
       "fb": "$(2x)^3 = 8x^3$. The fourth power of $2$ belongs to the $x^4$ term.",
       "ok": false
      },
      {
       "t": "$4x^3$",
       "fb": "The coefficient $2$ was left out.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4 \\cdot (2x)^3 \\cdot 1^1 = 32x^3$",
       "r": "Raise the whole of $2x$ to the power."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p3-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How do the signs behave in the expansion of $(x - 3)^5$?",
     "opts": [
      {
       "t": "Only the last term is negative",
       "fb": "Every odd power of $-3$ makes a negative term.",
       "ok": false
      },
      {
       "t": "They alternate, starting with $+$",
       "fb": "Odd powers of $-3$ are negative and even powers are positive.",
       "ok": true
      },
      {
       "t": "They alternate, starting with $-$",
       "fb": "The first term, $x^5$, has no factor of $-3$.",
       "ok": false
      },
      {
       "t": "They are all negative",
       "fb": "Even powers of $-3$ are positive.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x^5 - 15x^4 + 90x^3 - \\cdots$",
       "r": "Write $(x + (-3))^5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What is the sum of the coefficients in the expansion of $(3x - 1)^6$?",
     "opts": [
      {
       "t": "$0$",
       "fb": "This would need the bracket to be $0$ when $x = 1$.",
       "ok": false
      },
      {
       "t": "$729$",
       "fb": "This is the leading coefficient, $3^6$.",
       "ok": false
      },
      {
       "t": "$64$",
       "fb": "Substitute $x = 1$: $(3 - 1)^6 = 2^6$.",
       "ok": true
      },
      {
       "t": "$4096$",
       "fb": "This is $(3 + 1)^6$, which ignores the signs.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(3 \\cdot 1 - 1)^6 = 64$",
       "r": "When $x = 1$ every power of $x$ is $1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand $(x + 2)^4$.",
       "sol": [
        {
         "w": "Coefficients $1, 4, 6, 4, 1$",
         "r": "The row for $n = 4$.",
         "m": 1
        },
        {
         "w": "$x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16$",
         "r": "Powers of $x$ go down and powers of $2$ go up.",
         "m": 1
        },
        {
         "w": "$x^4 + 8x^3 + 24x^2 + 32x + 16$",
         "r": "Simplify.",
         "m": 1
        }
       ],
       "ans": "$x^4 + 8x^3 + 24x^2 + 32x + 16$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Expand $(1 - x)^5$.",
       "sol": [
        {
         "w": "Coefficients $1, 5, 10, 10, 5, 1$",
         "r": "The row for $n = 5$.",
         "m": 1
        },
        {
         "w": "Odd powers of $-x$ are negative",
         "r": "The signs alternate.",
         "m": 1
        },
        {
         "w": "$1 - 5x + 10x^2 - 10x^3 + 5x^4 - x^5$",
         "r": "Write each term.",
         "m": 1
        }
       ],
       "ans": "$1 - 5x + 10x^2 - 10x^3 + 5x^4 - x^5$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand $(3x - 2)^3$.",
       "sol": [
        {
         "w": "$(3x)^3 + 3(3x)^2(-2) + 3(3x)(-2)^2 + (-2)^3$",
         "r": "Use $1, 3, 3, 1$.",
         "m": 1
        },
        {
         "w": "$(3x)^2 = 9x^2$ and $(-2)^2 = 4$",
         "r": "Raise the whole term to the power.",
         "m": 1
        },
        {
         "w": "$27x^3 - 54x^2 + 36x - 8$",
         "r": "Simplify.",
         "m": 1
        }
       ],
       "ans": "$27x^3 - 54x^2 + 36x - 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the coefficient of $x^2$ in $(x + 1)(3x - 2)^3$.",
       "sol": [
        {
         "w": "$x \\cdot 36x = 36x^2$",
         "r": "One way to make $x^2$.",
         "m": 1
        },
        {
         "w": "$1 \\cdot (-54x^2)$",
         "r": "The other way.",
         "m": 1
        },
        {
         "w": "$36 - 54 = -18$",
         "r": "Add the two parts.",
         "m": 1
        }
       ],
       "ans": "$-18$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the constant",
     "stem": "In the expansion of $(1 + ax)^5$, the coefficient of $x^2$ is $90$, and $a > 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$.",
       "sol": [
        {
         "w": "The term is $10(ax)^2 = 10a^2x^2$",
         "r": "The row is $1, 5, 10, 10, 5, 1$.",
         "m": 1
        },
        {
         "w": "$10a^2 = 90$",
         "r": "Match the coefficient.",
         "m": 1
        },
        {
         "w": "$a = 3$",
         "r": "$a > 0$.",
         "m": 1
        }
       ],
       "ans": "$a = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the sum of all the coefficients.",
       "sol": [
        {
         "w": "Substitute $x = 1$",
         "r": "Every power of $x$ becomes $1$.",
         "m": 1
        },
        {
         "w": "$4^5 = 1024$",
         "r": "$(1 + 3)^5$.",
         "m": 1
        }
       ],
       "ans": "$1024$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Use the first three terms with $x = 0.01$ to estimate $1.03^5$.",
       "sol": [
        {
         "w": "$1 + 15x + 90x^2$",
         "r": "The first three terms.",
         "m": 1
        },
        {
         "w": "$1 + 0.15 + 0.009 = 1.159$",
         "r": "Substitute $x = 0.01$.",
         "m": 1
        }
       ],
       "ans": "$1.159$"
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
   "title": "Special products and factoring",
   "skills": "2.06",
   "topic": "Polynomial operations",
   "uses": [
    2
   ],
   "goal": "Factor with common factors, differences of squares, and sums and differences of cubes.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p4-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is the correct factorization of $x^3 + 27$?",
     "opts": [
      {
       "t": "$(x + 3)(x^2 - 3x + 9)$",
       "fb": "The pattern is $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.",
       "ok": true
      },
      {
       "t": "$(x + 3)^3$",
       "fb": "This expands to $x^3 + 9x^2 + 27x + 27$.",
       "ok": false
      },
      {
       "t": "$(x + 3)(x^2 + 3x + 9)$",
       "fb": "The middle sign is the opposite of the sign in the first bracket.",
       "ok": false
      },
      {
       "t": "$(x + 3)(x^2 - 6x + 9)$",
       "fb": "The middle term is $ab$, not $2ab$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$a = x$, $b = 3$",
       "r": "Check that the middle terms cancel when you expand."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p4-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step to factor $3x^4 - 48x^2$?",
     "opts": [
      {
       "t": "Take square roots",
       "fb": "Factoring does not change the value of the expression.",
       "ok": false
      },
      {
       "t": "Use a difference of cubes",
       "fb": "Neither term is a cube.",
       "ok": false
      },
      {
       "t": "Take out the common factor $3x^2$",
       "fb": "This leaves $x^2 - 16$, a difference of squares.",
       "ok": true
      },
      {
       "t": "Divide both terms by $x^2$ and drop it",
       "fb": "A common factor must stay in the answer.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$3x^2(x^2 - 16) = 3x^2(x - 4)(x + 4)$",
       "r": "Always look for a common factor first."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $16x^4 - 1 = (4x^2 - 1)(4x^2 + 1)$ and stops. What should they do next?",
     "opts": [
      {
       "t": "Factor $4x^2 + 1$ as $(2x + 1)^2$",
       "fb": "That expands to $4x^2 + 4x + 1$. A sum of squares does not factor over the reals.",
       "ok": false
      },
      {
       "t": "Nothing, the factoring is complete",
       "fb": "One of the factors can still be factored.",
       "ok": false
      },
      {
       "t": "Take out a common factor of $4$",
       "fb": "The two terms of each bracket have no common factor.",
       "ok": false
      },
      {
       "t": "Factor $4x^2 - 1$ as $(2x - 1)(2x + 1)$",
       "fb": "It is another difference of squares.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(2x - 1)(2x + 1)(4x^2 + 1)$",
       "r": "Check every factor again."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You factor $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$. How many real solutions does $x^3 - 8 = 0$ have?",
     "opts": [
      {
       "t": "One",
       "fb": "The discriminant of $x^2 + 2x + 4$ is $-12$, so that factor has no real roots.",
       "ok": true
      },
      {
       "t": "None",
       "fb": "$x = 2$ is a solution.",
       "ok": false
      },
      {
       "t": "Three",
       "fb": "There are three complex solutions, but only one is real.",
       "ok": false
      },
      {
       "t": "Two",
       "fb": "$x = -2$ gives $-16$, not $0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4 - 16 = -12 < 0$",
       "r": "Only $x = 2$ is real."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor completely",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$5x^3 - 45x$",
       "sol": [
        {
         "w": "$5x(x^2 - 9)$",
         "r": "Take out the common factor.",
         "m": 1
        },
        {
         "w": "$5x(x - 3)(x + 3)$",
         "r": "Difference of squares.",
         "m": 1
        }
       ],
       "ans": "$5x(x - 3)(x + 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$64x^3 - 1$",
       "sol": [
        {
         "w": "$(4x)^3 - 1^3$",
         "r": "Write it as a difference of cubes.",
         "m": 1
        },
        {
         "w": "$(4x - 1)(16x^2 + 4x + 1)$",
         "r": "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.",
         "m": 1
        }
       ],
       "ans": "$(4x - 1)(16x^2 + 4x + 1)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Several steps",
     "stem": "Factor completely.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$2x^4 - 20x^2 + 18$",
       "sol": [
        {
         "w": "$2(x^4 - 10x^2 + 9)$",
         "r": "Common factor.",
         "m": 1
        },
        {
         "w": "$2(x^2 - 1)(x^2 - 9)$",
         "r": "A quadratic in $x^2$.",
         "m": 1
        },
        {
         "w": "$2(x - 1)(x + 1)(x - 3)(x + 3)$",
         "r": "Two differences of squares.",
         "m": 1
        }
       ],
       "ans": "$2(x - 1)(x + 1)(x - 3)(x + 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$x^3 - 5x^2 - 4x + 20$",
       "sol": [
        {
         "w": "$x^2(x - 5) - 4(x - 5)$",
         "r": "Group in pairs.",
         "m": 1
        },
        {
         "w": "$(x - 5)(x^2 - 4)$",
         "r": "Take out the common bracket.",
         "m": 1
        },
        {
         "w": "$(x - 5)(x - 2)(x + 2)$",
         "r": "Difference of squares.",
         "m": 1
        }
       ],
       "ans": "$(x - 5)(x - 2)(x + 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two ways to factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $x^6 - 64$ completely over the reals, starting from a difference of squares.",
       "sol": [
        {
         "w": "$(x^3 - 8)(x^3 + 8)$",
         "r": "$x^6 = (x^3)^2$.",
         "m": 1
        },
        {
         "w": "$(x - 2)(x^2 + 2x + 4)$ and $(x + 2)(x^2 - 2x + 4)$",
         "r": "Difference and sum of cubes.",
         "m": 1
        },
        {
         "w": "$(x - 2)(x + 2)(x^2 + 2x + 4)(x^2 - 2x + 4)$",
         "r": "Neither quadratic has real roots.",
         "m": 1
        }
       ],
       "ans": "$(x - 2)(x + 2)(x^2 + 2x + 4)(x^2 - 2x + 4)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Given that $a + b = 6$ and $ab = 4$, use the sum of cubes pattern to find $a^3 + b^3$.",
       "sol": [
        {
         "w": "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
         "r": "The pattern.",
         "m": 1
        },
        {
         "w": "$a^2 + b^2 = 6^2 - 2(4) = 28$",
         "r": "$(a + b)^2 = a^2 + 2ab + b^2$.",
         "m": 1
        },
        {
         "w": "$6(28 - 4) = 144$",
         "r": "Substitute.",
         "m": 1
        }
       ],
       "ans": "$144$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 5,
   "title": "Long and synthetic division",
   "skills": "2.04, 2.07",
   "topic": "Polynomial operations",
   "uses": [
    2
   ],
   "goal": "Divide polynomials and write the result with a quotient and a remainder.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "You divide $2x^3 - 5x + 4$ by $x - 3$ with synthetic division. Which numbers go in the first row?",
     "opts": [
      {
       "t": "$3 \\;|\\; 2, \\; -5, \\; 4$",
       "fb": "The missing $x^2$ term needs a $0$.",
       "ok": false
      },
      {
       "t": "$3 \\;|\\; 2, \\; 0, \\; -5, \\; 4$",
       "fb": "There is no $x^2$ term, so its place holds a $0$. The divisor $x - 3$ gives $3$.",
       "ok": true
      },
      {
       "t": "$3 \\;|\\; 2, \\; -5, \\; 0, \\; 4$",
       "fb": "The $0$ goes in the $x^2$ place, before $-5$.",
       "ok": false
      },
      {
       "t": "$-3 \\;|\\; 2, \\; 0, \\; -5, \\; 4$",
       "fb": "$x - 3 = 0$ gives $x = 3$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2x^3 + 0x^2 - 5x + 4$",
       "r": "Write every power before you start."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p5-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Dividing $P(x)$ by $D(x)$ gives the quotient $Q(x)$ and the remainder $R(x)$. Which statement is correct?",
     "opts": [
      {
       "t": "$P(x) = \\dfrac{Q(x)}{D(x)} + R(x)$",
       "fb": "Multiply the quotient by the divisor.",
       "ok": false
      },
      {
       "t": "$P(x) = D(x) \\cdot Q(x) + R(x)$",
       "fb": "This is the same as $17 = 5 \\cdot 3 + 2$ for numbers.",
       "ok": true
      },
      {
       "t": "$P(x) = D(x) \\cdot Q(x) \\cdot R(x)$",
       "fb": "The remainder is added.",
       "ok": false
      },
      {
       "t": "$P(x) = D(x) + Q(x) \\cdot R(x)$",
       "fb": "The divisor and the quotient are multiplied.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "The degree of $R$ is less than the degree of $D$",
       "r": "That is when the division stops."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In the long division of $x^3 - 4x^2 + x + 6$ by $x - 2$, the first quotient term is $x^2$. What do you get after subtracting $x^3 - 2x^2$?",
     "opts": [
      {
       "t": "$2x^2 + x + 6$",
       "fb": "Subtract the lower line from the upper line, not the reverse.",
       "ok": false
      },
      {
       "t": "$-6x^2 + x + 6$",
       "fb": "Subtracting $-2x^2$ means adding $2x^2$.",
       "ok": false
      },
      {
       "t": "$-2x^2 + x + 6$",
       "fb": "$-4x^2 - (-2x^2) = -2x^2$.",
       "ok": true
      },
      {
       "t": "$2x^3 - 6x^2 + x + 6$",
       "fb": "The $x^3$ terms must cancel.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x^3 - 4x^2) - (x^3 - 2x^2) = -2x^2$",
       "r": "Change both signs, then add."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polynomial of degree $5$ is divided by one of degree $2$. What can you say about the quotient and the remainder?",
     "opts": [
      {
       "t": "The quotient has degree $2$, and the remainder has degree $3$",
       "fb": "You could still divide a remainder of degree $3$.",
       "ok": false
      },
      {
       "t": "The quotient has degree $3$, and the remainder is always a number",
       "fb": "The remainder can still contain $x$.",
       "ok": false
      },
      {
       "t": "The quotient has degree $7$",
       "fb": "Degrees subtract in a division.",
       "ok": false
      },
      {
       "t": "The quotient has degree $3$, and the remainder has degree $1$ or less",
       "fb": "$5 - 2 = 3$, and the remainder's degree is less than the divisor's.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{x^5}{x^2} = x^3$",
       "r": "The leading terms fix the degree of the quotient."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Synthetic division",
     "stem": "Divide $x^3 + 2x^2 - 11x + 5$ by $x - 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the quotient and the remainder.",
       "sol": [
        {
         "w": "$2 \\;|\\; 1, \\; 2, \\; -11, \\; 5$",
         "r": "Set up the first row.",
         "m": 1
        },
        {
         "w": "Bottom row: $1, \\; 4, \\; -3, \\; -1$",
         "r": "Multiply by $2$ and add each time.",
         "m": 1
        },
        {
         "w": "Quotient $x^2 + 4x - 3$, remainder $-1$",
         "r": "The last number is the remainder.",
         "m": 1
        }
       ],
       "ans": "Quotient $x^2 + 4x - 3$, remainder $-1$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Write $x^3 + 2x^2 - 11x + 5$ in the form $(x - 2)Q(x) + R$.",
       "sol": [
        {
         "w": "$(x - 2)(x^2 + 4x - 3) - 1$",
         "r": "Divisor times quotient plus remainder.",
         "m": 1
        }
       ],
       "ans": "$(x - 2)(x^2 + 4x - 3) - 1$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Long division",
     "stem": "Divide $3x^4 + 5x^3 - 3x^2 + 6x - 7$ by $x^2 + 2x - 1$.",
     "parts": [
      {
       "label": "",
       "marks": 5,
       "text": "",
       "sol": [
        {
         "w": "First term $3x^2$: subtract $3x^4 + 6x^3 - 3x^2$ to get $-x^3 + 0x^2 + 6x - 7$",
         "r": "Keep $0x^2$ to hold the place.",
         "m": 2
        },
        {
         "w": "Next term $-x$: subtract $-x^3 - 2x^2 + x$ to get $2x^2 + 5x - 7$",
         "r": "$-x^3 \\div x^2 = -x$.",
         "m": 1
        },
        {
         "w": "Next term $2$: subtract $2x^2 + 4x - 2$ to get $x - 5$",
         "r": "$2x^2 \\div x^2 = 2$.",
         "m": 1
        },
        {
         "w": "Stop, because $x - 5$ has a lower degree than $x^2 + 2x - 1$",
         "r": "This is the remainder.",
         "m": 1
        }
       ],
       "ans": "Quotient $3x^2 - x + 2$, remainder $x - 5$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A leading coefficient in the divisor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Divide $6x^3 - x^2 - 10x + 7$ by $2x + 3$.",
       "sol": [
        {
         "w": "$3x^2$: subtract $6x^3 + 9x^2$ to get $-10x^2 - 10x + 7$",
         "r": "$6x^3 \\div 2x = 3x^2$.",
         "m": 1
        },
        {
         "w": "$-5x$: subtract $-10x^2 - 15x$ to get $5x + 7$",
         "r": "$-10x^2 \\div 2x = -5x$.",
         "m": 1
        },
        {
         "w": "$\\tfrac52$: subtract $5x + \\tfrac{15}{2}$ to get $-\\tfrac12$",
         "r": "$5x \\div 2x = \\tfrac52$.",
         "m": 1
        }
       ],
       "ans": "Quotient $3x^2 - 5x + \\tfrac52$, remainder $-\\tfrac12$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What number must be added to $6x^3 - x^2 - 10x + 7$ so that $2x + 3$ divides it exactly?",
       "sol": [
        {
         "w": "The remainder must become $0$",
         "r": "Adding a number changes only the remainder.",
         "m": 1
        },
        {
         "w": "Add $\\tfrac12$",
         "r": "$-\\tfrac12 + \\tfrac12 = 0$.",
         "m": 1
        }
       ],
       "ans": "$\\tfrac12$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "When $x^3 + ax + b$ is divided by $x^2 + 1$, the remainder is $4x - 3$. Find $a$ and $b$.",
       "sol": [
        {
         "w": "The quotient is $x$, and $x(x^2 + 1) = x^3 + x$",
         "r": "$x^3 \\div x^2 = x$.",
         "m": 1
        },
        {
         "w": "Remainder $(a - 1)x + b$",
         "r": "Subtract.",
         "m": 1
        },
        {
         "w": "$a = 5$ and $b = -3$",
         "r": "Match it with $4x - 3$.",
         "m": 1
        }
       ],
       "ans": "$a = 5$, $b = -3$"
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
   "title": "The remainder and factor theorems",
   "skills": "2.08",
   "topic": "Polynomial theorems",
   "uses": [
    5
   ],
   "goal": "Find remainders without dividing, and test whether an expression is a factor.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the remainder when $P(x) = x^{10} - 3x + 1$ is divided by $x + 1$?",
     "opts": [
      {
       "t": "$5$",
       "fb": "$P(-1) = 1 + 3 + 1$.",
       "ok": true
      },
      {
       "t": "$-1$",
       "fb": "This is $P(1)$. The divisor $x + 1$ gives $x = -1$.",
       "ok": false
      },
      {
       "t": "$-3$",
       "fb": "$(-1)^{10}$ is $+1$.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "$-3(-1) = +3$, then add $1$ and $1$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Remainder $= P(-1)$",
       "r": "No division is needed."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p6-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$P(x)$ is a polynomial and $P(4) = 0$. Which statement must be true?",
     "opts": [
      {
       "t": "$x + 4$ is a factor of $P(x)$",
       "fb": "That needs $P(-4) = 0$.",
       "ok": false
      },
      {
       "t": "$x - 4$ is a factor of $P(x)$",
       "fb": "A remainder of $0$ means that $x - 4$ divides $P(x)$ exactly.",
       "ok": true
      },
      {
       "t": "$4$ is the only zero",
       "fb": "Other factors can give more zeros.",
       "ok": false
      },
      {
       "t": "The constant term of $P(x)$ is $4$",
       "fb": "The constant term is $P(0)$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(x) = (x - 4)Q(x) + P(4)$",
       "r": "With $P(4) = 0$ this is a product."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p6-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "$2x - 1$ is a factor of $P(x) = 4x^3 + kx + 3$. How do you find $k$?",
     "opts": [
      {
       "t": "Solve $P(2) = 0$",
       "fb": "$x = 2$ belongs to the factor $x - 2$.",
       "ok": false
      },
      {
       "t": "Solve $P(1) = 0$",
       "fb": "$x = 1$ belongs to the factor $x - 1$.",
       "ok": false
      },
      {
       "t": "Solve $P\\left(\\tfrac12\\right) = 0$",
       "fb": "$2x - 1 = 0$ when $x = \\tfrac12$.",
       "ok": true
      },
      {
       "t": "Solve $P\\left(-\\tfrac12\\right) = 0$",
       "fb": "$2x - 1 = 0$ gives a positive value.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\tfrac12 + \\tfrac{k}{2} + 3 = 0$, so $k = -7$",
       "r": "Set the factor equal to $0$ first."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "When $P(x)$ is divided by $x - 2$, the remainder is $9$. Which point must be on the graph of $y = P(x)$?",
     "opts": [
      {
       "t": "$(2, 0)$",
       "fb": "This would mean that $x - 2$ is a factor.",
       "ok": false
      },
      {
       "t": "$(-2, 9)$",
       "fb": "$x - 2 = 0$ gives $x = 2$.",
       "ok": false
      },
      {
       "t": "$(9, 2)$",
       "fb": "The remainder is an output, so it is the $y$-coordinate.",
       "ok": false
      },
      {
       "t": "$(2, 9)$",
       "fb": "The remainder is $P(2)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$P(2) = 9$",
       "r": "Read the theorem as a point."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Test a factor",
     "stem": "Let $P(x) = 2x^3 - 3x^2 - 11x + 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the remainder when $P(x)$ is divided by $x - 1$.",
       "sol": [
        {
         "w": "$P(1) = 2 - 3 - 11 + 6$",
         "r": "Use the remainder theorem.",
         "m": 1
        },
        {
         "w": "$-6$",
         "r": "Add.",
         "m": 1
        }
       ],
       "ans": "$-6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $x - 3$ is a factor of $P(x)$.",
       "sol": [
        {
         "w": "$P(3) = 54 - 27 - 33 + 6$",
         "r": "Substitute $x = 3$.",
         "m": 1
        },
        {
         "w": "$= 0$, so $x - 3$ is a factor",
         "r": "Use the factor theorem.",
         "m": 1
        }
       ],
       "ans": "$P(3) = 0$, as required"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Factor $P(x)$ completely.",
       "sol": [
        {
         "w": "Divide: $3 \\;|\\; 2, -3, -11, 6$ gives $2, 3, -2, 0$",
         "r": "Synthetic division.",
         "m": 1
        },
        {
         "w": "$P(x) = (x - 3)(2x^2 + 3x - 2)$",
         "r": "Write the quotient.",
         "m": 1
        },
        {
         "w": "$(x - 3)(2x - 1)(x + 2)$",
         "r": "Factor the quadratic.",
         "m": 1
        }
       ],
       "ans": "$(x - 3)(2x - 1)(x + 2)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a2-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two unknowns",
     "stem": "$P(x) = x^3 + ax^2 + bx - 6$. The factor $x - 1$ divides $P(x)$ exactly. Dividing $P(x)$ by $x + 2$ leaves a remainder of $-12$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $a$ and $b$.",
       "sol": [
        {
         "w": "$P(1) = 0$ gives $a + b = 5$",
         "r": "$1 + a + b - 6 = 0$.",
         "m": 1
        },
        {
         "w": "$P(-2) = -12$ gives $4a - 2b = 2$",
         "r": "$-8 + 4a - 2b - 6 = -12$.",
         "m": 1
        },
        {
         "w": "$2a - b = 1$, so $3a = 6$",
         "r": "Divide by $2$, then add the equations.",
         "m": 1
        },
        {
         "w": "$a = 2$, $b = 3$",
         "r": "Substitute back.",
         "m": 1
        }
       ],
       "ans": "$a = 2$, $b = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Show that $P(x) = 0$ has only one real solution.",
       "sol": [
        {
         "w": "$P(x) = (x - 1)(x^2 + 3x + 6)$",
         "r": "Divide by $x - 1$.",
         "m": 1
        },
        {
         "w": "$9 - 24 < 0$, so the quadratic has no real roots",
         "r": "Use the discriminant.",
         "m": 1
        }
       ],
       "ans": "The only real solution is $x = 1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A quadratic divisor",
     "stem": "When $P(x)$ is divided by $x - 1$ the remainder is $5$. When it is divided by $x + 3$ the remainder is $-7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Explain why the remainder on dividing $P(x)$ by $(x - 1)(x + 3)$ has the form $ax + b$.",
       "sol": [
        {
         "w": "The divisor has degree $2$",
         "r": "$(x - 1)(x + 3)$ is a quadratic.",
         "m": 1
        },
        {
         "w": "The remainder has degree $1$ or less",
         "r": "Its degree is less than the divisor's.",
         "m": 1
        }
       ],
       "ans": "The remainder's degree must be less than $2$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find that remainder.",
       "sol": [
        {
         "w": "$P(x) = (x - 1)(x + 3)Q(x) + ax + b$",
         "r": "Write the division as an identity.",
         "m": 1
        },
        {
         "w": "$P(1) = a + b = 5$",
         "r": "The product is $0$ at $x = 1$.",
         "m": 1
        },
        {
         "w": "$P(-3) = -3a + b = -7$",
         "r": "The product is $0$ at $x = -3$.",
         "m": 1
        },
        {
         "w": "$4a = 12$, so $a = 3$ and $b = 2$",
         "r": "Subtract the equations.",
         "m": 1
        }
       ],
       "ans": "$3x + 2$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 7,
   "title": "The rational root theorem",
   "skills": "2.09",
   "topic": "Polynomial theorems",
   "uses": [
    6
   ],
   "goal": "List the possible rational zeros of a polynomial, then test them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p7-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which list contains every possible rational zero of $2x^3 - x^2 + 5x - 3$?",
     "opts": [
      {
       "t": "$\\pm1, \\; \\pm3, \\; \\pm\\tfrac12, \\; \\pm\\tfrac32$",
       "fb": "Factors of $3$ over factors of $2$.",
       "ok": true
      },
      {
       "t": "$\\pm1, \\; \\pm2, \\; \\pm\\tfrac13, \\; \\pm\\tfrac23$",
       "fb": "The fractions are upside down.",
       "ok": false
      },
      {
       "t": "$\\pm1, \\; \\pm3$",
       "fb": "The factor $2$ of the leading coefficient gives halves as well.",
       "ok": false
      },
      {
       "t": "$1, \\; 3, \\; \\tfrac12, \\; \\tfrac32$",
       "fb": "Zeros can be negative too.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{\\text{factor of the constant term}}{\\text{factor of the leading coefficient}}$",
       "r": "Here $\\dfrac{1, 3}{1, 2}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p7-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The list of possible rational zeros of $x^3 + x + 1$ is $\\pm 1$, and neither one works. What can you conclude?",
     "opts": [
      {
       "t": "There are more rational zeros to test, such as $\\pm\\tfrac12$",
       "fb": "The denominator must divide the leading coefficient, $1$.",
       "ok": false
      },
      {
       "t": "The polynomial has no rational zeros",
       "fb": "The theorem lists every possible one, and all of them fail.",
       "ok": true
      },
      {
       "t": "The theorem does not work here",
       "fb": "It works for every polynomial with integer coefficients.",
       "ok": false
      },
      {
       "t": "The polynomial has no real zeros",
       "fb": "A cubic always has at least one real zero. This one is irrational.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$P(1) = 3$ and $P(-1) = -1$",
       "r": "The real zero is between $-1$ and $0$, and it is irrational."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p7-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "You want the rational zeros of $\\tfrac12 x^3 - x^2 + \\tfrac34 x - 1$. What should you do first?",
     "opts": [
      {
       "t": "Round the coefficients",
       "fb": "This changes the zeros.",
       "ok": false
      },
      {
       "t": "List the factors of $1$ and of $\\tfrac12$",
       "fb": "Fractions do not have factors in this sense.",
       "ok": false
      },
      {
       "t": "Test $x = 0$",
       "fb": "$P(0) = -1$, so $0$ is not a zero.",
       "ok": false
      },
      {
       "t": "Multiply by $4$ to get integer coefficients",
       "fb": "The theorem needs integer coefficients, and this does not change the zeros.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$2x^3 - 4x^2 + 3x - 4$",
       "r": "It has the same zeros."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polynomial with integer coefficients and leading coefficient $1$ has a rational zero $r$. What must be true about $r$?",
     "opts": [
      {
       "t": "It equals the constant term",
       "fb": "It is a factor of it, and not always the whole number.",
       "ok": false
      },
      {
       "t": "It is a fraction",
       "fb": "A denominator that divides $1$ is $1$.",
       "ok": false
      },
      {
       "t": "It is an integer that divides the constant term",
       "fb": "The denominator can only be $1$.",
       "ok": true
      },
      {
       "t": "It is positive",
       "fb": "The zeros of $x + 2$ are negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$r = \\dfrac{p}{q}$ where $q$ divides $1$",
       "r": "So $r = \\pm p$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "List and test",
     "stem": "Let $P(x) = x^3 - 2x^2 - 5x + 6$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "List all possible rational zeros.",
       "sol": [
        {
         "w": "Factors of $6$: $1, 2, 3, 6$",
         "r": "The leading coefficient is $1$.",
         "m": 1
        },
        {
         "w": "$\\pm1, \\; \\pm2, \\; \\pm3, \\; \\pm6$",
         "r": "Include both signs.",
         "m": 1
        }
       ],
       "ans": "$\\pm1, \\; \\pm2, \\; \\pm3, \\; \\pm6$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find all zeros of $P(x)$.",
       "sol": [
        {
         "w": "$P(1) = 1 - 2 - 5 + 6 = 0$",
         "r": "Test the easy values first.",
         "m": 1
        },
        {
         "w": "$P(x) = (x - 1)(x^2 - x - 6)$",
         "r": "Divide by $x - 1$.",
         "m": 1
        },
        {
         "w": "$x = 1$, $x = 3$, $x = -2$",
         "r": "$(x - 3)(x + 2) = 0$.",
         "m": 1
        }
       ],
       "ans": "$x = -2$, $1$, $3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A fraction as a zero",
     "stem": "Solve $3x^3 + 4x^2 - 5x - 2 = 0$.",
     "parts": [
      {
       "label": "",
       "marks": 5,
       "text": "",
       "sol": [
        {
         "w": "Possible rational zeros: $\\pm1, \\; \\pm2, \\; \\pm\\tfrac13, \\; \\pm\\tfrac23$",
         "r": "Factors of $2$ over factors of $3$.",
         "m": 1
        },
        {
         "w": "$P(1) = 3 + 4 - 5 - 2 = 0$",
         "r": "So $x - 1$ is a factor.",
         "m": 1
        },
        {
         "w": "$(x - 1)(3x^2 + 7x + 2)$",
         "r": "Divide.",
         "m": 1
        },
        {
         "w": "$(x - 1)(3x + 1)(x + 2)$",
         "r": "Factor the quadratic.",
         "m": 1
        },
        {
         "w": "$x = 1$, $x = -\\tfrac13$, $x = -2$",
         "r": "Solve each factor.",
         "m": 1
        }
       ],
       "ans": "$x = -2$, $-\\tfrac13$, $1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Prove that a number is irrational",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write a polynomial with integer coefficients that has $\\sqrt[3]{5}$ as a zero.",
       "sol": [
        {
         "w": "Let $x = \\sqrt[3]{5}$, so $x^3 = 5$",
         "r": "Cube both sides.",
         "m": 1
        },
        {
         "w": "$x^3 - 5$",
         "r": "Move everything to one side.",
         "m": 1
        }
       ],
       "ans": "$x^3 - 5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Use the rational root theorem to show that $\\sqrt[3]{5}$ is irrational.",
       "sol": [
        {
         "w": "The only possible rational zeros are $\\pm1$ and $\\pm5$",
         "r": "Factors of $5$ over factors of $1$.",
         "m": 1
        },
        {
         "w": "The cubes are $\\pm1$ and $\\pm125$, and none of them is $5$",
         "r": "Test every value.",
         "m": 1
        },
        {
         "w": "$x^3 - 5$ has no rational zeros, so $\\sqrt[3]{5}$ is irrational",
         "r": "$\\sqrt[3]{5}$ is a zero, so it cannot be rational.",
         "m": 1
        }
       ],
       "ans": "No possible rational zero works, as required"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The equation $x^3 + kx + 4 = 0$ has a positive integer solution, and $k$ is an integer. Find all possible values of $k$.",
       "sol": [
        {
         "w": "The solution is $1$, $2$ or $4$",
         "r": "It must divide $4$.",
         "m": 1
        },
        {
         "w": "$1 + k + 4 = 0$ gives $k = -5$, and $8 + 2k + 4 = 0$ gives $k = -6$",
         "r": "Substitute $1$ and $2$.",
         "m": 1
        },
        {
         "w": "$64 + 4k + 4 = 0$ gives $k = -17$",
         "r": "Substitute $4$.",
         "m": 1
        }
       ],
       "ans": "$k = -5$, $-6$ or $-17$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Conjugate zeros and the fundamental theorem of algebra",
   "skills": "2.10, 2.11",
   "topic": "Polynomial theorems",
   "uses": [
    6,
    "a1.15"
   ],
   "goal": "Count the zeros of a polynomial, and use conjugates to find zeros that are not given.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p8-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does the fundamental theorem of algebra tell you about $x^5 - 4x^2 + 1 = 0$?",
     "opts": [
      {
       "t": "It has $5$ different solutions",
       "fb": "Solutions can repeat in general.",
       "ok": false
      },
      {
       "t": "It has $5$ real solutions",
       "fb": "Some of the solutions can be imaginary.",
       "ok": false
      },
      {
       "t": "It has at most $5$ solutions, and possibly none",
       "fb": "Every polynomial of degree $1$ or more has at least one complex zero.",
       "ok": false
      },
      {
       "t": "It has exactly $5$ complex solutions, counting repeats",
       "fb": "The number of solutions equals the degree.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "Degree $5$ gives $5$ zeros",
       "r": "Real numbers are complex numbers too."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A polynomial with **rational** coefficients has $4 - \\sqrt7$ as a zero. Which number must also be a zero?",
     "opts": [
      {
       "t": "$-4 + \\sqrt7$",
       "fb": "This is the opposite. Only the sign of the root part changes.",
       "ok": false
      },
      {
       "t": "No other zero is certain",
       "fb": "With rational coefficients the conjugate is certain.",
       "ok": false
      },
      {
       "t": "$4 + \\sqrt7$",
       "fb": "Irrational zeros of this form come in conjugate pairs when the coefficients are rational.",
       "ok": true
      },
      {
       "t": "$-4 - \\sqrt7$",
       "fb": "The $4$ keeps its sign.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\big(x - 4 + \\sqrt7\\big)\\big(x - 4 - \\sqrt7\\big) = x^2 - 8x + 9$",
       "r": "Rational coefficients again."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A polynomial with real coefficients has degree $3$. A student says its zeros are $2$, $3i$ and $5$. Why is this impossible?",
     "opts": [
      {
       "t": "A cubic cannot have imaginary zeros",
       "fb": "It can have two, as a conjugate pair.",
       "ok": false
      },
      {
       "t": "$-3i$ must also be a zero, which makes four zeros",
       "fb": "A cubic has exactly three.",
       "ok": true
      },
      {
       "t": "All the zeros of a cubic must be real",
       "fb": "Only one of them must be real.",
       "ok": false
      },
      {
       "t": "The real zeros must be conjugates too",
       "fb": "The conjugate of a real number is itself.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2, \\; 5, \\; 3i, \\; -3i$",
       "r": "Four zeros need degree $4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polynomial with real coefficients has degree $7$. What is the least number of **real** zeros it can have?",
     "opts": [
      {
       "t": "$0$",
       "fb": "An odd number of zeros cannot all be in pairs.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "Three pairs of imaginary zeros are possible, which leaves one.",
       "ok": false
      },
      {
       "t": "$1$",
       "fb": "Imaginary zeros come in pairs, so at most $6$ of the $7$ are not real.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "Some of the zeros can be imaginary.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$7 = 2 + 2 + 2 + 1$",
       "r": "Counting repeats."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Complete the list",
     "stem": "A polynomial has real coefficients and degree $4$. Two of its zeros are $-i$ and $2 + 3i$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Write down the other two zeros.",
       "sol": [
        {
         "w": "$i$",
         "r": "Conjugate of $-i$.",
         "m": 1
        },
        {
         "w": "$2 - 3i$",
         "r": "Conjugate of $2 + 3i$.",
         "m": 1
        }
       ],
       "ans": "$i$ and $2 - 3i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Write the polynomial with leading coefficient $1$ as a product of two quadratics.",
       "sol": [
        {
         "w": "$(x - i)(x + i) = x^2 + 1$",
         "r": "Multiply the first pair.",
         "m": 1
        },
        {
         "w": "Sum $4$ and product $4 + 9 = 13$",
         "r": "For the second pair.",
         "m": 1
        },
        {
         "w": "$(x^2 + 1)(x^2 - 4x + 13)$",
         "r": "Use $x^2 - (\\text{sum})x + \\text{product}$.",
         "m": 1
        }
       ],
       "ans": "$(x^2 + 1)(x^2 - 4x + 13)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Find the rest",
     "stem": "$1 + 2i$ is a zero of $P(x) = x^3 - 5x^2 + 11x - 15$.",
     "parts": [
      {
       "label": "",
       "marks": 5,
       "text": "Find the other zeros.",
       "sol": [
        {
         "w": "$1 - 2i$ is a zero",
         "r": "The coefficients are real.",
         "m": 1
        },
        {
         "w": "Sum $2$ and product $5$, so $x^2 - 2x + 5$ is a factor",
         "r": "Combine the pair.",
         "m": 1
        },
        {
         "w": "$x^3 - 5x^2 + 11x - 15 = (x^2 - 2x + 5)(x - 3)$",
         "r": "Divide, or match $x \\cdot x^2$ and $5 \\cdot (-3)$.",
         "m": 2
        },
        {
         "w": "$x = 3$",
         "r": "Solve the last factor.",
         "m": 1
        }
       ],
       "ans": "$1 - 2i$ and $3$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two kinds of conjugate",
     "stem": "A polynomial $P(x)$ has rational coefficients, and $1 + \\sqrt3$ and $2i$ are zeros. Its degree is as small as possible, and $P(0) = 16$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the degree of $P$ and explain.",
       "sol": [
        {
         "w": "$1 - \\sqrt3$ and $-2i$ are also zeros",
         "r": "Use both conjugate theorems.",
         "m": 1
        },
        {
         "w": "Degree $4$",
         "r": "Four zeros and no others.",
         "m": 1
        }
       ],
       "ans": "$4$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find $P(x)$ in standard form.",
       "sol": [
        {
         "w": "$x^2 - 2x - 2$",
         "r": "Sum $2$, product $1 - 3 = -2$.",
         "m": 1
        },
        {
         "w": "$x^2 + 4$",
         "r": "From $\\pm 2i$.",
         "m": 1
        },
        {
         "w": "$P(x) = a(x^2 - 2x - 2)(x^2 + 4)$ with $-8a = 16$, so $a = -2$",
         "r": "Use $P(0) = 16$.",
         "m": 1
        },
        {
         "w": "$P(x) = -2x^4 + 4x^3 - 4x^2 + 16x + 16$",
         "r": "Expand $x^4 - 2x^3 + 2x^2 - 8x - 8$ and multiply by $-2$.",
         "m": 1
        }
       ],
       "ans": "$P(x) = -2x^4 + 4x^3 - 4x^2 + 16x + 16$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Factoring and solving cubics and quartics",
   "skills": "2.13",
   "topic": "Polynomial theorems",
   "uses": [
    4,
    7,
    8
   ],
   "goal": "Choose and combine the theorems to find every zero of a polynomial.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is a good first step to solve $x^3 + 6x^2 + 3x - 10 = 0$ by hand?",
     "opts": [
      {
       "t": "Take the cube root of both sides",
       "fb": "The left side has several terms.",
       "ok": false
      },
      {
       "t": "Factor by grouping",
       "fb": "$x^2(x + 6)$ and $3x - 10$ share no bracket.",
       "ok": false
      },
      {
       "t": "Use the quadratic formula",
       "fb": "It works only for degree $2$.",
       "ok": false
      },
      {
       "t": "Test the factors of $10$, starting with $x = 1$",
       "fb": "$1 + 6 + 3 - 10 = 0$, so $x = 1$ works immediately.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$(x - 1)(x^2 + 7x + 10) = 0$",
       "r": "Then factor the quadratic."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "You found one zero of a quartic and divided by its factor. What do you have left to solve?",
     "opts": [
      {
       "t": "A quadratic equation",
       "fb": "You need two linear factors, or one quadratic factor, for this.",
       "ok": false
      },
      {
       "t": "Nothing, because one zero is enough",
       "fb": "A quartic has four zeros, counting repeats.",
       "ok": false
      },
      {
       "t": "A cubic equation",
       "fb": "Dividing by a linear factor lowers the degree by one.",
       "ok": true
      },
      {
       "t": "The same quartic",
       "fb": "Use the quotient, which has a lower degree.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$4 - 1 = 3$",
       "r": "Keep going until the quotient is a quadratic."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x^3 = 4x$ and writes $x^2 = 4$, so $x = \\pm2$. What is missing?",
     "opts": [
      {
       "t": "$x = 0$",
       "fb": "Dividing by $x$ removed a solution.",
       "ok": true
      },
      {
       "t": "Two imaginary solutions",
       "fb": "The three solutions of this cubic are all real.",
       "ok": false
      },
      {
       "t": "$x = 4$",
       "fb": "$64 \\ne 16$.",
       "ok": false
      },
      {
       "t": "Nothing",
       "fb": "A cubic has three zeros, and only two are given.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$x(x - 2)(x + 2) = 0$",
       "r": "Factor instead of dividing."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$P(x) = (x - 2)(x^2 + 4x + 7)$. Which describes the zeros of $P$?",
     "opts": [
      {
       "t": "One real and no others",
       "fb": "A cubic has three complex zeros.",
       "ok": false
      },
      {
       "t": "Three real",
       "fb": "The quadratic factor has no real zeros.",
       "ok": false
      },
      {
       "t": "Two real and one imaginary",
       "fb": "Imaginary zeros come in pairs for real coefficients.",
       "ok": false
      },
      {
       "t": "One real and two imaginary",
       "fb": "The discriminant of the quadratic is $16 - 28 = -12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$x = 2$ and $x = -2 \\pm i\\sqrt3$",
       "r": "Use the formula for the quadratic."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A cubic with integer zeros",
     "stem": "",
     "parts": [
      {
       "label": "",
       "marks": 4,
       "text": "Factor $x^3 - 3x^2 - 10x + 24$ completely, and state its zeros.",
       "sol": [
        {
         "w": "$P(2) = 8 - 12 - 20 + 24 = 0$",
         "r": "Test the factors of $24$.",
         "m": 1
        },
        {
         "w": "$(x - 2)(x^2 - x - 12)$",
         "r": "Divide by $x - 2$.",
         "m": 1
        },
        {
         "w": "$(x - 2)(x - 4)(x + 3)$",
         "r": "Factor the quadratic.",
         "m": 1
        },
        {
         "w": "$x = 2$, $4$, $-3$",
         "r": "Set each factor equal to $0$.",
         "m": 1
        }
       ],
       "ans": "$(x - 2)(x - 4)(x + 3)$, with zeros $2$, $4$, $-3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a2-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "A quartic",
     "stem": "",
     "parts": [
      {
       "label": "",
       "marks": 6,
       "text": "Find all zeros of $P(x) = x^4 - x^3 - 7x^2 + 13x - 6$.",
       "sol": [
        {
         "w": "$P(1) = 1 - 1 - 7 + 13 - 6 = 0$",
         "r": "Test the factors of $6$.",
         "m": 1
        },
        {
         "w": "$(x - 1)(x^3 - 7x + 6)$",
         "r": "Divide by $x - 1$.",
         "m": 1
        },
        {
         "w": "$x = 1$ is a zero of $x^3 - 7x + 6$ too",
         "r": "$1 - 7 + 6 = 0$.",
         "m": 1
        },
        {
         "w": "$(x - 1)^2(x^2 + x - 6)$",
         "r": "Divide again.",
         "m": 1
        },
        {
         "w": "$(x - 1)^2(x - 2)(x + 3)$",
         "r": "Factor the quadratic.",
         "m": 1
        },
        {
         "w": "$x = 1$ (twice), $x = 2$, $x = -3$",
         "r": "Four zeros, counting the repeat.",
         "m": 1
        }
       ],
       "ans": "$1$ (twice), $2$, $-3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Real and imaginary zeros",
     "stem": "Let $P(x) = 2x^4 - 5x^3 + 5x^2 - 20x - 12$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $x - 3$ is a factor.",
       "sol": [
        {
         "w": "$P(3) = 162 - 135 + 45 - 60 - 12$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$= 0$, so $x - 3$ is a factor",
         "r": "Factor theorem.",
         "m": 1
        }
       ],
       "ans": "$P(3) = 0$, as required"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Find all zeros of $P$.",
       "sol": [
        {
         "w": "$(x - 3)(2x^3 + x^2 + 8x + 4)$",
         "r": "Divide by $x - 3$.",
         "m": 1
        },
        {
         "w": "$x^2(2x + 1) + 4(2x + 1)$",
         "r": "Group the cubic.",
         "m": 1
        },
        {
         "w": "$(x - 3)(2x + 1)(x^2 + 4)$",
         "r": "Take out $2x + 1$.",
         "m": 1
        },
        {
         "w": "$x = 3$, $-\\tfrac12$, $\\pm 2i$",
         "r": "Solve each factor.",
         "m": 1
        }
       ],
       "ans": "$3$, $-\\tfrac12$, $2i$, $-2i$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $P(x) < 0$ for real $x$.",
       "sol": [
        {
         "w": "$x^2 + 4$ is always positive, so solve $(x - 3)(2x + 1) < 0$",
         "r": "Only two factors change sign.",
         "m": 1
        },
        {
         "w": "$-\\tfrac12 < x < 3$",
         "r": "Between the two real zeros.",
         "m": 1
        }
       ],
       "ans": "$-\\tfrac12 < x < 3$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "Zeros, multiplicity and equations from graphs",
   "skills": "2.11",
   "topic": "Behavior of polynomial functions",
   "uses": [
    1,
    6
   ],
   "goal": "Connect factors with the shape of a graph, and write a polynomial from its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p10-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The graph of a polynomial **touches** the $x$-axis at $x = 2$ and turns back. Which factor could the polynomial have?",
     "opts": [
      {
       "t": "$(x - 2)^2$",
       "fb": "An even power does not change sign, so the graph stays on one side.",
       "ok": true
      },
      {
       "t": "$(x + 2)^2$",
       "fb": "This is $0$ at $x = -2$.",
       "ok": false
      },
      {
       "t": "$(x - 2)^3$",
       "fb": "An odd power changes sign, so the graph crosses.",
       "ok": false
      },
      {
       "t": "$(x - 2)$",
       "fb": "A single factor makes the graph cross the axis.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x - 2)^2 \\ge 0$ on both sides of $2$",
       "r": "This is a zero of multiplicity $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p10-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "The graph shows a cubic polynomial.\n\n[[plot -4 4 -9 9 | 1,1,-4,-4 | @ -2,0 -1,0 2,0 0,-4]]\n\nWhich form should you start with to find its equation?",
     "opts": [
      {
       "t": "$y = a(x - 2)(x - 1)(x + 2)$",
       "fb": "The intercept $-1$ gives the factor $x + 1$.",
       "ok": false
      },
      {
       "t": "$y = (x + 2)(x + 1)(x - 2) - 4$",
       "fb": "Subtracting $4$ would move the intercepts.",
       "ok": false
      },
      {
       "t": "$y = a(x + 2)(x - 2)$",
       "fb": "This leaves out the intercept $-1$.",
       "ok": false
      },
      {
       "t": "$y = a(x + 2)(x + 1)(x - 2)$",
       "fb": "Each $x$-intercept $r$ gives a factor $x - r$. The point $(0, -4)$ then gives $a$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$a(2)(1)(-2) = -4$, so $a = 1$",
       "r": "Substitute $(0, -4)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p10-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = (x + 1)^2(x - 3)$. For which values of $x$ is $f(x) > 0$?",
     "opts": [
      {
       "t": "$x > 3$",
       "fb": "$(x + 1)^2$ is never negative, so the sign depends on $x - 3$.",
       "ok": true
      },
      {
       "t": "$x > -1$",
       "fb": "Test $x = 0$: $f(0) = -3$.",
       "ok": false
      },
      {
       "t": "$-1 < x < 3$",
       "fb": "Test $x = 0$: $f(0) = -3$.",
       "ok": false
      },
      {
       "t": "$x < -1$ or $x > 3$",
       "fb": "The graph does not change sign at $x = -1$. For $x < -1$ it is negative.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$f(-2) = -5$, $f(0) = -3$, $f(4) = 25$",
       "r": "Test one value in each interval."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A graph crosses the $x$-axis at $x = -3$ and $x = 1$, touches it at $x = 4$, and has no other $x$-intercepts. What is the least possible degree?",
     "opts": [
      {
       "t": "$2$",
       "fb": "There are three different zeros.",
       "ok": false
      },
      {
       "t": "$4$",
       "fb": "Two single factors and one squared factor give $1 + 1 + 2$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "Degree $5$ is not possible here without another factor. The least is $4$.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "The point where it touches counts at least twice.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(x + 3)(x - 1)(x - 4)^2$",
       "r": "Add the multiplicities."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Read a factored form",
     "stem": "Let $f(x) = 3(x + 2)(x - 1)^2$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the $x$-intercepts, and say whether the graph crosses or touches the axis at each one.",
       "sol": [
        {
         "w": "Crosses at $x = -2$",
         "r": "Single factor.",
         "m": 1
        },
        {
         "w": "Touches at $x = 1$",
         "r": "Squared factor.",
         "m": 1
        }
       ],
       "ans": "Crosses at $-2$, touches at $1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the $y$-intercept and the degree.",
       "sol": [
        {
         "w": "$3(2)(1) = 6$",
         "r": "Substitute $x = 0$.",
         "m": 1
        },
        {
         "w": "Degree $3$",
         "r": "$1 + 2$.",
         "m": 1
        }
       ],
       "ans": "$y$-intercept $6$, degree $3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "For which $x$ is $f(x) > 0$?",
       "sol": [
        {
         "w": "The sign depends on $x + 2$",
         "r": "$3(x - 1)^2$ is never negative.",
         "m": 1
        },
        {
         "w": "$x > -2$, but not $x = 1$",
         "r": "$f(1) = 0$.",
         "m": 1
        }
       ],
       "ans": "$x > -2$, $x \\ne 1$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Write the equation",
     "stem": "The graph shows a quartic polynomial. It touches the $x$-axis at $x = -1$.\n\n[[plot -4 4 -20 8 | 0.5,0.5,-3.5,-6.5,-3 | @ -1,0 3,0 0,-3 ]]\n\nIt crosses the $x$-axis at $x = 3$ and at one other point.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "The quartic has the factor $x + 2$. Write its equation with an unknown constant $a$.",
       "sol": [
        {
         "w": "$(x + 1)^2$",
         "r": "It touches at $-1$.",
         "m": 1
        },
        {
         "w": "$y = a(x + 1)^2(x - 3)(x + 2)$",
         "r": "Single factors where it crosses.",
         "m": 1
        }
       ],
       "ans": "$y = a(x + 1)^2(x - 3)(x + 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find $a$ and write the $y$-value when $x = 1$.",
       "sol": [
        {
         "w": "$a(1)(-3)(2) = -3$",
         "r": "Use $(0, -3)$.",
         "m": 1
        },
        {
         "w": "$a = \\tfrac12$",
         "r": "Solve.",
         "m": 1
        },
        {
         "w": "$\\tfrac12(4)(-2)(3) = -12$",
         "r": "Substitute $x = 1$.",
         "m": 1
        }
       ],
       "ans": "$a = \\tfrac12$, and $y = -12$"
      }
     ],
     "marks": 5
    },
    {
     "id": "a2-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Work with an unknown intercept",
     "stem": "A cubic $P(x) = a(x - 2)^2(x - k)$ passes through $(0, 12)$ and $(1, 2)$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $a$ and $k$.",
       "sol": [
        {
         "w": "$-4ak = 12$, so $ak = -3$",
         "r": "Substitute $(0, 12)$.",
         "m": 1
        },
        {
         "w": "$a(1 - k) = 2$",
         "r": "Substitute $(1, 2)$.",
         "m": 1
        },
        {
         "w": "$a - ak = 2$, so $a + 3 = 2$",
         "r": "Replace $ak$ with $-3$.",
         "m": 1
        },
        {
         "w": "$a = -1$ and $k = 3$",
         "r": "Substitute back.",
         "m": 1
        }
       ],
       "ans": "$a = -1$, $k = 3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Describe the graph at each $x$-intercept and at its ends.",
       "sol": [
        {
         "w": "It touches at $x = 2$ and crosses at $x = 3$",
         "r": "Multiplicities $2$ and $1$.",
         "m": 1
        },
        {
         "w": "Up on the left, down on the right",
         "r": "Odd degree with a negative leading coefficient.",
         "m": 1
        }
       ],
       "ans": "Touches at $2$, crosses at $3$, falls from left to right at the ends"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Solve $P(x) \\ge 0$.",
       "sol": [
        {
         "w": "$-(x - 3) \\ge 0$, or $x = 2$",
         "r": "$(x - 2)^2$ is never negative.",
         "m": 1
        },
        {
         "w": "$x \\le 3$",
         "r": "This includes $x = 2$.",
         "m": 1
        }
       ],
       "ans": "$x \\le 3$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": true
  },
  {
   "n": 11,
   "title": "The intermediate value theorem",
   "skills": "2.12",
   "topic": "Behavior of polynomial functions",
   "uses": [
    6,
    7
   ],
   "goal": "Show that a zero exists in an interval, and close in on its value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p11-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "$f$ is a polynomial with $f(1) = -4$ and $f(3) = 6$. What must be true?",
     "opts": [
      {
       "t": "$f$ has at least one zero between $1$ and $3$",
       "fb": "A continuous graph must cross $y = 0$ to go from $-4$ to $6$.",
       "ok": true
      },
      {
       "t": "$f$ is increasing between $1$ and $3$",
       "fb": "The graph can go up and down on the way.",
       "ok": false
      },
      {
       "t": "$f(2) = 1$",
       "fb": "The theorem does not give the value halfway.",
       "ok": false
      },
      {
       "t": "$f$ has exactly one zero between $1$ and $3$",
       "fb": "The graph could cross three times.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$f(1) < 0 < f(3)$",
       "r": "$0$ is an intermediate value."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p11-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "Which condition does the intermediate value theorem need?",
     "opts": [
      {
       "t": "The function is a quadratic",
       "fb": "Any continuous function works.",
       "ok": false
      },
      {
       "t": "The function is continuous on the interval",
       "fb": "The graph must have no breaks or jumps.",
       "ok": true
      },
      {
       "t": "The function has a zero",
       "fb": "This is what you want to show, not a condition.",
       "ok": false
      },
      {
       "t": "The function is increasing",
       "fb": "The theorem also works for functions that rise and fall.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Every polynomial is continuous",
       "r": "So the theorem always applies to polynomials."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p11-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = \\dfrac{1}{x - 2}$ has $f(1) = -1$ and $f(3) = 1$. A student says that $f$ must have a zero between $1$ and $3$. What is wrong?",
     "opts": [
      {
       "t": "Nothing. The zero is $x = 2$",
       "fb": "$f(2)$ is undefined, not $0$.",
       "ok": false
      },
      {
       "t": "$f$ is not continuous at $x = 2$",
       "fb": "The graph jumps from below the axis to above it at an asymptote.",
       "ok": true
      },
      {
       "t": "The signs of $f(1)$ and $f(3)$ are the same",
       "fb": "They are different.",
       "ok": false
      },
      {
       "t": "The interval must start at $0$",
       "fb": "Any interval is allowed.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$\\dfrac{1}{x - 2} = 0$ has no solution",
       "r": "Check continuity before you use the theorem."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$g$ is a polynomial with $g(0) = 2$ and $g(5) = 3$. What does the theorem tell you about zeros of $g$ between $0$ and $5$?",
     "opts": [
      {
       "t": "There are two zeros",
       "fb": "This is possible, but it is not certain.",
       "ok": false
      },
      {
       "t": "There are no zeros",
       "fb": "The graph could dip below the axis and come back.",
       "ok": false
      },
      {
       "t": "Nothing. There may or may not be zeros",
       "fb": "$0$ is not between $2$ and $3$.",
       "ok": true
      },
      {
       "t": "There is exactly one zero",
       "fb": "The values have the same sign, so the theorem gives no zero.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$2$ and $3$ are both positive",
       "r": "The theorem does give a point where $g(x) = 2.5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Show that a zero exists",
     "stem": "Let $f(x) = x^3 - 4x - 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Show that $f$ has a zero between $2$ and $3$.",
       "sol": [
        {
         "w": "$f(2) = -2$ and $f(3) = 13$",
         "r": "Evaluate at both ends.",
         "m": 1
        },
        {
         "w": "$f$ is a polynomial, so it is continuous",
         "r": "This condition must be stated.",
         "m": 1
        },
        {
         "w": "$-2 < 0 < 13$, so there is a zero in the interval",
         "r": "Intermediate value theorem.",
         "m": 1
        }
       ],
       "ans": "$f$ changes sign and is continuous, as required"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find this zero to 3 significant figures.",
       "sol": [
        {
         "w": "$x = 2.21$",
         "r": "Use the root command.",
         "m": 1
        }
       ],
       "ans": "$2.21$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a2-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Close in",
     "stem": "Let $f(x) = x^4 - 3x^3 + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $f$ has a zero between $1$ and $2$.",
       "sol": [
        {
         "w": "$f(1) = 3$ and $f(2) = -3$",
         "r": "Evaluate at both ends.",
         "m": 1
        },
        {
         "w": "$f$ is continuous and changes sign",
         "r": "Intermediate value theorem.",
         "m": 1
        }
       ],
       "ans": "The sign changes, as required"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find an interval of width $0.25$ that contains this zero, by halving the interval.",
       "sol": [
        {
         "w": "$f(1.5) = -0.0625$, so the zero is between $1$ and $1.5$",
         "r": "Keep the half where the sign changes.",
         "m": 1
        },
        {
         "w": "$f(1.25) = 1.58$, which is positive",
         "r": "Halve again.",
         "m": 1
        },
        {
         "w": "$1.25 < x < 1.5$",
         "r": "The sign changes in this half.",
         "m": 1
        }
       ],
       "ans": "$1.25 < x < 1.5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "$f$ has another real zero. Between which two consecutive integers is it?",
       "sol": [
        {
         "w": "$f(2) = -3$ and $f(3) = 5$",
         "r": "Look for another change of sign.",
         "m": 1
        },
        {
         "w": "Between $2$ and $3$",
         "r": "Intermediate value theorem.",
         "m": 1
        }
       ],
       "ans": "Between $2$ and $3$"
      }
     ],
     "marks": 7
    },
    {
     "id": "a2-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Use the theorem with a constant",
     "stem": "Let $f(x) = x^3 - 6x + k$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find the values of $k$ for which $f(1)$ and $f(2)$ have opposite signs.",
       "sol": [
        {
         "w": "$f(1) = k - 5$ and $f(2) = k - 4$",
         "r": "Evaluate.",
         "m": 1
        },
        {
         "w": "$k - 5 < 0$ and $k - 4 > 0$",
         "r": "$f(1)$ is always the smaller of the two.",
         "m": 1
        },
        {
         "w": "$4 < k < 5$",
         "r": "Combine.",
         "m": 1
        }
       ],
       "ans": "$4 < k < 5$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "When $k = 5.5$, both $f(1)$ and $f(2)$ are positive. Show that $f$ still has zeros between $1$ and $2$.",
       "sol": [
        {
         "w": "$f(1) = 0.5$ and $f(2) = 1.5$",
         "r": "Evaluate.",
         "m": 1
        },
        {
         "w": "$f(1.5) = 3.375 - 9 + 5.5 = -0.125$",
         "r": "Test a point inside the interval.",
         "m": 1
        },
        {
         "w": "The sign changes twice, so there is a zero in $(1, 1.5)$ and another in $(1.5, 2)$",
         "r": "Use the theorem on each half.",
         "m": 1
        }
       ],
       "ans": "$f(1.5) < 0$, so there are at least two zeros"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "What does this show about using only the endpoints of an interval?",
       "sol": [
        {
         "w": "Equal signs at the endpoints do not prove that there are no zeros",
         "r": "The theorem gives information only when the signs differ.",
         "m": 2
        }
       ],
       "ans": "Same signs at the ends do not rule out zeros"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": false
  },
  {
   "n": 12,
   "title": "Even and odd functions",
   "skills": "2.14",
   "topic": "Behavior of polynomial functions",
   "uses": [
    2
   ],
   "goal": "Decide whether a function is even, odd or neither, from its equation or its graph.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p12-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "A function satisfies $f(-x) = -f(x)$ for every $x$ in its domain. What do you know about its graph?",
     "opts": [
      {
       "t": "It passes through $(0, 1)$",
       "fb": "If $0$ is in the domain, then $f(0) = 0$.",
       "ok": false
      },
      {
       "t": "It has reflection symmetry in the $y$-axis",
       "fb": "This is $f(-x) = f(x)$, an even function.",
       "ok": false
      },
      {
       "t": "It has reflection symmetry in the $x$-axis",
       "fb": "A function's graph cannot have this symmetry unless it is $f(x) = 0$.",
       "ok": false
      },
      {
       "t": "It has rotational symmetry about the origin",
       "fb": "The point $(a, b)$ is matched with $(-a, -b)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "w": "$f$ is an odd function",
       "r": "Think of $y = x^3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p12-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which polynomial is an even function?",
     "opts": [
      {
       "t": "$x^4 - 3x^2 + 7$",
       "fb": "Every exponent is even. The constant is $7x^0$.",
       "ok": true
      },
      {
       "t": "$x^4 + 3x$",
       "fb": "The degree is even, but the term $3x$ has an odd exponent.",
       "ok": false
      },
      {
       "t": "$x^3 - x$",
       "fb": "Every exponent is odd, so this is an odd function.",
       "ok": false
      },
      {
       "t": "$(x - 1)^2$",
       "fb": "This expands to $x^2 - 2x + 1$, which has an odd power.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$(-x)^4 - 3(-x)^2 + 7 = x^4 - 3x^2 + 7$",
       "r": "An even degree is not enough."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p12-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "How do you test algebraically whether $f(x) = x^3 + 2x - 1$ is even, odd or neither?",
     "opts": [
      {
       "t": "Find and simplify $f(-x)$, then compare it with $f(x)$ and $-f(x)$",
       "fb": "These are the two definitions.",
       "ok": true
      },
      {
       "t": "Solve $f(x) = 0$",
       "fb": "The zeros do not decide it.",
       "ok": false
      },
      {
       "t": "Look at the degree",
       "fb": "The degree does not decide it. The $-1$ matters here.",
       "ok": false
      },
      {
       "t": "Find $f(1)$ and $f(-1)$ only",
       "fb": "Two values can show that a function is neither, but cannot prove that it is even or odd.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$f(-x) = -x^3 - 2x - 1$",
       "r": "It equals neither one, so $f$ is neither."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$f$ is an odd function with domain all real numbers, and $f(3) = 8$. What is $f(-3) + f(0)$?",
     "opts": [
      {
       "t": "$8$",
       "fb": "For an odd function the sign of the output changes.",
       "ok": false
      },
      {
       "t": "$0$",
       "fb": "$f(3) + f(-3) = 0$, but the question adds $f(0)$.",
       "ok": false
      },
      {
       "t": "$-8$",
       "fb": "$f(-3) = -8$ and $f(0) = 0$.",
       "ok": true
      },
      {
       "t": "It cannot be found",
       "fb": "$f(0) = -f(0)$ gives $f(0) = 0$.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$-8 + 0$",
       "r": "Use the definition twice."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Test each function",
     "stem": "Decide whether each function is even, odd or neither. Show your test.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$f(x) = 2x^3 - 5x$",
       "sol": [
        {
         "w": "$f(-x) = -2x^3 + 5x$",
         "r": "Substitute $-x$.",
         "m": 1
        },
        {
         "w": "$= -f(x)$, so $f$ is odd",
         "r": "Every sign changed.",
         "m": 1
        }
       ],
       "ans": "Odd"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$g(x) = x^4 + x^2 - 3x$",
       "sol": [
        {
         "w": "$g(-x) = x^4 + x^2 + 3x$",
         "r": "Substitute $-x$.",
         "m": 1
        },
        {
         "w": "This is neither $g(x)$ nor $-g(x)$, so $g$ is neither",
         "r": "Some signs changed and some did not.",
         "m": 1
        }
       ],
       "ans": "Neither"
      }
     ],
     "marks": 4
    },
    {
     "id": "a2-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Products and symmetry",
     "stem": "$f$ is an even function and $g$ is an odd function.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that $h(x) = f(x)g(x)$ is odd.",
       "sol": [
        {
         "w": "$h(-x) = f(-x)g(-x) = f(x) \\cdot (-g(x))$",
         "r": "Use both definitions.",
         "m": 1
        },
        {
         "w": "$= -h(x)$, so $h$ is odd",
         "r": "Take out the minus sign.",
         "m": 1
        }
       ],
       "ans": "$h(-x) = -h(x)$, as required"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Check this result with $f(x) = x^2 + 1$ and $g(x) = x^3$.",
       "sol": [
        {
         "w": "$h(x) = x^5 + x^3$",
         "r": "Multiply.",
         "m": 1
        },
        {
         "w": "All the exponents are odd, so $h$ is odd",
         "r": "This agrees with part (a).",
         "m": 1
        }
       ],
       "ans": "$h(x) = x^5 + x^3$ is odd"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Decide whether $k(x) = g(g(x))$ is even or odd.",
       "sol": [
        {
         "w": "$k(-x) = g(-g(x))$",
         "r": "$g(-x) = -g(x)$.",
         "m": 1
        },
        {
         "w": "$= -g(g(x)) = -k(x)$, so $k$ is odd",
         "r": "Use the definition again.",
         "m": 1
        }
       ],
       "ans": "Odd"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the constants",
     "stem": "$P(x) = (a - 2)x^4 + bx^3 + (a + b)x^2 + 6x + c$.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $a$, $b$ and $c$ if $P$ is an odd function.",
       "sol": [
        {
         "w": "All the even-power coefficients must be $0$",
         "r": "These are $x^4$, $x^2$ and the constant.",
         "m": 1
        },
        {
         "w": "$a = 2$ and $c = 0$",
         "r": "From $a - 2 = 0$ and the constant term.",
         "m": 1
        },
        {
         "w": "$b = -2$",
         "r": "From $a + b = 0$.",
         "m": 1
        }
       ],
       "ans": "$a = 2$, $b = -2$, $c = 0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "For these values, find the zeros of $P$ and explain how the symmetry appears in them.",
       "sol": [
        {
         "w": "$P(x) = -2x^3 + 6x$",
         "r": "Substitute.",
         "m": 1
        },
        {
         "w": "$-2x(x^2 - 3) = 0$, so $x = 0$ or $x = \\pm\\sqrt3$",
         "r": "Factor.",
         "m": 1
        },
        {
         "w": "The nonzero zeros are opposites, and $0$ is a zero",
         "r": "If $P(r) = 0$, then $P(-r) = -P(r) = 0$.",
         "m": 1
        }
       ],
       "ans": "$x = 0$, $\\pm\\sqrt3$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Can $P$ be an even function for any $a$, $b$ and $c$? Explain.",
       "sol": [
        {
         "w": "No, because of the term $6x$",
         "r": "An even function has no odd powers.",
         "m": 1
        },
        {
         "w": "Its coefficient does not depend on $a$, $b$ or $c$",
         "r": "So it can never be $0$.",
         "m": 1
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 13,
   "title": "Turning points: maxima and minima",
   "skills": "2.15",
   "topic": "Behavior of polynomial functions",
   "uses": [
    1,
    10
   ],
   "goal": "Find local and global maxima and minima with a graphing calculator, and interpret them.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "a2-p13-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the difference between a local maximum and a global maximum?",
     "opts": [
      {
       "t": "A global maximum is the highest point on the whole graph, and a local one is highest only near itself",
       "fb": "A graph can have several local maxima.",
       "ok": true
      },
      {
       "t": "A local maximum is always higher",
       "fb": "No point is higher than a global maximum.",
       "ok": false
      },
      {
       "t": "They are two names for the same thing",
       "fb": "A cubic can have a local maximum and no global one.",
       "ok": false
      },
      {
       "t": "A global maximum is always at the vertex",
       "fb": "Only parabolas have a vertex.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "Compare \"near this point\" with \"everywhere\"",
       "r": "A global maximum is also a local one."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p13-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is the greatest number of turning points that a polynomial of degree $5$ can have?",
     "opts": [
      {
       "t": "$4$",
       "fb": "A polynomial of degree $n$ has at most $n - 1$ turning points.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "This is the greatest number of zeros.",
       "ok": false
      },
      {
       "t": "$3$",
       "fb": "Degree $5$ can have two maxima and two minima.",
       "ok": false
      },
      {
       "t": "$6$",
       "fb": "The number is one less than the degree, not one more.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$5 - 1 = 4$",
       "r": "It can have fewer, as $y = x^5$ has none."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p13-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "$f(x) = x^3 - 3x$ has a local maximum at $(-1, 2)$. A student says the greatest value of $f$ is $2$. What is wrong?",
     "opts": [
      {
       "t": "The greatest value is $-1$",
       "fb": "$-1$ is the $x$-coordinate of the turning point.",
       "ok": false
      },
      {
       "t": "$f(x) \\to \\infty$ as $x \\to \\infty$, so there is no greatest value",
       "fb": "For example, $f(3) = 18$.",
       "ok": true
      },
      {
       "t": "The greatest value is at the local minimum",
       "fb": "The local minimum is $(1, -2)$.",
       "ok": false
      },
      {
       "t": "Nothing is wrong",
       "fb": "Check the ends of the graph as well.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$f(3) = 27 - 9 = 18 > 2$",
       "r": "A local maximum is not always global."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polynomial graph has exactly $3$ turning points and goes up at both ends. What can you conclude?",
     "opts": [
      {
       "t": "It has four real zeros",
       "fb": "The graph could stay above the $x$-axis.",
       "ok": false
      },
      {
       "t": "Its degree is $3$",
       "fb": "A cubic has at most $2$ turning points.",
       "ok": false
      },
      {
       "t": "Its degree is even and at least $4$",
       "fb": "Matching ends mean an even degree, and $3$ turning points need degree $4$ or more.",
       "ok": true
      },
      {
       "t": "Its degree is exactly $4$",
       "fb": "Degree $6$ can also have $3$ turning points.",
       "ok": false
      }
     ],
     "sol": [
      {
       "w": "$n - 1 \\ge 3$ with $n$ even",
       "r": "So $n = 4, 6, 8, \\ldots$"
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use the calculator",
     "stem": "Let $f(x) = x^3 - 4x^2 + x + 5$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the local maximum. Give coordinates to 3 significant figures.",
       "sol": [
        {
         "w": "Use the maximum command near $x = 0$",
         "r": "Choose a window that shows both turning points.",
         "m": 1
        },
        {
         "w": "$(0.131, 5.06)$",
         "r": "Read both coordinates.",
         "m": 1
        }
       ],
       "ans": "$(0.131, 5.06)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the local minimum. Give coordinates to 3 significant figures.",
       "sol": [
        {
         "w": "Use the minimum command near $x = 2.5$",
         "r": "The graph turns up again there.",
         "m": 1
        },
        {
         "w": "$(2.54, -1.88)$",
         "r": "Read both coordinates.",
         "m": 1
        }
       ],
       "ans": "$(2.54, -1.88)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "a2-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Local and global",
     "stem": "Let $f(x) = -x^4 + 2x^3 + 3x^2 - 2$.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the coordinates of all the turning points, to 3 significant figures.",
       "sol": [
        {
         "w": "Maximum at $(-0.686, -1.46)$",
         "r": "Use the maximum command on the left.",
         "m": 1
        },
        {
         "w": "Minimum at $(0, -2)$",
         "r": "Use the minimum command in the middle.",
         "m": 1
        },
        {
         "w": "Maximum at $(2.19, 10.4)$",
         "r": "Use the maximum command on the right.",
         "m": 2
        }
       ],
       "ans": "$(-0.686, -1.46)$, $(0, -2)$ and $(2.19, 10.4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the range of $f$.",
       "sol": [
        {
         "w": "Both ends go down, so the higher maximum is global",
         "r": "Even degree, negative leading coefficient.",
         "m": 1
        },
        {
         "w": "$f(x) \\le 10.4$",
         "r": "There is no least value.",
         "m": 1
        }
       ],
       "ans": "$f(x) \\le 10.4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "a2-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Volume of a box",
     "stem": "A box made from a sheet of card has volume $V(x) = x(24 - 2x)(18 - 2x)$ cm³, where $x$ cm is its height.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain of $V$ in this context.",
       "sol": [
        {
         "w": "$18 - 2x > 0$ and $x > 0$",
         "r": "Every length is positive.",
         "m": 1
        },
        {
         "w": "$0 < x < 9$",
         "r": "Combine.",
         "m": 1
        }
       ],
       "ans": "$0 < x < 9$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest volume and the height that gives it, to 3 significant figures.",
       "sol": [
        {
         "w": "Graph $V$ for $0 < x < 9$",
         "r": "Outside this interval the values have no meaning.",
         "m": 1
        },
        {
         "w": "$x = 3.39$ cm",
         "r": "Use the maximum command.",
         "m": 1
        },
        {
         "w": "$V = 655$ cm³",
         "r": "Read the $y$-value.",
         "m": 1
        }
       ],
       "ans": "$655$ cm³, with height $3.39$ cm"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "The box must hold at least $500$ cm³. Find the possible heights.",
       "sol": [
        {
         "w": "$V(x) = 500$",
         "r": "Graph $y = 500$ on the same axes.",
         "m": 1
        },
        {
         "w": "$x = 1.64$ and $x = 5.50$",
         "r": "Intersections inside the domain.",
         "m": 1
        },
        {
         "w": "$1.64 \\le x \\le 5.50$",
         "r": "The graph is above $500$ between them.",
         "m": 1
        }
       ],
       "ans": "$1.64 \\le x \\le 5.50$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": true,
   "mai": true
  }
 ],
 "set": [
  {
   "id": "a2-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of a polynomial goes up on the left and down on the right. Which could be its leading term?",
   "opts": [
    {
     "t": "$4x^4$",
     "fb": "This goes up at both ends.",
     "ok": false
    },
    {
     "t": "$-4x^3$",
     "fb": "Odd degree gives opposite ends, and the negative sign makes the right end go down.",
     "ok": true
    },
    {
     "t": "$-4x^2$",
     "fb": "An even degree gives matching ends.",
     "ok": false
    },
    {
     "t": "$4x^3$",
     "fb": "This goes down on the left and up on the right.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "As $x \\to \\infty$, $-4x^3 \\to -\\infty$",
     "r": "Check the right end first."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a2-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is a factor of $8x^3 + 125$?",
   "opts": [
    {
     "t": "$2x - 5$",
     "fb": "The first factor of a **sum** of cubes is $2x + 5$.",
     "ok": false
    },
    {
     "t": "$4x^2 - 10x + 25$",
     "fb": "$a = 2x$ and $b = 5$, so the pattern gives $a^2 - ab + b^2$.",
     "ok": true
    },
    {
     "t": "$4x^2 - 20x + 25$",
     "fb": "This is $(2x - 5)^2$. The middle term should be $ab$.",
     "ok": false
    },
    {
     "t": "$4x^2 + 10x + 25$",
     "fb": "The middle sign is the opposite of the sign in $2x + 5$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$(2x + 5)(4x^2 - 10x + 25)$",
     "r": "Use the sum of cubes."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a2-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f(x) = -(x + 2)(x - 1)^2$. What does the graph do at $x = 1$?",
   "opts": [
    {
     "t": "It crosses from positive to negative",
     "fb": "A squared factor does not change sign.",
     "ok": false
    },
    {
     "t": "It touches the $x$-axis from below",
     "fb": "Near $x = 1$ the factor $-(x + 2)$ is negative and the square is never negative.",
     "ok": true
    },
    {
     "t": "It touches the $x$-axis from above",
     "fb": "Near $x = 1$, $f(x)$ is negative.",
     "ok": false
    },
    {
     "t": "It crosses from negative to positive",
     "fb": "A squared factor does not change sign.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$f(0) = -2$ and $f(2) = -4$",
     "r": "Both sides are below the axis."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a2-s-m4",
   "type": "mcq",
   "kind": "Definition",
   "stem": "A quartic has turning points $(-2, 3)$, $(0, -1)$ and $(3, 8)$, and both ends go down. What is its greatest value?",
   "opts": [
    {
     "t": "$3$",
     "fb": "This is a local maximum, but $8$ is higher.",
     "ok": false
    },
    {
     "t": "$8$",
     "fb": "The highest turning point is the global maximum, because the ends go down.",
     "ok": true
    },
    {
     "t": "There is no greatest value",
     "fb": "Both ends go down, so the graph has a highest point.",
     "ok": false
    },
    {
     "t": "$-1$",
     "fb": "This is a local minimum.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Global maximum at $(3, 8)$",
     "r": "Compare all the local maxima."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "a2-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "You need only the $x^3$ coefficient of $(x + 4)(x - 1)^5$. Which terms of $(x - 1)^5$ do you need?",
   "opts": [
    {
     "t": "Only the $x^3$ term",
     "fb": "The factor $x$ also makes $x^3$ from the $x^2$ term.",
     "ok": false
    },
    {
     "t": "The $x^2$ term and the $x^3$ term",
     "fb": "$x \\cdot x^2$ and $4 \\cdot x^3$ both make $x^3$.",
     "ok": true
    },
    {
     "t": "The $x^3$ term and the $x^4$ term",
     "fb": "$x \\cdot x^4 = x^5$.",
     "ok": false
    },
    {
     "t": "All six terms",
     "fb": "The full expansion works, but you need only two terms.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$1 \\cdot (-10) + 4 \\cdot 10 = 30$",
     "r": "The terms are $-10x^2$ and $10x^3$."
    }
   ],
   "marks": 1,
   "pages": [
    2,
    3
   ],
   "calc": false
  },
  {
   "id": "a2-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Dividing $P(x)$ by $x - 5$ gives the quotient $x^2 + 2$ and the remainder $-3$. What is $P(5)$?",
   "opts": [
    {
     "t": "$27$",
     "fb": "This is the value of the quotient at $x = 5$.",
     "ok": false
    },
    {
     "t": "$132$",
     "fb": "This multiplies the quotient by $5$ and leaves out the factor $x - 5$, which is $0$.",
     "ok": false
    },
    {
     "t": "$0$",
     "fb": "This would need a remainder of $0$.",
     "ok": false
    },
    {
     "t": "$-3$",
     "fb": "The remainder on dividing by $x - 5$ is $P(5)$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "w": "$P(5) = 0 \\cdot 27 - 3$",
     "r": "$P(x) = (x - 5)(x^2 + 2) - 3$."
    }
   ],
   "marks": 1,
   "pages": [
    5,
    6
   ],
   "calc": false
  },
  {
   "id": "a2-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which number is **not** a possible rational zero of $4x^3 - 7x + 6$?",
   "opts": [
    {
     "t": "$6$",
     "fb": "$6$ divides $6$ and $1$ divides $4$.",
     "ok": false
    },
    {
     "t": "$\\tfrac34$",
     "fb": "$3$ divides $6$ and $4$ divides $4$.",
     "ok": false
    },
    {
     "t": "$\\tfrac43$",
     "fb": "The numerator must divide $6$ and the denominator must divide $4$. This one is upside down.",
     "ok": true
    },
    {
     "t": "$-\\tfrac32$",
     "fb": "$3$ divides $6$ and $2$ divides $4$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$\\tfrac{p}{q}$ with $p \\mid 6$ and $q \\mid 4$",
     "r": "A possible zero does not have to be an actual zero."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a2-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A quartic with real coefficients has exactly two different real zeros, and each one is a single zero. What about its other zeros?",
   "opts": [
    {
     "t": "They are a conjugate pair of imaginary numbers",
     "fb": "The quartic has four zeros, and imaginary ones come in pairs.",
     "ok": true
    },
    {
     "t": "They are real and equal to each other",
     "fb": "Then there would be a third real value, or a repeat of the first two.",
     "ok": false
    },
    {
     "t": "One is real and one is imaginary",
     "fb": "Imaginary zeros of a real polynomial come in pairs.",
     "ok": false
    },
    {
     "t": "There are no other zeros",
     "fb": "A quartic has four zeros, counting repeats.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$4 - 2 = 2$",
     "r": "Two zeros left, and they are not real."
    }
   ],
   "marks": 1,
   "pages": [
    8,
    9
   ],
   "calc": false
  },
  {
   "id": "a2-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$f$ is a polynomial with the values $f(0) = 3$, $f(1) = -2$, $f(2) = -5$ and $f(3) = 4$. What is the least number of zeros between $0$ and $3$?",
   "opts": [
    {
     "t": "$1$",
     "fb": "Look for every change of sign in the list.",
     "ok": false
    },
    {
     "t": "$0$",
     "fb": "A continuous graph must cross the axis when the sign changes.",
     "ok": false
    },
    {
     "t": "$2$",
     "fb": "The sign changes between $0$ and $1$ and again between $2$ and $3$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "There is no change of sign between $1$ and $2$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "$+, -, -, +$",
     "r": "Count the sign changes."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a2-s-m10",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which statement about $f(x) = 5$ is correct?",
   "opts": [
    {
     "t": "It is both",
     "fb": "Only $f(x) = 0$ is both.",
     "ok": false
    },
    {
     "t": "It is an odd function",
     "fb": "$f(-x)$ would have to be $-5$.",
     "ok": false
    },
    {
     "t": "It is an even function",
     "fb": "$f(-x) = 5 = f(x)$.",
     "ok": true
    },
    {
     "t": "It is neither",
     "fb": "$f(-x) = f(x)$ is true for every $x$.",
     "ok": false
    }
   ],
   "sol": [
    {
     "w": "Its graph is a horizontal line",
     "r": "It is symmetric about the $y$-axis."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a2-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Ends of a graph",
   "stem": "Let $f(x) = (2 - x)^3(x + 1)$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the leading term.",
     "sol": [
      {
       "w": "$(-x)^3 \\cdot x$",
       "r": "Multiply the leading terms of the factors.",
       "m": 1
      },
      {
       "w": "$-x^4$",
       "r": "$(-x)^3 = -x^3$.",
       "m": 1
      }
     ],
     "ans": "$-x^4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the end behavior and find the $y$-intercept.",
     "sol": [
      {
       "w": "$f(x) \\to -\\infty$ at both ends",
       "r": "Even degree, negative coefficient.",
       "m": 1
      },
      {
       "w": "$2^3 \\cdot 1 = 8$",
       "r": "Substitute $x = 0$.",
       "m": 1
      }
     ],
     "ans": "Down at both ends, $y$-intercept $8$"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a2-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Match the coefficients",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "$(x^2 + ax + 3)(x - 2) = x^3 + x^2 + bx - 6$ for every $x$. Find $a$ and $b$.",
     "sol": [
      {
       "w": "Left side: $x^3 + (a - 2)x^2 + (3 - 2a)x - 6$",
       "r": "Expand and collect.",
       "m": 2
      },
      {
       "w": "$a - 2 = 1$, so $a = 3$",
       "r": "Match the $x^2$ terms.",
       "m": 1
      },
      {
       "w": "$b = 3 - 2(3) = -3$",
       "r": "Match the $x$ terms.",
       "m": 1
      }
     ],
     "ans": "$a = 3$, $b = -3$"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a2-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Binomial power",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Expand $(2x - y)^4$.",
     "sol": [
      {
       "w": "Coefficients $1, 4, 6, 4, 1$",
       "r": "The row for $n = 4$.",
       "m": 1
      },
      {
       "w": "$(2x)^4 - 4(2x)^3y + 6(2x)^2y^2 - 4(2x)y^3 + y^4$",
       "r": "The signs alternate.",
       "m": 1
      },
      {
       "w": "$16x^4 - 32x^3y + 24x^2y^2 - 8xy^3 + y^4$",
       "r": "Simplify.",
       "m": 1
      }
     ],
     "ans": "$16x^4 - 32x^3y + 24x^2y^2 - 8xy^3 + y^4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the sum of the coefficients of your expansion. Check it by adding.",
     "sol": [
      {
       "w": "$(2 - 1)^4 = 1$",
       "r": "Substitute $x = 1$ and $y = 1$.",
       "m": 1
      },
      {
       "w": "$16 - 32 + 24 - 8 + 1 = 1$",
       "r": "The two values agree.",
       "m": 1
      }
     ],
     "ans": "$1$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a2-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Factor completely",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$54x^4 - 16x$",
     "sol": [
      {
       "w": "$2x(27x^3 - 8)$",
       "r": "Common factor.",
       "m": 1
      },
      {
       "w": "$27x^3 - 8 = (3x)^3 - 2^3$",
       "r": "Difference of cubes.",
       "m": 1
      },
      {
       "w": "$2x(3x - 2)(9x^2 + 6x + 4)$",
       "r": "Use the pattern.",
       "m": 1
      }
     ],
     "ans": "$2x(3x - 2)(9x^2 + 6x + 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$9x^3 + 18x^2 - x - 2$",
     "sol": [
      {
       "w": "$9x^2(x + 2) - (x + 2)$",
       "r": "Group in pairs.",
       "m": 1
      },
      {
       "w": "$(x + 2)(3x - 1)(3x + 1)$",
       "r": "Then use a difference of squares.",
       "m": 1
      }
     ],
     "ans": "$(x + 2)(3x - 1)(3x + 1)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a2-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Divide",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Divide $3x^3 + 4x^2 - 9$ by $x + 2$, and write the result as $(x + 2)Q(x) + R$.",
     "sol": [
      {
       "w": "$-2 \\;|\\; 3, \\; 4, \\; 0, \\; -9$",
       "r": "Put a $0$ in the $x$ place.",
       "m": 1
      },
      {
       "w": "Bottom row: $3, \\; -2, \\; 4, \\; -17$",
       "r": "Multiply by $-2$ and add.",
       "m": 2
      },
      {
       "w": "$(x + 2)(3x^2 - 2x + 4) - 17$",
       "r": "The last number is the remainder.",
       "m": 1
      }
     ],
     "ans": "$(x + 2)(3x^2 - 2x + 4) - 17$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a2-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Equal remainders",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "$P(x) = 2x^3 + kx^2 - 5x + 1$ has the same remainder when it is divided by $x - 1$ and by $x + 2$. Find $k$ and that remainder.",
     "sol": [
      {
       "w": "$P(1) = k - 2$",
       "r": "$2 + k - 5 + 1$.",
       "m": 1
      },
      {
       "w": "$P(-2) = 4k - 5$",
       "r": "$-16 + 4k + 10 + 1$.",
       "m": 1
      },
      {
       "w": "$k - 2 = 4k - 5$, so $k = 1$",
       "r": "Set them equal.",
       "m": 1
      },
      {
       "w": "Remainder $-1$",
       "r": "$k - 2$.",
       "m": 1
      }
     ],
     "ans": "$k = 1$, remainder $-1$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a2-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Rational zeros",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 5,
     "text": "Find all zeros of $2x^3 - 3x^2 - 3x + 2$.",
     "sol": [
      {
       "w": "Possible: $\\pm1, \\; \\pm2, \\; \\pm\\tfrac12$",
       "r": "Factors of $2$ over factors of $2$.",
       "m": 1
      },
      {
       "w": "$P(-1) = -2 - 3 + 3 + 2 = 0$",
       "r": "So $x + 1$ is a factor.",
       "m": 1
      },
      {
       "w": "$(x + 1)(2x^2 - 5x + 2)$",
       "r": "Divide.",
       "m": 1
      },
      {
       "w": "$(x + 1)(2x - 1)(x - 2)$",
       "r": "Factor the quadratic.",
       "m": 1
      },
      {
       "w": "$x = -1$, $\\tfrac12$, $2$",
       "r": "Solve each factor.",
       "m": 1
      }
     ],
     "ans": "$x = -1$, $\\tfrac12$, $2$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a2-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Build a polynomial",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 5,
     "text": "A cubic with real coefficients has the zeros $4$ and $1 - i$, and its $y$-intercept is $-24$. Find it in standard form.",
     "sol": [
      {
       "w": "$1 + i$ is also a zero",
       "r": "Conjugate zeros.",
       "m": 1
      },
      {
       "w": "$x^2 - 2x + 2$",
       "r": "Sum $2$, product $2$.",
       "m": 1
      },
      {
       "w": "$P(x) = a(x - 4)(x^2 - 2x + 2)$",
       "r": "Keep the unknown $a$.",
       "m": 1
      },
      {
       "w": "$-8a = -24$, so $a = 3$",
       "r": "Use the $y$-intercept.",
       "m": 1
      },
      {
       "w": "$3x^3 - 18x^2 + 30x - 24$",
       "r": "Expand.",
       "m": 1
      }
     ],
     "ans": "$P(x) = 3x^3 - 18x^2 + 30x - 24$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a2-s-f9",
   "type": "frq",
   "level": "Advanced",
   "title": "All four zeros",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 5,
     "text": "Find all zeros of $x^4 - 2x^3 + 4x^2 - 18x - 45$.",
     "sol": [
      {
       "w": "$P(-1)$ is $-20$, but $P(3) = 81 - 54 + 36 - 54 - 45 = -36$",
       "r": "Neither one works, so look for another method.",
       "m": 1
      },
      {
       "w": "Try $(x^2 + 9)(x^2 - 2x - 5)$",
       "r": "$9 \\cdot (-5) = -45$, and $9 \\cdot (-2x) = -18x$.",
       "m": 1
      },
      {
       "w": "$x^4 - 2x^3 - 5x^2 + 9x^2 - 18x - 45$, which matches",
       "r": "Check by expanding.",
       "m": 1
      },
      {
       "w": "$x = \\pm 3i$",
       "r": "From $x^2 + 9 = 0$.",
       "m": 1
      },
      {
       "w": "$x = 1 \\pm \\sqrt6$",
       "r": "From the quadratic formula.",
       "m": 1
      }
     ],
     "ans": "$\\pm 3i$ and $1 \\pm \\sqrt6$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "a2-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Equation from a graph",
   "stem": "The graph shows a cubic polynomial. It touches the $x$-axis at $x = 3$.\n\n[[plot -3 5 -4 22 | 1,-4,-3,18 | @ -2,0 3,0 0,18]]",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find its equation in factored form, and solve $y > 0$.",
     "sol": [
      {
       "w": "$y = a(x + 2)(x - 3)^2$",
       "r": "Crosses at $-2$, touches at $3$.",
       "m": 1
      },
      {
       "w": "$18a = 18$, so $a = 1$",
       "r": "Use $(0, 18)$.",
       "m": 1
      },
      {
       "w": "$y = (x + 2)(x - 3)^2$",
       "r": "Write the equation.",
       "m": 1
      },
      {
       "w": "$x > -2$, $x \\ne 3$",
       "r": "The square is $0$ at $3$ and positive elsewhere.",
       "m": 1
      }
     ],
     "ans": "$y = (x + 2)(x - 3)^2$, and $y > 0$ for $x > -2$, $x \\ne 3$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a2-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Where is the zero?",
   "stem": "Let $f(x) = 2x^3 + x - 7$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $f$ has a zero between $1$ and $2$.",
     "sol": [
      {
       "w": "$f(1) = -4$ and $f(2) = 11$",
       "r": "Opposite signs.",
       "m": 1
      },
      {
       "w": "$f$ is continuous, so it has a zero there",
       "r": "Intermediate value theorem.",
       "m": 1
      }
     ],
     "ans": "The sign changes, as required"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Without finding it, decide whether the zero is greater or less than $1.5$.",
     "sol": [
      {
       "w": "$f(1.5) = 6.75 + 1.5 - 7 = 1.25$",
       "r": "Test the middle.",
       "m": 1
      },
      {
       "w": "Less than $1.5$",
       "r": "The sign changes between $1$ and $1.5$.",
       "m": 1
      }
     ],
     "ans": "Less than $1.5$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a2-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Symmetry",
   "stem": "$f(x) = x^3 + (k - 4)x^2 + 5x$ is an odd function.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "w": "The $x^2$ coefficient must be $0$",
       "r": "An odd function has no even powers.",
       "m": 1
      },
      {
       "w": "$k = 4$",
       "r": "Solve.",
       "m": 1
      }
     ],
     "ans": "$k = 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$f(2) = 18$. Write down $f(-2)$, and check it by substitution.",
     "sol": [
      {
       "w": "$f(-2) = -18$",
       "r": "$f(-x) = -f(x)$.",
       "m": 1
      },
      {
       "w": "$-8 - 10 = -18$",
       "r": "Substitute $x = -2$ in $x^3 + 5x$.",
       "m": 1
      }
     ],
     "ans": "$-18$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a2-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Turning points",
   "stem": "Let $f(x) = 0.5x^4 - 3x^2 + x + 1$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the coordinates of the two local minima, to 3 significant figures.",
     "sol": [
      {
       "w": "$(-1.81, -5.27)$",
       "r": "Use the minimum command on the left.",
       "m": 1
      },
      {
       "w": "$(1.64, -1.81)$",
       "r": "Use the minimum command on the right.",
       "m": 2
      }
     ],
     "ans": "$(-1.81, -5.27)$ and $(1.64, -1.81)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range of $f$.",
     "sol": [
      {
       "w": "The lower minimum is global",
       "r": "Both ends go up.",
       "m": 1
      },
      {
       "w": "$f(x) \\ge -5.27$",
       "r": "There is no greatest value.",
       "m": 1
      }
     ],
     "ans": "$f(x) \\ge -5.27$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "a2-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "Understand a quartic",
   "stem": "Let $f(x) = x^4 - 13x^2 + 36$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the end behavior and state the $y$-intercept.",
     "sol": [
      {
       "w": "Up at both ends",
       "r": "Even degree, positive coefficient.",
       "m": 1
      },
      {
       "w": "$36$",
       "r": "$f(0)$.",
       "m": 1
      }
     ],
     "ans": "Up at both ends, $36$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Factor $f(x)$ completely.",
     "sol": [
      {
       "w": "$(x^2 - 4)(x^2 - 9)$",
       "r": "A quadratic in $x^2$.",
       "m": 1
      },
      {
       "w": "$(x - 2)(x + 2)$ and $(x - 3)(x + 3)$",
       "r": "Differences of squares.",
       "m": 2
      }
     ],
     "ans": "$(x - 2)(x + 2)(x - 3)(x + 3)$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $f(x) < 0$.",
     "sol": [
      {
       "w": "The zeros are $-3, -2, 2, 3$",
       "r": "Each one is a crossing.",
       "m": 1
      },
      {
       "w": "$f(0) = 36 > 0$, so the sign changes at $\\pm2$ and again at $\\pm3$",
       "r": "Start from the middle.",
       "m": 1
      },
      {
       "w": "$-3 < x < -2$ or $2 < x < 3$",
       "r": "The two intervals below the axis.",
       "m": 1
      }
     ],
     "ans": "$-3 < x < -2$ or $2 < x < 3$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A graph has the same zeros but its $y$-intercept is $-18$. Write its equation.",
     "sol": [
      {
       "w": "$y = a(x^2 - 4)(x^2 - 9)$ with $36a = -18$",
       "r": "Same zeros, new scale.",
       "m": 1
      },
      {
       "w": "$y = -\\tfrac12(x^2 - 4)(x^2 - 9)$",
       "r": "$a = -\\tfrac12$.",
       "m": 1
      }
     ],
     "ans": "$y = -\\tfrac12(x^2 - 4)(x^2 - 9)$"
    }
   ],
   "marks": 10,
   "pages": [
    1,
    4,
    10
   ],
   "calc": false
  },
  {
   "id": "a2-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "From remainder to zeros",
   "stem": "$P(x) = x^3 + ax^2 - 7x + b$. Dividing by $x - 1$ leaves the remainder $-16$, and $x - 3$ is a factor.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "w": "$P(1) = 1 + a - 7 + b = -16$, so $a + b = -10$",
       "r": "Remainder theorem.",
       "m": 1
      },
      {
       "w": "$P(3) = 27 + 9a - 21 + b = 0$, so $9a + b = -6$",
       "r": "Factor theorem.",
       "m": 1
      },
      {
       "w": "$8a = 4$, so $a = \\tfrac12$",
       "r": "Subtract the equations.",
       "m": 1
      },
      {
       "w": "$b = -\\tfrac{21}{2}$",
       "r": "Substitute back.",
       "m": 1
      }
     ],
     "ans": "$a = \\tfrac12$, $b = -\\tfrac{21}{2}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Write $P(x)$ as a product of $x - 3$ and a quadratic.",
     "sol": [
      {
       "w": "$3 \\;|\\; 1, \\; \\tfrac12, \\; -7, \\; -\\tfrac{21}{2}$",
       "r": "Set up the division.",
       "m": 1
      },
      {
       "w": "Bottom row: $1, \\; \\tfrac72, \\; \\tfrac72, \\; 0$",
       "r": "The remainder is $0$, as expected.",
       "m": 1
      },
      {
       "w": "$(x - 3)\\left(x^2 + \\tfrac72 x + \\tfrac72\\right)$",
       "r": "Read the quotient.",
       "m": 1
      }
     ],
     "ans": "$(x - 3)\\left(x^2 + \\tfrac72 x + \\tfrac72\\right)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "How many real zeros does $P$ have? Explain.",
     "sol": [
      {
       "w": "$\\left(\\tfrac72\\right)^2 - 4 \\cdot \\tfrac72 = -\\tfrac74$",
       "r": "Discriminant of the quadratic.",
       "m": 1
      },
      {
       "w": "One, $x = 3$",
       "r": "The quadratic has no real zeros.",
       "m": 1
      }
     ],
     "ans": "One"
    }
   ],
   "marks": 9,
   "pages": [
    5,
    6,
    9
   ],
   "calc": false
  },
  {
   "id": "a2-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "Powers of a complex number",
   "stem": "Let $z = 1 + 2i$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Use Pascal's triangle to expand $z^3$.",
     "sol": [
      {
       "w": "$1 + 3(2i) + 3(2i)^2 + (2i)^3$",
       "r": "Row $1, 3, 3, 1$.",
       "m": 1
      },
      {
       "w": "$1 + 6i - 12 - 8i$",
       "r": "$i^2 = -1$ and $i^3 = -i$.",
       "m": 1
      },
      {
       "w": "$-11 - 2i$",
       "r": "Combine.",
       "m": 1
      }
     ],
     "ans": "$-11 - 2i$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Show that $z$ is a zero of $P(x) = x^3 + x^2 - x + 15$.",
     "sol": [
      {
       "w": "$z^2 = -3 + 4i$",
       "r": "$1 + 4i - 4$.",
       "m": 1
      },
      {
       "w": "$(-11 - 2i) + (-3 + 4i) - (1 + 2i) + 15$",
       "r": "Substitute.",
       "m": 1
      },
      {
       "w": "$0 + 0i = 0$",
       "r": "Both parts cancel.",
       "m": 1
      }
     ],
     "ans": "$P(z) = 0$, as required"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Find the other two zeros of $P$.",
     "sol": [
      {
       "w": "$1 - 2i$",
       "r": "Real coefficients.",
       "m": 1
      },
      {
       "w": "$x^2 - 2x + 5$ is a factor, and $P(x) = (x^2 - 2x + 5)(x + 3)$",
       "r": "Sum $2$, product $5$.",
       "m": 1
      },
      {
       "w": "$x = -3$",
       "r": "The last factor.",
       "m": 1
      }
     ],
     "ans": "$1 - 2i$ and $-3$"
    }
   ],
   "marks": 9,
   "pages": [
    3,
    8,
    9
   ],
   "calc": false
  },
  {
   "id": "a2-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A water tank",
   "stem": "The depth of water in a tank is modeled by $d(t) = 0.02t^3 - 0.36t^2 + 1.4t + 3$ meters for $0 \\le t \\le 14$, where $t$ is in hours.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the greatest depth in the first $6$ hours, to 3 significant figures.",
     "sol": [
      {
       "w": "Use the maximum command near $t = 2.5$",
       "r": "Set the window to $0 \\le t \\le 14$.",
       "m": 1
      },
      {
       "w": "$4.56$ m",
       "r": "Read the $y$-value.",
       "m": 1
      }
     ],
     "ans": "$4.56$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the least depth, and when it happens.",
     "sol": [
      {
       "w": "$t = 9.56$ h",
       "r": "Use the minimum command.",
       "m": 1
      },
      {
       "w": "$0.957$ m",
       "r": "It is lower than both endpoints.",
       "m": 1
      }
     ],
     "ans": "$0.957$ m, at $t = 9.56$ h"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Show that the depth is exactly $2$ m at some time between $t = 6$ and $t = 9$, then find that time.",
     "sol": [
      {
       "w": "$d(6) = 2.76$ and $d(9) = 1.02$",
       "r": "$2$ is between these values.",
       "m": 1
      },
      {
       "w": "$d$ is continuous, so $d(t) = 2$ in this interval",
       "r": "Intermediate value theorem.",
       "m": 1
      },
      {
       "w": "$t = 7.03$ h",
       "r": "Use the intersection command.",
       "m": 1
      }
     ],
     "ans": "$t = 7.03$ h"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A pump adds water, so the new depth is $d(t) + 0.1t + 0.5$. Write this as one polynomial.",
     "sol": [
      {
       "w": "$0.02t^3 - 0.36t^2 + (1.4 + 0.1)t + (3 + 0.5)$",
       "r": "Combine like terms.",
       "m": 1
      },
      {
       "w": "$0.02t^3 - 0.36t^2 + 1.5t + 3.5$",
       "r": "Simplify.",
       "m": 1
      }
     ],
     "ans": "$0.02t^3 - 0.36t^2 + 1.5t + 3.5$"
    }
   ],
   "marks": 9,
   "pages": [
    2,
    11,
    13
   ],
   "calc": true
  }
 ]
};
