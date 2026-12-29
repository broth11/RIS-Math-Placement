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
       "ok": false,
       "y": "Missed that a square root is the exponent $\\tfrac12$, which is not a whole number."
      },
      {
       "t": "$g(x) = 3x^{-2} + 1$",
       "fb": "The exponent $-2$ is negative.",
       "ok": false,
       "y": "Allowed a negative exponent. $x^{-2}$ means $\\dfrac{1}{x^2}$, which is not a polynomial term."
      },
      {
       "t": "$k(x) = 2^x + x$",
       "fb": "The variable is in the exponent, so this is exponential.",
       "ok": false,
       "y": "Took $2^x$ for a power of $x$. Here the variable is the exponent itself."
      },
      {
       "t": "$f(x) = \\sqrt{2}\\,x^3 - x$",
       "fb": "Every power of $x$ is a whole number. A coefficient may be any real number.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Only the exponents on $x$ matter: each must be one of $0, 1, 2, \\dots$ The coefficients can be any real number."
      },
      {
       "w": "$\\sqrt{2}\\,x^3 - x^1$",
       "r": "Write in the hidden exponent on the last term, then read the exponents: $3$ and $1$."
      },
      {
       "k": "The $\\sqrt2$ multiplies $x^3$ and is not an exponent, so it does no harm."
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
       "ok": false,
       "y": "Took the first number written. Order the terms by power before reading it."
      },
      {
       "t": "$-4$",
       "fb": "This is the constant term.",
       "ok": false,
       "y": "Took the constant, which belongs to no power of $x$."
      },
      {
       "t": "$3$",
       "fb": "$3$ is the degree, not the leading coefficient.",
       "ok": false,
       "y": "Gave the degree, which is the exponent, not the number in front of that term."
      },
      {
       "t": "$7$",
       "fb": "In standard form the first term is $7x^3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The leading coefficient belongs to the term of greatest degree, not to the term written first. Reorder before reading."
      },
      {
       "w": "$f(x) = 7x^3 - 2x^2 + 6x - 4$",
       "r": "Rewrite the terms from the greatest power to the least.",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         ""
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "w": "Leading coefficient $7$",
       "r": "Read the number in front of the first term."
      },
      {
       "k": "At $x = 100$ the term $7x^3$ is $7\\,000\\,000$, far bigger than the other terms together."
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
       "ok": false,
       "y": "Counted the factors, but $x^2$ brings two powers of $x$ by itself."
      },
      {
       "t": "$2$",
       "fb": "This counts only $x^2$.",
       "ok": false,
       "y": "Read the power on $x^2$ only and ignored the two brackets."
      },
      {
       "t": "$5$",
       "fb": "Each bracket has degree $1$.",
       "ok": false,
       "y": "Gave each bracket too high a degree, or added one power too many."
      },
      {
       "t": "$4$",
       "fb": "The degrees of the factors add: $2 + 1 + 1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The expression is already factored. Find the highest power each factor can give, without expanding everything."
      },
      {
       "w": "$x^2 \\cdot x \\cdot x = x^4$",
       "r": "Multiply the highest power of $x$ from each factor.",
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
       "k": "Expanding fully gives $x^4 - 2x^3 - 3x^2$, whose greatest power is $4$."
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
         "p": "Standard form only changes the order of the terms. Compare the exponents, and carry each sign with its term."
        },
        {
         "w": "$p(x) = -2x^4 + 3x + 7$",
         "r": "Write the $x^4$ term first, then the $x$ term, then the constant.",
         "m": "A1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           ""
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "k": "At $x = 1$ both orders give $8$."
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
         "p": "Standard form from part (a) puts the term that decides the degree at the front."
        },
        {
         "w": "Degree $4$",
         "r": "Read the exponent of the first term, $-2x^4$.",
         "m": "A1"
        },
        {
         "w": "Quartic",
         "r": "Name a polynomial of this degree.",
         "m": "A1"
        },
        {
         "k": "The names by degree run linear, quadratic, cubic, quartic, so the fourth one fits."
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
         "p": "The leading coefficient is the number on the highest power, sign included."
        },
        {
         "w": "$-2$",
         "r": "Take the number in front of $x^4$, with its minus sign.",
         "m": "A1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           "the first term is $-2x^4$"
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "k": "A negative value fits the size: $p(10) = -19\\,963$, well below zero."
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
         "p": "There is no need to expand. Each factor contributes its own highest power of $x$."
        },
        {
         "w": "$x \\cdot x^2 = x^3$",
         "r": "Multiply the highest powers: $x$ from $-3x$ and $x^2$ from the squared bracket.",
         "m": "M1",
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
         "w": "Degree $3$, cubic",
         "r": "Name a polynomial of this degree.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -35 25 | fn -3x(x-4)^2]]",
         "c": "The graph of this cubic falls to the right, because the leading coefficient is negative."
        },
        {
         "k": "The two ends of the graph point opposite ways, which fits an odd degree."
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
         "p": "The leading term and the constant term can be found by expanding, or straight from the factors."
        },
        {
         "h": "Method 1: Expand"
        },
        {
         "w": "$-3x(x^2 - 8x + 16) = -3x^3 + 24x^2 - 48x$",
         "r": "Square the bracket, then multiply every term by $-3x$.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = -4$"
          ],
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = -3x$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$.\n$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "Leading coefficient $-3$, constant term $0$",
         "r": "Read the first number and look for a term without $x$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Use only the end terms"
        },
        {
         "w": "$-3x \\cdot x^2 = -3x^3$ and $-3(0)(0 - 4)^2 = 0$",
         "r": "Multiply the leading terms of the factors, then work out $q(0)$.",
         "m": "M1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "$q(0) = 0$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "w": "Leading coefficient $-3$, constant term $0$",
         "r": "Read both values.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$: $-3(1)(9) = -27$, and the expanded form gives $-3 + 24 - 48 = -27$."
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
         "p": "A cubic has no $x^4$ term. Ask which value of $k$ removes it."
        },
        {
         "w": "$k - 2 = 0$",
         "r": "Set the coefficient of $x^4$ equal to zero, so that the term vanishes.",
         "m": "M1"
        },
        {
         "w": "$k = 2$",
         "r": "Add $2$ to both sides.",
         "m": "A1"
        },
        {
         "k": "With $k = 2$ the polynomial is $5x^3 - x + 1$, whose greatest power is $3$."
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
         "p": "When $k \\ne 2$ the $x^4$ term is there, so it leads. Its coefficient is the one to set."
        },
        {
         "w": "$k - 2 = -4$",
         "r": "Set the coefficient of the leading term, $x^4$, equal to $-4$.",
         "m": "M1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           "the leading term is $(k - 2)x^4$"
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "w": "$k = -2$",
         "r": "Add $2$ to both sides.",
         "m": "A1"
        },
        {
         "k": "Putting it back gives $r(x) = -4x^4 + 5x^3 - x + 1$, which starts with $-4$."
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
       "ok": false,
       "y": "Used $+6$ for $2(-3)$. A positive times a negative is negative."
      },
      {
       "t": "$3$",
       "fb": "This squares to get $+9$ and keeps it positive. The minus sign is outside the square.",
       "ok": false,
       "y": "Squared the minus sign that is outside the square, turning $-x^2$ into $+9$."
      },
      {
       "t": "$15$",
       "fb": "Both terms are negative.",
       "ok": false,
       "y": "Made both terms positive, but each one is negative at this input."
      }
     ],
     "sol": [
      {
       "p": "Put $-3$ in brackets wherever $x$ appears. The minus sign in $-x^2$ is not inside the square."
      },
      {
       "w": "$f(-3) = -(-3)^2 + 2(-3)$",
       "r": "Replace every $x$ with $-3$, keeping the brackets."
      },
      {
       "w": "$f(-3) = -9 - 6 = -15$",
       "r": "Square first, then apply the minus sign in front."
      },
      {
       "k": "In factored form $f(x) = x(2 - x)$, and $-3 \\times 5 = -15$ agrees."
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
       "ok": false,
       "y": "Mixed up input and output. A zero is an input where the output is $0$."
      },
      {
       "t": "The leading coefficient",
       "fb": "That multiplies the highest power, which becomes $0$.",
       "ok": false,
       "y": "The leading coefficient multiplies a power of $0$, so it disappears with the other terms."
      },
      {
       "t": "The constant term, which is the $y$-intercept",
       "fb": "Every term with $x$ becomes $0$.",
       "ok": true
      },
      {
       "t": "Always $0$",
       "fb": "Only if there is no constant term.",
       "ok": false,
       "y": "The output at $0$ is $0$ only when the constant term happens to be $0$."
      }
     ],
     "sol": [
      {
       "p": "Try the input $0$ in a polynomial and see which terms survive."
      },
      {
       "f": "[[plot -3 4 -4 9 | fn x^3-2x^2-x+4 | pt 0,4 nw (0, 4)]]",
       "c": "An example with constant term 4: the graph crosses the y-axis at 4."
      },
      {
       "w": "$f(0) = 0^3 - 2(0)^2 - 0 + 4 = 4$",
       "r": "Use the example in the graph, $f(x) = x^3 - 2x^2 - x + 4$, and put in $0$.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "$f(0) = 4$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "k": "For $2x^2 + 7$ the value at $0$ is $7$, and that is where its graph meets the $y$-axis."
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
       "ok": false,
       "y": "One zero does not give the highest power. Many degrees are possible."
      },
      {
       "t": "The graph crosses or touches the $x$-axis at $x = 2$",
       "fb": "The point $(2, 0)$ is on the graph.",
       "ok": true
      },
      {
       "t": "The graph crosses the $y$-axis at $2$",
       "fb": "The $y$-intercept is $g(0)$.",
       "ok": false,
       "y": "The $y$-intercept is where the input is $0$, not where the output is $0$."
      },
      {
       "t": "$g(0) = 2$",
       "fb": "The input and output are swapped.",
       "ok": false,
       "y": "Swapped the input $2$ with the output $0$."
      }
     ],
     "sol": [
      {
       "p": "Read $g(2) = 0$ as a point: the input is the first coordinate and the output is the second."
      },
      {
       "f": "[[plot -3 4 -7 7 | fn (x-2)(x+1)^2/2 | pt 2,0 se (2, 0)]]",
       "c": "An example of a graph with g(2) = 0."
      },
      {
       "w": "$(2, g(2)) = (2, 0)$",
       "r": "Write the input and the output as a point on the graph.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r = 2$, so $x - 2$ is a factor of $g$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "k": "The example $\\tfrac12(x - 2)(x + 1)^2$ is $0$ at $2$, and its graph meets the $x$-axis there."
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
         "p": "Every $x$ becomes $2$. Work out the powers before multiplying."
        },
        {
         "w": "$f(2) = 2(2)^3 - (2)^2 + 4$",
         "r": "Replace every $x$ with $2$, in brackets.",
         "m": "M1"
        },
        {
         "w": "$f(2) = 16 - 4 + 4 = 16$",
         "r": "Work out the powers, then multiply, then add.",
         "m": "A1"
        },
        {
         "k": "Grouped as $x^2(2x - 1) + 4$, it gives $4 \\times 3 + 4 = 16$."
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
         "p": "The same substitution with a negative input, where odd and even powers behave differently."
        },
        {
         "w": "$f(-1) = 2(-1)^3 - (-1)^2 + 4$",
         "r": "Keep $-1$ in brackets everywhere.",
         "m": "M1"
        },
        {
         "w": "$f(-1) = -2 - 1 + 4 = 1$",
         "r": "Use $(-1)^3 = -1$ and $(-1)^2 = 1$.",
         "m": "A1"
        },
        {
         "k": "The grouped form $x^2(2x - 1) + 4$ gives $1 \\times (-3) + 4 = 1$ too."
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
         "p": "There is one unknown and one fact about the function. Substitute the fact to get an equation for $k$."
        },
        {
         "w": "$4(1)^3 - 2(1) + k = 5$",
         "r": "Substitute $x = 1$ and set the result equal to $5$.",
         "m": "M1"
        },
        {
         "w": "$k = 3$",
         "r": "Work out $4 - 2 = 2$, then subtract it from both sides.",
         "m": "A1"
        },
        {
         "k": "With $k = 3$, $g(1) = 4 - 2 + 3 = 5$."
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
         "p": "\"Hence\" means use the value of $k$ just found."
        },
        {
         "w": "$g\\left(\\tfrac12\\right) = 4\\left(\\tfrac12\\right)^3 - 2\\left(\\tfrac12\\right) + 3$",
         "r": "Use $k = 3$ and substitute $x = \\tfrac12$.",
         "m": "M1"
        },
        {
         "w": "$g\\left(\\tfrac12\\right) = \\tfrac12 - 1 + 3 = \\tfrac52$",
         "r": "Use $4 \\times \\tfrac18 = \\tfrac12$.",
         "m": "A1"
        },
        {
         "k": "In decimals, $4(0.125) - 1 + 3 = 2.5$."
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
         "p": "The volume is already a product, so substitute $x = 3$ into all three factors."
        },
        {
         "w": "$V(3) = 3(20 - 6)(14 - 6)$",
         "r": "Substitute $x = 3$ in each factor.",
         "m": "M1"
        },
        {
         "w": "$V(3) = 3 \\times 14 \\times 8 = 336$ cm$^3$",
         "r": "Multiply the three side lengths.",
         "m": "A1"
        },
        {
         "k": "A rough size: $3 \\times 15 \\times 8 = 360$, a little more than the answer, as it should be."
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
         "p": "A box needs three positive side lengths. Test each one at $x = 8$."
        },
        {
         "w": "$14 - 2(8) = -2$",
         "r": "Work out the side $14 - 2x$ at $x = 8$.",
         "m": "M1"
        },
        {
         "w": "A side cannot have a negative length, so $x = 8$ is not possible.",
         "r": "State what follows. The domain is $0 < x < 7$.",
         "m": "R1"
        },
        {
         "f": "[[plot 0 8 0 400 | fn x(20-2x)(14-2x) ; 0 7 | pt 3,336 e (3, 336) | xl height x (cm) | yl volume (cm³)]]",
         "c": "The model only makes sense for x between 0 and 7."
        },
        {
         "k": "$V(8) = 8(4)(-2) = -64$, and a volume cannot be negative."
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
       "ok": false,
       "y": "The constant only shifts the graph up or down, which makes no difference far out."
      },
      {
       "t": "Its degree and its leading coefficient",
       "fb": "The leading term is far larger than the rest when $|x|$ is large.",
       "ok": true
      },
      {
       "t": "Its zeros and its $y$-intercept",
       "fb": "These describe the middle of the graph.",
       "ok": false,
       "y": "Zeros and the $y$-intercept describe the middle of the graph, not its ends."
      },
      {
       "t": "The number of terms and the constant term",
       "fb": "Neither affects large values of $x$.",
       "ok": false,
       "y": "Neither the number of terms nor the constant changes how very large values behave."
      }
     ],
     "sol": [
      {
       "p": "Think about very large $|x|$. Which single term is then far bigger than all the others?"
      },
      {
       "f": "[[plot -4 4 -9 9 | fn x^4-3x^2-1 | fd -x^3+3x]]",
       "c": "The solid graph has even degree and a positive leading coefficient. The dashed graph has odd degree and a negative leading coefficient."
      },
      {
       "w": "$x^4 - 3x^2 - 1 \\approx x^4$ for large $|x|$",
       "r": "Keep only the term of greatest degree.",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         ""
        ],
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing.\nAn even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "At $x = 10$ the value is $9699$, close to $10^4 = 10\\,000$."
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
       "ok": false,
       "y": "Ends that go the same way need an even degree, and $5$ is odd."
      },
      {
       "t": "Up on both sides",
       "fb": "That needs an even degree and a positive coefficient.",
       "ok": false,
       "y": "Matching ends need an even degree, so this cannot happen here."
      },
      {
       "t": "Down on the left, up on the right",
       "fb": "This is odd degree with a positive coefficient.",
       "ok": false,
       "y": "That is the shape when the leading coefficient is positive."
      }
     ],
     "sol": [
      {
       "p": "Only the leading term matters for the ends. Read its degree, then its sign."
      },
      {
       "f": "[[plot -3 4 -40 40 | fn -2x^5+4x^2]]",
       "c": ""
      },
      {
       "w": "$x \\to -\\infty$: $-2x^5 \\to +\\infty$",
       "r": "A negative number to an odd power is negative, and $-2$ times it is positive.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "degree $5$ is odd, coefficient $-2$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "$x \\to +\\infty$: $-2x^5 \\to -\\infty$",
       "r": "A positive power times $-2$ is negative.",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         "$-2x^5$"
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
      },
      {
       "k": "Test both sides: $f(-2) = 80$ is high and $f(2) = -48$ is low."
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
       "ok": false,
       "y": "Used $7x^2$ as the leading term because it is written first."
      },
      {
       "t": "$g(x) \\to -\\infty$",
       "fb": "The leading term is $-x^4$, even though it is written second.",
       "ok": true
      },
      {
       "t": "$g(x) \\to 7$",
       "fb": "A polynomial has no horizontal asymptote.",
       "ok": false,
       "y": "Read the $7$ as a horizontal asymptote, which a polynomial does not have."
      },
      {
       "t": "$g(x) \\to 0$",
       "fb": "A polynomial of degree at least $1$ does not level off.",
       "ok": false,
       "y": "A polynomial of degree $1$ or more does not settle towards $0$."
      }
     ],
     "sol": [
      {
       "p": "The term written first is not always the leading term. Find the greatest power."
      },
      {
       "f": "[[plot -4 4 -25 15 | fn 7x^2-x^4]]",
       "c": "Both ends of the graph go down."
      },
      {
       "w": "$g(x) = -x^4 + 7x^2$",
       "r": "Write in standard form, so that the leading term comes first.",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         ""
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "w": "$-x^4 \\to -\\infty$",
       "r": "Read the leading term: the power is even and the sign in front is negative.",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         ""
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
      },
      {
       "k": "At $x = 10$: $700 - 10\\,000 = -9300$, already far below zero."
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
         "p": "Find the leading term, then ask what an even power does on each side."
        },
        {
         "w": "Degree $4$ is even and the leading coefficient is $3 > 0$",
         "r": "Find the leading term, $3x^4$.",
         "m": "M1",
         "rules": [
          [
           "Leading term",
           "for large $|x|$, a polynomial behaves like its leading term",
           "$3x^4$"
          ]
         ],
         "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
        },
        {
         "w": "$f(x) \\to +\\infty$ at both ends",
         "r": "Use that an even power is positive on both sides.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "even degree, coefficient $3$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "f": "[[plot -3 3 -10 25 | fn 3x^4-8x+1]]",
         "c": ""
        },
        {
         "k": "$f(-3) = 268$ and $f(3) = 220$, so both sides are high."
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
         "p": "The leading term of a product comes from the leading term of each factor, with no expanding."
        },
        {
         "w": "$-x \\cdot x \\cdot x$",
         "r": "Multiply the leading terms of the three factors.",
         "m": "M1",
         "rules": [
          [
           "Degree of a product",
           "degrees add: $x^m \\cdot x^n = x^{m+n}$",
           "$1 + 1 + 1 = 3$"
          ]
         ],
         "y": "The highest power of the product comes from multiplying the highest power of each factor."
        },
        {
         "w": "$-x^3$",
         "r": "Keep the negative sign from $-x$.",
         "m": "A1"
        },
        {
         "k": "Full expansion gives $-x^3 + 3x^2 + 10x$, which starts with $-x^3$."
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
         "p": "Use the leading term from (a): the degree gives the pattern and the sign gives the direction."
        },
        {
         "w": "As $x \\to -\\infty$, $g(x) \\to +\\infty$",
         "r": "Work out the sign of $-x^3$ for a large negative $x$.",
         "m": "A1"
        },
        {
         "w": "As $x \\to +\\infty$, $g(x) \\to -\\infty$",
         "r": "Do the same for a large positive $x$.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$ is odd, coefficient $-1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "f": "[[plot -4 7 -20 35 | fn -x(x+2)(x-5) | pt -2,0 sw −2 | pt 5,0 ne 5]]",
         "c": ""
        },
        {
         "k": "$g(-3) = 24$ is positive and $g(6) = -48$ is negative, as described."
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
         "p": "Look only at the two ends of the graph. Do they agree, and which way do they go?"
        },
        {
         "w": "Even degree",
         "r": "Compare the ends: both point the same way.",
         "m": "R1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           ""
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "Negative leading coefficient",
         "r": "Read the direction: both ends point down.",
         "m": "R1"
        },
        {
         "k": "Far out an even power is positive, so only a negative coefficient can send the curve down."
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
         "p": "Count how often the graph meets the $x$-axis, and use what that says about the degree."
        },
        {
         "w": "The graph crosses the $x$-axis $4$ times",
         "r": "Count the zeros: $-2, -1, 1, 2$.",
         "m": "M1"
        },
        {
         "w": "Least degree $4$",
         "r": "A polynomial of degree $n$ has at most $n$ zeros.",
         "m": "R1",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           "$4$ zeros, so $n \\ge 4$"
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "f": "[[plot -4 4 -10 10 | -1,0,5,0,-4 | pt -2,0 nw | pt -1,0 nw | pt 1,0 ne | pt 2,0 ne]]",
         "c": "The graph crosses the x-axis 4 times."
        },
        {
         "k": "The graph also has $3$ turning points, which again needs degree $4$ or more."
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
       "ok": false,
       "y": "That is $f(0)$, which is an output and not a zero."
      },
      {
       "t": "$-2, 1, 3$",
       "fb": "The signs are reversed.",
       "ok": false,
       "y": "Copied the signs from the brackets instead of solving $x - 2 = 0$ and the others."
      },
      {
       "t": "$2, 1, 3$",
       "fb": "$x + 1 = 0$ gives $x = -1$.",
       "ok": false,
       "y": "Gave $x + 1 = 0$ and $x + 3 = 0$ positive solutions."
      }
     ],
     "sol": [
      {
       "p": "The function is a product, so it is zero exactly when one of the brackets is zero."
      },
      {
       "f": "[[plot -5 4 -10 14 | fn (x-2)(x+1)(x+3) | pt -3,0 nw −3 | pt -1,0 ne −1 | pt 2,0 nw 2]]",
       "c": ""
      },
      {
       "w": "$x - 2 = 0$, $x + 1 = 0$ or $x + 3 = 0$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = -3, -1, 2$",
       "r": "Solve each small equation."
      },
      {
       "k": "At $x = -1$ the middle bracket is $0$, so the whole product is $0$."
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
       "ok": false,
       "y": "An intercept of $0$ would need a factor of $x$, and there is none."
      },
      {
       "t": "$-6$",
       "fb": "$f(0) = (-2)(1)(3)$.",
       "ok": true
      },
      {
       "t": "$2$",
       "fb": "This is a zero, an $x$-value.",
       "ok": false,
       "y": "That is an $x$-value where the graph meets the other axis."
      },
      {
       "t": "$6$",
       "fb": "One factor is negative at $x = 0$.",
       "ok": false,
       "y": "Lost the minus sign of the first bracket at $x = 0$."
      }
     ],
     "sol": [
      {
       "p": "The $y$-intercept is the height at $x = 0$, so substitute before doing any expanding."
      },
      {
       "f": "[[plot -5 4 -10 14 | fn (x-2)(x+1)(x+3) | pt 0,-6 w (0, −6)]]",
       "c": ""
      },
      {
       "w": "$f(0) = (-2)(1)(3) = -6$",
       "r": "Substitute $x = 0$ into each bracket.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "$f(0) = -6$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "k": "One negative factor and two positive ones must give a negative product."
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
       "ok": false,
       "y": "Its zeros are $0$ and $4$, which do not match the picture."
      },
      {
       "t": "$y = -x(x - 2)(x + 2)$",
       "fb": "This would fall on the right.",
       "ok": false,
       "y": "The minus sign in front would make the right end fall."
      },
      {
       "t": "$y = x(x - 2)(x + 2)$",
       "fb": "Zeros $-2, 0, 2$, rising on the right.",
       "ok": true
      },
      {
       "t": "$y = x^2 - 4$",
       "fb": "A parabola has at most two zeros.",
       "ok": false,
       "y": "It has degree $2$ and meets the axis only twice."
      }
     ],
     "sol": [
      {
       "p": "Read two things from the picture: where the curve meets the $x$-axis, and which way it goes on the right."
      },
      {
       "f": "[[plot -4 4 -8 8 | grid | fn x*(x-2)*(x+2) | pt -2,0 nw x + 2 | pt 0,0 ne x | pt 2,0 se x − 2]]",
       "c": "Each crossing gives one factor."
      },
      {
       "w": "$x + 2$, $x$ and $x - 2$ are factors",
       "r": "Turn each of the $x$-intercepts $-2, 0, 2$ into a factor.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         ""
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$y = x(x - 2)(x + 2)$",
       "r": "Keep the coefficient positive, because the right end rises.",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "degree $3$ is odd, coefficient $1$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "At $x = 1$ the formula gives $-3$, and the graph is below the axis there."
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
         "p": "The factored form gives the zeros directly. The $y$-intercept needs $x = 0$."
        },
        {
         "w": "$x = -2, 1, 3$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$f(0) = (2)(-1)(-3) = 6$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "$f(0) = 6$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "k": "Expanded, $f(x) = x^3 - 2x^2 - 5x + 6$, which ends in $+6$."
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
         "p": "A sketch needs the direction of the ends, the intercepts, and one smooth curve through them."
        },
        {
         "w": "Cubic with positive leading coefficient: down on the left, up on the right",
         "r": "Decide the end behavior first.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$, coefficient $1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "Draw through $(-2,0)$, $(0,6)$, $(1,0)$ and $(3,0)$",
         "r": "Join the points from part (a) with one smooth curve.",
         "m": "A1",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           "at most $2$ turning points"
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "f": "[[plot -4 5 -10 10 | fn (x+2)(x-1)(x-3) | grid | pt -2,0 nw −2 | pt 1,0 ne 1 | pt 3,0 se 3 | pt 0,6 w (0, 6)]]",
         "c": ""
        },
        {
         "k": "Between the zeros $1$ and $3$, $f(2) = -4$, so the curve dips below the axis there."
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
         "p": "Substitute each input, using brackets for the negative ones."
        },
        {
         "w": "$g(-3) = 27 - 12 = 15$, $g(-1) = 1 - 4 = -3$",
         "r": "Substitute the negative inputs into $-x^3 + 4x$.",
         "m": "M1"
        },
        {
         "w": "$g(1) = 3$, $g(3) = -15$",
         "r": "Use that opposite inputs give opposite outputs here.",
         "m": "A1"
        },
        {
         "k": "In factored form, $g(3) = -3 \\times 1 \\times 5 = -15$."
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
         "p": "Every term has a factor of $x$, so take that out before anything else."
        },
        {
         "w": "$-x(x^2 - 4) = -x(x - 2)(x + 2) = 0$",
         "r": "Take out $-x$, then factor what is left.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = -x$"
          ],
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x = -2, 0, 2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $x = 2$ the original gives $-8 + 8 = 0$."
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
         "p": "Combine the ends, the zeros from (b) and the points from the table in (a)."
        },
        {
         "w": "Up on the left, down on the right",
         "r": "Read the leading term $-x^3$.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$ is odd, coefficient $-1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "[[plot -4 4 -16 16 | fn -x^3+4x | grid | pt -2,0 ne −2 | pt 0,0 se | pt 2,0 ne 2 | pt -3,15 e (−3, 15) | pt 3,-15 w (3, −15)]]",
         "r": "Draw through the zeros and the table points.",
         "m": "A1"
        },
        {
         "k": "The curve is above the axis at $x = -3$ and below it at $x = 3$, matching the table."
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
         "p": "The zeros come from the factors. For the $y$-intercept, put in $0$."
        },
        {
         "w": "Zeros $-1$ and $2$",
         "r": "Set each factor equal to $0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$h(0) = (1)(-2)^2 = 4$",
         "r": "Substitute $x = 0$.",
         "m": "A1",
         "rules": [
          [
           "Constant term",
           "$f(0)$ is the constant term",
           "$h(0) = 4$"
          ]
         ],
         "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
        },
        {
         "k": "Expanding gives $x^3 - 3x^2 + 4$, whose constant is $4$."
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
         "p": "The power on each factor decides what the graph does at that zero, and the leading term gives the ends."
        },
        {
         "w": "The graph crosses at $x = -1$ and touches at $x = 2$",
         "r": "$(x - 2)^2$ is never negative, so the sign does not change at $2$.",
         "m": "R1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "$x - 2$ is squared and $x + 1$ is not"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "w": "Down on the left, up on the right",
         "r": "Read the leading term $x^3$.",
         "m": "M1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$, coefficient $1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "[[plot -3 4 -6 8 | fn (x+1)(x-2)^2 | grid | pt -1,0 nw −1 | pt 2,0 s 2 | pt 0,4 ne (0, 4)]]",
         "r": "Join the intercepts with a smooth curve.",
         "m": "A1"
        },
        {
         "k": "$h(1) = 2$ and $h(3) = 4$ are both positive, so the curve does not cross at $2$."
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
       "ok": false,
       "y": "The right side of the $y$-axis tells you only that $x > 0$."
      },
      {
       "t": "When its graph is above the $x$-axis there",
       "fb": "Positive describes the output values.",
       "ok": true
      },
      {
       "t": "When its graph rises from left to right there",
       "fb": "That is increasing.",
       "ok": false,
       "y": "That describes increasing, which is about direction and not about sign."
      },
      {
       "t": "When $x$ is positive there",
       "fb": "The sign of $x$ does not decide the sign of $f(x)$.",
       "ok": false,
       "y": "Mixed up the sign of the input with the sign of the output."
      }
     ],
     "sol": [
      {
       "p": "Decide what \"positive\" describes: the input $x$ or the output $f(x)$."
      },
      {
       "f": "[[plot -4 6 -6 7 | fn x^2-2x-3 | under x^2-2x-3 ; -4 -1 | under x^2-2x-3 ; 3 6]]",
       "c": "An example. The function is positive where its graph is above the x-axis."
      },
      {
       "w": "$f(x) > 0$",
       "r": "Check the height: the $y$-value of each point is greater than zero.",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         ""
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "k": "For $x^2 - 2x - 3$ at $x = -2$ the value is $5$: the input is negative, yet the function is positive."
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
       "ok": false,
       "y": "Used a $y$-value as an endpoint. The interval is made of $x$-values."
      },
      {
       "t": "$(0, \\infty)$",
       "fb": "There the graph rises.",
       "ok": false,
       "y": "There the graph goes up from left to right, so it is increasing."
      },
      {
       "t": "$(-\\infty, 0)$",
       "fb": "The graph falls until the vertex at $x = 0$.",
       "ok": true
      },
      {
       "t": "$(-2, 2)$",
       "fb": "This is where $f$ is negative.",
       "ok": false,
       "y": "That is where the graph is below the axis, which is about sign."
      }
     ],
     "sol": [
      {
       "p": "Decreasing is about direction, so follow the curve from left to right and find where it goes down."
      },
      {
       "w": "Vertex at $x = 0$",
       "r": "Find the turning point, where falling changes to rising.",
       "rules": [
        [
         "Axis of symmetry",
         "$x = -\\dfrac{b}{2a}$",
         "$a = 1$, $b = 0$"
        ]
       ],
       "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
      },
      {
       "f": "[[plot -5 5 -6 8 | fn x^2-4 ; -5 0 | fd x^2-4 ; 0 5 | pt 0,-4 se (0, −4)]]",
       "c": "The solid half goes down from left to right."
      },
      {
       "w": "$f$ decreases on $(-\\infty, 0)$",
       "r": "Write the interval with $x$-values.",
       "rules": [
        [
         "Increasing and decreasing",
         "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
         ""
        ]
       ],
       "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
      },
      {
       "k": "$f(-3) = 5$ and $f(-1) = -3$: moving right, the value goes down."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p5-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The graph shows $y = f(x) = x^2 - 4$. Where is $f(x) < 0$?\n\n[[plot -5 5 -6 8 | 1,0,-4 | @ -2,0 2,0 0,-4]]",
     "opts": [
      {
       "t": "$(-2, 2)$",
       "fb": "The graph is below the $x$-axis between its zeros.",
       "ok": true
      },
      {
       "t": "$(-\\infty, 0)$",
       "fb": "This is where $f$ decreases.",
       "ok": false,
       "y": "That is where the graph is falling, which answers a different question."
      },
      {
       "t": "$[-2, 2]$",
       "fb": "At $\\pm 2$ the value is $0$, not negative.",
       "ok": false,
       "y": "Included the zeros, where the value equals $0$ and is not below it."
      },
      {
       "t": "$(-\\infty, -2) \\cup (2, \\infty)$",
       "fb": "There $f$ is positive.",
       "ok": false,
       "y": "Those are the two outer pieces, where the graph is above the axis."
      }
     ],
     "sol": [
      {
       "p": "Negative values lie below the $x$-axis. The sign can change only where the graph meets that axis."
      },
      {
       "f": "[[plot -5 5 -6 8 | fn x^2-4 | under x^2-4 ; -2 2 | pt -2,0 nw −2 | pt 2,0 ne 2]]",
       "c": "The shaded part shows where the graph is below the x-axis."
      },
      {
       "w": "$x^2 - 4 = 0$ at $x = \\pm2$",
       "r": "Find where the graph meets the axis.",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         ""
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$f(0) = -4 < 0$",
       "r": "Test one point between the zeros."
      },
      {
       "k": "A point outside, $f(3) = 5$, is positive, so only the middle piece is negative."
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
         "p": "Find the zeros first, since only there can the sign change. Then read the graph in each piece."
        },
        {
         "w": "Zeros at $x = -1$ and $x = 3$",
         "r": "Set each factor equal to zero.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -4 6 -6 8 | fn x^2-2x-3 | under x^2-2x-3 ; -4 -1 | under x^2-2x-3 ; 3 6]]",
         "c": "The shaded parts show where f(x) > 0."
        },
        {
         "w": "$(-\\infty, -1) \\cup (3, \\infty)$",
         "r": "Pick the pieces where the graph is above the axis.",
         "m": "A1",
         "rules": [
          [
           "Sign between zeros",
           "a polynomial can only change sign at a zero",
           ""
          ]
         ],
         "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
        },
        {
         "k": "$f(0) = -3$, so the middle piece is negative and rightly left out."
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
         "p": "A parabola changes direction once, at its vertex, which sits halfway between the zeros."
        },
        {
         "w": "Vertex at $x = 1$",
         "r": "Find the point halfway between $-1$ and $3$.",
         "m": "M1",
         "rules": [
          [
           "Axis of symmetry",
           "$x = -\\dfrac{b}{2a}$",
           "halfway: $x = \\dfrac{-1 + 3}{2}$"
          ]
         ],
         "y": "The two roots in the quadratic formula sit equally far on each side of $x = -\\dfrac{b}{2a}$."
        },
        {
         "w": "Decreasing on $(-\\infty, 1)$, increasing on $(1, \\infty)$",
         "r": "Read the graph from left to right.",
         "m": "A1",
         "rules": [
          [
           "Increasing and decreasing",
           "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
           ""
          ]
         ],
         "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
        },
        {
         "k": "The values go from $f(0) = -3$ down to $f(1) = -4$ and back up to $f(2) = -3$."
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
         "p": "The marked turning points split the graph into three pieces. Read the direction in each."
        },
        {
         "w": "Increasing on $(-\\infty, -1) \\cup (1, \\infty)$",
         "r": "Read the pieces that rise: before the first turning point and after the second.",
         "m": "A1",
         "rules": [
          [
           "Increasing and decreasing",
           "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
           ""
          ]
         ],
         "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
        },
        {
         "w": "Decreasing on $(-1, 1)$",
         "r": "Read the piece that falls, between the turning points.",
         "m": "A1"
        },
        {
         "k": "$g(-2) = -2$, $g(-1) = 2$, $g(1) = -2$, $g(2) = 2$: up, then down, then up."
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
         "p": "Factor to find the zeros, then test a value to find the sign in each piece."
        },
        {
         "w": "$x(x^2 - 3) = 0$, so $x = 0, \\pm\\sqrt3$",
         "r": "Take out the common factor $x$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -3 3 -5 5 | fn x^3-3x | under x^3-3x ; -3 -1.732 | under x^3-3x ; 0 1.732 | pt -1.732,0 nw −√3 | pt 1.732,0 ne √3 | pt 0,0 ne]]",
         "c": "The graph crosses the axis at the zeros, so the sign can only change there. The shaded parts are below the axis."
        },
        {
         "w": "Below the axis left of $-\\sqrt3$",
         "r": "Test a value there: $g(-2) = -2 < 0$.",
         "m": "A1",
         "rules": [
          [
           "Sign between zeros",
           "a polynomial can only change sign at a zero",
           ""
          ]
         ],
         "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
        },
        {
         "w": "$(-\\infty, -\\sqrt3) \\cup (0, \\sqrt3)$",
         "r": "Test $g(1) = -2 < 0$ too, which adds the second piece.",
         "m": "A1"
        },
        {
         "k": "The other two pieces are positive: $g(-1) = 2$ and $g(2) = 2$."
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
     "hint": "sketch",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Without a graph, find where $h(x) > 0$.",
       "sol": [
        {
         "p": "Without a graph, use the zeros to cut the number line into intervals, and test one number in each."
        },
        {
         "w": "Zeros $-2$ and $1$ split the line into three intervals",
         "r": "Find where each factor is zero.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -4 3 -10 12 | fn -(x+2)(x-1)^2 | under -(x+2)(x-1)^2 ; -4 -2 | pt -2,0 ne −2 | pt 1,0 n 1]]",
         "c": "The graph crosses the axis at the zeros, so the sign can only change there."
        },
        {
         "w": "$h(-3) = 16$, $h(0) = -2$, $h(2) = -4$",
         "r": "Substitute one test value from each interval.",
         "m": "M1",
         "rules": [
          [
           "Sign between zeros",
           "a polynomial can only change sign at a zero",
           ""
          ]
         ],
         "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
        },
        {
         "w": "$h(x) > 0$ on $(-\\infty, -2)$",
         "r": "Keep the interval whose test value is positive.",
         "m": "A1"
        },
        {
         "k": "For very negative $x$ the leading term $-x^3$ is positive, which agrees."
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
         "p": "Look at the two factors separately near $x = 1$. Which of them could change sign there?"
        },
        {
         "w": "$(x - 1)^2 \\ge 0$ for every $x$",
         "r": "Use that a square is never negative.",
         "m": "R1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "$x - 1$ is squared"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "w": "So the sign of $h$ near $1$ depends only on $-(x + 2)$, which stays negative",
         "r": "Look at the other factor.",
         "m": "R1"
        },
        {
         "f": "[[plot -4 3 -10 12 | fn -(x+2)(x-1)^2 | pt 1,0 n 1]]",
         "c": "The graph touches the axis at x = 1 and stays below it on both sides."
        },
        {
         "k": "$h(0.9) = -0.029$ and $h(1.1) = -0.031$: negative on both sides."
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
       "ok": false,
       "y": "Gave $7x$ an extra power. Combining like terms keeps the exponent."
      },
      {
       "t": "$2x^2 - 3x$",
       "fb": "The minus sign must change both signs in the second bracket.",
       "ok": false,
       "y": "Changed the sign of $x^2$ but not of $-5x$."
      },
      {
       "t": "$2x^2 + 7x$",
       "fb": "$2x - (-5x) = 7x$.",
       "ok": true
      },
      {
       "t": "$4x^2 - 3x$",
       "fb": "This adds instead of subtracting.",
       "ok": false,
       "y": "Added the second bracket instead of subtracting it."
      }
     ],
     "sol": [
      {
       "p": "The minus sign in front of the second bracket applies to every term inside it."
      },
      {
       "w": "$3x^2 + 2x - x^2 + 5x$",
       "r": "Change every sign in the bracket being subtracted.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = -1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2x^2 + 7x$",
       "r": "Combine the matching terms.",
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
       "k": "Put in $1$: the brackets are $5$ and $-4$, so the difference is $9$, and $2 + 7 = 9$."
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
       "ok": false,
       "y": "Both have $x$ and $y$, but the exponents sit on different letters."
      },
      {
       "t": "$4x^3$ and $-x^3$",
       "fb": "Same variable and same exponent.",
       "ok": true
      },
      {
       "t": "$4x^3$ and $4x^2$",
       "fb": "The exponents differ.",
       "ok": false,
       "y": "The same letter is not enough, because $x^3$ and $x^2$ are different powers."
      },
      {
       "t": "$4x$ and $4$",
       "fb": "One has no $x$.",
       "ok": false,
       "y": "One term has an $x$ and the other is a plain number."
      }
     ],
     "sol": [
      {
       "p": "Like terms have the same letters with the same exponents. Only the numbers in front may differ."
      },
      {
       "w": "$4x^3 - x^3 = 3x^3$",
       "r": "Add the coefficients of a matching pair.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$p = 4$, $q = -1$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 2$ the two terms are $32$ and $-8$, which make $24 = 3 \\times 8$."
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
       "ok": false,
       "y": "The $x^3$ terms can cancel and leave an $x^2$ term."
      },
      {
       "t": "Degree $4$",
       "fb": "Adding cannot create a higher power.",
       "ok": true
      },
      {
       "t": "A constant",
       "fb": "All the $x$ terms can cancel.",
       "ok": false,
       "y": "Every term with $x$ can cancel, leaving only numbers."
      },
      {
       "t": "Degree $3$",
       "fb": "It usually is.",
       "ok": false,
       "y": "This is the usual result, since the leading terms rarely cancel."
      }
     ],
     "sol": [
      {
       "p": "Adding only combines coefficients. Ask whether a new power can appear, and whether old powers can cancel."
      },
      {
       "w": "$(x^3 + x) + (-x^3 + 2) = x + 2$",
       "r": "Try two cubics whose leading terms are opposites.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$x^3 - x^3 = 0$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "The degree can drop as this example shows, but nothing above $x^3$ can ever appear."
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
         "p": "This is an addition, so no signs change. Line up terms with the same power."
        },
        {
         "w": "$(-5x^2 + 8x^2) + (2x + 5x) + (-9 - 1)$",
         "r": "Group the terms that share a power.",
         "m": "M1"
        },
        {
         "w": "$3x^2 + 7x - 10$",
         "r": "Add the coefficients.",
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
         "k": "Putting in $1$ gives $-12 + 12 = 0$ for the question and $3 + 7 - 10 = 0$ for the answer."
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
         "p": "A whole polynomial is being subtracted, so all of its signs change before anything is combined."
        },
        {
         "w": "$2x^3 - x + 4 - 5x^3 - 3x + 2$",
         "r": "Change the sign of each term in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = -1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-3x^3 - 4x + 6$",
         "r": "Combine the matching terms.",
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
         "k": "Numbers agree: at $x = 1$ the brackets are $5$ and $6$, and the answer gives $5 - 6 = -1$."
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
         "p": "\"Subtract $B$ from $A$\" sets the order: start with $A$ and take away all of $B$."
        },
        {
         "w": "$6x^4 - 2x^2 + 1 - x^4 - 3x^3 + 2x^2$",
         "r": "Write $A - B$ and change the signs of the terms of $B$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = -1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5x^4 - 3x^3 + 1$",
         "r": "Combine the matching terms; the $x^2$ terms cancel.",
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
         "k": "Adding $B(x)$ back to the answer returns $6x^4 - 2x^2 + 1$."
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
         "p": "Double all three terms of $B$ first, then add $A$."
        },
        {
         "w": "$2x^4 + 6x^3 - 4x^2 + 6x^4 - 2x^2 + 1$",
         "r": "Multiply every term of $B$ by $2$, then add $A$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$8x^4 + 6x^3 - 6x^2 + 1$",
         "r": "Combine the matching terms.",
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
         "k": "With $x = 1$, $B = 2$ and $A = 5$, so $2B + A = 9$, as the answer gives."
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
         "p": "$P(x)$ is the unknown. Undo the addition by subtracting the known polynomial from both sides."
        },
        {
         "w": "$P(x) = (3x^3 + x^2 - 1) - (x^3 - 4x + 7)$",
         "r": "Subtract the known polynomial from both sides.",
         "m": "M1"
        },
        {
         "w": "$P(x) = 3x^3 + x^2 - 1 - x^3 + 4x - 7$",
         "r": "Change every sign in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = -1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$P(x) = 2x^3 + x^2 + 4x - 8$",
         "r": "Combine the matching terms.",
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
         "k": "Adding $x^3 - 4x + 7$ to the answer gives back $3x^3 + x^2 - 1$."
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
         "p": "The perimeter is two lengths and two widths. Take away the two lengths and halve what is left."
        },
        {
         "w": "$2w = 10x^2 + 6x - 2(3x^2 + 2)$",
         "r": "Use perimeter $=$ two lengths $+$ two widths, and remove both lengths.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$w = 2x^2 + 3x - 2$",
         "r": "Collect the right side into $4x^2 + 6x - 4$, then halve it.",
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
         "k": "Going round the rectangle: $2(3x^2 + 2) + 2(2x^2 + 3x - 2) = 10x^2 + 6x$."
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
       "ok": false,
       "y": "Multiplied each of the two terms once, not by all three."
      },
      {
       "t": "$3$",
       "fb": "Both terms of the binomial must be used.",
       "ok": false,
       "y": "Used only one term of the binomial."
      },
      {
       "t": "$6$",
       "fb": "Each of the $2$ terms multiplies each of the $3$ terms.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "Count pairs, do not add the numbers of terms.",
       "ok": false,
       "y": "Added the numbers of terms instead of pairing them up."
      }
     ],
     "sol": [
      {
       "p": "Every term of the first bracket has to meet every term of the second. Count the terms in each."
      },
      {
       "f": "[[area x² −x 3 | x 2 | x³ −x² 3x ; 2x² −2x 6]]",
       "c": "There are 2 × 3 = 6 parts."
      },
      {
       "w": "$2 \\times 3 = 6$",
       "r": "Multiply the numbers of terms in the two brackets.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "The grid has $2$ rows and $3$ columns, and each box is one product."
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
       "ok": false,
       "y": "Added the sizes $4$ and $6$ although one of them is negative."
      },
      {
       "t": "$x^2 - 24$",
       "fb": "The two middle products are missing.",
       "ok": false,
       "y": "Multiplied only the first terms and the last terms."
      },
      {
       "t": "$x^2 + 2x - 24$",
       "fb": "$6x - 4x = 2x$.",
       "ok": true
      },
      {
       "t": "$x^2 - 2x - 24$",
       "fb": "The middle terms add to $+2x$.",
       "ok": false,
       "y": "Combined the middle terms with the signs the wrong way round."
      }
     ],
     "sol": [
      {
       "p": "Two binomials give four products. The two middle ones then combine."
      },
      {
       "f": "[[area x −4 | x 6 | x² −4x ; 6x −24]]",
       "c": "The middle parts add to 2x."
      },
      {
       "w": "$x^2 + 6x - 4x - 24$",
       "r": "Multiply each term of one bracket by each term of the other.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x(x + 6) - 4(x + 6)$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 + 2x - 24$",
       "r": "Combine the two $x$ terms.",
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
       "k": "The product must be $0$ at $x = 4$, and $16 + 8 - 24$ is $0$."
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
       "ok": false,
       "y": "Lost a sign: two of the three constants are negative."
      },
      {
       "t": "$10$",
       "fb": "$(-1)(2)(-5) = 10$.",
       "ok": true
      },
      {
       "t": "$-4$",
       "fb": "Constants multiply, they do not add.",
       "ok": false,
       "y": "Added the constants instead of multiplying them."
      },
      {
       "t": "$5$",
       "fb": "All three constants are used.",
       "ok": false,
       "y": "Used only the last bracket."
      }
     ],
     "sol": [
      {
       "p": "A constant can only come from a product that contains no $x$."
      },
      {
       "w": "$(-1)(2)(-5) = 10$",
       "r": "Multiply the three constants.",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "put $x = 0$ into every bracket"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "k": "Expanded in full it is $x^3 - 4x^2 - 7x + 10$."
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
         "p": "One term multiplies a bracket of three, so there are three products."
        },
        {
         "f": "[[area 2x² 5x −3 | 4x³ | 8x⁵ 20x⁴ −12x³]]",
         "c": ""
        },
        {
         "w": "$4x^3 \\cdot 2x^2 + 4x^3 \\cdot 5x - 4x^3 \\cdot 3$",
         "r": "Multiply each term by $4x^3$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 4x^3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$8x^5 + 20x^4 - 12x^3$",
         "r": "Multiply the numbers and add the exponents.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "for example $x^3 \\cdot x^2 = x^5$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "k": "Taking $4x^3$ back out of each term leaves $2x^2 + 5x - 3$."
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
         "p": "Each term of the first bracket multiplies both terms of the second, and the minus stays with the $3$."
        },
        {
         "f": "[[area 2x −3 | x 5 | 2x² −3x ; 10x −15]]",
         "c": ""
        },
        {
         "w": "$2x^2 + 10x - 3x - 15$",
         "r": "Multiply each term by each term.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2x(x + 5) - 3(x + 5)$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x^2 + 7x - 15$",
         "r": "Combine the $x$ terms.",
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
         "k": "The product must vanish at $x = -5$, and $50 - 35 - 15 = 0$."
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
         "p": "Six products are needed. Keep them organized, by taking one term at a time or by filling a grid."
        },
        {
         "h": "Method 1: Distribute"
        },
        {
         "w": "$x(2x^2 - 5x + 4) + 3(2x^2 - 5x + 4)$",
         "r": "Give each term of the binomial the whole trinomial.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = x$, then $a = 3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x^3 - 5x^2 + 4x + 6x^2 - 15x + 12$",
         "r": "Multiply out both brackets.",
         "m": "M1"
        },
        {
         "w": "$2x^3 + x^2 - 11x + 12$",
         "r": "Combine the matching terms.",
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
         "f": "[[area 2x² −5x 4 | x 3 | 2x³ −5x² 4x ; 6x² −15x 12]]",
         "c": ""
        },
        {
         "k": "At $x = 1$ the brackets give $4 \\times 1 = 4$, and so does $2 + 1 - 11 + 12$."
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
         "p": "Multiply two brackets into one, then multiply that result by the third."
        },
        {
         "f": "[[area x² −2x −3 | 2x 1 | 2x³ −4x² −6x ; x² −2x −3]]",
         "c": "First expand (x + 1)(x − 3) = x² − 2x − 3, then multiply by 2x + 1."
        },
        {
         "w": "$(x + 1)(x - 3) = x^2 - 2x - 3$",
         "r": "Multiply two brackets first.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(x^2 - 2x - 3)(2x + 1)$",
         "r": "Keep the third bracket beside the result.",
         "m": "A1"
        },
        {
         "w": "$2x^3 + x^2 - 4x^2 - 2x - 6x - 3$",
         "r": "Multiply each term by $2x$ and by $1$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2x$ and $1$ each take all three terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x^3 - 3x^2 - 8x - 3$",
         "r": "Combine the matching terms.",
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
         "k": "The bracket $x - 3$ means $x = 3$ must give $0$: $54 - 27 - 24 - 3 = 0$."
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
       "ok": false,
       "y": "Squared the letter but not the $3$."
      },
      {
       "t": "$9m^2 + 25$",
       "fb": "The middle term is missing.",
       "ok": false,
       "y": "Squared each term and lost the middle term."
      },
      {
       "t": "$9m^2 - 25$",
       "fb": "This is $(3m - 5)(3m + 5)$.",
       "ok": false,
       "y": "Subtracted the squares, which is the pattern for $(3m - 5)(3m + 5)$."
      }
     ],
     "sol": [
      {
       "p": "A squared bracket is the bracket times itself, so there is a middle term. Decide what plays $a$ and $b$."
      },
      {
       "f": "[[area 3m −5 | 3m −5 | 9m² −15m ; −15m 25]]",
       "c": "The middle parts add to −30m."
      },
      {
       "w": "$(3m)^2 - 2(3m)(5) + 5^2$",
       "r": "Write the square of a difference.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3m$, $b = 5$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$9m^2 - 30m + 25$",
       "r": "Work out each term."
      },
      {
       "k": "At $m = 1$ the bracket squared is $4$, and $9 - 30 + 25 = 4$."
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
       "ok": false,
       "y": "The constants are not opposites, so the cross terms do not cancel."
      },
      {
       "t": "$(x - 9)^2$",
       "fb": "The middle term is $-18x$.",
       "ok": false,
       "y": "Squaring a difference gives two equal middle terms, both negative."
      },
      {
       "t": "$(x + 9)^2$",
       "fb": "The middle term is $18x$.",
       "ok": false,
       "y": "Squaring a sum gives two equal middle terms that add."
      }
     ],
     "sol": [
      {
       "p": "A middle term comes from two cross products. Look for the pair where those are opposites."
      },
      {
       "f": "[[area x 9 | x −9 | x² 9x ; −9x −81]]",
       "c": "The middle parts add to 0."
      },
      {
       "w": "$(x + 9)(x - 9) = x^2 - 81$",
       "r": "Multiply out: the middle terms $-9x$ and $9x$ cancel.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 9$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Numbers agree: with $x = 10$ the left side is $19 \\times 1$ and the right side is $100 - 81$."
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
       "ok": false,
       "y": "That number multiplies $x^2$, not $x$."
      },
      {
       "t": "$12$",
       "fb": "$3ab^2 = 3(x)(2)^2$.",
       "ok": true
      },
      {
       "t": "$8$",
       "fb": "This is the constant term.",
       "ok": false,
       "y": "That is the term with no $x$."
      },
      {
       "t": "$4$",
       "fb": "The factor $3$ is missing.",
       "ok": false,
       "y": "Squared the $2$ but left out the factor $3$."
      }
     ],
     "sol": [
      {
       "p": "Expand with the cube pattern, and watch for the term with a single $x$."
      },
      {
       "w": "$x^3 + 3x^2(2) + 3x(2)^2 + 2^3$",
       "r": "Write out the cube of a sum.",
       "rules": [
        [
         "Cube of a binomial",
         "$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Multiply $(a \\pm b)^2$ by $(a \\pm b)$ once more. Each middle term then appears three times."
      },
      {
       "w": "$3x(2)^2 = 12x$",
       "r": "Work out the term with $x$ to the first power."
      },
      {
       "k": "At $x = 1$ the cube is $27 = 1 + 6 + 12 + 8$."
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
         "p": "This is a sum squared: two squares and twice the product."
        },
        {
         "f": "[[area x 7 | x 7 | x² 7x ; 7x 49]]",
         "c": ""
        },
        {
         "w": "$x^2 + 2(x)(7) + 7^2$",
         "r": "Write the square of a sum.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 7$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 + 14x + 49$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "k": "Try $x = 3$: the square is $100$, and so is $9 + 42 + 49$."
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
         "p": "The brackets differ only in one sign, which is the mark of a difference of squares."
        },
        {
         "f": "[[area 3x −4 | 3x 4 | 9x² −12x ; 12x −16]]",
         "c": ""
        },
        {
         "w": "$(3x)^2 - 4^2$",
         "r": "Use the sum-times-difference pattern.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 3x$, $b = 4$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$9x^2 - 16$",
         "r": "Square $3x$ and $4$.",
         "m": "A1"
        },
        {
         "k": "Test $x = 2$: the brackets are $2$ and $10$, giving $20 = 36 - 16$."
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
         "p": "A cube can be expanded with its pattern, or built up from the square."
        },
        {
         "h": "Method 1: Cube pattern"
        },
        {
         "w": "$(2x)^3 - 3(2x)^2(1) + 3(2x)(1)^2 - 1^3$",
         "r": "Write the cube of a difference.",
         "m": "M1",
         "rules": [
          [
           "Cube of a binomial",
           "$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$",
           "$a = 2x$, $b = 1$"
          ]
         ],
         "y": "Multiply $(a \\pm b)^2$ by $(a \\pm b)$ once more. Each middle term then appears three times."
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
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 2x$, $b = -1$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$(4x^2 - 4x + 1)(2x - 1)$",
         "r": "Multiply by the third factor.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "f": "[[area 4x² −4x 1 | 2x −1 | 8x³ −8x² 2x ; −4x² 4x −1]]",
         "c": "Each box is one product. Add the like terms."
        },
        {
         "w": "$8x^3 - 12x^2 + 6x - 1$",
         "r": "Combine the matching terms.",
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
         "k": "At $x = 1$ the bracket is $1$, and $8 - 12 + 6 - 1$ is $1$ too."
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
         "p": "Expand each square inside its own bracket, so that the minus sign reaches every term of the second one."
        },
        {
         "w": "$(x^2 + 10x + 25) - (x^2 - 10x + 25)$",
         "r": "Expand each square inside its own bracket.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 5$ and then $b = -5$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 + 10x + 25 - x^2 + 10x - 25$",
         "r": "Change every sign in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = -1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$20x$",
         "r": "Combine: the squares and the constants cancel.",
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
         "k": "With $x = 5$ the two squares are $100$ and $0$, and $20 \\times 5 = 100$."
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
         "p": "Both numbers sit the same distance from $100$, which fits a sum times a difference."
        },
        {
         "w": "$(100 + 3)(100 - 3) = 100^2 - 3^2$",
         "r": "Write both numbers around $100$.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 100$, $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$10\\,000 - 9 = 9991$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "Another split agrees: $103 \\times 97 = 10\\,300 - 309$."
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
       "ok": false,
       "y": "Left out the number that every coefficient shares."
      },
      {
       "t": "$3x$",
       "fb": "A greater power, $x^2$, divides all terms.",
       "ok": false,
       "y": "It divides every term, but a higher power of $x$ does too."
      },
      {
       "t": "$6x^4$",
       "fb": "This does not divide the other terms.",
       "ok": false,
       "y": "It is one term of the expression and does not divide the others."
      },
      {
       "t": "$3x^2$",
       "fb": "$3$ divides every coefficient and $x^2$ divides every power.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Treat the numbers and the powers separately: the largest number that divides all, and the lowest power of $x$."
      },
      {
       "w": "$\\gcd(6, 9, 3) = 3$ and the least power is $x^2$",
       "r": "Find each part of the common factor.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = 3x^2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Taking it out leaves $2x^2 - 3x + 1$, whose terms share nothing more."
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
       "ok": false,
       "y": "Left a common $2$ inside the bracket."
      },
      {
       "t": "$2x(2x^2 + 1)$",
       "fb": "Expanding gives back both terms.",
       "ok": true
      },
      {
       "t": "$2x(2x^2)$",
       "fb": "The $1$ from $2x \\div 2x$ is missing.",
       "ok": false,
       "y": "Dropped the $1$ that is left when $2x$ is divided by itself."
      },
      {
       "t": "$2x(2x^3 + 1)$",
       "fb": "$4x^3 \\div 2x = 2x^2$.",
       "ok": false,
       "y": "Divided the powers of $x$ wrongly."
      }
     ],
     "sol": [
      {
       "p": "Divide each term by the common factor, and remember that a term divided by itself leaves $1$."
      },
      {
       "f": "[[area 2x² 1 | 2x | 4x³ 2x]]",
       "c": "The second part has area 2x, so its width is 1."
      },
      {
       "w": "$4x^3 + 2x = 2x(2x^2) + 2x(1)$",
       "r": "Write each term as $2x$ times something."
      },
      {
       "w": "$2x(2x^2 + 1)$",
       "r": "Take out the common factor.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = 2x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Multiply back: $2x \\cdot 2x^2 = 4x^3$ and $2x \\cdot 1 = 2x$."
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
       "ok": false,
       "y": "The bracket still has an $x$ in both terms."
      },
      {
       "t": "$x^2(5x - 15)$",
       "fb": "$5$ is still common.",
       "ok": false,
       "y": "The bracket still has a $5$ in both terms."
      },
      {
       "t": "$5(x^3 - 3x^2)$",
       "fb": "$x^2$ is still common.",
       "ok": false,
       "y": "The bracket still has $x^2$ in both terms."
      },
      {
       "t": "$5x^2(x - 3)$",
       "fb": "No common factor remains in the bracket.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "\"Fully factored\" means nothing is still shared inside the bracket. Inspect each bracket."
      },
      {
       "w": "$5x^3 - 15x^2 = 5x^2(x - 3)$",
       "r": "Take out the greatest common factor in one step.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = 5x^2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Inside $x - 3$ the two terms share neither a number nor an $x$."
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
         "p": "Look for a number and a power of $x$ that every term contains."
        },
        {
         "w": "Common factor $4x$",
         "r": "Note that $4$ divides $8$ and $12$, and $x$ is in both terms.",
         "m": "M1"
        },
        {
         "w": "$4x(2x^2 - 3)$",
         "r": "Divide each term by $4x$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 4x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "Expanding the answer returns $8x^3 - 12x$."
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
         "p": "Take out the common factor first, then see whether the bracket factors again."
        },
        {
         "w": "Common factor $7x^3$",
         "r": "Take the largest number and the lowest power of $x$.",
         "m": "M1"
        },
        {
         "w": "$7x^3(x^2 + 2x - 3)$",
         "r": "Divide each term.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 7x^3$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$7x^3(x + 3)(x - 1)$",
         "r": "Factor the bracket with the pair $3$ and $-1$.",
         "m": "",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 3$, $q = -1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "At $x = 1$ both the original and the factored form are $0$."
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
         "p": "With a negative common factor, dividing flips every sign inside the bracket."
        },
        {
         "w": "Common factor $-2x^2$",
         "r": "Include the minus sign, so that the bracket starts positive.",
         "m": "M1"
        },
        {
         "w": "$-2x^2(x^2 - 5x + 2)$",
         "r": "Divide each term, changing every sign.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = -2x^2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "The product $-2x^2 \\cdot 2 = -4x^2$ recovers the last term with its sign."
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
         "p": "With two letters, take the lowest power of each one separately."
        },
        {
         "w": "Common factor $3x^2y^2$",
         "r": "Take each letter to its lowest power.",
         "m": "M1"
        },
        {
         "w": "$3x^2y^2(2x - 5y)$",
         "r": "Divide both terms.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 3x^2y^2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "With $x = y = 1$ the question is $6 - 15 = -9$, and the answer is $3 \\times (-3)$."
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
         "p": "The bracket $x - 5$ appears in both terms, so treat it as one common factor."
        },
        {
         "w": "$(x - 5)(4x^2 - 9)$",
         "r": "Take out the common bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = x - 5$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(x - 5)(2x - 3)(2x + 3)$",
         "r": "Factor the second bracket, which is a square minus a square.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 2x$, $b = 3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "At $x = 0$ the original gives $45$, and $(-5)(-3)(3) = 45$."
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
         "p": "Both terms contain $2\\pi r$. Taking it out leaves $h$ in one place, ready to find."
        },
        {
         "f": "[[geo auto 300 220 | part 0,0 12.566,0 12.566,3 0,3 | circ 3.77,-2 2 | circ 3.77,5 2 | side 0,0 0,3 h | side 12.566,0 6.912,0 2πr | dot 3.77,-2 | seg 3.77,-2 5.77,-2 | tag 5.77,-2 e r]]",
         "c": "The solid unfolds into two circles and a rectangle."
        },
        {
         "w": "$S = 2\\pi r(r + h)$",
         "r": "Take out $2\\pi r$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 2\\pi r$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$80\\pi = 8\\pi(4 + h)$, so $h = 6$",
         "r": "Substitute $S$ and $r$, divide by $8\\pi$, then subtract $4$.",
         "m": "A1"
        },
        {
         "k": "With $r = 4$ and $h = 6$ the two areas are $32\\pi$ and $48\\pi$, which total $80\\pi$."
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
       "ok": false,
       "y": "Paired terms whose two groups do not end in the same bracket."
      },
      {
       "t": "$x^2(x + 2) + 6(x + 3)$",
       "fb": "$3x + 6 = 3(x + 2)$.",
       "ok": false,
       "y": "Factored $3x + 6$ wrongly. It is $3(x + 2)$."
      },
      {
       "t": "$x(x^2 + 2x + 3) + 6$",
       "fb": "This leaves no repeated bracket.",
       "ok": false,
       "y": "Took $x$ out of three terms and left the $6$ outside, so no bracket repeats."
      }
     ],
     "sol": [
      {
       "p": "Pair the terms so that each pair shares something, and aim for the same bracket twice."
      },
      {
       "f": "[[area x 2 | x² 3 | x³ 2x² ; 3x 6]]",
       "c": "Each row has the common factor x + 2."
      },
      {
       "w": "$(x^3 + 2x^2) + (3x + 6)$",
       "r": "Group the first two terms and the last two."
      },
      {
       "w": "$x^2(x + 2) + 3(x + 2)$",
       "r": "Factor each group.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = x^2$ and then $a = 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Expanding returns $x^3 + 2x^2 + 3x + 6$."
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
       "ok": false,
       "y": "Divided only the first term by $-9$."
      },
      {
       "t": "$-9(n + 2)$",
       "fb": "Both signs change when a negative is taken out.",
       "ok": true
      },
      {
       "t": "$9(n - 2)$",
       "fb": "The first term would be $+9n$.",
       "ok": false,
       "y": "Took out $+9$ and kept the signs that belong to $-9$."
      },
      {
       "t": "$-9(n - 2)$",
       "fb": "This gives $+18$.",
       "ok": false,
       "y": "Kept a minus on the $18$, but $-18 \\div -9$ is positive."
      }
     ],
     "sol": [
      {
       "p": "Taking out a negative number divides every term by it, so every sign inside flips."
      },
      {
       "w": "$-9 \\cdot n + (-9) \\cdot 2$",
       "r": "Write each term as $-9$ times something."
      },
      {
       "w": "$-9(n + 2)$",
       "r": "Take out $-9$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = -9$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $n = 1$ both expressions equal $-27$."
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
       "ok": false,
       "y": "Moved the $4$ into the wrong bracket."
      },
      {
       "t": "$(x - 3)(x - 2)(x + 2)$",
       "fb": "$x^2 - 4$ is a difference of squares.",
       "ok": true
      },
      {
       "t": "$(x - 3)^2(x^2 - 4)$",
       "fb": "The bracket appears once, not squared.",
       "ok": false,
       "y": "Counted the shared bracket twice."
      },
      {
       "t": "$(x - 3)(x^2 - 4)$",
       "fb": "This is correct but not complete.",
       "ok": false,
       "y": "Stopped early, because $x^2 - 4$ still factors."
      }
     ],
     "sol": [
      {
       "p": "The bracket $x - 3$ is common to both terms. After taking it out, look again at what is left."
      },
      {
       "w": "$(x - 3)(x^2 - 4)$",
       "r": "Take out the common bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = x - 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(x - 3)(x - 2)(x + 2)$",
       "r": "Factor the second bracket.",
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
       "k": "Each of $3$, $2$ and $-2$ makes both the question and the answer zero."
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
         "p": "No factor is common to all four terms, so try pairing them."
        },
        {
         "w": "$(x^3 + 5x^2) + (2x + 10)$",
         "r": "Group in pairs.",
         "m": "M1"
        },
        {
         "w": "$x^2(x + 5) + 2(x + 5)$",
         "r": "Take the common factor from each pair.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = x^2$ and then $a = 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(x + 5)(x^2 + 2)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = x + 5$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "f": "[[area x 5 | x² 2 | x³ 5x² ; 2x 10]]",
         "c": ""
        },
        {
         "k": "The constants multiply to $5 \\times 2 = 10$, matching the last term."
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
         "p": "Group in pairs. The second pair starts with a negative, so choose the sign of its factor to make the brackets match."
        },
        {
         "w": "$x^2(x - 5) - 16x + 80$",
         "r": "Factor the first pair.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = x^2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x^2(x - 5) - 16(x - 5)$",
         "r": "Take out $-16$, so that the bracket matches.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = -16$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(x - 5)(x^2 - 16)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$(x - 5)(x - 4)(x + 4)$",
         "r": "Factor the last bracket.",
         "m": "A1",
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
         "k": "The three constants multiply to $(-5)(-4)(4) = 80$."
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
         "p": "The terms are out of order. Standard form makes a useful pairing visible."
        },
        {
         "w": "$6x^3 + 3x^2 - 16x - 8$",
         "r": "Write in standard form first.",
         "m": "M1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           ""
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "w": "$3x^2(2x + 1) - 8(2x + 1)$",
         "r": "Factor each pair.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 3x^2$ and then $a = -8$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(2x + 1)(3x^2 - 8)$",
         "r": "Take out the common bracket. The other bracket does not factor over the rationals.",
         "m": "A1"
        },
        {
         "k": "At $x = 1$ the original is $-15$, and $3 \\times (-5) = -15$."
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
       "ok": false,
       "y": "Cubing the bracket keeps middle terms that do not cancel."
      },
      {
       "t": "$(a - b)(a^2 - ab + b^2)$",
       "fb": "For a difference, the middle sign is positive.",
       "ok": false,
       "y": "The middle sign of the long bracket must be opposite to the sign in the first."
      },
      {
       "t": "$(a - b)(a^2 + ab + b^2)$",
       "fb": "The first sign matches, and the next is opposite.",
       "ok": true
      },
      {
       "t": "$(a + b)(a^2 - ab + b^2)$",
       "fb": "This is $a^3 + b^3$.",
       "ok": false,
       "y": "That product gives a sum of cubes."
      }
     ],
     "sol": [
      {
       "p": "Test the choices by multiplying out. Only one of them lets every middle term cancel."
      },
      {
       "w": "$(a - b)(a^2 + ab + b^2) = a^3 - b^3$",
       "r": "Multiply out and watch the middle terms cancel.",
       "rules": [
        [
         "Difference of cubes",
         "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
         ""
        ]
       ],
       "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
      },
      {
       "k": "With $a = 2$ and $b = 1$, both sides equal $7$."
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
       "ok": false,
       "y": "$9^3$ is $729$, not $27$."
      },
      {
       "t": "$27(x^3) + 2^3$",
       "fb": "The whole first term must be one cube.",
       "ok": false,
       "y": "Only the letter was cubed, so the first term is not written as one cube."
      },
      {
       "t": "$(3x)^3 + 4^3$",
       "fb": "$4^3 = 64$.",
       "ok": false,
       "y": "$4^3$ is $64$, not $8$."
      },
      {
       "t": "$(3x)^3 + 2^3$",
       "fb": "$27x^3 = (3x)^3$ and $8 = 2^3$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Each term has to be something cubed. Ask what, cubed, gives $27x^3$, and what gives $8$."
      },
      {
       "w": "$\\sqrt[3]{27x^3} = 3x$ and $\\sqrt[3]{8} = 2$",
       "r": "Take the cube root of each term.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 3$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "$(3x)^3 + 2^3$",
       "r": "Write both terms as cubes."
      },
      {
       "k": "Cubing again gives $27x^3$ and $8$, so nothing has changed."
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
       "ok": false,
       "y": "For a sum, the middle sign of the long bracket is negative."
      },
      {
       "t": "$(x + 4)(x^2 - 8x + 16)$",
       "fb": "The middle term is $ab$, not $2ab$.",
       "ok": false,
       "y": "Doubled the middle term, as if squaring a binomial."
      },
      {
       "t": "$(x - 4)(x^2 + 4x + 16)$",
       "fb": "This is $x^3 - 64$.",
       "ok": false,
       "y": "That product gives the difference $x^3 - 64$."
      }
     ],
     "sol": [
      {
       "p": "A sum of cubes is not the cube of a sum. Use the sum pattern with the two cube roots."
      },
      {
       "w": "$x^3 + 4^3 = (x + 4)(x^2 - 4x + 16)$",
       "r": "Substitute $x$ and $4$ into the sum pattern.",
       "rules": [
        [
         "Sum of cubes",
         "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
         "$a = x$, $b = 4$"
        ]
       ],
       "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
      },
      {
       "k": "Numbers test it: $x = 1$ gives $5 \\times 13 = 65$, which is $1 + 64$."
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
         "p": "Both terms are perfect cubes and are subtracted, so the difference pattern fits."
        },
        {
         "w": "$m^3 - 6^3$",
         "r": "Write $216$ as a cube.",
         "m": "M1"
        },
        {
         "w": "$(m - 6)(m^2 + 6m + 36)$",
         "r": "Substitute $a = m$ and $b = 6$ into the difference pattern.",
         "m": "M1A1",
         "rules": [
          [
           "Difference of cubes",
           "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
           "$a = m$, $b = 6$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
        },
        {
         "k": "At $m = 0$ both forms are $-216$, and at $m = 6$ both are $0$."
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
         "p": "Find what is being cubed in each term. The coefficient goes inside the cube."
        },
        {
         "w": "$(2x)^3 + 3^3$",
         "r": "Write each term as a cube.",
         "m": "M1"
        },
        {
         "w": "$(2x + 3)\\left((2x)^2 - (2x)(3) + 3^2\\right)$",
         "r": "Substitute into the sum pattern.",
         "m": "M1",
         "rules": [
          [
           "Sum of cubes",
           "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
           "$a = 2x$, $b = 3$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
        },
        {
         "w": "$(2x + 3)(4x^2 - 6x + 9)$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "k": "With $x = 1$ the brackets give $5 \\times 7 = 35 = 8 + 27$."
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
         "p": "The two terms share a number and a letter. Take those out before looking for a pattern."
        },
        {
         "w": "$2x(x^3 - 27)$",
         "r": "Take out the greatest common factor first.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 2x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$2x(x^3 - 3^3)$",
         "r": "Write $27$ as a cube.",
         "m": "M1"
        },
        {
         "w": "$2x(x - 3)(x^2 + 3x + 9)$",
         "r": "Apply the difference pattern.",
         "m": "A1",
         "rules": [
          [
           "Difference of cubes",
           "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
        },
        {
         "k": "The answer vanishes at $x = 3$, and so does $2(81) - 54(3)$."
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
       "ok": false,
       "y": "Then $x^2$ would be a square root, and the result is not a quadratic."
      },
      {
       "t": "$u = x$",
       "fb": "Nothing changes.",
       "ok": false,
       "y": "Changing only the letter leaves the degree at $4$."
      },
      {
       "t": "$u = 9x^2$",
       "fb": "The $9$ is a coefficient of the middle term.",
       "ok": false,
       "y": "The $9$ is a coefficient and stays in front."
      }
     ],
     "sol": [
      {
       "p": "A quadratic has a variable and its square. Which power should the new variable stand for?"
      },
      {
       "w": "$u^2 + 9u + 20$",
       "r": "Let $u$ stand for $x^2$, so that $x^4$ becomes $u^2$.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(x^2)^2 = x^4$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Putting $x^2$ back for $u$ returns $x^4 + 9x^2 + 20$."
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
       "ok": false,
       "y": "A difference of squares does not become a squared bracket."
      },
      {
       "t": "$(x - 2)(x + 2)(x - 3)(x + 3)$",
       "fb": "Both factors are differences of squares.",
       "ok": true
      },
      {
       "t": "$(x - 4)(x - 9)$",
       "fb": "That has degree $2$, not $4$.",
       "ok": false,
       "y": "Halved the powers, which lowers the degree."
      },
      {
       "t": "$(x^2 - 4)(x^2 - 9)$",
       "fb": "Both brackets still factor.",
       "ok": false,
       "y": "Stopped too early, as both brackets still factor."
      }
     ],
     "sol": [
      {
       "p": "After factoring in $x^2$, inspect each bracket again, because it may factor further."
      },
      {
       "w": "$(x^2 - 4)(x^2 - 9)$",
       "r": "Factor with $x^2$ as the variable.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "in $x^2$, with $p = -4$ and $q = -9$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(x - 2)(x + 2)(x - 3)(x + 3)$",
       "r": "Factor each bracket again.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$b = 2$ in one bracket, $b = 3$ in the other"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 2$ the original is $16 - 52 + 36 = 0$, as a factor $x - 2$ requires."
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
       "ok": false,
       "y": "$3$ is not twice $1$."
      },
      {
       "t": "$x^6 - 7x^2 - 8$",
       "fb": "$x^6$ is not the square of $x^2$.",
       "ok": false,
       "y": "$6$ is not twice $2$."
      },
      {
       "t": "$x^4 - 7x^3 - 8$",
       "fb": "$x^4$ is not the square of $x^3$.",
       "ok": false,
       "y": "$4$ is not twice $3$."
      },
      {
       "t": "$x^6 - 7x^3 - 8$",
       "fb": "With $u = x^3$ it is $u^2 - 7u - 8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "In quadratic form the first exponent is exactly twice the middle one."
      },
      {
       "w": "$x^6 = (x^3)^2$",
       "r": "Check that the first power is the square of the middle one.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(x^3)^2 = x^6$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$u^2 - 7u - 8$",
       "r": "Let $u$ stand for $x^3$."
      },
      {
       "k": "Only here are the two exponents in the ratio $2$ to $1$."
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
         "p": "The powers are even, in the ratio $2$ to $1$, so treat $x^2$ as a single variable."
        },
        {
         "w": "$u^2 + 10u + 21$",
         "r": "Let $u$ stand for $x^2$.",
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
         "w": "$(u + 3)(u + 7)$",
         "r": "Find the pair with product $21$ and sum $10$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 3$, $q = 7$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(x^2 + 3)(x^2 + 7)$",
         "r": "Put $x^2$ back.",
         "m": "A1"
        },
        {
         "f": "[[area x² 7 | x² 3 | x⁴ 7x² ; 3x² 21]]",
         "c": ""
        },
        {
         "k": "Trying $1$ gives $4 \\times 8 = 32$, equal to $1 + 10 + 21$."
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
         "p": "Factor it as a quadratic in $x^2$, then check every bracket for a further split."
        },
        {
         "w": "$u^2 - 26u + 25$",
         "r": "Let $u$ stand for $x^2$.",
         "m": "M1"
        },
        {
         "w": "$(u - 1)(u - 25)$",
         "r": "Find the pair $-1$ and $-25$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -1$, $q = -25$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(x^2 - 1)(x^2 - 25)$",
         "r": "Put $x^2$ back.",
         "m": "A1"
        },
        {
         "w": "$(x - 1)(x + 1)(x - 5)(x + 5)$",
         "r": "Factor both brackets.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$b = 1$ in one bracket, $b = 5$ in the other"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "The zero $x = 5$ works in the original: $625 - 650 + 25 = 0$."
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
         "p": "Use $x^3$ as the variable. Each bracket that results is then a cube pattern."
        },
        {
         "w": "$(x^3 - 8)(x^3 + 1)$",
         "r": "Let $u$ stand for $x^3$, and factor $u^2 - 7u - 8$ into $(u - 8)(u + 1)$.",
         "m": "M1A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -8$, $q = 1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(x - 2)(x^2 + 2x + 4)$",
         "r": "Factor $x^3 - 8$ as a difference of cubes.",
         "m": "A1",
         "rules": [
          [
           "Difference of cubes",
           "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
           "$a = x$, $b = 2$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
        },
        {
         "w": "$(x - 2)(x^2 + 2x + 4)(x + 1)(x^2 - x + 1)$",
         "r": "Factor $x^3 + 1$ as a sum of cubes, and join all the factors.",
         "m": "A1",
         "rules": [
          [
           "Sum of cubes",
           "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
           "$a = x$, $b = 1$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
        },
        {
         "k": "The real zeros work: $64 - 56 - 8 = 0$ and $1 + 7 - 8 = 0$."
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
       "ok": false,
       "y": "$12x$ is not a perfect cube."
      },
      {
       "t": "Take the square root of each term",
       "fb": "That is not factoring.",
       "ok": false,
       "y": "Taking square roots of the terms does not factor an expression."
      },
      {
       "t": "Take out $3x$",
       "fb": "Always look for a common factor first.",
       "ok": true
      },
      {
       "t": "Group the terms",
       "fb": "There are only two terms.",
       "ok": false,
       "y": "With only two terms there is nothing to pair."
      }
     ],
     "sol": [
      {
       "p": "Before choosing any pattern, ask what every term shares."
      },
      {
       "w": "$3x(x^2 - 4) = 3x(x - 2)(x + 2)$",
       "r": "Take out the common factor, then factor the bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = 3x$"
        ],
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "The three factors multiply back to $3x^3 - 12x$."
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
       "ok": false,
       "y": "That pattern needs exactly two terms, both squares."
      },
      {
       "t": "Grouping",
       "fb": "Pair the terms to find a repeated bracket.",
       "ok": true
      },
      {
       "t": "Sum of cubes",
       "fb": "That needs two terms.",
       "ok": false,
       "y": "That pattern needs exactly two terms, both cubes."
      },
      {
       "t": "Quadratic form",
       "fb": "That needs three terms.",
       "ok": false,
       "y": "That method needs three terms."
      }
     ],
     "sol": [
      {
       "p": "Count the terms. Each method belongs to a certain number of them."
      },
      {
       "w": "$x^3 + 2x^2 + 3x + 6 = (x^2 + 3)(x + 2)$",
       "r": "Pair the terms of an example and take out the repeated bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, twice"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Multiplying the two brackets gives four products, one for each term."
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
       "ok": false,
       "y": "It is a perfect square."
      },
      {
       "t": "$x^3 + 8$",
       "fb": "This is a sum of cubes.",
       "ok": false,
       "y": "It is a sum of cubes."
      },
      {
       "t": "$x^2 + 9$",
       "fb": "A sum of two squares does not factor.",
       "ok": true
      },
      {
       "t": "$x^2 - 9$",
       "fb": "This is $(x - 3)(x + 3)$.",
       "ok": false,
       "y": "It is a difference of squares."
      }
     ],
     "sol": [
      {
       "p": "Test each one against a pattern, or ask whether it can ever equal zero."
      },
      {
       "w": "$x^2 + 9 = 0$ has no real solution",
       "r": "Notice that $x^2$ is never negative, so the sum is at least $9$.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "no real zero means no real linear factor"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "f": "[[plot -5 5 -3 20 | grid | fn x^2+9 | pt 0,9 se (0, 9) | step 1 5]]",
       "c": "The graph of $y = x^2 + 9$ never reaches the $x$-axis."
      },
      {
       "k": "The other three all break up, for instance $x^2 - 9 = (x - 3)(x + 3)$."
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
         "p": "Every term has an $x$. Once it is out, a trinomial is left."
        },
        {
         "w": "$x(x^2 + 2x - 15)$",
         "r": "Take out $x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$5 \\times (-3) = -15$ and $5 + (-3) = 2$",
         "r": "Find the two numbers for the trinomial.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 5$, $q = -3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x(x + 5)(x - 3)$",
         "r": "Write the factors.",
         "m": "A1"
        },
        {
         "k": "Setting $x = 3$ in the original gives $27 + 18 - 45 = 0$."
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
         "p": "Take out the common factor first. What is left has two terms."
        },
        {
         "w": "$3m^2(m^2 - 64)$",
         "r": "Take out $3m^2$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 3m^2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$m^2 - 8^2$",
         "r": "Write the bracket as a square minus a square.",
         "m": "M1"
        },
        {
         "w": "$3m^2(m - 8)(m + 8)$",
         "r": "Factor the difference.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = m$, $b = 8$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "The answer is $0$ at $m = 8$, and $3(4096) - 192(64) = 0$ too."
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
         "p": "All three terms share a number and a letter. Remove them before looking for the pair."
        },
        {
         "w": "$3y(y^2 - 7y + 10)$",
         "r": "Take out $3y$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = 3y$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-2$ and $-5$ multiply to $10$ and add to $-7$",
         "r": "Choose the pair.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -2$, $q = -5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$3y(y - 2)(y - 5)$",
         "r": "Write the factors.",
         "m": "A1"
        },
        {
         "k": "Testing $y = 1$ gives $12$ for both the question and the answer."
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
         "p": "Take out $x$. The trinomial left has a leading coefficient other than $1$, so split its middle term."
        },
        {
         "w": "$x(3x^2 + 2x - 8)$",
         "r": "Take out $x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x(3x^2 + 6x - 4x - 8)$",
         "r": "Use $ac = -24$, with $6 + (-4) = 2$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 3$, $b = 2$, $c = -8$, so $p = 6$, $q = -4$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$x(3x - 4)(x + 2)$",
         "r": "Group and factor.",
         "m": "A1"
        },
        {
         "k": "Multiplying $(3x - 4)(x + 2)$ gives back $3x^2 + 2x - 8$."
        }
       ],
       "ans": "$x(3x - 4)(x + 2)$"
      }
     ],
     "marks": 6
    },
    {
     "id": "t1-p13-f4",
     "type": "frq",
     "level": "On-level",
     "title": "Squares inside",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor completely $5x^3 - 30x^2 + 45x$.",
       "sol": [
        {
         "p": "Every term shares a factor. Once it is out, look at the first and last terms of what is left: both are squares."
        },
        {
         "w": "$5x(x^2 - 6x + 9)$",
         "r": "Take out $5x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$5x$ divides all three terms"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$5x(x - 3)^2$",
         "r": "Write the trinomial as a square, since $9 = 3^2$ and $6x = 2 \\cdot 3 \\cdot x$.",
         "m": "M1A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "k": "At $x = 1$ the question gives $5 - 30 + 45 = 20$, and $5(1)(-2)^2 = 20$."
        }
       ],
       "ans": "$5x(x - 3)^2$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Factor completely $4a^2 - b^2 + 6a - 3b$.",
       "sol": [
        {
         "p": "Four terms suggest grouping. The first pair has no common factor, but it is a difference of squares."
        },
        {
         "w": "$(4a^2 - b^2) + (6a - 3b)$",
         "r": "Group the terms in pairs.",
         "m": "M1"
        },
        {
         "w": "$(2a - b)(2a + b) + 3(2a - b)$",
         "r": "Factor each pair in its own way.",
         "m": "M1A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$4a^2$ is $(2a)^2$, so the pair is $(2a)^2 - b^2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$(2a - b)(2a + b + 3)$",
         "r": "Take out the bracket that both parts share.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the shared bracket is $2a - b$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "k": "Try $a = 2$, $b = 1$: $16 - 1 + 12 - 3 = 24$, and $(3)(8) = 24$."
        },
        {
         "n": "The $3$ stays inside the second bracket. $(2a - b)(2a + b) + 3$ is not a product."
        }
       ],
       "ans": "$(2a - b)(2a + b + 3)$"
      }
     ],
     "marks": 7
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
         "p": "Nothing is common to all four terms. Group them, and watch for a second pattern inside."
        },
        {
         "w": "$a^3(3a - 5) - 27(3a - 5)$",
         "r": "Group in pairs, taking $-27$ from the second pair.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards in each pair"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(3a - 5)(a^3 - 27)$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$(3a - 5)(a^3 - 3^3)$",
         "r": "Write $27$ as a cube.",
         "m": "M1"
        },
        {
         "w": "$(3a - 5)(a - 3)(a^2 + 3a + 9)$",
         "r": "Apply the cube pattern.",
         "m": "A1",
         "rules": [
          [
           "Difference of cubes",
           "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
           "the second cube is $3^3$"
          ]
         ],
         "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
        },
        {
         "k": "At $a = 3$ the original is $243 - 135 - 243 + 135 = 0$."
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
       "ok": false,
       "y": "The cube root still leaves $x$ on both sides."
      },
      {
       "t": "Divide both sides by $x$",
       "fb": "This loses the solution $x = 0$.",
       "ok": false,
       "y": "Dividing by $x$ assumes $x \\ne 0$ and throws a solution away."
      },
      {
       "t": "Subtract $4x$ from both sides",
       "fb": "One side must be zero.",
       "ok": true
      },
      {
       "t": "Set $x = 4$",
       "fb": "Zero-product needs a zero on one side.",
       "ok": false,
       "y": "Guessed a value from the coefficient, without making one side zero."
      }
     ],
     "sol": [
      {
       "p": "Factoring needs zero on one side. Dividing by $x$ is tempting, so ask what that could lose."
      },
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
       "r": "Factor completely.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 2$"
        ],
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "All three values work: for $x = -2$, both sides of the original equal $-8$."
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
       "ok": false,
       "y": "Nothing forces the first number to be $1$."
      },
      {
       "t": "$a = 0$ and $b = 0$",
       "fb": "One is enough.",
       "ok": false,
       "y": "Both being zero works, but it is not required."
      },
      {
       "t": "$a = 0$ or $b = 0$",
       "fb": "A product is zero only if a factor is zero.",
       "ok": true
      },
      {
       "t": "$a = -b$",
       "fb": "That makes the sum zero.",
       "ok": false,
       "y": "That describes a sum of zero, not a product."
      }
     ],
     "sol": [
      {
       "p": "Think about which pairs of numbers can multiply to give zero."
      },
      {
       "w": "$a = 0$ or $b = 0$",
       "r": "Read what the zero-product property says.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The pair $0$ and $7$ multiplies to $0$, so one zero factor is enough."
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
       "ok": false,
       "y": "Testing $x = 8$ in the equation gives $66$, not $6$."
      },
      {
       "t": "The right side must be $0$",
       "fb": "The property only works with zero.",
       "ok": true
      },
      {
       "t": "The signs of the factors are wrong",
       "fb": "The factors are copied correctly.",
       "ok": false,
       "y": "The factors are copied correctly. The step itself is the problem."
      },
      {
       "t": "Only $x + 3 = 6$ should be used",
       "fb": "Neither is valid.",
       "ok": false,
       "y": "Setting either factor equal to $6$ has the same flaw."
      }
     ],
     "sol": [
      {
       "p": "The zero product property is special to zero. Many pairs of numbers multiply to $6$."
      },
      {
       "f": "[[plot -6 5 -9 9 | fn (x-2)(x+3) | dash 0,6 | pt -4,6 sw x = −4 | pt 3,6 se x = 3]]",
       "c": "The graph meets y = 6 at x = −4 and x = 3."
      },
      {
       "w": "$x^2 + x - 12 = 0$, so $(x + 4)(x - 3) = 0$",
       "r": "Expand, subtract $6$, then factor.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 4$, $q = -3$"
        ],
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Both roots fit the original: $1 \\times 6 = 6$ and $(-6)(-1) = 6$."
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
         "p": "The left side is already a product equal to zero, so do not expand it."
        },
        {
         "w": "$2x = 0$, $x - 5 = 0$ or $x + 7 = 0$",
         "r": "Set each factor equal to zero.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 0, 5, -7$",
         "r": "Solve each equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -9 7 -200 320 | fn 2x(x-5)(x+7) | pt -7,0 nw −7 | pt 0,0 ne 0 | pt 5,0 nw 5]]",
         "c": ""
        },
        {
         "k": "At $x = -7$ the last bracket is $0$, so the whole product vanishes."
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
         "p": "Four terms suggest grouping. Once it is a product, each factor gives solutions."
        },
        {
         "w": "$n^2(n + 3) - 4(n + 3) = 0$",
         "r": "Factor by grouping.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = n^2$ and then $a = -4$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(n + 3)(n^2 - 4) = 0$",
         "r": "Take out the common bracket.",
         "m": "A1"
        },
        {
         "w": "$(n + 3)(n - 2)(n + 2) = 0$",
         "r": "Factor the second bracket.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = n$, $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$n = -3, 2, -2$",
         "r": "Set each factor equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -4 4 -16 10 | fn (x+3)(x+2)(x-2) | pt -3,0 nw −3 | pt -2,0 ne −2 | pt 2,0 nw 2]]",
         "c": ""
        },
        {
         "k": "Substituting $n = 2$: $8 + 12 - 8 - 12 = 0$."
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
         "p": "Move everything to one side first. The powers then show a quadratic in $x^2$."
        },
        {
         "w": "$x^4 - 13x^2 + 36 = 0$",
         "r": "Subtract $13x^2$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$(x^2 - 4)(x^2 - 9) = 0$",
         "r": "Factor with $x^2$ as the variable.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "in $x^2$, with $p = -4$ and $q = -9$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$(x - 2)(x + 2)(x - 3)(x + 3) = 0$",
         "r": "Factor each bracket.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$b = 2$ in one bracket, $b = 3$ in the other"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x = \\pm2, \\pm3$",
         "r": "Set each factor equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -4 4 -10 45 | fn x^4-13x^2+36 | pt -3,0 sw −3 | pt -2,0 ne −2 | pt 2,0 nw 2 | pt 3,0 se 3]]",
         "c": ""
        },
        {
         "k": "For $x = 3$ the original reads $81 + 36 = 117$ on the left and $13 \\times 9 = 117$ on the right."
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
       "ok": false,
       "y": "The value is $0$ at $x = 3$, so the graph does meet the axis."
      },
      {
       "t": "It touches the axis and turns back",
       "fb": "An even power does not change sign.",
       "ok": true
      },
      {
       "t": "It has a vertical asymptote",
       "fb": "A polynomial has none.",
       "ok": false,
       "y": "Asymptotes come from dividing by zero, and nothing is divided here."
      },
      {
       "t": "It crosses the axis",
       "fb": "The factor $(x - 3)^2$ is never negative.",
       "ok": false,
       "y": "Crossing needs an odd power of the factor."
      }
     ],
     "sol": [
      {
       "p": "Look at the power on the factor that is zero at $x = 3$. Does the sign change there?"
      },
      {
       "f": "[[plot -2 5 -5 11 | fn (x-3)^2(x+1) | pt 3,0 s 3 | pt -1,0 nw −1]]",
       "c": ""
      },
      {
       "w": "$(x - 3)^2 \\ge 0$",
       "r": "Use that a square is never negative, so the sign is the same on both sides of $3$.",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "$x - 3$ is squared"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "k": "The values on each side, $y(2) = 3$ and $y(4) = 5$, are both positive."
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
       "ok": false,
       "y": "With no real root there is nothing to repeat."
      },
      {
       "t": "$x^2 - 9 = 0$",
       "fb": "Roots $3$ and $-3$ are different.",
       "ok": false,
       "y": "The two roots are different, one positive and one negative."
      },
      {
       "t": "$x^2 - 6x + 8 = 0$",
       "fb": "Roots $2$ and $4$.",
       "ok": false,
       "y": "The two roots are different numbers."
      },
      {
       "t": "$x^2 - 6x + 9 = 0$",
       "fb": "It is $(x - 3)^2 = 0$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A repeated root comes from the same factor twice. Factor each, or look at its discriminant."
      },
      {
       "f": "[[plot -1 7 -2 10 | fn x^2-6x+9 | pt 3,0 s 3]]",
       "c": "At a repeated root the graph touches the x-axis."
      },
      {
       "w": "$x^2 - 6x + 9 = (x - 3)^2$",
       "r": "Factor the quadratic: the same bracket appears twice.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = -3$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$(-6)^2 - 4(1)(9) = 0$",
       "r": "Confirm that the discriminant is zero.",
       "rules": [
        [
         "Discriminant",
         "$b^2 - 4ac = 0$ gives one repeated root",
         "$a = 1$, $b = -6$, $c = 9$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts $\\sqrt{b^2 - 4ac}$. If that is $0$, both roots are the same."
      },
      {
       "k": "Its only solution is $3$, counted twice, where the parabola just touches the axis."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p15-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "The graph of a polynomial touches the $x$-axis at $x = -2$. Which factor must the polynomial contain?",
     "opts": [
      {
       "t": "$(x + 2)^2$",
       "fb": "Touching needs an even power.",
       "ok": true
      },
      {
       "t": "$x + 2$",
       "fb": "A single factor makes the graph cross.",
       "ok": false,
       "y": "With power $1$ the sign changes and the graph crosses."
      },
      {
       "t": "$(x - 2)^2$",
       "fb": "This touches at $x = 2$.",
       "ok": false,
       "y": "The sign inside is reversed, so that factor is zero at $2$."
      },
      {
       "t": "$x^2 + 4$",
       "fb": "This has no real zero.",
       "ok": false,
       "y": "A sum of squares is never $0$."
      }
     ],
     "sol": [
      {
       "p": "Touching says something about the power of the factor, and the point says which factor."
      },
      {
       "f": "[[plot -5 3 -3 10 | fn (x+2)^2 | pt -2,0 s −2]]",
       "c": "The simplest example, y = (x + 2)²."
      },
      {
       "w": "$x = -2$ gives the factor $x + 2$",
       "r": "Turn the zero into a factor, then give it an even power.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r = -2$"
        ],
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "touching needs an even power"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there.\nAn even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "k": "The square is $0$ at $x = -2$ and positive on both sides."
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
         "p": "Each factor gives a root. The exponent on the factor tells how many times."
        },
        {
         "w": "$x = -4$ and $x = 1$",
         "r": "Set each factor equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 1$ is repeated (twice)",
         "r": "Notice that its factor is squared.",
         "m": "A1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "$x - 1$ has exponent $2$"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "k": "Counting repeats gives $3$ roots, which matches the degree."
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
         "p": "Use the exponent at each root: odd means cross, even means touch."
        },
        {
         "w": "Crosses the axis at $x = -4$",
         "r": "Read the power on $x + 4$, which is $1$.",
         "m": "A1"
        },
        {
         "w": "Touches and turns at $x = 1$",
         "r": "Read the power on $x - 1$, which is $2$.",
         "m": "A1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "even at $1$, odd at $-4$"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "f": "[[plot -6 4 -10 22 | fn (x+4)(x-1)^2 | pt -4,0 nw −4 | pt 1,0 s 1]]",
         "c": ""
        },
        {
         "k": "$f(0) = 4$ and $f(2) = 6$ are both positive, so there is no crossing at $1$."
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
         "p": "Every term has an $x$. Take it out and see what kind of trinomial is left."
        },
        {
         "w": "$x(x^2 - 6x + 9) = 0$",
         "r": "Take out $x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "read backwards, with $a = x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x(x - 3)^2 = 0$",
         "r": "Factor the perfect square.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = -3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x = 0$ or $x = 3$ (repeated)",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $x = 3$: $27 - 54 + 27 = 0$."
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
         "p": "The roots from (a) and the leading term fix the shape. One extra point shows how high the bump is."
        },
        {
         "w": "Crosses at $0$, touches at $3$, rises to the right",
         "r": "Use the roots and the leading term $x^3$.",
         "m": "M1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "$x$ appears once, $x - 3$ twice"
          ],
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$, coefficient $1$"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$.\nAn even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "[[plot -2 6 -4 8 | fn x(x-3)^2 | grid | pt 0,0 se | pt 3,0 s 3 | pt 1,4 n (1, 4)]]",
         "r": "Draw a smooth curve through $(1, 4)$.",
         "m": "A1"
        },
        {
         "k": "The plotted point fits the equation: $1 - 6 + 9 = 4$."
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
         "p": "The shape at each intercept gives the factors and their powers. The third point fixes the stretch."
        },
        {
         "w": "$y = a(x + 1)(x - 2)^2$",
         "r": "Let $a$ be the leading coefficient, and square the factor for the touching root.",
         "m": "M1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "the graph touches at $2$, so that factor is squared"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "w": "$8 = a(1)(4)$",
         "r": "Substitute $(0, 8)$.",
         "m": "M1"
        },
        {
         "w": "$y = 2(x + 1)(x - 2)^2$",
         "r": "Divide by $4$ to get $a = 2$, then write it back in.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 5 -6 12 | fn 2(x+1)(x-2)^2 | grid | pt -1,0 nw −1 | pt 2,0 s 2 | pt 0,8 ne (0, 8), so a = 2]]",
         "c": ""
        },
        {
         "k": "At $x = 1$ the equation gives $4$, above the axis, as the graph does."
        }
       ],
       "ans": "$y = 2(x + 1)(x - 2)^2$"
      }
     ],
     "marks": 3
    },
    {
     "id": "t1-p15-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A triple root",
     "stem": "$f(x) = \\dfrac14(x - 1)^3(x + 3)$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "State the roots of $f(x) = 0$, and describe how the graph meets the $x$-axis at each one.",
       "sol": [
        {
         "p": "The exponents tell the story. A cubed bracket is an odd power, so ask whether the sign changes there."
        },
        {
         "w": "$x = -3$ (once) and $x = 1$ (three times)",
         "r": "Set each bracket equal to zero and read its exponent.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           ""
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "At $x = -3$ the graph crosses in a nearly straight line",
         "r": "Read the exponent $1$ on $x + 3$.",
         "m": "A1"
        },
        {
         "w": "At $x = 1$ the graph flattens out and crosses",
         "r": "Read the exponent $3$, which is odd. Close to $1$ the cube is tiny, so the curve lies almost flat.",
         "m": "A1",
         "rules": [
          [
           "Repeated factor",
           "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
           "exponents $1$ and $3$, both odd"
          ]
         ],
         "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
        },
        {
         "k": "The sign changes at both roots: $f(0) < 0$ but $f(-4) > 0$ and $f(2) > 0$."
        }
       ],
       "ans": "Crosses at $-3$; flattens and crosses at $1$ (triple root)"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Sketch $y = f(x)$, labeling the roots and the $y$-intercept.\n\n[[plot -5 4 -8 10 | grid]]",
       "sol": [
        {
         "p": "Find where the curve crosses the $y$-axis and which way its two ends go. Then join the roots with the right shape at each."
        },
        {
         "w": "$f(0) = \\dfrac14(-1)^3(3) = -\\dfrac34$",
         "r": "Substitute $x = 0$.",
         "m": "M1"
        },
        {
         "w": "Both ends go up",
         "r": "Multiply the leading terms: $\\dfrac14 \\cdot x^3 \\cdot x = \\dfrac14x^4$.",
         "m": "A1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $4$, coefficient $\\dfrac14$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "w": "[[plot -5 4 -8 10 | fn (x-1)^3(x+3)/4 | grid | pt -3,0 sw −3 | pt 1,0 n 1 | pt 0,-0.75 se (0, −¾)]]",
         "r": "Go down through $-3$, turn, then flatten out at $1$ before going up.",
         "m": "A1"
        },
        {
         "k": "Between the roots the curve must be below the axis, and $f(-2) = \\dfrac14(-27)(1) = -6.75$ is."
        }
       ],
       "ans": "Crosses at $-3$, flat crossing at $1$, $y$-intercept $-\\dfrac34$, both ends up"
      }
     ],
     "marks": 6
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
       "ok": false,
       "y": "That finds where $x = 0$, not where the output is $0$."
      },
      {
       "t": "G-Solv, then ROOT",
       "fb": "ROOT gives the $x$-intercepts one at a time.",
       "ok": true
      },
      {
       "t": "V-Window",
       "fb": "This only changes the viewing window.",
       "ok": false,
       "y": "The window only changes what is visible."
      },
      {
       "t": "G-Solv, then MAX",
       "fb": "That finds a highest point.",
       "ok": false,
       "y": "That finds a highest point, which need not be on the axis."
      }
     ],
     "sol": [
      {
       "p": "A zero is where the graph meets the $x$-axis. Think which command is named for that."
      },
      {
       "w": "Graph mode, draw, SHIFT F5 (G-Solv), F1 (ROOT)",
       "r": "Follow the keys, and press the right arrow to move to the next root."
      },
      {
       "k": "Each value it returns should make the function $0$ when substituted."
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
       "ok": false,
       "y": "Those zeros solve $x^3 = 0$ only."
      },
      {
       "t": "Find the maximum of $y = x^3$",
       "fb": "A maximum does not solve the equation.",
       "ok": false,
       "y": "A highest point has nothing to do with the two sides being equal."
      },
      {
       "t": "Graph both sides and read the $y$-coordinates",
       "fb": "The solutions are $x$-values.",
       "ok": false,
       "y": "The equation asks for inputs, which are the $x$-coordinates."
      },
      {
       "t": "Graph both sides and find the $x$-coordinates of the intersections",
       "fb": "Intersections are where both sides are equal.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "An equation asks when two sides are equal. Each side can be drawn as its own graph."
      },
      {
       "f": "[[plot -3 3 -5 7 | fn x^3 | dash 2,1 | pt -1,-1 nw | pt -0.618,-0.236 nw | pt 1.618,4.236 w]]",
       "c": "The x-coordinates of the three marked points are the solutions."
      },
      {
       "w": "$y_1 = x^3$, $y_2 = 2x + 1$",
       "r": "Graph each side, then use G-Solv INTSECT.",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         ""
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "k": "At $x = -1$ both sides equal $-1$, so that crossing is a solution."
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
       "ok": false,
       "y": "The angle setting matters only for trigonometry."
      },
      {
       "t": "The number of decimal places",
       "fb": "This does not hide roots.",
       "ok": false,
       "y": "Rounding changes digits, not how many roots are in view."
      },
      {
       "t": "That a cubic can only have one root",
       "fb": "A cubic can have up to three.",
       "ok": false,
       "y": "A cubic has at least one real zero, but it can have three."
      }
     ],
     "sol": [
      {
       "p": "A screen shows only part of a graph. Ask what could lie outside it."
      },
      {
       "f": "[[plot -4 12 -30 20 | fn 0.2*(x+1)*(x-5)*(x-9)*1 | poly -3,-10 3,-10 3,10 -3,10 | dots -1,0 5,0 9,0 | step 2 10]]",
       "c": "The box is a small window. Two more roots are outside it."
      },
      {
       "w": "Zoom out or widen $x_{\\min}$ and $x_{\\max}$",
       "r": "Change the viewing window and look again.",
       "rules": [
        [
         "Zeros and turns",
         "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
         "a cubic has at most $3$ zeros"
        ],
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "it tells where the ends should go"
        ]
       ],
       "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them.\nAn even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "If the ends on screen do not go the way the leading term predicts, more is happening out of view."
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
         "p": "The equation already equals zero, so the solutions are the zeros of the graph. Expect up to three."
        },
        {
         "w": "$y = x^3 - 4x^2 + x + 2$",
         "r": "Enter the function and draw it.",
         "m": "M1",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           "degree $3$, so up to $3$ zeros"
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "w": "G-Solv ROOT: $x = -0.562 \\ldots$, $x = 1$, $x = 3.561 \\ldots$",
         "r": "Read all three roots.",
         "m": "A1A1"
        },
        {
         "f": "[[plot -2 5 -7 6 | fn x^3-4x^2+x+2 | pt -0.562,0 nw −0.562 | pt 1,0 ne 1.00 | pt 3.562,0 se 3.56]]",
         "c": ""
        },
        {
         "k": "By hand, $1 - 4 + 1 + 2 = 0$ confirms the middle root."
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
         "p": "Graph the two sides as they stand, and read where they meet."
        },
        {
         "w": "$y_1 = x^4 - 2x$ and $y_2 = 3x^2$",
         "r": "Graph each side.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "G-Solv INTSECT: $x = -1, 0, 2$",
         "r": "Read the $x$-coordinate of each intersection.",
         "m": "A1A1"
        },
        {
         "f": "[[plot -3 4 -4 18 | fn x^4-2x | fd 3x^2 | pt -1,3 w (−1, 3) | pt 0,0 s | pt 2,12 e (2, 12)]]",
         "c": ""
        },
        {
         "k": "At $x = -1$ the left side is $1 + 2$ and the right side is $3$."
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
         "p": "A solution makes both sides equal, so work out each side separately."
        },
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
     "id": "t1-p16-f4",
     "type": "frq",
     "level": "On-level",
     "title": "Highest and lowest points nearby",
     "stem": "$f(x) = x^3 - 2x^2 - 5x + 4$",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use a calculator to find the coordinates of the relative maximum and the relative minimum, to $3$ significant figures.",
       "sol": [
        {
         "p": "A cubic with a positive leading coefficient rises, falls and rises again. The first turn is the maximum and the second is the minimum."
        },
        {
         "w": "Graph $y = x^3 - 2x^2 - 5x + 4$",
         "r": "Enter the function and choose a window that shows both turns.",
         "m": "M1",
         "rules": [
          [
           "Zeros and turns",
           "degree $n$ allows at most $n$ zeros and $n - 1$ turning points",
           "degree $3$, so at most $2$ turning points"
          ]
         ],
         "y": "Each zero uses up one factor of $x$, and a polynomial of degree $n$ has room for only $n$ of them."
        },
        {
         "w": "Relative maximum $(-0.786, 6.21)$",
         "r": "Press G-Solv, then MAX, and read $(-0.7862\\ldots, 6.2088\\ldots)$.",
         "m": "A1"
        },
        {
         "w": "Relative minimum $(2.12, -6.06)$",
         "r": "Press G-Solv, then MIN, and read $(2.1196\\ldots, -6.0606\\ldots)$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 5 -9 10 | fn x^3-2x^2-5x+4 | pt -0.786,6.209 n (−0.786, 6.21) | pt 2.12,-6.061 s (2.12, −6.06) | step 1 2]]",
         "c": ""
        },
        {
         "k": "Nearby integer inputs agree: $f(-1) = 6$ is just under the maximum and $f(2) = -6$ is just above the minimum."
        },
        {
         "n": "Coordinates means both numbers. The $x$-value on its own does not earn the mark."
        }
       ],
       "ans": "Maximum $(-0.786, 6.21)$, minimum $(2.12, -6.06)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "State the interval where $f$ is decreasing, and explain why neither point is the highest or lowest point of the whole graph.",
       "sol": [
        {
         "p": "The graph falls between its two turns. For the second part, follow both ends of the curve."
        },
        {
         "w": "Decreasing for $-0.786 < x < 2.12$",
         "r": "Give the $x$-values between the maximum and the minimum.",
         "m": "A1",
         "rules": [
          [
           "Increasing and decreasing",
           "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
           ""
          ]
         ],
         "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
        },
        {
         "w": "The left end goes down forever and the right end goes up forever",
         "r": "Compare the two points with the ends of the graph.",
         "m": "R1",
         "rules": [
          [
           "End behavior",
           "even degree: both ends go the same way. Odd degree: opposite ways",
           "degree $3$, coefficient $1$"
          ]
         ],
         "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
        },
        {
         "k": "$f(5) = 54$ is far above $6.21$, and $f(-4) = -72$ is far below $-6.06$."
        }
       ],
       "ans": "$-0.786 < x < 2.12$; the ends of the graph go beyond both points"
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
         "p": "This cubic equation has no easy factors. Graph both sides and keep only answers in the allowed range."
        },
        {
         "w": "$y_1 = x(30 - 2x)(20 - 2x)$ and $y_2 = 800$",
         "r": "Graph both in the window $0 \\le x \\le 10$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "G-Solv INTSECT: $x = 1.87 \\ldots$ and $x = 6.36 \\ldots$",
         "r": "Read both intersections.",
         "m": "A1A1"
        },
        {
         "f": "[[plot 0 12 0 1300 | fn x(30-2x)(20-2x) ; 0 10 | ha 800 | pt 1.875,800 nw 1.88 | pt 6.361,800 ne 6.36 | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        },
        {
         "k": "At $x = 1.875$ the sides are $1.875$, $26.25$ and $16.25$, whose product is very close to $800$."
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
         "p": "The largest volume is the highest point of the graph of $V$ over the allowed values of $x$."
        },
        {
         "w": "G-Solv MAX on $y_1$",
         "r": "Find the highest point for $0 < x < 10$.",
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
        },
        {
         "k": "Nearby cuts give less: $V(3) = 1008$ and $V(5) = 1000$."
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
       "ok": false,
       "y": "This has two roots, $2$ and $-2$."
      },
      {
       "t": "$4x$",
       "fb": "This has root $0$.",
       "ok": false,
       "y": "That factor is zero at $0$."
      },
      {
       "t": "$x - 4$",
       "fb": "This has root $4$.",
       "ok": false,
       "y": "That factor is zero at $+4$."
      }
     ],
     "sol": [
      {
       "p": "A factor belongs to a root when it equals zero there."
      },
      {
       "w": "$x - (-4) = x + 4$",
       "r": "Subtract the root from $x$.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "$r = -4$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "k": "Put $-4$ into the factor and you get $0$."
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
       "ok": false,
       "y": "The reciprocal does not clear the square root from the coefficients."
      },
      {
       "t": "$11$",
       "fb": "Squaring is not required.",
       "ok": false,
       "y": "Squaring the root gives $11$, but $11$ need not be a root."
      },
      {
       "t": "None",
       "fb": "Then the coefficients would be irrational.",
       "ok": false,
       "y": "A single factor would leave an irrational coefficient."
      },
      {
       "t": "$-\\sqrt{11}$",
       "fb": "Irrational square roots come in conjugate pairs.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Rational coefficients mean the square root has to disappear when the factors are multiplied."
      },
      {
       "f": "[[plot -5 5 -13 8 | grid | fn x^2-11 | pt -3.317,0 nw −√11 | pt 3.317,0 ne √11 | step 1 2]]",
       "c": "The graph of $y = x^2 - 11$ is symmetric, so the roots come in a pair."
      },
      {
       "w": "$(x - \\sqrt{11})(x + \\sqrt{11}) = x^2 - 11$",
       "r": "Multiply the two factors and see that no root remains.",
       "rules": [
        [
         "Surd pairs",
         "with rational coefficients, a zero $\\sqrt{k}$ brings the zero $-\\sqrt{k}$",
         "$k = 11$"
        ],
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = \\sqrt{11}$"
        ]
       ],
       "y": "$(x - \\sqrt{k})(x + \\sqrt{k}) = x^2 - k$ has no roots in it, while a single factor would leave one behind.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "The result has only whole-number coefficients."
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
       "ok": false,
       "y": "Left out the number in front, so the value at $0$ is only $5$."
      },
      {
       "t": "$2(x - 1)(x - 5)$",
       "fb": "$2(-1)(-5) = 10$.",
       "ok": true
      },
      {
       "t": "$2(x + 1)(x + 5)$",
       "fb": "The roots would be $-1$ and $-5$.",
       "ok": false,
       "y": "Put the signs of the roots straight into the factors."
      },
      {
       "t": "$10(x - 1)(x - 5)$",
       "fb": "This gives $f(0) = 50$.",
       "ok": false,
       "y": "Used $10$ itself as the number in front, giving $50$ at $0$."
      }
     ],
     "sol": [
      {
       "p": "The roots give the factors, but any multiple of them has the same roots. The extra point fixes the multiple."
      },
      {
       "f": "[[plot -1 7 -10 14 | fn 2(x-1)(x-5) | pt 1,0 ne 1 | pt 5,0 nw 5 | pt 0,10 e (0, 10), where a = 2]]",
       "c": ""
      },
      {
       "w": "$f(x) = a(x - 1)(x - 5)$ and $5a = 10$",
       "r": "Let $a$ be the leading coefficient, and use $f(0) = 10$.",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "zeros $1$ and $5$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$f(x) = 2(x - 1)(x - 5)$",
       "r": "Divide $10$ by $5$, then write the value back in."
      },
      {
       "k": "At $x = 0$: $2(-1)(-5) = 10$, as required."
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
         "p": "One factor per zero. With leading coefficient $1$, nothing is needed in front."
        },
        {
         "w": "$f(x) = (x + 3)(x - 2)(x - 4)$",
         "r": "Call the polynomial $f$, and write one factor for each zero.",
         "m": "A1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           ""
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$(x + 3)(x^2 - 6x + 8)$",
         "r": "Multiply two of the factors first.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$f(x) = x^3 - 3x^2 - 10x + 24$",
         "r": "Expand and collect terms.",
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
         "f": "[[plot -5 6 -20 40 | fn (x+3)(x-2)(x-4) | pt -3,0 nw −3 | pt 2,0 ne 2 | pt 4,0 se 4 | yl f(x)]]",
         "c": ""
        },
        {
         "k": "Testing $x = 2$ in the expanded form: $8 - 12 - 20 + 24 = 0$."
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
         "p": "The coefficients must be rational, so a square root cannot be a zero on its own."
        },
        {
         "w": "$-\\sqrt3$ is also a zero",
         "r": "Add the partner of the square root.",
         "m": "M1",
         "rules": [
          [
           "Surd pairs",
           "with rational coefficients, a zero $\\sqrt{k}$ brings the zero $-\\sqrt{k}$",
           "$k = 3$"
          ]
         ],
         "y": "$(x - \\sqrt{k})(x + \\sqrt{k}) = x^2 - k$ has no roots in it, while a single factor would leave one behind."
        },
        {
         "w": "$(x - 5)(x^2 - 3)$",
         "r": "Multiply the two square root factors into one bracket.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = \\sqrt3$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x^3 - 5x^2 - 3x + 15$",
         "r": "Multiply out the two brackets.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "f": "[[plot -4 7 -40 30 | fn x^3-5*x^2-3*x+15 | pt -1.732,0 nw −√3 | pt 1.732,0 ne √3 | pt 5,0 nw 5 | step 1 10]]",
         "c": "The graph crosses at the three roots."
        },
        {
         "k": "The zero $5$ checks out: $125 - 125 - 15 + 15 = 0$."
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
         "p": "The zeros give everything except the stretch. Keep it unknown and use the point."
        },
        {
         "w": "$f(x) = a(x + 1)(x - 2)(x - 4)$",
         "r": "Call the cubic $f$, and let $a$ be its unknown leading coefficient.",
         "m": "M1",
         "rules": [
          [
           "Factor theorem",
           "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
           "zeros $-1$, $2$ and $4$"
          ]
         ],
         "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
        },
        {
         "w": "$-12 = a(2)(-1)(-3)$",
         "r": "Substitute $(1, -12)$.",
         "m": "M1"
        },
        {
         "w": "$f(x) = -2(x + 1)(x - 2)(x - 4)$",
         "r": "Use $6a = -12$, so $a = -2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 6 -20 12 | fn -2(x+1)(x-2)(x-4) | grid | pt -1,0 ne −1 | pt 2,0 nw 2 | pt 4,0 ne 4 | pt 1,-12 e (1, −12), with a = −2 | yl f(x)]]",
         "c": ""
        },
        {
         "k": "A negative stretch makes the right end fall, and $f(5) = -36$ does."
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
   "n": 19,
   "title": "Model a context and find a maximum",
   "skills": "1.19",
   "topic": "Modeling",
   "uses": [
    7,
    16
   ],
   "goal": "Write a polynomial model from a description, then use a GDC to find its greatest value.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "t1-p19-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "A box has a square base of side $x$ cm and height $h$ cm, where $4x + h = 84$. Which gives its volume $V$ in terms of $x$?\n\n[[solid box 4 4 7 | w x | d x | h h]]",
     "opts": [
      {
       "t": "$V = x^2(84 + 4x)$",
       "fb": "Check the sign.",
       "ok": false,
       "y": "Moving $4x$ across the equals sign changes its sign."
      },
      {
       "t": "$V = x^2(84 - 4x)$",
       "fb": "The base area is $x^2$ and the height is $84 - 4x$.",
       "ok": true
      },
      {
       "t": "$V = 4x(84 - 4x)$",
       "fb": "The base area is not the perimeter.",
       "ok": false,
       "y": "$4x$ is the distance around the base. Volume needs its area, $x^2$."
      },
      {
       "t": "$V = x^2(84 - x)$",
       "fb": "The height uses all of $4x$.",
       "ok": false,
       "y": "Took away only one $x$. From $4x + h = 84$, the height is $84 - 4x$."
      }
     ],
     "sol": [
      {
       "p": "Volume needs the base area and the height. The equation links the height to $x$, so use it to remove $h$."
      },
      {
       "w": "$h = 84 - 4x$",
       "r": "Make $h$ the subject."
      },
      {
       "w": "$V = x^2 h = x^2(84 - 4x)$",
       "r": "Put the height into the volume formula.",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length $x$, width $x$, height $84 - 4x$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "k": "At $x = 10$ the height is $44$, and $4(10) + 44 = 84$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p19-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "A cylinder has radius $r$ cm and height $h$ cm with $r + h = 12$, so its volume is $V(r) = \\pi r^2(12 - r)$. Which values of $r$ make sense?\n\n[[solid cyl 4 6 | r r | h h]]",
     "opts": [
      {
       "t": "$r < 12$",
       "fb": "Think about the radius too.",
       "ok": false,
       "y": "A radius cannot be zero or negative."
      },
      {
       "t": "$0 < r < 6$",
       "fb": "The height stays positive beyond $6$.",
       "ok": false,
       "y": "Halved the total. Nothing says the radius must be less than the height."
      },
      {
       "t": "$r > 0$",
       "fb": "Think about the height too.",
       "ok": false,
       "y": "Above $12$ the height $12 - r$ is negative."
      },
      {
       "t": "$0 < r < 12$",
       "fb": "The radius and the height are both positive.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Every length in the model must be positive, so test both the radius and the height."
      },
      {
       "w": "$r > 0$ and $12 - r > 0$",
       "r": "Require each length to be positive."
      },
      {
       "w": "$0 < r < 12$",
       "r": "Put the two conditions together.",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "both must be true"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "f": "[[nl -2 14 2 | (0,12)]]",
       "c": "Both ends are open, because a radius or height of $0$ gives no cylinder."
      },
      {
       "k": "At $r = 11$ the height is $1$, a thin but real cylinder. At $r = 13$ it would be $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p19-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "An open tray holds $V(x) = x^2(9 - x)$ cm$^3$, where $0 < x < 9$. G-Solv MAX shows $X = 6$ and $Y = 108$. What is the greatest volume?\n\n[[plot -1 10 -15 135 | fn x^2(9-x) ; 0 9 | pt 6,108 n (6, 108) | step 3 30]]",
     "opts": [
      {
       "t": "$9$ cm$^3$",
       "fb": "That is the end of the domain.",
       "ok": false,
       "y": "At $x = 9$ the volume is $0$."
      },
      {
       "t": "$6$ cm$^3$",
       "fb": "That is the input.",
       "ok": false,
       "y": "$6$ is the value of $x$ where the maximum happens, not the volume."
      },
      {
       "t": "$108$ cm$^3$",
       "fb": "$Y$ is the value of $V$.",
       "ok": true
      },
      {
       "t": "$648$ cm$^3$",
       "fb": "Nothing needs multiplying.",
       "ok": false,
       "y": "Multiplied the two readings. $Y$ is already the volume."
      }
     ],
     "sol": [
      {
       "p": "The calculator gives two numbers. Ask which one the model calls $V$."
      },
      {
       "w": "$X = 6$ is the value of $x$, and $Y = 108$ is $V(6)$",
       "r": "Match each reading to the model."
      },
      {
       "w": "$108$ cm$^3$",
       "r": "Answer with the volume and its unit.",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "the highest point on $0 < x < 9$"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "k": "Substituting: $6^2(9 - 6) = 36 \\times 3 = 108$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p19-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A cylinder with $r + h = 12$ cm has volume $V(r) = \\pi r^2(12 - r)$. The volume is greatest when $r = 8$. What are the dimensions of the largest cylinder?\n\n[[solid cyl 4 6 | r r | h h]]",
     "opts": [
      {
       "t": "Radius $8$ cm, height $12$ cm",
       "fb": "$12$ is the total.",
       "ok": false,
       "y": "$12$ is the sum of the radius and the height."
      },
      {
       "t": "Radius $8$ cm, height $8$ cm",
       "fb": "The two must add to $12$.",
       "ok": false,
       "y": "These add to $16$, so they break the condition."
      },
      {
       "t": "Radius $4$ cm, height $8$ cm",
       "fb": "Check which letter is $8$.",
       "ok": false,
       "y": "Swapped the two. The model's input is the radius."
      },
      {
       "t": "Radius $8$ cm, height $4$ cm",
       "fb": "The height is $12 - 8$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The model gives one length. The condition that built the model gives the other."
      },
      {
       "f": "[[plot -1 13 -80 950 | fn 3.1416*x^2*(12-x) ; 0 12 | guide 8,0 8,804 | pt 8,804 n r = 8 | step 4 200 | xl r (cm) | yl V (cm³)]]",
       "c": "The top of the graph gives $r$. The height still has to be found."
      },
      {
       "w": "$h = 12 - r = 12 - 8 = 4$",
       "r": "Put the radius back into the condition."
      },
      {
       "k": "Nearby radii give less: $V(7) = 245\\pi$, $V(8) = 256\\pi$ and $V(9) = 243\\pi$."
      }
     ],
     "marks": 1
    },
    {
     "id": "t1-p19-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A parcel",
     "stem": "A parcel has two square ends of side $x$ cm and a length of $y$ cm. Its length plus the distance around one end is $150$ cm, so $y + 4x = 150$.\n\n[[solid box 8 3 3 | w y | d x | h x]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that the volume is $V = 150x^2 - 4x^3$.",
       "sol": [
        {
         "p": "The volume uses both $x$ and $y$. The condition lets $y$ be written with $x$."
        },
        {
         "w": "$y = 150 - 4x$",
         "r": "Make $y$ the subject.",
         "m": "M1"
        },
        {
         "w": "$V = x^2 y = x^2(150 - 4x)$",
         "r": "Multiply the area of an end by the length.",
         "m": "A1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "length $y$, width $x$, height $x$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$V = 150x^2 - 4x^3$",
         "r": "Expand the bracket.",
         "m": "AG",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           ""
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "At $x = 10$: $y = 110$, so $V = 100 \\times 110 = 11000$, and $15000 - 4000 = 11000$."
        }
       ],
       "ans": "$V = 150x^2 - 4x^3$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the possible values of $x$.",
       "sol": [
        {
         "p": "Both lengths must be positive."
        },
        {
         "w": "$0 < x < 37.5$",
         "r": "Require $x > 0$ and $150 - 4x > 0$.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "both must be true"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "At $x = 37.5$ the length is $0$, so the parcel has no volume."
        }
       ],
       "ans": "$0 < x < 37.5$"
      },
      {
       "label": "c",
       "marks": 2,
       "text": "Find the greatest volume and the dimensions that give it.",
       "sol": [
        {
         "p": "The greatest volume is the highest point of the graph of $V$ on the values in part (b)."
        },
        {
         "w": "G-Solv MAX on $y = 150x^2 - 4x^3$: $x = 25$",
         "r": "Graph from $0$ to $37.5$ and find the highest point.",
         "m": "M1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "the highest point on $0 < x < 37.5$"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "w": "$V = 31\\,250$ cm$^3$, with sides $25$ cm, $25$ cm and length $50$ cm",
         "r": "Read $V$, then use $y = 150 - 4(25)$.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 42 0 36000 | fn 150x^2-4x^3 ; 0 37.5 | pt 25,31250 n (25, 31250) | step 10 10000 | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        },
        {
         "k": "Nearby sides give less: $V(24) = 31104$ and $V(26) = 31096$."
        }
       ],
       "ans": "$31\\,250$ cm$^3$; $25$ by $25$ by $50$ cm"
      }
     ],
     "marks": 5
    },
    {
     "id": "t1-p19-f2",
     "type": "frq",
     "level": "On-level",
     "title": "An open box",
     "stem": "A box with a square base and no lid is made from $300$ cm$^2$ of card. Its base has side $x$ cm and its height is $h$ cm.\n\n[[solid box 5 5 3 | w x | d x | h h]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Express $h$ in terms of $x$.",
       "sol": [
        {
         "p": "The card is the base and four sides, so their areas add to $300$."
        },
        {
         "w": "$x^2 + 4xh = 300$",
         "r": "Add the area of the base and the four sides.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "the base is $x$ by $x$, and each side is $x$ by $h$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$h = \\dfrac{300 - x^2}{4x}$",
         "r": "Subtract $x^2$, then divide by $4x$.",
         "m": "A1"
        },
        {
         "k": "With $x = 10$ this gives $h = 5$, and $100 + 4(10)(5) = 300$."
        }
       ],
       "ans": "$h = \\dfrac{300 - x^2}{4x}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write the volume $V$ as a polynomial in $x$, and state the possible values of $x$.",
       "sol": [
        {
         "p": "Substitute the height from part (a), and one $x$ cancels to leave a polynomial."
        },
        {
         "w": "$V = x^2 \\cdot \\dfrac{300 - x^2}{4x} = 75x - \\dfrac{x^3}{4}$",
         "r": "Put $h$ into $V = x^2 h$ and cancel one $x$.",
         "m": "A1",
         "rules": [
          [
           "Box volume",
           "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
           "length $x$, width $x$, height $h$"
          ]
         ],
         "y": "One layer of unit cubes covers the base, and the height counts the layers."
        },
        {
         "w": "$0 < x < \\sqrt{300}$",
         "r": "Require $x > 0$ and $300 - x^2 > 0$.",
         "m": "A1",
         "rules": [
          [
           "Compound inequality",
           "AND: both statements are true; OR: at least one is true",
           "both must be true"
          ]
         ],
         "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
        },
        {
         "k": "At $x = 10$: $75(10) - 250 = 500$, and the box $10$ by $10$ by $5$ holds $500$."
        }
       ],
       "ans": "$V = 75x - \\dfrac{x^3}{4}$, $0 < x < 17.3$"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the greatest volume and the height of that box.",
       "sol": [
        {
         "p": "Graph the model on its domain and read the highest point."
        },
        {
         "w": "Graph $y = 75x - \\dfrac{x^3}{4}$ for $0 < x < 17.3$",
         "r": "Enter the model and set the window.",
         "m": "M1"
        },
        {
         "w": "$x = 10$, $V = 500$ cm$^3$",
         "r": "Use G-Solv MAX.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "the highest point on the domain"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "w": "$h = \\dfrac{300 - 100}{40} = 5$ cm",
         "r": "Put $x = 10$ into the height from part (a).",
         "m": "A1"
        },
        {
         "f": "[[plot 0 20 0 600 | fn 75x-x^3/4 ; 0 17.32 | pt 10,500 n (10, 500) | step 5 100 | xl x (cm) | yl volume (cm³)]]",
         "c": ""
        },
        {
         "k": "Nearby sides give less: $V(9) = 492.75$ and $V(11) = 492.25$."
        }
       ],
       "ans": "$500$ cm$^3$, height $5$ cm"
      }
     ],
     "marks": 7
    },
    {
     "id": "t1-p19-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A cone",
     "stem": "A cone has a slant height of $9$ cm, radius $r$ cm and height $h$ cm.\n\n[[solid cone 4 5 | r r | h h | s 9 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Show that its volume is $V = \\dfrac{\\pi}{3}\\left(81h - h^3\\right)$.",
       "sol": [
        {
         "p": "The radius, height and slant height make a right triangle, so $r^2$ can be written with $h$."
        },
        {
         "w": "$r^2 = 81 - h^2$",
         "r": "Use the right triangle inside the cone.",
         "m": "M1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "the legs are $r$ and $h$, and $c = 9$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "w": "$V = \\dfrac13 \\pi (81 - h^2) h = \\dfrac{\\pi}{3}(81h - h^3)$",
         "r": "Put $r^2$ into the cone formula and expand.",
         "m": "A1",
         "rules": [
          [
           "Cone volume",
           "$V = \\dfrac13 \\pi r^2 h$",
           "$r^2 = 81 - h^2$"
          ]
         ],
         "y": "Three full cones of water exactly fill the cylinder with the same base and height."
        },
        {
         "k": "At $h = 0$ and at $h = 9$ the volume is $0$, as a flat or closed cone should be."
        }
       ],
       "ans": "AG"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find the greatest volume, and the radius of that cone.",
       "sol": [
        {
         "p": "$V$ is a cubic in $h$. Its highest point for $0 < h < 9$ is the largest cone."
        },
        {
         "w": "Graph $y = \\dfrac{\\pi}{3}(81x - x^3)$ for $0 < x < 9$",
         "r": "Use $x$ for $h$ on the calculator.",
         "m": "M1"
        },
        {
         "w": "$h = 5.196 \\ldots$, $V = 294$ cm$^3$",
         "r": "Use G-Solv MAX.",
         "m": "A1",
         "rules": [
          [
           "Local and global extrema",
           "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
           "the highest point on $0 < h < 9$"
          ]
         ],
         "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
        },
        {
         "w": "$r = \\sqrt{81 - 5.196^2} = 7.35$ cm",
         "r": "Find the radius from the right triangle.",
         "m": "A1",
         "rules": [
          [
           "Pythagorean theorem",
           "$a^2 + b^2 = c^2$, where $c$ is the hypotenuse",
           "$c = 9$ and one leg is $5.196$"
          ]
         ],
         "y": "The squares built on the two legs have together the same area as the square on the hypotenuse: $9 + 16 = 25$."
        },
        {
         "f": "[[plot 0 10 0 340 | fn (3.14159/3)(81x-x^3) ; 0 9 | ha 200 | pt 5.196,293.8 n (5.20, 294) | step 2 50 | xl h (cm) | yl volume (cm³)]]",
         "c": ""
        },
        {
         "k": "Nearby heights give less: $V(5) \\approx 293$ and $V(5.4) \\approx 293$."
        }
       ],
       "ans": "$294$ cm$^3$, radius $7.35$ cm"
      },
      {
       "label": "c",
       "marks": 3,
       "text": "Find the heights that give a volume of $200$ cm$^3$.",
       "sol": [
        {
         "p": "The volume is known this time, so look for where the graph of $V$ meets the line $y = 200$."
        },
        {
         "w": "$y_1 = \\dfrac{\\pi}{3}(81x - x^3)$ and $y_2 = 200$",
         "r": "Graph both on $0 < x < 9$.",
         "m": "M1",
         "rules": [
          [
           "Intersections",
           "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
           ""
          ]
         ],
         "y": "At a meeting point both graphs have the same height for the same input."
        },
        {
         "w": "G-Solv INTSECT: $h = 2.57$ and $h = 7.44$",
         "r": "Read both intersections.",
         "m": "A1A1"
        },
        {
         "k": "At $h = 2.57$: $81(2.57) - 2.57^3 \\approx 191.2$, and $\\dfrac{\\pi}{3} \\times 191.2 \\approx 200$."
        }
       ],
       "ans": "$2.57$ cm or $7.44$ cm"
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
   "id": "t1-a-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What is the degree of $(x^2 + 1)(x^3 - 2)$?",
   "opts": [
    {
     "t": "$2$",
     "fb": "This is only the first factor.",
     "ok": false,
     "y": "Looked at the first factor alone."
    },
    {
     "t": "$6$",
     "fb": "Degrees do not multiply.",
     "ok": false,
     "y": "Multiplied the two degrees instead of adding them."
    },
    {
     "t": "$3$",
     "fb": "This is only the larger degree.",
     "ok": false,
     "y": "Took only the larger degree."
    },
    {
     "t": "$5$",
     "fb": "Degrees add when polynomials are multiplied.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The degree of a product comes from the leading terms of its factors."
    },
    {
     "w": "$x^2 \\cdot x^3 = x^5$",
     "r": "Multiply the leading terms.",
     "rules": [
      [
       "Degree of a product",
       "degrees add: $x^m \\cdot x^n = x^{m+n}$",
       "$2 + 3 = 5$"
      ]
     ],
     "y": "The highest power of the product comes from multiplying the highest power of each factor."
    },
    {
     "k": "Expanded, $x^5 + x^3 - 2x^2 - 2$ has highest power $5$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t1-a-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A polynomial graph falls on the left and rises on the right. Which is possible?",
   "opts": [
    {
     "t": "$f(x) = -x^3$",
     "fb": "This rises on the left.",
     "ok": false,
     "y": "A negative leading coefficient makes the left end rise."
    },
    {
     "t": "$f(x) = -x^4$",
     "fb": "This falls on both sides.",
     "ok": false,
     "y": "Both ends fall for this one."
    },
    {
     "t": "$f(x) = 2x^3 - x$",
     "fb": "Odd degree with a positive leading coefficient.",
     "ok": true
    },
    {
     "t": "$f(x) = x^4$",
     "fb": "This rises on both sides.",
     "ok": false,
     "y": "An even degree makes both ends go the same way."
    }
   ],
   "sol": [
    {
     "p": "Opposite ends point to one kind of degree, and the direction on the right gives the sign."
    },
    {
     "f": "[[plot -3 3 -6 6 | fn 2x^3-x]]",
     "c": "The graph of f(x) = 2x³ − x."
    },
    {
     "w": "Odd degree with a positive leading coefficient",
     "r": "Read the two ends: opposite directions, rising on the right.",
     "rules": [
      [
       "End behavior",
       "even degree: both ends go the same way. Odd degree: opposite ways",
       ""
      ]
     ],
     "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
    },
    {
     "k": "$f(-2) = -14$ is low and $f(2) = 14$ is high."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t1-a-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "A graph is above the $x$-axis and falling at $x = 2$. Which is true there?",
   "hint": "sketch",
   "opts": [
    {
     "t": "$f(2) = 0$",
     "fb": "It is above the axis, not on it.",
     "ok": false,
     "y": "A value of $0$ would put the point on the axis."
    },
    {
     "t": "$f(2) > 0$ and $f$ is increasing",
     "fb": "Falling means decreasing.",
     "ok": false,
     "y": "A falling graph is decreasing."
    },
    {
     "t": "$f(2) > 0$ and $f$ is decreasing",
     "fb": "Position and direction are separate facts.",
     "ok": true
    },
    {
     "t": "$f(2) < 0$ and $f$ is decreasing",
     "fb": "Above the axis means positive.",
     "ok": false,
     "y": "Above the axis means that the value is positive."
    }
   ],
   "sol": [
    {
     "p": "Treat the two facts separately: one is about the value and the other about the direction."
    },
    {
     "f": "[[plot -1 5 -3 6 | fn (x-3)^2-0.5 | pt 2,0.5 ne x = 2]]",
     "c": "An example: at x = 2 the graph is above the axis and going down."
    },
    {
     "w": "Above the axis: $f(2) > 0$. Falling: decreasing.",
     "r": "Read each property separately.",
     "rules": [
      [
       "Increasing and decreasing",
       "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
       ""
      ]
     ],
     "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
    },
    {
     "k": "A curve can be high up and still going down, as this example shows at $x = 2$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t1-a-s-m4",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is $(x - 6)^2$?",
   "opts": [
    {
     "t": "$x^2 - 36$",
     "fb": "This is $(x - 6)(x + 6)$.",
     "ok": false,
     "y": "That is the product $(x - 6)(x + 6)$."
    },
    {
     "t": "$x^2 - 6x + 36$",
     "fb": "The middle term is doubled.",
     "ok": false,
     "y": "Took the product of the two parts once instead of twice."
    },
    {
     "t": "$x^2 - 12x + 36$",
     "fb": "The middle term is $2(x)(-6)$.",
     "ok": true
    },
    {
     "t": "$x^2 + 36$",
     "fb": "The middle term is missing.",
     "ok": false,
     "y": "Squared each part and lost the middle term."
    }
   ],
   "sol": [
    {
     "p": "Squaring a bracket gives a middle term, twice the product of its two parts."
    },
    {
     "f": "[[area x −6 | x −6 | x² −6x ; −6x 36]]",
     "c": ""
    },
    {
     "w": "$x^2 - 2(6x) + 36$",
     "r": "Write the square of a difference.",
     "rules": [
      [
       "Square of a binomial",
       "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
       "$a = x$, $b = 6$"
      ]
     ],
     "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
    },
    {
     "w": "$x^2 - 12x + 36$",
     "r": "Work out the middle term."
    },
    {
     "k": "At $x = 6$ both the square and the expansion are $0$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t1-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which has $(x + 1)$ as a factor?",
   "opts": [
    {
     "t": "$x^2 + 1$",
     "fb": "It has no real zero.",
     "ok": false,
     "y": "At $x = -1$ it gives $2$, not $0$."
    },
    {
     "t": "$x^3 - 1$",
     "fb": "Its factor is $x - 1$.",
     "ok": false,
     "y": "At $x = -1$ it gives $-2$, not $0$."
    },
    {
     "t": "$x^3 + 1$",
     "fb": "$x^3 + 1 = (x + 1)(x^2 - x + 1)$.",
     "ok": true
    },
    {
     "t": "$x^3 + x + 1$",
     "fb": "It is not $0$ at $x = -1$.",
     "ok": false,
     "y": "At $x = -1$ it gives $-1$, not $0$."
    }
   ],
   "sol": [
    {
     "p": "A polynomial has the factor $x + 1$ exactly when it equals zero at $x = -1$."
    },
    {
     "w": "$(-1)^3 + 1 = 0$",
     "r": "Substitute $x = -1$.",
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
     "k": "The sum of cubes confirms it: $x^3 + 1 = (x + 1)(x^2 - x + 1)$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "t1-a-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "How many different real solutions does $x^4 + 5x^2 + 4 = 0$ have?",
   "opts": [
    {
     "t": "$1$",
     "fb": "$x = 0$ gives $4$, not $0$.",
     "ok": false,
     "y": "At $x = 0$ the value is $4$, so that is not a root."
    },
    {
     "t": "$4$",
     "fb": "That would need positive values of $x^2$.",
     "ok": false,
     "y": "Four real roots would need two positive values of $x^2$."
    },
    {
     "t": "$2$",
     "fb": "$x^2 = -1$ and $x^2 = -4$ have no real roots.",
     "ok": false,
     "y": "Each value of $x^2$ would have to be negative."
    },
    {
     "t": "$0$",
     "fb": "Every term is positive or zero, and $4 > 0$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Factor in $x^2$, then ask whether a square can take the values needed."
    },
    {
     "f": "[[plot -3 3 -2 14 | fn x^4+5x^2+4]]",
     "c": "The graph of y = x⁴ + 5x² + 4 never meets the x-axis."
    },
    {
     "w": "$(x^2 + 1)(x^2 + 4) = 0$",
     "r": "Factor, and note that neither bracket can be zero for a real $x$.",
     "rules": [
      [
       "Factoring a trinomial",
       "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
       "in $x^2$, with $p = 1$ and $q = 4$"
      ]
     ],
     "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
    },
    {
     "k": "The smallest value of the left side is $4$, reached at $x = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "t1-a-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which cubic has zeros $0$, $3$ and $-3$?",
   "opts": [
    {
     "t": "$x^3 - 9x$",
     "fb": "It is $x(x - 3)(x + 3)$.",
     "ok": true
    },
    {
     "t": "$x^3 - 3x$",
     "fb": "Its zeros are $0$ and $\\pm\\sqrt3$.",
     "ok": false,
     "y": "Its other zeros are $\\pm\\sqrt3$, not $\\pm3$."
    },
    {
     "t": "$x^2 - 9$",
     "fb": "It does not have $0$ as a zero.",
     "ok": false,
     "y": "It has no factor $x$, so $0$ is not a zero."
    },
    {
     "t": "$x^3 + 9x$",
     "fb": "Its only real zero is $0$.",
     "ok": false,
     "y": "Its second bracket is never zero."
    }
   ],
   "sol": [
    {
     "p": "Each zero gives one factor. Build the product, then compare."
    },
    {
     "f": "[[plot -5 5 -14 14 | fn x^3-9x | pt -3,0 nw −3 | pt 0,0 ne | pt 3,0 se 3]]",
     "c": ""
    },
    {
     "w": "$x(x - 3)(x + 3) = x^3 - 9x$",
     "r": "Multiply the three factors.",
     "rules": [
      [
       "Factor theorem",
       "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
       ""
      ],
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = x$, $b = 3$"
      ]
     ],
     "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there.\nMultiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "k": "Substituting $3$ gives $27 - 27 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "t1-a-s-m8",
   "type": "mcq",
   "kind": "First step",
   "stem": "A cylinder of radius $r$ cm and height $h$ cm satisfies $2r + h = 20$. Which gives its volume in terms of $r$?\n\n[[solid cyl 4 6 | r r | h h]]",
   "opts": [
    {
     "t": "$V = \\pi r^2(10 - r)$",
     "fb": "The height was not divided.",
     "ok": false,
     "y": "Halved the whole equation and used $10 - r$ as the height. The height is $h$, not $\\dfrac h2$."
    },
    {
     "t": "$V = \\pi r^2(20 - 2r)$",
     "fb": "Replace $h$ with $20 - 2r$.",
     "ok": true
    },
    {
     "t": "$V = \\pi r^2(20 - r)$",
     "fb": "Check the rearranging.",
     "ok": false,
     "y": "Lost the $2$. From $2r + h = 20$, the height is $20 - 2r$."
    },
    {
     "t": "$V = 2\\pi r(20 - 2r)$",
     "fb": "That is a surface.",
     "ok": false,
     "y": "$2\\pi r h$ is the area of the curved side, not the volume."
    }
   ],
   "sol": [
    {
     "p": "The volume formula has two letters. The equation given is the way to remove one of them."
    },
    {
     "w": "$h = 20 - 2r$",
     "r": "Make $h$ the subject."
    },
    {
     "w": "$V = \\pi r^2 h = \\pi r^2(20 - 2r)$",
     "r": "Put it into the cylinder formula.",
     "rules": [
      [
       "Cylinder volume",
       "$V = \\pi r^2 h$",
       "the height is $20 - 2r$"
      ]
     ],
     "y": "A cylinder is a stack of identical circles: the base area $\\pi r^2$, repeated up through the height $h$."
    },
    {
     "k": "At $r = 5$ the height is $10$, and $2(5) + 10 = 20$."
    }
   ],
   "marks": 1,
   "pages": [
    19
   ],
   "calc": true
  },
  {
   "id": "t1-a-s-f1",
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
       "p": "The leading term decides both ends. Multiply the $x$ from each bracket."
      },
      {
       "w": "Leading term $-x^3$",
       "r": "Multiply the leading terms.",
       "m": "M1",
       "rules": [
        [
         "Degree of a product",
         "degrees add: $x^m \\cdot x^n = x^{m+n}$",
         "$1 + 1 + 1 = 3$"
        ]
       ],
       "y": "The highest power of the product comes from multiplying the highest power of each factor."
      },
      {
       "w": "$f(x) \\to \\infty$ as $x \\to -\\infty$, and $f(x) \\to -\\infty$ as $x \\to \\infty$",
       "r": "Read an odd degree with a negative coefficient.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         ""
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "$f(-5) = 108$ is high on the left and $f(6) = -90$ is low on the right."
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
       "p": "The sign \"$\\ge 0$\" means on or above the axis, so the zeros themselves are included."
      },
      {
       "w": "Zeros $-3, 1, 4$",
       "r": "Split the line at the zeros.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         ""
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "f": "[[plot -5 6 -20 20 | -1,2,11,-12 | under -(x+3)(x-1)(x-4) ; -5 -3 | under -(x+3)(x-1)(x-4) ; 1 4 | pt -3,0 ne −3 | pt 1,0 nw 1 | pt 4,0 ne 4]]",
       "c": "The shaded parts are above the x-axis."
      },
      {
       "w": "$(-\\infty, -3] \\cup [1, 4]$",
       "r": "Pick the pieces on or above the axis, with square brackets at the zeros.",
       "m": "A1"
      },
      {
       "k": "$f(2) = 10$ is positive inside the answer and $f(0) = -12$ is negative outside it."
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
   "id": "t1-a-s-f2",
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
       "p": "Deal with the square first, then multiply by the other bracket."
      },
      {
       "w": "$(x^2 - 6x + 9)(x + 2)$",
       "r": "Square the binomial first.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = -3$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "f": "[[area x² −6x 9 | x 2 | x³ −6x² 9x ; 2x² −12x 18]]",
       "c": "Each box is one product."
      },
      {
       "w": "$x^3 + 2x^2 - 6x^2 - 12x + 9x + 18$",
       "r": "Multiply each term.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^3 - 4x^2 - 3x + 18$",
       "r": "Collect the matching terms.",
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
       "k": "The answer must be $0$ at $x = 3$: $27 - 36 - 9 + 18 = 0$."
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
   "id": "t1-a-s-f3",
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
       "p": "Take out everything shared, then see whether the bracket is one of the cube patterns."
      },
      {
       "w": "$5x(x^3 + 8)$",
       "r": "Take out $5x$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = 5x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$5x(x + 2)(x^2 - 2x + 4)$",
       "r": "Factor the sum of two cubes.",
       "m": "M1A1",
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
       "k": "At $x = 1$ the question gives $45$ and the answer gives $5 \\cdot 3 \\cdot 3 = 45$."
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
   "id": "t1-a-s-f4",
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
       "p": "This is an equation with four terms: group to factor, then use each factor."
      },
      {
       "w": "$x^2(2x + 3) - 4(2x + 3) = 0$",
       "r": "Factor in pairs.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards in each pair"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(2x + 3)(x^2 - 4) = 0$",
       "r": "Take out the common bracket.",
       "m": "A1"
      },
      {
       "w": "$(2x + 3)(x - 2)(x + 2) = 0$",
       "r": "Factor the second bracket.",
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
       "w": "$x = -\\tfrac32, 2, -2$",
       "r": "Set each factor to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -3 3 -16 8 | fn 2x^3+3x^2-8x-12 | pt -2,0 nw −2 | pt -1.5,0 ne −3/2 | pt 2,0 nw 2]]",
       "c": ""
      },
      {
       "k": "Substituting $2$ gives $16 + 12 - 16 - 12 = 0$."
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
   "id": "t1-a-s-f5",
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
       "p": "It is a quadratic in $x^2$. After finding $x^2$, ask which values a square can actually take."
      },
      {
       "w": "$(x^2 - 4)(x^2 + 1) = 0$",
       "r": "Let $u$ stand for $x^2$, and factor $u^2 - 3u - 4$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$, $q = 1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x^2 = 4$ or $x^2 = -1$",
       "r": "Set each factor to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x^2 = -1$ has no real solution",
       "r": "Reject it, since a square cannot be negative.",
       "m": "R1"
      },
      {
       "w": "$x = \\pm2$",
       "r": "Take both square roots of $4$.",
       "m": "A1",
       "rules": [
        [
         "Solving with even powers",
         "if $x^n = k$, $n$ is even and $k > 0$, then $x = \\pm\\sqrt[n]{k}$",
         "$n = 2$, $k = 4$"
        ]
       ],
       "y": "An even power removes the sign, so a positive and a negative number both give $k$."
      },
      {
       "f": "[[plot -3 3 -8 12 | fn x^4-3x^2-4 | pt -2,0 ne −2 | pt 2,0 nw 2]]",
       "c": ""
      },
      {
       "k": "Both signs give $16 - 12 - 4 = 0$."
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
   "id": "t1-a-s-f6",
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
       "p": "Three zeros give three factors. The point then decides the number in front."
      },
      {
       "w": "$f(x) = ax(x + 2)(x - 5)$",
       "r": "Call the cubic $f$, let $a$ be its leading coefficient, and write one factor for each zero.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "zeros $-2$, $0$ and $5$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$-24 = a(1)(3)(-4)$",
       "r": "Substitute $(1, -24)$.",
       "m": "M1"
      },
      {
       "w": "$f(x) = 2x(x + 2)(x - 5)$",
       "r": "Use $-12a = -24$, so $a = 2$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 7 -45 30 | fn 2x(x+2)(x-5) | pt -2,0 nw −2 | pt 0,0 ne 0 | pt 5,0 se 5 | pt 1,-24 e (1, −24), with a = 2 | yl f(x)]]",
       "c": ""
      },
      {
       "k": "At $x = 1$ the function is $2 \\cdot 1 \\cdot 3 \\cdot (-4)$, which is $-24$."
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
   "id": "t1-a-s-f7",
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
       "p": "Read the intercepts and powers from the factors, then join them with the right ends."
      },
      {
       "w": "$x$-intercepts $1$ (touch) and $-3$ (cross)",
       "r": "Read the factors and their powers.",
       "m": "M1A1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "$x - 1$ is squared and $x + 3$ is not"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "$y$-intercept $3$",
       "r": "Put in $x = 0$: $(-1)^2(3) = 3$.",
       "m": "A1",
       "rules": [
        [
         "Constant term",
         "$f(0)$ is the constant term",
         "the value at $x = 0$"
        ]
       ],
       "y": "Every other term has a factor of $x$, so it is $0$ when $x = 0$."
      },
      {
       "w": "[[plot -5 4 -4 12 | fn (x-1)^2(x+3) | grid | pt -3,0 nw −3 | pt 1,0 s 1 | pt 0,3 e (0, 3)]]",
       "r": "Leading term $x^3$: down on the left, up on the right.",
       "m": "A1"
      },
      {
       "k": "$y(-1) = 8$ is above the axis, as the curve between $-3$ and $1$ should be."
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
   "id": "t1-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "A wire frame",
   "stem": "A rectangular box frame is made from $240$ cm of wire, one length of wire for each edge. The box is twice as long as it is wide. Its width is $x$ cm and its height is $h$ cm.\n\n[[solid box 8 4 5 | w 2x | d x | h h]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that the volume of the box is $V = 120x^2 - 6x^3$.",
     "sol": [
      {
       "p": "A box has four edges in each of three directions. Their total is the wire, which links $h$ to $x$."
      },
      {
       "w": "$4(2x) + 4x + 4h = 240$",
       "r": "Add the twelve edges.",
       "m": "M1"
      },
      {
       "w": "$h = 60 - 3x$",
       "r": "Make $h$ the subject.",
       "m": "A1"
      },
      {
       "w": "$V = 2x \\cdot x \\cdot (60 - 3x)$",
       "r": "Multiply length, width and height.",
       "m": "A1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length $2x$, width $x$, height $60 - 3x$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "w": "$V = 120x^2 - 6x^3$",
       "r": "Expand the bracket.",
       "m": "AG",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 10$ the box is $20$ by $10$ by $30$, so $V = 6000 = 12000 - 6000$."
      }
     ],
     "ans": "$V = 120x^2 - 6x^3$"
    },
    {
     "label": "b",
     "marks": 1,
     "text": "State the possible values of $x$.",
     "sol": [
      {
       "p": "Width and height must both be positive."
      },
      {
       "w": "$0 < x < 20$",
       "r": "Require $x > 0$ and $60 - 3x > 0$.",
       "m": "A1",
       "rules": [
        [
         "Compound inequality",
         "AND: both statements are true; OR: at least one is true",
         "both must be true"
        ]
       ],
       "y": "AND keeps only where the two graphs overlap. OR keeps everything that either graph covers."
      },
      {
       "k": "At $x = 20$ the height is $0$."
      }
     ],
     "ans": "$0 < x < 20$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the greatest volume, to $3$ significant figures, and the width that gives it.",
     "sol": [
      {
       "p": "Graph the cubic on the values from part (b) and read its highest point."
      },
      {
       "w": "G-Solv MAX on $y = 120x^2 - 6x^3$ for $0 < x < 20$",
       "r": "Use the model from part (a).",
       "m": "M1"
      },
      {
       "w": "$V = 7110$ cm$^3$ at $x = 13.3$",
       "r": "Read the maximum and round.",
       "m": "A1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "the highest point on $0 < x < 20$"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "f": "[[plot 0 23 0 8200 | fn 120x^2-6x^3 ; 0 20 | pt 13.333,7111 n (13.3, 7110) | step 5 2000 | xl width x (cm) | yl volume (cm³)]]",
       "c": ""
      },
      {
       "k": "Nearby widths give less: $V(13) = 7098$ and $V(14) = 7056$."
      }
     ],
     "ans": "$7110$ cm$^3$ when $x = 13.3$"
    }
   ],
   "marks": 6,
   "pages": [
    19
   ],
   "calc": true
  },
  {
   "id": "t1-a-s-f8",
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
       "p": "Every term has an $x$, so start there and then factor the trinomial."
      },
      {
       "w": "$x(x^2 - x - 6)$",
       "r": "Take out $x$.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "read backwards, with $a = x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x(x - 3)(x + 2)$",
       "r": "Find the numbers with product $-6$ and sum $-1$.",
       "m": "M1A1",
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
       "k": "The factor $x - 3$ says $p(3)$ is zero, and $27 - 9 - 18 = 0$."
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
       "p": "Use the factored form from (a): a product is zero when one of its factors is."
      },
      {
       "w": "$x = 0$, $x - 3 = 0$ or $x + 2 = 0$",
       "r": "Set each factor equal to zero.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         ""
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = -2, 0, 3$",
       "r": "Solve each.",
       "m": "A1"
      },
      {
       "k": "The negative root works in the original: $-8 - 4 + 12 = 0$."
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
       "p": "The three zeros cut the line into four pieces. Test numbers to find the signs."
      },
      {
       "w": "$p(-1) = 4 > 0$ and $p(1) = -6 < 0$",
       "r": "Test between the zeros.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         ""
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$(-2, 0) \\cup (3, \\infty)$",
       "r": "Keep the first middle interval and the part to the right of $3$.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 5 -10 8 | fn x^3-x^2-6x | under x^3-x^2-6x ; -2 0 | under x^3-x^2-6x ; 3 5]]",
       "c": "The shaded parts are above the x-axis."
      },
      {
       "k": "$p(4) = 24$ is positive and $p(-3) = -18$ is negative, as the intervals say."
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
       "p": "The earlier parts give the intercepts and signs, and the leading term confirms the ends."
      },
      {
       "w": "Down on the left, up on the right, through $-2$, $0$, $3$",
       "r": "Use the leading term $x^3$.",
       "m": "M1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "degree $3$, coefficient $1$"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "[[plot -4 5 -10 8 | fn x^3-x^2-6x | grid | pt -2,0 nw −2 | pt 0,0 ne 0 | pt 3,0 se 3]]",
       "r": "Draw a smooth curve.",
       "m": "A1"
      },
      {
       "k": "The curve is above the axis exactly where part (c) found $p(x) > 0$."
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
   "id": "t1-a-s-f9",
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
       "p": "Each cut removes $x$ from both ends of a side, and the height is the size of the cut."
      },
      {
       "f": "[[solid box 9 5 2.2 | w 16 − 2x | d 10 − 2x | h x]]",
       "c": "After folding, each side of the sheet is shorter by two corner squares."
      },
      {
       "w": "$V(x) = x(16 - 2x)(10 - 2x)$",
       "r": "Multiply length, width and height.",
       "m": "A1"
      },
      {
       "w": "$0 < x < 5$",
       "r": "Require every side to be positive.",
       "m": "A1"
      },
      {
       "k": "With $x = 2$ the sides are $12$, $6$ and $2$, all positive."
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
       "p": "Multiply the two brackets first and bring in the $x$ at the end."
      },
      {
       "w": "$(16 - 2x)(10 - 2x) = 160 - 52x + 4x^2$",
       "r": "Multiply the two brackets.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         ""
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x(4x^2 - 52x + 160)$",
       "r": "Bring back the factor $x$.",
       "m": "M1"
      },
      {
       "w": "$V(x) = 4x^3 - 52x^2 + 160x$",
       "r": "Write in standard form.",
       "m": "A1",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         ""
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "k": "Both the factored and the expanded form give $144$ at $x = 2$."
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
       "p": "The greatest volume is the highest point of $V$ on the interval found in (a)."
      },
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
      },
      {
       "k": "Cuts on each side give less: $V(1.5) = 136.5$ and $V(2.5) = 137.5$."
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
 ],
 "setb": [
  {
   "id": "t1-b-s-m1",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The product $(2x^2 - 1)(x^n + 3)$ has degree $7$. What is $n$?",
   "opts": [
    {
     "t": "$7$",
     "fb": "The first bracket also has a degree.",
     "ok": false,
     "y": "Gave the whole degree to one bracket and forgot the $x^2$ in the other."
    },
    {
     "t": "$3.5$",
     "fb": "Look at what happens to exponents when powers are multiplied.",
     "ok": false,
     "y": "Multiplied the degrees, $2n = 7$. Exponents add in a product."
    },
    {
     "t": "$5$",
     "fb": "$2 + 5 = 7$.",
     "ok": true
    },
    {
     "t": "$9$",
     "fb": "Test it: what is $x^2 \\cdot x^9$?",
     "ok": false,
     "y": "Added $2$ to $7$ instead of taking it away."
    }
   ],
   "sol": [
    {
     "p": "Only the leading terms decide the degree of a product, so ignore the $-1$ and the $3$."
    },
    {
     "w": "$2x^2 \\cdot x^n = 2x^{n+2}$",
     "r": "Multiply the two leading terms.",
     "rules": [
      [
       "Degree of a product",
       "degrees add: $x^m \\cdot x^n = x^{m+n}$",
       "the degrees are $2$ and $n$"
      ]
     ],
     "y": "The highest power of the product comes from multiplying the highest power of each factor."
    },
    {
     "w": "$n + 2 = 7$, so $n = 5$",
     "r": "Set the degree equal to $7$."
    },
    {
     "k": "$(2x^2 - 1)(x^5 + 3) = 2x^7 - x^5 + 6x^2 - 3$ has greatest exponent $7$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-m2",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "For which function does $f(x) \\to -\\infty$ at both ends?",
   "opts": [
    {
     "t": "$f(x) = 2x - x^3$",
     "fb": "What does an odd degree do to the two ends?",
     "ok": false,
     "y": "The leading coefficient is negative, but an odd degree sends the ends opposite ways."
    },
    {
     "t": "$f(x) = x^3 - 2x^4$",
     "fb": "The leading term is $-2x^4$.",
     "ok": true
    },
    {
     "t": "$f(x) = 2x^4 - x^3$",
     "fb": "Look at the sign of the $x^4$ term.",
     "ok": false,
     "y": "Both ends go the same way here, but a positive coefficient sends them up."
    },
    {
     "t": "$f(x) = 3x^2 - 5$",
     "fb": "The leading term is not the constant.",
     "ok": false,
     "y": "Looked at the $-5$. The leading term $3x^2$ sends both ends up."
    }
   ],
   "sol": [
    {
     "p": "Two facts are needed: ends that agree, and ends that go down. The terms may not be in order."
    },
    {
     "w": "$x^3 - 2x^4 = -2x^4 + x^3$",
     "r": "Write the term with the greatest power first.",
     "rules": [
      [
       "Leading term",
       "for large $|x|$, a polynomial behaves like its leading term",
       "$-2x^4$"
      ]
     ],
     "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
    },
    {
     "w": "Both ends down",
     "r": "Use the even degree, $4$, and the negative coefficient, $-2$.",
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
     "f": "[[plot -2 2 -4 2 | grid | fn x^3-2*x^4 | step 1 1]]",
     "c": "The graph of $y = x^3 - 2x^4$ goes down at both ends."
    },
    {
     "k": "$f(10) = 1000 - 20\\,000$ and $f(-10) = -1000 - 20\\,000$ are both far below zero."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A function $f$ is increasing on $(-\\infty, 0)$ and $(4, \\infty)$, and decreasing on $(0, 4)$. Which must be true?",
   "opts": [
    {
     "t": "$f(1) > 0$",
     "fb": "Falling says nothing about being above the axis.",
     "ok": false,
     "y": "Mixed up decreasing with positive. The whole graph could be below the axis."
    },
    {
     "t": "$f(5) < f(4)$",
     "fb": "What does the graph do after $x = 4$?",
     "ok": false,
     "y": "Carried on the fall past $x = 4$, where the function starts to increase."
    },
    {
     "t": "$f(0) = 0$",
     "fb": "What changes at $x = 0$?",
     "ok": false,
     "y": "The graph turns at $x = 0$, but that does not have to happen on the $x$-axis."
    },
    {
     "t": "$f(1) > f(3)$",
     "fb": "On $(0, 4)$ the graph falls, so the earlier point is higher.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Increasing and decreasing compare one height with another. They never tell you the height itself."
    },
    {
     "w": "$1$ and $3$ are both in $(0, 4)$, where $f$ falls",
     "r": "Find an interval that holds both inputs.",
     "rules": [
      [
       "Increasing and decreasing",
       "rises left to right: increasing. Falls: decreasing. Give intervals of $x$",
       "$f$ falls from left to right on $(0, 4)$"
      ]
     ],
     "y": "The interval says for which inputs it happens, and the graph changes direction only at a turning point."
    },
    {
     "w": "$f(1) > f(3)$",
     "r": "The point further left is higher on a falling graph."
    },
    {
     "f": "[[plot -3 7 -36 6 | noyt | 1,-6,0,-2 | tag 0,-3 se turns at 0 | tag 4,-34 e turns at 4]]",
     "c": "An example that is below the axis when x = 1, so f(1) > 0 can be false."
    },
    {
     "k": "In the example $x^3 - 6x^2 - 2$, $f(1) = -7$ and $f(3) = -29$, and $-7 > -29$."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which product is equal to $25x^2 - 4$?",
   "opts": [
    {
     "t": "$(5x - 4)(5x + 1)$",
     "fb": "Expand it and look for a middle term.",
     "ok": false,
     "y": "The numbers multiply to $-4$, but $5x - 20x = -15x$ is left over."
    },
    {
     "t": "$(5x - 2)(5x + 2)$",
     "fb": "The middle terms $10x$ and $-10x$ cancel.",
     "ok": true
    },
    {
     "t": "$(25x - 2)(x + 2)$",
     "fb": "Expand it and look for a middle term.",
     "ok": false,
     "y": "The first and last terms are right, but $50x - 2x = 48x$ is left over."
    },
    {
     "t": "$(5x - 2)^2$",
     "fb": "Expand it and look for a middle term.",
     "ok": false,
     "y": "This gives $25x^2 - 20x + 4$. Squaring a difference is not the same as a difference of squares."
    }
   ],
   "sol": [
    {
     "p": "There is no $x$-term, and both terms are squares with a minus between them."
    },
    {
     "w": "$25x^2 - 4 = (5x)^2 - 2^2$",
     "r": "Write each term as a square."
    },
    {
     "w": "$= (5x - 2)(5x + 2)$",
     "r": "Use one bracket with minus and one with plus.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = 5x$, $b = 2$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "k": "At $x = 1$ both forms give $21$: $25 - 4$ and $3 \\times 7$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which quadratic completes $8x^3 - 1 = (2x - 1)(\\;\\dots\\;)$?",
   "opts": [
    {
     "t": "$4x^2 + 2x + 1$",
     "fb": "$a^2 + ab + b^2$ with $a = 2x$ and $b = 1$.",
     "ok": true
    },
    {
     "t": "$4x^2 - 1$",
     "fb": "Expand and count the terms.",
     "ok": false,
     "y": "Treated the cubes like squares, which leaves $-4x^2 - 2x$ in the product."
    },
    {
     "t": "$4x^2 - 2x + 1$",
     "fb": "Expand and look at the $x^2$-terms.",
     "ok": false,
     "y": "Used the signs for a sum of cubes. After a minus in the first bracket the middle sign is plus."
    },
    {
     "t": "$4x^2 + 4x + 1$",
     "fb": "Expand and see what does not cancel.",
     "ok": false,
     "y": "Used $(2x + 1)^2$. The middle term is $ab$, not $2ab$."
    }
   ],
   "sol": [
    {
     "p": "Name the two cubes first. The pattern then gives all three terms of the quadratic."
    },
    {
     "w": "$8x^3 - 1 = (2x)^3 - 1^3$",
     "r": "Write both terms as cubes."
    },
    {
     "w": "$= (2x - 1)(4x^2 + 2x + 1)$",
     "r": "Square the first, multiply the two, square the second.",
     "rules": [
      [
       "Difference of cubes",
       "$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$",
       "$a = 2x$, $b = 1$"
      ]
     ],
     "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 - b^3$ is left."
    },
    {
     "k": "Try $x = 1$ in both forms. Each one is $7$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-m6",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which equation has exactly one real solution?",
   "opts": [
    {
     "t": "$x^3 + 4x^2 = 0$",
     "fb": "Take out the greatest common factor.",
     "ok": false,
     "y": "This is $x^2(x + 4) = 0$, which has the two solutions $0$ and $-4$."
    },
    {
     "t": "$x^3 + 4x = 0$",
     "fb": "$x(x^2 + 4) = 0$, and $x^2 + 4$ is never $0$.",
     "ok": true
    },
    {
     "t": "$x^4 - 16 = 0$",
     "fb": "An even power hides the sign.",
     "ok": false,
     "y": "Found $x = 2$ only. The value $-2$ works too."
    },
    {
     "t": "$x^3 - 4x = 0$",
     "fb": "Factor the bracket too.",
     "ok": false,
     "y": "This is $x(x - 2)(x + 2) = 0$, which has three real solutions."
    }
   ],
   "sol": [
    {
     "p": "Factor each one and count the factors that can be zero for a real $x$."
    },
    {
     "w": "$x(x^2 + 4) = 0$",
     "r": "Take out the common factor $x$.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       "$x$ divides both terms"
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "w": "$x = 0$, or $x^2 = -4$, which has no real solution",
     "r": "Set each factor equal to $0$.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$p = x$, $q = x^2 + 4$"
      ],
      [
       "A square is never negative",
       "$u^2 \\ge 0$ for every real number $u$",
       "$u = x$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero.\nA positive times a positive is positive, and so is a negative times a negative."
    },
    {
     "f": "[[plot -3 3 -12 12 | grid | fn x^3+4*x | pt 0,0 se (0, 0) | step 1 4]]",
     "c": "The graph of $y = x^3 + 4x$ crosses the $x$-axis once."
    },
    {
     "k": "$x^3 + 4x$ always increases, so its graph can cross the axis only once."
    }
   ],
   "marks": 1,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-m7",
   "type": "mcq",
   "kind": "First step",
   "stem": "A polynomial with rational coefficients has the roots $2$ and $\\sqrt5$. What is the least degree it can have?",
   "opts": [
    {
     "t": "$5$",
     "fb": "The $5$ under the root is not a degree.",
     "ok": false,
     "y": "Read the number under the root as the degree."
    },
    {
     "t": "$2$",
     "fb": "Multiply $(x - 2)(x - \\sqrt5)$ and look at the coefficients.",
     "ok": false,
     "y": "Counted only the roots that are given. The product still has $\\sqrt5$ in its coefficients."
    },
    {
     "t": "$3$",
     "fb": "It must also have the root $-\\sqrt5$.",
     "ok": true
    },
    {
     "t": "$4$",
     "fb": "Does the root $2$ need a partner?",
     "ok": false,
     "y": "Gave both roots a partner. Only the root with a square root needs one."
    }
   ],
   "sol": [
    {
     "p": "A square root cannot stand alone when the coefficients are rational. Count the roots after adding what is forced."
    },
    {
     "w": "The roots are $2$, $\\sqrt5$ and $-\\sqrt5$",
     "r": "Add the opposite of the root $\\sqrt5$.",
     "rules": [
      [
       "Surd pairs",
       "with rational coefficients, a zero $\\sqrt{k}$ brings the zero $-\\sqrt{k}$",
       "$k = 5$"
      ]
     ],
     "y": "$(x - \\sqrt{k})(x + \\sqrt{k}) = x^2 - k$ has no roots in it, while a single factor would leave one behind."
    },
    {
     "w": "$(x - 2)(x^2 - 5)$ has degree $3$",
     "r": "Write one factor for each root and multiply the pair."
    },
    {
     "k": "It expands to $x^3 - 2x^2 - 5x + 10$, and all its coefficients are rational."
    }
   ],
   "marks": 1,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-m8",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A workshop's weekly profit, in hundreds of dollars, is modeled by $P(x)$, where $x$ is the number of chairs made, in tens, and $0 \\le x \\le 9$. A GDC shows a maximum at $(6, 25)$. What does this mean?\n\n[[plot 0 10 -12 30 | fn -(x-6)^2(x+3)/4+25 ; 0 9 | pt 6,25 n (6, 25) | step 2 5 | xl x (tens of chairs) | yl P (hundred dollars)]]",
   "opts": [
    {
     "t": "Making $60$ chairs gives the greatest profit, $\\$2500$",
     "fb": "Both numbers are read with their units.",
     "ok": true
    },
    {
     "t": "Making $6$ chairs gives a profit of $\\$25$",
     "fb": "Check the units.",
     "ok": false,
     "y": "Read the numbers without their units. $x$ is in tens and $P$ is in hundreds."
    },
    {
     "t": "Every chair earns $\\$2500$",
     "fb": "$2500$ is a total.",
     "ok": false,
     "y": "$P$ is the profit for the whole week, not for one chair."
    },
    {
     "t": "Making $25$ chairs gives the greatest profit, $\\$600$",
     "fb": "The coordinates are swapped.",
     "ok": false,
     "y": "The first coordinate is the number of chairs, not the profit."
    }
   ],
   "sol": [
    {
     "p": "A maximum point gives an input and an output. Put each back into the words of the question, with its units."
    },
    {
     "w": "$x = 6$ means $60$ chairs, and $P = 25$ means $\\$2500$",
     "r": "Convert both coordinates.",
     "rules": [
      [
       "Local and global extrema",
       "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
       "the highest point on $0 \\le x \\le 9$"
      ]
     ],
     "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
    },
    {
     "k": "The graph is lower on both sides of $x = 6$."
    }
   ],
   "marks": 1,
   "pages": [
    19
   ],
   "calc": true
  },
  {
   "id": "t1-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Four crossings",
   "stem": "$f(x) = (x + 3)(x + 1)(x - 1)(x - 2)$\n\n[[plot -5 4 -16 16 | fn (x+3)(x+1)(x-1)(x-2) | @ -3,0 -1,0 1,0 2,0]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Without using the graph, find the leading term and state the end behavior.",
     "sol": [
      {
       "p": "Far from zero only the highest power matters. Get it by multiplying the first terms of the brackets."
      },
      {
       "w": "Leading term $x \\cdot x \\cdot x \\cdot x = x^4$",
       "r": "Multiply the $x$ from each of the four brackets.",
       "m": "M1",
       "rules": [
        [
         "Leading term",
         "for large $|x|$, a polynomial behaves like its leading term",
         "$x^4$, with coefficient $1$"
        ]
       ],
       "y": "At $x = 100$, $x^3$ is $1\\,000\\,000$ while $5x^2$ is only $50\\,000$. The gap keeps growing."
      },
      {
       "w": "Up at both ends",
       "r": "Use the even degree and the positive coefficient.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "even degree, positive coefficient"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "k": "$f(4) = 7 \\times 5 \\times 3 \\times 2$ and $f(-5) = (-2)(-4)(-6)(-7)$ are both positive."
      }
     ],
     "ans": "$x^4$; up at both ends"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State where $f(x) < 0$.",
     "sol": [
      {
       "p": "Negative means below the $x$-axis. Read the pieces of the graph between the zeros."
      },
      {
       "f": "[[plot -5 4 -16 16 | fd (x+3)*(x+1)*(x-1)*(x-2) | fn (x+3)*(x+1)*(x-1)*(x-2) ; -3 -1 | fn (x+3)*(x+1)*(x-1)*(x-2) ; 1 2 | dots -3,0 -1,0 1,0 2,0 | step 1 4]]",
       "c": "The solid parts are below the $x$-axis."
      },
      {
       "w": "$(-3, -1)$ and $(1, 2)$",
       "r": "Find the intervals where the graph is below the axis.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "the zeros are $-3$, $-1$, $1$ and $2$"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$(-3, -1) \\cup (1, 2)$",
       "r": "Join the two pieces. Leave out the zeros, because $0$ is not negative.",
       "m": "A1",
       "rules": [
        [
         "Interval notation",
         "$[\\,$ or $\\,]$ includes the end; $($ or $)$ leaves it out; $\\infty$ takes $($ or $)$",
         "the ends are not included"
        ]
       ],
       "y": "A square bracket holds on to the end value. Infinity is not a number that can be reached, so it is never included."
      },
      {
       "k": "$f(-2) = (1)(-1)(-3)(-4) = -12$ is negative, and $f(0) = 6$ is positive."
      }
     ],
     "ans": "$(-3, -1) \\cup (1, 2)$"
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
   "id": "t1-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "A square base",
   "stem": "A box has a square base with sides of $(2x + 1)$ cm. Its height is $(x - 4)$ cm, where $x > 4$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find its volume in expanded form.",
     "sol": [
      {
       "p": "The base is a square, so one bracket is squared. Expand that first, then multiply by the height."
      },
      {
       "w": "$(2x + 1)^2 = 4x^2 + 4x + 1$",
       "r": "Square the side of the base.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 2x$, $b = 1$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$(4x^2 + 4x + 1)(x - 4) = 4x^3 + 4x^2 + x - 16x^2 - 16x - 4$",
       "r": "Multiply the base area by the height, term by term.",
       "m": "M1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length and width $2x + 1$, height $x - 4$"
        ],
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x$ and then $-4$ multiply the trinomial"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers.\n$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$4x^3 - 12x^2 - 15x - 4$ cm$^3$",
       "r": "Combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$4 - 16 = -12$ and $1 - 16 = -15$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 5$ the box is $11 \\times 11 \\times 1 = 121$, and $500 - 300 - 75 - 4 = 121$."
      }
     ],
     "ans": "$4x^3 - 12x^2 - 15x - 4$ cm$^3$"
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
   "id": "t1-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Cubes with two letters",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor completely $16x^3y + 54y$.",
     "sol": [
      {
       "p": "Neither $16$ nor $54$ is a cube, but both are even. See what is left after the common factor comes out."
      },
      {
       "w": "$2y(8x^3 + 27)$",
       "r": "Take out the GCF, $2y$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2$ divides both numbers, and both terms have one $y$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$= 2y\\left((2x)^3 + 3^3\\right)$",
       "r": "Write the bracket as a sum of cubes.",
       "m": "M1"
      },
      {
       "w": "$= 2y(2x + 3)(4x^2 - 6x + 9)$",
       "r": "Use the pattern.",
       "m": "A1",
       "rules": [
        [
         "Sum of cubes",
         "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
         "$a = 2x$, $b = 3$"
        ]
       ],
       "y": "Multiplying out, the middle terms cancel in pairs and only $a^3 + b^3$ is left."
      },
      {
       "k": "Put $1$ for both letters. The first form gives $70$, and the factors give $2 \\times 5 \\times 7$."
      }
     ],
     "ans": "$2y(2x + 3)(4x^2 - 6x + 9)$"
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
   "id": "t1-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Terms on both sides",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $4x^3 - x = 12x^2 - 3$.",
     "sol": [
      {
       "p": "Bring everything to one side. Four terms without a common factor point to grouping."
      },
      {
       "w": "$4x^3 - 12x^2 - x + 3 = 0$",
       "r": "Subtract $12x^2$ and add $3$, then put the powers in order.",
       "m": "M1"
      },
      {
       "w": "$4x^2(x - 3) - 1(x - 3) = 0$, so $(x - 3)(4x^2 - 1) = 0$",
       "r": "Factor each pair and take out the common bracket.",
       "m": "M1",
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
       "w": "$(x - 3)(2x - 1)(2x + 1) = 0$",
       "r": "Factor the second bracket.",
       "m": "A1",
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
       "w": "$x = 3$, $x = \\dfrac12$ or $x = -\\dfrac12$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "three factors, so three equations"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Both sides of the first equation are $105$ at $x = 3$, and both are $0$ at $x = \\pm\\tfrac12$."
      }
     ],
     "ans": "$x = -\\dfrac12, \\dfrac12, 3$"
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
   "id": "t1-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A cubic in disguise",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^6 + 8 = 9x^3$ for real $x$.",
     "sol": [
      {
       "p": "The exponent $6$ is twice $3$, so this is a quadratic in $x^3$. Make one side zero first."
      },
      {
       "w": "$x^6 - 9x^3 + 8 = 0$, so $u^2 - 9u + 8 = 0$",
       "r": "Subtract $9x^3$. Let $u$ be $x^3$, so that $x^6 = u^2$.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$x^6 = (x^3)^2$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$(u - 1)(u - 8) = 0$",
       "r": "Find the numbers with product $8$ and sum $-9$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -1$, $q = -8$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x^3 = 1$ or $x^3 = 8$",
       "r": "Set each factor equal to $0$ and put $x^3$ back.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$u - 1 = 0$ or $u - 8 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 1$ or $x = 2$",
       "r": "Take the cube roots. Each number has only one real cube root.",
       "m": "A1",
       "rules": [
        [
         "Solving with odd powers",
         "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
         "$n = 3$, with $k = 1$ and $k = 8$"
        ]
       ],
       "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
      },
      {
       "k": "With $x = 2$ the two sides are $64 + 8$ and $9 \\times 8$, both $72$."
      },
      {
       "n": "Do not write $\\pm$ here. For example, $(-2)^3 = -8$, not $8$."
      }
     ],
     "ans": "$x = 1, 2$"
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
   "id": "t1-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "From a graph",
   "stem": "The graph shows a cubic function.\n\n[[plot -5 4 -10 12 | fn 0.5(x+3)(x-1)(x-2) | pt -3,0 nw −3 | pt 1,0 sw 1 | pt 2,0 se 2 | pt 0,3 e (0, 3)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the function, $f(x)$, in factored form.",
     "sol": [
      {
       "p": "The $x$-intercepts give three factors. The point $(0, 3)$ then fixes the number in front."
      },
      {
       "w": "$f(x) = a(x + 3)(x - 1)(x - 2)$",
       "r": "Write a factor for each zero. Let $a$ be the leading coefficient.",
       "m": "M1",
       "rules": [
        [
         "Factor theorem",
         "$r$ is a zero of $f$ exactly when $x - r$ is a factor",
         "the zeros are $-3$, $1$ and $2$"
        ]
       ],
       "y": "The factor $x - r$ is $0$ at $x = r$, so the whole product is $0$ there."
      },
      {
       "w": "$3 = a(3)(-1)(-2) = 6a$",
       "r": "Put in $x = 0$ and $y = 3$.",
       "m": "M1"
      },
      {
       "w": "$a = \\dfrac12$, so $f(x) = \\dfrac12(x + 3)(x - 1)(x - 2)$",
       "r": "Divide by $6$ and write the function.",
       "m": "A1"
      },
      {
       "f": "[[plot -5 4 -10 12 | fn 0.5(x+3)(x-1)(x-2) | pt 0,3 e (0, 3) | tag -2.4,8 w a = ½]]",
       "c": ""
      },
      {
       "k": "The graph rises on the far right, which fits a positive leading coefficient."
      }
     ],
     "ans": "$f(x) = \\dfrac12(x + 3)(x - 1)(x - 2)$"
    }
   ],
   "marks": 3,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "t1-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Sketch from a description",
   "stem": "A cubic polynomial has a negative leading coefficient. Its only zeros are $-2$, which is a repeated root, and $1$. Its $y$-intercept is $4$.",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Sketch its graph.\n\n[[plot -5 4 -8 12 | grid]]",
     "sol": [
      {
       "p": "Turn each fact into a feature: what the ends do, how the curve meets each zero, and where it crosses the $y$-axis."
      },
      {
       "w": "Up on the left, down on the right",
       "r": "Use the odd degree and the negative coefficient.",
       "m": "A1",
       "rules": [
        [
         "End behavior",
         "even degree: both ends go the same way. Odd degree: opposite ways",
         "degree $3$, negative coefficient"
        ]
       ],
       "y": "An even power of a negative number is positive and an odd power is negative. The leading coefficient then keeps or flips the sign."
      },
      {
       "w": "Touches at $-2$ and crosses at $1$",
       "r": "Use the power of each factor: $(x + 2)^2$ and $(x - 1)$.",
       "m": "A1A1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "$x + 2$ is squared and $x - 1$ is not"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "[[plot -5 4 -8 12 | fn -(x+2)^2(x-1) | grid | pt -2,0 s −2 | pt 1,0 ne 1 | pt 0,4 ne (0, 4)]]",
       "r": "Join the features with one smooth curve through $(0, 4)$.",
       "m": "A1"
      },
      {
       "k": "The rule $-(x + 2)^2(x - 1)$ fits: at $x = 0$ it gives $-(4)(-1) = 4$."
      }
     ],
     "ans": "Touches at $(-2, 0)$, crosses at $(1, 0)$, passes through $(0, 4)$, falls on the right"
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
   "id": "t1-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Selling lamps",
   "stem": "A shop can sell $x$ hundred lamps if it sets the price at $75 - x^2$ dollars each. Its costs are $27x + 20$ hundred dollars.",
   "hint": "units",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Show that the profit, in hundreds of dollars, is $P(x) = 48x - x^3 - 20$.",
     "sol": [
      {
       "p": "Profit is money in minus money out. Money in is the number sold times the price."
      },
      {
       "w": "Revenue $= x(75 - x^2)$ hundred dollars",
       "r": "Multiply the number sold by the price.",
       "m": "M1",
       "rules": [
        [
         "Revenue",
         "revenue $=$ price $\\times$ number sold",
         "$x$ hundred lamps at $75 - x^2$ dollars"
        ]
       ],
       "y": "Every item sold brings in the price once."
      },
      {
       "w": "$P = x(75 - x^2) - (27x + 20)$",
       "r": "Subtract the costs.",
       "m": "M1"
      },
      {
       "w": "$P = 48x - x^3 - 20$",
       "r": "Expand and collect like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$75x - 27x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 1$: $100$ lamps at $\\$74$ bring $74$ hundred dollars, costs are $47$, and $74 - 47 = 27$."
      }
     ],
     "ans": "$P(x) = 48x - x^3 - 20$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Find the greatest profit and the number of lamps that gives it.",
     "sol": [
      {
       "p": "The greatest profit is the highest point of the profit graph for positive $x$."
      },
      {
       "w": "G-Solv MAX: $x = 4$, $P = 108$",
       "r": "Graph the model and find its maximum.",
       "m": "M1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "the highest point for $x > 0$"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "w": "$10\\,800$ dollars from selling $400$ lamps",
       "r": "Convert from hundreds.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 8 -40 130 | fn 48x-x^3-20 ; 0 7.4 | pt 4,108 n (4, 108) | pt 0.418,0 nw 0.42 | pt 6.71,0 ne 6.71 | step 1 20 | xl x (hundred lamps) | yl P (hundred dollars)]]",
       "c": ""
      },
      {
       "k": "Nearby values give less: $P(3) = 97$ and $P(5) = 95$."
      }
     ],
     "ans": "$\\$10\\,800$ from $400$ lamps"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Between which numbers of lamps does the shop make a profit?",
     "sol": [
      {
       "p": "A profit means $P(x) > 0$, so the ends of the range are the zeros of the graph."
      },
      {
       "w": "G-Solv ROOT: $x = 0.418$ and $x = 6.71$",
       "r": "Find the positive zeros.",
       "m": "M1"
      },
      {
       "w": "From $42$ to $670$ lamps",
       "r": "Keep whole lamps inside the two zeros.",
       "m": "A1",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "the zeros of $P$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "k": "$P(0.418) \\approx 0$ and $P(6.71) \\approx 0$, with $P(4) > 0$ between them."
      }
     ],
     "ans": "From $42$ to $670$ lamps"
    }
   ],
   "marks": 7,
   "pages": [
    19
   ],
   "calc": true
  },
  {
   "id": "t1-b-s-f8",
   "type": "frq",
   "level": "Multistage",
   "title": "A quartic, step by step",
   "stem": "$q(x) = x^4 + x^3 - 6x^2$",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor $q(x)$ completely.",
     "sol": [
      {
       "p": "All three terms share a power of $x$. After it comes out, an ordinary trinomial is left."
      },
      {
       "w": "$x^2(x^2 + x - 6)$",
       "r": "Take out $x^2$.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "the lowest power is $x^2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x^2(x + 3)(x - 2)$",
       "r": "Find the numbers with product $-6$ and sum $1$.",
       "m": "M1A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 3$, $q = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "The middle terms of the brackets are $3x$ and $-2x$, which add to $x$, as in $x^2 + x - 6$."
      }
     ],
     "ans": "$x^2(x + 3)(x - 2)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Solve $q(x) = 0$, and say which root is repeated.",
     "sol": [
      {
       "p": "Each factor gives a root, and the power of a factor shows how often its root counts."
      },
      {
       "w": "$x = 0$, $x = -3$ or $x = 2$",
       "r": "Set each factor of $x^2(x + 3)(x - 2)$ equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "three different factors"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$0$ is repeated",
       "r": "Look for the factor that is squared.",
       "m": "A1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "$x$ is squared"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "k": "Counting $0$ twice gives four roots, which matches the degree."
      }
     ],
     "ans": "$-3$, $0$ (repeated) and $2$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "State where $q(x) < 0$.",
     "sol": [
      {
       "p": "The factor $x^2$ is never negative, so the sign comes from the other two brackets."
      },
      {
       "w": "$(x + 3)(x - 2) < 0$ for $-3 < x < 2$",
       "r": "Find where the two brackets have opposite signs.",
       "m": "M1",
       "rules": [
        [
         "Sign between zeros",
         "a polynomial can only change sign at a zero",
         "the sign changes at $-3$ and at $2$, but not at $0$"
        ]
       ],
       "y": "The graph has no breaks, so it cannot get from above the axis to below without meeting it."
      },
      {
       "w": "$(-3, 0) \\cup (0, 2)$",
       "r": "Leave out $x = 0$, where $q(x)$ is $0$.",
       "m": "A1"
      },
      {
       "k": "$q(-1) = 1 - 1 - 6 = -6$ and $q(1) = -4$ are both negative."
      }
     ],
     "ans": "$(-3, 0) \\cup (0, 2)$"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Sketch $y = q(x)$.\n\n[[plot -5 4 -20 16 | grid]]",
     "sol": [
      {
       "p": "Use the roots and the sign of $q$. At the repeated root the curve must touch from below."
      },
      {
       "w": "Crosses at $-3$ and $2$, touches at $0$",
       "r": "Mark how the curve meets the axis at each root.",
       "m": "M1",
       "rules": [
        [
         "Repeated factor",
         "an even power of $x - r$ touches the axis at $r$, an odd power crosses",
         "$x^2$ makes the curve touch at $0$"
        ]
       ],
       "y": "An even power is never negative, so the sign of the product is the same on both sides of $r$."
      },
      {
       "w": "[[plot -5 4 -20 16 | fn x^4+x^3-6x^2 | grid | pt -3,0 sw −3 | pt 0,0 ne 0 | pt 2,0 se 2]]",
       "r": "Draw both ends going up, because the leading term is $x^4$.",
       "m": "A1"
      },
      {
       "k": "$q(-2) = 16 - 8 - 24 = -16$, so the left dip is deeper than the right one."
      }
     ],
     "ans": "Up at both ends, through $(-3, 0)$ and $(2, 0)$, touching at $(0, 0)$"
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
   "id": "t1-b-s-f9",
   "type": "frq",
   "level": "Multistage",
   "title": "Three linked lengths",
   "stem": "A box is $x$ cm high. Its length and height add to $12$ cm. Its width and height add to $9$ cm.\n\n[[solid box 8.6 5.6 3.4 | h x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the volume $V(x)$ in factored form and state the possible values of $x$.",
     "sol": [
      {
       "p": "Each sum gives one side in terms of $x$. Then every side must be longer than zero."
      },
      {
       "w": "Length $12 - x$, width $9 - x$, so $V = x(12 - x)(9 - x)$",
       "r": "Take $x$ from each sum, then multiply the three lengths.",
       "m": "A1",
       "rules": [
        [
         "Box volume",
         "$V = \\text{length} \\times \\text{width} \\times \\text{height}$",
         "length $12 - x$, width $9 - x$, height $x$"
        ]
       ],
       "y": "One layer of unit cubes covers the base, and the height counts the layers."
      },
      {
       "w": "$0 < x < 9$",
       "r": "Keep every length positive. The width reaches $0$ first.",
       "m": "R1"
      },
      {
       "k": "A height of $1$ gives a box $11$ by $8$ by $1$, and the sums $11 + 1$ and $8 + 1$ are right."
      }
     ],
     "ans": "$V = x(12 - x)(9 - x)$, $0 < x < 9$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Expand $V(x) = x(12 - x)(9 - x)$.",
     "sol": [
      {
       "p": "Multiply the two brackets first and keep the single $x$ for the end."
      },
      {
       "w": "$x(108 - 12x - 9x + x^2)$",
       "r": "Multiply the brackets term by term.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of $12 - x$ multiplies each term of $9 - x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x(x^2 - 21x + 108)$",
       "r": "Combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$-12x - 9x = -21x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$x^3 - 21x^2 + 108x$",
       "r": "Multiply each term by $x$.",
       "m": "A1"
      },
      {
       "k": "Replace the letter with $1$: the first form gives $88$, and so does $1 \\times 11 \\times 8$."
      }
     ],
     "ans": "$x^3 - 21x^2 + 108x$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Use a calculator to find the greatest volume.",
     "sol": [
      {
       "p": "The greatest volume is the top of the graph between $0$ and $9$. The calculator finds it directly."
      },
      {
       "w": "Graph $y = x(12 - x)(9 - x)$ for $0 < x < 9$, then G-Solv, MAX",
       "r": "Set the window to fit the possible values of $x$.",
       "m": "M1",
       "rules": [
        [
         "Local and global extrema",
         "a local maximum or minimum is the highest or lowest point near it, a global one is the highest or lowest on the whole domain",
         "the highest point for $0 < x < 9$"
        ]
       ],
       "y": "Nearby is a smaller set than everywhere, so a graph can have several local ones."
      },
      {
       "w": "$V = 164$ cm$^3$ $(163.7\\ldots)$ at $x = 3.39$ $(3.394\\ldots)$",
       "r": "Read both coordinates of the maximum.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 10 0 200 | fn x(12-x)(9-x) ; 0 9 | pt 3.394,163.7 n (3.39, 164) | xl x (cm) | yl V (cm³) | step 1 50]]",
       "c": ""
      },
      {
       "k": "The heights $3$ and $4$ give $162$ and $160$, both a little less."
      }
     ],
     "ans": "$164$ cm$^3$ at $x = 3.39$"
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
