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
       "ok": false,
       "y": "Missed that dividing by the variable gives the exponent $-1$."
      },
      {
       "t": "$\\tfrac12 x^4 - \\sqrt3\\,x + 7$",
       "fb": "The exponents are whole numbers. Coefficients can be any real numbers.",
       "ok": true
      },
      {
       "t": "$5\\sqrt{x} - 2$",
       "fb": "$\\sqrt{x} = x^{1/2}$ has a fractional exponent.",
       "ok": false,
       "y": "Did not see that a square root is the exponent $\\tfrac12$."
      },
      {
       "t": "$3^x + x^2$",
       "fb": "The variable is in an exponent.",
       "ok": false,
       "y": "Read a power with $x$ upstairs as a power of $x$."
      }
     ],
     "sol": [
      {
       "p": "A polynomial only allows the exponents $0$, $1$, $2$ and so on. Check the exponents in each option."
      },
      {
       "w": "$\\tfrac12 x^4 - \\sqrt3\\,x^1 + 7x^0$",
       "r": "Write the exponent of every term. They are $4$, $1$ and $0$.",
       "rules": [
        [
         "Power of one",
         "$a^1 = a$",
         "$x = x^1$"
        ]
       ],
       "y": "An exponent counts the factors of the base, so $a^1$ is just one factor of $a$."
      },
      {
       "w": "Every exponent is $0, 1, 2, \\ldots$",
       "r": "The numbers $\\tfrac12$ and $\\sqrt3$ are only coefficients, so this is a polynomial.",
       "rules": [
        [
         "Polynomial",
         "every exponent on a variable is a whole number $0$, $1$, $2$, and so on",
         "the exponents are $4$, $1$ and $0$"
        ]
       ],
       "y": "A whole number exponent only asks you to multiply the variable by itself, never to divide by it or take a root."
      },
      {
       "k": "Every input, including $0$ and negative numbers, can be put into it, as for any polynomial."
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
       "ok": false,
       "y": "Ignored the minus sign in front of the leading term."
      },
      {
       "t": "As $x \\to \\infty$, $f(x) \\to -\\infty$. As $x \\to -\\infty$, $f(x) \\to \\infty$",
       "fb": "The degree is odd and the leading coefficient is negative.",
       "ok": true
      },
      {
       "t": "As $x \\to \\pm\\infty$, $f(x) \\to -\\infty$",
       "fb": "Both ends match only when the degree is even.",
       "ok": false,
       "y": "Treated the odd degree as if it were even."
      },
      {
       "t": "As $x \\to \\pm\\infty$, $f(x) \\to \\infty$",
       "fb": "The degree is $5$, not $4$.",
       "ok": false,
       "y": "Took the exponent from the second term instead of the first."
      }
     ],
     "sol": [
      {
       "p": "Far from $0$ only the leading term matters. Find its degree and its sign."
      },
      {
       "f": "[[plot -3 6 -400 900 | fn -2x^5+9x^4-1]]",
       "c": "The graph falls on the right and rises on the left."
      },
      {
       "w": "$-2x^5$ controls both ends",
       "r": "Far from $0$, the highest power is much larger than the other terms.",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         "it is $-2x^5$"
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
      },
      {
       "w": "$x \\to \\infty$: $\\; x^5 \\to \\infty$, so $-2x^5 \\to -\\infty$",
       "r": "Check the right end. The negative coefficient changes the sign."
      },
      {
       "w": "$x \\to -\\infty$: $\\; x^5 \\to -\\infty$, so $-2x^5 \\to \\infty$",
       "r": "Check the left end. An odd power of a negative number is negative.",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "the exponent $5$ is odd"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "k": "Test two inputs far out: $f(10) = -110\\,001$ and $f(-10) = 289\\,999$."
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
       "ok": false,
       "y": "Squared the $x$ but not the $2$."
      },
      {
       "t": "Degree $3$, leading coefficient $4$",
       "fb": "The first factor contributes $-x$.",
       "ok": false,
       "y": "Lost the minus sign on the $x$ in $3 - x$."
      },
      {
       "t": "Degree $2$, leading coefficient $4$",
       "fb": "The first factor adds one more $x$.",
       "ok": false,
       "y": "Counted the degree of the squared bracket only."
      }
     ],
     "sol": [
      {
       "p": "Only the leading term of each factor is needed. Multiply those."
      },
      {
       "f": "[[plot -3 4 -30 30 | fn (3-x)(2x+1)^2 | pt 3,0 ne 3 | pt -0.5,0 s −½]]",
       "c": "The shape matches a cubic with a negative leading coefficient."
      },
      {
       "w": "$(3 - x)$ has leading term $-x$, and $(2x + 1)^2$ has leading term $(2x)^2 = 4x^2$",
       "r": "Find the leading term of each factor.",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$(2x)^2 = 2^2 x^2$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "w": "$(-x)(4x^2) = -4x^3$",
       "r": "Multiply them. The other products have lower powers.",
       "rules": [
        [
         "Degree of a product",
         "degrees add: $x^m \\cdot x^n = x^{m+n}$",
         "$1 + 2 = 3$"
        ]
       ],
       "y": "The highest power of the product comes from multiplying the highest power of each factor."
      },
      {
       "w": "Degree $3$, leading coefficient $-4$",
       "r": "Read the exponent and the coefficient.",
       "rules": [
        [
         "Leading coefficient",
         "in standard form, the number in front of the first term, with its sign",
         "the first term is $-4x^3$"
        ]
       ],
       "y": "The first term is the one with the greatest degree, however the terms were first written."
      },
      {
       "k": "For a large input such as $x = 100$, $g(x)$ is close to $-4$ million, which matches $-4x^3$."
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
       "ok": false,
       "y": "Confused \"goes up at both ends\" with \"stays above the axis\"."
      },
      {
       "t": "The degree is $2$",
       "fb": "Degree $4$, $6$ and so on can also go up at both ends.",
       "ok": false,
       "y": "Thought that only a parabola has two matching ends."
      },
      {
       "t": "The constant term is positive",
       "fb": "The constant term gives only the $y$-intercept.",
       "ok": false,
       "y": "Linked the constant term with the ends, but it only moves the graph up or down."
      }
     ],
     "sol": [
      {
       "p": "Both ends doing the same thing tells you about the degree, and \"up\" tells you about the sign."
      },
      {
       "f": "[[plot -4 4 -6 10 | fn 0.4x^4-3x^2+0.5x+1]]",
       "c": "An example. Both ends go up, but part of the graph is below the x-axis."
      },
      {
       "w": "Both ends go the same way, so the degree is even",
       "r": "Even powers are positive for positive and negative $x$. Compare $y = x^2$ and $y = x^4$.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "the two ends match"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "Both ends go up, so the leading coefficient is positive",
       "r": "A negative coefficient would turn both ends down."
      },
      {
       "k": "The graph of $y = x^2 - 100$ fits the description, yet it dips far below the axis and has a negative constant."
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
         "p": "The terms are out of order. Put the highest power first."
        },
        {
         "w": "$f(x) = -3x^4 + x^2 + 4x - 8$",
         "r": "Write the terms in order, from the highest power to the lowest.",
         "m": "M1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           "the powers are $4$, $2$, $1$, $0$"
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "w": "Degree $4$, leading coefficient $-3$",
         "r": "Read the exponent and the coefficient of the first term.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficient",
           "in standard form, the number in front of the first term, with its sign",
           "the first term is $-3x^4$"
          ]
         ],
         "y": "The first term is the one with the greatest degree, however the terms were first written."
        },
        {
         "k": "No term in the original order has a higher exponent than the $4$ in $-3x^4$."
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
         "p": "Use only the leading term from part (a)."
        },
        {
         "w": "The degree, $4$, is even, so both ends go the same way",
         "r": "The leading term $-3x^4$ controls the ends.",
         "m": "R1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "even degree"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "$f(x) \\to -\\infty$ as $x \\to \\infty$ and as $x \\to -\\infty$",
         "r": "$x^4$ is positive at both ends, and the coefficient $-3$ makes it negative.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 3 -25 5 | fn -3x^4+x^2+4x-8]]",
         "c": ""
        },
        {
         "k": "At $x = 10$ and at $x = -10$ the value of $f$ is close to $-30\\,000$."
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
         "p": "Expanding is not needed. The highest power comes from the highest power in each factor."
        },
        {
         "w": "$(-2) \\cdot x \\cdot x^2$",
         "r": "Multiply the constant by the leading term of each factor. $(x + 4)^2$ has leading term $x^2$.",
         "m": "M1"
        },
        {
         "w": "$-2x^3$, so the degree is $3$",
         "r": "Add the exponents: $1 + 2 = 3$.",
         "m": "A1",
         "rules": [
          [
           "Degree of a product",
           "degrees add: $x^m \\cdot x^n = x^{m+n}$",
           "$x^1 \\cdot x^2 = x^3$"
          ]
         ],
         "y": "The highest power of the product comes from multiplying the highest power of each factor."
        },
        {
         "k": "The factors $(x - 1)$ and $(x + 4)^2$ count for one and two copies of $x$."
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
         "p": "The graph crosses the vertical axis where the input is $0$."
        },
        {
         "w": "$g(0) = -2(0 - 1)(0 + 4)^2 = -2(-1)(16) = 32$",
         "r": "Substitute $x = 0$ into every factor.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "the $y$-intercept is $g(0)$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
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
         "p": "The leading term from part (a) decides both ends."
        },
        {
         "w": "$x \\to \\infty$: $\\; -2x^3 \\to -\\infty$",
         "r": "Use the leading term. The coefficient is negative, so the right end goes down.",
         "m": "A1",
         "rules": [
          [
           "Leading term",
           "for large $|x|$, a polynomial behaves like its leading term",
           "it is $-2x^3$"
          ]
         ],
         "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
        },
        {
         "w": "$x \\to -\\infty$: $\\; -2x^3 \\to \\infty$",
         "r": "The degree is odd, so the left end goes the opposite way.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "odd degree"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "f": "[[plot -6 3 -70 60 | fn -2(x-1)(x+4)^2 | pt 0,32 ne (0, 32) | pt -4,0 s −4 | pt 1,0 ne 1]]",
         "c": ""
        },
        {
         "k": "The sketch passes through $(0, 32)$ and ends low on the right, as found."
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
         "p": "Both ends go down only when the degree is even and the leading coefficient is negative."
        },
        {
         "w": "Leading term $(k - 3)x^4$, with $k - 3 < 0$",
         "r": "The degree is even. Both ends go down when the leading coefficient is negative.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "even degree, both ends the same"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "$k < 3$",
         "r": "Add $3$ to both sides.",
         "m": "A1",
         "rules": [
          [
           "Adding to both sides",
           "if $a < b$, then $a + c < b + c$, and the same for subtracting",
           "$3$ is added to $k - 3 < 0$"
          ]
         ],
         "y": "Both sides move the same distance along the number line, so their order stays."
        },
        {
         "k": "With $k = 0$ the leading term is $-3x^4$, which falls at both ends."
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
         "p": "Put $k = 3$ into every coefficient and see which terms survive."
        },
        {
         "w": "$h(x) = (3 - 3)x^4 + (3^2 - 9)x^3 + 5x - 1$",
         "r": "Substitute $k = 3$ into every coefficient.",
         "m": "M1"
        },
        {
         "w": "$h(x) = 5x - 1$, so the degree is $1$",
         "r": "Both brackets are $0$, so the highest power left is $x^1$.",
         "m": "A1",
         "rules": [
          [
           "Degree of a polynomial",
           "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
           "the greatest remaining exponent is $1$"
          ]
         ],
         "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
        },
        {
         "k": "The graph of $5x - 1$ is a straight line, which is degree $1$."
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
         "p": "A missing term has coefficient $0$. Then keep the degree at $4$."
        },
        {
         "w": "$k^2 - 9 = 0$, so $k = \\pm 3$",
         "r": "There is no $x^3$ term when its coefficient is $0$.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$k^2 = 9$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$k = -3$",
         "r": "Reject $k = 3$, because $k - 3 = 0$ would remove the $x^4$ term too.",
         "m": "A1"
        },
        {
         "w": "$h(x) = -6x^4 + 5x - 1$, so $h(x) \\to -\\infty$ at both ends",
         "r": "Substitute $k = -3$. The degree is even and the leading coefficient is negative.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "even degree with coefficient $-6$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "f": "[[plot -4 4 -40 12 | fn -6*x^4+5*x-1 | step 1 10]]",
         "c": "The graph for $k = -3$ goes down at both ends."
        },
        {
         "k": "With $k = -3$ the two brackets are $-6$ and $0$, so only the $x^3$ term disappears."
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
       "ok": false,
       "y": "Gave the degree of the answer instead of the number of products."
      },
      {
       "t": "$6$",
       "fb": "The numbers of terms are multiplied, not added.",
       "ok": false,
       "y": "Added the numbers of terms instead of multiplying them."
      },
      {
       "t": "$3$",
       "fb": "Every term must multiply every term, not only its partner.",
       "ok": false,
       "y": "Multiplied only matching terms, first with first."
      },
      {
       "t": "$9$",
       "fb": "Each of the three terms multiplies each of the other three.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Every term of the first bracket meets every term of the second. A grid shows this."
      },
      {
       "f": "[[area x³ x −4 | x² −2x 3 | x⁵ x³ −4x² ; −2x⁴ −2x² 8x ; 3x³ 3x −12]]",
       "c": "There are 3 × 3 = 9 products."
      },
      {
       "w": "$x^2(x^3 + x - 4) - 2x(x^3 + x - 4) + 3(x^3 + x - 4)$",
       "r": "Each term of the first bracket multiplies the whole second bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the second bracket is multiplied three times"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$3 \\times 3 = 9$ products",
       "r": "There are $3$ brackets with $3$ products in each.",
       "rules": [
        [
         "Multiplication principle",
         "$a$ ways, then $b$ ways, gives $a \\times b$ ways",
         "$3$ choices from one bracket and $3$ from the other"
        ]
       ],
       "y": "Each of the $a$ first choices can be followed by all $b$ second choices."
      },
      {
       "k": "The grid has three rows and three columns, one cell for each product."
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
       "ok": false,
       "y": "Added the exponents as if the terms had been multiplied."
      },
      {
       "t": "$-3x^3 + 3x - 1$",
       "fb": "All three signs in the second bracket change.",
       "ok": true
      },
      {
       "t": "$-3x^3 - 7x + 1$",
       "fb": "Only the first sign was changed.",
       "ok": false,
       "y": "Changed only the sign of the first term inside the bracket."
      },
      {
       "t": "$-3x^3 + 3x + 1$",
       "fb": "The $+1$ is subtracted too.",
       "ok": false,
       "y": "Left the sign of the last term unchanged."
      }
     ],
     "sol": [
      {
       "p": "The minus sign belongs to the whole second bracket. Remove the brackets first."
      },
      {
       "w": "$x^3 - 2x - 4x^3 + 5x - 1$",
       "r": "The minus sign changes the sign of every term in the second bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "multiply the second bracket by $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(1 - 4)x^3 + (-2 + 5)x - 1 = -3x^3 + 3x - 1$",
       "r": "Combine like terms.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$x^3$ with $x^3$ and $x$ with $x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 1$ the brackets are $-1$ and $0$, and $-3 + 3 - 1$ is also $-1$."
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
       "ok": false,
       "y": "Thought that the leading terms could cancel in a product."
      },
      {
       "t": "$7$",
       "fb": "The leading terms multiply, so their exponents add.",
       "ok": true
      },
      {
       "t": "$4$",
       "fb": "This is the degree of $P + Q$.",
       "ok": false,
       "y": "Took the larger degree, which is the rule for a sum."
      },
      {
       "t": "$12$",
       "fb": "Exponents add when you multiply powers.",
       "ok": false,
       "y": "Multiplied the degrees instead of adding them."
      }
     ],
     "sol": [
      {
       "p": "The highest power of the product comes from the two leading terms."
      },
      {
       "w": "$P(x) = ax^3 + \\cdots$ and $Q(x) = bx^4 + \\cdots$",
       "r": "Let $a$ and $b$ be the two leading coefficients, neither of them $0$."
      },
      {
       "w": "$ax^3 \\cdot bx^4 = abx^7$",
       "r": "Exponents add when you multiply. No other product has a power this high.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$x^3 \\cdot x^4 = x^{3 + 4}$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "A small case agrees: $x^3$ times $x^4$ is seven factors of $x$."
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
       "ok": false,
       "y": "Made a sign error when solving $k + 2 = 0$."
      },
      {
       "t": "$\\tfrac52$",
       "fb": "This removes the $x$ term, $(2k - 5)x$.",
       "ok": false,
       "y": "Set the coefficient of $x$ to zero instead."
      },
      {
       "t": "$-2$",
       "fb": "The $x^2$ terms are $kx^2 + 2x^2$, so $k + 2 = 0$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The factor $2$ also makes an $x^2$ term.",
       "ok": false,
       "y": "Counted only the product $x \\cdot kx$."
      }
     ],
     "sol": [
      {
       "p": "You do not need the whole expansion. Collect only the products that give $x^2$."
      },
      {
       "f": "[[area x² kx −5 | x 2 | x³ kx² −5x ; 2x² 2kx −10]]",
       "c": "The x² parts are kx² and 2x²."
      },
      {
       "w": "$x \\cdot kx = kx^2$ and $2 \\cdot x^2 = 2x^2$",
       "r": "Find only the products that make $x^2$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of $x + 2$ times the trinomial"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(k + 2)x^2$",
       "r": "Combine them.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$p = k$, $q = 2$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$k + 2 = 0$, so $k = -2$",
       "r": "There is no $x^2$ term when its coefficient is $0$."
      },
      {
       "k": "With $k = -2$ the full product is $x^3 - 9x - 10$, with no square term."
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
         "p": "Multiply the trinomial by $x$, then by $-3$, and combine."
        },
        {
         "f": "[[area x² 4x −2 | x −3 | x³ 4x² −2x ; −3x² −12x 6]]",
         "c": "Multiply each term across the top by each term down the side."
        },
        {
         "w": "$x(x^2 + 4x - 2) - 3(x^2 + 4x - 2)$",
         "r": "Multiply the second bracket by each term of the first.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the trinomial is shared by $x$ and $-3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= x^3 + 4x^2 - 2x - 3x^2 - 12x + 6$",
         "r": "Write all $6$ products. Watch the sign: $-3 \\times (-2) = 6$.",
         "m": "A1"
        },
        {
         "w": "$= x^3 + x^2 - 14x + 6$",
         "r": "Combine $4x^2 - 3x^2$ and $-2x - 12x$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4x^2$ with $-3x^2$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 3$ the factor $x - 3$ is $0$, and $27 + 9 - 42 + 6 = 0$."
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
         "p": "Subtracting a polynomial means subtracting every one of its terms."
        },
        {
         "w": "$2x^4 - x^2 + 6 - x^4 - 3x^3 + x^2$",
         "r": "Change the sign of every term in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the factor is $-1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= x^4 - 3x^3 + 6$",
         "r": "Combine $2x^4 - x^4$. The $x^2$ terms cancel.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$-x^2 + x^2 = 0$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "Adding the second bracket back to the answer returns $2x^4 - x^2 + 6$."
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
         "p": "Three terms times three terms gives nine products. Keep them in order."
        },
        {
         "f": "[[area x² 2x −1 | 2x² −x 3 | 2x⁴ 4x³ −2x² ; −x³ −2x² x ; 3x² 6x −3]]",
         "c": "Multiply each term across the top by each term down the side."
        },
        {
         "w": "$(2x^2 - x + 3)(x^2 + 2x - 1)$",
         "r": "Write the product, then multiply the second bracket by each term of the first.",
         "m": "M1"
        },
        {
         "w": "$= 2x^4 + 4x^3 - 2x^2 - x^3 - 2x^2 + x + 3x^2 + 6x - 3$",
         "r": "Write all $9$ products.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each of three terms times the whole second bracket"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$= 2x^4 + 3x^3 - x^2 + 7x - 3$",
         "r": "Combine like terms: $4 - 1 = 3$, $\\; -2 - 2 + 3 = -1$ and $1 + 6 = 7$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "collect each power"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 1$ the factors are $4$ and $2$, and the answer gives $8$."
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
         "p": "Square $Q$ first, then subtract every term of $P$."
        },
        {
         "w": "$[Q(x)]^2 = (x^2 + 2x - 1)(x^2 + 2x - 1)$",
         "r": "To square $Q$, multiply it by itself.",
         "m": "M1"
        },
        {
         "w": "$= x^4 + 4x^3 + 2x^2 - 4x + 1$",
         "r": "Write the nine products and combine like terms.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term of one copy times the other copy"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x^4 + 4x^3 + 2x^2 - 4x + 1 - 2x^2 + x - 3 = x^4 + 4x^3 - 3x - 2$",
         "r": "Subtract every term of $P$, then combine.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$2x^2 - 2x^2 = 0$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 1$, $Q = 2$ and $P = 4$, so both sides give $0$."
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
     "stem": "Squares of side $x$ cm are cut from the corners of a $30$ cm by $20$ cm card. The sides are folded up to make an open box.\n\n[[geo auto 290 210 | poly 4,0 26,0 26,4 30,4 30,16 26,16 26,20 4,20 4,16 0,16 0,4 4,4 | dash 4,4 26,4 | dash 26,4 26,16 | dash 26,16 4,16 | dash 4,16 4,4 | dash 0,0 4,0 | dash 0,0 0,4 | dash 26,20 30,20 | dash 30,20 30,16 | dash 26,0 30,0 | dash 30,0 30,4 | dash 0,20 4,20 | dash 0,20 0,16 | side 30,-2.4 0,-2.4 30 cm | dim 0,-2.4 30,-2.4 | side 32.4,20 32.4,0 20 cm | dim 32.4,0 32.4,20 | side 0,16 0,20 x]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the volume $V(x)$ in standard form.",
       "sol": [
        {
         "p": "Find the length, width and height of the folded box in terms of $x$."
        },
        {
         "f": "[[solid box 9 5 2 | w 30 − 2x | d 20 − 2x | h x]]",
         "c": "After folding, each side of the sheet is shorter by two corner squares."
        },
        {
         "w": "$V = x(30 - 2x)(20 - 2x)$",
         "r": "A square is cut from both ends of each side, so each length loses $2x$. The height is $x$.",
         "m": "M1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "the sides are $30 - 2x$ and $20 - 2x$, the height $x$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$(30 - 2x)(20 - 2x) = 600 - 100x + 4x^2$",
         "r": "Expand the area of the base.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products, two of them alike"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$V(x) = 4x^3 - 100x^2 + 600x$",
         "r": "Multiply by $x$, and write the powers in order.",
         "m": "A1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           "greatest power first"
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "k": "At $x = 5$ the box is $20$ by $10$ by $5$, which is $1000$, and the polynomial agrees."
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
         "p": "Start with the whole card and take away what is cut off."
        },
        {
         "w": "$30 \\times 20 - 4x^2$",
         "r": "Subtract the four squares from the area of the card.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "the card is $30$ by $20$, each corner $x$ by $x$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$600 - 4x^2$",
         "r": "Multiply.",
         "m": "A1"
        },
        {
         "k": "With $x = 0$ nothing is cut, and the whole $600$ cm² remains."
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
         "p": "A real box needs every length to be positive."
        },
        {
         "w": "$x > 0$, $\\; 30 - 2x > 0$ and $20 - 2x > 0$",
         "r": "Every length of the box must be positive.",
         "m": "M1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the inputs that give a box"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$x < 15$ and $x < 10$, so $0 < x < 10$",
         "r": "All conditions must be true, so the smaller limit is the one that counts.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "$x > 0$ and $x < 10$"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "f": "[[plot 0 12 0 1200 | fn x(30-2x)(20-2x) ; 0 10 | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        },
        {
         "k": "At $x = 10$ the width $20 - 2x$ becomes $0$, so the box has no volume there."
        }
       ],
       "ans": "$0 < x < 10$"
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
       "ok": false,
       "y": "Copied the second number inward instead of adding the two above."
      },
      {
       "t": "$1, 3, 3, 1$",
       "fb": "These are for $(a + b)^3$.",
       "ok": false,
       "y": "Used the row for the power $3$, forgetting that rows are counted from $0$."
      },
      {
       "t": "$1, 4, 6, 4, 1$",
       "fb": "The second number matches the power, and there are $5$ terms.",
       "ok": true
      },
      {
       "t": "$1, 5, 10, 10, 5, 1$",
       "fb": "These are for $(a + b)^5$.",
       "ok": false,
       "y": "Went one row too far."
      }
     ],
     "sol": [
      {
       "p": "Each row is built from the one above. The power $4$ needs the row whose second number is $4$."
      },
      {
       "f": "[[geo auto 260 170 | name 0,0 1 | name -0.8,-1 1 | name 0.8,-1 1 | name -1.6,-2 1 | name 0,-2 2 | name 1.6,-2 1 | name -2.4,-3 1 | name -0.8,-3 3 | name 0.8,-3 3 | name 2.4,-3 1 | name -3.2,-4 1 | name -1.6,-4 4 | name 0,-4 6 | name 1.6,-4 4 | name 3.2,-4 1 | name -4,-5 1 | name -2.4,-5 5 | name -0.8,-5 10 | name 0.8,-5 10 | name 2.4,-5 5 | name 4,-5 1 | plain -3.9,-4.42 3.9,-4.42 3.9,-3.55 -3.9,-3.55]]",
       "c": "Each number is the sum of the two above it. The outlined row belongs to the power 4."
      },
      {
       "w": "Power $3$: $1, 3, 3, 1$",
       "r": "Start from a row you know."
      },
      {
       "w": "$1, \\; 1 + 3, \\; 3 + 3, \\; 3 + 1, \\; 1$",
       "r": "Each number is the sum of the two above it.",
       "rules": [
        [
         "Pascal's triangle",
         "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
         "row $3$ builds row $4$"
        ]
       ],
       "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
      },
      {
       "w": "$1, 4, 6, 4, 1$",
       "r": "There are $5$ terms in $(a + b)^4$, and the second number is $4$.",
       "rules": [
        [
         "Binomial pattern",
         "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
         "$n = 4$ gives $5$ terms"
        ]
       ],
       "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
      },
      {
       "k": "The row adds to $16$, which is $(1 + 1)^4$."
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
       "ok": false,
       "y": "Did not raise the $2$ to the power."
      },
      {
       "t": "$32x^3$",
       "fb": "$4(2x)^3(1) = 4 \\cdot 8x^3$.",
       "ok": true
      },
      {
       "t": "$64x^3$",
       "fb": "$(2x)^3 = 8x^3$. The fourth power of $2$ belongs to the $x^4$ term.",
       "ok": false,
       "y": "Raised $2$ to the fourth power in a cubic term."
      },
      {
       "t": "$4x^3$",
       "fb": "The coefficient $2$ was left out.",
       "ok": false,
       "y": "Forgot the $2$ altogether."
      }
     ],
     "sol": [
      {
       "p": "The $x^3$ term is the second one. Use its coefficient, and raise all of $2x$ to the power."
      },
      {
       "f": "[[geo auto 260 170 | name 0,4 1 | name -1,3 1 | name 1,3 1 | name -2,2 1 | name 0,2 2 | name 2,2 1 | name -3,1 1 | name -1,1 3 | name 1,1 3 | name 3,1 1 | name -4,0 1 | poly -2.5,-0.4 -1.5,-0.4 -1.5,0.4 -2.5,0.4 | name -2,0 4 | name 0,0 6 | name 2,0 4 | name 4,0 1]]",
       "c": "The second entry of row $4$ goes with $x^3$."
      },
      {
       "w": "Power $4$: $1, 4, 6, 4, 1$",
       "r": "The $x^3$ term is the second term, so its coefficient is $4$.",
       "rules": [
        [
         "Pascal's triangle",
         "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
         "the row for the power $4$"
        ]
       ],
       "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
      },
      {
       "w": "$4 \\cdot (2x)^3 \\cdot 1^1$",
       "r": "The power applies to the whole of $2x$.",
       "rules": [
        [
         "Binomial pattern",
         "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
         "$a = 2x$, $b = 1$"
        ]
       ],
       "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
      },
      {
       "w": "$= 4 \\cdot 8x^3 = 32x^3$",
       "r": "Use $2^3 = 8$.",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$(2x)^3 = 2^3 x^3$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "k": "Squaring $(2x + 1)^2 = 4x^2 + 4x + 1$ gives $16x^3 + 16x^3$ as its cube terms."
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
       "ok": false,
       "y": "Gave the minus sign only to the final term."
      },
      {
       "t": "They alternate, starting with $+$",
       "fb": "Odd powers of $-3$ are negative and even powers are positive.",
       "ok": true
      },
      {
       "t": "They alternate, starting with $-$",
       "fb": "The first term, $x^5$, has no factor of $-3$.",
       "ok": false,
       "y": "Started the pattern with the power $1$ of $-3$ instead of the power $0$."
      },
      {
       "t": "They are all negative",
       "fb": "Even powers of $-3$ are positive.",
       "ok": false,
       "y": "Thought that one minus sign makes every term negative."
      }
     ],
     "sol": [
      {
       "p": "Treat the minus sign as part of the second number, then watch its powers."
      },
      {
       "w": "$(x - 3)^5 = \\big(x + (-3)\\big)^5$",
       "r": "Write it as a sum, so $b = -3$."
      },
      {
       "w": "$x^5 + 5x^4(-3) + 10x^3(-3)^2 + 10x^2(-3)^3 + \\cdots$",
       "r": "Powers of $-3$ go up one at a time.",
       "rules": [
        [
         "Binomial pattern",
         "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
         "$a = x$, $b = -3$"
        ]
       ],
       "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
      },
      {
       "w": "$x^5 - 15x^4 + 90x^3 - 270x^2 + \\cdots$",
       "r": "Odd powers of $-3$ are negative and even powers are positive.",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "the powers $1$ and $3$ give minus signs"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "k": "At $x = 0$ the value is $(-3)^5 = -243$, so the last term is negative, as the pattern says."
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
       "ok": false,
       "y": "Substituted a value that makes the bracket zero."
      },
      {
       "t": "$729$",
       "fb": "This is the leading coefficient, $3^6$.",
       "ok": false,
       "y": "Gave the coefficient of $x^6$ only."
      },
      {
       "t": "$64$",
       "fb": "Substitute $x = 1$: $(3 - 1)^6 = 2^6$.",
       "ok": true
      },
      {
       "t": "$4096$",
       "fb": "This is $(3 + 1)^6$, which ignores the signs.",
       "ok": false,
       "y": "Added $3$ and $1$, losing the minus sign."
      }
     ],
     "sol": [
      {
       "p": "The sum of the coefficients is the value at $x = 1$. No expanding is needed."
      },
      {
       "w": "Put $x = 1$ into the expansion",
       "r": "Every power of $1$ is $1$, so only the coefficients are left.",
       "rules": [
        [
         "Sum of the coefficients",
         "substitute $x = 1$ into the polynomial",
         "the expansion of $(3x - 1)^6$"
        ]
       ],
       "y": "Every power of $1$ is $1$, so only the coefficients are left to add."
      },
      {
       "w": "$(3 \\cdot 1 - 1)^6 = 2^6 = 64$",
       "r": "Substitute $x = 1$ into the left side."
      },
      {
       "k": "For the smaller power $(3x - 1)^2 = 9x^2 - 6x + 1$, the sum $4$ is $2^2$."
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
         "p": "Take the coefficients from the row for the power $4$, with $x$ falling and $2$ rising."
        },
        {
         "f": "[[geo auto 260 170 | name 0,0 1 | name -0.8,-1 1 | name 0.8,-1 1 | name -1.6,-2 1 | name 0,-2 2 | name 1.6,-2 1 | name -2.4,-3 1 | name -0.8,-3 3 | name 0.8,-3 3 | name 2.4,-3 1 | name -3.2,-4 1 | name -1.6,-4 4 | name 0,-4 6 | name 1.6,-4 4 | name 3.2,-4 1 | plain -3.9,-4.42 3.9,-4.42 3.9,-3.55 -3.9,-3.55]]",
         "c": "The outlined row gives the coefficients for the power 4."
        },
        {
         "w": "Power $4$: $1, 4, 6, 4, 1$",
         "r": "Write the row of Pascal's triangle.",
         "m": "M1",
         "rules": [
          [
           "Pascal's triangle",
           "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
           "row $4$"
          ]
         ],
         "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
        },
        {
         "w": "$x^4 + 4x^3(2) + 6x^2(2)^2 + 4x(2)^3 + 2^4$",
         "r": "Powers of $x$ go down as powers of $2$ go up.",
         "m": "A1",
         "rules": [
          [
           "Binomial pattern",
           "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
        },
        {
         "w": "$x^4 + 8x^3 + 24x^2 + 32x + 16$",
         "r": "Work out each coefficient, such as $6 \\times 4 = 24$.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ the answer adds to $81$, which is $3^4$."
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
         "p": "Use the row for the power $5$, and keep the sign with $x$."
        },
        {
         "f": "[[geo auto 260 170 | name 0,0 1 | name -0.8,-1 1 | name 0.8,-1 1 | name -1.6,-2 1 | name 0,-2 2 | name 1.6,-2 1 | name -2.4,-3 1 | name -0.8,-3 3 | name 0.8,-3 3 | name 2.4,-3 1 | name -3.2,-4 1 | name -1.6,-4 4 | name 0,-4 6 | name 1.6,-4 4 | name 3.2,-4 1 | name -4,-5 1 | name -2.4,-5 5 | name -0.8,-5 10 | name 0.8,-5 10 | name 2.4,-5 5 | name 4,-5 1 | plain -4.7,-5.42 4.7,-5.42 4.7,-4.55 -4.7,-4.55]]",
         "c": "The outlined row gives the coefficients for the power 5."
        },
        {
         "w": "Power $5$: $1, 5, 10, 10, 5, 1$",
         "r": "Write the row of Pascal's triangle, with $a = 1$ and $b = -x$.",
         "m": "M1",
         "rules": [
          [
           "Pascal's triangle",
           "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
           "row $5$"
          ]
         ],
         "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
        },
        {
         "w": "$1 + 5(-x) + 10(-x)^2 + 10(-x)^3 + 5(-x)^4 + (-x)^5$",
         "r": "Every power of $1$ is $1$, so only the powers of $-x$ appear.",
         "m": "A1",
         "rules": [
          [
           "Binomial pattern",
           "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
           "$a = 1$, $b = -x$"
          ]
         ],
         "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
        },
        {
         "w": "$1 - 5x + 10x^2 - 10x^3 + 5x^4 - x^5$",
         "r": "Odd powers of $-x$ are negative.",
         "m": "A1",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           "the powers $1$, $3$ and $5$"
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "k": "At $x = 1$ the bracket is $0$, and $1 - 5 + 10 - 10 + 5 - 1 = 0$."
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
         "p": "Use the row for a cube, with the whole of $3x$ as the first number."
        },
        {
         "f": "[[geo auto 260 170 | name 0,0 1 | name -0.8,-1 1 | name 0.8,-1 1 | name -1.6,-2 1 | name 0,-2 2 | name 1.6,-2 1 | name -2.4,-3 1 | name -0.8,-3 3 | name 0.8,-3 3 | name 2.4,-3 1 | name -3.2,-4 1 | name -1.6,-4 4 | name 0,-4 6 | name 1.6,-4 4 | name 3.2,-4 1 | plain -3.1,-3.42 3.1,-3.42 3.1,-2.55 -3.1,-2.55]]",
         "c": "The outlined row gives the coefficients for the power 3."
        },
        {
         "w": "$(3x)^3 + 3(3x)^2(-2) + 3(3x)(-2)^2 + (-2)^3$",
         "r": "Use the row $1, 3, 3, 1$ with $a = 3x$ and $b = -2$.",
         "m": "M1",
         "rules": [
          [
           "Cube of a binomial",
           "$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$",
           "$a = 3x$, $b = -2$"
          ]
         ],
         "y": "Multiply $(a \\pm b)^2$ by $(a \\pm b)$ once more. Each middle term then appears three times."
        },
        {
         "w": "$= 27x^3 + 3(9x^2)(-2) + 3(3x)(4) - 8$",
         "r": "Raise the whole of $3x$ to each power.",
         "m": "A1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$(3x)^2 = 9x^2$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "w": "$= 27x^3 - 54x^2 + 36x - 8$",
         "r": "Multiply the numbers in each term.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ the bracket is $1$, and $27 - 54 + 36 - 8 = 1$."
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
         "p": "Only two products give $x^2$. Find those instead of expanding everything."
        },
        {
         "w": "$(x + 1)(27x^3 - 54x^2 + 36x - 8)$",
         "r": "Use the expansion from part (a).",
         "m": "M1"
        },
        {
         "w": "$x \\cdot 36x = 36x^2$ and $1 \\cdot (-54x^2) = -54x^2$",
         "r": "Find only the products that make $x^2$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$x$ and $1$ each multiply the cubic"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$36 - 54 = -18$",
         "r": "Add the coefficients.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "two $x^2$ terms"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "Another route: the whole product is $27x^4 - 27x^3 - 18x^2 + 28x - 8$."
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
         "p": "Write the $x^2$ term with $a$ in it, then match it to $90$."
        },
        {
         "w": "The $x^2$ term is $10(1)^3(ax)^2 = 10a^2x^2$",
         "r": "Row $5$ is $1, 5, 10, 10, 5, 1$. Square the whole of $ax$.",
         "m": "M1",
         "rules": [
          [
           "Binomial pattern",
           "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
           "the third term, with $b = ax$"
          ]
         ],
         "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
        },
        {
         "w": "$10a^2 = 90$, so $a^2 = 9$",
         "r": "Set the coefficient equal to $90$, then divide by $10$.",
         "m": "A1"
        },
        {
         "w": "$a = 3$",
         "r": "Reject $a = -3$, because $a > 0$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a^2 = 9$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "k": "With $a = 3$ the third term is $10 \\times 9x^2$, the required $90x^2$."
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
         "p": "Set $x = 1$, so that every power disappears."
        },
        {
         "w": "$(1 + 3 \\cdot 1)^5$",
         "r": "Substitute $x = 1$, with $a = 3$ from part (a).",
         "m": "M1",
         "rules": [
          [
           "Sum of the coefficients",
           "substitute $x = 1$ into the polynomial",
           "the bracket is $1 + 3x$"
          ]
         ],
         "y": "Every power of $1$ is $1$, so only the coefficients are left to add."
        },
        {
         "w": "$= 4^5 = 1024$",
         "r": "Work out the power.",
         "m": "A1"
        },
        {
         "k": "Adding the terms one by one gives $1 + 15 + 90 + 270 + 405 + 243 = 1024$."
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
         "p": "Write $1.03$ as $1 + 3x$. The later terms are tiny, so three are enough."
        },
        {
         "w": "$(1 + 3x)^5 \\approx 1 + 5(3x) + 10(3x)^2 = 1 + 15x + 90x^2$",
         "r": "Write the first three terms.",
         "m": "M1",
         "rules": [
          [
           "Binomial pattern",
           "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
           "$a = 1$, $b = 3x$"
          ]
         ],
         "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
        },
        {
         "w": "$1.03^5 \\approx 1 + 0.15 + 0.009 = 1.159$",
         "r": "Since $1.03 = 1 + 3(0.01)$, substitute $x = 0.01$.",
         "m": "A1"
        },
        {
         "k": "A calculator gives $1.15927\\ldots$, so the estimate is very close."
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
       "ok": false,
       "y": "Cubed each term inside one bracket, as if powers passed through a sum."
      },
      {
       "t": "$(x + 3)(x^2 + 3x + 9)$",
       "fb": "The middle sign is the opposite of the sign in the first bracket.",
       "ok": false,
       "y": "Gave the middle term the same sign as the first bracket."
      },
      {
       "t": "$(x + 3)(x^2 - 6x + 9)$",
       "fb": "The middle term is $ab$, not $2ab$.",
       "ok": false,
       "y": "Used $2ab$, which belongs to a squared bracket."
      }
     ],
     "sol": [
      {
       "p": "Both terms are cubes, $x^3$ and $3^3$. A sum of cubes has its own pattern."
      },
      {
       "f": "[[area x² −3x 9 | x 3 | x³ −3x² 9x ; 3x² −9x 27]]",
       "c": "The middle parts cancel in pairs, which leaves x³ + 27."
      },
      {
       "w": "$x^3 + 27 = x^3 + 3^3$",
       "r": "Write both terms as cubes."
      },
      {
       "w": "$(x + 3)(x^2 - 3x + 9)$",
       "r": "Fill $x$ and $3$ into the pattern.",
       "rules": [
        [
         "Sum of cubes",
         "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
         "$a = x$, $b = 3$"
        ]
       ],
       "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
      },
      {
       "k": "Expanding gives $x^3 - 3x^2 + 9x + 3x^2 - 9x + 27$, and the middle terms cancel."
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
       "ok": false,
       "y": "Treated an expression like an equation that can be square rooted."
      },
      {
       "t": "Use a difference of cubes",
       "fb": "Neither term is a cube.",
       "ok": false,
       "y": "Saw powers and assumed that they were cubes."
      },
      {
       "t": "Take out the common factor $3x^2$",
       "fb": "This leaves $x^2 - 16$, a difference of squares.",
       "ok": true
      },
      {
       "t": "Divide both terms by $x^2$ and drop it",
       "fb": "A common factor must stay in the answer.",
       "ok": false,
       "y": "Threw away a factor, which changes the expression."
      }
     ],
     "sol": [
      {
       "p": "Look for a common factor before anything else."
      },
      {
       "w": "$3x^4 - 48x^2 = 3x^2(x^2 - 16)$",
       "r": "Both terms contain $3x^2$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "it is $3x^2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$= 3x^2(x - 4)(x + 4)$",
       "r": "What is left in the bracket is a difference of squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 4$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Put $x = 1$ into each: the question gives $3 - 48$, and the answer gives $3 \\times (-3) \\times 5$."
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
       "ok": false,
       "y": "Thought that a sum of squares factors like a perfect square."
      },
      {
       "t": "Nothing, the factoring is complete",
       "fb": "One of the factors can still be factored.",
       "ok": false,
       "y": "Stopped too early, without looking at each bracket again."
      },
      {
       "t": "Take out a common factor of $4$",
       "fb": "The two terms of each bracket have no common factor.",
       "ok": false,
       "y": "Looked for a common factor where the terms share none."
      },
      {
       "t": "Factor $4x^2 - 1$ as $(2x - 1)(2x + 1)$",
       "fb": "It is another difference of squares.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A factorization is finished only when no factor can be split again. Look at each bracket."
      },
      {
       "w": "$4x^2 - 1 = (2x)^2 - 1^2 = (2x - 1)(2x + 1)$",
       "r": "Check each factor again. This one is a difference of squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 2x$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$4x^2 + 1$ has no real factors",
       "r": "It is a sum of squares, so it is never $0$ for real $x$.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$4x^2 + 1$ is at least $1$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "$16x^4 - 1 = (2x - 1)(2x + 1)(4x^2 + 1)$",
       "r": "Write the complete factorization."
      },
      {
       "k": "At $x = 1$ the three brackets are $1$, $3$ and $5$, and $16 - 1 = 15$."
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
       "ok": false,
       "y": "Saw no roots in the quadratic and forgot the linear factor."
      },
      {
       "t": "Three",
       "fb": "There are three complex solutions, but only one is real.",
       "ok": false,
       "y": "Counted the complex solutions as if they were real."
      },
      {
       "t": "Two",
       "fb": "$x = -2$ gives $-16$, not $0$.",
       "ok": false,
       "y": "Took $-2$ as a solution because its cube has size $8$."
      }
     ],
     "sol": [
      {
       "p": "Each factor gives its own solutions. Test whether the quadratic one has any real roots."
      },
      {
       "f": "[[plot -3 4 -16 12 | fn x^3-8 | pt 2,0 nw 2]]",
       "c": "The graph of y = x³ − 8 crosses the x-axis once."
      },
      {
       "w": "$x - 2 = 0$ gives $x = 2$",
       "r": "The first factor gives one real solution.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "one of the two factors must be $0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$\\Delta = 2^2 - 4(1)(4) = -12$",
       "r": "Find the discriminant of $x^2 + 2x + 4$. It is negative, so this factor has no real roots.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$\\Delta < 0$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "The function $x^3 - 8$ rises all the way, so it can meet the axis only once."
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
         "p": "Both terms contain $5x$. Take it out, then look at what is left."
        },
        {
         "w": "$5x^3 - 45x = 5x(x^2 - 9)$",
         "r": "Take out the common factor.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "it is $5x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$= 5x(x - 3)(x + 3)$",
         "r": "The bracket is a difference of squares.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "At $x = 4$ the factored form is $20 \\times 1 \\times 7 = 140$, and $320 - 180 = 140$."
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
         "p": "Both terms are cubes, so use the difference of cubes."
        },
        {
         "w": "$64x^3 - 1 = (4x)^3 - 1^3$",
         "r": "Write both terms as cubes.",
         "m": "M1"
        },
        {
         "w": "$= (4x - 1)(16x^2 + 4x + 1)$",
         "r": "Substitute into the pattern.",
         "m": "A1",
         "rules": [
          [
           "Difference of cubes",
           "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
           "$a = 4x$, $b = 1$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
        },
        {
         "k": "At $x = \\tfrac14$ the first bracket is $0$, and $64 \\times \\tfrac1{64} - 1 = 0$."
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
         "p": "Only even powers appear, so this is a quadratic in $x^2$. Take out the $2$ first."
        },
        {
         "w": "$2x^4 - 20x^2 + 18 = 2(x^4 - 10x^2 + 9)$",
         "r": "Take out the common factor.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "it is $2$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$= 2(x^2 - 1)(x^2 - 9)$",
         "r": "Two numbers with product $9$ and sum $-10$ are $-1$ and $-9$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "the variable is $x^2$, with $p = -1$, $q = -9$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$= 2(x - 1)(x + 1)(x - 3)(x + 3)$",
         "r": "Both brackets split again.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$b = 1$ and $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "f": "[[plot -4 4 -40 25 | fn 2x^4-20x^2+18 | pt -3,0 sw −3 | pt -1,0 nw −1 | pt 1,0 ne 1 | pt 3,0 se 3]]",
         "c": "The four factors match the four x-intercepts."
        },
        {
         "k": "At $x = 2$ the factors give $2 \\times 1 \\times 3 \\times (-1) \\times 5 = -30$, the same as $32 - 80 + 18$."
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
         "p": "Four terms suggest grouping in pairs. A known root gives another route."
        },
        {
         "h": "Method 1: Group in pairs"
        },
        {
         "w": "$x^3 - 5x^2 - 4x + 20 = x^2(x - 5) - 4(x - 5)$",
         "r": "Take out a common factor from each pair. Note that $-4 \\times (-5) = 20$.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the two pairs share $x - 5$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$= (x - 5)(x^2 - 4)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$= (x - 5)(x - 2)(x + 2)$",
         "r": "The second bracket splits again.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "h": "Method 2: Factor theorem"
        },
        {
         "w": "$P(2) = 8 - 20 - 8 + 20 = 0$, so $x - 2$ is a factor",
         "r": "Let $P$ be the polynomial, written $P(x)$. Test a factor of $20$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 2$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$P(x) = (x - 2)(x^2 - 3x - 10)$",
         "r": "Divide by $x - 2$.",
         "m": "A1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 2$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$= (x - 2)(x - 5)(x + 2)$",
         "r": "Two numbers with product $-10$ and sum $-3$ are $-5$ and $2$.",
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
         "h": "Then"
        },
        {
         "f": "[[plot -4 7 -20 30 | fn x^3-5x^2-4x+20 | pt -2,0 nw −2 | pt 2,0 ne 2 | pt 5,0 se 5 | tag 3.2,18 e y = P(x)]]",
         "c": ""
        },
        {
         "k": "The product of the three constants $-5$, $-2$ and $2$ is $20$, the constant term."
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
         "p": "Read $x^6$ as $(x^3)^2$. That gives a sum and a difference of cubes."
        },
        {
         "w": "$x^6 - 64 = (x^3)^2 - 8^2 = (x^3 - 8)(x^3 + 8)$",
         "r": "Start with the squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x^3$, $b = 8$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$",
         "r": "Factor the first bracket.",
         "m": "A1",
         "rules": [
          [
           "Difference of cubes",
           "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
           "$b = 2$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
        },
        {
         "w": "$x^3 + 8 = (x + 2)(x^2 - 2x + 4)$",
         "r": "Factor the second bracket.",
         "m": "",
         "rules": [
          [
           "Sum of cubes",
           "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
           "$b = 2$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
        },
        {
         "w": "$(x - 2)(x + 2)(x^2 + 2x + 4)(x^2 - 2x + 4)$",
         "r": "Both quadratics have $\\Delta = 4 - 16 = -12 < 0$, so they do not factor over the reals.",
         "m": "A1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$\\Delta < 0$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "k": "At $x = 1$ the factors give $-1 \\times 3 \\times 7 \\times 3 = -63$, which is $1 - 64$."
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
         "p": "The sum of cubes pattern needs $a + b$, $ab$ and $a^2 + b^2$. The last one comes from squaring $a + b$."
        },
        {
         "w": "$a^2 + b^2 = (a + b)^2 - 2ab = 6^2 - 2(4) = 28$",
         "r": "Rearrange the square of $a + b$.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$(a + b)^2 = a^2 + 2ab + b^2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
         "r": "Write the pattern.",
         "m": "M1",
         "rules": [
          [
           "Sum of cubes",
           "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
           "read from right to left"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
        },
        {
         "w": "$a^3 + b^3 = 6(28 - 4) = 144$",
         "r": "Substitute the three values.",
         "m": "A1"
        },
        {
         "k": "Another route: $(a + b)^3 - 3ab(a + b) = 216 - 72 = 144$."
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
       "ok": false,
       "y": "Skipped the place of the missing power."
      },
      {
       "t": "$3 \\;|\\; 2, \\; 0, \\; -5, \\; 4$",
       "fb": "There is no $x^2$ term, so its place holds a $0$. The divisor $x - 3$ gives $3$.",
       "ok": true
      },
      {
       "t": "$3 \\;|\\; 2, \\; -5, \\; 0, \\; 4$",
       "fb": "The $0$ goes in the $x^2$ place, before $-5$.",
       "ok": false,
       "y": "Put the zero in the wrong position."
      },
      {
       "t": "$-3 \\;|\\; 2, \\; 0, \\; -5, \\; 4$",
       "fb": "$x - 3 = 0$ gives $x = 3$.",
       "ok": false,
       "y": "Used the constant of the divisor with its sign unchanged."
      }
     ],
     "sol": [
      {
       "p": "Synthetic division needs a number for every power, and the zero of the divisor."
      },
      {
       "w": "$2x^3 + 0x^2 - 5x + 4$",
       "r": "Write every power. The missing $x^2$ term has the coefficient $0$.",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "powers $3$, $2$, $1$, $0$"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "w": "$x - 3 = 0$, so $x = 3$",
       "r": "The number on the left is the value that makes the divisor $0$."
      },
      {
       "w": "$3 \\;|\\; 2, \\; 0, \\; -5, \\; 4$",
       "r": "Write the coefficients in order.",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = 3$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "k": "Four numbers are needed for a cubic: powers $3$ down to $0$."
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
       "ok": false,
       "y": "Divided again, although the quotient is already the result of dividing."
      },
      {
       "t": "$P(x) = D(x) \\cdot Q(x) + R(x)$",
       "fb": "This is the same as $17 = 5 \\cdot 3 + 2$ for numbers.",
       "ok": true
      },
      {
       "t": "$P(x) = D(x) \\cdot Q(x) \\cdot R(x)$",
       "fb": "The remainder is added.",
       "ok": false,
       "y": "Multiplied the remainder instead of adding it."
      },
      {
       "t": "$P(x) = D(x) + Q(x) \\cdot R(x)$",
       "fb": "The divisor and the quotient are multiplied.",
       "ok": false,
       "y": "Added the divisor where it should multiply."
      }
     ],
     "sol": [
      {
       "p": "Compare with a division of whole numbers."
      },
      {
       "w": "$17 = 5 \\cdot 3 + 2$",
       "r": "Compare with numbers: $17 \\div 5$ is $3$ with remainder $2$."
      },
      {
       "w": "$P(x) = D(x) \\cdot Q(x) + R(x)$",
       "r": "The dividend is the divisor times the quotient, plus the remainder.",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "$D$ is the divisor and $Q$ the quotient"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "k": "With $P(x) = x^2 + 1$ and $D(x) = x$, this reads $x^2 + 1 = x \\cdot x + 1$."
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
       "ok": false,
       "y": "Subtracted the upper line from the lower one."
      },
      {
       "t": "$-6x^2 + x + 6$",
       "fb": "Subtracting $-2x^2$ means adding $2x^2$.",
       "ok": false,
       "y": "Added the two lines instead of subtracting."
      },
      {
       "t": "$-2x^2 + x + 6$",
       "fb": "$-4x^2 - (-2x^2) = -2x^2$.",
       "ok": true
      },
      {
       "t": "$2x^3 - 6x^2 + x + 6$",
       "fb": "The $x^3$ terms must cancel.",
       "ok": false,
       "y": "Did not notice that the leading terms must disappear."
      }
     ],
     "sol": [
      {
       "p": "Subtracting changes the sign of each term that is taken away."
      },
      {
       "w": "$x^2(x - 2) = x^3 - 2x^2$",
       "r": "Multiply the divisor by the first quotient term.",
       "rules": [
        [
         "Polynomial long division",
         "divide the leading terms, multiply back, subtract, and repeat",
         "the first term of the quotient is $x^2$"
        ]
       ],
       "y": "Each round removes the highest power that is left, until what remains is too small to divide."
      },
      {
       "w": "$(x^3 - 4x^2) - (x^3 - 2x^2) = -2x^2$",
       "r": "Subtract. The sign of $-2x^2$ changes, giving $-4x^2 + 2x^2$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the factor is $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-2x^2 + x + 6$",
       "r": "Bring down the other terms."
      },
      {
       "k": "Adding $x^3 - 2x^2$ back gives $x^3 - 4x^2 + x + 6$ again."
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
       "ok": false,
       "y": "Swapped the two degrees and left the remainder too large."
      },
      {
       "t": "The quotient has degree $3$, and the remainder is always a number",
       "fb": "The remainder can still contain $x$.",
       "ok": false,
       "y": "Forgot that the remainder may contain $x$ when the divisor is quadratic."
      },
      {
       "t": "The quotient has degree $7$",
       "fb": "Degrees subtract in a division.",
       "ok": false,
       "y": "Added the degrees, which is the rule for multiplying."
      },
      {
       "t": "The quotient has degree $3$, and the remainder has degree $1$ or less",
       "fb": "$5 - 2 = 3$, and the remainder's degree is less than the divisor's.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The leading terms give the size of the quotient. The divisor limits the remainder."
      },
      {
       "w": "$\\dfrac{x^5}{x^2} = x^3$",
       "r": "The leading terms fix the degree of the quotient.",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "$5 - 2 = 3$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "Degree of remainder $< 2$",
       "r": "The division stops when the remainder has a lower degree than the divisor.",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "the divisor has degree $2$"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "k": "For $x^5 + x$ divided by $x^2$, the quotient is $x^3$ and the remainder is $x$."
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
         "p": "The divisor is $x - 2$, so synthetic division works. Long division gives the same result."
        },
        {
         "h": "Method 1: Synthetic division"
        },
        {
         "w": "$\\begin{array}{r|rrrr} 2 & 1 & 2 & -11 & 5 \\\\ & & 2 & 8 & -6 \\\\ \\hline & 1 & 4 & -3 & -1 \\end{array}$",
         "r": "Bring down $1$. Multiply by $2$, write the result in the next column, and add.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 2$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "Quotient $x^2 + 4x - 3$",
         "r": "The first three numbers are the coefficients. The degree is one less.",
         "m": "A1"
        },
        {
         "w": "Remainder $-1$",
         "r": "The last number is the remainder.",
         "m": "A1"
        },
        {
         "h": "Method 2: Long division"
        },
        {
         "w": "$x^3 \\div x = x^2$, $\\;(x^3 + 2x^2) - (x^3 - 2x^2) = 4x^2$",
         "r": "Divide the leading terms, multiply $x^2(x - 2)$, and subtract.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           "the divisor is $x - 2$"
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$4x^2 \\div x = 4x$, $\\;(4x^2 - 11x) - (4x^2 - 8x) = -3x$",
         "r": "Repeat with $4x^2 - 11x$.",
         "m": ""
        },
        {
         "w": "$-3x \\div x = -3$, $\\;(-3x + 5) - (-3x + 6) = -1$",
         "r": "Repeat with $-3x + 5$.",
         "m": ""
        },
        {
         "w": "Quotient $x^2 + 4x - 3$",
         "r": "Collect the three terms.",
         "m": "A1"
        },
        {
         "w": "Remainder $-1$",
         "r": "This is what is left.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[area x² 4x −3 | x −2 | x³ 4x² −3x ; −2x² −8x 6]]",
         "c": "Check: this gives x³ + 2x² − 11x + 6, and the remainder −1 makes the last term 5."
        },
        {
         "k": "Putting $x = 2$ into the cubic gives $8 + 8 - 22 + 5 = -1$, the remainder."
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
         "p": "Put the quotient and remainder from part (a) into the division statement."
        },
        {
         "w": "$(x - 2)(x^2 + 4x - 3) - 1$",
         "r": "Divisor times quotient, plus remainder.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "$D = x - 2$, $R = -1$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "k": "At $x = 0$ this is $(-2)(-3) - 1 = 5$, the constant term."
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
         "p": "The divisor is quadratic, so synthetic division does not apply. Divide in full, or match coefficients."
        },
        {
         "h": "Method 1: Long division"
        },
        {
         "w": "$3x^4 \\div x^2 = 3x^2$ and $3x^2(x^2 + 2x - 1) = 3x^4 + 6x^3 - 3x^2$",
         "r": "Divide the leading terms, then multiply back.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           "the divisor is $x^2 + 2x - 1$"
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$(3x^4 + 5x^3 - 3x^2) - (3x^4 + 6x^3 - 3x^2) = -x^3 + 0x^2$",
         "r": "Subtract. Then bring down $6x$.",
         "m": "A1"
        },
        {
         "w": "$(-x^3 + 0x^2 + 6x) - (-x^3 - 2x^2 + x) = 2x^2 + 5x$",
         "r": "The next quotient term is $-x$. Multiply back and subtract, then bring down $-7$.",
         "m": "A1"
        },
        {
         "w": "$(2x^2 + 5x - 7) - (2x^2 + 4x - 2) = x - 5$",
         "r": "The last quotient term is $2$.",
         "m": "A1"
        },
        {
         "w": "Quotient $3x^2 - x + 2$, remainder $x - 5$",
         "r": "Stop, because $x - 5$ has a lower degree than the divisor.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "the remainder has degree $1$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "h": "Method 2: Compare coefficients"
        },
        {
         "w": "$3x^4 + 5x^3 - 3x^2 + 6x - 7 = (x^2 + 2x - 1)(3x^2 + bx + c) + dx + e$",
         "r": "Let $b$, $c$, $d$ and $e$ be the unknown numbers. The quotient starts with $3x^2$.",
         "m": "M1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "the remainder is at most linear"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$x^3$: $\\; b + 6 = 5$, so $b = -1$",
         "r": "Match the products that make $x^3$.",
         "m": "A1",
         "rules": [
          [
           "Equal polynomials",
           "two polynomials are equal for every $x$ only when the coefficients of each power are equal",
           "each power has the same coefficient on both sides"
          ]
         ],
         "y": "A difference in even one coefficient would give two different values for almost every $x$."
        },
        {
         "w": "$x^2$: $\\; c + 2b - 3 = -3$, so $c = 2$",
         "r": "Match $x^2$, with $b = -1$.",
         "m": "A1"
        },
        {
         "w": "$x$: $\\; 2c - b + d = 6$, so $d = 1$. Constant: $\\; -c + e = -7$, so $e = -5$",
         "r": "Match the last two.",
         "m": "A1"
        },
        {
         "w": "Quotient $3x^2 - x + 2$, remainder $x - 5$",
         "r": "Write the results.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "At $x = 1$ the divisor is $2$, the quotient $4$ and the remainder $-4$, giving $4$, the value of the quartic."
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
         "p": "The divisor starts with $2x$, so divide the leading terms by $2x$ each time."
        },
        {
         "w": "$6x^3 \\div 2x = 3x^2$ and $(6x^3 - x^2) - (6x^3 + 9x^2) = -10x^2$",
         "r": "Divide the leading terms, multiply $3x^2(2x + 3)$, and subtract.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           "the divisor is $2x + 3$"
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$-10x^2 \\div 2x = -5x$ and $(-10x^2 - 10x) - (-10x^2 - 15x) = 5x$",
         "r": "Bring down $-10x$ and repeat.",
         "m": "A1"
        },
        {
         "w": "$5x \\div 2x = \\tfrac52$ and $(5x + 7) - \\left(5x + \\tfrac{15}{2}\\right) = -\\tfrac12$",
         "r": "Bring down $7$ and repeat.",
         "m": "A1"
        },
        {
         "w": "Quotient $3x^2 - 5x + \\tfrac52$, remainder $-\\tfrac12$",
         "r": "Collect the terms.",
         "m": "",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "the remainder is a number"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "k": "At $x = -\\tfrac32$ the cubic is $6\\left(-\\tfrac{27}{8}\\right) - \\tfrac94 + 15 + 7$, which is $-\\tfrac12$."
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
         "p": "Exact division means remainder zero. Adding a number changes only the remainder."
        },
        {
         "w": "$-\\tfrac12 + n = 0$",
         "r": "Let $n$ be the number to add. The new remainder must be $0$.",
         "m": "M1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "the quotient stays the same"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$n = \\tfrac12$",
         "r": "Add $\\tfrac12$ to both sides.",
         "m": "A1"
        },
        {
         "k": "The new constant term is $7.5$, and at $x = -1.5$ the cubic $6x^3 - x^2 - 10x + 7.5$ is $0$."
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
         "p": "Divide with the letters in place. What is left must match the given remainder."
        },
        {
         "w": "$x^3 \\div x^2 = x$ and $x(x^2 + 1) = x^3 + x$",
         "r": "Divide the leading terms, then multiply back.",
         "m": "M1",
         "rules": [
          [
           "Polynomial long division",
           "divide the leading terms, multiply back, subtract, and repeat",
           "the divisor is $x^2 + 1$"
          ]
         ],
         "y": "Each round removes the highest power that is left, until what remains is too small to divide."
        },
        {
         "w": "$(x^3 + ax + b) - (x^3 + x) = (a - 1)x + b$",
         "r": "Subtract. This has degree $1$ or less, so it is the remainder.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$ax - x = (a - 1)x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$a - 1 = 4$ and $b = -3$, so $a = 5$ and $b = -3$",
         "r": "Match the coefficients with $4x - 3$.",
         "m": "A1",
         "rules": [
          [
           "Equal polynomials",
           "two polynomials are equal for every $x$ only when the coefficients of each power are equal",
           "compare the two linear expressions"
          ]
         ],
         "y": "A difference in even one coefficient would give two different values for almost every $x$."
        },
        {
         "k": "Multiplying out, $x(x^2 + 1) + 4x - 3 = x^3 + 5x - 3$."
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
       "ok": false,
       "y": "Substituted $+1$, the sign shown in the divisor."
      },
      {
       "t": "$-3$",
       "fb": "$(-1)^{10}$ is $+1$.",
       "ok": false,
       "y": "Gave a negative value to an even power of $-1$."
      },
      {
       "t": "$3$",
       "fb": "$-3(-1) = +3$, then add $1$ and $1$.",
       "ok": false,
       "y": "Added the three terms with a sign error on the middle one."
      }
     ],
     "sol": [
      {
       "p": "No division is needed. The remainder is the value of $P$ at the zero of the divisor."
      },
      {
       "w": "$x + 1 = 0$, so $x = -1$",
       "r": "Find the value that makes the divisor $0$."
      },
      {
       "w": "$P(-1) = (-1)^{10} - 3(-1) + 1$",
       "r": "Substitute that value.",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = -1$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "$= 1 + 3 + 1 = 5$",
       "r": "An even power of $-1$ is $1$.",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "the exponent $10$ is even"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "k": "The number $(-1)^{10} - 3(-1)$ is $4$, one short of the remainder before the constant is added."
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
       "ok": false,
       "y": "Changed the sign of the zero in the factor."
      },
      {
       "t": "$x - 4$ is a factor of $P(x)$",
       "fb": "A remainder of $0$ means that $x - 4$ divides $P(x)$ exactly.",
       "ok": true
      },
      {
       "t": "$4$ is the only zero",
       "fb": "Other factors can give more zeros.",
       "ok": false,
       "y": "Assumed that one known zero is the only one."
      },
      {
       "t": "The constant term of $P(x)$ is $4$",
       "fb": "The constant term is $P(0)$.",
       "ok": false,
       "y": "Mixed up the value of $x$ with the constant term."
      }
     ],
     "sol": [
      {
       "p": "A zero of $P$ and a factor of $P$ are the same fact. Write the division to see why."
      },
      {
       "f": "[[plot -2 6 -8 8 | fn 0.3(x-4)(x^2+1) | pt 4,0 nw (4, 0) | tag -1.5,5 e Q(x) = 0.3(x² + 1)]]",
       "c": "An example. P(4) = 0 means that the graph meets the x-axis at x = 4."
      },
      {
       "w": "$P(x) = (x - 4)Q(x) + P(4)$",
       "r": "Let $Q$ be the quotient, written $Q(x)$. The remainder is $P(4)$.",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = 4$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "$P(x) = (x - 4)Q(x)$",
       "r": "Substitute $P(4) = 0$. This is a product, so $x - 4$ is a factor.",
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
       "k": "For $P(x) = x^2 - 16$, which is $0$ at $4$, the factor $x - 4$ does appear."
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
       "ok": false,
       "y": "Took the $2$ in $2x$ as the zero."
      },
      {
       "t": "Solve $P(1) = 0$",
       "fb": "$x = 1$ belongs to the factor $x - 1$.",
       "ok": false,
       "y": "Took the constant $1$ as the zero and ignored the $2$."
      },
      {
       "t": "Solve $P\\left(\\tfrac12\\right) = 0$",
       "fb": "$2x - 1 = 0$ when $x = \\tfrac12$.",
       "ok": true
      },
      {
       "t": "Solve $P\\left(-\\tfrac12\\right) = 0$",
       "fb": "$2x - 1 = 0$ gives a positive value.",
       "ok": false,
       "y": "Got the sign of the zero wrong."
      }
     ],
     "sol": [
      {
       "p": "A factor gives a zero. Find that zero and substitute it."
      },
      {
       "w": "$2x - 1 = 0$, so $x = \\tfrac12$",
       "r": "Find the zero of the factor."
      },
      {
       "w": "$P\\left(\\tfrac12\\right) = 4\\left(\\tfrac18\\right) + \\tfrac{k}{2} + 3 = 0$",
       "r": "The value of $P$ there must be $0$.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "the zero is $\\tfrac12$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$k = -7$",
       "r": "Since $\\tfrac{k}{2} = -\\tfrac72$, multiply by $2$."
      },
      {
       "k": "Putting the value back, $4\\left(\\tfrac18\\right) - 7\\left(\\tfrac12\\right) + 3$ is zero."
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
       "ok": false,
       "y": "Read the remainder $9$ as if it were $0$."
      },
      {
       "t": "$(-2, 9)$",
       "fb": "$x - 2 = 0$ gives $x = 2$.",
       "ok": false,
       "y": "Changed the sign of the number in the divisor."
      },
      {
       "t": "$(9, 2)$",
       "fb": "The remainder is an output, so it is the $y$-coordinate.",
       "ok": false,
       "y": "Swapped the input and the output."
      },
      {
       "t": "$(2, 9)$",
       "fb": "The remainder is $P(2)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A remainder is a value of the polynomial. A value is a point on the graph."
      },
      {
       "f": "[[plot -2 5 -4 14 | fn x^3-3x^2+13-0*x | pt 2,9 se (2, 9)]]",
       "c": "An example. The remainder 9 is the height of the graph at x = 2."
      },
      {
       "w": "$P(2) = 9$",
       "r": "The divisor $x - 2$ is $0$ at $x = 2$.",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = 2$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "$(2, 9)$ is on $y = P(x)$",
       "r": "When $x = 2$, $y = 9$."
      },
      {
       "k": "For the constant polynomial $9$, the remainder is $9$ and the graph passes through $(2, 9)$."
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
         "p": "The divisor is $x - 1$, so evaluate $P$ at $1$. Synthetic division confirms it."
        },
        {
         "h": "Method 1: Remainder theorem"
        },
        {
         "w": "$P(1) = 2(1)^3 - 3(1)^2 - 11(1) + 6$",
         "r": "Substitute $x = 1$.",
         "m": "M1",
         "rules": [
          [
           "Remainder theorem",
           "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
           "$r = 1$"
          ]
         ],
         "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
        },
        {
         "w": "$= -6$",
         "r": "Add the terms.",
         "m": "A1"
        },
        {
         "h": "Method 2: Synthetic division"
        },
        {
         "w": "$\\begin{array}{r|rrrr} 1 & 2 & -3 & -11 & 6 \\\\ & & 2 & -1 & -12 \\\\ \\hline & 2 & -1 & -12 & -6 \\end{array}$",
         "r": "Multiply by $1$ and add in each column.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 1$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "Remainder $-6$",
         "r": "Read the last number.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "With $x = 1$ the remainder is just the sum of the coefficients, $2 - 3 - 11 + 6$."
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
         "p": "To show that $x - 3$ is a factor, show that $P(3)$ is zero."
        },
        {
         "w": "$P(3) = 2(3)^3 - 3(3)^2 - 11(3) + 6$",
         "r": "Substitute the zero of $x - 3$.",
         "m": "M1"
        },
        {
         "w": "$P(3) = 54 - 27 - 33 + 6 = 0$",
         "r": "Add the terms.",
         "m": "A1"
        },
        {
         "w": "$x - 3$ is a factor of $P(x)$",
         "r": "A zero of $P$ gives a factor.",
         "m": "AG",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 3$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "k": "Another route: synthetic division by $3$ ends with remainder $0$."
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
         "p": "Divide by the factor from part (b). A quadratic remains."
        },
        {
         "w": "$\\begin{array}{r|rrrr} 3 & 2 & -3 & -11 & 6 \\\\ & & 6 & 9 & -6 \\\\ \\hline & 2 & 3 & -2 & 0 \\end{array}$",
         "r": "The remainder is $0$, as expected.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 3$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$P(x) = (x - 3)(2x^2 + 3x - 2)$",
         "r": "Write the quotient from the bottom row.",
         "m": "A1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "the remainder is $0$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$P(x) = (x - 3)(2x - 1)(x + 2)$",
         "r": "Split $3x$ into $4x - x$, then group.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$pq = -4$ and $p + q = 3$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "f": "[[plot -4 5 -20 22 | fn 2x^3-3x^2-11x+6 | pt -2,0 nw −2 | pt 0.5,0 ne ½ | pt 3,0 se 3]]",
         "c": ""
        },
        {
         "k": "The zeros $3$, $\\tfrac12$ and $-2$ multiply to $-3$, which is $-6 \\div 2$."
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
         "p": "Two facts give two equations in the two unknowns."
        },
        {
         "w": "$P(1) = 1 + a + b - 6 = 0$, so $a + b = 5$",
         "r": "The factor $x - 1$ means that $P(1) = 0$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 1$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$P(-2) = -8 + 4a - 2b - 6 = -12$, so $4a - 2b = 2$",
         "r": "The remainder on division by $x + 2$ is $P(-2)$.",
         "m": "M1",
         "rules": [
          [
           "Remainder theorem",
           "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
           "$r = -2$"
          ]
         ],
         "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
        },
        {
         "w": "$3a = 6$, so $a = 2$",
         "r": "Halve to get $2a - b = 1$, then add $a + b = 5$.",
         "m": "A1",
         "rules": [
          [
           "Adding equations",
           "if $p = q$ and $r = s$, then $p + r = q + s$",
           "$b$ and $-b$ cancel"
          ]
         ],
         "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
        },
        {
         "w": "$b = 5 - a = 3$",
         "r": "Substitute into the first equation.",
         "m": "A1"
        },
        {
         "k": "With $a = 2$, $b = 3$ the value at $-2$ is $-8 + 8 - 6 - 6 = -12$."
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
         "p": "One real root comes from the known factor. Show that the other factor has none."
        },
        {
         "w": "$\\begin{array}{r|rrrr} 1 & 1 & 2 & 3 & -6 \\\\ & & 1 & 3 & 6 \\\\ \\hline & 1 & 3 & 6 & 0 \\end{array}$",
         "r": "Divide by the known factor.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 1$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$\\Delta = 3^2 - 4(1)(6) = -15 < 0$",
         "r": "Find the discriminant of $x^2 + 3x + 6$. It has no real roots.",
         "m": "A1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$\\Delta < 0$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "w": "$x = 1$ is the only real solution",
         "r": "It comes from the factor $x - 1$.",
         "m": "AG"
        },
        {
         "f": "[[plot -4 3 -16 10 | fn x^3+2x^2+3x-6 | pt 1,0 se 1 | pt -2,-12 w (−2, −12)]]",
         "c": ""
        },
        {
         "k": "The quadratic is $\\left(x + \\tfrac32\\right)^2 + \\tfrac{15}{4}$, which is always positive."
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
         "p": "The remainder has a lower degree than the divisor. Find the degree of the divisor."
        },
        {
         "w": "$(x - 1)(x + 3) = x^2 + 2x - 3$ has degree $2$",
         "r": "Multiply the factors.",
         "m": "M1"
        },
        {
         "w": "The remainder is $ax + b$",
         "r": "Its degree is $1$ or less.",
         "m": "R1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "the degree of $R$ is less than $2$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "k": "Dividing $x^3$ by $x^2 + 2x - 3$ leaves $7x - 6$, which has this form."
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
         "p": "Write the division statement, then use the two values of $x$ that make the divisor zero."
        },
        {
         "w": "$P(x) = (x - 1)(x + 3)Q(x) + ax + b$",
         "r": "Let $Q$ be the quotient, written $Q(x)$.",
         "m": "M1",
         "rules": [
          [
           "Division statement",
           "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
           "$R(x) = ax + b$"
          ]
         ],
         "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
        },
        {
         "w": "$P(1) = a + b = 5$",
         "r": "At $x = 1$ the product is $0$.",
         "m": "A1",
         "rules": [
          [
           "Remainder theorem",
           "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
           "the remainders are $P(1)$ and $P(-3)$"
          ]
         ],
         "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
        },
        {
         "w": "$P(-3) = -3a + b = -7$",
         "r": "At $x = -3$ the product is $0$ again.",
         "m": "A1"
        },
        {
         "w": "$4a = 12$, so $a = 3$ and $b = 2$",
         "r": "Subtract the second equation from the first, then use $b = 5 - a$.",
         "m": "A1"
        },
        {
         "k": "The line $3x + 2$ gives $5$ at $1$ and $-7$ at $-3$."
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
       "ok": false,
       "y": "Put the leading coefficient on top."
      },
      {
       "t": "$\\pm1, \\; \\pm3$",
       "fb": "The factor $2$ of the leading coefficient gives halves as well.",
       "ok": false,
       "y": "Forgot that the leading coefficient supplies denominators."
      },
      {
       "t": "$1, \\; 3, \\; \\tfrac12, \\; \\tfrac32$",
       "fb": "Zeros can be negative too.",
       "ok": false,
       "y": "Left out the negative candidates."
      }
     ],
     "sol": [
      {
       "p": "A rational zero is a fraction built from the constant term over the leading coefficient."
      },
      {
       "w": "$p$ divides $-3$ and $q$ divides $2$",
       "r": "Take the last number and the first number of the polynomial.",
       "rules": [
        [
         "Rational root theorem",
         "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
         "the constant term is $-3$, the leading coefficient $2$"
        ]
       ],
       "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
      },
      {
       "w": "$p = \\pm1, \\pm3$ and $q = 1, 2$",
       "r": "List the factors of $3$ and the factors of $2$."
      },
      {
       "w": "$\\pm1, \\; \\pm3, \\; \\pm\\tfrac12, \\; \\pm\\tfrac32$",
       "r": "Write every fraction."
      },
      {
       "k": "There are $2 \\times 2 = 4$ positive fractions, and each has a negative partner."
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
       "ok": false,
       "y": "Added denominators that the leading coefficient $1$ cannot give."
      },
      {
       "t": "The polynomial has no rational zeros",
       "fb": "The theorem lists every possible one, and all of them fail.",
       "ok": true
      },
      {
       "t": "The theorem does not work here",
       "fb": "It works for every polynomial with integer coefficients.",
       "ok": false,
       "y": "Doubted the theorem although its conditions are met."
      },
      {
       "t": "The polynomial has no real zeros",
       "fb": "A cubic always has at least one real zero. This one is irrational.",
       "ok": false,
       "y": "Treated \"no rational zeros\" as \"no real zeros\"."
      }
     ],
     "sol": [
      {
       "p": "The theorem lists every candidate that is a fraction. If all fail, none is rational."
      },
      {
       "f": "[[plot -3 3 -5 5 | fn x^3+x+1 | pt -0.682,0 nw −0.682 | tag 0.6,-3.5 e y = P(x)]]",
       "c": "There is a real zero near −0.682, but it is not a rational number."
      },
      {
       "w": "$P(1) = 3$ and $P(-1) = -1$",
       "r": "Let $P$ be the polynomial, written $P(x)$. Neither value is $0$.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "a zero makes the value $0$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "There are no rational zeros",
       "r": "The list contains every possible rational zero.",
       "rules": [
        [
         "Rational root theorem",
         "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
         "the only candidates are $1$ and $-1$"
        ]
       ],
       "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
      },
      {
       "w": "$P(-1) < 0 < P(0)$",
       "r": "The sign changes, so there is still a real zero between $-1$ and $0$. It is irrational.",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "the graph must cross the axis"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "k": "The sketch shows one crossing, at a point that is neither $-1$ nor $1$."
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
       "ok": false,
       "y": "Changed the numbers, so the zeros changed too."
      },
      {
       "t": "List the factors of $1$ and of $\\tfrac12$",
       "fb": "Fractions do not have factors in this sense.",
       "ok": false,
       "y": "Applied the idea of factors to fractions."
      },
      {
       "t": "Test $x = 0$",
       "fb": "$P(0) = -1$, so $0$ is not a zero.",
       "ok": false,
       "y": "Tested one value before making a list."
      },
      {
       "t": "Multiply by $4$ to get integer coefficients",
       "fb": "The theorem needs integer coefficients, and this does not change the zeros.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The theorem only works with whole number coefficients. Clear the fractions first."
      },
      {
       "w": "The denominators are $2$ and $4$",
       "r": "The lowest common denominator is $4$.",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "of $\\tfrac12$ and $\\tfrac34$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$4\\left(\\tfrac12 x^3 - x^2 + \\tfrac34 x - 1\\right) = 2x^3 - 4x^2 + 3x - 4$",
       "r": "Multiply every term by $4$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "four terms, each times $4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$P(x) = 0$ exactly when $4P(x) = 0$",
       "r": "Let $P$ be the given polynomial. Both versions have the same zeros."
      },
      {
       "k": "At $x = 2$ the original is $\\tfrac12$ and the new polynomial is $2$, four times as much."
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
       "ok": false,
       "y": "Took one particular factor to be the only one."
      },
      {
       "t": "It is a fraction",
       "fb": "A denominator that divides $1$ is $1$.",
       "ok": false,
       "y": "Thought that a rational number has to look like a fraction."
      },
      {
       "t": "It is an integer that divides the constant term",
       "fb": "The denominator can only be $1$.",
       "ok": true
      },
      {
       "t": "It is positive",
       "fb": "The zeros of $x + 2$ are negative.",
       "ok": false,
       "y": "Looked only for positive zeros."
      }
     ],
     "sol": [
      {
       "p": "With leading coefficient $1$, the bottom of the fraction has very little choice."
      },
      {
       "w": "$r = \\dfrac{p}{q}$, where $q$ divides $1$",
       "r": "Use the leading coefficient $1$.",
       "rules": [
        [
         "Rational root theorem",
         "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
         "the leading coefficient is $1$"
        ]
       ],
       "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
      },
      {
       "w": "$q = 1$, so $r = \\pm p$",
       "r": "So $r$ is an integer."
      },
      {
       "w": "$p$ divides the constant term",
       "r": "This holds for the numerator of every rational zero."
      },
      {
       "k": "For $x^2 + x - 6$ the zeros $2$ and $-3$ are integers that divide $6$."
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
         "p": "The leading coefficient is $1$, so only the factors of $6$ can be rational zeros."
        },
        {
         "w": "$\\dfrac{p}{q}$: $\\; p$ divides $6$ and $q$ divides $1$",
         "r": "Read the constant and the leading coefficient.",
         "m": "M1",
         "rules": [
          [
           "Rational root theorem",
           "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
           "constant $6$, leading coefficient $1$"
          ]
         ],
         "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
        },
        {
         "w": "$\\pm1, \\; \\pm2, \\; \\pm3, \\; \\pm6$",
         "r": "List the factors of $6$ with both signs.",
         "m": "A1"
        },
        {
         "k": "There are $4$ positive factors of $6$, so the list has $8$ numbers."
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
         "p": "Test easy candidates until one works. Then divide, and factor what is left."
        },
        {
         "w": "$P(1) = 1 - 2 - 5 + 6 = 0$, so $x - 1$ is a factor",
         "r": "Test the easy values on the list first.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 1$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$\\begin{array}{r|rrrr} 1 & 1 & -2 & -5 & 6 \\\\ & & 1 & -1 & -6 \\\\ \\hline & 1 & -1 & -6 & 0 \\end{array}$, so $P(x) = (x - 1)(x^2 - x - 6)$",
         "r": "Divide by $x - 1$.",
         "m": "A1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 1$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$(x - 1)(x - 3)(x + 2) = 0$, so $x = 1$, $3$ or $-2$",
         "r": "Two numbers with product $-6$ and sum $-1$ are $-3$ and $2$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "three factors"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -4 5 -12 12 | fn x^3-2x^2-5x+6 | pt -2,0 nw −2 | pt 1,0 ne 1 | pt 3,0 se 3]]",
         "c": ""
        },
        {
         "k": "The three zeros add to $2$, which matches the term $-2x^2$."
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
         "p": "The coefficient $3$ means thirds can be zeros. Find one zero, divide, then factor."
        },
        {
         "w": "Possible zeros: $\\pm1, \\; \\pm2, \\; \\pm\\tfrac13, \\; \\pm\\tfrac23$",
         "r": "Write the factors of $2$ over the factors of $3$.",
         "m": "M1",
         "rules": [
          [
           "Rational root theorem",
           "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
           "constant $-2$, leading coefficient $3$"
          ]
         ],
         "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
        },
        {
         "w": "$P(1) = 3 + 4 - 5 - 2 = 0$, so $x - 1$ is a factor",
         "r": "Let $P$ be the left side, written $P(x)$. Test values from the list.",
         "m": "A1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 1$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$\\begin{array}{r|rrrr} 1 & 3 & 4 & -5 & -2 \\\\ & & 3 & 7 & 2 \\\\ \\hline & 3 & 7 & 2 & 0 \\end{array}$, so $(x - 1)(3x^2 + 7x + 2) = 0$",
         "r": "Divide by $x - 1$.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 1$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$(x - 1)(3x + 1)(x + 2) = 0$",
         "r": "Split $7x$ into $6x + x$, then group.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$pq = 6$ and $p + q = 7$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$x = 1$, $x = -\\tfrac13$ or $x = -2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "three factors"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -4 3 -8 10 | fn 3x^3+4x^2-5x-2 | pt -2,0 nw −2 | pt -0.333,0 ne −⅓ | pt 1,0 se 1 | tag -3.6,8 e y = P(x)]]",
         "c": ""
        },
        {
         "k": "The product of the zeros is $\\tfrac23$, which is $2 \\div 3$."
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
         "p": "Start with the number and undo the cube root."
        },
        {
         "w": "$x = \\sqrt[3]{5}$, so $x^3 = 5$",
         "r": "Name the number $x$, then cube both sides.",
         "m": "M1",
         "rules": [
          [
           "Cubing both sides",
           "$A = B$ exactly when $A^3 = B^3$",
           "the cube undoes the cube root"
          ]
         ],
         "y": "Each number has only one cube, and cubing keeps the sign, so no false answers appear."
        },
        {
         "w": "$x^3 - 5 = 0$, so the polynomial is $x^3 - 5$",
         "r": "Subtract $5$ from both sides.",
         "m": "A1"
        },
        {
         "k": "The coefficients $1$ and $-5$ are integers, as the question asks."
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
         "p": "List every rational candidate and show that none works."
        },
        {
         "w": "Candidates: $\\pm1$ and $\\pm5$",
         "r": "These come from the factors of $5$ over the factors of $1$.",
         "m": "M1",
         "rules": [
          [
           "Rational root theorem",
           "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
           "the polynomial is $x^3 - 5$"
          ]
         ],
         "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
        },
        {
         "w": "$(\\pm1)^3 = \\pm1$ and $(\\pm5)^3 = \\pm125$",
         "r": "A zero must have the cube $5$, and none of these does.",
         "m": "A1"
        },
        {
         "w": "$x^3 - 5$ has no rational zeros, but $\\sqrt[3]{5}$ is a zero",
         "r": "So $\\sqrt[3]{5}$ cannot be rational.",
         "m": "R1",
         "rules": [
          [
           "Irrational number",
           "cannot be written as a fraction of whole numbers: its decimal never ends and never repeats",
           "a real number that is not rational"
          ]
         ],
         "y": "A fraction's long division has only so many remainders, so its decimal must stop or repeat."
        },
        {
         "w": "$\\sqrt[3]{5}$ is irrational",
         "r": "State the conclusion.",
         "m": "AG"
        },
        {
         "k": "Since $1^3 < 5 < 2^3$, the number lies between $1$ and $2$, where there is no integer."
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
         "p": "With leading coefficient $1$, an integer solution divides $4$. Try each positive one."
        },
        {
         "w": "The solution is $1$, $2$ or $4$",
         "r": "These are the positive factors of $4$.",
         "m": "M1",
         "rules": [
          [
           "Rational root theorem",
           "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
           "the constant term is $4$"
          ]
         ],
         "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
        },
        {
         "w": "$1 + k + 4 = 0$ gives $k = -5$, and $8 + 2k + 4 = 0$ gives $k = -6$",
         "r": "Substitute $x = 1$ and $x = 2$.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "the value makes the equation true"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "w": "$64 + 4k + 4 = 0$ gives $k = -17$",
         "r": "Substitute $x = 4$. All three values of $k$ are integers.",
         "m": "A1"
        },
        {
         "k": "For $k = -17$, $4^3 - 17(4) + 4 = 64 - 68 + 4$ is zero."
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
       "ok": false,
       "y": "Forgot that a solution can be repeated."
      },
      {
       "t": "It has $5$ real solutions",
       "fb": "Some of the solutions can be imaginary.",
       "ok": false,
       "y": "Assumed that all complex solutions are real."
      },
      {
       "t": "It has at most $5$ solutions, and possibly none",
       "fb": "Every polynomial of degree $1$ or more has at least one complex zero.",
       "ok": false,
       "y": "Mixed up the count of complex solutions with a limit on real ones."
      },
      {
       "t": "It has exactly $5$ complex solutions, counting repeats",
       "fb": "The number of solutions equals the degree.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The theorem counts solutions among all complex numbers, with repeats."
      },
      {
       "w": "The degree of $x^5 - 4x^2 + 1$ is $5$",
       "r": "Find the highest power."
      },
      {
       "w": "$5$ complex solutions, counting repeats",
       "r": "Real solutions are complex numbers too.",
       "rules": [
        [
         "Fundamental theorem of algebra",
         "a polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counting repeats",
         "$n = 5$"
        ]
       ],
       "y": "Every such polynomial has at least one complex zero. Divide its factor out and repeat on what is left, $n$ times in all."
      },
      {
       "f": "[[plot -2 3 -6 8 | fn x^5-4*x^2+1 | step 1 2]]",
       "c": "The graph shows $3$ real solutions. The other $2$ are not real."
      },
      {
       "k": "A simple case: $x^2 = 0$ has degree $2$ and the solution $0$ counted twice."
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
       "ok": false,
       "y": "Changed both signs instead of only the sign of the root."
      },
      {
       "t": "No other zero is certain",
       "fb": "With rational coefficients the conjugate is certain.",
       "ok": false,
       "y": "Did not know that the conjugate is forced."
      },
      {
       "t": "$4 + \\sqrt7$",
       "fb": "Irrational zeros of this form come in conjugate pairs when the coefficients are rational.",
       "ok": true
      },
      {
       "t": "$-4 - \\sqrt7$",
       "fb": "The $4$ keeps its sign.",
       "ok": false,
       "y": "Changed the sign of the rational part."
      }
     ],
     "sol": [
      {
       "p": "Irrational zeros come from a $\\pm$ sign, so the partner flips the sign of the root part."
      },
      {
       "w": "$x = 4 \\pm \\sqrt7$",
       "r": "The $\\pm$ in the quadratic formula gives irrational zeros in pairs.",
       "rules": [
        [
         "Surd pairs",
         "with rational coefficients, a zero $\\sqrt{k}$ brings the zero $-\\sqrt{k}$",
         "the root part is $\\sqrt7$"
        ]
       ],
       "y": "$(x - \\sqrt{k})(x + \\sqrt{k}) = x^2 - k$ has no roots in it, while a single factor would leave one behind."
      },
      {
       "w": "Sum $= 8$ and product $= 16 - 7 = 9$",
       "r": "Check that the pair gives rational coefficients.",
       "rules": [
        [
         "Sum and product of solutions",
         "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
         "$r = 4 + \\sqrt7$ and $s = 4 - \\sqrt7$"
        ]
       ],
       "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
      },
      {
       "w": "$x^2 - 8x + 9$",
       "r": "Both coefficients are rational. With only one of the zeros this would not work."
      },
      {
       "f": "[[plot -1 9 -9 11 | fn x^2-8*x+9 | pt 1.354,0 sw 4 − √7 | pt 6.646,0 se 4 + √7 | vd 4 | step 1 3]]",
       "c": "The zeros of $y = x^2 - 8x + 9$ are the same distance from $x = 4$."
      },
      {
       "k": "Completing the square, $(x - 4)^2 = 16 - 9 = 7$, which returns both numbers."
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
       "ok": false,
       "y": "Thought that imaginary zeros are impossible for cubics."
      },
      {
       "t": "$-3i$ must also be a zero, which makes four zeros",
       "fb": "A cubic has exactly three.",
       "ok": true
      },
      {
       "t": "All the zeros of a cubic must be real",
       "fb": "Only one of them must be real.",
       "ok": false,
       "y": "Believed that real coefficients force all the zeros to be real."
      },
      {
       "t": "The real zeros must be conjugates too",
       "fb": "The conjugate of a real number is itself.",
       "ok": false,
       "y": "Applied pairing to real numbers, where it changes nothing."
      }
     ],
     "sol": [
      {
       "p": "Real coefficients force imaginary zeros into pairs. Then count."
      },
      {
       "w": "$3i$ is a zero, so $-3i$ is a zero",
       "r": "The coefficients are real.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 0$, $q = 3$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "$2, \\; 5, \\; 3i, \\; -3i$",
       "r": "That makes four zeros."
      },
      {
       "w": "A cubic has exactly $3$ zeros",
       "r": "So these cannot all be zeros of a cubic.",
       "rules": [
        [
         "Fundamental theorem of algebra",
         "a polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counting repeats",
         "$n = 3$"
        ]
       ],
       "y": "Every such polynomial has at least one complex zero. Divide its factor out and repeat on what is left, $n$ times in all."
      },
      {
       "k": "A cubic can have the zeros $2$, $3i$ and $-3i$, which is three."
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
       "ok": false,
       "y": "Forgot that the count is odd, so one zero has no partner."
      },
      {
       "t": "$3$",
       "fb": "Three pairs of imaginary zeros are possible, which leaves one.",
       "ok": false,
       "y": "Allowed only two pairs when three are possible."
      },
      {
       "t": "$1$",
       "fb": "Imaginary zeros come in pairs, so at most $6$ of the $7$ are not real.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "Some of the zeros can be imaginary.",
       "ok": false,
       "y": "Assumed that all the zeros must be real."
      }
     ],
     "sol": [
      {
       "p": "Imaginary zeros come in pairs, and $7$ is odd."
      },
      {
       "f": "[[plot -3 3 -6 6 | fn 0.2x^7+x]]",
       "c": "An example with one real zero. The ends go in opposite directions, so the graph must cross the x-axis."
      },
      {
       "w": "$7 = 2 + 2 + 2 + 1$",
       "r": "Imaginary zeros come in pairs, so there can be $0$, $2$, $4$ or $6$ of them.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "each imaginary zero brings its partner"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "$7 - 6 = 1$",
       "r": "At least one zero is left, and it is real.",
       "rules": [
        [
         "Fundamental theorem of algebra",
         "a polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counting repeats",
         "$7$ zeros in all"
        ]
       ],
       "y": "Every such polynomial has at least one complex zero. Divide its factor out and repeat on what is left, $n$ times in all."
      },
      {
       "k": "The two ends of a degree $7$ graph point opposite ways, so it must cross the axis."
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
         "p": "Real coefficients mean that each imaginary zero brings its conjugate."
        },
        {
         "f": "[[geo auto 230 230 | arr -4.05,0 4.05,0 | arr 0,-4.05 0,4.05 | tag 4.05,0 e Re | tag 0,4.05 n Im | arr 0,0 0,-1 | dot 0,-1 | tag 0,-1 se −i | arr 0,0 0,1 | dot 0,1 | tag 0,1 nw ? | arr 0,0 2,3 | dot 2,3 | tag 2,3 e 2 + 3i | arr 0,0 2,-3 | dot 2,-3 | tag 2,-3 e ?]]",
         "c": "Reflect each zero in the real axis."
        },
        {
         "w": "$-i$ is a zero, so $i$ is a zero",
         "r": "Change the sign of the imaginary part.",
         "m": "A1",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "$p = 0$, $q = 1$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "w": "$2 + 3i$ is a zero, so $2 - 3i$ is a zero",
         "r": "Again only the imaginary part changes sign.",
         "m": "A1",
         "rules": [
          [
           "Complex conjugate",
           "the conjugate of $a + bi$ is $a - bi$",
           "$a = 2$, $b = 3$"
          ]
         ],
         "y": "The pair are mirror images in the real axis, so only the imaginary part changes sign."
        },
        {
         "k": "The four zeros match the degree $4$."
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
         "p": "Multiply the two factors of each conjugate pair. The $i$ disappears."
        },
        {
         "w": "$(x - i)(x + i) = x^2 + 1$",
         "r": "Multiply the factors for the first pair.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = i$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "Sum $= (2 + 3i) + (2 - 3i) = 4$ and product $= 4 - 9i^2 = 13$",
         "r": "Find the sum and the product of the second pair.",
         "m": "M1",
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
         "w": "$(x^2 + 1)(x^2 - 4x + 13)$",
         "r": "Build the second quadratic from the sum and product.",
         "m": "A1",
         "rules": [
          [
           "Sum and product of solutions",
           "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
           "sum $4$, product $13$"
          ]
         ],
         "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
        },
        {
         "k": "The second factor is $(x - 2)^2 + 9$, which is $0$ only at $x = 2 \\pm 3i$."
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
         "p": "A second zero comes free, as the conjugate. Then either build its quadratic factor or use the sum of the zeros."
        },
        {
         "h": "Method 1: Build the quadratic factor"
        },
        {
         "w": "$1 - 2i$ is a zero",
         "r": "The coefficients are real.",
         "m": "A1",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "$p = 1$, $q = 2$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "w": "Sum $= 2$ and product $= 1 - 4i^2 = 5$",
         "r": "Find the sum and the product of the pair.",
         "m": "M1"
        },
        {
         "w": "$x^2 - 2x + 5$ is a factor",
         "r": "Build it from the sum and the product.",
         "m": "A1",
         "rules": [
          [
           "Sum and product of solutions",
           "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
           "sum $2$, product $5$"
          ]
         ],
         "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
        },
        {
         "w": "$x^3 - 5x^2 + 11x - 15 = (x^2 - 2x + 5)(x - 3)$",
         "r": "The other factor starts with $x$ and ends with $-3$, since $5 \\times (-3) = -15$.",
         "m": "M1",
         "rules": [
          [
           "Equal polynomials",
           "two polynomials are equal for every $x$ only when the coefficients of each power are equal",
           "the leading terms and constants must agree"
          ]
         ],
         "y": "A difference in even one coefficient would give two different values for almost every $x$."
        },
        {
         "w": "$x = 3$",
         "r": "Set $x - 3$ equal to $0$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Sum of all the zeros"
        },
        {
         "w": "$1 - 2i$ is a zero",
         "r": "The coefficients are real.",
         "m": "A1",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "imaginary zeros pair up"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "w": "$x^3 - 5x^2 + 11x - 15 = (x - p)(x - q)(x - r)$",
         "r": "Let $p$, $q$ and $r$ be the three zeros.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "each zero gives a factor"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$p + q + r = 5$",
         "r": "Compare the $x^2$ terms: $-(p + q + r) = -5$.",
         "m": "A1",
         "rules": [
          [
           "Equal polynomials",
           "two polynomials are equal for every $x$ only when the coefficients of each power are equal",
           "match the $x^2$ coefficients"
          ]
         ],
         "y": "A difference in even one coefficient would give two different values for almost every $x$."
        },
        {
         "w": "$(1 + 2i) + (1 - 2i) + r = 5$",
         "r": "Substitute the two zeros you know.",
         "m": "M1"
        },
        {
         "w": "$r = 3$",
         "r": "Subtract $2$ from both sides.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -2 6 -18 14 | fn x^3-5x^2+11x-15 | pt 3,0 nw 3 | tag 1.1,-14 e zeros: p = 1 + 2i, q = 1 − 2i, r = 3]]",
         "c": "The only x-intercept is the real zero, 3."
        },
        {
         "k": "At $x = 3$ the cubic is $27 - 45 + 33 - 15 = 0$."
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
         "p": "Rational coefficients pair up both kinds of zero, the surd and the imaginary."
        },
        {
         "w": "$1 - \\sqrt3$ is also a zero",
         "r": "The partner of an irrational zero of this form.",
         "m": "R1",
         "rules": [
          [
           "Surd pairs",
           "with rational coefficients, a zero $\\sqrt{k}$ brings the zero $-\\sqrt{k}$",
           "the root part is $\\sqrt3$"
          ]
         ],
         "y": "$(x - \\sqrt{k})(x + \\sqrt{k}) = x^2 - k$ has no roots in it, while a single factor would leave one behind."
        },
        {
         "w": "$-2i$ is also a zero",
         "r": "The partner of an imaginary zero.",
         "m": "",
         "rules": [
          [
           "Conjugate roots",
           "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
           "$p = 0$, $q = 2$"
          ]
         ],
         "y": "The quadratic formula adds and subtracts the same imaginary number."
        },
        {
         "w": "$4$ zeros, so the degree is $4$",
         "r": "The smallest degree equals the number of zeros.",
         "m": "A1",
         "rules": [
          [
           "Fundamental theorem of algebra",
           "a polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counting repeats",
           "$4$ zeros need degree $4$"
          ]
         ],
         "y": "Every such polynomial has at least one complex zero. Divide its factor out and repeat on what is left, $n$ times in all."
        },
        {
         "k": "A cubic has room for only three of these four numbers."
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
         "p": "Make one quadratic from each pair. The value $P(0) = 16$ fixes the constant in front."
        },
        {
         "w": "Sum $= 2$ and product $= 1 - 3 = -2$, so $x^2 - 2x - 2$",
         "r": "Use the pair $1 \\pm \\sqrt3$.",
         "m": "A1",
         "rules": [
          [
           "Sum and product of solutions",
           "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
           "sum $2$, product $-2$"
          ]
         ],
         "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
        },
        {
         "w": "$(x - 2i)(x + 2i) = x^2 + 4$",
         "r": "Multiply the factors for $\\pm 2i$.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 2i$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$P(x) = a(x^2 - 2x - 2)(x^2 + 4)$",
         "r": "Call the constant in front $a$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "each pair gives a quadratic factor"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$P(0) = -8a = 16$, so $a = -2$",
         "r": "Use the given value.",
         "m": ""
        },
        {
         "w": "$P(x) = -2x^4 + 4x^3 - 4x^2 + 16x + 16$",
         "r": "Expand to $x^4 - 2x^3 + 2x^2 - 8x - 8$, then multiply by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "each term times $-2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "f": "[[plot -3 4 -20 40 | fn -2x^4+4x^3-4x^2+16x+16 | pt -0.732,0 nw 1 − √3 | pt 2.732,0 ne 1 + √3 | pt 0,16 w (0, 16) | tag -2.8,34 e a = −2]]",
         "c": ""
        },
        {
         "k": "At $x = 0$ the standard form gives $16$, and at $x = 2$ it is $-32 + 32 - 16 + 32 + 16 = 32$."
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
       "ok": false,
       "y": "Treated the sum on the left as a single cube."
      },
      {
       "t": "Factor by grouping",
       "fb": "$x^2(x + 6)$ and $3x - 10$ share no bracket.",
       "ok": false,
       "y": "Tried grouping without checking for a common bracket."
      },
      {
       "t": "Use the quadratic formula",
       "fb": "It works only for degree $2$.",
       "ok": false,
       "y": "Used a tool that only applies to quadratics."
      },
      {
       "t": "Test the factors of $10$, starting with $x = 1$",
       "fb": "$1 + 6 + 3 - 10 = 0$, so $x = 1$ works immediately.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The constant $-10$ has few factors. Testing them is the fastest way in."
      },
      {
       "w": "$P(1) = 1 + 6 + 3 - 10 = 0$",
       "r": "Let $P$ be the left side, written $P(x)$. Test the factors of $10$, easiest first. So $x - 1$ is a factor.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r = 1$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$(x - 1)(x^2 + 7x + 10) = 0$",
       "r": "Divide by $x - 1$.",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = 1$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "$(x - 1)(x + 2)(x + 5) = 0$",
       "r": "Factor the quadratic. The solutions are $1$, $-2$ and $-5$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 2$, $q = 5$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[plot -7 3 -20 20 | fn x^3+6*x^2+3*x-10 | pt -5,0 nw (−5, 0) | pt -2,0 ne (−2, 0) | pt 1,0 se (1, 0) | tag -6.2,14 e y = P(x) | step 1 5]]",
       "c": "Let $P$ be the polynomial. The graph crosses at all three solutions."
      },
      {
       "k": "The solutions add to $-6$, the opposite of the coefficient of $x^2$."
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
       "ok": false,
       "y": "Lowered the degree by two after removing one linear factor."
      },
      {
       "t": "Nothing, because one zero is enough",
       "fb": "A quartic has four zeros, counting repeats.",
       "ok": false,
       "y": "Thought that finding one zero solves the whole equation."
      },
      {
       "t": "A cubic equation",
       "fb": "Dividing by a linear factor lowers the degree by one.",
       "ok": true
      },
      {
       "t": "The same quartic",
       "fb": "Use the quotient, which has a lower degree.",
       "ok": false,
       "y": "Forgot to move on to the quotient."
      }
     ],
     "sol": [
      {
       "p": "Each linear factor you divide out lowers the degree by one."
      },
      {
       "w": "$P(x) = (x - r)Q(x)$",
       "r": "Let $P$ be the quartic and let $Q$ be the quotient.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r$ is the zero you found"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "Degree of $Q$: $\\; 4 - 1 = 3$",
       "r": "So $Q(x) = 0$ is a cubic equation.",
       "rules": [
        [
         "Degree of a product",
         "degrees add: $x^m \\cdot x^n = x^{m+n}$",
         "$1 + 3 = 4$"
        ]
       ],
       "y": "The highest power of the product comes from multiplying the highest power of each factor."
      },
      {
       "k": "Dividing $x^4 - 1$ by $x - 1$ leaves $x^3 + x^2 + x + 1$, a cubic."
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
       "ok": false,
       "y": "Thought that the missing solution had to be imaginary, without factoring."
      },
      {
       "t": "$x = 4$",
       "fb": "$64 \\ne 16$.",
       "ok": false,
       "y": "Took the $4$ in $4x$ to be a solution without testing it."
      },
      {
       "t": "Nothing",
       "fb": "A cubic has three zeros, and only two are given.",
       "ok": false,
       "y": "Accepted the two solutions left after dividing by the variable."
      }
     ],
     "sol": [
      {
       "p": "Dividing by $x$ is only safe when $x$ cannot be $0$. Move everything to one side."
      },
      {
       "f": "[[plot -4 4 -14 14 | fn x^3 | dash 4,0 | pt -2,-8 e | pt 0,0 se | pt 2,8 w]]",
       "c": "The graphs of y = x³ and y = 4x meet three times, including at x = 0."
      },
      {
       "w": "$x^3 - 4x = 0$",
       "r": "Move every term to one side. Do not divide by $x$, because $x$ could be $0$."
      },
      {
       "w": "$x(x^2 - 4) = x(x - 2)(x + 2) = 0$",
       "r": "Take out $x$, then split the bracket.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x = 0$, $x = 2$ or $x = -2$",
       "r": "Set each factor equal to $0$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "three factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At $x = 0$ both sides are $0$, so it really is a solution."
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
       "ok": false,
       "y": "Counted only the zero that can be seen on a graph."
      },
      {
       "t": "Three real",
       "fb": "The quadratic factor has no real zeros.",
       "ok": false,
       "y": "Assumed that every factor gives real zeros."
      },
      {
       "t": "Two real and one imaginary",
       "fb": "Imaginary zeros come in pairs for real coefficients.",
       "ok": false,
       "y": "Thought that an imaginary zero can come alone."
      },
      {
       "t": "One real and two imaginary",
       "fb": "The discriminant of the quadratic is $16 - 28 = -12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "One factor is linear. Test the quadratic with its discriminant."
      },
      {
       "f": "[[plot -6 4 -30 20 | fn (x-2)(x^2+4x+7) | pt 2,0 nw 2]]",
       "c": "There is one real zero."
      },
      {
       "w": "$x - 2 = 0$ gives $x = 2$",
       "r": "The first factor gives one real zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "one factor must be $0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$\\Delta = 4^2 - 4(1)(7) = -12$",
       "r": "The discriminant of the quadratic is negative, so its zeros are imaginary.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$\\Delta < 0$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$x = \\dfrac{-4 \\pm \\sqrt{-12}}{2} = -2 \\pm i\\sqrt3$",
       "r": "Solve the quadratic, using $\\sqrt{-12} = 2\\sqrt3\\,i$.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = 4$, $c = 7$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "The quadratic is $(x + 2)^2 + 3$, which is positive for every real $x$."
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
         "p": "Find one zero among the factors of $24$, divide, then factor the quadratic."
        },
        {
         "w": "$P(2) = 8 - 12 - 20 + 24 = 0$, so $x - 2$ is a factor",
         "r": "Let $P$ be the cubic, written $P(x)$. Note that $P(1) = 12$, so $1$ is not a zero.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 2$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$\\begin{array}{r|rrrr} 2 & 1 & -3 & -10 & 24 \\\\ & & 2 & -2 & -24 \\\\ \\hline & 1 & -1 & -12 & 0 \\end{array}$, so $(x - 2)(x^2 - x - 12)$",
         "r": "Divide by $x - 2$.",
         "m": "A1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 2$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$(x - 2)(x - 4)(x + 3)$",
         "r": "Two numbers with product $-12$ and sum $-1$ are $-4$ and $3$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -4$, $q = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 2$, $x = 4$ and $x = -3$",
         "r": "Set each factor equal to $0$.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 6 -15 40 | fn x^3-3x^2-10x+24 | pt -3,0 nw −3 | pt 2,0 sw 2 | pt 4,0 se 4 | tag -4.6,32 e y = P(x)]]",
         "c": ""
        },
        {
         "k": "The zeros add to $3$, the opposite of the coefficient of $x^2$."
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
         "p": "Find zeros one at a time. A zero can work twice, so test it again."
        },
        {
         "w": "$P(1) = 1 - 1 - 7 + 13 - 6 = 0$, so $x - 1$ is a factor",
         "r": "Test the factors of $6$.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 1$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$\\begin{array}{r|rrrrr} 1 & 1 & -1 & -7 & 13 & -6 \\\\ & & 1 & 0 & -7 & 6 \\\\ \\hline & 1 & 0 & -7 & 6 & 0 \\end{array}$, so $(x - 1)(x^3 - 7x + 6)$",
         "r": "Divide by $x - 1$.",
         "m": "A1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 1$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$1 - 7 + 6 = 0$, so $x - 1$ is a factor of the cubic too",
         "r": "Test $x = 1$ again in $x^3 - 7x + 6$.",
         "m": "M1"
        },
        {
         "w": "$\\begin{array}{r|rrrr} 1 & 1 & 0 & -7 & 6 \\\\ & & 1 & 1 & -6 \\\\ \\hline & 1 & 1 & -6 & 0 \\end{array}$, so $(x - 1)^2(x^2 + x - 6)$",
         "r": "Divide again. Keep a $0$ for the missing $x^2$ term.",
         "m": "A1"
        },
        {
         "w": "$(x - 1)^2(x - 2)(x + 3)$",
         "r": "Two numbers with product $-6$ and sum $1$ are $3$ and $-2$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -2$, $q = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 1$ (twice), $x = 2$ and $x = -3$",
         "r": "There are four zeros, counting the repeat.",
         "m": "A1",
         "rules": [
          [
           "Fundamental theorem of algebra",
           "a polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counting repeats",
           "degree $4$, four zeros"
          ]
         ],
         "y": "Every such polynomial has at least one complex zero. Divide its factor out and repeat on what is left, $n$ times in all."
        },
        {
         "f": "[[plot -4 3 -40 12 | fn x^4-x^3-7x^2+13x-6 | pt -3,0 ne −3 | pt 1,0 n 1 | pt 2,0 se 2]]",
         "c": "The graph touches the axis at 1, the repeated zero."
        },
        {
         "k": "The four zeros $1$, $1$, $2$, $-3$ multiply to $-6$, the constant term."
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
         "p": "A factor gives a zero, so evaluate at $3$."
        },
        {
         "w": "$P(3) = 2(81) - 5(27) + 5(9) - 20(3) - 12$",
         "r": "Substitute $x = 3$.",
         "m": "M1"
        },
        {
         "w": "$P(3) = 162 - 135 + 45 - 60 - 12 = 0$",
         "r": "Add the terms.",
         "m": "A1"
        },
        {
         "w": "$x - 3$ is a factor",
         "r": "A zero of $P$ gives a factor.",
         "m": "AG",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "$r = 3$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "k": "Dividing the constant $-12$ by $-3$ gives the whole number $4$, as a factor would."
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
         "p": "Divide out $x - 3$. The cubic left over can be grouped."
        },
        {
         "w": "$\\begin{array}{r|rrrrr} 3 & 2 & -5 & 5 & -20 & -12 \\\\ & & 6 & 3 & 24 & 12 \\\\ \\hline & 2 & 1 & 8 & 4 & 0 \\end{array}$, so $P(x) = (x - 3)(2x^3 + x^2 + 8x + 4)$",
         "r": "Divide by $x - 3$.",
         "m": "M1",
         "rules": [
          [
           "Synthetic division",
           "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
           "$r = 3$"
          ]
         ],
         "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
        },
        {
         "w": "$2x^3 + x^2 + 8x + 4 = x^2(2x + 1) + 4(2x + 1)$",
         "r": "Group the cubic in pairs.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the common bracket is $2x + 1$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$P(x) = (x - 3)(2x + 1)(x^2 + 4)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$x = 3$, $x = -\\tfrac12$ and $x = \\pm 2i$",
         "r": "Set each factor equal to $0$. From $x^2 = -4$, $x = \\pm 2i$.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$k = 4$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "k": "The imaginary zeros form a conjugate pair, as real coefficients require."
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
         "p": "One factor is always positive, so it cannot change the sign."
        },
        {
         "w": "$x^2 + 4 > 0$ for all real $x$, so $(x - 3)(2x + 1) < 0$",
         "r": "Divide both sides by the positive factor.",
         "m": "M1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "$x^2 + 4$ is at least $4$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot -2 4 -50 30 | fn 2x^4-5x^3+5x^2-20x-12 | under 2x^4-5x^3+5x^2-20x-12 ; -0.5 3 | pt -0.5,0 sw −½ | pt 3,0 nw 3]]",
         "c": "The graph crosses the axis at the zeros, so the sign can only change there."
        },
        {
         "w": "$-\\tfrac12 < x < 3$",
         "r": "The parabola $(x - 3)(2x + 1)$ opens upward, so it is negative between its zeros.",
         "m": "A1",
         "rules": [
          [
           "Sign of a quadratic",
           "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
           "zeros $-\\tfrac12$ and $3$"
          ]
         ],
         "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
        },
        {
         "k": "At $x = 0$ the value of $P$ is $-12$, and at $x = 4$ it is $180$."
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
       "ok": false,
       "y": "Got the sign inside the factor wrong."
      },
      {
       "t": "$(x - 2)^3$",
       "fb": "An odd power changes sign, so the graph crosses.",
       "ok": false,
       "y": "Took a higher power to behave like a square."
      },
      {
       "t": "$(x - 2)$",
       "fb": "A single factor makes the graph cross the axis.",
       "ok": false,
       "y": "Chose a factor that changes sign."
      }
     ],
     "sol": [
      {
       "p": "Touching means that the sign stays the same on both sides. Which powers do that?"
      },
      {
       "f": "[[plot -1 5 -2 8 | fn (x-2)^2 | pt 2,0 s 2]]",
       "c": "The simplest example, y = (x − 2)²."
      },
      {
       "w": "$(x - 2)^2 \\ge 0$ on both sides of $2$",
       "r": "A square is never negative, so this factor does not change sign.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "the square of $x - 2$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "The graph stays on one side of the axis",
       "r": "It touches at $x = 2$ and turns back. The zero has multiplicity $2$.",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "the power is even"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$(x - 2)^1$ changes sign at $2$",
       "r": "A single factor would make the graph cross."
      },
      {
       "k": "Just left and right of $2$, such as $1.9$ and $2.1$, the square is $0.01$ both times."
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
       "ok": false,
       "y": "Took an intercept's sign straight into the factor."
      },
      {
       "t": "$y = (x + 2)(x + 1)(x - 2) - 4$",
       "fb": "Subtracting $4$ would move the intercepts.",
       "ok": false,
       "y": "Subtracted the $y$-intercept instead of scaling."
      },
      {
       "t": "$y = a(x + 2)(x - 2)$",
       "fb": "This leaves out the intercept $-1$.",
       "ok": false,
       "y": "Skipped one of the three crossings."
      },
      {
       "t": "$y = a(x + 2)(x + 1)(x - 2)$",
       "fb": "Each $x$-intercept $r$ gives a factor $x - r$. The point $(0, -4)$ then gives $a$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each crossing gives a factor. A constant in front is fixed by one more point."
      },
      {
       "f": "[[plot -4 4 -9 9 | fn (x+2)*(x+1)*(x-2) | tag -2,0 nw x + 2 | tag -1,0 ne x + 1 | tag 2,0 se x − 2 | dots -2,0 -1,0 2,0 | pt 0,-4 se (0, −4)]]",
       "c": "Each crossing gives a factor. The $y$-intercept gives the number in front."
      },
      {
       "w": "$x$-intercepts $-2$, $-1$ and $2$",
       "r": "Read them from the graph. Each intercept $r$ gives a factor $x - r$.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r = -2$, $-1$, $2$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$y = a(x + 2)(x + 1)(x - 2)$",
       "r": "Call the constant in front $a$, because many cubics have these intercepts."
      },
      {
       "w": "$a(2)(1)(-2) = -4$, so $a = 1$",
       "r": "Substitute the point $(0, -4)$.",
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
       "k": "With $a = 1$, the value at $x = 1$ is $-6$, which agrees with a point below the axis there."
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
       "ok": false,
       "y": "Looked only at the first factor."
      },
      {
       "t": "$-1 < x < 3$",
       "fb": "Test $x = 0$: $f(0) = -3$.",
       "ok": false,
       "y": "Chose the interval between the zeros, where the graph is below."
      },
      {
       "t": "$x < -1$ or $x > 3$",
       "fb": "The graph does not change sign at $x = -1$. For $x < -1$ it is negative.",
       "ok": false,
       "y": "Let the graph change sign at the double zero."
      }
     ],
     "sol": [
      {
       "p": "Find which factor can change sign. The squared one cannot."
      },
      {
       "f": "[[plot -3 5 -12 10 | fn (x+1)^2(x-3) | under (x+1)^2(x-3) ; 3 5 | pt -1,0 n −1 | pt 3,0 nw 3]]",
       "c": ""
      },
      {
       "w": "$(x + 1)^2 \\ge 0$ for every $x$",
       "r": "A square is never negative, so it does not decide the sign.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "the square of $x + 1$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "$f(x) > 0$ when $x - 3 > 0$",
       "r": "The sign of $f$ is the sign of $x - 3$.",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "no sign change at $-1$"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$f(-2) = -5$, $\\;f(0) = -3$, $\\;f(4) = 25$",
       "r": "Check one value in each interval."
      },
      {
       "k": "Only the value taken to the right of $3$ came out positive."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A graph crosses the $x$-axis at $x = -3$ and $x = 1$, touches it at $x = 4$, and has no other $x$-intercepts. What is the least possible degree?",
     "hint": "sketch",
     "opts": [
      {
       "t": "$2$",
       "fb": "There are three different zeros.",
       "ok": false,
       "y": "Counted the three intercepts as two."
      },
      {
       "t": "$4$",
       "fb": "Two single factors and one squared factor give $1 + 1 + 2$.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "Degree $5$ is not possible here without another factor. The least is $4$.",
       "ok": false,
       "y": "Added a factor that nothing in the description calls for."
      },
      {
       "t": "$3$",
       "fb": "The point where it touches counts at least twice.",
       "ok": false,
       "y": "Counted the touching point once."
      }
     ],
     "sol": [
      {
       "p": "Each intercept uses up at least one degree. Touching uses at least two."
      },
      {
       "f": "[[plot -5 6 -40 60 | fn (x+3)(x-1)(x-4)^2/3 | pt -3,0 sw −3 | pt 1,0 se 1 | pt 4,0 s 4]]",
       "c": "An example of degree 4: (x + 3)(x − 1)(x − 4)², multiplied by a constant."
      },
      {
       "w": "Crosses at $-3$ and at $1$: $\\;(x + 3)(x - 1)$",
       "r": "Crossing needs an odd multiplicity, which is at least $1$.",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "odd powers cross, even powers touch"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "Touches at $4$: $\\;(x - 4)^2$",
       "r": "Touching needs an even multiplicity, which is at least $2$."
      },
      {
       "w": "$1 + 1 + 2 = 4$",
       "r": "Add the multiplicities to get the degree.",
       "rules": [
        [
         "Degree of a product",
         "degrees add: $x^m \\cdot x^n = x^{m+n}$",
         "degrees add"
        ]
       ],
       "y": "The highest power of the product comes from multiplying the highest power of each factor."
      },
      {
       "k": "Degree $3$ would leave only one for the point where the graph touches."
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
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the $x$-intercepts, and say whether the graph crosses or touches the axis at each one.",
       "sol": [
        {
         "p": "Each factor gives an intercept, and its exponent tells you what happens there."
        },
        {
         "w": "$x = -2$ from a single factor, so the graph crosses",
         "r": "Set $x + 2 = 0$. An odd multiplicity means that the sign changes.",
         "m": "A1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "the power is $1$"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "w": "$x = 1$ from a squared factor, so the graph touches",
         "r": "Set $(x - 1)^2 = 0$. An even multiplicity means that the sign does not change.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = 0$ at $-2$ and $1$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "k": "Values are $-48$ at $-3$, $6$ at $0$ and $12$ at $2$: one sign change."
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
         "p": "Put $x = 0$ for the intercept, and add the exponents for the degree."
        },
        {
         "w": "$f(0) = 3(2)(1) = 6$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Intercepts",
           "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
           "the $y$-intercept is $f(0)$"
          ]
         ],
         "y": "Every point on an axis has no distance from that axis."
        },
        {
         "w": "$1 + 2 = 3$, so the degree is $3$",
         "r": "Add the multiplicities of the factors.",
         "m": "A1",
         "rules": [
          [
           "Degree of a product",
           "degrees add: $x^m \\cdot x^n = x^{m+n}$",
           "$x^1 \\cdot x^2 = x^3$"
          ]
         ],
         "y": "The highest power of the product comes from multiplying the highest power of each factor."
        },
        {
         "k": "The leading term is $3x \\cdot x^2 = 3x^3$."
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
         "p": "Only the factor with an odd power can change the sign. Watch the point where $f$ is zero."
        },
        {
         "w": "$3(x - 1)^2 \\ge 0$, so $f(x) > 0$ needs $x + 2 > 0$",
         "r": "The other factor never turns negative.",
         "m": "M1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "the square of $x - 1$"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot -4 4 -14 24 | fn 3(x+2)(x-1)^2 | under 3(x+2)(x-1)^2 ; -2 4 | pt -2,0 nw −2 | pt 1,0 s 1 | pt 0,6 w (0, 6)]]",
         "c": "At $x = 1$ the graph only touches the axis, so it does not change sign there."
        },
        {
         "w": "$x > -2$, $x \\ne 1$",
         "r": "Leave out $x = 1$, because $f(1) = 0$ is not greater than $0$.",
         "m": "A1"
        },
        {
         "k": "At $x = -3$ the value is negative, and at $x = 0$ and $x = 2$ it is positive."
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
         "p": "Build one factor for each intercept, squared where the graph touches."
        },
        {
         "w": "$(x + 1)^2$, $\\;(x - 3)$ and $(x + 2)$",
         "r": "The graph touches at $-1$, so that factor is squared. It crosses at $3$ and at $-2$.",
         "m": "M1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "touching needs an even power"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "w": "$y = a(x + 1)^2(x - 3)(x + 2)$",
         "r": "Multiply by the unknown constant.",
         "m": "A1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "each zero gives a factor"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "k": "The degree is $2 + 1 + 1$, which is $4$, a quartic."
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
         "p": "Use the $y$-intercept to find $a$, then substitute $x = 1$."
        },
        {
         "w": "$-3 = a(1)^2(-3)(2) = -6a$",
         "r": "Substitute the point $(0, -3)$ from the graph.",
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
         "w": "$a = \\tfrac12$",
         "r": "Divide both sides by $-6$.",
         "m": "A1"
        },
        {
         "w": "$y = \\tfrac12(2)^2(-2)(3) = -12$",
         "r": "Substitute $x = 1$.",
         "m": "A1"
        },
        {
         "f": "[[plot -4 4 -20 8 | 0.5,0.5,-3.5,-6.5,-3 | pt -2,0 sw −2 | pt -1,0 n −1 | pt 3,0 nw 3 | pt 1,-12 w (1, −12)]]",
         "c": ""
        },
        {
         "k": "The leading term $\\tfrac12 x^4$ rises at both ends, as the graph shows."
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
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find $a$ and $k$.",
       "sol": [
        {
         "p": "Two points give two equations. Look for the product $ak$ in both."
        },
        {
         "f": "[[plot -1 5 -6 14 | noxt | fn -(x-2)^2(x-3) | pt 0,12 e (0, 12) | pt 1,2 w (1, 2) | pt 2,0 s 2 | pt 3,0 ne k]]",
         "c": "The square factor means the graph touches the axis at $2$. It crosses at $k$, which is not known yet."
        },
        {
         "w": "$a(-2)^2(0 - k) = 12$, so $ak = -3$",
         "r": "Substitute the point $(0, 12)$.",
         "m": "M1",
         "rules": [
          [
           "Point on a line",
           "a point is on a line when its coordinates make the equation true",
           "both points are on the curve"
          ]
         ],
         "y": "The line is the picture of every pair $(x, y)$ that satisfies the equation."
        },
        {
         "w": "$a(-1)^2(1 - k) = 2$, so $a - ak = 2$",
         "r": "Substitute the point $(1, 2)$ and expand.",
         "m": "A1"
        },
        {
         "w": "$a + 3 = 2$, so $a = -1$",
         "r": "Replace $ak$ with $-3$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "the value of $ak$ goes into the second equation"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$k = 3$",
         "r": "Substitute $a = -1$ into $ak = -3$.",
         "m": "A1"
        },
        {
         "k": "With these values $P(x) = -(x - 2)^2(x - 3)$ gives $12$ at $0$ and $2$ at $1$."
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
         "p": "Read the multiplicities for the intercepts and the leading term for the ends."
        },
        {
         "w": "$P(x) = -(x - 2)^2(x - 3)$, so it touches at $x = 2$ and crosses at $x = 3$",
         "r": "The multiplicities are $2$ (even) and $1$ (odd).",
         "m": "A1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "$(x - 2)^2$ is an even power"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "w": "Leading term $-x^3$, so up on the left and down on the right",
         "r": "The degree is odd and the leading coefficient is negative.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "odd degree"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "f": "[[plot -1 5 -6 14 | fn -(x-2)^2(x-3) | grid | pt 0,12 e (0, 12) | pt 1,2 w (1, 2) | pt 2,0 s 2 | pt 3,0 ne 3]]",
         "c": ""
        },
        {
         "k": "The values at $-1$ and at $4$ are $36$ and $-4$, matching the two ends."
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
         "p": "The squared factor is never negative, so only $-(x - 3)$ decides the sign."
        },
        {
         "w": "$-(x - 3) \\ge 0$, or $x = 2$",
         "r": "Where the square is positive, the other factor must not be negative. At $x = 2$, $P$ is $0$.",
         "m": "M1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "no sign change at $2$"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "f": "[[plot -1 5 -6 14 | fn -(x-2)^2(x-3) | under -(x-2)^2(x-3) ; -1 3 | pt 2,0 s 2 | pt 3,0 ne 3]]",
         "c": "The graph is on or above the axis up to $x = 3$."
        },
        {
         "w": "$x \\le 3$",
         "r": "Multiply $-(x - 3) \\ge 0$ by $-1$ and reverse the inequality. This includes $x = 2$.",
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
         "k": "Testing $0$ and $5$ gives $P(0) = 12$ above the axis and $P(5) = -18$ below it."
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
       "ok": false,
       "y": "Assumed that a graph from low to high never turns."
      },
      {
       "t": "$f(2) = 1$",
       "fb": "The theorem does not give the value halfway.",
       "ok": false,
       "y": "Assumed that the graph is a straight line."
      },
      {
       "t": "$f$ has exactly one zero between $1$ and $3$",
       "fb": "The graph could cross three times.",
       "ok": false,
       "y": "Turned \"at least one\" into \"exactly one\"."
      }
     ],
     "sol": [
      {
       "p": "The two values have opposite signs, so the graph has to cross the axis in between."
      },
      {
       "f": "[[plot -1 5 -7 9 | fn 5x-9 | pt 1,-4 e (1, −4) | pt 3,6 e (3, 6) | ha 0 | pt 1.8,0 nw c]]",
       "c": "The simplest example. A graph with no breaks must cross the x-axis to get from (1, −4) to (3, 6)."
      },
      {
       "w": "$f$ is continuous",
       "r": "Every polynomial is continuous. Its graph has no breaks."
      },
      {
       "w": "$-4 < 0 < 6$",
       "r": "The height $0$ is between $f(1)$ and $f(3)$."
      },
      {
       "w": "$f(c) = 0$ for at least one $c$ between $1$ and $3$",
       "r": "Call such an input $c$.",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "$a = 1$, $b = 3$, $k = 0$"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "k": "A cubic can go from $-4$ to $6$ while crossing three times, so only \"at least one\" is safe."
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
       "ok": false,
       "y": "Limited the theorem to one family of functions."
      },
      {
       "t": "The function is continuous on the interval",
       "fb": "The graph must have no breaks or jumps.",
       "ok": true
      },
      {
       "t": "The function has a zero",
       "fb": "This is what you want to show, not a condition.",
       "ok": false,
       "y": "Took the conclusion to be the condition."
      },
      {
       "t": "The function is increasing",
       "fb": "The theorem also works for functions that rise and fall.",
       "ok": false,
       "y": "Added a condition about direction that is not needed."
      }
     ],
     "sol": [
      {
       "p": "Think about what could let a graph jump from below the axis to above it without touching."
      },
      {
       "f": "[[plot -1 7 -4 5 | fn 0.25*(x-1)^2-2 ; 1 5.5 | dots 1,-2 5.5,3.0625 | ha 1 | dots 4.464,1 | tag 1,-2 s a | tag 5.5,3.06 ne b]]",
       "c": "With no gap, the curve must cross every height between its ends."
      },
      {
       "w": "Continuous on $[a, b]$",
       "r": "Let $a$ and $b$ be the ends. The graph has no breaks or jumps between them.",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "the first condition"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "w": "Every polynomial is continuous",
       "r": "So every polynomial meets this condition on any interval."
      },
      {
       "k": "A step from $-1$ straight to $1$ has no zero, and it is exactly the jump that the condition rules out."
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
       "ok": false,
       "y": "Treated the place where $f$ has no value as a zero."
      },
      {
       "t": "$f$ is not continuous at $x = 2$",
       "fb": "The graph jumps from below the axis to above it at an asymptote.",
       "ok": true
      },
      {
       "t": "The signs of $f(1)$ and $f(3)$ are the same",
       "fb": "They are different.",
       "ok": false,
       "y": "Misread the signs of the two values."
      },
      {
       "t": "The interval must start at $0$",
       "fb": "Any interval is allowed.",
       "ok": false,
       "y": "Invented a rule about where intervals start."
      }
     ],
     "sol": [
      {
       "p": "Before using the theorem, check that the graph has no break between the two points."
      },
      {
       "f": "[[plot -3 7 -5 5 | grid | rat 1,2,0 | pt 1,-1 sw (1, −1) | pt 3,1 ne (3, 1)]]",
       "c": "The graph jumps over the x-axis at x = 2, where f has no value."
      },
      {
       "w": "$x - 2 = 0$ at $x = 2$",
       "r": "$f$ is not defined there, and $2$ is between $1$ and $3$."
      },
      {
       "w": "$\\dfrac{1}{x - 2} = 0$ has no solution",
       "r": "A fraction is $0$ only when its numerator is $0$.",
       "rules": [
        [
         "Zero of a fraction",
         "$\\dfrac pq = 0$ when $p = 0$ and $q \\ne 0$",
         "the numerator is $1$"
        ]
       ],
       "y": "A fraction is $0$ only when there is nothing on top to share out."
      },
      {
       "w": "The theorem does not apply",
       "r": "It needs a function that is continuous on the whole interval.",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "$f$ is not continuous on $[1, 3]$"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "k": "At $x = 1.9$ the value is $-10$ and at $x = 2.1$ it is $10$, a jump past $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "$g$ is a polynomial with $g(0) = 2$ and $g(5) = 3$. What does the intermediate value theorem tell you about zeros of $g$ between $0$ and $5$?",
     "opts": [
      {
       "t": "There are two zeros",
       "fb": "This is possible, but it is not certain.",
       "ok": false,
       "y": "Took a possible case as certain."
      },
      {
       "t": "There are no zeros",
       "fb": "The graph could dip below the axis and come back.",
       "ok": false,
       "y": "Read \"no information\" as \"no zeros\"."
      },
      {
       "t": "Nothing. There may or may not be zeros",
       "fb": "$0$ is not between $2$ and $3$.",
       "ok": true
      },
      {
       "t": "There is exactly one zero",
       "fb": "The values have the same sign, so the theorem gives no zero.",
       "ok": false,
       "y": "Read equal signs as a single crossing."
      }
     ],
     "sol": [
      {
       "p": "The theorem only speaks about heights between the two end values."
      },
      {
       "f": "[[plot -1 6 -5 7 | fn 0.2x+2 ; -1 6 | fd x^2-4.8x+2 | pt 0,2 nw (0, 2) | pt 5,3 se (5, 3)]]",
       "c": "Two graphs through the same points. One has no zeros and the other has two."
      },
      {
       "w": "$2 > 0$ and $3 > 0$",
       "r": "Both values are positive, so $0$ is not between them."
      },
      {
       "w": "$g$ may have no zeros, or two",
       "r": "The graph could stay above the axis, or go below it and come back.",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "equal signs allow an even number of crossings"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$g(x) = 2.5$ has a solution",
       "r": "This is what the theorem does tell you, because $2 < 2.5 < 3$.",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "$k = 2.5$"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "k": "The two sketched graphs share both end points, yet only one of them reaches the axis."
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
         "p": "Show that the sign changes and that the function has no breaks."
        },
        {
         "w": "$f(2) = 2^3 - 4(2) - 2 = -2$ and $f(3) = 3^3 - 4(3) - 2 = 13$",
         "r": "Substitute both ends of the interval.",
         "m": "M1"
        },
        {
         "w": "$f$ is a polynomial, so it is continuous",
         "r": "You must state this condition.",
         "m": "R1"
        },
        {
         "w": "$f(2) < 0 < f(3)$",
         "r": "The signs are different.",
         "m": "A1"
        },
        {
         "w": "$f$ has a zero between $2$ and $3$",
         "r": "A continuous function with a sign change must pass through $0$.",
         "m": "AG",
         "rules": [
          [
           "Intermediate value theorem",
           "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
           "$a = 2$, $b = 3$, $k = 0$"
          ]
         ],
         "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
        },
        {
         "f": "[[plot -3 4 -8 14 | fn x^3-4x-2 | pt 2,-2 e (2, −2) | pt 3,13 w (3, 13) | pt 2.214,0 nw]]",
         "c": ""
        },
        {
         "k": "At $x = 2.5$ the value is $3.625$, so the zero lies in the left half."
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
         "p": "\"Significant figures\" means that a calculator root is expected."
        },
        {
         "w": "$x = 2.21$ $(2.21431\\ldots)$",
         "r": "Graph $y = x^3 - 4x - 2$ and use G-Solv, then ROOT. Take the root between $2$ and $3$.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = x^3 - 4x - 2$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "k": "Values at $2.21$ and $2.22$ have opposite signs, so a zero lies between them."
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
         "p": "Evaluate both ends and compare the signs."
        },
        {
         "w": "$f(1) = 1 - 3 + 5 = 3$ and $f(2) = 16 - 24 + 5 = -3$",
         "r": "Substitute both ends of the interval.",
         "m": "M1"
        },
        {
         "w": "$f$ is continuous, and $f(2) < 0 < f(1)$",
         "r": "$f$ is a polynomial, and its sign changes.",
         "m": "R1"
        },
        {
         "w": "$f$ has a zero between $1$ and $2$",
         "r": "The graph must meet the axis on the way.",
         "m": "AG",
         "rules": [
          [
           "Intermediate value theorem",
           "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
           "$a = 1$, $b = 2$, $k = 0$"
          ]
         ],
         "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
        },
        {
         "f": "[[plot -1 4 -5 10 | fn x^4-3x^3+5 | pt 1,3 ne (1, 3) | pt 2,-3 w (2, −3)]]",
         "c": ""
        },
        {
         "k": "The graph goes from a point above the axis to one the same distance below it."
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
         "p": "Test the middle and keep the half with the sign change. Do it twice."
        },
        {
         "w": "$f(1.5) = 5.0625 - 10.125 + 5 = -0.0625$",
         "r": "$f(1) > 0$ and $f(1.5) < 0$, so the zero is between $1$ and $1.5$.",
         "m": "M1",
         "rules": [
          [
           "Halving the interval",
           "test the midpoint, keep the half where the sign changes, and repeat",
           "the midpoint of $1$ and $2$ is $1.5$"
          ]
         ],
         "y": "A change of sign traps a zero, and each step makes the trap half as wide."
        },
        {
         "w": "$f(1.25) = 2.44140\\ldots - 5.85937\\ldots + 5 = 1.58$ $(1.58203\\ldots)$",
         "r": "Test the middle of the new interval.",
         "m": "A1"
        },
        {
         "w": "$1.25 < x < 1.5$",
         "r": "$f(1.25) > 0$ and $f(1.5) < 0$, so the sign changes in this half.",
         "m": "A1",
         "rules": [
          [
           "Intermediate value theorem",
           "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
           "a sign change on $[1.25, 1.5]$"
          ]
         ],
         "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
        },
        {
         "k": "A calculator puts this zero near $1.49$, inside the interval."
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
         "p": "Try the next integers until the sign changes back."
        },
        {
         "w": "$f(2) = -3$ and $f(3) = 81 - 81 + 5 = 5$",
         "r": "Test the next integers.",
         "m": "M1"
        },
        {
         "w": "Between $2$ and $3$",
         "r": "$f$ is continuous and $f(2) < 0 < f(3)$.",
         "m": "A1",
         "rules": [
          [
           "Intermediate value theorem",
           "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
           "$a = 2$, $b = 3$"
          ]
         ],
         "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
        },
        {
         "f": "[[plot -1 4 -5 10 | fn x^4-3x^3+5 | pt 2,-3 w (2, −3) | pt 3,5 w (3, 5)]]",
         "c": ""
        },
        {
         "k": "A quartic has at most four real zeros, and this is a different one from the zero near $1.49$."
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
         "p": "Write both values in terms of $k$, then decide which one must be negative."
        },
        {
         "w": "$f(1) = k - 5$ and $f(2) = k - 4$",
         "r": "Substitute $x = 1$ and $x = 2$.",
         "m": "M1"
        },
        {
         "w": "$k - 5 < 0$ and $k - 4 > 0$",
         "r": "The number $k - 5$ is the smaller one, so it must be the negative one.",
         "m": "M1"
        },
        {
         "w": "$4 < k < 5$",
         "r": "Both conditions must be true.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "$k < 5$ and $k > 4$"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "With $k = 4.5$ the values are $-0.5$ and $0.5$."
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
         "p": "The ends have the same sign, so look inside the interval for a value with the other sign."
        },
        {
         "w": "$f(1) = 0.5$ and $f(2) = 1.5$",
         "r": "Substitute the endpoints. The signs are equal.",
         "m": "M1"
        },
        {
         "w": "$f(1.5) = 3.375 - 9 + 5.5 = -0.125$",
         "r": "Test the middle of the interval.",
         "m": "A1"
        },
        {
         "w": "$f(1) > 0 > f(1.5)$ and $f(1.5) < 0 < f(2)$",
         "r": "$f$ is continuous, so use each half on its own.",
         "m": "R1",
         "rules": [
          [
           "Intermediate value theorem",
           "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
           "on $[1, 1.5]$ and on $[1.5, 2]$"
          ]
         ],
         "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
        },
        {
         "w": "$f$ has a zero in $(1, 1.5)$ and another in $(1.5, 2)$",
         "r": "State the conclusion.",
         "m": "AG"
        },
        {
         "f": "[[plot 0 3 -2 8 | fn x^3-6x+5.5 | pt 1,0.5 ne (1, 0.5) | pt 1.5,-0.125 s | pt 2,1.5 se (2, 1.5)]]",
         "c": "Both ends of the interval are above the x-axis, but the graph goes below it between them."
        },
        {
         "k": "A calculator shows zeros near $1.22$ and $1.60$."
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
         "p": "Part (b) is a ready-made example. Say what it rules out."
        },
        {
         "w": "$f(1)$ and $f(2)$ have the same sign, but there are two zeros between them",
         "r": "Use the result of part (b).",
         "m": "M1"
        },
        {
         "w": "Equal signs at the ends do not prove that there are no zeros",
         "r": "The theorem gives information only when the signs are different.",
         "m": "R1",
         "rules": [
          [
           "Intermediate value theorem",
           "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
           "it never says that a zero does not exist"
          ]
         ],
         "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
        },
        {
         "k": "The same happens for $y = x^2 - 1$ on $[-2, 2]$: both ends are $3$, with two zeros inside."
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
       "ok": false,
       "y": "Forgot that $f(0)$ must equal its own opposite."
      },
      {
       "t": "It has reflection symmetry in the $y$-axis",
       "fb": "This is $f(-x) = f(x)$, an even function.",
       "ok": false,
       "y": "Mixed up this definition with that of an even function."
      },
      {
       "t": "It has reflection symmetry in the $x$-axis",
       "fb": "A function's graph cannot have this symmetry unless it is $f(x) = 0$.",
       "ok": false,
       "y": "Allowed a graph that would give two outputs for one input."
      },
      {
       "t": "It has rotational symmetry about the origin",
       "fb": "The point $(a, b)$ is matched with $(-a, -b)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Read the equation as a statement about matching points."
      },
      {
       "f": "[[plot -4 4 -6 6 | fn x^3/3-2x | pt -3,-3 w (−3, −3) | pt 3,3 e (3, 3) | guide -3,-3 3,3]]",
       "c": "An example. A half turn about the origin leaves the graph unchanged."
      },
      {
       "w": "$f(-x) = -f(x)$ is the definition of an odd function",
       "r": "Compare $y = x^3$, where $f(-2) = -8 = -f(2)$.",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         "the given equation"
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "w": "Opposite inputs have opposite outputs",
       "r": "Each point has a partner with both coordinates of the other sign."
      },
      {
       "w": "A $180°$ rotation about the origin maps the graph onto itself",
       "r": "This is what happens when both coordinates change sign.",
       "rules": [
        [
         "Rotation rules",
         "$90^\\circ$ counterclockwise: $(-y, x)$, $180^\\circ$: $(-x, -y)$, $90^\\circ$ clockwise: $(y, -x)$",
         "a half turn sends $(x, y)$ to $(-x, -y)$"
        ]
       ],
       "y": "A turn about the origin keeps each point the same distance from the origin. A quarter turn swaps the two coordinates, and the signs show where the point lands."
      },
      {
       "k": "For $y = x^3$ the points $(2, 8)$ and $(-2, -8)$ swap under a half turn."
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
       "ok": false,
       "y": "Looked only at the degree."
      },
      {
       "t": "$x^3 - x$",
       "fb": "Every exponent is odd, so this is an odd function.",
       "ok": false,
       "y": "Mixed up even with odd."
      },
      {
       "t": "$(x - 1)^2$",
       "fb": "This expands to $x^2 - 2x + 1$, which has an odd power.",
       "ok": false,
       "y": "Saw an even exponent on the bracket and did not expand."
      }
     ],
     "sol": [
      {
       "p": "Even means that every power of $x$ is even. A constant counts."
      },
      {
       "f": "[[plot -3 3 -2 14 | fn x^4-3x^2+7 | tag 0.3,13 e y = f(x)]]",
       "c": "The graph is its own reflection in the y-axis."
      },
      {
       "w": "$(-x)^4 - 3(-x)^2 + 7$",
       "r": "Let $f$ be the polynomial, and substitute $-x$ for $x$."
      },
      {
       "w": "$= x^4 - 3x^2 + 7 = f(x)$",
       "r": "Even powers of $-x$ are positive, so nothing changes.",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "the exponents $4$ and $2$"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "Every exponent is even",
       "r": "The constant counts as $7x^0$. An even degree alone is not enough.",
       "rules": [
        [
         "Even function",
         "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
         "$f(-x) = f(x)$"
        ]
       ],
       "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
      },
      {
       "k": "At $x = 2$ and at $x = -2$ the value is $11$."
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
       "ok": false,
       "y": "Confused symmetry with zeros."
      },
      {
       "t": "Look at the degree",
       "fb": "The degree does not decide it. The $-1$ matters here.",
       "ok": false,
       "y": "Used the degree, which ignores the other terms."
      },
      {
       "t": "Find $f(1)$ and $f(-1)$ only",
       "fb": "Two values can show that a function is neither, but cannot prove that it is even or odd.",
       "ok": false,
       "y": "Took a test at one point as a proof."
      }
     ],
     "sol": [
      {
       "p": "Both definitions compare $f(-x)$ with something, so work that out first."
      },
      {
       "w": "$f(-x) = (-x)^3 + 2(-x) - 1 = -x^3 - 2x - 1$",
       "r": "Substitute $-x$ for $x$ and simplify.",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "the odd exponents keep the minus sign"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "$f(x) = x^3 + 2x - 1$ and $-f(x) = -x^3 - 2x + 1$",
       "r": "Write the two functions to compare it with."
      },
      {
       "w": "$f$ is neither even nor odd",
       "r": "$f(-x)$ is not equal to either of them.",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         "the test fails because of the constant"
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "f": "[[plot -3 3 -10 10 | fn x^3+2*x-1 | pt -1,-4 nw (−1, −4) | pt 1,2 se (1, 2) | step 1 2]]",
       "c": "The two points are not reflections in the $y$-axis or half turns about the origin."
      },
      {
       "k": "Here $f(1) = 2$ and $f(-1) = -4$, neither equal nor opposite."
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
       "ok": false,
       "y": "Kept the sign of the output."
      },
      {
       "t": "$0$",
       "fb": "$f(3) + f(-3) = 0$, but the question adds $f(0)$.",
       "ok": false,
       "y": "Added $f(3)$ and $f(-3)$ only."
      },
      {
       "t": "$-8$",
       "fb": "$f(-3) = -8$ and $f(0) = 0$.",
       "ok": true
      },
      {
       "t": "It cannot be found",
       "fb": "$f(0) = -f(0)$ gives $f(0) = 0$.",
       "ok": false,
       "y": "Did not see that $f(0)$ is fixed."
      }
     ],
     "sol": [
      {
       "p": "An odd function fixes both values: one from $f(3)$, and one at zero."
      },
      {
       "f": "[[plot -5 5 -11 11 | fn x^3/9+5x/3 | pt 3,8 nw (3, 8) | pt -3,-8 se (−3, −8) | pt 0,0 se]]",
       "c": "An example of an odd function with f(3) = 8."
      },
      {
       "w": "$f(-3) = -f(3) = -8$",
       "r": "Use the definition.",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         "$x = 3$"
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "w": "$f(0) = -f(0)$, so $f(0) = 0$",
       "r": "Put $x = 0$ into the definition, because $-0 = 0$."
      },
      {
       "w": "$-8 + 0 = -8$",
       "r": "Add the two values."
      },
      {
       "k": "The curve in the sketch passes through $(-3, -8)$ and through the origin."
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
         "p": "Replace $x$ with $-x$ and compare."
        },
        {
         "w": "$f(-x) = 2(-x)^3 - 5(-x) = -2x^3 + 5x$",
         "r": "Substitute $-x$. An odd power keeps the minus sign.",
         "m": "M1",
         "rules": [
          [
           "Sign of a power",
           "an even power of a negative number is positive, an odd power is negative",
           "exponents $3$ and $1$"
          ]
         ],
         "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
        },
        {
         "w": "$= -(2x^3 - 5x) = -f(x)$, so $f$ is odd",
         "r": "Every sign changed, so take out $-1$.",
         "m": "A1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           "$f(-x) = -f(x)$"
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "f": "[[plot -3 3 -8 8 | fn 2x^3-5x]]",
         "c": "The graph has rotational symmetry about the origin."
        },
        {
         "k": "Trying $2$ and $-2$ gives $6$ and $-6$, a pair of opposite outputs."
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
         "p": "Substitute $-x$, then compare with $g(x)$ and with $-g(x)$."
        },
        {
         "w": "$g(-x) = (-x)^4 + (-x)^2 - 3(-x) = x^4 + x^2 + 3x$",
         "r": "Substitute $-x$ for $x$.",
         "m": "M1"
        },
        {
         "w": "$g(-x) \\ne g(x)$ and $g(-x) \\ne -g(x)$, so $g$ is neither",
         "r": "Only one of the three signs changed.",
         "m": "A1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           "it fails on the term $-3x$"
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "f": "[[plot -3 3 -4 10 | fn x^4+x^2-3x]]",
         "c": "The graph has neither kind of symmetry."
        },
        {
         "k": "One pair of values shows it: $g(1) = -1$ and $g(-1) = 5$."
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
         "p": "Work out $h(-x)$ using what you know about $f$ and $g$."
        },
        {
         "w": "$h(-x) = f(-x) \\cdot g(-x) = f(x) \\cdot \\big(-g(x)\\big)$",
         "r": "$f$ keeps its value and $g$ changes sign.",
         "m": "M1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           "$f(-x) = f(x)$"
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "w": "$= -f(x)g(x) = -h(x)$",
         "r": "Move the minus sign to the front.",
         "m": "A1"
        },
        {
         "w": "$h$ is odd",
         "r": "This is the definition.",
         "m": "AG",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           "$h(-x) = -h(x)$"
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "k": "The same pattern as signs: a positive factor times a negative one is negative."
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
         "p": "Build the product, then test it directly."
        },
        {
         "w": "$h(x) = (x^2 + 1)(x^3) = x^5 + x^3$",
         "r": "Multiply the two functions.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$x^2 \\cdot x^3 = x^5$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$h(-x) = -x^5 - x^3 = -h(x)$, so $h$ is odd",
         "r": "This agrees with part (a).",
         "m": "A1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           "only odd powers"
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "k": "At $x = 1$ the value of $h$ is $2$, and at $x = -1$ it is $-2$."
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
         "p": "Work from the inside out, moving the minus sign one layer at a time."
        },
        {
         "w": "$k(-x) = g\\big(g(-x)\\big) = g\\big(-g(x)\\big)$",
         "r": "Substitute $-x$ and change the inside first.",
         "m": "M1",
         "rules": [
          [
           "Composite function",
           "$(f \\circ g)(x) = f(g(x))$",
           "the inner function is $g$"
          ]
         ],
         "y": "The inside function runs first, and its output becomes the input of the outside one."
        },
        {
         "w": "$= -g\\big(g(x)\\big) = -k(x)$, so $k$ is odd",
         "r": "The outer $g$ also passes the minus sign out.",
         "m": "A1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           "applied to the input $g(x)$"
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "k": "With $g(x) = x^3$ the composition is $x^9$, an odd power."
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
         "p": "An odd function has only odd powers, so three coefficients must vanish."
        },
        {
         "w": "$a - 2 = 0$, $\\; a + b = 0$ and $c = 0$",
         "r": "These are the coefficients of $x^4$, $x^2$ and the constant.",
         "m": "M1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           "the even powers must disappear"
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "w": "$a = 2$ and $c = 0$",
         "r": "Solve the first equation and read the last one.",
         "m": "A1"
        },
        {
         "w": "$b = -2$",
         "r": "Substitute $a = 2$ into $a + b = 0$.",
         "m": "A1"
        },
        {
         "k": "With these values, $P(1) = 4$ and $P(-1) = -4$."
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
         "p": "Put in the values, factor, and compare the zeros with each other."
        },
        {
         "w": "$P(x) = -2x^3 + 6x = -2x(x^2 - 3)$",
         "r": "Substitute, then take out $-2x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "it is $-2x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$x = 0$, $\\sqrt3$ or $-\\sqrt3$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x = 0$ or $x^2 = 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "The zeros are $0$ and the opposite pair $\\pm\\sqrt3$",
         "r": "For an odd function, a zero at one number forces a zero at its opposite.",
         "m": "R1",
         "rules": [
          [
           "Odd function",
           "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
           "$P(-x) = -P(x)$"
          ]
         ],
         "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
        },
        {
         "f": "[[plot -3 3 -8 8 | fn -2x^3+6x | pt -1.732,0 ne −√3 | pt 0,0 se | pt 1.732,0 ne √3]]",
         "c": "The zeros −√3 and √3 are the same distance from the origin."
        },
        {
         "k": "The three zeros add to $0$, as a set that mirrors itself must."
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
         "p": "An even function cannot keep a term with an odd power. Look for one that never vanishes."
        },
        {
         "w": "$P$ has the term $6x$",
         "r": "A term with $x$ to an odd power changes sign when $x$ becomes $-x$.",
         "m": "R1"
        },
        {
         "w": "So the answer is no",
         "r": "The coefficient $6$ does not depend on $a$, $b$ or $c$.",
         "m": "A1",
         "rules": [
          [
           "Even function",
           "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
           "only even powers are allowed"
          ]
         ],
         "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
        },
        {
         "k": "Even the best choice, $a = 2$, $b = 0$, $c = 0$, leaves $2x^2 + 6x$, which is not symmetric."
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
       "ok": false,
       "y": "Got the comparison the wrong way round."
      },
      {
       "t": "They are two names for the same thing",
       "fb": "A cubic can have a local maximum and no global one.",
       "ok": false,
       "y": "Ignored the difference between nearby and everywhere."
      },
      {
       "t": "A global maximum is always at the vertex",
       "fb": "Only parabolas have a vertex.",
       "ok": false,
       "y": "Carried an idea about parabolas over to all graphs."
      }
     ],
     "sol": [
      {
       "p": "One word compares with neighbors and the other with the whole graph."
      },
      {
       "f": "[[plot -4 4 -6 10 | fn -0.3x^4+2.4x^2+0.8x+1 | pt 2.079,7.432 n global | pt -1.911,4.235 n local]]",
       "c": "The higher peak is the global maximum. The other peak is only a local maximum."
      },
      {
       "w": "Local: higher than the points near it",
       "r": "There can be several local maxima on one graph.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "local looks nearby"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "w": "Global: higher than, or equal to, every point",
       "r": "A global maximum is usually a local one too, but a local one is not always global.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "global looks everywhere"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "In the sketch both peaks are higher than their neighbors, but only one is the highest of all."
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
       "ok": false,
       "y": "Counted zeros instead of turning points."
      },
      {
       "t": "$3$",
       "fb": "Degree $5$ can have two maxima and two minima.",
       "ok": false,
       "y": "Took two too few."
      },
      {
       "t": "$6$",
       "fb": "The number is one less than the degree, not one more.",
       "ok": false,
       "y": "Added one instead of subtracting it."
      }
     ],
     "sol": [
      {
       "p": "The limit on turning points comes from the degree."
      },
      {
       "f": "[[plot -3 3 -5 5 | fn x^5-5x^3+4x]]",
       "c": "This graph of degree 5 has 4 turning points."
      },
      {
       "w": "Degree $5$: at most $5 - 1$ turning points",
       "r": "Compare: a line has $0$, a parabola $1$, and a cubic at most $2$.",
       "rules": [
        [
         "Zeros and turns",
         "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
         "$n = 5$"
        ]
       ],
       "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
      },
      {
       "w": "$5 - 1 = 4$",
       "r": "It can have fewer. For example, $y = x^5$ has none."
      },
      {
       "k": "The sketched degree $5$ graph has two peaks and two dips."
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
       "ok": false,
       "y": "Gave the input of the turning point as the value."
      },
      {
       "t": "$f(x) \\to \\infty$ as $x \\to \\infty$, so there is no greatest value",
       "fb": "For example, $f(3) = 18$.",
       "ok": true
      },
      {
       "t": "The greatest value is at the local minimum",
       "fb": "The local minimum is $(1, -2)$.",
       "ok": false,
       "y": "Looked for the greatest value at a low point."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Check the ends of the graph as well.",
       "ok": false,
       "y": "Did not look beyond the turning points."
      }
     ],
     "sol": [
      {
       "p": "A local maximum only beats its neighbors. Check what happens far to the right."
      },
      {
       "f": "[[plot -3 4 -5 10 | fn x^3-3x | pt -1,2 n (−1, 2)]]",
       "c": "Further to the right, the graph goes higher than 2."
      },
      {
       "w": "$f(x) \\to \\infty$ as $x \\to \\infty$",
       "r": "The degree is odd, so one end goes up without a limit.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "odd degree, positive coefficient"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$f(3) = 27 - 9 = 18 > 2$",
       "r": "One value above $2$ shows that $2$ is not the greatest value.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "the value $2$ is only local"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "Even $f(2.5) = 8.125$ is already above $2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "a2-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polynomial graph has exactly $3$ turning points and goes up at both ends. What can you conclude?",
     "hint": "sketch",
     "opts": [
      {
       "t": "It has four real zeros",
       "fb": "The graph could stay above the $x$-axis.",
       "ok": false,
       "y": "Assumed that every turn crosses the axis."
      },
      {
       "t": "Its degree is $3$",
       "fb": "A cubic has at most $2$ turning points.",
       "ok": false,
       "y": "Forgot that the number of turns is at most one less than the degree."
      },
      {
       "t": "Its degree is even and at least $4$",
       "fb": "Matching ends mean an even degree, and $3$ turning points need degree $4$ or more.",
       "ok": true
      },
      {
       "t": "Its degree is exactly $4$",
       "fb": "Degree $6$ can also have $3$ turning points.",
       "ok": false,
       "y": "Took the smallest possible degree as certain."
      }
     ],
     "sol": [
      {
       "p": "The ends tell you whether the degree is even, and the turning points give a smallest degree."
      },
      {
       "f": "[[plot -3 3 -5 8 | fn x^4-4x^2+x+2 | tag -2.9,7 e degree n = 4]]",
       "c": "An example of degree 4 with 3 turning points."
      },
      {
       "w": "Both ends go up, so the degree is even",
       "r": "Ends that go the same way need an even degree.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "matching ends"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$n - 1 \\ge 3$, so $n \\ge 4$",
       "r": "Let $n$ be the degree.",
       "rules": [
        [
         "Zeros and turns",
         "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
         "at most $n - 1$ turning points"
        ]
       ],
       "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
      },
      {
       "k": "The graph of $y = x^4 - 2x^2 + 5$ has three turning points and no zeros at all."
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
         "p": "Three significant figures and a cubic point to the calculator."
        },
        {
         "w": "$y = x^3 - 4x^2 + x + 5$",
         "r": "Graph in a window that shows both turning points, and use G-Solv, then MAX.",
         "m": "M1"
        },
        {
         "w": "$(0.131, 5.06)$ $(0.131482\\ldots, 5.06460\\ldots)$",
         "r": "Read both coordinates and round them.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "the peak on the left"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "f": "[[plot -2 5 -6 9 | fn x^3-4x^2+x+5 | pt 0.131,5.065 ne (0.131, 5.06) | pt 2.535,-1.879 s (2.54, −1.88)]]",
         "c": ""
        },
        {
         "k": "Values at $x = 0$ and $x = 0.3$ are $5$ and about $4.97$, both lower."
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
         "p": "Use the same graph and ask for the low point."
        },
        {
         "w": "Lowest point near $x = 2.5$",
         "r": "On the same graph, use G-Solv, then MIN.",
         "m": "M1"
        },
        {
         "w": "$(2.54, -1.88)$ $(2.53518\\ldots, -1.87941\\ldots)$",
         "r": "Read both coordinates and round them.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "the dip on the right"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "k": "The neighbors $x = 2$ and $x = 3$ give $-1$, which is higher."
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
         "p": "A quartic can turn three times, so look for all three on the screen."
        },
        {
         "w": "$y = -x^4 + 2x^3 + 3x^2 - 2$",
         "r": "Graph the function.",
         "m": "M1",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           "degree $4$ allows at most $3$ turns"
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "w": "Maximum at $(-0.686, -1.46)$ $(-0.686140\\ldots, -1.45533\\ldots)$",
         "r": "Use G-Solv, then MAX. This one is on the left.",
         "m": "A1"
        },
        {
         "w": "Minimum at $(0, -2)$",
         "r": "Use G-Solv, then MIN.",
         "m": "A1"
        },
        {
         "w": "Maximum at $(2.19, 10.4)$ $(2.18614\\ldots, 10.3928\\ldots)$",
         "r": "Use MAX again and move right.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "two peaks and one dip"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "f": "[[plot -3 4 -8 13 | fn -x^4+2x^3+3x^2-2 | pt -0.686,-1.455 nw | pt 0,-2 s | pt 2.186,10.39 n (2.19, 10.4)]]",
         "c": "The two turning points on the left are (−0.686, −1.46) and (0, −2)."
        },
        {
         "k": "The order is peak, dip, peak, as for a quartic that falls at both ends."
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
         "p": "Both ends go down, so the highest turning point is the top of the whole graph."
        },
        {
         "w": "$f(x) \\to -\\infty$ at both ends",
         "r": "So the greatest value is the higher maximum.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "even degree, negative coefficient"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "$f(x) \\le 10.4$",
         "r": "There is no least value.",
         "m": "A1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "all the outputs"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "k": "Other values, such as $f(3) = -2$ and $f(1) = 2$, stay below $10.4$."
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
     "stem": "A box made from a sheet of card has volume $V(x) = x(24 - 2x)(18 - 2x)$ cm³, where $x$ cm is its height.\n\n[[solid box 8 6 2.2 | w 24 − 2x | d 18 − 2x | h x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "State the domain of $V$ in this context.",
       "sol": [
        {
         "p": "All three edge lengths must be positive."
        },
        {
         "w": "$x > 0$, $\\; 24 - 2x > 0$ and $18 - 2x > 0$",
         "r": "Every length of the box must be positive.",
         "m": "M1",
         "rules": [
          [
           "Domain and range",
           "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
           "the inputs that give a box"
          ]
         ],
         "y": "The domain is read along the horizontal axis and the range along the vertical one."
        },
        {
         "w": "$0 < x < 9$",
         "r": "Here $x < 12$ and $x < 9$, so the smaller limit counts.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "$x > 0$ and $x < 9$"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "At $x = 9$ the width $18 - 2x$ is $0$, so there is no box."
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
         "p": "Graph the volume on its domain and find the highest point."
        },
        {
         "w": "$y = x(24 - 2x)(18 - 2x)$ for $0 < x < 9$",
         "r": "Use G-Solv, then MAX.",
         "m": "M1"
        },
        {
         "w": "$x = 3.39$ $(3.39444\\ldots)$ cm",
         "r": "The $x$-coordinate is the height.",
         "m": "A1"
        },
        {
         "w": "$V = 655$ $(654.977\\ldots)$ cm³",
         "r": "The $y$-coordinate is the greatest volume.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "the only peak on the domain is the global one"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "f": "[[plot 0 10 0 800 | fn x(24-2x)(18-2x) ; 0 9 | pt 3.394,654.98 n (3.39, 655) | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        },
        {
         "k": "Nearby heights give less: $x = 3$ gives $648$ and $x = 4$ gives $640$."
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
         "p": "\"At least\" means that the graph is on or above a horizontal line."
        },
        {
         "w": "$V(x) = 500$",
         "r": "Start at the boundary. Graph $y = 500$ on the same axes.",
         "m": "M1"
        },
        {
         "w": "$x = 1.64$ $(1.63895\\ldots)$ and $x = 5.50$ $(5.50387\\ldots)$",
         "r": "Use G-Solv, then INTSECT, for each point inside the domain.",
         "m": "A1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           "$V(x) = 500$"
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "$1.64 \\le x \\le 5.50$",
         "r": "The graph of $V$ is above the line between these points.",
         "m": "A1",
         "rules": [
          [
           "Words for inequalities",
           "at least: $\\ge$; at most: $\\le$; more than: $>$; less than: $<$",
           "at least $500$ means $V \\ge 500$"
          ]
         ],
         "y": "Ask whether the boundary value itself is allowed, then which side of it is allowed."
        },
        {
         "f": "[[plot 0 10 0 800 | fn x(24-2x)(18-2x) ; 0 9 | ha 500 | pt 1.64,500 nw 1.64 | pt 5.5,500 ne 5.50 | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        },
        {
         "k": "At $x = 2$ the volume is $560$, and at $x = 6$ it is $432$."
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
   "id": "a2-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of a polynomial goes up on the left and down on the right. Which could be its leading term?",
   "opts": [
    {
     "t": "$4x^4$",
     "fb": "This goes up at both ends.",
     "ok": false,
     "y": "Took \"up\" at one end to mean up at both."
    },
    {
     "t": "$-4x^3$",
     "fb": "Odd degree gives opposite ends, and the negative sign makes the right end go down.",
     "ok": true
    },
    {
     "t": "$-4x^2$",
     "fb": "An even degree gives matching ends.",
     "ok": false,
     "y": "Chose an even power, whose ends match."
    },
    {
     "t": "$4x^3$",
     "fb": "This goes down on the left and up on the right.",
     "ok": false,
     "y": "Missed that a positive coefficient reverses both ends."
    }
   ],
   "sol": [
    {
     "p": "Opposite ends mean an odd degree. The right end then fixes the sign."
    },
    {
     "f": "[[plot -3 3 -10 10 | fn -4x^3+5x]]",
     "c": "An example with leading term −4x³."
    },
    {
     "w": "The ends go opposite ways, so the degree is odd",
     "r": "Even degrees give ends that go the same way.",
     "rules": [
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       "the two ends differ"
      ]
     ],
     "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "w": "As $x \\to \\infty$, $-4x^3 \\to -\\infty$",
     "r": "The right end goes down, so the leading coefficient is negative.",
     "rules": [
      [
       "Leading term",
       "for large $|x|$, a polynomial behaves like its leading term",
       "it decides both ends"
      ]
     ],
     "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
    },
    {
     "w": "As $x \\to -\\infty$, $-4x^3 \\to \\infty$",
     "r": "Check that the left end goes up."
    },
    {
     "k": "Testing $-4x^3$ at $10$ and $-10$ gives $-4000$ and $4000$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a2-a-s-m2",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is a factor of $8x^3 + 125$?",
   "opts": [
    {
     "t": "$4x^2 - 20x + 25$",
     "fb": "This is $(2x - 5)^2$. The middle term should be $ab$.",
     "ok": false,
     "y": "Used a perfect square in place of the cube pattern."
    },
    {
     "t": "$2x - 5$",
     "fb": "The first factor of a **sum** of cubes is $2x + 5$.",
     "ok": false,
     "y": "Took the sign of a difference of cubes."
    },
    {
     "t": "$4x^2 - 10x + 25$",
     "fb": "$a = 2x$ and $b = 5$, so the pattern gives $a^2 - ab + b^2$.",
     "ok": true
    },
    {
     "t": "$4x^2 + 10x + 25$",
     "fb": "The middle sign is the opposite of the sign in $2x + 5$.",
     "ok": false,
     "y": "Copied the sign of the first bracket into the second."
    }
   ],
   "sol": [
    {
     "p": "Both terms are cubes, so use the sum of cubes."
    },
    {
     "w": "$8x^3 + 125 = (2x)^3 + 5^3$",
     "r": "Write both terms as cubes.",
     "rules": [
      [
       "Power of a product",
       "$(ab)^n = a^n b^n$",
       "$(2x)^3 = 8x^3$"
      ]
     ],
     "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
    },
    {
     "w": "$(2x + 5)(4x^2 - 10x + 25)$",
     "r": "Fill $2x$ and $5$ into the pattern.",
     "rules": [
      [
       "Sum of cubes",
       "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
       "$a = 2x$, $b = 5$"
      ]
     ],
     "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
    },
    {
     "k": "At $x = -\\tfrac52$ the sum $8x^3 + 125$ is $0$, which confirms the factor $2x + 5$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a2-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f(x) = -(x + 2)(x - 1)^2$. What does the graph do at $x = 1$?",
   "opts": [
    {
     "t": "It crosses from positive to negative",
     "fb": "A squared factor does not change sign.",
     "ok": false,
     "y": "Treated a double zero as a single one going down."
    },
    {
     "t": "It touches the $x$-axis from below",
     "fb": "Near $x = 1$ the factor $-(x + 2)$ is negative and the square is never negative.",
     "ok": true
    },
    {
     "t": "It crosses from negative to positive",
     "fb": "A squared factor does not change sign.",
     "ok": false,
     "y": "Treated a double zero as a single one going up."
    },
    {
     "t": "It touches the $x$-axis from above",
     "fb": "Near $x = 1$, $f(x)$ is negative.",
     "ok": false,
     "y": "Missed the minus sign in front of the whole expression."
    }
   ],
   "sol": [
    {
     "p": "Look at the factor that is zero at $x = 1$ and at the sign of the rest nearby."
    },
    {
     "f": "[[plot -4 3 -8 10 | fn -(x+2)(x-1)^2 | pt 1,0 n 1 | pt -2,0 ne −2]]",
     "c": ""
    },
    {
     "w": "$(x - 1)^2 \\ge 0$",
     "r": "The squared factor does not change sign, so the graph touches the axis at $x = 1$.",
     "rules": [
      [
       "Repeated factor",
       "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
       "the power is even"
      ]
     ],
     "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
    },
    {
     "w": "$-(x + 2)$ is about $-3$ near $x = 1$",
     "r": "The other factor is negative there, so the graph is below the axis."
    },
    {
     "w": "$f(0) = -2$ and $f(2) = -4$",
     "r": "Check a point on each side."
    },
    {
     "k": "Neither neighbor of $1$ gives a positive value."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a2-a-s-m4",
   "type": "mcq",
   "kind": "Definition",
   "stem": "A quartic has turning points $(-2, 3)$, $(0, -1)$ and $(3, 8)$, and both ends go down. What is its greatest value?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$-1$",
     "fb": "This is a local minimum.",
     "ok": false,
     "y": "Chose the dip instead of a peak."
    },
    {
     "t": "$8$",
     "fb": "The highest turning point is the global maximum, because the ends go down.",
     "ok": true
    },
    {
     "t": "There is no greatest value",
     "fb": "Both ends go down, so the graph has a highest point.",
     "ok": false,
     "y": "Confused a graph that falls at both ends with one that rises."
    },
    {
     "t": "$3$",
     "fb": "This is a local maximum, but $8$ is higher.",
     "ok": false,
     "y": "Took the first peak without comparing."
    }
   ],
   "sol": [
    {
     "p": "With both ends going down, the highest turning point is the top of the graph."
    },
    {
     "f": "[[plot -4 5 -8 12 | fn 3-3(x+2)^2 ; -4 -2 | fn 3-3(x+2)^2+(x+2)^3 ; -2 0 | fn -1+3x^2-2x^3/3 ; 0 3 | fn 8-4(x-3)^2 ; 3 5 | pt -2,3 n (−2, 3) | pt 0,-1 s (0, −1) | pt 3,8 n (3, 8)]]",
     "c": "A graph with these turning points. The higher of the two peaks gives the greatest value."
    },
    {
     "w": "Both ends go down",
     "r": "So there is a greatest value, and it is at a turning point.",
     "rules": [
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       "even degree, negative coefficient"
      ]
     ],
     "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "w": "Local maxima at $(-2, 3)$ and $(3, 8)$",
     "r": "The middle turning point, $(0, -1)$, is a minimum."
    },
    {
     "w": "Greatest value $8$",
     "r": "Choose the higher of the two maxima.",
     "rules": [
      [
       "Local and global extrema",
       "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
       "the higher peak is global"
      ]
     ],
     "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
    },
    {
     "k": "No turning point is above height $8$, and both tails fall."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "a2-a-s-m5",
   "type": "mcq",
   "kind": "First step",
   "stem": "You need only the $x^3$ coefficient of $(x + 4)(x - 1)^5$. Which terms of $(x - 1)^5$ do you need?",
   "opts": [
    {
     "t": "The $x^3$ term and the $x^4$ term",
     "fb": "$x \\cdot x^4 = x^5$.",
     "ok": false,
     "y": "Paired the powers one too high."
    },
    {
     "t": "The $x^2$ term and the $x^3$ term",
     "fb": "$x \\cdot x^2$ and $4 \\cdot x^3$ both make $x^3$.",
     "ok": true
    },
    {
     "t": "Only the $x^3$ term",
     "fb": "The factor $x$ also makes $x^3$ from the $x^2$ term.",
     "ok": false,
     "y": "Forgot the product made by the $x$ in $x + 4$."
    },
    {
     "t": "All six terms",
     "fb": "The full expansion works, but you need only two terms.",
     "ok": false,
     "y": "Expanded without asking which terms matter."
    }
   ],
   "sol": [
    {
     "p": "Two different products can make $x^3$, one from each part of $x + 4$."
    },
    {
     "w": "$x \\cdot x^2 = x^3$ and $4 \\cdot x^3 = 4x^3$",
     "r": "Find which products make $x^3$.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$x$ and $4$ each multiply the expansion"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$(x - 1)^5 = x^5 - 5x^4 + 10x^3 - 10x^2 + \\cdots$",
     "r": "Use the row $1, 5, 10, 10, 5, 1$ to find the two terms.",
     "rules": [
      [
       "Binomial pattern",
       "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
       "$a = x$, $b = -1$"
      ]
     ],
     "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
    },
    {
     "w": "$1 \\cdot (-10) + 4 \\cdot 10 = 30$",
     "r": "The coefficient of $x^3$ is $30$."
    },
    {
     "k": "The $x^2$ and $x^3$ coefficients of $(x - 1)^5$ are $-10$ and $10$, and $-10 + 40 = 30$."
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
   "id": "a2-a-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Dividing $P(x)$ by $x - 5$ gives the quotient $x^2 + 2$ and the remainder $-3$. What is $P(5)$?",
   "opts": [
    {
     "t": "$-3$",
     "fb": "The remainder on dividing by $x - 5$ is $P(5)$.",
     "ok": true
    },
    {
     "t": "$0$",
     "fb": "This would need a remainder of $0$.",
     "ok": false,
     "y": "Thought that a factor had been found."
    },
    {
     "t": "$27$",
     "fb": "This is the value of the quotient at $x = 5$.",
     "ok": false,
     "y": "Gave the value of the quotient."
    },
    {
     "t": "$132$",
     "fb": "This multiplies the quotient by $5$ and leaves out the factor $x - 5$, which is $0$.",
     "ok": false,
     "y": "Ignored that the divisor is zero there."
    }
   ],
   "sol": [
    {
     "p": "Write the division statement. At $x = 5$ the product part vanishes."
    },
    {
     "w": "$P(x) = (x - 5)(x^2 + 2) - 3$",
     "r": "Divisor times quotient, plus remainder.",
     "rules": [
      [
       "Division statement",
       "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
       "$D = x - 5$, $R = -3$"
      ]
     ],
     "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
    },
    {
     "w": "$P(5) = (0)(27) - 3 = -3$",
     "r": "Substitute $x = 5$. Only the remainder is left.",
     "rules": [
      [
       "Remainder theorem",
       "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
       "$r = 5$"
      ]
     ],
     "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
    },
    {
     "k": "For any quotient the first part is $0$ at $x = 5$, so the answer cannot depend on $x^2 + 2$."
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
   "id": "a2-a-s-m7",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which number is **not** a possible rational zero of $4x^3 - 7x + 6$?",
   "opts": [
    {
     "t": "$\\tfrac43$",
     "fb": "The numerator must divide $6$ and the denominator must divide $4$. This one is upside down.",
     "ok": true
    },
    {
     "t": "$6$",
     "fb": "$6$ divides $6$ and $1$ divides $4$.",
     "ok": false,
     "y": "Forgot that a whole number has denominator $1$."
    },
    {
     "t": "$\\tfrac34$",
     "fb": "$3$ divides $6$ and $4$ divides $4$.",
     "ok": false,
     "y": "Ruled out a fraction that passes both conditions."
    },
    {
     "t": "$-\\tfrac32$",
     "fb": "$3$ divides $6$ and $2$ divides $4$.",
     "ok": false,
     "y": "Thought that negative fractions are not allowed."
    }
   ],
   "sol": [
    {
     "p": "A candidate needs a top that divides $6$ and a bottom that divides $4$."
    },
    {
     "w": "$\\dfrac{p}{q}$, where $p$ divides $6$ and $q$ divides $4$",
     "r": "Read the two end numbers of the polynomial.",
     "rules": [
      [
       "Rational root theorem",
       "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
       "the constant is $6$, the leading coefficient $4$"
      ]
     ],
     "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
    },
    {
     "w": "$p = 1, 2, 3, 6$ and $q = 1, 2, 4$",
     "r": "List the factors."
    },
    {
     "w": "$\\tfrac43$ needs $q = 3$",
     "r": "The number $3$ does not divide $4$."
    },
    {
     "k": "The candidate $\\tfrac34$ passes the same test, since $3$ divides $6$ and $4$ divides $4$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a2-a-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A quartic with real coefficients has exactly two different real zeros, and each one is a single zero. What about its other zeros?",
   "opts": [
    {
     "t": "One is real and one is imaginary",
     "fb": "Imaginary zeros of a real polynomial come in pairs.",
     "ok": false,
     "y": "Split a conjugate pair."
    },
    {
     "t": "They are a conjugate pair of imaginary numbers",
     "fb": "The quartic has four zeros, and imaginary ones come in pairs.",
     "ok": true
    },
    {
     "t": "They are real and equal to each other",
     "fb": "Then there would be a third real value, or a repeat of the first two.",
     "ok": false,
     "y": "Allowed an extra real value, which the description excludes."
    },
    {
     "t": "There are no other zeros",
     "fb": "A quartic has four zeros, counting repeats.",
     "ok": false,
     "y": "Forgot that a graph does not show imaginary zeros."
    }
   ],
   "sol": [
    {
     "p": "A quartic has four zeros. Two are used up, and real coefficients control the rest."
    },
    {
     "f": "[[plot -3 3 -6 10 | fn (x-1)(x+2)(x^2+1) | pt -2,0 sw | pt 1,0 se]]",
     "c": "An example with two real zeros. The other factor, x² + 1, gives a conjugate pair."
    },
    {
     "w": "$4 - 2 = 2$ zeros are left",
     "r": "Two are real and single.",
     "rules": [
      [
       "Fundamental theorem of algebra",
       "a polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counting repeats",
       "degree $4$"
      ]
     ],
     "y": "Every such polynomial has at least one complex zero. Divide its factor out and repeat on what is left, $n$ times in all."
    },
    {
     "w": "The other two are a conjugate pair",
     "r": "They are not real, and real coefficients make them conjugates.",
     "rules": [
      [
       "Conjugate roots",
       "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
       "the coefficients are real"
      ]
     ],
     "y": "The quadratic formula adds and subtracts the same imaginary number."
    },
    {
     "k": "The sketched example has the other factor $x^2 + 1$, with zeros $i$ and $-i$."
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
   "id": "a2-a-s-m9",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "$f$ is a polynomial with the values $f(0) = 3$, $f(1) = -2$, $f(2) = -5$ and $f(3) = 4$. What is the least number of zeros between $0$ and $3$?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$3$",
     "fb": "There is no change of sign between $1$ and $2$.",
     "ok": false,
     "y": "Counted every step as a change."
    },
    {
     "t": "$2$",
     "fb": "The sign changes between $0$ and $1$ and again between $2$ and $3$.",
     "ok": true
    },
    {
     "t": "$1$",
     "fb": "Look for every change of sign in the list.",
     "ok": false,
     "y": "Stopped after the first sign change."
    },
    {
     "t": "$0$",
     "fb": "A continuous graph must cross the axis when the sign changes.",
     "ok": false,
     "y": "Forgot that a sign change forces a zero."
    }
   ],
   "sol": [
    {
     "p": "Count the places where the sign changes between neighboring values."
    },
    {
     "f": "[[plot -1 4 -7 6 | fn (5x^3-12x^2-8x+9)/3 | dots 0,3 1,-2 2,-5 3,4]]",
     "c": "An example through the four points. The sign changes twice between 0 and 3."
    },
    {
     "w": "$f(0) > 0 > f(1)$",
     "r": "The sign changes, so there is a zero between $0$ and $1$.",
     "rules": [
      [
       "Intermediate value theorem",
       "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
       "on $[0, 1]$"
      ]
     ],
     "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
    },
    {
     "w": "$f(1) < 0$ and $f(2) < 0$",
     "r": "There is no change here, so nothing is certain."
    },
    {
     "w": "$f(2) < 0 < f(3)$",
     "r": "The sign changes again, so there is a zero between $2$ and $3$.",
     "rules": [
      [
       "Intermediate value theorem",
       "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
       "on $[2, 3]$"
      ]
     ],
     "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
    },
    {
     "k": "The signs read $+, -, -, +$, which switches twice."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a2-a-s-m10",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which statement about $f(x) = 5$ is correct?",
   "opts": [
    {
     "t": "It is both",
     "fb": "Only $f(x) = 0$ is both.",
     "ok": false,
     "y": "Extended a special property of zero to every constant."
    },
    {
     "t": "It is neither",
     "fb": "$f(-x) = f(x)$ is true for every $x$.",
     "ok": false,
     "y": "Thought that a constant has no symmetry."
    },
    {
     "t": "It is an even function",
     "fb": "$f(-x) = 5 = f(x)$.",
     "ok": true
    },
    {
     "t": "It is an odd function",
     "fb": "$f(-x)$ would have to be $-5$.",
     "ok": false,
     "y": "Mixed up the two definitions."
    }
   ],
   "sol": [
    {
     "p": "Test the definition of each kind of symmetry."
    },
    {
     "f": "[[plot -5 5 -2 8 | line 0,5]]",
     "c": "The graph is its own reflection in the y-axis."
    },
    {
     "w": "$f(-x) = 5$",
     "r": "Replace $x$ with $-x$. There is no $x$, so nothing changes."
    },
    {
     "w": "$f(-x) = f(x)$, so $f$ is even",
     "r": "The graph is a horizontal line, symmetric about the $y$-axis.",
     "rules": [
      [
       "Even function",
       "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
       "both values are $5$"
      ]
     ],
     "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
    },
    {
     "w": "$-f(x) = -5 \\ne f(-x)$",
     "r": "So $f$ is not odd.",
     "rules": [
      [
       "Odd function",
       "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
       "the definition fails"
      ]
     ],
     "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
    },
    {
     "k": "The points $(2, 5)$ and $(-2, 5)$ are mirror images in the $y$-axis."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a2-a-s-f1",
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
       "p": "Only the leading term of each factor matters."
      },
      {
       "w": "$(-x)^3 \\cdot x$",
       "r": "$(2 - x)^3$ has leading term $(-x)^3$.",
       "m": "M1",
       "rules": [
        [
         "Degree of a product",
         "degrees add: $x^m \\cdot x^n = x^{m+n}$",
         "$3 + 1 = 4$"
        ]
       ],
       "y": "The highest power of the product comes from multiplying the highest power of each factor."
      },
      {
       "w": "$= -x^4$",
       "r": "An odd power keeps the minus sign.",
       "m": "A1",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "the exponent $3$ is odd"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "k": "At $x = 100$ the function is about $-95$ million, close to $-100^4$."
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
       "p": "Use the leading term for the ends and $x = 0$ for the intercept."
      },
      {
       "w": "$f(x) \\to -\\infty$ as $x \\to \\infty$ and as $x \\to -\\infty$",
       "r": "The degree is even and the leading coefficient is negative.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "even degree"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$f(0) = (2)^3(1) = 8$",
       "r": "The $y$-intercept is where $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "the $y$-intercept is $f(0)$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "f": "[[plot -2 4 -12 14 | fn (2-x)^3(x+1) | pt 0,8 ne (0, 8)]]",
       "c": ""
      },
      {
       "k": "At $x = -3$ the value is $-250$, well below the axis."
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
   "id": "a2-a-s-f2",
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
       "p": "The equation holds for every $x$, so matching coefficients must agree."
      },
      {
       "w": "$(x^2 + ax + 3)(x - 2) = x^3 - 2x^2 + ax^2 - 2ax + 3x - 6$",
       "r": "Expand the left side.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of the trinomial times each term of $x - 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$= x^3 + (a - 2)x^2 + (3 - 2a)x - 6$",
       "r": "Collect like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "powers $x^2$ and $x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$a - 2 = 1$, so $a = 3$",
       "r": "Compare the $x^2$ coefficients.",
       "m": "A1",
       "rules": [
        [
         "Equal polynomials",
         "two polynomials are equal for every $x$ only when the coefficients of each power are equal",
         "the two sides agree for every $x$"
        ]
       ],
       "y": "A difference in even one coefficient would give two different values for almost every $x$."
      },
      {
       "w": "$b = 3 - 2a = -3$",
       "r": "Match the $x$ coefficients.",
       "m": "A1"
      },
      {
       "f": "[[area x² ax 3 | x −2 | x³ ax² 3x ; −2x² −2ax −6]]",
       "c": ""
      },
      {
       "k": "At $x = 1$ the left side is $7 \\times (-1)$, and $1 + 1 - 3 - 6$ is also $-7$."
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
   "id": "a2-a-s-f3",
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
       "p": "Use the row for the power $4$, with $2x$ and $-y$ as the two terms."
      },
      {
       "f": "[[geo auto 260 170 | name 0,0 1 | name -0.8,-1 1 | name 0.8,-1 1 | name -1.6,-2 1 | name 0,-2 2 | name 1.6,-2 1 | name -2.4,-3 1 | name -0.8,-3 3 | name 0.8,-3 3 | name 2.4,-3 1 | name -3.2,-4 1 | name -1.6,-4 4 | name 0,-4 6 | name 1.6,-4 4 | name 3.2,-4 1 | plain -3.9,-4.42 3.9,-4.42 3.9,-3.55 -3.9,-3.55]]",
       "c": "The outlined row gives the coefficients for the power 4."
      },
      {
       "w": "Power $4$: $1, 4, 6, 4, 1$",
       "r": "Write the row of Pascal's triangle.",
       "m": "M1",
       "rules": [
        [
         "Pascal's triangle",
         "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
         "row $4$"
        ]
       ],
       "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
      },
      {
       "w": "$(2x)^4 + 4(2x)^3(-y) + 6(2x)^2(-y)^2 + 4(2x)(-y)^3 + (-y)^4$",
       "r": "Powers of $2x$ go down as powers of $-y$ go up.",
       "m": "A1",
       "rules": [
        [
         "Binomial pattern",
         "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
         "the two terms are $2x$ and $-y$"
        ]
       ],
       "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
      },
      {
       "w": "$16x^4 - 32x^3y + 24x^2y^2 - 8xy^3 + y^4$",
       "r": "Work out each coefficient, such as $6 \\times 4 = 24$.",
       "m": "A1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$(2x)^4 = 16x^4$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "k": "At $x = y = 1$ the bracket is $1$, and the coefficients add to $1$."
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
       "p": "Put $1$ for both letters, so only the coefficients remain."
      },
      {
       "w": "$(2 \\cdot 1 - 1)^4 = 1$",
       "r": "Substitute $x = 1$ and $y = 1$.",
       "m": "M1",
       "rules": [
        [
         "Sum of the coefficients",
         "substitute $x = 1$ into the polynomial",
         "every letter becomes $1$"
        ]
       ],
       "y": "Every power of $1$ is $1$, so only the coefficients are left to add."
      },
      {
       "w": "$16 - 32 + 24 - 8 + 1 = 1$",
       "r": "Add the coefficients to check.",
       "m": "A1"
      },
      {
       "k": "Both routes give the same total, $1$."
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
   "id": "a2-a-s-f4",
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
       "p": "Take out the common factor first. A difference of cubes is left."
      },
      {
       "w": "$54x^4 - 16x = 2x(27x^3 - 8)$",
       "r": "Take out $2x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "it is $2x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$27x^3 - 8 = (3x)^3 - 2^3$",
       "r": "Write both terms as cubes.",
       "m": "M1"
      },
      {
       "w": "$2x(3x - 2)(9x^2 + 6x + 4)$",
       "r": "Fill in the pattern.",
       "m": "A1",
       "rules": [
        [
         "Difference of cubes",
         "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
         "$a = 3x$, $b = 2$"
        ]
       ],
       "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
      },
      {
       "k": "At $x = 1$ the factors give $2 \\times 1 \\times 19 = 38$, which is $54 - 16$."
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
       "p": "Four terms suggest grouping. Look again at each bracket afterwards."
      },
      {
       "w": "$9x^2(x + 2) - 1(x + 2) = (x + 2)(9x^2 - 1)$",
       "r": "Group in pairs, then take out the common bracket.",
       "m": "M1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the common bracket is $x + 2$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$= (x + 2)(3x - 1)(3x + 1)$",
       "r": "The second bracket splits again.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 3x$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 1$ the product is $3 \\times 2 \\times 4 = 24$, matching $9 + 18 - 1 - 2$."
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
   "id": "a2-a-s-f5",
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
       "p": "The divisor is $x + 2$, so divide by $-2$. Keep a place for the missing power."
      },
      {
       "h": "Method 1: Synthetic division"
      },
      {
       "w": "$\\begin{array}{r|rrrr} -2 & 3 & 4 & 0 & -9 \\\\ & & -6 & 4 & -8 \\\\ \\hline & 3 & -2 & 4 & -17 \\end{array}$",
       "r": "Write $0$ for the missing $x$ term. Multiply by $-2$ and add in each column.",
       "m": "M1A1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = -2$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "$Q(x) = 3x^2 - 2x + 4$ and $R = -17$",
       "r": "The last number is the remainder.",
       "m": "A1"
      },
      {
       "w": "$(x + 2)(3x^2 - 2x + 4) - 17$",
       "r": "Write divisor times quotient, plus remainder.",
       "m": "A1",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "$D = x + 2$"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "h": "Method 2: Long division"
      },
      {
       "w": "$3x^3 \\div x = 3x^2$ and $(3x^3 + 4x^2) - (3x^3 + 6x^2) = -2x^2$",
       "r": "Divide the leading terms, multiply $3x^2(x + 2)$, and subtract.",
       "m": "M1",
       "rules": [
        [
         "Polynomial long division",
         "divide the leading terms, multiply back, subtract, and repeat",
         "the divisor is $x + 2$"
        ]
       ],
       "y": "Each round removes the highest power that is left, until what remains is too small to divide."
      },
      {
       "w": "$-2x^2 \\div x = -2x$ and $(-2x^2 + 0x) - (-2x^2 - 4x) = 4x$",
       "r": "Bring down $0x$ and repeat.",
       "m": "A1"
      },
      {
       "w": "$4x \\div x = 4$ and $(4x - 9) - (4x + 8) = -17$",
       "r": "Bring down $-9$ and repeat.",
       "m": "A1"
      },
      {
       "w": "$(x + 2)(3x^2 - 2x + 4) - 17$",
       "r": "Write divisor times quotient, plus remainder.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "k": "Both sides give $-17$ at $x = -2$, since $-24 + 16 - 9 = -17$."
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
   "id": "a2-a-s-f6",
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
       "p": "Each remainder is a value of $P$. Set the two values equal."
      },
      {
       "w": "$P(1) = 2 + k - 5 + 1 = k - 2$",
       "r": "The remainder on division by $x - 1$.",
       "m": "M1",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = 1$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "$P(-2) = -16 + 4k + 10 + 1 = 4k - 5$",
       "r": "The remainder on division by $x + 2$.",
       "m": "A1",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = -2$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "$k - 2 = 4k - 5$, so $k = 1$",
       "r": "The remainders are equal.",
       "m": "M1"
      },
      {
       "w": "Remainder $= -1$",
       "r": "Substitute $k = 1$ into $k - 2$.",
       "m": "A1"
      },
      {
       "k": "The other expression, $4(1) - 5$, is also $-1$."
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
   "id": "a2-a-s-f7",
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
       "p": "The leading coefficient is $2$, so halves can be zeros. Find one, divide, then factor."
      },
      {
       "w": "Possible zeros: $\\pm1, \\; \\pm2, \\; \\pm\\tfrac12$",
       "r": "Factors of the constant over factors of the leading coefficient.",
       "m": "M1",
       "rules": [
        [
         "Rational root theorem",
         "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
         "constant $2$, leading coefficient $2$"
        ]
       ],
       "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
      },
      {
       "w": "$P(-1) = -2 - 3 + 3 + 2 = 0$, so $x + 1$ is a factor",
       "r": "Let $P$ be the cubic, written $P(x)$.",
       "m": "A1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r = -1$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$\\begin{array}{r|rrrr} -1 & 2 & -3 & -3 & 2 \\\\ & & -2 & 5 & -2 \\\\ \\hline & 2 & -5 & 2 & 0 \\end{array}$, so $(x + 1)(2x^2 - 5x + 2)$",
       "r": "Divide by $x + 1$.",
       "m": "M1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = -1$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "$(x + 1)(2x - 1)(x - 2)$",
       "r": "Split $-5x$ into $-4x - x$, then group.",
       "m": "A1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$pq = 4$ and $p + q = -5$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$x = -1$, $x = \\tfrac12$ and $x = 2$",
       "r": "Set each factor equal to $0$.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 4 -10 10 | fn 2x^3-3x^2-3x+2 | pt -1,0 nw −1 | pt 0.5,0 ne ½ | pt 2,0 se 2 | tag -2.6,7 e y = P(x)]]",
       "c": ""
      },
      {
       "k": "The product of the zeros is $-1$, which is $-2 \\div 2$."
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
   "id": "a2-a-s-f8",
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
       "p": "A second zero comes free as the conjugate. The intercept fixes the constant in front."
      },
      {
       "w": "$1 + i$ is also a zero",
       "r": "The coefficients are real.",
       "m": "A1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 1$, $q = 1$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "Sum $= 2$ and product $= 2$, so $x^2 - 2x + 2$",
       "r": "Make the quadratic factor of the pair.",
       "m": "M1",
       "rules": [
        [
         "Sum and product of solutions",
         "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
         "sum $2$, product $2$"
        ]
       ],
       "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
      },
      {
       "w": "$P(x) = a(x - 4)(x^2 - 2x + 2)$",
       "r": "Let $P$ be the cubic, and call the constant in front $a$.",
       "m": "A1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "each zero gives a factor"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$P(0) = -8a = -24$, so $a = 3$",
       "r": "Substitute the $y$-intercept.",
       "m": "M1"
      },
      {
       "w": "$P(x) = 3x^3 - 18x^2 + 30x - 24$",
       "r": "Expand the product, then multiply by $3$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term times $3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "f": "[[plot -1 6 -30 25 | fn 3x^3-18x^2+30x-24 | pt 4,0 nw 4 | pt 0,-24 e (0, −24) | tag 0.5,18 e a = 3, y = P(x)]]",
       "c": ""
      },
      {
       "k": "At $x = 4$ the standard form gives $192 - 288 + 120 - 24 = 0$."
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
   "id": "a2-a-s-f9",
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
       "p": "No small integer works, so split the quartic into two quadratics. Grouping does the same job."
      },
      {
       "h": "Method 1: Two quadratic factors"
      },
      {
       "w": "$(x^2 + p)(x^2 - 2x + q)$",
       "r": "Let $p$ and $q$ be unknown numbers. This form gives $x^4 - 2x^3$.",
       "m": "M1"
      },
      {
       "w": "$x$: $\\; -2p = -18$, so $p = 9$. Constant: $\\; pq = -45$, so $q = -5$",
       "r": "Expand and match terms.",
       "m": "M1",
       "rules": [
        [
         "Equal polynomials",
         "two polynomials are equal for every $x$ only when the coefficients of each power are equal",
         "compare the $x$ terms and the constants"
        ]
       ],
       "y": "A difference in even one coefficient would give two different values for almost every $x$."
      },
      {
       "w": "$p + q = 4$, so $(x^2 + 9)(x^2 - 2x - 5) = 0$",
       "r": "The $x^2$ coefficient matches too, so this form works.",
       "m": "A1"
      },
      {
       "w": "$x^2 = -9$, so $x = \\pm 3i$",
       "r": "Solve the first factor.",
       "m": "A1",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 9$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "w": "$x = \\dfrac{2 \\pm \\sqrt{(-2)^2 - 4(1)(-5)}}{2} = 1 \\pm \\sqrt6$",
       "r": "Solve the second factor. Here $\\sqrt{24} = 2\\sqrt6$.",
       "m": "A1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -2$, $c = -5$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "h": "Method 2: Group the terms"
      },
      {
       "w": "$x^4 - 2x^3 - 5x^2 + 9x^2 - 18x - 45 = 0$",
       "r": "Split $4x^2$ into $-5x^2 + 9x^2$, so that two groups have the same shape.",
       "m": "M1"
      },
      {
       "w": "$x^2(x^2 - 2x - 5) + 9(x^2 - 2x - 5) = 0$",
       "r": "Take out a common factor from each group.",
       "m": "M1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the two groups share a trinomial"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$(x^2 + 9)(x^2 - 2x - 5) = 0$",
       "r": "Take out the common bracket.",
       "m": "A1"
      },
      {
       "w": "$x^2 = -9$, so $x = \\pm 3i$",
       "r": "Solve the first factor.",
       "m": "A1"
      },
      {
       "w": "$(x - 1)^2 = 6$, so $x = 1 \\pm \\sqrt6$",
       "r": "Complete the square in the second factor.",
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
       "h": "Then"
      },
      {
       "f": "[[plot -3 5 -75 30 | fn x^4-2x^3+4x^2-18x-45 | pt -1.449,0 sw 1 − √6 | pt 3.449,0 nw 1 + √6 | tag -2.6,-60 e p = 9, q = −5]]",
       "c": ""
      },
      {
       "k": "The two real zeros add to $2$ and multiply to $-5$, as the second factor requires."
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
   "id": "a2-a-s-f10",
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
       "p": "A touch means a squared factor and a crossing means a single one."
      },
      {
       "w": "$y = a(x + 2)(x - 3)^2$",
       "r": "Call the constant in front $a$. The graph crosses at $-2$ and touches at $3$.",
       "m": "M1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "the touching point needs a square"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$18 = a(2)(9) = 18a$, so $a = 1$",
       "r": "Substitute the point $(0, 18)$.",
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
       "w": "$y = (x + 2)(x - 3)^2$",
       "r": "Write the equation.",
       "m": "A1"
      },
      {
       "w": "$x > -2$, $x \\ne 3$",
       "r": "Here $y > 0$ needs $x + 2 > 0$, and $(x - 3)^2$ is $0$ at $x = 3$.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "the square of $x - 3$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "f": "[[plot -3 5 -4 22 | 1,-4,-3,18 | under x^3-4x^2-3x+18 ; -2 5 | pt -2,0 nw −2 | pt 3,0 s 3 | pt 0,18 ne (0, 18) | tag 1.2,19 e a = 1]]",
       "c": "The shaded parts are above the x-axis."
      },
      {
       "k": "One point on each side: $f(1) = 12$ is positive, while $f(-3) = -36$ is negative."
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
   "id": "a2-a-s-f11",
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
       "p": "Evaluate both ends and look for a sign change."
      },
      {
       "w": "$f(1) = -4$ and $f(2) = 11$",
       "r": "Substitute both ends of the interval.",
       "m": "M1"
      },
      {
       "w": "$f$ is continuous, and $f(1) < 0 < f(2)$",
       "r": "$f$ is a polynomial, and its sign changes.",
       "m": "R1"
      },
      {
       "w": "$f$ has a zero between $1$ and $2$",
       "r": "The graph must meet the axis on the way.",
       "m": "AG",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "$a = 1$, $b = 2$, $k = 0$"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "f": "[[plot -1 3 -10 14 | fn 2x^3+x-7 | pt 1,-4 e (1, −4) | pt 2,11 w (2, 11)]]",
       "c": ""
      },
      {
       "k": "A calculator puts the zero near $1.39$, inside the interval."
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
       "p": "Test the midpoint and see which half keeps the sign change."
      },
      {
       "w": "$f(1.5) = 2(3.375) + 1.5 - 7 = 1.25$",
       "r": "Test the middle of the interval.",
       "m": "M1",
       "rules": [
        [
         "Halving the interval",
         "test the midpoint, keep the half where the sign changes, and repeat",
         "the midpoint is $1.5$"
        ]
       ],
       "y": "A change of sign traps a zero, and each step makes the trap half as wide."
      },
      {
       "w": "$f(1) < 0 < f(1.5)$, so the zero is less than $1.5$",
       "r": "The sign changes between $1$ and $1.5$.",
       "m": "A1"
      },
      {
       "k": "This agrees with a zero near $1.39$."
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
   "id": "a2-a-s-f12",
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
       "p": "An odd function cannot have an even power."
      },
      {
       "w": "$k - 4 = 0$",
       "r": "The coefficient of $x^2$ must be $0$.",
       "m": "M1",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         "only odd powers survive"
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "w": "$k = 4$",
       "r": "Add $4$ to both sides.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 4 -24 24 | fn x^3+5x | pt 2,18 w (2, 18) | pt -2,-18 e (−2, −18)]]",
       "c": ""
      },
      {
       "k": "Substituting $k = 4$ leaves $x^3 + 5x$, whose values at $\\pm 1$ are $\\pm 6$."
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
       "p": "Use the definition, then confirm by substituting."
      },
      {
       "w": "$f(-2) = -f(2) = -18$",
       "r": "Use the definition of an odd function.",
       "m": "A1",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         "$x = 2$"
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "w": "$(-2)^3 + 5(-2) = -18$",
       "r": "Substitute $x = -2$ into $x^3 + 5x$.",
       "m": "A1"
      },
      {
       "k": "The two results agree, so the points $(2, 18)$ and $(-2, -18)$ pair up."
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
   "id": "a2-a-s-f13",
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
       "p": "Turning points to 3 significant figures come from the graph."
      },
      {
       "w": "$y = 0.5x^4 - 3x^2 + x + 1$",
       "r": "Graph the function and use G-Solv, then MIN.",
       "m": "M1"
      },
      {
       "w": "$(-1.81, -5.27)$ $(-1.81003\\ldots, -5.27188\\ldots)$",
       "r": "Read the minimum on the left.",
       "m": "A1"
      },
      {
       "w": "$(1.64, -1.81)$ $(1.64178\\ldots, -1.81184\\ldots)$",
       "r": "Move right to the second minimum.",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "two dips"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "f": "[[plot -4 4 -7 7 | fn 0.5x^4-3x^2+x+1 | pt -1.812,-5.273 s (−1.81, −5.27) | pt 1.644,-1.812 s (1.64, −1.81)]]",
       "c": ""
      },
      {
       "k": "Between the two dips there is a peak near $x = 0.17$, as a quartic with three turns needs."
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
       "p": "Both ends go up, so the lowest turning point is the floor of the graph."
      },
      {
       "w": "Least value at the lower minimum",
       "r": "Compare $-5.27$ and $-1.81$.",
       "m": "M1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "both ends go up"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$f(x) \\ge -5.27$",
       "r": "There is no greatest value.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "all the outputs"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "Heights such as $f(0) = 1$ and $f(3) = 17.5$ are above $-5.27$."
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
   "id": "a2-a-s-f14",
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
       "p": "The leading term gives the ends, and $x = 0$ gives the intercept."
      },
      {
       "w": "$f(x) \\to \\infty$ at both ends",
       "r": "The degree is even and the leading coefficient, $1$, is positive.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "even degree"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$f(0) = 36$",
       "r": "Substitute $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "it is $36$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "k": "At $x = 10$ and $x = -10$ the value is $8736$."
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
       "p": "Only even powers appear, so treat $x^2$ as one letter."
      },
      {
       "w": "Let $u = x^2$: $\\; u^2 - 13u + 36$",
       "r": "Let $u$ be $x^2$. Since $x^4 = (x^2)^2$, this is a quadratic.",
       "m": "M1"
      },
      {
       "w": "$(u - 4)(u - 9) = (x^2 - 4)(x^2 - 9)$",
       "r": "Two numbers with product $36$ and sum $-13$ are $-4$ and $-9$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$, $q = -9$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(x - 2)(x + 2)(x - 3)(x + 3)$",
       "r": "Both brackets split again.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$b = 2$ and $b = 3$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 1$ the product is $(-1)(3)(-2)(4) = 24$, matching $1 - 13 + 36$."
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
       "p": "Find the zeros, then decide the sign between them. Or solve in terms of $x^2$."
      },
      {
       "h": "Method 1: Signs between the zeros"
      },
      {
       "w": "Zeros: $-3, \\; -2, \\; 2, \\; 3$",
       "r": "Every factor is single, so the sign changes at each zero.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "four single zeros"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$f(0) = 36 > 0$",
       "r": "So $f$ is positive between $-2$ and $2$, and the signs alternate from there.",
       "m": "M1"
      },
      {
       "w": "$-3 < x < -2$ or $2 < x < 3$",
       "r": "These are the intervals where $f$ is negative.",
       "m": "A1"
      },
      {
       "h": "Method 2: Use the quadratic in $x^2$"
      },
      {
       "w": "$(u - 4)(u - 9) < 0$",
       "r": "Let $u$ be $x^2$, as in part (b).",
       "m": "M1"
      },
      {
       "w": "$4 < x^2 < 9$",
       "r": "A parabola that opens upward is negative between its zeros.",
       "m": "M1",
       "rules": [
        [
         "Sign of a quadratic",
         "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
         "zeros $4$ and $9$"
        ]
       ],
       "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
      },
      {
       "w": "$-3 < x < -2$ or $2 < x < 3$",
       "r": "Take square roots. Both signs of $x$ are possible.",
       "m": "A1"
      },
      {
       "h": "Then"
      },
      {
       "f": "[[plot -4 4 -10 45 | fn x^4-13x^2+36 | under x^4-13x^2+36 ; -3 -2 | under x^4-13x^2+36 ; 2 3 | pt -3,0 sw −3 | pt -2,0 ne −2 | pt 2,0 nw 2 | pt 3,0 se 3 | tag -1.4,42 e u = x²]]",
       "c": "The shaded parts are where f is negative."
      },
      {
       "k": "Trying numbers: $f(2.5)$ is about $-6.2$, but $f(4) = 84$ is well above zero."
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
       "p": "The same zeros mean the same factors, stretched by one constant."
      },
      {
       "w": "$y = a(x^2 - 4)(x^2 - 9)$ and $a(-4)(-9) = -18$",
       "r": "Call the constant $a$, and substitute $(0, -18)$.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "the same four zeros"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$a = -\\tfrac12$, so $y = -\\tfrac12(x^2 - 4)(x^2 - 9)$",
       "r": "Divide by $36$.",
       "m": "A1"
      },
      {
       "k": "This is $-\\tfrac12 f(x)$, so the intercept is $-\\tfrac12 \\times 36 = -18$."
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
   "id": "a2-a-s-f15",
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
       "p": "Each fact gives one equation in the two unknowns."
      },
      {
       "w": "$P(1) = 1 + a - 7 + b = -16$, so $a + b = -10$",
       "r": "The remainder on division by $x - 1$.",
       "m": "M1",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$r = 1$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "$P(3) = 27 + 9a - 21 + b = 0$, so $9a + b = -6$",
       "r": "A factor gives the value $0$.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r = 3$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$8a = 4$, so $a = \\tfrac12$",
       "r": "Subtract the first equation from the second.",
       "m": "A1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "subtract to remove $b$"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$b = -\\tfrac{21}{2}$",
       "r": "Substitute $a = \\tfrac12$ into $a + b = -10$.",
       "m": "A1"
      },
      {
       "k": "With these values $P(1) = 1 + 0.5 - 7 - 10.5 = -16$."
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
       "p": "Divide by the known factor."
      },
      {
       "w": "$\\begin{array}{r|rrrr} 3 & 1 & \\tfrac12 & -7 & -\\tfrac{21}{2} \\\\[6pt] & & 3 & \\tfrac{21}{2} & \\tfrac{21}{2} \\\\[6pt] \\hline & 1 & \\tfrac72 & \\tfrac72 & 0 \\end{array}$",
       "r": "Multiply by $3$ and add in each column.",
       "m": "M1A1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$r = 3$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "$P(x) = (x - 3)\\left(x^2 + \\tfrac72 x + \\tfrac72\\right)$",
       "r": "Read the quotient from the bottom row.",
       "m": "A1",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "the remainder is $0$"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "k": "The constants $-3$ and $\\tfrac72$ multiply to $-\\tfrac{21}{2}$, which is $b$."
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
       "p": "The factor $x - 3$ gives one zero. The discriminant decides the others."
      },
      {
       "w": "$\\Delta = \\left(\\tfrac72\\right)^2 - 4(1)\\left(\\tfrac72\\right) = -\\tfrac74$",
       "r": "Find the discriminant of the quadratic factor.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$\\Delta < 0$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "The only real zero is $x = 3$",
       "r": "The quadratic has no real zeros.",
       "m": "R1"
      },
      {
       "f": "[[plot -5 5 -25 20 | fn x^3+0.5x^2-7x-10.5 | pt 3,0 nw 3]]",
       "c": ""
      },
      {
       "k": "The quadratic is $\\left(x + \\tfrac74\\right)^2 + \\tfrac{7}{16}$, which never reaches zero."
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
   "id": "a2-a-s-f16",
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
       "p": "Use the row for a cube, with $1$ and $2i$ as the two terms."
      },
      {
       "w": "$1^3 + 3(1)^2(2i) + 3(1)(2i)^2 + (2i)^3$",
       "r": "Use the row $1, 3, 3, 1$.",
       "m": "M1",
       "rules": [
        [
         "Cube of a binomial",
         "$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$",
         "$a = 1$, $b = 2i$"
        ]
       ],
       "y": "Multiply $(a \\pm b)^2$ by $(a \\pm b)$ once more. Each middle term then appears three times."
      },
      {
       "w": "$= 1 + 6i - 12 - 8i$",
       "r": "$(2i)^2 = -4$ and $(2i)^3 = -8i$.",
       "m": "A1",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$i^3 = -i$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$= -11 - 2i$",
       "r": "Combine the real parts and the imaginary parts.",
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
       "k": "Another route: $z^2 = -3 + 4i$, and multiplying by $1 + 2i$ gives $-11 - 2i$."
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
       "p": "Substitute $z$ into $P$ and show that the total is zero."
      },
      {
       "w": "$z^2 = 1 + 4i + 4i^2 = -3 + 4i$",
       "r": "Square $1 + 2i$.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 1$, $b = 2i$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$P(z) = (-11 - 2i) + (-3 + 4i) - (1 + 2i) + 15$",
       "r": "Substitute $z^3$ from part (a), $z^2$ and $z$.",
       "m": "M1"
      },
      {
       "w": "$= 0 + 0i = 0$",
       "r": "Real parts $-11 - 3 - 1 + 15$, imaginary parts $-2 + 4 - 2$.",
       "m": "A1",
       "rules": [
        [
         "Adding complex numbers",
         "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
         "both parts vanish"
        ]
       ],
       "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
      },
      {
       "w": "$z$ is a zero of $P$",
       "r": "State the conclusion.",
       "m": "AG"
      },
      {
       "k": "Both totals, real and imaginary, are zero separately."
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
       "p": "The conjugate is a zero too. The sum or the product then gives the third."
      },
      {
       "w": "$1 - 2i$ is a zero",
       "r": "The coefficients are real.",
       "m": "A1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 1$, $q = 2$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "Sum $= 2$ and product $= 5$, so $P(x) = (x^2 - 2x + 5)(x + 3)$",
       "r": "The last factor ends in $3$, since $5 \\times 3 = 15$.",
       "m": "M1",
       "rules": [
        [
         "Sum and product of solutions",
         "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
         "sum $2$, product $5$"
        ]
       ],
       "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
      },
      {
       "w": "$x = -3$",
       "r": "Set $x + 3$ equal to $0$.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 3 -4 4 | grid | arr 0,0 1,2 | arr 0,0 1,-2 | arr 0,0 -3,0 | pt 1,2 e 1 + 2i | pt 1,-2 e 1 − 2i | pt -3,0 n −3 | xl real part | yl imaginary part]]",
       "c": ""
      },
      {
       "k": "The three zeros add to $2 - 3 = -1$, the opposite of the $x^2$ coefficient."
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
   "id": "a2-a-s-f17",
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
       "p": "\"Greatest depth\" on a restricted time needs the graph and its domain."
      },
      {
       "w": "$y = 0.02x^3 - 0.36x^2 + 1.4x + 3$ for $0 \\le x \\le 6$",
       "r": "Graph the depth and use G-Solv, then MAX.",
       "m": "M1"
      },
      {
       "w": "$4.56$ $(4.56323\\ldots)$ m",
       "r": "Read the $y$-coordinate. The maximum is at $t = 2.44097\\ldots$",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "the peak inside the first $6$ hours"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "f": "[[plot 0 15 0 8 | fn 0.02x^3-0.36x^2+1.4x+3 ; 0 14 | pt 2.441,4.563 n (2.44, 4.56) | xl time t (h) | yl depth (m)]]",
       "c": ""
      },
      {
       "k": "At the ends of the period the depth is $3$ m and $2.76$ m, both lower."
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
       "p": "The least depth can be at a dip or at an end, so compare them."
      },
      {
       "w": "$t = 9.56$ $(9.55902\\ldots)$ h",
       "r": "Use G-Solv, then MIN, on $0 \\le t \\le 14$.",
       "m": "A1"
      },
      {
       "w": "$0.957$ $(0.956760\\ldots)$ m",
       "r": "The depth there is less than $d(0) = 3$ and $d(14) = 6.92$.",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "the dip is also the global minimum"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "Nearby times give more: $d(9) = 1.02$ and $d(10) = 1$."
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
       "p": "The depth goes from above $2$ to below $2$, so it equals $2$ on the way."
      },
      {
       "w": "$d(6) = 2.76$ and $d(9) = 1.02$",
       "r": "Substitute both ends of the interval.",
       "m": "M1"
      },
      {
       "w": "$1.02 < 2 < 2.76$",
       "r": "$d$ is a polynomial, so it is continuous, and $2$ lies between.",
       "m": "R1",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "$a = 6$, $b = 9$, $k = 2$"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "w": "$t = 7.03$ $(7.02864\\ldots)$ h",
       "r": "Graph $y = 2$ as well, and use G-Solv, then INTSECT.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$d(t) = 2$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "f": "[[plot 0 15 0 8 | fn 0.02x^3-0.36x^2+1.4x+3 ; 0 14 | ha 2 | pt 7.03,2 ne t = 7.03 | pt 9.56,0.957 n | xl time t (h) | yl depth (m)]]",
       "c": ""
      },
      {
       "k": "Just before and just after, $d(7) = 2.02$ and $d(7.1) = 1.95$."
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
       "p": "Add the two expressions, one power at a time."
      },
      {
       "w": "$0.02t^3 - 0.36t^2 + 1.4t + 3 + 0.1t + 0.5$",
       "r": "Add the two expressions.",
       "m": "M1"
      },
      {
       "w": "$0.02t^3 - 0.36t^2 + 1.5t + 3.5$",
       "r": "Combine $1.4t + 0.1t$ and $3 + 0.5$.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "the $t$ terms and the constants"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $t = 10$ the two ways give $1 + 1.5 = 2.5$ and $20 - 36 + 15 + 3.5 = 2.5$."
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
 ],
 "setb": [
  {
   "id": "a2-b-s-m1",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which polynomial has a graph that goes down at **both** ends?",
   "opts": [
    {
     "t": "$(x - 2)(x + 1)(x - 4)(x + 5)$",
     "fb": "What is the leading term?",
     "ok": false,
     "y": "The degree is even, but the leading term is $x^4$, so both ends go up."
    },
    {
     "t": "$-2(x + 1)(x - 3)^2$",
     "fb": "What is the degree?",
     "ok": false,
     "y": "The leading coefficient is negative, but the degree is $3$, so the ends go in opposite directions."
    },
    {
     "t": "$(x - 2)^2(5 - x)(x + 1)$",
     "fb": "The leading term is $x^2 \\cdot (-x) \\cdot x = -x^4$.",
     "ok": true
    },
    {
     "t": "$(3 - x)^2(x + 1)^2$",
     "fb": "What is the sign of $(-x)^2$?",
     "ok": false,
     "y": "Saw the minus sign in $3 - x$. Squaring removes it, so the leading term is $x^4$."
    }
   ],
   "sol": [
    {
     "p": "Only the leading term decides the ends. Multiply the $x$ part of each bracket, with its sign."
    },
    {
     "w": "$x^2 \\cdot (-x) \\cdot x = -x^4$",
     "r": "Take the leading term of each factor in the first option.",
     "rules": [
      [
       "Degree of a product",
       "degrees add: $x^m \\cdot x^n = x^{m+n}$",
       "$2 + 1 + 1 = 4$"
      ]
     ],
     "y": "The highest power of the product comes from multiplying the highest power of each factor."
    },
    {
     "w": "Both ends go down",
     "r": "The degree is even and the leading coefficient is negative.",
     "rules": [
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       "$n = 4$, $a = -1$"
      ]
     ],
     "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "f": "[[plot -4 5 -20 20 | fn x^2*(3-x)*(x+2) | step 1 5]]",
     "c": "One graph with the leading term $-x^4$. Both ends go down."
    },
    {
     "k": "At $x = 10$ the value is $64 \\times (-5) \\times 11 < 0$, and at $x = -10$ it is $144 \\times 15 \\times (-9) < 0$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which expression is equal to $(5x - 1)(25x^2 + 5x + 1)$?",
   "opts": [
    {
     "t": "$(5x - 1)^3$",
     "fb": "Is the second bracket equal to $(5x - 1)^2$?",
     "ok": false,
     "y": "The square of $5x - 1$ has the middle term $-10x$, not $5x$."
    },
    {
     "t": "$125x^3 + 1$",
     "fb": "What is $-1 \\times 1$?",
     "ok": false,
     "y": "Took the sign from the second bracket. The first bracket has the sign of the answer."
    },
    {
     "t": "$125x^3 - 25x^2 - 1$",
     "fb": "Collect all the $x^2$ terms.",
     "ok": false,
     "y": "Missed the term $5x \\times 5x = 25x^2$, which cancels the $-25x^2$."
    },
    {
     "t": "$125x^3 - 1$",
     "fb": "This is the pattern for a difference of cubes.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look at the shape: a short bracket, then three terms with a plus in the middle. It matches a special product."
    },
    {
     "w": "$5x$ and $1$ are the numbers being cubed",
     "r": "Compare the brackets with $(a - b)(a^2 + ab + b^2)$.",
     "rules": [
      [
       "Difference of cubes",
       "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
       "$a = 5x$, $b = 1$"
      ]
     ],
     "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
    },
    {
     "w": "$(5x)^3 - 1^3 = 125x^3 - 1$",
     "r": "Cube both terms."
    },
    {
     "k": "Test the value $x = 1$: the brackets are $4$ and $31$, with the product $124$, one less than $125$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "$f(x) = x^2(x + 3)(x - 5)$. What is the solution of $f(x) < 0$?",
   "opts": [
    {
     "t": "$-3 < x < 5$, $x \\ne 0$",
     "fb": "The sign does not change at $0$, but $f(0) = 0$ is not negative.",
     "ok": true
    },
    {
     "t": "$0 < x < 5$",
     "fb": "Is $f(-1)$ positive or negative?",
     "ok": false,
     "y": "Changed the sign at $0$. The factor $x^2$ is never negative."
    },
    {
     "t": "$-3 < x < 5$",
     "fb": "What is $f(0)$?",
     "ok": false,
     "y": "Forgot that the graph touches the axis at $x = 0$, where $f$ is $0$."
    },
    {
     "t": "$x < -3$ or $x > 5$",
     "fb": "Test $x = 6$.",
     "ok": false,
     "y": "Took the side where the product is positive."
    }
   ],
   "sol": [
    {
     "p": "The factor $x^2$ cannot be negative, so the other two factors decide the sign. Look at $x = 0$ on its own."
    },
    {
     "w": "$(x + 3)(x - 5) < 0$ for $-3 < x < 5$",
     "r": "This part is a parabola that opens upward.",
     "rules": [
      [
       "Sign of a quadratic",
       "with two roots, $ax^2 + bx + c$ has the sign of $a$ outside them and the opposite sign between them",
       "zeros $-3$ and $5$"
      ]
     ],
     "y": "The parabola can move from one side of the $x$-axis to the other only at a root."
    },
    {
     "w": "Leave out $x = 0$",
     "r": "There $x^2 = 0$, so the graph touches the axis.",
     "rules": [
      [
       "Repeated factor",
       "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
       "$x^2$ touches at $x = 0$"
      ]
     ],
     "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
    },
    {
     "f": "[[plot -4 6 -80 40 | noyt | fn x^2(x+3)(x-5) | @ -3,0 0,0 5,0]]",
     "c": ""
    },
    {
     "k": "$f(-1) = 1 \\times 2 \\times (-6) = -12$ and $f(1) = 1 \\times 4 \\times (-4) = -16$ are both negative."
    }
   ],
   "marks": 1,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-m4",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A cubic $f$ has a local maximum at $(-1, 6)$ and a local minimum at $(2, -3)$. How many real solutions does $f(x) = 7$ have?",
   "hint": "sketch",
   "opts": [
    {
     "t": "One",
     "fb": "The graph passes the height $7$ only on its last rise.",
     "ok": true
    },
    {
     "t": "Three",
     "fb": "Is $7$ between $-3$ and $6$?",
     "ok": false,
     "y": "Heights between the two turning points are reached three times, but $7$ is above both."
    },
    {
     "t": "None",
     "fb": "Is $6$ the greatest value of the whole graph?",
     "ok": false,
     "y": "Treated the local maximum as the greatest value. A cubic has no greatest value."
    },
    {
     "t": "Two",
     "fb": "Sketch the line $y = 7$ on the graph.",
     "ok": false,
     "y": "This happens only when the line goes through a turning point."
    }
   ],
   "sol": [
    {
     "p": "Turn the question into a picture: where does the horizontal line $y = 7$ cross the graph?"
    },
    {
     "f": "[[plot -3.2 5 -8 12 | noyt | fn (2x^3-3x^2-12x+11)/3 | dash 0,7 | pt -1,6 s (−1, 6) | pt 2,-3 s (2, −3)]]",
     "c": "The line $y = 7$ is above the local maximum, so it crosses only the last part."
    },
    {
     "w": "The graph rises to $6$, falls to $-3$, then rises without end",
     "r": "Put the turning points in order.",
     "rules": [
      [
       "Local and global extrema",
       "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
       "the maximum $6$ is only local"
      ],
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       "the graph goes up on the right"
      ]
     ],
     "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones.\nAn even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "k": "The curve $f(x) = \\tfrac13(2x^3 - 3x^2 - 12x + 11)$ has these turning points, and $f(4) = 15$ is above $7$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "a2-b-s-m5",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the coefficient of $x^2$ in $(x + 1)^4 - (x^2 + 3)^2$?",
   "opts": [
    {
     "t": "$0$",
     "fb": "$6x^2 - 6x^2 = 0$.",
     "ok": true
    },
    {
     "t": "$3$",
     "fb": "How many times does the product $3 \\cdot x^2$ appear?",
     "ok": false,
     "y": "Did not double the middle term, $2 \\cdot 3x^2$."
    },
    {
     "t": "$6$",
     "fb": "Does $(x^2 + 3)^2$ have an $x^2$ term?",
     "ok": false,
     "y": "Squared term by term and got $x^4 + 9$. The middle term is missing."
    },
    {
     "t": "$12$",
     "fb": "What does the minus sign do to $6x^2$?",
     "ok": false,
     "y": "Added the two $x^2$ terms instead of subtracting."
    }
   ],
   "sol": [
    {
     "p": "There is no need for a full expansion. Find the $x^2$ term of each part, then subtract."
    },
    {
     "w": "$(x + 1)^4$ has the term $6x^2$",
     "r": "Use the row $1, 4, 6, 4, 1$.",
     "rules": [
      [
       "Pascal's triangle",
       "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
       "$n = 4$"
      ]
     ],
     "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
    },
    {
     "w": "$(x^2 + 3)^2$ has the term $2 \\cdot 3 \\cdot x^2 = 6x^2$",
     "r": "Use the middle term of the square.",
     "rules": [
      [
       "Square of a binomial",
       "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
       "$a = x^2$, $b = 3$"
      ]
     ],
     "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
    },
    {
     "w": "$6x^2 - 6x^2 = 0$",
     "r": "Subtract the like terms."
    },
    {
     "k": "Expand both powers in full. The terms $x^4$ and $6x^2$ cancel, and $1 - 9$ leaves $-8$."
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
   "id": "a2-b-s-m6",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Dividing $P(x)$ by $x + 3$ leaves the remainder $4$. Which polynomial must have $x + 3$ as a factor?",
   "opts": [
    {
     "t": "$P(x) - 4$",
     "fb": "Its value at $x = -3$ is $4 - 4 = 0$.",
     "ok": true
    },
    {
     "t": "$P(x - 4)$",
     "fb": "What does subtracting inside the bracket do to the graph?",
     "ok": false,
     "y": "Moved the graph sideways. The remainder is a height."
    },
    {
     "t": "$4P(x)$",
     "fb": "What is $4 \\times 4$?",
     "ok": false,
     "y": "Multiplying makes the remainder $16$. It does not remove it."
    },
    {
     "t": "$P(x) + 4$",
     "fb": "What is its value at $x = -3$?",
     "ok": false,
     "y": "Added the remainder instead of taking it away. This leaves the remainder $8$."
    }
   ],
   "sol": [
    {
     "p": "A factor leaves no remainder. Think about what to do to $P(x)$ so that nothing is left over."
    },
    {
     "w": "$P(-3) = 4$",
     "r": "The remainder is the value at $x = -3$.",
     "rules": [
      [
       "Remainder theorem",
       "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
       "$c = -3$"
      ]
     ],
     "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
    },
    {
     "w": "$P(-3) - 4 = 0$, so $x + 3$ is a factor of $P(x) - 4$",
     "r": "Subtract the part that is left over.",
     "rules": [
      [
       "Factor theorem",
       "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
       "$c = -3$"
      ]
     ],
     "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
    },
    {
     "k": "For example $P(x) = x + 7 = (x + 3) + 4$. Then $P(x) - 4 = x + 3$."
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
   "id": "a2-b-s-m7",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A polynomial with integer coefficients has the zero $-\\tfrac35$. What must be true?",
   "opts": [
    {
     "t": "$\\tfrac35$ is also a zero",
     "fb": "Do rational zeros come in pairs?",
     "ok": false,
     "y": "Only zeros with a root or with $i$ must come in conjugate pairs."
    },
    {
     "t": "The leading coefficient is $5$ and the constant term is $3$",
     "fb": "What if the polynomial is multiplied by $2$?",
     "ok": false,
     "y": "True for $5x + 3$, but other polynomials can have multiples of these numbers."
    },
    {
     "t": "$3$ divides the leading coefficient, and $5$ divides the constant term",
     "fb": "Solve $5x + 3 = 0$ and look at the two numbers.",
     "ok": false,
     "y": "Swapped the roles of the top and the bottom."
    },
    {
     "t": "$5$ divides the leading coefficient, and $3$ divides the constant term",
     "fb": "The bottom goes with the leading coefficient, the top with the constant.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The zero belongs to a factor with integer coefficients. See what that factor does to the first and last coefficients."
    },
    {
     "w": "$5x + 3$ is a factor",
     "r": "Clear the fraction in $x = -\\tfrac35$.",
     "rules": [
      [
       "Factor theorem",
       "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
       "$5x + 3 = 0$ at $x = -\\tfrac35$"
      ]
     ],
     "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
    },
    {
     "w": "The leading coefficient is a multiple of $5$ and the constant term is a multiple of $3$",
     "r": "Multiply out: the first terms and the last terms each give one product.",
     "rules": [
      [
       "Rational root theorem",
       "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
       "$p = -3$, $q = 5$"
      ]
     ],
     "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
    },
    {
     "k": "$(5x + 3)(2x - 7) = 10x^2 - 29x - 21$. Here $5$ divides $10$, and $3$ divides $-21$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A polynomial of degree $5$ with real coefficients has the zeros $2i$ and $1 - i$. What can you conclude about its real zeros?",
   "opts": [
    {
     "t": "It has exactly three",
     "fb": "What are the conjugates of $2i$ and $1 - i$?",
     "ok": false,
     "y": "Counted only the two given zeros as imaginary."
    },
    {
     "t": "It has exactly one",
     "fb": "Four zeros are imaginary, so one is left.",
     "ok": true
    },
    {
     "t": "It has none",
     "fb": "How many zeros does degree $5$ give?",
     "ok": false,
     "y": "Both given zeros are imaginary, but a polynomial of odd degree always has a real zero."
    },
    {
     "t": "It has one, three or five",
     "fb": "How many imaginary zeros do you already know?",
     "ok": false,
     "y": "True for degree $5$ in general, but the given zeros tell you more."
    }
   ],
   "sol": [
    {
     "p": "Count all the zeros first. Then see how many places the imaginary ones take."
    },
    {
     "w": "There are $5$ zeros in total",
     "r": "Use the degree.",
     "rules": [
      [
       "Fundamental theorem of algebra",
       "a polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counting repeats",
       "$n = 5$"
      ]
     ],
     "y": "Every such polynomial has at least one complex zero. Divide its factor out and repeat on what is left, $n$ times in all."
    },
    {
     "w": "$2i$, $-2i$, $1 - i$ and $1 + i$ are zeros",
     "r": "The coefficients are real, so add the conjugates.",
     "rules": [
      [
       "Conjugate roots",
       "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
       "$2i$ and $1 - i$"
      ]
     ],
     "y": "The quadratic formula adds and subtracts the same imaginary number."
    },
    {
     "w": "$5 - 4 = 1$, and the last zero must be real",
     "r": "An imaginary zero would need a partner."
    },
    {
     "k": "$(x^2 + 4)(x^2 - 2x + 2)(x - 3)$ is an example: degree $5$ and only one real zero."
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
   "id": "a2-b-s-m9",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "$f$ is a polynomial with $f(2) = 5$ and $f(6) = -1$. Which must be true?",
   "opts": [
    {
     "t": "$f$ has exactly one zero between $2$ and $6$",
     "fb": "Could it cross the axis three times?",
     "ok": false,
     "y": "There is at least one zero, but there may be more."
    },
    {
     "t": "$f(x) = 3$ has a solution between $2$ and $6$",
     "fb": "$3$ is between $5$ and $-1$, and a polynomial has no jumps.",
     "ok": true
    },
    {
     "t": "$f(x) = 6$ has no solution between $2$ and $6$",
     "fb": "Could the graph rise before it falls?",
     "ok": false,
     "y": "The theorem says which heights must be reached. It does not say which cannot be."
    },
    {
     "t": "$f(4) = 2$",
     "fb": "Is $f$ a line?",
     "ok": false,
     "y": "Took the middle of both intervals. That works only for a straight line."
    }
   ],
   "sol": [
    {
     "p": "The graph goes from height $5$ to height $-1$ without a break. Ask which heights it cannot avoid."
    },
    {
     "f": "[[plot -1 8 -3 7 | fn 5-1.5*(x-2) ; 2 6 | ha 3 | dots 3.333,3 | pt 2,5 ne (2, 5) | pt 6,-1 sw (6, −1)]]",
     "c": "Any unbroken graph from one point to the other crosses the dashed line."
    },
    {
     "w": "$-1 < 3 < 5$",
     "r": "Compare $3$ with the heights at the two ends."
    },
    {
     "w": "$f(x) = 3$ for some $x$ between $2$ and $6$",
     "r": "The graph is continuous, so it passes through every height in between.",
     "rules": [
      [
       "Intermediate value theorem",
       "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
       "$k = 3$, from $5$ to $-1$"
      ]
     ],
     "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a2-b-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A function has $f(2) = 5$ and $f(-2) = -5$. What can you conclude?",
   "opts": [
    {
     "t": "It is odd",
     "fb": "Does one pair show what happens for every $x$?",
     "ok": false,
     "y": "Used one pair as a proof. The rule must hold for all $x$."
    },
    {
     "t": "It is even",
     "fb": "What would $f(-2)$ be for an even function?",
     "ok": false,
     "y": "Mixed up the two definitions. An even function gives equal values."
    },
    {
     "t": "It is not even, and it may or may not be odd",
     "fb": "One pair is enough to rule out even, but not to prove odd.",
     "ok": true
    },
    {
     "t": "It is neither even nor odd",
     "fb": "Does this pair break the rule for an odd function?",
     "ok": false,
     "y": "The pair fits an odd function, so odd is still possible."
    }
   ],
   "sol": [
    {
     "p": "Test each definition with the pair. One example can break a rule, but it cannot prove one."
    },
    {
     "f": "[[plot -4 4 -8 8 | pt 2,5 e (2, 5) | pt -2,-5 w (−2, −5) | seg -2,-5 2,5 -- | step 1 2]]",
     "c": "The two points are a half turn apart, but nothing is known about the others."
    },
    {
     "w": "$f(-2) \\ne f(2)$, so $f$ is not even",
     "r": "An even function would give $5$ again.",
     "rules": [
      [
       "Even function",
       "$f(-x) = f(x)$ for every $x$: the graph is symmetric in the $y$-axis",
       "$x = 2$"
      ]
     ],
     "y": "Opposite inputs give equal outputs, so every point has a mirror image across the $y$-axis."
    },
    {
     "w": "$f(-2) = -f(2)$ fits an odd function, but only at $x = 2$",
     "r": "Other values of $x$ are not known.",
     "rules": [
      [
       "Odd function",
       "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
       "$x = 2$"
      ]
     ],
     "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
    },
    {
     "k": "$\\tfrac52x$ is odd and has these values. So does $x^2 + \\tfrac52x - 4$, which is not odd."
    }
   ],
   "marks": 1,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "From the intercept to the ends",
   "stem": "$P(x) = k(x - 2)(x + 1)^2(3 - x)$, and the $y$-intercept of the graph is $12$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find $k$.",
     "sol": [
      {
       "p": "The $y$-intercept is the value at $x = 0$. That leaves only $k$ unknown."
      },
      {
       "w": "$k(-2)(1)^2(3) = 12$",
       "r": "Put in $x = 0$ and $P(0) = 12$.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$x = 0$, $y = 12$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$-6k = 12$, so $k = -2$",
       "r": "Multiply the numbers, then divide by $-6$.",
       "m": "A1"
      },
      {
       "k": "The four factors $-2$, $-2$, $1$ and $3$ multiply to $12$, the given intercept."
      }
     ],
     "ans": "$k = -2$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Describe the end behavior of $P(x) = -2(x - 2)(x + 1)^2(3 - x)$.",
     "sol": [
      {
       "p": "Do not expand. Multiply only the leading terms, and watch the minus sign in $3 - x$."
      },
      {
       "w": "$-2 \\cdot x \\cdot x^2 \\cdot (-x) = 2x^4$",
       "r": "Take the leading term of each factor.",
       "m": "M1",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         "degree $1 + 2 + 1 = 4$"
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
      },
      {
       "w": "$P(x) \\to \\infty$ at both ends",
       "r": "The degree is even and the leading coefficient is positive.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "$n = 4$, $a = 2$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "f": "[[plot -3 5 -14 26 | fn 2*(x-2)*(x+1)^2*(x-3) | pt 0,12 nw (0, 12) | step 1 5]]",
       "c": "The graph passes through $(0, 12)$ and goes up at both ends."
      },
      {
       "k": "At $x = 10$ the value is $-2 \\times 8 \\times 121 \\times (-7)$, which is large and positive."
      }
     ],
     "ans": "Up at both ends"
    }
   ],
   "marks": 4,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A beam with a hole",
   "stem": "A concrete beam has length $2x$ cm. Its rectangular end is $(x + 4)$ cm by $(x + 2)$ cm. A square hole of side $x$ cm goes through the whole length.\n\n[[geo auto 230 200 | poly 0,0 9,0 9,7 0,7 | plain 2,1 7,1 7,6 2,6 | side 9,0 0,0 x + 4 | side 9,7 9,0 x + 2 | side 2,6 7,6 x]]",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Write the volume of concrete as a polynomial in standard form.",
     "sol": [
      {
       "p": "The end is a rectangle with a square removed. Work out that area first, then multiply by the length."
      },
      {
       "w": "$(x + 4)(x + 2) = x^2 + 6x + 8$",
       "r": "Expand the area of the whole end.",
       "m": "M1A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of $x + 4$ multiplies each term of $x + 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 + 6x + 8 - x^2 = 6x + 8$",
       "r": "Take away the area of the square hole.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "the $x^2$ terms cancel"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$2x(6x + 8) = 12x^2 + 16x$",
       "r": "Multiply by the length.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2x$ multiplies both terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$: the end is $5 \\times 3 - 1 = 14$, the length is $2$, and $28 = 12 + 16$."
      }
     ],
     "ans": "$12x^2 + 16x$ cm³"
    }
   ],
   "marks": 4,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "A power by hand",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Expand $(3x + 2y)^3$.",
     "sol": [
      {
       "p": "Take the coefficients from Pascal's triangle. Then raise the whole of $3x$ and the whole of $2y$ to each power."
      },
      {
       "w": "$1(3x)^3 + 3(3x)^2(2y) + 3(3x)(2y)^2 + 1(2y)^3$",
       "r": "Use the row $1, 3, 3, 1$.",
       "m": "M1",
       "rules": [
        [
         "Pascal's triangle",
         "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
         "$n = 3$"
        ]
       ],
       "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
      },
      {
       "w": "$27x^3 + 3(9x^2)(2y) + 3(3x)(4y^2) + 8y^3$",
       "r": "Work out each power.",
       "m": "A1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "for example $(3x)^2 = 9x^2$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "w": "$27x^3 + 54x^2y + 36xy^2 + 8y^3$",
       "r": "Multiply the numbers.",
       "m": "A1"
      },
      {
       "k": "Put $x = y = 1$: the coefficients add to $125$, which is $5^3$."
      }
     ],
     "ans": "$27x^3 + 54x^2y + 36xy^2 + 8y^3$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Use the expansion of $(3x + 2y)^3$ to find $32^3$ without a calculator.",
     "sol": [
      {
       "p": "Write $32$ in the form $3x + 2y$ with numbers whose powers are easy."
      },
      {
       "w": "$32 = 3(10) + 2(1)$, so $x = 10$ and $y = 1$",
       "r": "Choose a power of ten for $x$.",
       "m": "M1"
      },
      {
       "w": "$27\\,000 + 5400 + 360 + 8 = 32\\,768$",
       "r": "Put the values into each term and add.",
       "m": "A1",
       "rules": [
        [
         "Binomial pattern",
         "$(a + b)^n$ has $n + 1$ terms: the powers of $a$ fall from $n$ to $0$ while the powers of $b$ rise",
         "the four terms are $27x^3$, $54x^2y$, $36xy^2$ and $8y^3$"
        ]
       ],
       "y": "Each term takes one letter from each of the $n$ brackets, so its two exponents add to $n$."
      },
      {
       "k": "$32 = 2^5$, so $32^3 = 2^{15} = 32\\,768$."
      }
     ],
     "ans": "$32\\,768$"
    }
   ],
   "marks": 5,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Factor completely",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "$3x^5 - 48x$",
     "sol": [
      {
       "p": "Look for a common factor first. What is left is a difference of squares, and it can be used twice."
      },
      {
       "w": "$3x(x^4 - 16)$",
       "r": "Take out $3x$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$3x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$3x(x^2 - 4)(x^2 + 4)$",
       "r": "Write $x^4 - 16$ as $(x^2)^2 - 4^2$.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x^2$, $b = 4$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$3x(x - 2)(x + 2)(x^2 + 4)$",
       "r": "Factor $x^2 - 4$ again. $x^2 + 4$ has no real factors.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 1$ the four factors are $3$, $-1$, $3$ and $5$. Their product is $-45$, the same as $3 - 48$."
      }
     ],
     "ans": "$3x(x - 2)(x + 2)(x^2 + 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "$5x^3 + 40$",
     "sol": [
      {
       "p": "After the common factor is out, the number that is left is a perfect cube."
      },
      {
       "w": "$5(x^3 + 8)$",
       "r": "Take out $5$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$5$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$5(x + 2)(x^2 - 2x + 4)$",
       "r": "Use $8 = 2^3$.",
       "m": "A1",
       "rules": [
        [
         "Sum of cubes",
         "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
      },
      {
       "k": "The only real zero is $x = -2$, and $5(-8) + 40 = 0$."
      }
     ],
     "ans": "$5(x + 2)(x^2 - 2x + 4)$"
    }
   ],
   "marks": 5,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "One polynomial, two divisors",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "When $P(x)$ is divided by $x - 3$, the quotient is $2x^2 + x - 4$ and the remainder is $5$. Find the quotient and the remainder when $P(x)$ is divided by $x + 1$.",
     "sol": [
      {
       "p": "$P(x)$ is not given, but it can be rebuilt from its first division. Then divide again."
      },
      {
       "w": "$P(x) = (x - 3)(2x^2 + x - 4) + 5$",
       "r": "Multiply the divisor by the quotient and add the remainder.",
       "m": "M1",
       "rules": [
        [
         "Division statement",
         "$P(x) = D(x)\\,Q(x) + R(x)$, where the degree of $R$ is less than the degree of $D$",
         "divisor $x - 3$, remainder $5$"
        ]
       ],
       "y": "It is the same as $17 = 5 \\times 3 + 2$ for whole numbers: the groups that fit, plus what is left over."
      },
      {
       "w": "$= 2x^3 - 5x^2 - 7x + 17$",
       "r": "Expand and combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of $x - 3$ multiplies three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$-1 \\;|\\; 2, \\; -5, \\; -7, \\; 17$ gives $2, \\; -7, \\; 0, \\; 17$",
       "r": "Divide by $x + 1$, using $-1$.",
       "m": "M1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$c = -1$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "Quotient $2x^2 - 7x$, remainder $17$",
       "r": "Read the bottom row. The $0$ is the constant term of the quotient.",
       "m": "A1"
      },
      {
       "k": "Use the remainder theorem: $P(-1) = -2 - 5 + 7 + 17 = 17$."
      }
     ],
     "ans": "Quotient $2x^2 - 7x$, remainder $17$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "One unknown, one real zero",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "$x - 2$ is a factor of $P(x) = x^3 - kx^2 + (k + 1)x - 6$. Find $k$, and show that $2$ is the only real zero of $P$.",
     "sol": [
      {
       "p": "A factor gives a value of $x$ where $P$ is $0$. That finds $k$. Then the other factor tells about the other zeros."
      },
      {
       "w": "$P(2) = 8 - 4k + 2(k + 1) - 6 = 0$",
       "r": "Put in $x = 2$.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$c = 2$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$4 - 2k = 0$, so $k = 2$",
       "r": "Combine the like terms and solve.",
       "m": "A1"
      },
      {
       "w": "$x^3 - 2x^2 + 3x - 6 = (x - 2)(x^2 + 3)$",
       "r": "Factor by grouping: $x^2(x - 2) + 3(x - 2)$.",
       "m": "M1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "common bracket $x - 2$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$x^2 + 3 = 0$ has no real solutions, so $2$ is the only real zero",
       "r": "$x^2$ would have to be $-3$.",
       "m": "R1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$x^2 + 3 \\ge 3$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "f": "[[plot -3 4 -20 16 | fn x^3-2*x^2+3*x-6 | pt 2,0 se (2, 0) | step 1 5]]",
       "c": "The graph crosses the $x$-axis once."
      },
      {
       "k": "The discriminant of $x^2 + 3$ is $0 - 12$, which is negative."
      }
     ],
     "ans": "$k = 2$, and $P(x) = (x - 2)(x^2 + 3)$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Where a curve meets a line",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 5,
     "text": "The curve $y = 4x^3 - 4x^2$ and the line $y = 11x - 6$ meet at three points. Find their $x$-coordinates.",
     "sol": [
      {
       "p": "Setting the two rules equal gives a cubic with integer coefficients. Then test possible rational zeros."
      },
      {
       "w": "$4x^3 - 4x^2 - 11x + 6 = 0$",
       "r": "Set the two equal and move every term to one side.",
       "m": "M1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$4x^3 - 4x^2 = 11x - 6$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "w": "$x = 2$: $32 - 16 - 22 + 6 = 0$",
       "r": "Test numbers of the form (factor of $6$) over (factor of $4$).",
       "m": "M1",
       "rules": [
        [
         "Rational root theorem",
         "with integer coefficients, a rational zero $\\dfrac pq$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient",
         "$p$ divides $6$, $q$ divides $4$"
        ]
       ],
       "y": "Put $\\dfrac pq$ into the polynomial and clear the fractions. Every term but one then contains $p$, so $p$ must divide the last one, and the same holds for $q$."
      },
      {
       "w": "$(x - 2)(4x^2 + 4x - 3) = 0$",
       "r": "Divide by $x - 2$.",
       "m": "A1",
       "rules": [
        [
         "Synthetic division",
         "to divide by $x - r$: bring down the first coefficient, then multiply by $r$ and add, column by column",
         "$c = 2$, row $4, \\; 4, \\; -3, \\; 0$"
        ]
       ],
       "y": "It is long division with the powers of $x$ left out, because their places already say which power each number belongs to."
      },
      {
       "w": "$(x - 2)(2x - 1)(2x + 3) = 0$",
       "r": "Factor the quadratic: split $4x$ into $6x - 2x$.",
       "m": "M1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "product $-12$, sum $4$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$x = 2$, $x = \\tfrac12$, $x = -\\tfrac32$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "three factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -2.5 3 -30 30 | noyt | fn 4x^3-4x^2 | fn 11x-6 | pt 2,16 e | pt 0.5,-0.5 se | pt -1.5,-22.5 se]]",
       "c": ""
      },
      {
       "k": "The zeros add to $1$, and $-\\tfrac{-4}{4} = 1$. At $x = \\tfrac12$ both graphs are at $-\\tfrac12$."
      }
     ],
     "ans": "$x = -\\tfrac32$, $\\tfrac12$, $2$"
    }
   ],
   "marks": 5,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Build it from a sum",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 5,
     "text": "A cubic with real coefficients has the leading coefficient $2$. One of its zeros is $2 + i$, and its three zeros add to $1$. Find it in standard form.",
     "sol": [
      {
       "p": "One zero gives a second one for free. The sum then gives the third."
      },
      {
       "w": "$2 - i$ is also a zero",
       "r": "The coefficients are real, so add the conjugate.",
       "m": "M1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$2 + i$ and $2 - i$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "$1 - (2 + i) - (2 - i) = -3$ is the third zero",
       "r": "Subtract the two zeros from the sum. The parts with $i$ cancel.",
       "m": "A1"
      },
      {
       "w": "$(x - 2 - i)(x - 2 + i) = (x - 2)^2 + 1 = x^2 - 4x + 5$",
       "r": "Multiply the two factors with $i$.",
       "m": "M1",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = x - 2$, $b = 1$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "$2(x + 3)(x^2 - 4x + 5)$",
       "r": "Add the third factor and the leading coefficient.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$c = -3$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$2(x^3 - x^2 - 7x + 15) = 2x^3 - 2x^2 - 14x + 30$",
       "r": "Expand, then multiply by $2$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x$ and $3$ each multiply three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "f": "[[plot -5 5 -20 60 | fn 2*(x+3)*(x^2-4*x+5) | pt -3,0 se (−3, 0) | step 1 10]]",
       "c": "The only real zero is $-3$."
      },
      {
       "k": "The product of the zeros is $-3 \\times 5 = -15$, and $-\\tfrac{30}{2} = -15$."
      }
     ],
     "ans": "$2x^3 - 2x^2 - 14x + 30$"
    }
   ],
   "marks": 5,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f9",
   "type": "frq",
   "level": "Advanced",
   "title": "Start from an imaginary zero",
   "stem": "",
   "parts": [
    {
     "label": "",
     "marks": 5,
     "text": "$1 + i$ is a zero of $x^4 - 4x^3 + 3x^2 + 2x - 6$. Find all of its zeros.",
     "sol": [
      {
       "p": "An imaginary zero comes with its conjugate. Together they give a quadratic factor that you can divide out."
      },
      {
       "w": "$1 - i$ is also a zero",
       "r": "All the coefficients are real.",
       "m": "A1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$1 + i$ and $1 - i$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "$(x - 1)^2 + 1 = x^2 - 2x + 2$ is a factor",
       "r": "Multiply $x - 1 - i$ by $x - 1 + i$.",
       "m": "M1",
       "rules": [
        [
         "Conjugate product",
         "$(a + bi)(a - bi) = a^2 + b^2$",
         "$a = x - 1$, $b = 1$"
        ]
       ],
       "y": "It is a difference of squares, $a^2 - b^2 i^2$, and $i^2 = -1$."
      },
      {
       "w": "$x^4 - 4x^3 + 3x^2 + 2x - 6 = (x^2 - 2x + 2)(x^2 - 2x - 3)$",
       "r": "Divide the quartic by the quadratic factor.",
       "m": "M1A1",
       "rules": [
        [
         "Polynomial long division",
         "divide the leading terms, multiply back, subtract, and repeat",
         "quotient $x^2 - 2x - 3$, remainder $0$"
        ]
       ],
       "y": "Each round removes the highest power that is left, until what remains is too small to divide."
      },
      {
       "w": "$(x - 3)(x + 1) = 0$, so the other zeros are $3$ and $-1$",
       "r": "Factor the quotient.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-3$, sum $-2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[plot -3 5 -12 14 | fn x^4-4*x^3+3*x^2+2*x-6 | pt -1,0 sw (−1, 0) | pt 3,0 se (3, 0) | step 1 2]]",
       "c": "The graph shows the two real zeros."
      },
      {
       "k": "The four zeros add to $4$, as the coefficient $-4$ says. Their product is $2 \\times (-3) = -6$."
      }
     ],
     "ans": "$1 \\pm i$, $3$, $-1$"
    }
   ],
   "marks": 5,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A quartic from its graph",
   "stem": "The graph shows a quartic polynomial. It touches the $x$-axis at $x = -1$.\n\n[[plot -3 5 -20 20 | -1,4,3,-10,-8 | @ -1,0 2,0 4,0 0,-8]]",
   "parts": [
    {
     "label": "",
     "marks": 4,
     "text": "Find its equation in factored form, and solve $y \\ge 0$.",
     "sol": [
      {
       "p": "Each intercept gives a factor, and a touch gives a square. The point on the $y$-axis then fixes the number in front."
      },
      {
       "w": "$y = a(x + 1)^2(x - 2)(x - 4)$",
       "r": "Let $a$ be the number in front. Write one factor for each intercept, with a square for the touch.",
       "m": "M1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "touches at $x = -1$"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$a(1)(-2)(-4) = -8$, so $a = -1$",
       "r": "Put in the point $(0, -8)$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$x = 0$, $y = -8$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$y = -(x + 1)^2(x - 2)(x - 4)$",
       "r": "Both ends of the graph go down, which fits a negative number in front.",
       "m": "A1"
      },
      {
       "w": "$2 \\le x \\le 4$ or $x = -1$",
       "r": "Read where the graph is above or on the axis. The touching point counts, because $y = 0$ there.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 5 -20 20 | -1,4,3,-10,-8 | tag -2.7,15 e a = −1 | @ -1,0 2,0 4,0 0,-8]]",
       "c": ""
      },
      {
       "k": "At $x = 3$ the value is $-16 \\times 1 \\times (-1) = 16$, positive. At $x = 1$ it is $-4 \\times (-1) \\times (-3) = -12$."
      }
     ],
     "ans": "$y = -(x + 1)^2(x - 2)(x - 4)$; $2 \\le x \\le 4$ or $x = -1$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Do they meet?",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that the graphs of $y = x^4$ and $y = 3x + 5$ meet at some $x$ between $1$ and $2$.",
     "sol": [
      {
       "p": "Turn \"meet\" into a zero. Subtract the two rules and look at the sign at each end."
      },
      {
       "w": "$x^4 - 3x - 5$ is $-7$ at $x = 1$ and $5$ at $x = 2$",
       "r": "Subtract, then put in both ends.",
       "m": "M1"
      },
      {
       "w": "The sign changes and a polynomial is continuous, so the difference is $0$ between $1$ and $2$",
       "r": "Where the difference is $0$, the graphs meet.",
       "m": "R1",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "$k = 0$, from $-7$ to $5$"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "f": "[[plot -1 3 -2 18 | fn x^4 | fd 3*x+5 | pt 1,1 nw (1, 1) | pt 1,8 nw (1, 8) | pt 2,16 nw (2, 16) | pt 2,11 se (2, 11) | step 1 2]]",
       "c": "At $x = 1$ the curve is below the line. At $x = 2$ it is above."
      },
      {
       "k": "At $x = 1$ the heights are $1$ and $8$. At $x = 2$ they are $16$ and $11$, so the order has changed."
      }
     ],
     "ans": "The difference changes sign, as required"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Without solving, decide whether the meeting point of $y = x^4$ and $y = 3x + 5$ has $x$ greater or less than $1.5$.",
     "sol": [
      {
       "p": "Cut the interval in the middle and see which half keeps the change of sign."
      },
      {
       "w": "$1.5^4 - 3(1.5) - 5 = -4.4375$",
       "r": "Find the difference at the middle.",
       "m": "M1"
      },
      {
       "w": "It is negative at $1.5$ and positive at $2$, so $x > 1.5$",
       "r": "The change of sign is in the right half.",
       "m": "A1",
       "rules": [
        [
         "Halving the interval",
         "test the midpoint, keep the half where the sign changes, and repeat",
         "$1.5$ is the middle of $1$ and $2$"
        ]
       ],
       "y": "A change of sign traps a zero, and each step makes the trap half as wide."
      },
      {
       "k": "A calculator gives the meeting point at $x \\approx 1.76$."
      }
     ],
     "ans": "Greater than $1.5$"
    }
   ],
   "marks": 4,
   "pages": [
    11
   ],
   "calc": true
  },
  {
   "id": "a2-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Use the symmetry",
   "stem": "Let $g(x) = x^3(x^2 - 4)$.",
   "hint": "sketch",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Show that $g$ is an odd function.",
     "sol": [
      {
       "p": "Replace every $x$ with $-x$ and simplify. Compare the result with $-g(x)$."
      },
      {
       "w": "$g(-x) = (-x)^3((-x)^2 - 4) = -x^3(x^2 - 4)$",
       "r": "An odd power keeps the minus sign and an even power removes it.",
       "m": "M1",
       "rules": [
        [
         "Sign of a power",
         "an even power of a negative number is positive, an odd power is negative",
         "$(-x)^3 = -x^3$ and $(-x)^2 = x^2$"
        ]
       ],
       "y": "The minus signs cancel in pairs, and an odd number of them leaves one over."
      },
      {
       "w": "$= -g(x)$, so $g$ is odd",
       "r": "This is true for every $x$.",
       "m": "A1",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         "$g(-x) = -g(x)$"
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "k": "Expanded, $g(x) = x^5 - 4x^3$. Both powers are odd."
      }
     ],
     "ans": "$g(-x) = -g(x)$, as required"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For $x > 0$, $g(x) > 0$ only when $x > 2$. Use symmetry to solve $g(x) > 0$ for all real $x$.",
     "sol": [
      {
       "p": "An odd function changes the sign when you change sides. So find where the right side is negative first."
      },
      {
       "f": "[[plot -3 3 -15 15 | fn x^5-4x^3 | @ -2,0 0,0 2,0]]",
       "c": "A half turn about the origin takes the right side of the graph to the left side."
      },
      {
       "w": "For $0 < x < 2$, $g$ is negative, so for $-2 < x < 0$ it is positive",
       "r": "A half turn about the origin changes the sign.",
       "m": "R1",
       "rules": [
        [
         "Odd function",
         "$f(-x) = -f(x)$ for every $x$: the graph has half-turn symmetry about the origin",
         "$g(-1) = -g(1) = 3$"
        ]
       ],
       "y": "Opposite inputs give opposite outputs, so every point $(x, y)$ has the partner $(-x, -y)$."
      },
      {
       "w": "$-2 < x < 0$ or $x > 2$",
       "r": "Join the two parts.",
       "m": "A1"
      },
      {
       "k": "A point in each part: $g(-1) = 3$ is positive, but $g(-3) = -135$ is not."
      }
     ],
     "ans": "$-2 < x < 0$ or $x > 2$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "a2-b-s-f13",
   "type": "frq",
   "level": "On-level",
   "title": "Turning points and lines",
   "stem": "Let $f(x) = x^3 - 3x^2 - 4x + 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the coordinates of the local maximum and the local minimum, to 3 significant figures.",
     "sol": [
      {
       "p": "Graph the cubic in a window that shows both turns. The two turning points need two separate commands."
      },
      {
       "w": "[[plot -3 5 -12 12 | 1,-3,-4,5 | pt -0.528,6.13 nw (−0.528, 6.13) | pt 2.528,-8.13 s (2.53, −8.13)]]",
       "r": "Graph $f$ and look for the two turns.",
       "m": "M1"
      },
      {
       "w": "Local maximum $(-0.528, 6.13)$",
       "r": "Use G-Solv, then MAX.",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "higher than the points near it"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "w": "Local minimum $(2.53, -8.13)$",
       "r": "Use G-Solv, then MIN.",
       "m": "A1"
      },
      {
       "k": "A cubic is symmetric about the middle of its turns. Here the middle is $(1, -1)$, and $f(1) = 1 - 3 - 4 + 5 = -1$."
      }
     ],
     "ans": "Maximum $(-0.528, 6.13)$, minimum $(2.53, -8.13)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "For which values of $k$ does $f(x) = k$ have three different real solutions?",
     "sol": [
      {
       "p": "Slide a horizontal line up and down the graph. Count how often it crosses."
      },
      {
       "w": "The line $y = k$ must be between the two turning points",
       "r": "Above or below them it crosses only once.",
       "m": "M1",
       "rules": [
        [
         "Zeros and turns",
         "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
         "a cubic crosses a line at most three times"
        ]
       ],
       "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
      },
      {
       "w": "$-8.13 < k < 6.13$",
       "r": "Use the heights of the turning points. At those heights there are only two solutions.",
       "m": "A1"
      },
      {
       "k": "$k = 5$ is inside: $x^3 - 3x^2 - 4x = x(x - 4)(x + 1) = 0$ has three solutions."
      }
     ],
     "ans": "$-8.13 < k < 6.13$"
    }
   ],
   "marks": 5,
   "pages": [
    13
   ],
   "calc": true
  },
  {
   "id": "a2-b-s-f14",
   "type": "frq",
   "level": "Multistage",
   "title": "A quartic with a cube inside",
   "stem": "Let $f(x) = 8x - x^4$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Describe the end behavior and state the $y$-intercept.",
     "sol": [
      {
       "p": "Find the term with the highest power. It is not written first here."
      },
      {
       "w": "The leading term is $-x^4$, so the graph goes down at both ends",
       "r": "The degree is even and the coefficient is negative.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "$n = 4$, $a = -1$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$f(0) = 0$, so the $y$-intercept is $0$",
       "r": "Put in $x = 0$.",
       "m": "A1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$x = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "k": "$f(10) = 80 - 10\\,000$ and $f(-10) = -80 - 10\\,000$ are both far below zero."
      }
     ],
     "ans": "Down at both ends, $0$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Factor $f(x)$ completely over the real numbers.",
     "sol": [
      {
       "p": "Both terms contain $x$. After it is taken out, look at the number $8$ again."
      },
      {
       "w": "$x(8 - x^3)$",
       "r": "Take out the common factor.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x(2 - x)(4 + 2x + x^2)$",
       "r": "Use $8 = 2^3$.",
       "m": "A1",
       "rules": [
        [
         "Difference of cubes",
         "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
         "$a = 2$, $b = x$"
        ]
       ],
       "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
      },
      {
       "w": "$x^2 + 2x + 4$ has the discriminant $4 - 16 = -12$, so it has no real factors",
       "r": "Check that the last bracket cannot be factored.",
       "m": "R1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = 2$, $c = 4$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "k": "Try $x = 1$. The factors give $7$, which is also $8 - 1$."
      }
     ],
     "ans": "$x(2 - x)(x^2 + 2x + 4)$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Solve $f(x) \\ge 0$.",
     "sol": [
      {
       "p": "Find the zeros and the sign on each side of them. The ends of the graph help with the signs."
      },
      {
       "w": "$8x - x^4 = 0$ gives $x(8 - x^3) = 0$, so $x = 0$ or $x = 2$",
       "r": "Use $x^3 = 8$ for the second zero.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x = 0$ or $x^3 = 8$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$f(1) = 7 > 0$, and both ends are negative",
       "r": "Test one point between the zeros.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "the sign can change only at $0$ and $2$"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$0 \\le x \\le 2$",
       "r": "Include the zeros, because the inequality allows $0$.",
       "m": "A1"
      },
      {
       "f": "[[plot -2 3 -12 12 | fn 8x-x^4 | @ 0,0 2,0]]",
       "c": ""
      },
      {
       "k": "$f(-1) = -8 - 1 = -9$ and $f(3) = 24 - 81 = -57$, so points outside fail."
      }
     ],
     "ans": "$0 \\le x \\le 2$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A cubic crosses the $x$-axis at $0$, touches it at $2$, and passes through $(3, -6)$. Write its equation.",
     "sol": [
      {
       "p": "Crossing gives a single factor and touching gives a square. The extra point fixes the number in front."
      },
      {
       "w": "$y = a\\,x(x - 2)^2$, and $-6 = a(3)(1)^2$",
       "r": "Let $a$ be the number in front, then put in $(3, -6)$.",
       "m": "M1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "touches at $x = 2$"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$a = -2$, so $y = -2x(x - 2)^2$",
       "r": "Divide by $3$.",
       "m": "A1"
      },
      {
       "f": "[[plot -1 4 -15 15 | fn -2x(x-2)^2 | tag 1.3,9 e a = −2 | pt 3,-6 ne (3, −6)]]",
       "c": ""
      },
      {
       "k": "For $x > 2$ every value is negative, which agrees with the point $(3, -6)$."
      }
     ],
     "ans": "$y = -2x(x - 2)^2$"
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
   "id": "a2-b-s-f15",
   "type": "frq",
   "level": "Multistage",
   "title": "A quadratic factor",
   "stem": "$P(x) = x^3 + ax^2 + bx + 10$, and $x^2 - x - 2$ is a factor of $P(x)$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $a$ and $b$.",
     "sol": [
      {
       "p": "Split the quadratic factor into two linear factors. Each one gives a zero, and each zero gives an equation."
      },
      {
       "w": "$x^2 - x - 2 = (x - 2)(x + 1)$, so $P(2) = 0$ and $P(-1) = 0$",
       "r": "Factor, then use both zeros.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$c = 2$ and $c = -1$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$4a + 2b = -18$ and $a - b = -9$",
       "r": "Put in $x = 2$: $8 + 4a + 2b + 10$. Put in $x = -1$: $-1 + a - b + 10$.",
       "m": "A1"
      },
      {
       "w": "$2a + b = -9$, so $3a = -18$",
       "r": "Halve the first equation and add the second.",
       "m": "M1",
       "rules": [
        [
         "Adding equations",
         "if $p = q$ and $r = s$, then $p + r = q + s$",
         "the terms $b$ and $-b$ cancel"
        ]
       ],
       "y": "Adding equal amounts to equal amounts keeps the two sides balanced."
      },
      {
       "w": "$a = -6$ and $b = 3$",
       "r": "Divide by $3$, then use $a - b = -9$.",
       "m": "A1"
      },
      {
       "k": "Both zeros work: $P(2)$ is $8 - 24 + 6 + 10$ and $P(-1)$ is $-1 - 6 - 3 + 10$, each equal to $0$."
      }
     ],
     "ans": "$a = -6$, $b = 3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Factor $x^3 - 6x^2 + 3x + 10$ completely.",
     "sol": [
      {
       "p": "One quadratic factor is known, $x^2 - x - 2$. Dividing by it leaves a linear factor."
      },
      {
       "w": "$x^3 - 6x^2 + 3x + 10 = (x^2 - x - 2)(x - 5)$",
       "r": "Divide: $x^3 \\div x^2 = x$, then $-5x^2 \\div x^2 = -5$. The remainder is $0$.",
       "m": "M1A1",
       "rules": [
        [
         "Polynomial long division",
         "divide the leading terms, multiply back, subtract, and repeat",
         "divisor $x^2 - x - 2$"
        ]
       ],
       "y": "Each round removes the highest power that is left, until what remains is too small to divide."
      },
      {
       "w": "$= (x - 2)(x + 1)(x - 5)$",
       "r": "Factor the quadratic.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-2$, sum $-1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "The constants multiply to $(-2)(1)(-5) = 10$, the constant term."
      }
     ],
     "ans": "$(x - 2)(x + 1)(x - 5)$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the remainder when $x^3 - 6x^2 + 3x + 10$ is divided by $x - 1$. What does it tell you about the graph?",
     "sol": [
      {
       "p": "A remainder can be found without dividing. It is a value of the function."
      },
      {
       "w": "$1 - 6 + 3 + 10 = 8$",
       "r": "Put in $x = 1$.",
       "m": "A1",
       "rules": [
        [
         "Remainder theorem",
         "dividing $p(x)$ by $x - r$ leaves the remainder $p(r)$",
         "$c = 1$"
        ]
       ],
       "y": "$p(x)$ equals $x - r$ times the quotient, plus the remainder, and at $x = r$ the first part is $0$."
      },
      {
       "w": "The graph passes through $(1, 8)$",
       "r": "The remainder is the height of the graph at $x = 1$.",
       "m": "R1"
      },
      {
       "f": "[[plot -3 7 -12 14 | fn x^3-6*x^2+3*x+10 | pt 1,8 ne (1, 8) | dots -1,0 2,0 5,0 | step 1 2]]",
       "c": ""
      },
      {
       "k": "From the factors: $(1 - 2)(1 + 1)(1 - 5) = (-1)(2)(-4) = 8$."
      }
     ],
     "ans": "$8$; the point $(1, 8)$ is on the graph"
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
   "id": "a2-b-s-f16",
   "type": "frq",
   "level": "Multistage",
   "title": "A fourth power and four zeros",
   "stem": "Let $z = 2 + i$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Use Pascal's triangle to expand $z^4$.",
     "sol": [
      {
       "p": "The fourth row gives five terms. Write each power of $i$ as a real number or a multiple of $i$."
      },
      {
       "w": "$2^4 + 4(2^3)i + 6(2^2)i^2 + 4(2)i^3 + i^4$",
       "r": "Use the row $1, 4, 6, 4, 1$.",
       "m": "M1",
       "rules": [
        [
         "Pascal's triangle",
         "row $n$ starts and ends with $1$, each other number is the sum of the two above it, and the row gives the coefficients of $(a + b)^n$",
         "$n = 4$"
        ]
       ],
       "y": "Going from $(a + b)^{n}$ to the next power, each new term collects two old terms, one times $a$ and one times $b$."
      },
      {
       "w": "$16 + 32i - 24 - 8i + 1$",
       "r": "Use $i^2 = -1$, $i^3 = -i$ and $i^4 = 1$.",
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
       "w": "$= -7 + 24i$",
       "r": "Add the real parts and the imaginary parts.",
       "m": "A1",
       "rules": [
        [
         "Adding complex numbers",
         "$(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i$",
         "real parts $16 - 24 + 1$, imaginary parts $32 - 8$"
        ]
       ],
       "y": "Real parts and imaginary parts are like terms, so each kind is collected on its own."
      },
      {
       "k": "By squaring twice: $z^2 = 3 + 4i$, and $(3 + 4i)^2 = 9 + 24i - 16$."
      }
     ],
     "ans": "$-7 + 24i$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Find a quadratic with real coefficients and leading coefficient $1$ that has $z$ as a zero.",
     "sol": [
      {
       "p": "Real coefficients bring in a second zero. The sum and the product of the two give the coefficients."
      },
      {
       "w": "The other zero is $2 - i$",
       "r": "Take the conjugate of $2 + i$.",
       "m": "A1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$2 + i$ and $2 - i$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "w": "Sum $4$, product $4 + 1 = 5$",
       "r": "Add the zeros, then multiply them.",
       "m": "M1",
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
       "w": "$x^2 - 4x + 5$",
       "r": "Use minus the sum, then the product.",
       "m": "A1",
       "rules": [
        [
         "Sum and product of solutions",
         "if $ax^2 + bx + c = 0$ has solutions $r$ and $s$, then $r + s = -\\dfrac{b}{a}$ and $rs = \\dfrac{c}{a}$",
         "sum $4$, product $5$"
        ]
       ],
       "y": "$a(x - r)(x - s)$ multiplies out to $ax^2 - a(r + s)x + ars$. Compare it with $ax^2 + bx + c$."
      },
      {
       "k": "Put $z^2 = 3 + 4i$ and $4z = 8 + 4i$ into the quadratic. The terms with $i$ cancel, and $3 - 8 + 5$ is $0$."
      }
     ],
     "ans": "$x^2 - 4x + 5$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "$2 + i$ is a zero of $x^4 - 4x^3 + 6x^2 - 4x + 5$. Find the other three zeros.",
     "sol": [
      {
       "p": "The zero and its conjugate give the factor $x^2 - 4x + 5$. Divide by it to reach the other two."
      },
      {
       "w": "$(x^2 - 4x + 5)(x^2 + 1)$",
       "r": "Divide the quartic by $x^2 - 4x + 5$.",
       "m": "M1",
       "rules": [
        [
         "Polynomial long division",
         "divide the leading terms, multiply back, subtract, and repeat",
         "quotient $x^2 + 1$, remainder $0$"
        ]
       ],
       "y": "Each round removes the highest power that is left, until what remains is too small to divide."
      },
      {
       "w": "$x^2 + 1 = 0$, so $x = \\pm i$",
       "r": "Solve for the zeros of the second factor.",
       "m": "A1",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$x^2 = -1$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "The other zeros are $2 - i$, $i$ and $-i$",
       "r": "Include the conjugate of $2 + i$.",
       "m": "A1",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$2 + i$ and $2 - i$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "f": "[[geo auto 230 230 | arr -2.7,0 2.7,0 | arr 0,-2.7 0,2.7 | tag 2.7,0 e Re | tag 0,2.7 n Im | arr 0,0 2,1 | dot 2,1 | tag 2,1 e 2 + i | arr 0,0 2,-1 | dot 2,-1 | tag 2,-1 e 2 − i | arr 0,0 0,1 | dot 0,1 | tag 0,1 nw i | arr 0,0 0,-1 | dot 0,-1 | tag 0,-1 sw −i]]",
       "c": "The four zeros come in mirror pairs."
      },
      {
       "k": "The four zeros add to $4 + 0 = 4$, which matches the coefficient $-4$ of $x^3$."
      }
     ],
     "ans": "$2 - i$, $i$, $-i$"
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
   "id": "a2-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A rail track",
   "stem": "The height of a rail track is $h(x) = 0.01x^3 - 0.3x^2 + 2x + 10$ meters, where $x$ is the horizontal distance in meters from the start, for $0 \\le x \\le 20$.\n\n[[plot 0 21 0 16 | fn 0.01x^3-0.3x^2+2x+10 ; 0 20 | xl x (m) | yl height h (m) | step 5 5]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find the greatest height of the track, and where it happens.",
     "sol": [
      {
       "p": "Use the graph on the given domain. Compare the local maximum with the heights at the two ends."
      },
      {
       "f": "[[plot 0 21 0 16 | fn 0.01x^3-0.3x^2+2x+10 ; 0 20 | step 5 5 | xl x (m) | yl height h (m) | pt 4.226,13.85 n maximum]]",
       "c": "Use the calculator to find the highest point on the interval."
      },
      {
       "w": "The local maximum is $(4.23, 13.8)$",
       "r": "Graph $h$ for $0 \\le x \\le 20$ and use G-Solv, then MAX.",
       "m": "M1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "higher than both ends, $h(0) = 10$ and $h(20) = 10$"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "w": "$13.8$ m, at $x = 4.23$ m",
       "r": "Read both coordinates, $(4.226\\ldots, 13.84\\ldots)$.",
       "m": "A1"
      },
      {
       "k": "$h(4) = 0.64 - 4.8 + 8 + 10 = 13.84$, very close to the maximum."
      }
     ],
     "ans": "$13.8$ m, at $x = 4.23$ m"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State the range of $h$ for $0 \\le x \\le 20$.",
     "sol": [
      {
       "p": "The range goes from the lowest height to the highest one. Look for the lowest point inside the domain."
      },
      {
       "f": "[[plot 0 21 0 16 | fn 0.01x^3-0.3x^2+2x+10 ; 0 20 | step 5 5 | xl x (m) | yl height h (m) | pt 4.226,13.85 n maximum | pt 15.774,6.15 s minimum]]",
       "c": "The range runs from the lowest to the highest point."
      },
      {
       "w": "The local minimum is $(15.8, 6.15)$",
       "r": "Use G-Solv, then MIN. It is lower than both ends.",
       "m": "M1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "lowest point on $0 \\le x \\le 20$"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "w": "$6.15 \\le h \\le 13.8$",
       "r": "Join it with the greatest height, $13.84\\ldots$ m.",
       "m": "A1",
       "rules": [
        [
         "Domain and range",
         "domain: all the inputs ($x$-values); range: all the outputs ($y$-values)",
         "the outputs for $0 \\le x \\le 20$"
        ]
       ],
       "y": "The domain is read along the horizontal axis and the range along the vertical one."
      },
      {
       "k": "The two turns are the same distance from $h(10) = 10$: $13.85 - 10 = 3.85$ and $10 - 6.15 = 3.85$."
      }
     ],
     "ans": "$6.15 \\le h \\le 13.8$"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "Show that the track is exactly $12$ m high at some point between $x = 7$ and $x = 8$, then find that point.",
     "sol": [
      {
       "p": "Show that $12$ lies between the heights at the two ends. Then let the calculator find the point."
      },
      {
       "w": "$h(7) = 12.73$ and $h(8) = 11.92$",
       "r": "Put in both ends.",
       "m": "M1"
      },
      {
       "f": "[[plot 0 21 0 16 | fn 0.01x^3-0.3x^2+2x+10 ; 0 20 | step 5 5 | xl x (m) | yl height h (m) | ha 12 | pt 7.905,12 ne (?, 12)]]",
       "c": "The track passes through the height $12$ on its way down."
      },
      {
       "w": "$12$ is between these heights and $h$ is continuous, so $h(x) = 12$ in between",
       "r": "Name the reason.",
       "m": "R1",
       "rules": [
        [
         "Intermediate value theorem",
         "if $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, then $f(c) = k$ for at least one $c$ between $a$ and $b$",
         "$k = 12$, from $12.73$ to $11.92$"
        ]
       ],
       "y": "A graph with no breaks cannot get from one height to another without passing through every height in between."
      },
      {
       "w": "$x = 7.91$ m",
       "r": "Graph $y = 12$ too and use G-Solv, then ISCT.",
       "m": "A1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$h(x) = 12$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "$h(7.9) = 12.007$ and $h(8) = 11.92$, so $12$ is reached just after $7.9$."
      }
     ],
     "ans": "$x = 7.91$ m"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "A second track has the height $0.01x^3 - 0.35x^2 + 2.2x + 6$ meters. Write the vertical distance from the second track up to the first as a polynomial.",
     "sol": [
      {
       "p": "A distance upward is the top height minus the bottom height. Keep the whole second rule in a bracket."
      },
      {
       "w": "$(0.01x^3 - 0.3x^2 + 2x + 10) - (0.01x^3 - 0.35x^2 + 2.2x + 6)$",
       "r": "Subtract the lower track from the upper one.",
       "m": "M1",
       "rules": [
        [
         "Vertical distance",
         "$d(x) = \\text{upper height} - \\text{lower height}$, taken at the same $x$",
         "upper $h(x)$, lower the second track"
        ]
       ],
       "y": "Both points are straight above one another, so their gap is the difference of their $y$-values."
      },
      {
       "w": "$= 0.05x^2 - 0.2x + 4$",
       "r": "Change every sign in the second bracket and combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "the $x^3$ terms cancel"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 10$ the heights are $10$ and $3$, a distance of $7$, and $5 - 2 + 4 = 7$."
      }
     ],
     "ans": "$0.05x^2 - 0.2x + 4$"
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
