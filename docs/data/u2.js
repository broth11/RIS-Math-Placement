window.UNITS=window.UNITS||{};
window.UNITS.u2={
 "id": "u2",
 "no": 2,
 "title": "Solving Quadratic, Root and Exponential Equations",
 "pages": [
  {
   "n": 1,
   "title": "Polynomials: vocabulary, adding and subtracting",
   "skills": "2.01, 2.02",
   "topic": "Polynomials",
   "uses": [
    "u1.1"
   ],
   "goal": "Name the parts of a polynomial, and add and subtract polynomials.",
   "blocks": [
    {
     "k": "text",
     "h": "The words",
     "t": "A **term** is a number, a variable, or a product of them, such as $-5x^2$. In that term the **coefficient** is $-5$. A **polynomial** is a sum of terms whose exponents are whole numbers: $0, 1, 2, 3, \\ldots$\n\n| Name ¦ Meaning ¦ Example\n| Monomial ¦ One term ¦ $7x^3$\n| Binomial ¦ Two terms ¦ $x^2 - 9$\n| Trinomial ¦ Three terms ¦ $2x^2 + 3x - 4$\n| Degree ¦ The largest exponent ¦ $4x^3 - x$ has degree 3\n| Leading coefficient ¦ The coefficient of the highest-degree term ¦ For $5 - 2x^2$ it is $-2$\n| Constant term ¦ The term with no variable ¦ For $5 - 2x^2$ it is $5$\n\n**Standard form** writes the terms from the highest degree to the lowest."
    },
    {
     "k": "ex",
     "h": "Read a polynomial",
     "t": "Write $4x - 7x^3 + 2$ in standard form. Then give its degree, leading coefficient and constant term.",
     "sol": [
      {
       "p": "Rearrange before reading anything off. With the highest power in front, the degree and the leading coefficient are easy to see."
      },
      {
       "w": "$-7x^3 + 4x + 2$",
       "r": "Order the terms by exponent, and keep each sign with its term.",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "the powers run $x^3$, then $x$, then the number"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "w": "Degree $3$, leading coefficient $-7$, constant term $2$",
       "r": "Read them from the standard form.",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         "the greatest exponent is $3$"
        ],
        [
         "Leading coefficient",
         "in standard form, the number in front of the first term, with its sign",
         "the first term is $-7x^3$"
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression.\nThe first term is the one with the greatest degree, however the terms were first written."
      },
      {
       "k": "At $x = 1$ the original gives $4 - 7 + 2 = -1$, and the reordered form gives $-7 + 4 + 2 = -1$."
      }
     ],
     "ans": "$-7x^3 + 4x + 2$"
    },
    {
     "k": "text",
     "h": "Adding and subtracting",
     "t": "Only **like terms** combine. Like terms have the same variable with the same exponent. Add their coefficients and leave the exponent alone: $3x^2 + 5x^2 = 8x^2$.\n\nTo subtract a polynomial, subtract **every** term in it. That changes the sign of each one."
    },
    {
     "k": "ex",
     "h": "Subtract a trinomial",
     "t": "Simplify $(5x^2 - 3x + 1) - (2x^2 + 4x - 6)$.",
     "sol": [
      {
       "p": "A minus sign before a bracket reaches every term inside. Deal with that first, then collect matching powers."
      },
      {
       "w": "$5x^2 - 3x + 1 - 2x^2 - 4x + 6$",
       "r": "The minus sign changes all three signs in the second bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-1$ multiplies each of the three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(5x^2 - 2x^2) + (-3x - 4x) + (1 + 6)$",
       "r": "Group like terms."
      },
      {
       "w": "$3x^2 - 7x + 7$",
       "r": "Add the coefficients in each group.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "one group each for $x^2$, $x$ and the numbers"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Try $x = 1$: the brackets are worth $3$ and $0$, a difference of $3$, and $3 - 7 + 7 = 3$."
      }
     ],
     "ans": "$3x^2 - 7x + 7$"
    },
    {
     "k": "trap",
     "h": "Watch out: unlike terms stay apart",
     "t": "$3x^2 + 2x$ cannot be written as $5x^3$. The two terms have different exponents. Try $x = 2$: the first is $16$ and the second is $40$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is the degree of $6x^2 - x^5 + 9$?",
     "opts": [
      {
       "t": "$5$",
       "fb": "The degree is the largest exponent, wherever that term is written.",
       "ok": true
      },
      {
       "t": "$7$",
       "fb": "Do not add exponents from different terms.",
       "ok": false,
       "y": "Added the exponents of two separate terms."
      },
      {
       "t": "$2$",
       "fb": "The first term is not always the highest. Look at all of the exponents.",
       "ok": false,
       "y": "Read the degree from whichever term was written first."
      },
      {
       "t": "$9$",
       "fb": "$9$ is the constant term. It is not an exponent.",
       "ok": false,
       "y": "Took the constant term for an exponent."
      }
     ],
     "sol": [
      {
       "p": "The degree belongs to the highest power, not to whichever term happens to be written first."
      },
      {
       "w": "$-x^5 + 6x^2 + 9$",
       "r": "Write it in standard form, from the highest exponent to the lowest.",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "the $x^5$ term moves to the front"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "w": "The degree is $5$",
       "r": "The degree is the largest exponent, wherever that term is written.",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         "the exponents are $5$, $2$ and $0$"
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
      },
      {
       "k": "For a large input such as $x = 10$, the power $x^5$ is $100{,}000$ and swamps $6x^2 = 600$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p1-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $(x^2 + 4x) - (x^2 - 3x)$?",
     "opts": [
      {
       "t": "$7x^2$",
       "fb": "Adding like terms does not change the exponent, and here the $x^2$ terms cancel.",
       "ok": false,
       "y": "Changed the exponent while adding like terms."
      },
      {
       "t": "$x$",
       "fb": "The second bracket has $-3x$. Subtracting it gives $+3x$.",
       "ok": false,
       "y": "Changed the sign of the first term only and left $-3x$ as it was."
      },
      {
       "t": "$2x^2 + x$",
       "fb": "The minus sign applies to $x^2$ too.",
       "ok": false,
       "y": "Added the two brackets instead of subtracting them."
      },
      {
       "t": "$7x$",
       "fb": "Subtracting $-3x$ adds $3x$, and the $x^2$ terms cancel.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Subtracting a bracket flips each sign inside it. Then see which terms survive."
      },
      {
       "w": "$x^2 + 4x - x^2 + 3x$",
       "r": "Subtracting changes both signs in the second bracket: $-(-3x) = +3x$.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-1$ multiplies both $x^2$ and $-3x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(1 - 1)x^2 + (4 + 3)x = 7x$",
       "r": "Combine like terms. The $x^2$ terms cancel.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "one group for $x^2$ and one for $x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Put $x = 2$ into the question: $12 - (-2) = 14$, which is $7 \\times 2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p1-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which pair are like terms?",
     "opts": [
      {
       "t": "$4x^2$ and $4y^2$",
       "fb": "The variables differ.",
       "ok": false,
       "y": "Matched the numbers and exponents but not the letters."
      },
      {
       "t": "$3x^2$ and $3x$",
       "fb": "The exponents differ, even though the coefficients match.",
       "ok": false,
       "y": "Matched the coefficients and ignored the exponents."
      },
      {
       "t": "$3x^2$ and $-8x^2$",
       "fb": "The variable and the exponent match. The coefficients can differ.",
       "ok": true
      },
      {
       "t": "$5x$ and $5$",
       "fb": "One has a variable and the other does not.",
       "ok": false,
       "y": "Thought a shared number makes two terms alike."
      }
     ],
     "sol": [
      {
       "p": "Compare the letter part of each pair, exponent included, and ignore the numbers in front."
      },
      {
       "w": "$3x^2$ and $-8x^2$ both have $x^2$",
       "r": "Like terms have the same variable with the same exponent."
      },
      {
       "w": "$3x^2 + (-8x^2) = (3 - 8)x^2 = -5x^2$",
       "r": "They combine into one term.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$p = 3$, $q = -8$, $n = 2$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 2$ the two terms are $12$ and $-32$, with total $-20 = -5 \\times 4$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p1-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You add two polynomials that each have degree $2$. What can you say about the degree of the sum?",
     "opts": [
      {
       "t": "It can be $3$",
       "fb": "Adding never creates a higher power.",
       "ok": false,
       "y": "Expected adding to raise a power."
      },
      {
       "t": "It is at most $2$, and it can be lower",
       "fb": "The $x^2$ terms can cancel, as in $(x^2 + x) + (-x^2 + 1) = x + 1$.",
       "ok": true
      },
      {
       "t": "It is always $4$",
       "fb": "Degrees add when you multiply, not when you add.",
       "ok": false,
       "y": "Added the degrees, which belongs to multiplying."
      },
      {
       "t": "It is always $2$",
       "fb": "Try $x^2$ and $-x^2 + 3$.",
       "ok": false,
       "y": "Forgot that the two highest terms can cancel each other."
      }
     ],
     "sol": [
      {
       "p": "Test the extreme case: can the two highest terms destroy each other?"
      },
      {
       "w": "$(ax^2 + \\cdots) + (dx^2 + \\cdots) = (a + d)x^2 + \\cdots$",
       "r": "Let $a$ and $d$ be the two leading coefficients. Adding creates no higher power.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$p = a$, $q = d$, $n = 2$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$(x^2 + x) + (-x^2 + 1) = x + 1$",
       "r": "If $a + d = 0$, the $x^2$ terms cancel and the degree is lower."
      },
      {
       "k": "Adding $x^2$ and $2x^2$ gives $3x^2$, still degree $2$, so both outcomes really happen."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Name and combine",
     "stem": "Let $A = 3x^2 - 5x + 2$ and $B = x^2 + 4x - 7$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $A + B$.",
       "sol": [
        {
         "p": "Line the two polynomials up by power, so each kind of term meets its partner."
        },
        {
         "w": "$(3x^2 + x^2) + (-5x + 4x) + (2 - 7)$",
         "r": "Group like terms. Keep each sign with its term.",
         "m": "M1"
        },
        {
         "w": "$4x^2 - x - 5$",
         "r": "Add the coefficients in each group.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$3 + 1$ squares, $-5 + 4$ of $x$, and $2 - 7$ as numbers"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 1$, $A = 0$ and $B = -2$, so the sum should be $-2$, and $4 - 1 - 5 = -2$."
        }
       ],
       "ans": "$4x^2 - x - 5$"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "State the leading coefficient of $A + B$.",
       "sol": [
        {
         "p": "The sum from part (a) is already in standard form, so its first term holds the answer."
        },
        {
         "w": "$4$",
         "r": "It is the coefficient of the term with the highest degree, $4x^2$.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficient",
           "in standard form, the number in front of the first term, with its sign",
           "the first term of $4x^2 - x - 5$"
          ]
         ],
         "y": "The first term is the one with the greatest degree, however the terms were first written."
        },
        {
         "k": "Of the three terms in the sum, only $4x^2$ reaches the power $2$."
        }
       ],
       "ans": "$4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u2-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Subtract and evaluate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $(4x^3 - 2x + 5) - (x^3 + 3x^2 - 2x - 1)$.",
       "sol": [
        {
         "p": "Open the second bracket carefully, since all four of its signs change. Then collect by power."
        },
        {
         "w": "$4x^3 - 2x + 5 - x^3 - 3x^2 + 2x + 1$",
         "r": "Change the sign of every term in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-1$ multiplies all four terms"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(4x^3 - x^3) - 3x^2 + (-2x + 2x) + (5 + 1)$",
         "r": "Group like terms.",
         "m": "A1"
        },
        {
         "w": "$3x^3 - 3x^2 + 6$",
         "r": "Combine each group. The $x$-terms cancel.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4 - 1$ cubes, and $-2x + 2x = 0$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "With $x = 1$ the brackets are $7$ and $1$, and the result gives $3 - 3 + 6 = 6$."
        }
       ],
       "ans": "$3x^3 - 3x^2 + 6$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the value of your answer when $x = -1$.",
       "sol": [
        {
         "p": "Use the short form from (a), and wrap the negative input in brackets so that the powers act on it."
        },
        {
         "w": "$3(-1)^3 - 3(-1)^2 + 6$",
         "r": "Substitute $x = -1$. Put brackets around the negative number.",
         "m": "M1"
        },
        {
         "w": "$= 3(-1) - 3(1) + 6 = 0$",
         "r": "$(-1)^3 = -1$ and $(-1)^2 = 1$.",
         "m": "A1",
         "rules": [
          [
           "Order of operations",
           "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
           "powers first, then multiply, then add"
          ]
         ],
         "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
        },
        {
         "k": "The unsimplified brackets are each worth $3$ at $-1$, so their difference is $0$ too."
        }
       ],
       "ans": "$0$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Find the missing side",
     "stem": "The perimeter of a triangle is $9x^2 + 2x + 4$. Two of its sides are $3x^2 - x + 5$ and $2x^2 + 6x - 3$.\n\n[[geo auto 270 160 | poly 0,0 10,0 3,5.5 | side 10,0 0,0 3x² − x + 5 | side 3,5.5 10,0 2x² + 6x − 3 | side 0,0 3,5.5 ?]]",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Find the third side.",
       "sol": [
        {
         "p": "The perimeter is the total of all three sides, so the unknown side is whatever is left after the known two."
        },
        {
         "w": "Third side $=$ perimeter $-$ (first side $+$ second side)",
         "r": "The perimeter is the sum of the three sides.",
         "m": "M1"
        },
        {
         "w": "$(3x^2 - x + 5) + (2x^2 + 6x - 3) = 5x^2 + 5x + 2$",
         "r": "Add the two known sides.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "squares, $x$-terms and numbers separately"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$9x^2 + 2x + 4 - 5x^2 - 5x - 2$",
         "r": "Subtract the sum. Change every sign in it.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-1$ multiplies all of $5x^2 + 5x + 2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$4x^2 - 3x + 2$",
         "r": "Combine like terms.",
         "m": "A1"
        },
        {
         "k": "Adding all three sides, $3x^2 + 2x^2 + 4x^2$ gives $9x^2$, the $x$-terms give $2x$ and the numbers $4$."
        }
       ],
       "ans": "$4x^2 - 3x + 2$"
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
   "title": "Multiplying polynomials and special products",
   "skills": "2.03, 2.04",
   "topic": "Polynomials",
   "uses": [
    1
   ],
   "goal": "Multiply polynomials, and use the three special product patterns.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "Every term in the first factor multiplies every term in the second. This is the distributive property used more than once.\n\nWhen you multiply powers of the same base, add the exponents: $x^2 \\cdot x^3 = x^5$, because there are five copies of $x$."
    },
    {
     "k": "ex",
     "h": "A monomial times a trinomial",
     "t": "Expand $-3x^2(2x^2 - x + 4)$.",
     "sol": [
      {
       "p": "The single term outside has to reach every term in the bracket, so expect three products."
      },
      {
       "w": "$-3x^2 \\cdot 2x^2 = -6x^4$",
       "r": "Multiply the coefficients and add the exponents.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = x$, $m = 2$, $n = 2$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$-3x^2 \\cdot (-x) = 3x^3$",
       "r": "Two negatives give a positive.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = x$, $m = 2$, $n = 1$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$-3x^2 \\cdot 4 = -12x^2$",
       "r": "Multiply by the last term."
      },
      {
       "f": "[[area 2x² −x 4 | −3x² | −6x⁴ 3x³ −12x²]]",
       "c": "Each box is the monomial times one term."
      },
      {
       "w": "$-6x^4 + 3x^3 - 12x^2$",
       "r": "Write the sum of the three products.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-3x^2$ times each of three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$ the question gives $-3 \\times 5 = -15$, and $-6 + 3 - 12 = -15$."
      }
     ],
     "ans": "$-6x^4 + 3x^3 - 12x^2$"
    },
    {
     "k": "ex",
     "h": "Two binomials",
     "t": "Expand $(2x + 3)(x - 5)$.",
     "sol": [
      {
       "p": "Each term of the first bracket must meet each term of the second, four products in all."
      },
      {
       "w": "$2x^2 - 10x + 3x - 15$",
       "r": "First, outer, inner, last: four products.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2x$ and $3$ each multiply $x - 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "f": "[[area x −5 | 2x 3 | 2x² −10x ; 3x −15]]",
       "c": "The four boxes are the four products."
      },
      {
       "w": "$2x^2 - 7x - 15$",
       "r": "Combine the two middle terms.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$-10x$ and $3x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 5$ the second bracket is $0$, and indeed $50 - 35 - 15 = 0$."
      }
     ],
     "ans": "$2x^2 - 7x - 15$"
    },
    {
     "k": "text",
     "h": "Special products",
     "t": "Three products come up so often that their patterns are worth knowing.\n\n$$(a+b)^2 = a^2 + 2ab + b^2$$\n\n$$(a-b)^2 = a^2 - 2ab + b^2$$\n\n$$(a+b)(a-b) = a^2 - b^2$$\n\n[[area a b | a b | a² ab ; ab b²]]\n\nThis square has side $a + b$. Its four parts are $a^2$, $ab$, $ab$ and $b^2$, which is the first pattern.\n\nIn the third pattern the two middle terms are opposites, so they cancel."
    },
    {
     "k": "ex",
     "h": "Use a pattern",
     "t": "Expand $(3x - 4)^2$.",
     "sol": [
      {
       "p": "This is a binomial times itself. Its pattern saves writing four products, as long as the whole of $3x$ is squared."
      },
      {
       "w": "$(3x)^2 - 2(3x)(4) + 4^2$",
       "r": "Match the expression to the square pattern and substitute.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3x$, $b = 4$, with the minus sign"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$9x^2 - 24x + 16$",
       "r": "Work out each term. Square the $3$ as well as the $x$.",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$(3x)^2 = 3^2 x^2$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "k": "At $x = 1$ the bracket is $-1$, so its square is $1$, and $9 - 24 + 16 = 1$."
      }
     ],
     "ans": "$9x^2 - 24x + 16$"
    },
    {
     "k": "trap",
     "h": "Watch out: the middle term",
     "t": "$(x + 3)^2$ is **not** $x^2 + 9$. It means $(x+3)(x+3)$, which is $x^2 + 6x + 9$. Test $x = 1$: the true value is $16$, not $10$.\n\n[[area x 3 | x 3 | x² 3x ; 3x 9]]\n\nThe two boxes of $3x$ are the part that $x^2 + 9$ leaves out."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p2-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is equal to $(x - 6)^2$?",
     "opts": [
      {
       "t": "$x^2 - 12x - 36$",
       "fb": "A square of a number is never negative: $(-6)^2 = 36$.",
       "ok": false,
       "y": "Squared $-6$ to a negative number."
      },
      {
       "t": "$x^2 + 36$",
       "fb": "Squaring a binomial creates a middle term.",
       "ok": false,
       "y": "Squared each term on its own and lost the middle term."
      },
      {
       "t": "$x^2 - 12x + 36$",
       "fb": "The middle term is twice the product, and the last term is $(-6)^2 = 36$.",
       "ok": true
      },
      {
       "t": "$x^2 - 36$",
       "fb": "That is $(x - 6)(x + 6)$.",
       "ok": false,
       "y": "Used the sum-times-difference pattern on a square."
      }
     ],
     "sol": [
      {
       "p": "Squaring a bracket means multiplying two copies of it, so cross terms have to appear."
      },
      {
       "f": "[[area x −6 | x −6 | x² −6x ; −6x 36]]",
       "c": "The middle parts add to −12x."
      },
      {
       "w": "$(x - 6)(x - 6)$",
       "r": "Squaring means multiplying the bracket by itself."
      },
      {
       "w": "$x^2 - 6x - 6x + 36$",
       "r": "Write all four products.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of one bracket meets both of the other"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 - 12x + 36$",
       "r": "Combine the middle terms.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 6$ gives the same result"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "At $x = 6$ the square is $0$, and $36 - 72 + 36 = 0$ agrees."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p2-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which product has **no** $x$-term after you simplify?",
     "opts": [
      {
       "t": "$(x + 7)(x - 2)$",
       "fb": "The middle terms are $-2x$ and $7x$, which do not cancel.",
       "ok": false,
       "y": "Took opposite signs as enough, although the two numbers differ in size."
      },
      {
       "t": "$(2x + 7)(2x - 7)$",
       "fb": "A sum times a difference makes middle terms that cancel.",
       "ok": true
      },
      {
       "t": "$(2x + 7)^2$",
       "fb": "A square has a middle term, here $28x$.",
       "ok": false,
       "y": "Expected squaring to leave only the two squares."
      },
      {
       "t": "$(x - 7)(x - 7)$",
       "fb": "Both middle terms are negative, so they add.",
       "ok": false,
       "y": "Expected two negative middle terms to cancel."
      }
     ],
     "sol": [
      {
       "p": "Middle terms vanish only when they are opposites. Look for matching numbers with opposite signs."
      },
      {
       "f": "[[area 2x −7 | 2x 7 | 4x² −14x ; 14x −49]]",
       "c": "The middle parts add to 0."
      },
      {
       "w": "$(2x + 7)(2x - 7) = 4x^2 - 14x + 14x - 49$",
       "r": "Expand to see why: the $x$-terms cancel.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "four products"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$4x^2 - 49$",
       "r": "A sum times a difference has no middle term.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 2x$, $b = 7$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "The other three products have middle terms $28x$, $5x$ and $-14x$, so none of them qualifies."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p2-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "To expand $(x + 2)(x^2 - 3x + 5)$, how many products do you write before combining like terms?",
     "opts": [
      {
       "t": "$2$",
       "fb": "Each term in the first bracket must multiply all three terms in the second.",
       "ok": false,
       "y": "Counted only the terms of the first bracket."
      },
      {
       "t": "$6$",
       "fb": "Two terms times three terms gives six products.",
       "ok": true
      },
      {
       "t": "$5$",
       "fb": "Multiply the numbers of terms, do not add them.",
       "ok": false,
       "y": "Added the numbers of terms instead of multiplying them."
      },
      {
       "t": "$3$",
       "fb": "That covers only $x$. The $2$ must multiply all three terms too.",
       "ok": false,
       "y": "Used only one term of the first bracket."
      }
     ],
     "sol": [
      {
       "p": "Count the possible pairs, taking one term from each bracket."
      },
      {
       "f": "[[area x² −3x 5 | x 2 | x³ −3x² 5x ; 2x² −6x 10]]",
       "c": "There are 2 × 3 = 6 parts."
      },
      {
       "w": "$2 \\times 3 = 6$",
       "r": "Each of the two terms multiplies each of the three terms.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x$ and $2$ each multiply the whole trinomial"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^3 - 3x^2 + 5x + 2x^2 - 6x + 10$",
       "r": "Write the six products."
      },
      {
       "w": "$x^3 - x^2 - x + 10$",
       "r": "Then combine like terms.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$-3x^2 + 2x^2$ and $5x - 6x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 1$ the brackets give $3 \\times 3 = 9$, and $1 - 1 - 1 + 10 = 9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p2-m4",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $(5x^3)(2x^4)$?",
     "opts": [
      {
       "t": "$10x^{12}$",
       "fb": "Exponents add when you multiply powers. They multiply for a power of a power.",
       "ok": false,
       "y": "Multiplied the exponents instead of adding them."
      },
      {
       "t": "$7x^{12}$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": false,
       "y": "Added the coefficients and also multiplied the exponents."
      },
      {
       "t": "$7x^7$",
       "fb": "The coefficients multiply.",
       "ok": false,
       "y": "Added the coefficients instead of multiplying them."
      },
      {
       "t": "$10x^7$",
       "fb": "Multiply the coefficients and add the exponents.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The numbers and the powers are two separate jobs, and each follows its own operation."
      },
      {
       "w": "$5 \\cdot 2 \\cdot x^3 \\cdot x^4$",
       "r": "Group the numbers and the powers."
      },
      {
       "w": "$10x^{3 + 4} = 10x^7$",
       "r": "Multiply the coefficients and add the exponents.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$a = x$, $m = 3$, $n = 4$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "k": "At $x = 2$ the factors are $40$ and $32$, and $40 \\times 32 = 1280 = 10 \\times 128$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Expand",
     "stem": "Expand and simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$4x(3x - 5)$",
       "sol": [
        {
         "p": "One term outside and two inside, so there are two products to find."
        },
        {
         "f": "[[area 3x −5 | 4x | 12x² −20x]]",
         "c": ""
        },
        {
         "w": "$4x \\cdot 3x + 4x \\cdot (-5)$",
         "r": "Multiply each term in the bracket by $4x$.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$a = 4x$, $b = 3x$, $c = 5$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$12x^2 - 20x$",
         "r": "Multiply the coefficients, with $x \\cdot x = x^2$.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$a = x$, $m = 1$, $n = 1$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "k": "Divide back: $12x^2 \\div 4x = 3x$ and $-20x \\div 4x = -5$, the two terms of the bracket."
        }
       ],
       "ans": "$12x^2 - 20x$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(x + 4)(x + 7)$",
       "sol": [
        {
         "p": "Expect four products, two of which turn out to be like terms."
        },
        {
         "f": "[[area x 7 | x 4 | x² 7x ; 4x 28]]",
         "c": ""
        },
        {
         "w": "$x^2 + 7x + 4x + 28$",
         "r": "Multiply each term by each term. There are four products.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$x$ and $4$ each multiply $x + 7$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x^2 + 11x + 28$",
         "r": "Combine $7x + 4x$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$7x$ and $4x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = -4$ the first bracket is zero, and $16 - 44 + 28$ is zero too."
        }
       ],
       "ans": "$x^2 + 11x + 28$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use the patterns",
     "stem": "Expand and simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(5x + 2)^2$",
       "sol": [
        {
         "p": "A squared binomial can be done with the pattern or by writing both brackets. The two routes must agree."
        },
        {
         "h": "Method 1: Use the pattern"
        },
        {
         "w": "$(5x)^2 + 2(5x)(2) + 2^2$",
         "r": "Substitute $5x$ and $2$ into the square pattern.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 5x$, $b = 2$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$25x^2 + 20x + 4$",
         "r": "Work out each term.",
         "m": "A1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$(5x)^2 = 5^2 x^2$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "h": "Method 2: Multiply the brackets"
        },
        {
         "w": "$(5x + 2)(5x + 2) = 25x^2 + 10x + 10x + 4$",
         "r": "Write the square as a product, then expand.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$25x^2 + 20x + 4$",
         "r": "Combine $10x + 10x$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$10x$ and $10x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "h": "Then"
        },
        {
         "f": "[[area 5x 2 | 5x 2 | 25x² 10x ; 10x 4]]",
         "c": ""
        },
        {
         "k": "At $x = -1$ the bracket is $-3$, its square is $9$, and $25 - 20 + 4 = 9$."
        }
       ],
       "ans": "$25x^2 + 20x + 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(x + 3)(x - 3) - (x - 1)^2$",
       "sol": [
        {
         "p": "Expand the two products separately, then subtract the whole of the second result, kept in brackets."
        },
        {
         "w": "$(x + 3)(x - 3) = x^2 - 3^2 = x^2 - 9$",
         "r": "Multiply the sum by the difference.",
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
         "w": "$(x - 1)^2 = x^2 - 2x + 1$",
         "r": "Expand the square.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 1$, with the minus sign"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 - 9 - x^2 + 2x - 1 = 2x - 10$",
         "r": "Subtract every term of the square, then combine like terms.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-1$ multiplies all of $x^2 - 2x + 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "Try $x = 5$: the question gives $8 \\times 2 - 16 = 0$, and $2(5) - 10 = 0$."
        }
       ],
       "ans": "$2x - 10$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A frame around a photo",
     "stem": "A photo is $x + 6$ cm long and $x + 2$ cm wide. A frame $2$ cm wide goes all the way around it.\n\n[[geo auto 270 190 | poly 0,0 17,0 17,13 0,13 | part 3,3 14,3 14,10 3,10 | side 3,10 14,10 x + 6 | side 14,10 14,3 x + 2 | name 8.5,5.9 photo | seg 8.5,0 8.5,3 | tag 8.5,1.5 e 2 cm]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the area of the frame only, in simplest form.",
       "sol": [
        {
         "p": "The frame is what is left when the photo is cut out of the larger outer rectangle."
        },
        {
         "f": "[[geo auto 270 200 | poly 0,0 17,0 17,13 0,13 | part 3,3 14,3 14,10 3,10 | name 8.5,6.5 photo | dim 3,0 0,0 2 | dim 14,0 3,0 x + 6 | dim 17,0 14,0 2 | dim 17,3 17,0 2 | dim 17,10 17,3 x + 2 | dim 17,13 17,10 2 | seg 1.5,-2.55 1.5,-2.55 | seg 8.5,-2.55 8.5,-2.55 | seg 15.5,-2.55 15.5,-2.55 | seg 19.55,1.5 19.55,1.5 | seg 19.55,6.5 19.55,6.5 | seg 19.55,11.5 19.55,11.5]]",
         "c": "The frame adds $2$ cm at both ends of each side."
        },
        {
         "w": "Outer length $x + 6 + 4 = x + 10$, outer width $x + 2 + 4 = x + 6$",
         "r": "The frame adds $2$ cm at both ends of each side.",
         "m": "M1"
        },
        {
         "w": "$(x + 10)(x + 6) - (x + 6)(x + 2) = (x^2 + 16x + 60) - (x^2 + 8x + 12)$",
         "r": "Subtract the area of the photo from the outer area, then expand.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "one for the outer edge and one for the photo"
          ],
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "used to expand each pair of brackets"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each.\n$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$8x + 48$ cm²",
         "r": "Subtract every term and combine.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$16x - 8x$ and $60 - 12$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "Cut the frame into strips: two of $2$ by $x + 10$ and two of $2$ by $x + 2$ total $8x + 48$."
        }
       ],
       "ans": "$8x + 48$ cm²"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The frame has an area of $96$ cm². Find $x$.",
       "sol": [
        {
         "p": "Part (a) gives the frame's area in terms of $x$, so set that expression equal to the number given."
        },
        {
         "w": "$8x + 48 = 96$",
         "r": "Set the area of the frame equal to $96$.",
         "m": "M1"
        },
        {
         "w": "$8x = 48$, so $x = 6$",
         "r": "Subtract $48$, then divide by $8$.",
         "m": "A1"
        },
        {
         "k": "With $x = 6$ the outer rectangle is $16 \\times 12 = 192$ and the photo $12 \\times 8 = 96$, leaving $96$."
        }
       ],
       "ans": "$x = 6$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 3,
   "title": "The zero-product property and common factors",
   "skills": "2.05, 2.06",
   "topic": "Solving by factoring",
   "uses": [
    2,
    "u1.4"
   ],
   "goal": "Solve equations that are already factored, and factor out the greatest common factor.",
   "blocks": [
    {
     "k": "text",
     "h": "Why zero is special",
     "t": "If two numbers multiply to $0$, at least one of them is $0$. No other number works this way: two numbers can multiply to $6$ in many ways.\n\nSo if $(x - 2)(x + 5) = 0$, then $x - 2 = 0$ or $x + 5 = 0$. Each factor gives a solution.\n\nA solution of $f(x) = 0$ is where the graph of $y = f(x)$ crosses the $x$-axis.\n\n[[desmos roots]]"
    },
    {
     "k": "ex",
     "h": "A factored equation",
     "t": "Solve $x(2x - 7)(x + 4) = 0$.",
     "sol": [
      {
       "p": "The left side is already factored and the right side is zero, so take the factors one at a time."
      },
      {
       "w": "$x = 0$ or $2x - 7 = 0$ or $x + 4 = 0$",
       "r": "Set every factor equal to zero, including the $x$ in front.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "three factors: $x$, $2x - 7$ and $x + 4$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 0$, $x = \\tfrac{7}{2}$, $x = -4$",
       "r": "Solve each one."
      },
      {
       "f": "[[plot -6 6 -40 40 | grid | fn x(2x-7)(x+4) | pt -4,0 nw (−4, 0) | pt 0,0 ne (0, 0) | pt 3.5,0 se 7/2]]",
       "c": "The graph of $y = x(2x - 7)(x + 4)$ meets the $x$-axis at the three solutions."
      },
      {
       "k": "At $x = \\tfrac72$ the middle factor is $0$, at $x = -4$ the last one is, and $x = 0$ kills the first."
      }
     ],
     "ans": "$x = 0,\\ \\tfrac{7}{2},\\ -4$"
    },
    {
     "k": "text",
     "h": "The greatest common factor",
     "t": "Factoring is expanding backwards. The **greatest common factor** (GCF) is the biggest number and the highest power of the variable that divide every term."
    },
    {
     "k": "ex",
     "h": "Factor and solve",
     "t": "Solve $6x^3 = 15x^2$.",
     "sol": [
      {
       "p": "Powers of $x$ sit on both sides. Gather them on one side and factor, since dividing by $x$ would throw a solution away."
      },
      {
       "w": "$6x^3 - 15x^2 = 0$",
       "r": "Move everything to one side so that the other side is zero."
      },
      {
       "w": "$3x^2(2x - 5) = 0$",
       "r": "The GCF of $6x^3$ and $15x^2$ is $3x^2$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "the number $3$ with the lower power $x^2$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$3x^2 = 0$ or $2x - 5 = 0$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = 3x^2$, $q = 2x - 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 0$ or $x = \\tfrac{5}{2}$",
       "r": "Solve each equation."
      },
      {
       "k": "At $x = \\tfrac52$ both sides of $6x^3 = 15x^2$ equal $93.75$, and at $0$ both vanish."
      }
     ],
     "ans": "$x = 0$ or $x = \\tfrac{5}{2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: do not divide by the variable",
     "t": "Dividing $x^2 = 4x$ by $x$ gives $x = 4$ and loses the solution $x = 0$. Move everything to one side and factor instead: $x(x - 4) = 0$.\n\n[[plot -2 6 -4 22 | grid | 1,0,0 | dash 4,0 | pt 0,0 se (0, 0) | pt 4,16 nw (4, 16)]]\n\nThe graphs of $y = x^2$ and $y = 4x$ (dashed) meet twice, so there are two solutions."
    }
   ],
   "graphs": {
    "roots": {
     "cap": "y = (x − a)(x − b). Drag a and b and watch where the curve crosses the x-axis.",
     "view": [
      -8.0,
      8.0,
      -14.0,
      10.0
     ],
     "items": [
      {
       "latex": "y=(x-a)(x-b)",
       "color": "blue"
      },
      {
       "latex": "a=2",
       "slider": [
        -6.0,
        6.0,
        1.0
       ]
      },
      {
       "latex": "b=-3",
       "slider": [
        -6.0,
        6.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "u2-p3-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why can you not solve $(x - 1)(x - 2) = 6$ by setting each factor equal to $6$?",
     "opts": [
      {
       "t": "Because $6$ is even",
       "fb": "Evenness has nothing to do with it.",
       "ok": false,
       "y": "Thought the parity of the number mattered."
      },
      {
       "t": "Because there is only one solution",
       "fb": "This equation has two solutions, $x = 4$ and $x = -1$.",
       "ok": false,
       "y": "Assumed, without solving, that only one value works."
      },
      {
       "t": "Two numbers can multiply to $6$ without either being $6$",
       "fb": "For example $2 \\times 3$. Only a product of zero forces one factor to have a set value.",
       "ok": true
      },
      {
       "t": "Because the factors are both linear",
       "fb": "The method needs a zero on one side, whatever the factors are.",
       "ok": false,
       "y": "Blamed the kind of factors rather than the number on the right."
      }
     ],
     "sol": [
      {
       "p": "Ask what is special about a product of zero that no other product has."
      },
      {
       "w": "$x^2 - 3x + 2 = 6$",
       "r": "The rule needs a product of $0$, so expand first.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "four products from the two brackets"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 - 3x - 4 = 0$",
       "r": "Subtract $6$ from both sides to make one side zero."
      },
      {
       "w": "$(x - 4)(x + 1) = 0$, so $x = 4$ or $x = -1$",
       "r": "Now each factor can be set equal to $0$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$, $q = 1$"
        ],
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 4$, $q = x + 1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -4 7 -4 11 | grid | fn (x-1)*(x-2) | ha 6 | pt -1,6 w (−1, 6) | pt 4,6 e (4, 6)]]",
       "c": "The solutions are where the curve reaches the height $6$."
      },
      {
       "k": "At $x = -1$ the original factors are $-2$ and $-3$: the product is $6$, yet neither equals $6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p3-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to solve $x^2 = 9x$?",
     "opts": [
      {
       "t": "Take the square root of both sides",
       "fb": "The right side still contains $x$, so this does not isolate it.",
       "ok": false,
       "y": "Took a root although $x$ still sat on the other side."
      },
      {
       "t": "Subtract $9x$ from both sides",
       "fb": "With zero on one side you can factor out $x$ and keep both solutions.",
       "ok": true
      },
      {
       "t": "Set $x = 9x$",
       "fb": "That is not a step that follows from the equation.",
       "ok": false,
       "y": "Set the two sides of the equation against each other as factors."
      },
      {
       "t": "Divide both sides by $x$",
       "fb": "This loses the solution $x = 0$.",
       "ok": false,
       "y": "Divided by a quantity that could be zero."
      }
     ],
     "sol": [
      {
       "p": "The unknown is on both sides, so choose a first move that cannot lose a solution."
      },
      {
       "w": "$x^2 - 9x = 0$",
       "r": "Subtract $9x$ from both sides, so that one side is zero."
      },
      {
       "w": "$x(x - 9) = 0$",
       "r": "Take out the common factor $x$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "both terms contain $x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x = 0$ or $x = 9$",
       "r": "Dividing by $x$ at the start would lose $x = 0$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x$, $q = x - 9$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -3 12 -24 20 | grid | fn x^2-9*x | pt 0,0 ne (0, 0) | pt 9,0 nw (9, 0)]]",
       "c": "The graph of $y = x^2 - 9x$ crosses the $x$-axis twice, so $x = 0$ must not be lost."
      },
      {
       "k": "The value $0$ satisfies $x^2 = 9x$ but would be impossible after dividing by $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is the GCF of $12x^4y$ and $18x^2y^3$?",
     "opts": [
      {
       "t": "$36x^4y^3$",
       "fb": "That is the least common multiple.",
       "ok": false,
       "y": "Found the least common multiple instead."
      },
      {
       "t": "$2x^2y$",
       "fb": "$3$ also divides both numbers.",
       "ok": false,
       "y": "Stopped at a common factor that is not the greatest."
      },
      {
       "t": "$6x^4y^3$",
       "fb": "Those are the highest powers. $x^4$ does not divide $18x^2y^3$.",
       "ok": false,
       "y": "Took the highest powers, which do not divide both terms."
      },
      {
       "t": "$6x^2y$",
       "fb": "Take the largest common number and the lowest power of each shared variable.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Treat the numbers and each letter separately. A common factor has to fit inside both terms."
      },
      {
       "w": "Numbers: the largest common factor of $12$ and $18$ is $6$",
       "r": "Find the number first."
      },
      {
       "w": "$x$: the lower power is $x^2$. $\\;y$: the lower power is $y$",
       "r": "Take the lowest power of each shared variable.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$6$ with $x^2$ and $y$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$12x^4y = 6x^2y \\cdot 2x^2$ and $18x^2y^3 = 6x^2y \\cdot 3y^2$",
       "r": "Check that $6x^2y$ divides both."
      },
      {
       "k": "The leftovers $2x^2$ and $3y^2$ share nothing more, so no larger factor exists."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p3-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "A polynomial is $p(x) = (x + 3)(x - 5)$. Where does the graph of $y = p(x)$ cross the $x$-axis?",
     "opts": [
      {
       "t": "At $x = 2$",
       "fb": "That is the sum of the roots.",
       "ok": false,
       "y": "Added the two roots."
      },
      {
       "t": "At $x = -3$ and $x = 5$",
       "fb": "Each crossing is where one factor is zero.",
       "ok": true
      },
      {
       "t": "At $x = -15$",
       "fb": "That is the value of $p(0)$, where the graph crosses the $y$-axis.",
       "ok": false,
       "y": "Found where the graph meets the other axis."
      },
      {
       "t": "At $x = 3$ and $x = -5$",
       "fb": "The solution of $x + 3 = 0$ is $-3$.",
       "ok": false,
       "y": "Copied the numbers from the brackets without solving."
      }
     ],
     "sol": [
      {
       "p": "The graph meets the $x$-axis exactly where its height $p(x)$ is zero."
      },
      {
       "f": "[[plot -5 7 -18 12 | fn (x+3)(x-5) | pt -3,0 sw (−3, 0) | pt 5,0 se (5, 0)]]",
       "c": ""
      },
      {
       "w": "$(x + 3)(x - 5) = 0$",
       "r": "The graph crosses the $x$-axis where $y = 0$.",
       "rules": [
        [
         "Zeros of a function",
         "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
         "$f$ is the polynomial $p$"
        ]
       ],
       "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
      },
      {
       "w": "$x + 3 = 0$ or $x - 5 = 0$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 3$, $q = x - 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = -3$ or $x = 5$",
       "r": "Solve each equation. The signs change."
      },
      {
       "k": "Substituting, $p(-3) = 0 \\times (-8) = 0$ and $p(5) = 8 \\times 0 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factored already",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(x - 8)(x + 1) = 0$",
       "sol": [
        {
         "p": "A product equals zero, so each bracket gives its own small equation."
        },
        {
         "w": "$x - 8 = 0$ or $x + 1 = 0$",
         "r": "The product is $0$, so at least one factor is $0$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 8$, $q = x + 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 8$ or $x = -1$",
         "r": "Solve each equation.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 10 -23 12 | fn (x-8)(x+1) | pt -1,0 sw (−1, 0) | pt 8,0 se (8, 0)]]",
         "c": ""
        },
        {
         "k": "Expanded, the expression is $x^2 - 7x - 8$, and $64 - 56 - 8 = 0$ while $1 + 7 - 8 = 0$."
        }
       ],
       "ans": "$x = 8$ or $x = -1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$(3x + 2)(2x - 9) = 0$",
       "sol": [
        {
         "p": "The idea is unchanged, but each small equation takes two moves because $x$ has a coefficient."
        },
        {
         "w": "$3x + 2 = 0$ or $2x - 9 = 0$",
         "r": "Set each factor equal to zero.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 3x + 2$, $q = 2x - 9$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$3x = -2$ or $2x = 9$, so $x = -\\tfrac{2}{3}$ or $x = \\tfrac{9}{2}$",
         "r": "Solve each equation in two steps.",
         "m": "A1"
        },
        {
         "f": "[[plot -2 6 -45 20 | fn (3x+2)(2x-9) | pt -0.667,0 sw −2/3 | pt 4.5,0 se 9/2]]",
         "c": ""
        },
        {
         "k": "The first answer turns $3x + 2$ into $-2 + 2$, and the second turns $2x - 9$ into $9 - 9$."
        }
       ],
       "ans": "$x = -\\tfrac{2}{3}$ or $x = \\tfrac{9}{2}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor out the GCF, then solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $8x^3 - 20x^2 + 4x$ completely.",
       "sol": [
        {
         "p": "Look for the biggest piece that all three terms share, number and letter together."
        },
        {
         "w": "GCF $= 4x$",
         "r": "$4$ is the largest number that divides $8$, $20$ and $4$. The lowest power is $x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$4$ with $x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$4x(2x^2 - 5x + 1)$",
         "r": "Divide each term by $4x$. The last term is $4x \\div 4x = 1$, not $0$.",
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
         "k": "Multiplying back, $4x$ times $2x^2$, $-5x$ and $1$ rebuilds all three terms."
        }
       ],
       "ans": "$4x(2x^2 - 5x + 1)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $5x^2 = -35x$.",
       "sol": [
        {
         "p": "Resist cancelling an $x$. Bring everything to one side, then factor."
        },
        {
         "w": "$5x^2 + 35x = 0$",
         "r": "Add $35x$ to both sides, so that one side is zero.",
         "m": "M1"
        },
        {
         "w": "$5x(x + 7) = 0$",
         "r": "Take out the GCF, $5x$.",
         "m": "A1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$5$ with $x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$x = 0$ or $x = -7$",
         "r": "Set each factor equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 5x$, $q = x + 7$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -9 4 -30 300 | fn 5x^2 | dash -35,0 | pt -7,245 e x = −7 | pt 0,0 nw x = 0]]",
         "c": ""
        },
        {
         "k": "At $x = -7$ each side of the original is $245$, and at $0$ each side is $0$."
        }
       ],
       "ans": "$x = 0$ or $x = -7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A ball thrown upwards",
     "stem": "The height of a ball $t$ seconds after it is thrown is $h(t) = 20t - 5t^2$ meters.\n\n[[plot 0 5 0 24 | fn 20x-5x^2 ; 0 4 | noxt | noyt | xl time t (s) | yl height h (m)]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "When is the ball at ground level?",
       "sol": [
        {
         "p": "\"At ground level\" means a height of zero. That turns the question into an equation that factors."
        },
        {
         "w": "$20t - 5t^2 = 0$",
         "r": "At ground level the height is $0$.",
         "m": "M1"
        },
        {
         "w": "$5t(4 - t) = 0$",
         "r": "Take out the GCF, $5t$.",
         "m": "A1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$5$ with $t$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$t = 0$ s or $t = 4$ s",
         "r": "Set each factor equal to zero. These are the throw and the landing.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 5t$, $q = 4 - t$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot 0 5 0 24 | fn 20x-5x^2 ; 0 4 | pt 0,0 ne | pt 4,0 ne (4, 0) | xl time t (s) | yl height h (m)]]",
         "c": ""
        },
        {
         "k": "Halfway between, at $t = 2$, the ball is $20$ m up, so it is in the air from $0$ to $4$."
        }
       ],
       "ans": "At $t = 0$ s and $t = 4$ s"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A student solves $20t - 5t^2 = 15$ by writing $5t(4 - t) = 15$, so $5t = 15$ or $4 - t = 15$. Explain the mistake and solve correctly.",
       "sol": [
        {
         "p": "The student used the zero idea on a product that is not zero. Make one side zero first."
        },
        {
         "w": "The product is $15$, not $0$, so the factors cannot be set equal to $15$",
         "r": "Only a product of $0$ forces one of the factors to have a set value.",
         "m": "R1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "it needs $pq = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$-5t^2 + 20t - 15 = 0$, so $-5(t^2 - 4t + 3) = 0$",
         "r": "Subtract $15$ from both sides, then take out $-5$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$-5$ divides all three terms"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$-5(t - 1)(t - 3) = 0$, so $t = 1$ s or $t = 3$ s",
         "r": "Two numbers with product $3$ and sum $-4$ are $-1$ and $-3$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -1$, $q = -3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "f": "[[plot 0 5 0 24 | fn 20x-5x^2 ; 0 4 | ha 15 | pt 1,15 nw 1 | pt 3,15 ne 3 | xl time t (s) | yl height h (m)]]",
         "c": ""
        },
        {
         "k": "The formula for the height gives $20 - 5 = 15$ at $t = 1$ and $60 - 45 = 15$ at $t = 3$."
        }
       ],
       "ans": "$t = 1$ s or $t = 3$ s"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Factoring x² + bx + c",
   "skills": "2.07",
   "topic": "Solving by factoring",
   "uses": [
    3
   ],
   "goal": "Factor trinomials with a leading coefficient of 1, and use the factors to solve equations.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "Expand $(x + p)(x + q)$ and you get $x^2 + (p + q)x + pq$. So to factor $x^2 + bx + c$, find two numbers that **multiply to** $c$ and **add to** $b$.\n\n| Signs ¦ The two numbers\n| $c > 0$ and $b > 0$ ¦ Both positive\n| $c > 0$ and $b < 0$ ¦ Both negative\n| $c < 0$ ¦ Opposite signs, and the larger size has the sign of $b$"
    },
    {
     "k": "ex",
     "h": "Both negative",
     "t": "Factor $x^2 - 9x + 20$.",
     "sol": [
      {
       "p": "Read the signs first. A positive constant with a negative middle term points to two negative numbers."
      },
      {
       "w": "Multiply to $20$, add to $-9$",
       "r": "The product is positive and the sum negative, so both numbers are negative."
      },
      {
       "w": "$-4$ and $-5$",
       "r": "$(-4)(-5) = 20$ and $-4 + (-5) = -9$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$, $q = -5$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[area x −5 | x −4 | x² −5x ; −4x 20]]",
       "c": "The two boxes with $x$ add to $-9x$."
      },
      {
       "k": "Substituting $x = 4$ gives $16 - 36 + 20 = 0$, as it should when $x - 4$ is a factor."
      }
     ],
     "ans": "$(x - 4)(x - 5)$"
    },
    {
     "k": "ex",
     "h": "Solve with factoring",
     "t": "Solve $x^2 + 3x = 28$.",
     "sol": [
      {
       "p": "Factoring helps only once zero stands on one side, so move the $28$ across first."
      },
      {
       "w": "$x^2 + 3x - 28 = 0$",
       "r": "Make one side zero."
      },
      {
       "w": "$(x + 7)(x - 4) = 0$",
       "r": "$7 \\times (-4) = -28$ and $7 + (-4) = 3$.",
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
       "w": "$x = -7$ or $x = 4$",
       "r": "Set each factor to zero.",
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
       "f": "[[plot -10 8 -35 20 | grid | fn (x+7)(x-4) | pt -7,0 sw (−7, 0) | pt 4,0 se (4, 0)]]",
       "c": "$y = x^2 + 3x - 28$ crosses the $x$-axis at the solutions."
      },
      {
       "k": "In the original, $-7$ gives $49 - 21 = 28$ and $4$ gives $16 + 12 = 28$."
      }
     ],
     "ans": "$x = -7$ or $x = 4$"
    },
    {
     "k": "trap",
     "h": "Watch out: check the sign of the sum",
     "t": "$(x - 2)(x + 6)$ gives $x^2 + 4x - 12$, but $(x + 2)(x - 6)$ gives $x^2 - 4x - 12$. Expand quickly to check which one you need."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p4-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To factor $x^2 - 2x - 24$, which pair of numbers should you find?",
     "opts": [
      {
       "t": "A product of $24$ and a sum of $-2$",
       "fb": "The sign of the constant belongs to the product.",
       "ok": false,
       "y": "Dropped the sign of the constant."
      },
      {
       "t": "A product of $-2$ and a sum of $-24$",
       "fb": "The product and the sum are the other way around.",
       "ok": false,
       "y": "Swapped which coefficient gives the product."
      },
      {
       "t": "A product of $-24$ and a sum of $2$",
       "fb": "Keep the sign of the $x$-term.",
       "ok": false,
       "y": "Dropped the sign of the middle coefficient."
      },
      {
       "t": "A product of $-24$ and a sum of $-2$",
       "fb": "The constant gives the product and the coefficient of $x$ gives the sum.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Compare with what two brackets give when multiplied, and match the terms one by one."
      },
      {
       "w": "$(x + p)(x + q) = x^2 + (p + q)x + pq$",
       "r": "Let $p$ and $q$ be the two numbers in the brackets. Compare with $x^2 - 2x - 24$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "read from right to left"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$pq = -24$ and $p + q = -2$",
       "r": "The constant is the product, and the coefficient of $x$ is the sum."
      },
      {
       "f": "[[area x 4 | x −6 | x² 4x ; −6x −24]]",
       "c": "The middle boxes add to $-2x$."
      },
      {
       "w": "$-6$ and $4$, so $(x - 6)(x + 4)$",
       "r": "Check: $-6 \\times 4 = -24$ and $-6 + 4 = -2$."
      },
      {
       "k": "Multiplying out $(x - 6)(x + 4)$ returns $x^2 - 2x - 24$, matching all three terms."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p4-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the factored form of $x^2 - 7x + 12$?",
     "opts": [
      {
       "t": "$(x - 3)(x - 4)$",
       "fb": "Both numbers are negative: product $12$, sum $-7$.",
       "ok": true
      },
      {
       "t": "$(x - 12)(x + 1)$",
       "fb": "This gives $x^2 - 11x - 12$.",
       "ok": false,
       "y": "Chose opposite signs although the constant is positive."
      },
      {
       "t": "$(x - 2)(x - 6)$",
       "fb": "This has product $12$ but sum $-8$.",
       "ok": false,
       "y": "Matched the product and not the sum."
      },
      {
       "t": "$(x + 3)(x + 4)$",
       "fb": "This gives $+7x$.",
       "ok": false,
       "y": "Chose positive numbers despite the negative middle term."
      }
     ],
     "sol": [
      {
       "p": "A positive $12$ with a negative $7$ means both numbers are negative. Search the pairs of $12$."
      },
      {
       "f": "[[area x −4 | x −3 | x² −4x ; −3x 12]]",
       "c": "The middle parts add to −7x."
      },
      {
       "w": "Product $12$, sum $-7$: both numbers are negative",
       "r": "A positive product with a negative sum needs two negative numbers."
      },
      {
       "w": "$-3$ and $-4$, so $(x - 3)(x - 4)$",
       "r": "Check the pairs of $12$ until the sum is $-7$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -3$, $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x^2 - 3x - 4x + 12 = x^2 - 7x + 12$",
       "r": "Expand to check.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "four products"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 3$ the trinomial is $9 - 21 + 12 = 0$, so $x - 3$ belongs in the answer."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p4-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "In $x^2 + bx - 15$, what must be true about the two numbers in the factors?",
     "opts": [
      {
       "t": "Both are positive",
       "fb": "Two positives give a positive product.",
       "ok": false,
       "y": "Ignored the minus sign on the constant."
      },
      {
       "t": "Both are negative",
       "fb": "Two negatives give a positive product.",
       "ok": false,
       "y": "Forgot that two negatives multiply to a positive."
      },
      {
       "t": "They have opposite signs",
       "fb": "A negative product needs one positive and one negative number.",
       "ok": true
      },
      {
       "t": "One of them is zero",
       "fb": "Then the product would be 0.",
       "ok": false,
       "y": "Overlooked that a zero would wipe out the product."
      }
     ],
     "sol": [
      {
       "p": "The constant tells you the sign of the product of the two numbers, whatever $b$ is."
      },
      {
       "w": "$pq = -15$",
       "r": "Let $p$ and $q$ be the numbers in the brackets. The constant term is their product.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$pq$ is the constant"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "One number is positive and one is negative",
       "r": "Two numbers with the same sign have a positive product."
      },
      {
       "k": "Both $(x + 5)(x - 3)$ and $(x - 5)(x + 3)$ end in $-15$, and each uses one of each sign."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p4-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which trinomial **cannot** be factored with integers?",
     "opts": [
      {
       "t": "$x^2 + 5x + 7$",
       "fb": "The only factor pairs of 7 are $1, 7$ and $-1, -7$, and neither adds to 5.",
       "ok": true
      },
      {
       "t": "$x^2 + 5x + 6$",
       "fb": "$2$ and $3$ work.",
       "ok": false,
       "y": "Missed the pair $2$ and $3$."
      },
      {
       "t": "$x^2 + 8x + 7$",
       "fb": "$1 \\times 7 = 7$ and $1 + 7 = 8$.",
       "ok": false,
       "y": "Missed the pair $1$ and $7$."
      },
      {
       "t": "$x^2 - 6x - 7$",
       "fb": "$-7$ and $1$ work.",
       "ok": false,
       "y": "Searched only among positive numbers."
      }
     ],
     "sol": [
      {
       "p": "For each trinomial hunt for integers with the right product and sum. The odd one out has none."
      },
      {
       "f": "[[plot -7 2 -2 9 | fn x^2+5x+7]]",
       "c": "The graph of y = x² + 5x + 7 never meets the x-axis, so it has no real factors."
      },
      {
       "w": "$1 \\times 7 = 7$, with sum $8$",
       "r": "List the integer pairs with product $7$."
      },
      {
       "w": "$-1 \\times (-7) = 7$, with sum $-8$",
       "r": "There are only two pairs."
      },
      {
       "w": "Neither sum is $5$",
       "r": "So $x^2 + 5x + 7$ does not factor with integers.",
       "rules": [
        [
         "Prime trinomial",
         "$x^2 + bx + c$ factors with integers only if two integers have product $c$ and sum $b$",
         "$b = 5$, $c = 7$"
        ]
       ],
       "y": "Expanding $(x + p)(x + q)$ always gives the product $pq$ and the sum $p + q$."
      },
      {
       "k": "The lowest value of $x^2 + 5x + 7$, at $x = -2.5$, is $0.75$, so it is never zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor",
     "stem": "Factor each expression.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 + 10x + 21$",
       "sol": [
        {
         "p": "Every sign is positive, so both numbers you want are positive."
        },
        {
         "w": "Product $21$ and sum $10$: $\\; 3 \\times 7 = 21$ and $3 + 7 = 10$",
         "r": "Find two numbers that multiply to $c$ and add to $b$.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)(x + 7)$",
         "r": "Write one number in each bracket.",
         "m": "A1",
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
         "f": "[[area x 7 | x 3 | x² 7x ; 3x 21]]",
         "c": ""
        },
        {
         "k": "Multiplying back, the constant is $3 \\times 7$ and the middle terms $7x + 3x$ make $10x$."
        }
       ],
       "ans": "$(x + 3)(x + 7)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$x^2 + x - 30$",
       "sol": [
        {
         "p": "A negative constant means one number of each sign, and the positive sum makes the positive one larger."
        },
        {
         "w": "Product $-30$ and sum $1$: $\\; 6 \\times (-5) = -30$ and $6 + (-5) = 1$",
         "r": "The product is negative, so the signs are different.",
         "m": "M1"
        },
        {
         "w": "$(x + 6)(x - 5)$",
         "r": "Write one number in each bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 6$, $q = -5$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "f": "[[area x −5 | x 6 | x² −5x ; 6x −30]]",
         "c": ""
        },
        {
         "k": "Putting $x = 5$ into the original gives $25 + 5 - 30 = 0$, matching the factor $x - 5$."
        }
       ],
       "ans": "$(x + 6)(x - 5)$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve",
     "stem": "Solve each equation by factoring.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$x^2 - 11x + 24 = 0$",
       "sol": [
        {
         "p": "The equation already equals zero, so factor and then split it into two easy equations."
        },
        {
         "w": "Product $24$ and sum $-11$: $\\; -3$ and $-8$",
         "r": "The product is positive and the sum is negative, so both numbers are negative. List the pairs of $24$ until the sum is $-11$.",
         "m": "M1"
        },
        {
         "w": "$(x - 3)(x - 8) = 0$",
         "r": "Write one number in each bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -3$, $q = -8$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 3$ or $x = 8$",
         "r": "Set each factor equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 3$, $q = x - 8$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -1 11 -8 14 | fn x^2-11x+24 | pt 3,0 sw (3, 0) | pt 8,0 se (8, 0)]]",
         "c": ""
        },
        {
         "k": "Both values work: $9 - 33 + 24 = 0$ and $64 - 88 + 24 = 0$."
        }
       ],
       "ans": "$x = 3$ or $x = 8$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(x + 2)(x - 3) = 14$",
       "sol": [
        {
         "p": "The right side is $14$, not zero, so the brackets cannot be used as they stand. Expand and regroup."
        },
        {
         "w": "$x^2 - 3x + 2x - 6 = 14$, so $x^2 - x - 20 = 0$",
         "r": "The product is not $0$. Expand first, then subtract $14$ from both sides.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$(x - 5)(x + 4) = 0$",
         "r": "Two numbers with product $-20$ and sum $-1$ are $-5$ and $4$.",
         "m": "A1",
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
         "r": "Set each factor equal to zero.",
         "m": "A1",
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
         "f": "[[plot -6 7 -10 20 | fn (x+2)(x-3) | dash 0,14 | pt -4,14 sw −4 | pt 5,14 se 5]]",
         "c": ""
        },
        {
         "k": "In the original, $x = 5$ gives $7 \\times 2 = 14$ and $x = -4$ gives $(-2)(-7) = 14$."
        }
       ],
       "ans": "$x = 5$ or $x = -4$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u2-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rectangle",
     "stem": "A rectangle is $5$ m longer than it is wide, and its area is $84$ m².\n\n[[geo auto 210 130 | poly 0,0 9,0 9,5.3 0,5.3 | side 9,0 0,0 w + 5 | side 9,5.3 9,0 w | name 4.5,2.65 84 m²]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write and solve a quadratic equation for the width $w$.",
       "sol": [
        {
         "p": "Write the length using $w$ as well, so that the area gives one equation with one unknown."
        },
        {
         "w": "$w(w + 5) = 84$, so $w^2 + 5w - 84 = 0$",
         "r": "Area is width times length, and the length is $w + 5$. Expand and subtract $84$.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = w + 5$, $A = 84$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$(w + 12)(w - 7) = 0$",
         "r": "Two numbers with product $-84$ and sum $5$ are $12$ and $-7$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 12$, $q = -7$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$w = 7$ m",
         "r": "Reject $w = -12$, because a width cannot be negative.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = w + 12$, $q = w - 7$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "A width of $7$ m gives a length of $12$ m and an area of $84$ m²."
        }
       ],
       "ans": "$w = 7$, since a width cannot be negative"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Find the perimeter.",
       "sol": [
        {
         "p": "The width from (a) fixes both sides, so only the distance around remains."
        },
        {
         "f": "[[geo auto 230 140 | poly 0,0 12,0 12,7 0,7 | side 12,0 0,0 7 + 5 = 12 m | side 12,7 12,0 7 m]]",
         "c": ""
        },
        {
         "w": "$2(7 + 12) = 38$ m",
         "r": "The length is $7 + 5 = 12$ m.",
         "m": "A1",
         "rules": [
          [
           "Perimeter of a rectangle",
           "$P = 2(l + w)$",
           "$l = 12$, $w = 7$"
          ]
         ],
         "y": "Going once round the rectangle passes two lengths and two widths."
        },
        {
         "k": "Walking the four sides one at a time, $7 + 12 + 7 + 12 = 38$."
        }
       ],
       "ans": "$38$ m"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 5,
   "title": "Factoring ax² + bx + c and by grouping",
   "skills": "2.08, 2.09",
   "topic": "Solving by factoring",
   "uses": [
    4
   ],
   "goal": "Factor trinomials whose leading coefficient is not 1, and factor four terms by grouping.",
   "blocks": [
    {
     "k": "text",
     "h": "Grouping first",
     "t": "With four terms, factor out a common factor from each pair. If the two brackets match, that bracket is a common factor too."
    },
    {
     "k": "ex",
     "h": "Factor by grouping",
     "t": "Factor $x^3 + 2x^2 - 5x - 10$.",
     "sol": [
      {
       "p": "Four terms suggest two pairs. Aim to leave the same bracket behind in both."
      },
      {
       "w": "$x^2(x + 2) - 5(x + 2)$",
       "r": "Factor each pair. Take out $-5$, not $5$, so the brackets match.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$x^2$ for the first pair, $-5$ for the second"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$(x + 2)(x^2 - 5)$",
       "r": "$(x + 2)$ is common to both, so take it out.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the shared bracket is $x + 2$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "f": "[[area x 2 | x² −5 | x³ 2x² ; −5x −10]]",
       "c": "Each row is one of the pairs."
      },
      {
       "k": "The polynomial is $-8 + 8 + 10 - 10 = 0$ at $x = -2$, which a factor $x + 2$ requires."
      }
     ],
     "ans": "$(x + 2)(x^2 - 5)$"
    },
    {
     "k": "text",
     "h": "The ac method",
     "t": "For $ax^2 + bx + c$, find two numbers that multiply to $ac$ and add to $b$. Use them to split the middle term, then factor by grouping."
    },
    {
     "k": "ex",
     "h": "Split the middle term",
     "t": "Factor $6x^2 + 7x - 3$.",
     "sol": [
      {
       "p": "The leading $6$ rules out simply matching the constant. Use the product $ac$ and split the middle term."
      },
      {
       "w": "$ac = 6 \\times (-3) = -18$, $b = 7$: the numbers are $9$ and $-2$",
       "r": "$9 \\times (-2) = -18$ and $9 - 2 = 7$."
      },
      {
       "w": "$6x^2 + 9x - 2x - 3$",
       "r": "Split $7x$ into $9x - 2x$.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$p = 9$, $q = -2$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$3x(2x + 3) - 1(2x + 3)$",
       "r": "Take out the common factor of each pair."
      },
      {
       "w": "$(2x + 3)(3x - 1)$",
       "r": "Take out the common bracket.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the shared bracket is $2x + 3$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "f": "[[area 2x 3 | 3x −1 | 6x² 9x ; −2x −3]]",
       "c": "The four terms fill the boxes. The factors are along the edges."
      },
      {
       "k": "At $x = \\tfrac13$ the trinomial equals $\\tfrac23 + \\tfrac73 - 3 = 0$, in line with the factor $3x - 1$."
      }
     ],
     "ans": "$(2x + 3)(3x - 1)$"
    },
    {
     "k": "ex",
     "h": "Solve",
     "t": "Solve $2x^2 - 5x - 3 = 0$.",
     "sol": [
      {
       "p": "Factor the left side by splitting its middle term, then let each bracket be zero."
      },
      {
       "w": "Leading number times constant: $2 \\times (-3) = -6$. Use $-6$ and $1$",
       "r": "They multiply to $-6$ and add to $-5$."
      },
      {
       "w": "$2x^2 - 6x + x - 3 = 0$",
       "r": "Split $-5x$ into $-6x + x$.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$p = -6$, $q = 1$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$2x(x - 3) + 1(x - 3) = 0$",
       "r": "Take out the common factor of each pair."
      },
      {
       "w": "$(x - 3)(2x + 1) = 0$",
       "r": "Take out the common bracket.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the shared bracket is $x - 3$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$x = 3$ or $x = -\\tfrac{1}{2}$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 3$, $q = 2x + 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -3 5 -8 10 | grid | fn 2x^2-5x-3 | pt -0.5,0 sw −1/2 | pt 3,0 se (3, 0)]]",
       "c": "$y = 2x^2 - 5x - 3$ crosses the $x$-axis at the solutions."
      },
      {
       "k": "Substituted back, $3$ gives $18 - 15 - 3$ and $-\\tfrac12$ gives $\\tfrac12 + \\tfrac52 - 3$, both zero."
      }
     ],
     "ans": "$x = 3$ or $x = -\\tfrac{1}{2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: take out the GCF first",
     "t": "In $4x^2 + 14x + 6$, factor out $2$ first: $2(2x^2 + 7x + 3) = 2(2x + 1)(x + 3)$. The numbers become smaller and easier."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p5-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To factor $3x^2 - 10x - 8$ by splitting the middle term, which two numbers do you need?",
     "opts": [
      {
       "t": "A product of $3$ and a sum of $-8$",
       "fb": "Multiply $a$ and $c$, and use $b$ for the sum.",
       "ok": false,
       "y": "Gave the product and the sum the wrong coefficients."
      },
      {
       "t": "A product of $-8$ and a sum of $-10$",
       "fb": "With $a \\ne 1$ you use $ac$, not $c$ alone.",
       "ok": false,
       "y": "Used $c$ where the product $ac$ is needed."
      },
      {
       "t": "A product of $-24$ and a sum of $-10$",
       "fb": "The product is $ac$, which is $3 \\times (-8)$.",
       "ok": true
      },
      {
       "t": "A product of $24$ and a sum of $10$",
       "fb": "Keep the signs.",
       "ok": false,
       "y": "Dropped both negative signs."
      }
     ],
     "sol": [
      {
       "p": "With a leading coefficient of $3$, the constant on its own is not the right product."
      },
      {
       "w": "$ac = 3 \\times (-8) = -24$ and $b = -10$",
       "r": "The two numbers multiply to $ac$ and add to $b$."
      },
      {
       "w": "$-12$ and $2$",
       "r": "Check: $-12 \\times 2 = -24$ and $-12 + 2 = -10$.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$p = -12$, $q = 2$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "f": "[[area x −4 | 3x 2 | 3x² −12x ; 2x −8]]",
       "c": "The two numbers split the middle term into two boxes."
      },
      {
       "w": "$3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4) = (x - 4)(3x + 2)$",
       "r": "Split the middle term, then group.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the shared bracket is $x - 4$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "Expanding $(x - 4)(3x + 2)$ gives $3x^2 - 10x - 8$ again."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p5-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which grouping of $x^3 - 3x^2 - 4x + 12$ is correct?",
     "opts": [
      {
       "t": "$x^2(x - 3) - 4(x + 3)$",
       "fb": "$-4(x + 3)$ gives $-4x - 12$.",
       "ok": false,
       "y": "Kept the sign inside the bracket after taking out a negative number."
      },
      {
       "t": "$x(x^2 - 3x) - 4(x + 12)$",
       "fb": "The second group does not factor like that.",
       "ok": false,
       "y": "Took out $4$ without dividing each term by it."
      },
      {
       "t": "$x^2(x - 3) + 4(x - 3)$",
       "fb": "This gives $+4x - 12$.",
       "ok": false,
       "y": "Took out $+4$ and lost the minus sign on $-4x$."
      },
      {
       "t": "$x^2(x - 3) - 4(x - 3)$",
       "fb": "Taking out $-4$ turns $+12$ into $-3$ inside the bracket.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A good grouping leaves two identical brackets, and it must expand back to the original."
      },
      {
       "f": "[[area x −3 | x² −4 | x³ −3x² ; −4x 12]]",
       "c": "Each row has the common factor x − 3."
      },
      {
       "w": "$x^3 - 3x^2 = x^2(x - 3)$",
       "r": "Factor the first pair."
      },
      {
       "w": "$-4x + 12 = -4(x - 3)$",
       "r": "Factor the second pair. Take out $-4$, so that $12 = -4 \\times (-3)$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$-4$, chosen so that the bracket matches"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$(x - 3)(x^2 - 4)$",
       "r": "The brackets match, so take out $x - 3$.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the shared bracket is $x - 3$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "Because $27 - 27 - 12 + 12 = 0$, the bracket $x - 3$ really is a factor."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p5-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is a factor of $2x^2 + 9x + 4$?",
     "opts": [
      {
       "t": "$2x - 1$",
       "fb": "All terms are positive, so both factors have positive constants.",
       "ok": false,
       "y": "Put a minus sign into a trinomial whose terms are all positive."
      },
      {
       "t": "$2x + 4$",
       "fb": "This has a common factor of 2, but the trinomial does not.",
       "ok": false,
       "y": "Overlooked a factor of $2$ that the trinomial does not have."
      },
      {
       "t": "$2x + 1$",
       "fb": "$(2x + 1)(x + 4) = 2x^2 + 9x + 4$.",
       "ok": true
      },
      {
       "t": "$x + 2$",
       "fb": "Putting $x = -2$ into the trinomial gives $-6$, not $0$.",
       "ok": false,
       "y": "Paired the $2$ with the $4$ without testing it."
      }
     ],
     "sol": [
      {
       "p": "Factor the trinomial completely and then look for your bracket among the choices."
      },
      {
       "f": "[[area 2x 1 | x 4 | 2x² x ; 8x 4]]",
       "c": "The middle parts add to 9x."
      },
      {
       "w": "$ac = 2 \\times 4 = 8$ and $b = 9$: $\\; 8$ and $1$",
       "r": "Find two numbers that multiply to $8$ and add to $9$."
      },
      {
       "w": "$2x^2 + 8x + x + 4 = 2x(x + 4) + 1(x + 4)$",
       "r": "Split the middle term and factor each pair.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$p = 8$, $q = 1$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$(x + 4)(2x + 1)$",
       "r": "Take out the common bracket.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the shared bracket is $x + 4$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "k": "The factor $2x + 1$ is zero at $x = -\\tfrac12$, and there $\\tfrac12 - \\tfrac92 + 4 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p5-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You factor by grouping and get $x(x + 4) + 3(x - 4)$. What does this tell you?",
     "opts": [
      {
       "t": "The expression has no solutions",
       "fb": "Difficulty in factoring says nothing about solutions.",
       "ok": false,
       "y": "Confused a stalled method with an equation that has no solutions."
      },
      {
       "t": "The factored form is $(x + 3)(x + 4)$",
       "fb": "The brackets are different, so there is no common factor.",
       "ok": false,
       "y": "Treated two different brackets as if they were the same."
      },
      {
       "t": "You should multiply the brackets together",
       "fb": "That would just undo the work.",
       "ok": false,
       "y": "Undid the grouping instead of repairing it."
      },
      {
       "t": "This grouping has not worked yet, so check signs or reorder terms",
       "fb": "The two brackets must be identical before they can be factored out.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Grouping needs the same bracket twice, so compare the two brackets here."
      },
      {
       "w": "$x + 4 \\ne x - 4$",
       "r": "The two brackets are different, so there is no common bracket to take out.",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "it needs one bracket in both groups"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "Check the signs, or put the terms in another order",
       "r": "Grouping works only when the brackets match exactly."
      },
      {
       "k": "Multiplying out gives $x^2 + 7x - 12$, which is not $(x + 3)(x + 4) = x^2 + 7x + 12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor by grouping",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $x^3 + 4x^2 + 3x + 12$.",
       "sol": [
        {
         "p": "Pair the first two terms and the last two, then look for a bracket they share."
        },
        {
         "w": "$x^2(x + 4) + 3(x + 4)$",
         "r": "Group in pairs. Take $x^2$ out of the first pair and $3$ out of the second.",
         "m": "M1A1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$x^2$, then $3$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$(x + 4)(x^2 + 3)$",
         "r": "Take out the common bracket. $x^2 + 3$ does not factor.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the shared bracket is $x + 4$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "f": "[[area x 4 | x² 3 | x³ 4x² ; 3x 12]]",
         "c": "Each row has the common factor x + 4."
        },
        {
         "k": "At $x = -4$ the four terms are $-64 + 64 - 12 + 12 = 0$."
        }
       ],
       "ans": "$(x + 4)(x^2 + 3)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Factor $2xy + 6x - 5y - 15$.",
       "sol": [
        {
         "p": "Two letters change nothing: take a common factor from each pair, choosing its sign to make the brackets agree."
        },
        {
         "w": "$2x(y + 3) - 5(y + 3)$",
         "r": "Take $2x$ out of the first pair and $-5$ out of the second, so that the brackets match.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2x$, then $-5$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$(y + 3)(2x - 5)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the shared bracket is $y + 3$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "f": "[[area y 3 | 2x −5 | 2xy 6x ; −5y −15]]",
         "c": "Each row has the common factor y + 3."
        },
        {
         "k": "With $x = 1$ and $y = 1$ the original is $2 + 6 - 5 - 15 = -12$, and $4 \\times (-3) = -12$."
        }
       ],
       "ans": "$(y + 3)(2x - 5)$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Leading coefficient not 1",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $5x^2 + 13x - 6$.",
       "sol": [
        {
         "p": "Look for a pair with product $ac$ and sum $13$, then group."
        },
        {
         "w": "$ac = 5 \\times (-6) = -30$, $b = 13$: $\\; 15$ and $-2$",
         "r": "Find two numbers that multiply to $ac$ and add to $b$.",
         "m": "M1"
        },
        {
         "w": "$5x^2 + 15x - 2x - 6 = 5x(x + 3) - 2(x + 3)$",
         "r": "Split $13x$ into $15x - 2x$, then factor each pair.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$p = 15$, $q = -2$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$(x + 3)(5x - 2)$",
         "r": "Take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the shared bracket is $x + 3$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "f": "[[area 5x −2 | x 3 | 5x² −2x ; 15x −6]]",
         "c": ""
        },
        {
         "k": "Expanding gives $5x^2 - 2x + 15x - 6$, which collects to the original $5x^2 + 13x - 6$."
        }
       ],
       "ans": "$(x + 3)(5x - 2)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $4x^2 - 8x + 3 = 0$.",
       "sol": [
        {
         "p": "Splitting the middle term works here. So does noticing that $4x^2$ is the square of $2x$."
        },
        {
         "h": "Method 1: Split the middle term"
        },
        {
         "w": "$ac = 4 \\times 3 = 12$, $b = -8$: $\\; -2$ and $-6$",
         "r": "Both numbers are negative, because the product is positive and the sum is negative.",
         "m": "M1"
        },
        {
         "w": "$4x^2 - 2x - 6x + 3 = 2x(2x - 1) - 3(2x - 1) = (2x - 1)(2x - 3)$",
         "r": "Split $-8x$, factor each pair, then take out the common bracket.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$p = -2$, $q = -6$"
          ],
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the shared bracket is $2x - 1$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket.\nEach pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$(2x - 1)(2x - 3) = 0$, so $x = \\tfrac{1}{2}$ or $x = \\tfrac{3}{2}$",
         "r": "Set each factor equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = 2x - 1$, $q = 2x - 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$(2x)^2 - 4(2x) + 3 = 0$",
         "r": "Write the equation in terms of $2x$, because $4x^2 = (2x)^2$.",
         "m": "M1"
        },
        {
         "w": "$(2x - 2)^2 = 1$",
         "r": "Add $1$ to both sides to make a perfect square on the left.",
         "m": "A1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "the variable is $2x$ and $b = -4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$2x - 2 = \\pm 1$, so $x = \\tfrac{3}{2}$ or $x = \\tfrac{1}{2}$",
         "r": "Take both square roots, add $2$, then divide by $2$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 1$, applied to $2x - 2$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -1 3 -2 5 | fn 4x^2-8x+3 | pt 0.5,0 sw ½ | pt 1.5,0 se 3/2]]",
         "c": ""
        },
        {
         "k": "Both roots satisfy the equation: $1 - 4 + 3 = 0$ and $9 - 12 + 3 = 0$."
        }
       ],
       "ans": "$x = \\tfrac{1}{2}$ or $x = \\tfrac{3}{2}$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u2-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A hidden common factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Factor $12x^2 - 2x - 4$ completely.",
       "sol": [
        {
         "p": "\"Completely\" means take out any common number first, and only then factor what is left."
        },
        {
         "w": "$2(6x^2 - x - 2)$",
         "r": "Take out the GCF, $2$, first. The numbers become smaller.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2$ divides $12$, $2$ and $4$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$ac = 6 \\times (-2) = -12$, $b = -1$: $\\; 3$ and $-4$",
         "r": "Find two numbers that multiply to $ac$ and add to $b$.",
         "m": "M1"
        },
        {
         "f": "[[area 2x 1 | 3x −2 | 6x² 3x ; −4x −2]]",
         "c": "Factor the bracket. Its middle boxes add to $-x$."
        },
        {
         "w": "$2\\big(6x^2 + 3x - 4x - 2\\big) = 2\\big(3x(2x + 1) - 2(2x + 1)\\big)$",
         "r": "Split $-x$ into $3x - 4x$, then factor each pair.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$p = 3$, $q = -4$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$2(2x + 1)(3x - 2)$",
         "r": "Take out the common bracket. Keep the $2$ in front.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the shared bracket is $2x + 1$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "k": "At $x = 1$ the question is worth $12 - 2 - 4 = 6$, and $2 \\times 3 \\times 1 = 6$."
        }
       ],
       "ans": "$2(2x + 1)(3x - 2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find an integer $k$ for which $2x^2 + kx + 5$ factors into two binomials with positive integer terms.",
       "sol": [
        {
         "p": "Positive integer terms leave very few possibilities, so list the bracket pairs and expand them."
        },
        {
         "f": "[[area 2x 1 | x 5 | 2x² x ; 10x 5]]",
         "c": "One way to fill the corners. The middle boxes give $k = 11$."
        },
        {
         "w": "$(2x + 1)(x + 5)$ or $(2x + 5)(x + 1)$",
         "r": "The first terms must be $2x$ and $x$. The last terms must be $1$ and $5$, in either order.",
         "m": "M1"
        },
        {
         "w": "$k = 10 + 1 = 11$ or $k = 2 + 5 = 7$",
         "r": "Expand each one and read the coefficient of $x$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products in each case"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "n": "Either value is a correct answer to the question."
        },
        {
         "k": "With $k = 7$ the trinomial is zero at $x = -1$, as the factor $x + 1$ demands."
        }
       ],
       "ans": "$k = 7$ or $k = 11$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Difference of squares and perfect square trinomials",
   "skills": "2.10, 2.11",
   "topic": "Solving by factoring",
   "uses": [
    2,
    4
   ],
   "goal": "Recognize the two square patterns and factor them at once.",
   "blocks": [
    {
     "k": "text",
     "h": "The patterns",
     "t": "These are the special products read backwards.\n\n$$a^2 - b^2 = (a+b)(a-b)$$\n\n$$a^2 + 2ab + b^2 = (a+b)^2$$\n\n$$a^2 - 2ab + b^2 = (a-b)^2$$\n\n[[geo -1.2 12.5 -0.9 5.9 | poly 0,0 5,0 5,3 3,3 3,5 0,5 | dash 3,5 5,5 5,3 | dash 3,3 3,0 | name 4,4 b² | side 5,0 0,0 a | side 0,0 0,5 a]]\n\nCut a square of side $b$ from the corner of a square of side $a$. The shaded area is $a^2 - b^2$. Turn the piece on the right, put it on top of the other piece, and it makes a rectangle that is $a + b$ by $a - b$.\n\nA **sum** of squares, such as $x^2 + 9$, does not factor with real numbers."
    },
    {
     "k": "ex",
     "h": "A difference of squares",
     "t": "Factor $49x^2 - 16$.",
     "sol": [
      {
       "p": "Two perfect squares with a minus sign between them is the signature of one pattern."
      },
      {
       "w": "$(7x)^2 - 4^2$",
       "r": "Write both terms as squares."
      },
      {
       "w": "$(7x + 4)(7x - 4)$",
       "r": "Write the sum of the two roots times their difference.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 7x$, $b = 4$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 1$ the expression is $49 - 16 = 33$, and $11 \\times 3 = 33$."
      }
     ],
     "ans": "$(7x + 4)(7x - 4)$"
    },
    {
     "k": "ex",
     "h": "A perfect square trinomial",
     "t": "Factor $9x^2 - 30x + 25$.",
     "sol": [
      {
       "p": "Test for a perfect square: square ends, and a middle term equal to twice the product."
      },
      {
       "w": "$(3x)^2$ and $5^2$",
       "r": "The first and last terms are squares: $9x^2 = (3x)^2$ and $25 = 5^2$."
      },
      {
       "w": "$2(3x)(5) = 30x$",
       "r": "The middle term is twice the product, so the pattern fits."
      },
      {
       "w": "$(3x - 5)^2$",
       "r": "The middle term is negative, so the bracket is a difference.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3x$, $b = 5$, with the minus sign"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "f": "[[area 3x −5 | 3x −5 | 9x² −15x ; −15x 25]]",
       "c": "The two middle boxes match, so this is a square."
      },
      {
       "k": "The trinomial is $25 - 50 + 25 = 0$ at $x = \\tfrac53$, exactly where $3x - 5$ vanishes."
      }
     ],
     "ans": "$(3x - 5)^2$"
    },
    {
     "k": "ex",
     "h": "Solve",
     "t": "Solve $4x^2 = 81$ by factoring.",
     "sol": [
      {
       "p": "Put zero on one side. What remains is a difference of squares, so it splits at once."
      },
      {
       "w": "$4x^2 - 81 = 0$",
       "r": "Subtract $81$ from both sides, so that one side is zero."
      },
      {
       "w": "$(2x)^2 - 9^2 = (2x - 9)(2x + 9) = 0$",
       "r": "Factor the two squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 2x$, $b = 9$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$2x = 9$ or $2x = -9$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = 2x - 9$, $q = 2x + 9$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = \\tfrac{9}{2}$ or $x = -\\tfrac{9}{2}$",
       "r": "Divide by $2$."
      },
      {
       "f": "[[plot -7 7 -90 40 | grid | fn 4x^2-81 | pt -4.5,0 sw −9/2 | pt 4.5,0 se 9/2]]",
       "c": "$y = 4x^2 - 81$ crosses the $x$-axis at the solutions."
      },
      {
       "k": "Both answers square to $\\tfrac{81}{4}$, and four times that is $81$."
      }
     ],
     "ans": "$x = \\tfrac{9}{2}$ or $x = -\\tfrac{9}{2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: check the middle term",
     "t": "$x^2 + 10x + 25 = (x+5)^2$, but $x^2 + 25x + 25$ is not a square. Always check that the middle term is exactly $2ab$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p6-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which can be factored as a difference of squares?",
     "opts": [
      {
       "t": "$25x^2 + 36$",
       "fb": "A sum of squares does not factor over the reals.",
       "ok": false,
       "y": "Treated a sum of squares like a difference."
      },
      {
       "t": "$25x^2 - 35$",
       "fb": "$35$ is not a perfect square.",
       "ok": false,
       "y": "Did not notice that $35$ is not a perfect square."
      },
      {
       "t": "$25x^2 - 36$",
       "fb": "Both terms are squares and they are subtracted.",
       "ok": true
      },
      {
       "t": "$x^3 - 36$",
       "fb": "$x^3$ is not a square of a polynomial.",
       "ok": false,
       "y": "Took an odd power for a square."
      }
     ],
     "sol": [
      {
       "p": "Three things are needed: two terms, both perfect squares, and a subtraction. Test each choice."
      },
      {
       "f": "[[area 5x −6 | 5x 6 | 25x² −30x ; 30x −36]]",
       "c": "The middle parts cancel."
      },
      {
       "w": "$25x^2 - 36 = (5x)^2 - 6^2$",
       "r": "Both terms are squares, and there is a minus sign between them."
      },
      {
       "w": "$= (5x - 6)(5x + 6)$",
       "r": "Factor into a difference times a sum.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 5x$, $b = 6$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Multiplying out gives $25x^2 + 30x - 30x - 36$, the original again."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p6-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is the factored form of $x^2 - 64$?",
     "opts": [
      {
       "t": "$(x - 32)(x + 32)$",
       "fb": "Take the square root of 64, not half of it.",
       "ok": false,
       "y": "Halved $64$ instead of taking its square root."
      },
      {
       "t": "$(x + 8)^2$",
       "fb": "This gives $x^2 + 16x + 64$.",
       "ok": false,
       "y": "Took a difference of squares for a squared bracket."
      },
      {
       "t": "$(x - 8)^2$",
       "fb": "This gives $x^2 - 16x + 64$.",
       "ok": false,
       "y": "Used one bracket twice, which creates a middle term."
      },
      {
       "t": "$(x - 8)(x + 8)$",
       "fb": "The middle terms cancel, leaving $x^2 - 64$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Two squares with a minus between them call for two brackets with opposite signs."
      },
      {
       "f": "[[area x −8 | x 8 | x² −8x ; 8x −64]]",
       "c": "The middle parts cancel."
      },
      {
       "w": "$x^2 - 64 = x^2 - 8^2$",
       "r": "Write $64$ as a square."
      },
      {
       "w": "$= (x - 8)(x + 8)$",
       "r": "Factor into a difference times a sum.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 8$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x^2 + 8x - 8x - 64 = x^2 - 64$",
       "r": "Expand to check. The middle terms cancel."
      },
      {
       "k": "Both $8$ and $-8$ make $x^2 - 64$ zero, one for each bracket."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p6-m3",
     "type": "mcq",
     "kind": "Definition",
     "stem": "For which $k$ is $x^2 + kx + 49$ a perfect square trinomial?",
     "opts": [
      {
       "t": "$k = 14$ or $k = -14$",
       "fb": "$k$ must be $2ab$ with $a = x$ and $b = \\pm 7$.",
       "ok": true
      },
      {
       "t": "$k = 49$",
       "fb": "Then the middle term is not $2 \\cdot 7x$.",
       "ok": false,
       "y": "Tied the middle coefficient to $49$ and not to its square root."
      },
      {
       "t": "$k = 14$ only",
       "fb": "$(x - 7)^2$ also works.",
       "ok": false,
       "y": "Forgot the pattern with a minus sign."
      },
      {
       "t": "$k = 7$",
       "fb": "The middle term is twice the product.",
       "ok": false,
       "y": "Left out the doubling in the middle term."
      }
     ],
     "sol": [
      {
       "p": "The ends of a perfect square decide its middle term. Remember that either sign is possible."
      },
      {
       "f": "[[area x 7 | x 7 | x² 7x ; 7x 49]]",
       "c": "The middle parts add to 14x. With −7 they add to −14x."
      },
      {
       "w": "$x^2 + kx + 7^2$",
       "r": "The first and last terms are $x^2$ and $7^2$."
      },
      {
       "w": "$kx = \\pm 2(x)(7) = \\pm 14x$",
       "r": "The middle term is twice the product, with either sign.",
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
       "w": "$(x + 7)^2 = x^2 + 14x + 49$ and $(x - 7)^2 = x^2 - 14x + 49$",
       "r": "Check both values, $k = 14$ and $k = -14$."
      },
      {
       "k": "With $k = 14$ the value at $x = -7$ is $49 - 98 + 49 = 0$, as a squared bracket requires."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p6-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "What can you say about the solutions of $(x - 3)^2 = 0$?",
     "opts": [
      {
       "t": "There are two different solutions, $3$ and $-3$",
       "fb": "Both factors are $x - 3$.",
       "ok": false,
       "y": "Expected a square root to give two different signs."
      },
      {
       "t": "There are no solutions",
       "fb": "$x = 3$ works.",
       "ok": false,
       "y": "Thought a repeated factor cancels the solution."
      },
      {
       "t": "Every $x$ is a solution",
       "fb": "Try $x = 0$: $9 \\ne 0$.",
       "ok": false,
       "y": "Confused an equation with an identity."
      },
      {
       "t": "There is exactly one solution, $x = 3$",
       "fb": "Both factors are the same, so they give the same value. The graph touches the axis once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Write the square as two factors and see what each one gives."
      },
      {
       "f": "[[plot -1 7 -2 9 | fn (x-3)^2 | pt 3,0 s (3, 0)]]",
       "c": "The graph touches the x-axis once."
      },
      {
       "w": "$(x - 3)(x - 3) = 0$",
       "r": "Write the square as two factors."
      },
      {
       "w": "$x - 3 = 0$, so $x = 3$",
       "r": "Both factors give the same solution, so there is only one.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = q = x - 3$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Neighbors such as $2$ and $4$ give $1$ and not $0$, so nothing else works nearby."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor",
     "stem": "Factor each expression.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 100$",
       "sol": [
        {
         "p": "Two squares separated by a minus sign, ready for the pattern."
        },
        {
         "w": "$x^2 - 100 = x^2 - 10^2$",
         "r": "Write both terms as squares.",
         "m": "M1"
        },
        {
         "w": "$(x - 10)(x + 10)$",
         "r": "Factor into a difference times a sum.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 10$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "Test $x = 11$: $121 - 100$ is $21$, which matches $(11 - 10)(11 + 10)$."
        }
       ],
       "ans": "$(x - 10)(x + 10)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$x^2 + 16x + 64$",
       "sol": [
        {
         "p": "Three terms with square ends, so test the middle term before anything else."
        },
        {
         "w": "$64 = 8^2$ and $2(x)(8) = 16x$",
         "r": "The last term is a square, and the middle term is twice the product. So the pattern fits.",
         "m": "M1"
        },
        {
         "w": "$(x + 8)^2$",
         "r": "Write the squared bracket.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 8$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "f": "[[area x 8 | x 8 | x² 8x ; 8x 64]]",
         "c": ""
        },
        {
         "k": "At $x = -8$ the trinomial gives $64 - 128 + 64 = 0$, matching the repeated factor."
        }
       ],
       "ans": "$(x + 8)^2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor and solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $36x^2 - 25y^2$.",
       "sol": [
        {
         "p": "A second variable changes nothing: find what is being squared in each term."
        },
        {
         "w": "$(6x)^2 - (5y)^2$",
         "r": "Write both terms as squares.",
         "m": "M1"
        },
        {
         "w": "$(6x - 5y)(6x + 5y)$",
         "r": "Factor into a difference times a sum.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 6x$, $b = 5y$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "With $x = 1$ and $y = 1$ the original is $11$, and the brackets give $1 \\times 11$."
        }
       ],
       "ans": "$(6x - 5y)(6x + 5y)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $16x^2 - 24x + 9 = 0$.",
       "sol": [
        {
         "p": "Square ends and a negative middle term suggest a squared difference, which gives one repeated root."
        },
        {
         "w": "$(4x)^2 - 2(4x)(3) + 3^2 = 0$",
         "r": "The first and last terms are squares. The middle term matches, because $2(4x)(3) = 24x$.",
         "m": "M1"
        },
        {
         "w": "$(4x - 3)^2 = 0$",
         "r": "Write the squared bracket.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 4x$, $b = 3$, with the minus sign"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$4x - 3 = 0$, so $x = \\tfrac{3}{4}$",
         "r": "Both factors are the same, so there is one repeated solution.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "both factors are $4x - 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -1 2.5 -2 12 | fn 16x^2-24x+9 | pt 0.75,0 s ¾]]",
         "c": ""
        },
        {
         "k": "Putting $\\tfrac34$ into the left side leaves $9 - 18 + 9 = 0$."
        }
       ],
       "ans": "$x = \\tfrac{3}{4}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Mental arithmetic",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Use a difference of squares to find $53^2 - 47^2$ without squaring.",
       "sol": [
        {
         "p": "The two numbers straddle $50$, so their sum and difference are easy. A pattern can replace heavy arithmetic."
        },
        {
         "w": "$(53 - 47)(53 + 47)$",
         "r": "Turn the difference of the squares into a product.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 53$, $b = 47$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$= 6 \\times 100 = 600$",
         "r": "Subtract and add, then multiply.",
         "m": "A1"
        },
        {
         "k": "Squaring the long way gives $2809 - 2209 = 600$."
        }
       ],
       "ans": "$600$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A square of side $5$ cm is cut from a square of side $x$ cm. The remaining area is $56$ cm². Write an equation and find $x$.\n\n[[geo auto 220 180 | poly 0,0 9,0 9,4 4,4 4,9 0,9 | dash 4,9 9,9 | dash 9,9 9,4 | side 9,0 0,0 x | side 0,0 0,9 x | side 9,9 9,4 5 cm | side 4,9 9,9 5 cm | name 3,2.2 56 cm²]]",
       "sol": [
        {
         "p": "The shaded area is one square minus another. That sentence is already the equation."
        },
        {
         "f": "[[geo auto 230 200 | poly 0,0 9,0 9,4 4,4 4,9 0,9 | dash 4,9 9,9 | dash 9,9 9,4 | side 9,0 0,0 x | side 0,0 0,9 x | side 9,9 9,4 5 cm | side 4,9 9,9 5 cm | name 6.5,6.5 25 cm² | name 3,2.2 56 cm²]]",
         "c": "The whole square is the remaining part and the piece that was cut."
        },
        {
         "w": "$x^2 - 5^2 = 56$",
         "r": "Subtract the area of the small square from the area of the large one.",
         "m": "M1",
         "rules": [
          [
           "Square",
           "$P = 4s$ and $A = s^2$",
           "side $x$, then side $5$"
          ]
         ],
         "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
        },
        {
         "h": "Method 1: Factor"
        },
        {
         "w": "$x^2 - 81 = 0$, so $(x - 9)(x + 9) = 0$",
         "r": "Subtract $56$ from both sides, then factor.",
         "m": "A1",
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
         "w": "$x = 9$ cm",
         "r": "Reject $x = -9$, because a length is positive.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 9$, $q = x + 9$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "h": "Method 2: Take square roots"
        },
        {
         "w": "$x^2 = 81$, so $x = \\pm 9$",
         "r": "Add $25$ to both sides, then take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 81$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = 9$ cm",
         "r": "Reject $x = -9$, because a length is positive.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "k": "A side of $9$ cm gives $81 - 25 = 56$ cm², the area in the question."
        }
       ],
       "ans": "$x = 9$ cm"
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
   "title": "Factoring by structure and factoring completely",
   "skills": "2.12, 2.13",
   "topic": "Solving by factoring",
   "uses": [
    5,
    6
   ],
   "goal": "Use a substitution to see a hidden pattern, and factor until nothing else factors.",
   "blocks": [
    {
     "k": "text",
     "h": "A substitution",
     "t": "Some expressions are quadratics in disguise. In $x^4 - 5x^2 + 4$, let $u = x^2$. Then it reads $u^2 - 5u + 4$, which you know how to factor. At the end, put $x^2$ back."
    },
    {
     "k": "ex",
     "h": "A quadratic in x²",
     "t": "Factor $x^4 - 5x^2 + 4$ completely.",
     "sol": [
      {
       "p": "Only even powers appear, so treat $x^2$ as a single block and factor a familiar trinomial."
      },
      {
       "w": "$u^2 - 5u + 4 = (u - 1)(u - 4)$",
       "r": "Let $u$ stand for $x^2$.",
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
       "w": "$(x^2 - 1)(x^2 - 4)$",
       "r": "Put $x^2$ back."
      },
      {
       "w": "$(x-1)(x+1)(x-2)(x+2)$",
       "r": "Each bracket still factors.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$b = 1$ in the first bracket and $b = 2$ in the second"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "f": "[[plot -3 3 -4 8 | grid | fn x^4-5x^2+4 | pt -2,0 sw (−2, 0) | pt -1,0 ne (−1, 0) | pt 1,0 nw (1, 0) | pt 2,0 se (2, 0) | tag 0.2,6.5 e u = x²]]",
       "c": "The four factors match the four places where $y = x^4 - 5x^2 + 4$ meets the $x$-axis."
      },
      {
       "k": "The original vanishes at $x = 1$ and at $x = 2$, since $1 - 5 + 4 = 0$ and $16 - 20 + 4 = 0$."
      }
     ],
     "ans": "$(x-1)(x+1)(x-2)(x+2)$"
    },
    {
     "k": "ex",
     "h": "A bracket as the variable",
     "t": "Factor $(x+3)^2 - 6(x+3) + 8$.",
     "sol": [
      {
       "p": "One bracket appears twice, so give it a short name and factor the simpler expression."
      },
      {
       "w": "$u^2 - 6u + 8 = (u - 2)(u - 4)$",
       "r": "Let $u$ stand for $x + 3$, then factor.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -2$, $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$(x + 3 - 2)(x + 3 - 4)$",
       "r": "Put the bracket back in place of $u$."
      },
      {
       "w": "$(x + 1)(x - 1)$",
       "r": "Combine the numbers in each bracket."
      },
      {
       "k": "At $x = 0$ the question gives $9 - 18 + 8 = -1$, and $1 \\times (-1) = -1$."
      }
     ],
     "ans": "$(x + 1)(x - 1)$"
    },
    {
     "k": "text",
     "h": "A checklist",
     "t": "To factor **completely**, work in this order:\n\n- Take out the greatest common factor.\n- Count the terms. Two terms: look for a difference of squares. Three: try a perfect square, then the trinomial methods. Four: try grouping.\n- Look at every factor again and keep going until none factors further."
    },
    {
     "k": "ex",
     "h": "Factor completely",
     "t": "Factor $3x^4 - 48$.",
     "sol": [
      {
       "p": "Follow the checklist: common factor first, then patterns, and keep going until nothing splits."
      },
      {
       "w": "$3(x^4 - 16)$",
       "r": "GCF first.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$3$ divides both terms"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$3(x^2 - 4)(x^2 + 4)$",
       "r": "Factor the bracket as two squares.",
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
       "w": "$3(x - 2)(x + 2)(x^2 + 4)$",
       "r": "$x^2 - 4$ factors again. $x^2 + 4$ does not.",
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
       "k": "Both the question and the factored form are worth $-45$ when $x = 1$."
      }
     ],
     "ans": "$3(x - 2)(x + 2)(x^2 + 4)$"
    },
    {
     "k": "trap",
     "h": "Watch out: put the original variable back",
     "t": "If you let $u = x^2$ and solve $u = 9$, you are not done. $x^2 = 9$ gives $x = \\pm 3$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What should you do first to factor $2x^3 - 18x$?",
     "opts": [
      {
       "t": "Use the difference of squares on $2x^3$ and $18x$",
       "fb": "Neither term is a square yet.",
       "ok": false,
       "y": "Applied a pattern to terms that are not yet squares."
      },
      {
       "t": "Divide by $x$",
       "fb": "That changes the expression.",
       "ok": false,
       "y": "Treated an expression like an equation that can be divided."
      },
      {
       "t": "Factor out $2x$",
       "fb": "The GCF comes first and reveals a difference of squares.",
       "ok": true
      },
      {
       "t": "Split the middle term",
       "fb": "There is no middle term.",
       "ok": false,
       "y": "Reached for a trinomial method with only two terms."
      }
     ],
     "sol": [
      {
       "p": "Before looking for any pattern, see what the two terms share."
      },
      {
       "w": "$2x^3 - 18x = 2x(x^2 - 9)$",
       "r": "Take out the GCF first. $2x$ divides both terms.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$2$ with $x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$= 2x(x - 3)(x + 3)$",
       "r": "Now you can see two squares.",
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
       "k": "Putting $x = 4$ into $2x^3 - 18x$ gives $56$, and so does $8 \\times 1 \\times 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which substitution turns $x^6 - 7x^3 - 8 = 0$ into a quadratic?",
     "opts": [
      {
       "t": "$u = x$",
       "fb": "That changes nothing.",
       "ok": false,
       "y": "Renamed the variable without changing the structure."
      },
      {
       "t": "$u = x^2$",
       "fb": "Then $x^3$ is not a whole power of $u$.",
       "ok": false,
       "y": "Picked a small power without checking that the larger one is its square."
      },
      {
       "t": "$u = x^3$",
       "fb": "Then $u^2 = x^6$ and the equation is $u^2 - 7u - 8 = 0$.",
       "ok": true
      },
      {
       "t": "$u = x^6$",
       "fb": "Then $x^3$ is $\\sqrt{u}$.",
       "ok": false,
       "y": "Named the larger power, which would leave a square root behind."
      }
     ],
     "sol": [
      {
       "p": "Look for one power in the equation that is the square of another."
      },
      {
       "w": "$u = x^3$, so $u^2 = (x^3)^2 = x^6$",
       "r": "The larger exponent is twice the smaller one, so let $u$ be the smaller power.",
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
       "w": "$u^2 - 7u - 8 = 0$, so $(u - 8)(u + 1) = 0$",
       "r": "Rewrite the equation in $u$, then factor.",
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
       "w": "$x^3 = 8$ or $x^3 = -1$, so $x = 2$ or $x = -1$",
       "r": "Put $x^3$ back and take cube roots.",
       "rules": [
        [
         "Solving with odd powers",
         "if $x^n = k$ and $n$ is odd, then $x = \\sqrt[n]{k}$",
         "$n = 3$"
        ]
       ],
       "y": "An odd power keeps the sign and always increases, so it reaches each value exactly once."
      },
      {
       "k": "Substituting, $2$ gives $64 - 56 - 8 = 0$ and $-1$ gives $1 + 7 - 8 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p7-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "Which is factored completely?",
     "opts": [
      {
       "t": "$(x - 3)(x + 3)(x^2 + 9)$",
       "fb": "No factor can be split further with real numbers.",
       "ok": true
      },
      {
       "t": "$(x - 3)(x^3 + 3x^2 + 9x + 27)$",
       "fb": "The cubic factors by grouping.",
       "ok": false,
       "y": "Missed that the cubic still factors by grouping."
      },
      {
       "t": "$(x^2 - 9)(x^2 + 9)$",
       "fb": "$x^2 - 9$ still factors.",
       "ok": false,
       "y": "Stopped while one bracket was still a difference of squares."
      },
      {
       "t": "$4(x^2 - 9)$",
       "fb": "$x^2 - 9$ still factors.",
       "ok": false,
       "y": "Took out a number and stopped there."
      }
     ],
     "sol": [
      {
       "p": "A product is finished only when no bracket can be split again, so test every bracket."
      },
      {
       "w": "$x^4 - 81 = (x^2 - 9)(x^2 + 9)$",
       "r": "Factor the two squares once.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x^2$, $b = 9$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x^2 - 9 = (x - 3)(x + 3)$",
       "r": "Check each factor again. This one factors.",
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
       "w": "$x^2 + 9$ does not factor",
       "r": "A sum of squares has no real factors, so the work is complete."
      },
      {
       "k": "At $x = 4$ the three brackets give $1 \\times 7 \\times 25 = 175$, which is $256 - 81$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p7-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many real solutions does $x^4 - 3x^2 - 4 = 0$ have?",
     "opts": [
      {
       "t": "$1$",
       "fb": "$x^2 = 4$ has two solutions.",
       "ok": false,
       "y": "Forgot the negative square root."
      },
      {
       "t": "$0$",
       "fb": "$x = 2$ works: $16 - 12 - 4 = 0$.",
       "ok": false,
       "y": "Gave up on the whole equation because one branch failed."
      },
      {
       "t": "$4$",
       "fb": "$x^2 = -1$ has no real solution.",
       "ok": false,
       "y": "Counted two roots for the negative value of $x^2$ too."
      },
      {
       "t": "$2$",
       "fb": "$u = 4$ or $u = -1$. Only $x^2 = 4$ has real solutions, $x = \\pm 2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Solve for $x^2$ first, then ask which of those values a real square can take."
      },
      {
       "f": "[[plot -3 3 -8 10 | fn x^4-3x^2-4 | pt -2,0 sw (−2, 0) | pt 2,0 se (2, 0) | tag 0.2,7 e u = x²]]",
       "c": "The graph crosses the x-axis twice."
      },
      {
       "w": "$u^2 - 3u - 4 = (u - 4)(u + 1) = 0$",
       "r": "Let $u$ stand for $x^2$. Rewrite the equation in $u$, then factor.",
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
       "w": "$x^2 = 4$ gives $x = \\pm 2$",
       "r": "Put $x^2$ back. This gives two real solutions.",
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
       "w": "$x^2 = -1$ gives no real solutions",
       "r": "A real square is never negative.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "so $x^2 \\ne -1$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "The graph cuts the axis only at $-2$ and $2$, which agrees with the count."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor completely",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$5x^2 - 45$",
       "sol": [
        {
         "p": "A common factor is hiding the pattern, so remove it first."
        },
        {
         "w": "$5(x^2 - 9)$",
         "r": "Take out the GCF, $5$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$5$ divides both terms"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$5(x^2 - 3^2)$",
         "r": "Write the bracket as two squares.",
         "m": "M1"
        },
        {
         "w": "$5(x - 3)(x + 3)$",
         "r": "Factor the bracket.",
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
         "k": "Both forms give $-45$ at $x = 0$ and $0$ at $x = 3$."
        }
       ],
       "ans": "$5(x - 3)(x + 3)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$2x^3 + 12x^2 + 18x$",
       "sol": [
        {
         "p": "Take out what all terms share, then test the three terms left for a square."
        },
        {
         "w": "$2x(x^2 + 6x + 9)$",
         "r": "Take out the GCF, $2x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2$ with $x$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "f": "[[area x 3 | x 3 | x² 3x ; 3x 9]]",
         "c": "Both sides are the same, so this is a square."
        },
        {
         "w": "$9 = 3^2$ and $2(x)(3) = 6x$",
         "r": "Check that the bracket is a perfect square trinomial.",
         "m": "M1"
        },
        {
         "w": "$2x(x + 3)^2$",
         "r": "Write the squared bracket.",
         "m": "A1",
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
         "k": "Expanding $2x(x^2 + 6x + 9)$ rebuilds $2x^3$, $12x^2$ and $18x$."
        }
       ],
       "ans": "$2x(x + 3)^2$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u2-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use a substitution",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^4 - 10x^2 + 9 = 0$.",
       "sol": [
        {
         "p": "With even powers only, solve for $x^2$ first and then undo the square, keeping both signs."
        },
        {
         "w": "$u^2 - 10u + 9 = 0$",
         "r": "Let $u$ stand for $x^2$. Since $x^4 = (x^2)^2$, this is a quadratic.",
         "m": "M1",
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
         "w": "$(u - 1)(u - 9) = 0$, so $u = 1$ or $u = 9$",
         "r": "Two numbers with product $9$ and sum $-10$ are $-1$ and $-9$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -1$, $q = -9$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x^2 = 1$ or $x^2 = 9$",
         "r": "Put $x^2$ back in place of $u$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm 1$ or $x = \\pm 3$",
         "r": "Take both square roots each time. There are four solutions.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 1$, then $a = 9$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "f": "[[plot -4 4 -20 20 | fn x^4-10x^2+9 | pt -3,0 sw (−3, 0) | pt -1,0 nw (−1, 0) | pt 1,0 ne (1, 0) | pt 3,0 se (3, 0) | tag 0.2,15 e u = x²]]",
         "c": ""
        },
        {
         "k": "Even powers ignore the sign, so it is enough that $1 - 10 + 9$ and $81 - 90 + 9$ are both $0$."
        }
       ],
       "ans": "$x = \\pm 1$ or $x = \\pm 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Factor $(2x-1)^2 - 25$.",
       "sol": [
        {
         "p": "Either treat the whole bracket as one square in the pattern, or expand first. Both must end alike."
        },
        {
         "h": "Method 1: Difference of squares"
        },
        {
         "w": "$(2x - 1)^2 - 5^2$",
         "r": "Write $25$ as $5^2$. The first square has a whole bracket.",
         "m": "M1"
        },
        {
         "w": "$(2x - 1 - 5)(2x - 1 + 5) = (2x - 6)(2x + 4)$",
         "r": "Factor into a difference times a sum.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 2x - 1$, $b = 5$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$2(x - 3) \\cdot 2(x + 2) = 4(x - 3)(x + 2)$",
         "r": "Take $2$ out of each bracket.",
         "m": "A1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2$ in each bracket"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "h": "Method 2: Expand first"
        },
        {
         "w": "$4x^2 - 4x + 1 - 25 = 4x^2 - 4x - 24$",
         "r": "Expand the square, then combine the constants.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 2x$, $b = 1$, with the minus sign"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$4(x^2 - x - 6)$",
         "r": "Take out the GCF, $4$.",
         "m": "A1"
        },
        {
         "w": "$4(x - 3)(x + 2)$",
         "r": "Two numbers with product $-6$ and sum $-1$ are $-3$ and $2$.",
         "m": "A1",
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
         "h": "Then"
        },
        {
         "k": "At $x = 3$ the question is $25 - 25 = 0$, and the factor $x - 3$ is zero there too."
        }
       ],
       "ans": "$4(x - 3)(x + 2)$"
      }
     ],
     "marks": 7
    },
    {
     "id": "u2-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Four factors",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Factor $x^5 - 16x$ completely.",
       "sol": [
        {
         "p": "Peel off the common factor, then use the square pattern as many times as it fits."
        },
        {
         "w": "$x(x^4 - 16)$",
         "r": "Take out the GCF, $x$.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$x$ is in both terms"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$x\\big((x^2)^2 - 4^2\\big) = x(x^2 - 4)(x^2 + 4)$",
         "r": "Factor the bracket as two squares.",
         "m": "M1",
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
         "w": "$x(x - 2)(x + 2)(x^2 + 4)$",
         "r": "$x^2 - 4$ splits once more.",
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
         "w": "$x^2 + 4$ does not factor, so this is complete",
         "r": "A sum of squares has no real factors.",
         "m": "A1"
        },
        {
         "k": "One test value settles it: $x = 1$ makes the original and the four factors both $-15$."
        }
       ],
       "ans": "$x(x - 2)(x + 2)(x^2 + 4)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Give all real solutions of $x^5 = 16x$.",
       "sol": [
        {
         "p": "Move everything to one side and reuse the factored form, since dividing by $x$ would lose a root."
        },
        {
         "w": "$x^5 - 16x = 0$, so $x(x - 2)(x + 2)(x^2 + 4) = 0$",
         "r": "Subtract $16x$ from both sides. Do not divide by $x$. Then use part (a).",
         "m": "M1"
        },
        {
         "w": "$x = 0$, $x = 2$ or $x = -2$",
         "r": "Set each factor equal to zero. $x^2 + 4$ is never $0$ for real $x$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $x$, $x - 2$, $x + 2$ and $x^2 + 4$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -3 3 -30 30 | fn x^5-16x | pt -2,0 nw (−2, 0) | pt 0,0 ne (0, 0) | pt 2,0 se (2, 0)]]",
         "c": ""
        },
        {
         "k": "In the equation, $2$ gives $32$ on both sides and $-2$ gives $-32$ on both."
        }
       ],
       "ans": "$x = 0, \\pm 2$"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Proportions that give quadratic equations",
   "skills": "2.14",
   "topic": "Solving by factoring",
   "uses": [
    7,
    "u1.5"
   ],
   "goal": "Cross multiply a proportion, solve the quadratic it makes, and reject values that are not allowed.",
   "blocks": [
    {
     "k": "text",
     "h": "Cross multiplying",
     "t": "If $\\dfrac{a}{b} = \\dfrac{c}{d}$, then $ad = bc$. This works because both sides are multiplied by $bd$.\n\nA denominator can never be $0$. Before you solve, write down the values that make a denominator zero. Any answer that matches must be rejected."
    },
    {
     "k": "ex",
     "h": "A proportion",
     "t": "Solve $\\dfrac{x}{4} = \\dfrac{9}{x}$.",
     "sol": [
      {
       "p": "Record what $x$ may not be, then clear both fractions in one move."
      },
      {
       "w": "$x \\ne 0$",
       "r": "The denominator $x$ cannot be zero.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "the denominator $x$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "$x \\cdot x = 4 \\cdot 9$, so $x^2 = 36$",
       "r": "Cross multiply.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x$, $b = 4$, $c = 9$, $d = x$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$x^2 - 36 = (x - 6)(x + 6) = 0$",
       "r": "Make one side zero, then factor.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x$, $b = 6$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x = 6$ or $x = -6$",
       "r": "Set each factor equal to zero. Both are allowed.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 6$, $q = x + 6$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -10 10 -5 5 | grid | line 0.25,0 | fn 9/x ; 0.5 10 | fn 9/x ; -10 -0.5 | pt 6,1.5 n (6, 3/2) | pt -6,-1.5 s (−6, −3/2)]]",
       "c": "$y = \\dfrac{x}{4}$ and $y = \\dfrac{9}{x}$ are equal at $x = 6$ and $x = -6$."
      },
      {
       "k": "At $6$ both fractions are $1.5$, and at $-6$ both are $-1.5$."
      }
     ],
     "ans": "$x = 6$ or $x = -6$"
    },
    {
     "k": "ex",
     "h": "With binomials",
     "t": "Solve $\\dfrac{x + 2}{3} = \\dfrac{8}{x}$.",
     "sol": [
      {
       "p": "The numerator $x + 2$ is one quantity, so it must stay in a bracket when cross multiplying."
      },
      {
       "w": "$x \\ne 0$",
       "r": "The denominator $x$ cannot be zero."
      },
      {
       "w": "$x(x + 2) = 3 \\cdot 8 = 24$",
       "r": "Cross multiply. Keep the bracket.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x + 2$, $b = 3$, $c = 8$, $d = x$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$x^2 + 2x - 24 = 0$",
       "r": "Expand and subtract $24$ from both sides."
      },
      {
       "w": "$(x + 6)(x - 4) = 0$",
       "r": "Two numbers with product $-24$ and sum $2$ are $6$ and $-4$.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 6$, $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = -6$ or $x = 4$",
       "r": "Set each factor equal to zero. Both are allowed.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x + 6$, $q = x - 4$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -10 10 -5 5 | grid | line 0.33333,0.66667 | fn 8/x ; 0.5 10 | fn 8/x ; -10 -0.5 | pt 4,2 n (4, 2) | dots -6,-1.3333 | tag -6.6,-2.2 s (−6, −4/3)]]",
       "c": "The two sides are equal at $x = -6$ and $x = 4$."
      },
      {
       "k": "Putting $4$ in gives $2$ on each side, and $-6$ gives $-\\tfrac43$ on each."
      }
     ],
     "ans": "$x = -6$ or $x = 4$"
    },
    {
     "k": "ex",
     "h": "An excluded value",
     "t": "Solve $\\dfrac{x^2}{x - 3} = \\dfrac{9}{x - 3}$.",
     "sol": [
      {
       "p": "The denominators already match, but the value that empties them must be ruled out from the start."
      },
      {
       "w": "$x \\ne 3$",
       "r": "Note the restriction first.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x - 3$ cannot be $0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "$x^2 = 9$",
       "r": "The denominators match, so the numerators are equal."
      },
      {
       "w": "$x = 3$ or $x = -3$",
       "r": "Take both square roots.",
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
       "w": "$x = -3$",
       "r": "Reject $x = 3$, because it makes the denominator zero."
      },
      {
       "k": "At $-3$ both sides equal $\\dfrac{9}{-6}$, an ordinary number."
      }
     ],
     "ans": "$x = -3$"
    },
    {
     "k": "trap",
     "h": "Watch out: keep the brackets",
     "t": "Cross multiplying $\\dfrac{x+1}{5} = \\dfrac{2}{x-2}$ gives $(x+1)(x-2) = 10$. Without the brackets you would be multiplying only the $1$ by the $x$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first thing to note before solving $\\dfrac{5}{x - 2} = \\dfrac{x}{3}$?",
     "opts": [
      {
       "t": "$x \\ne 3$",
       "fb": "$3$ is a constant denominator. It puts no limit on $x$.",
       "ok": false,
       "y": "Read a constant denominator as a limit on $x$."
      },
      {
       "t": "$x \\ne 5$",
       "fb": "$5$ is a numerator.",
       "ok": false,
       "y": "Looked at a numerator instead of a denominator."
      },
      {
       "t": "$x \\ne 2$",
       "fb": "That value makes the denominator zero.",
       "ok": true
      },
      {
       "t": "$x \\ne 0$",
       "fb": "$x = 0$ only appears in a numerator.",
       "ok": false,
       "y": "Treated a zero numerator as forbidden."
      }
     ],
     "sol": [
      {
       "p": "Only a denominator that contains the unknown can become zero, so find it."
      },
      {
       "w": "$x - 2 \\ne 0$",
       "r": "A denominator can never be zero.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "the denominator $x - 2$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "$x \\ne 2$",
       "r": "Write this first, so that you can reject it later if it appears."
      },
      {
       "k": "At $x = 2$ the left side would be $\\dfrac{5}{0}$, which has no value."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p8-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What does $\\dfrac{x}{x+4} = \\dfrac{2}{x}$ become after cross multiplying?",
     "opts": [
      {
       "t": "$2x + 4 = 2x$",
       "fb": "Each numerator multiplies the **other** denominator.",
       "ok": false,
       "y": "Multiplied the wrong pairs, so that no $x^2$ appears."
      },
      {
       "t": "$x^2 = 2(x + 4)$",
       "fb": "Each numerator multiplies the other denominator, with brackets kept.",
       "ok": true
      },
      {
       "t": "$x^2 = 2x + 4$",
       "fb": "The $2$ multiplies the whole of $x + 4$.",
       "ok": false,
       "y": "Dropped the brackets, so that $2$ multiplied only $x$."
      },
      {
       "t": "$2x = x(x + 4)$",
       "fb": "The wrong pairs were multiplied.",
       "ok": false,
       "y": "Paired the parts straight across instead of diagonally."
      }
     ],
     "sol": [
      {
       "p": "Cross multiply along the diagonals, and keep any sum inside brackets."
      },
      {
       "w": "$x \\cdot x = 2 \\cdot (x + 4)$",
       "r": "Multiply each numerator by the other denominator. Put $x + 4$ in brackets.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$a = x$, $b = x + 4$, $c = 2$, $d = x$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$x^2 = 2x + 8$, so $x^2 - 2x - 8 = 0$",
       "r": "Expand and make one side zero."
      },
      {
       "w": "$(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$",
       "r": "Factor. Both values are allowed.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$, $q = 2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "At $x = 4$ the proportion reads $\\tfrac48 = \\tfrac24$, which is true."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p8-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why is cross multiplying allowed when you solve $\\dfrac{a}{b} = \\dfrac{c}{d}$, with $b$ and $d$ not zero?",
     "opts": [
      {
       "t": "It multiplies both sides by the same nonzero quantity, $bd$",
       "fb": "That keeps the equation true and clears the fractions.",
       "ok": true
      },
      {
       "t": "It works for any two expressions joined by addition",
       "fb": "It needs one fraction on each side of an equals sign.",
       "ok": false,
       "y": "Stretched the shortcut to sums, where it fails."
      },
      {
       "t": "It removes the need to check restrictions",
       "fb": "Restrictions still have to be checked.",
       "ok": false,
       "y": "Believed that clearing fractions also removes restrictions."
      },
      {
       "t": "It swaps the numerators and denominators",
       "fb": "That is not what happens.",
       "ok": false,
       "y": "Described how the shortcut looks instead of why it works."
      }
     ],
     "sol": [
      {
       "p": "Cross multiplying is a shortcut. Find the ordinary step that is hiding inside it."
      },
      {
       "w": "$\\dfrac{a}{b} \\cdot bd = \\dfrac{c}{d} \\cdot bd$",
       "r": "Let $a$, $b$, $c$ and $d$ be the four parts. Multiply both sides by the nonzero quantity $bd$."
      },
      {
       "w": "$ad = bc$",
       "r": "Cancel $b$ on the left and $d$ on the right.",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "the general statement for $\\dfrac ab = \\dfrac cd$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "k": "With $\\tfrac12 = \\tfrac36$, the diagonal products $1 \\times 6$ and $2 \\times 3$ are equal."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p8-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You solve a proportion and get $x = 1$ and $x = 5$, but one denominator is $x - 5$. What are the solutions?",
     "opts": [
      {
       "t": "Neither",
       "fb": "$x = 1$ is allowed.",
       "ok": false,
       "y": "Rejected both because one of them failed."
      },
      {
       "t": "Only $x = 5$",
       "fb": "That is the value that must be removed.",
       "ok": false,
       "y": "Kept the excluded value and dropped the good one."
      },
      {
       "t": "Only $x = 1$",
       "fb": "$x = 5$ makes a denominator zero, so it is rejected.",
       "ok": true
      },
      {
       "t": "Both",
       "fb": "One of them cannot be substituted into the original.",
       "ok": false,
       "y": "Kept a value without testing the denominator."
      }
     ],
     "sol": [
      {
       "p": "Test each answer in the denominator that is able to vanish."
      },
      {
       "w": "$x = 5$: $\\; x - 5 = 5 - 5 = 0$",
       "r": "Test each value in the denominator. Division by zero is not defined, so reject it.",
       "rules": [
        [
         "Excluded values",
         "a denominator can never be $0$",
         "$x - 5$ cannot be $0$"
        ]
       ],
       "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "$x = 1$: $\\; 1 - 5 = -4 \\ne 0$",
       "r": "This value is allowed, so it is the only solution."
      },
      {
       "k": "With $x = 1$ one divides by $-4$, which causes no trouble."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve a proportion",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $\\dfrac{x}{5} = \\dfrac{20}{x}$.",
       "sol": [
        {
         "p": "Cross multiplying leaves a pure square, so remember both signs."
        },
        {
         "w": "$x \\cdot x = 5 \\cdot 20$, so $x^2 = 100$",
         "r": "Cross multiply. Note that $x \\ne 0$.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = x$, $b = 5$, $c = 20$, $d = x$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x^2 - 100 = (x - 10)(x + 10) = 0$",
         "r": "Make one side zero and factor. You can also take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x$, $b = 10$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x = 10$ or $x = -10$",
         "r": "Set each factor equal to zero. Both are allowed.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 10$, $q = x + 10$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[nl -12 12 2 | {-10} U {10}]]",
         "c": "Two numbers have the square $100$."
        },
        {
         "k": "Each side is $2$ when $x = 10$, and each is $-2$ when $x = -10$."
        }
       ],
       "ans": "$x = \\pm 10$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u2-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Binomials in a proportion",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{x - 1}{4} = \\dfrac{5}{x + 7}$.",
       "sol": [
        {
         "p": "Each binomial stays in brackets through the cross multiplication. Then make one side zero."
        },
        {
         "w": "$(x - 1)(x + 7) = 4 \\cdot 5 = 20$",
         "r": "Cross multiply and keep the brackets. Note that $x \\ne -7$.",
         "m": "M1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = x - 1$, $b = 4$, $c = 5$, $d = x + 7$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels."
        },
        {
         "w": "$x^2 + 6x - 7 = 20$, so $x^2 + 6x - 27 = 0$",
         "r": "Expand, then subtract $20$ from both sides.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "four products"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "f": "[[area x 9 | x −3 | x² 9x ; −3x −27]]",
         "c": "The middle boxes add to $6x$."
        },
        {
         "w": "$(x + 9)(x - 3) = 0$",
         "r": "Two numbers with product $-27$ and sum $6$ are $9$ and $-3$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = 9$, $q = -3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = -9$ or $x = 3$",
         "r": "Set each factor equal to zero. Both are allowed.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x + 9$, $q = x - 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "At $3$ both fractions are one half, and at $-9$ both are $-\\tfrac52$."
        }
       ],
       "ans": "$x = -9$ or $x = 3$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A value to reject",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\dfrac{x(x - 2)}{x - 4} = \\dfrac{8}{x - 4}$.",
       "sol": [
        {
         "p": "Write down the forbidden value before anything else, because it may well turn up as a root."
        },
        {
         "w": "$x \\ne 4$",
         "r": "Write the restriction first, because $x - 4$ cannot be zero.",
         "m": "A1",
         "rules": [
          [
           "Excluded values",
           "a denominator can never be $0$",
           "the denominator $x - 4$"
          ]
         ],
         "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
        },
        {
         "w": "$x(x - 2) = 8$, so $x^2 - 2x - 8 = 0$",
         "r": "The denominators are equal, so the numerators are equal. Expand and subtract $8$.",
         "m": "M1"
        },
        {
         "w": "$(x - 4)(x + 2) = 0$, so $x = 4$ or $x = -2$",
         "r": "Two numbers with product $-8$ and sum $-2$ are $-4$ and $2$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -4$, $q = 2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = -2$",
         "r": "Reject $x = 4$, because it makes the denominator zero.",
         "m": "A1"
        },
        {
         "k": "For $x = -2$ each side is $\\dfrac{8}{-6}$."
        }
       ],
       "ans": "$x = -2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Two triangles are similar. Sides of length $x$ and $4$ on the small triangle match sides of length $x + 6$ and $2x + 2$ on the large one. Write a proportion and solve it for $x$.\n\n[[geo auto 320 150 | poly 0,0 4,0 1.2,3 | poly 6,0 14,0 8.4,6 | side 4,0 0,0 x | side 1.2,3 4,0 4 | side 14,0 6,0 x + 6 | side 8.4,6 14,0 2x + 2]]",
       "sol": [
        {
         "p": "Similar shapes keep one ratio between matching sides, so set two such ratios equal."
        },
        {
         "w": "$\\dfrac{x}{x + 6} = \\dfrac{4}{2x + 2}$",
         "r": "In similar triangles, small side over matching large side is always the same.",
         "m": "M1",
         "rules": [
          [
           "Similar figures",
           "matching angles are equal, and matching sides have one common ratio",
           "$x$ matches $x + 6$, and $4$ matches $2x + 2$"
          ]
         ],
         "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
        },
        {
         "w": "$x(2x + 2) = 4(x + 6)$, so $2x^2 - 2x - 24 = 0$ and $2(x - 4)(x + 3) = 0$",
         "r": "Cross multiply, expand, make one side zero, then factor.",
         "m": "A1",
         "rules": [
          [
           "Cross multiplication",
           "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
           "$a = x$, $b = x + 6$, $c = 4$, $d = 2x + 2$"
          ],
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "after taking out $2$: $p = -4$, $q = 3$"
          ]
         ],
         "y": "Multiply both sides by $bd$ and each denominator cancels.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 4$",
         "r": "Reject $x = -3$, because a length is positive.",
         "m": "A1"
        },
        {
         "k": "With $x = 4$ the small sides are $4$ and $4$ and the large ones $10$ and $10$, one common ratio."
        }
       ],
       "ans": "$x = 4$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 9,
   "title": "Square roots and completing the square",
   "skills": "2.15, 2.16",
   "topic": "Quadratic methods",
   "uses": [
    6,
    "u1.2"
   ],
   "goal": "Solve quadratics by taking square roots, and complete the square when there is no root to take yet.",
   "blocks": [
    {
     "k": "text",
     "h": "Square rooting",
     "t": "If $x^2 = k$ and $k > 0$, then $x = \\sqrt{k}$ or $x = -\\sqrt{k}$. We write $x = \\pm\\sqrt{k}$. The same works with a bracket: if $(x - 3)^2 = 16$, then $x - 3 = \\pm 4$."
    },
    {
     "k": "ex",
     "h": "Isolate the square first",
     "t": "Solve $2(x + 1)^2 - 18 = 0$.",
     "sol": [
      {
       "p": "The unknown sits inside a single square, so peel away everything around that square."
      },
      {
       "w": "$2(x + 1)^2 = 18$",
       "r": "Add $18$ to both sides."
      },
      {
       "w": "$(x + 1)^2 = 9$",
       "r": "Divide both sides by $2$."
      },
      {
       "w": "$x + 1 = \\pm 3$",
       "r": "Take both square roots.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 9$, applied to $x + 1$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 2$ or $x = -4$",
       "r": "Subtract $1$: $\\; 3 - 1$ and $-3 - 1$."
      },
      {
       "f": "[[plot -6 4 -20 15 | grid | fn 2(x+1)^2-18 | pt -4,0 sw (−4, 0) | pt 2,0 se (2, 0)]]",
       "c": "The solutions are the same distance, $3$, on each side of $x = -1$."
      },
      {
       "k": "Each answer makes the bracket $\\pm 3$, so the left side is $2 \\times 9 - 18 = 0$."
      }
     ],
     "ans": "$x = 2$ or $x = -4$"
    },
    {
     "k": "text",
     "h": "Completing the square",
     "t": "To turn $x^2 + bx$ into a square, add $\\left(\\dfrac{b}{2}\\right)^2$:\n\n$$x^2 + bx + \\left(\\tfrac{b}{2}\\right)^2 = \\left(x + \\tfrac{b}{2}\\right)^2$$\n\nWhatever you add to one side you must add to the other.\n\n[[area x 3 | x 3 | x² 3x ; 3x ~]]\n\nThis shows $x^2 + 6x$. The empty corner is $3$ by $3$, so adding $9$ completes the square: $x^2 + 6x + 9 = (x + 3)^2$.\n\n[[desmos square]]"
    },
    {
     "k": "ex",
     "h": "Complete the square",
     "t": "Solve $x^2 + 6x - 2 = 0$.",
     "sol": [
      {
       "p": "No pair of integers will factor this, so build a perfect square on the left."
      },
      {
       "w": "$x^2 + 6x = 2$",
       "r": "Add $2$ to both sides, so that only the $x$-terms are on the left."
      },
      {
       "w": "$x^2 + 6x + 9 = 2 + 9$",
       "r": "Half of $6$ is $3$, and $3^2 = 9$. Add it to both sides.",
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
       "w": "$(x + 3)^2 = 11$",
       "r": "The left side is now a square."
      },
      {
       "w": "$x + 3 = \\pm\\sqrt{11}$",
       "r": "Take both square roots.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 11$, applied to $x + 3$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = -3 \\pm \\sqrt{11}$",
       "r": "Subtract $3$ from both sides."
      },
      {
       "f": "[[plot -9 3 -14 10 | grid | fn x^2+6x-2 | pt -6.317,0 sw −6.32 | pt 0.317,0 se 0.32]]",
       "c": "$-3 + \\sqrt{11} \\approx 0.32$ and $-3 - \\sqrt{11} \\approx -6.32$."
      },
      {
       "k": "The two roots add to $-6$ and multiply to $9 - 11 = -2$, the numbers this equation demands."
      }
     ],
     "ans": "$x = -3 \\pm \\sqrt{11}$"
    },
    {
     "k": "ex",
     "h": "A leading coefficient",
     "t": "Solve $2x^2 - 8x + 3 = 0$.",
     "sol": [
      {
       "p": "The square pattern needs a leading coefficient of $1$, so divide before completing."
      },
      {
       "w": "$x^2 - 4x + \\tfrac{3}{2} = 0$",
       "r": "Divide every term by $2$."
      },
      {
       "w": "$x^2 - 4x = -\\tfrac{3}{2}$",
       "r": "Subtract $\\tfrac{3}{2}$ from both sides."
      },
      {
       "w": "$x^2 - 4x + 4 = -\\tfrac{3}{2} + 4$",
       "r": "Half of $-4$ is $-2$, and $(-2)^2 = 4$. Add it to both sides.",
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
       "w": "$(x - 2)^2 = \\tfrac{5}{2}$",
       "r": "Write the left side as a square."
      },
      {
       "w": "$x - 2 = \\pm\\sqrt{\\tfrac{5}{2}} = \\pm\\dfrac{\\sqrt{10}}{2}$",
       "r": "Take both square roots. Write $\\tfrac{5}{2}$ as $\\tfrac{10}{4}$.",
       "rules": [
        [
         "Quotient of roots",
         "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
         "$\\sqrt{\\tfrac{10}{4}}$ has top $10$ and bottom $4$"
        ]
       ],
       "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
      },
      {
       "w": "$x = 2 \\pm \\dfrac{\\sqrt{10}}{2}$",
       "r": "Add $2$ to both sides."
      },
      {
       "k": "Sum of the roots: $4$. Product: $4 - \\tfrac{10}{4} = \\tfrac32$. Both fit $x^2 - 4x + \\tfrac32$."
      }
     ],
     "ans": "$x = 2 \\pm \\dfrac{\\sqrt{10}}{2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: two roots",
     "t": "$x^2 = 25$ has **two** solutions, $5$ and $-5$. The symbol $\\sqrt{25}$ means only $5$, so write the $\\pm$ yourself."
    }
   ],
   "graphs": {
    "square": {
     "cap": "y = (x + h)² + k. The lowest point of the curve is at (−h, k).",
     "view": [
      -9.0,
      9.0,
      -10.0,
      12.0
     ],
     "items": [
      {
       "latex": "y=(x+h)^{2}+k",
       "color": "blue"
      },
      {
       "latex": "h=3",
       "slider": [
        -5.0,
        5.0,
        0.5
       ]
      },
      {
       "latex": "k=-4",
       "slider": [
        -8.0,
        8.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "u2-p9-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What number completes the square for $x^2 - 10x$?",
     "opts": [
      {
       "t": "$25$",
       "fb": "Half of $-10$ is $-5$, and $(-5)^2 = 25$.",
       "ok": true
      },
      {
       "t": "$-25$",
       "fb": "A square is never negative.",
       "ok": false,
       "y": "Kept the minus sign after squaring."
      },
      {
       "t": "$5$",
       "fb": "Square the half.",
       "ok": false,
       "y": "Halved the coefficient and stopped without squaring."
      },
      {
       "t": "$100$",
       "fb": "Halve before squaring.",
       "ok": false,
       "y": "Squared the coefficient before halving it."
      }
     ],
     "sol": [
      {
       "p": "Picture the missing corner of a square: its side is half the $x$-coefficient."
      },
      {
       "f": "[[area x −5 | x −5 | x² −5x ; −5x 25]]",
       "c": "The missing corner is (−5)² = 25."
      },
      {
       "w": "$\\left(\\dfrac{-10}{2}\\right)^2 = (-5)^2 = 25$",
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
       "r": "Check: $2(x)(5) = 10x$, so the pattern fits."
      },
      {
       "k": "Expanding $(x - 5)(x - 5)$ returns $-10x$ in the middle and $25$ at the end."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p9-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What are the solutions of $(x - 2)^2 = 49$?",
     "opts": [
      {
       "t": "$x = 51$",
       "fb": "Take the root before adding.",
       "ok": false,
       "y": "Added $2$ to $49$ before taking the root."
      },
      {
       "t": "$x = 9$ or $x = -5$",
       "fb": "$x - 2 = \\pm 7$, then add 2.",
       "ok": true
      },
      {
       "t": "$x = 9$ only",
       "fb": "Do not forget the negative root.",
       "ok": false,
       "y": "Took only the positive square root."
      },
      {
       "t": "$x = 5$ or $x = -9$",
       "fb": "Add 2 to $\\pm 7$, do not subtract it.",
       "ok": false,
       "y": "Subtracted $2$ instead of adding it."
      }
     ],
     "sol": [
      {
       "p": "A square equal to a positive number allows two values inside the bracket."
      },
      {
       "f": "[[plot -8 12 -10 70 | fn (x-2)^2 | dash 0,49 | pt -5,49 sw −5 | pt 9,49 se 9]]",
       "c": ""
      },
      {
       "w": "$x - 2 = \\pm 7$",
       "r": "Take **both** square roots of $49$.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 49$, applied to $x - 2$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 2 + 7 = 9$ or $x = 2 - 7 = -5$",
       "r": "Add $2$ to both sides in each case."
      },
      {
       "k": "Putting them back, $7^2$ and $(-7)^2$ are both $49$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p9-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many real solutions does $(x + 4)^2 = -9$ have?",
     "opts": [
      {
       "t": "One",
       "fb": "A repeated root needs the right side to be $0$.",
       "ok": false,
       "y": "Confused a negative right side with zero."
      },
      {
       "t": "Two",
       "fb": "That needs a positive right side.",
       "ok": false,
       "y": "Expected a plus and a minus root whatever the sign."
      },
      {
       "t": "Infinitely many",
       "fb": "Only an identity has that.",
       "ok": false,
       "y": "Confused having no solutions with every number working."
      },
      {
       "t": "None",
       "fb": "A real square is never negative.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Before solving, ask whether a square can ever equal the number on the right."
      },
      {
       "f": "[[plot -9 1 -12 12 | fn (x+4)^2 | dash 0,-9]]",
       "c": "A square is never negative, so the graph never reaches y = −9."
      },
      {
       "w": "$(x + 4)^2 \\ge 0$ for every real $x$",
       "r": "A real square is never negative.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x + 4$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "$-9 < 0$",
       "r": "The right side is negative, so the two sides are never equal. There are no real solutions."
      },
      {
       "k": "The smallest the left side ever gets is $0$, at $x = -4$, still above $-9$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p9-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "The completed square form of $y = x^2 + 8x + 10$ is $y = (x+4)^2 - 6$. What is the minimum value of $y$?",
     "opts": [
      {
       "t": "$-6$",
       "fb": "The square is at least $0$, so $y$ is at least $-6$, reached at $x = -4$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "The square has minimum $0$, then you subtract $6$.",
       "ok": false,
       "y": "Stopped at the smallest square and forgot the $-6$."
      },
      {
       "t": "$10$",
       "fb": "That is the $y$-intercept.",
       "ok": false,
       "y": "Gave the height of the graph at $x = 0$."
      },
      {
       "t": "$-4$",
       "fb": "That is the $x$-value where the minimum happens.",
       "ok": false,
       "y": "Gave the place where the minimum happens instead of its value."
      }
     ],
     "sol": [
      {
       "p": "The only part that changes is a square, and you know the smallest value a square takes."
      },
      {
       "f": "[[plot -9 1 -8 12 | fn (x+4)^2-6 | pt -4,-6 s (−4, −6)]]",
       "c": ""
      },
      {
       "w": "$(x + 4)^2 \\ge 0$",
       "r": "A square is never negative.",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$u = x + 4$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "w": "$y = (x + 4)^2 - 6 \\ge -6$",
       "r": "Subtract $6$ from both sides.",
       "rules": [
        [
         "Adding to both sides",
         "if $a < b$, then $a + c < b + c$, and the same for subtracting",
         "taking away $6$ keeps $\\ge$"
        ]
       ],
       "y": "Both sides move the same distance along the number line, so their order stays."
      },
      {
       "w": "$x = -4$ gives $y = 0 - 6 = -6$",
       "r": "The minimum is reached when the square is $0$.",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = -4$, $k = -6$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "k": "The neighbors $x = -5$ and $x = -3$ both give $-5$, which is higher."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Square root method",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$x^2 - 27 = 0$",
       "sol": [
        {
         "p": "With no $x$ term, isolate $x^2$, take both roots and then simplify."
        },
        {
         "w": "$x^2 = 27$, so $x = \\pm\\sqrt{27}$",
         "r": "Add $27$ to both sides, then take both square roots.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 27$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = \\pm\\sqrt{9 \\times 3} = \\pm 3\\sqrt{3}$",
         "r": "Take out the perfect square $9$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$, $b = 3$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "Squaring $3\\sqrt3$ or $-3\\sqrt3$ gives $9 \\times 3 = 27$."
        }
       ],
       "ans": "$x = \\pm 3\\sqrt{3}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$3(x - 4)^2 = 75$",
       "sol": [
        {
         "p": "Free the square first by removing the $3$ in front of it."
        },
        {
         "w": "$(x - 4)^2 = 25$",
         "r": "Divide both sides by $3$ to get the square alone.",
         "m": "M1"
        },
        {
         "w": "$x - 4 = \\pm 5$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 25$, applied to $x - 4$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = 9$ or $x = -1$",
         "r": "Add $4$: $\\; 4 + 5$ and $4 - 5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -3 11 -10 100 | fn 3(x-4)^2 | dash 0,75 | pt -1,75 sw −1 | pt 9,75 se 9]]",
         "c": ""
        },
        {
         "k": "Both answers are $5$ away from $4$, and $3 \\times 25 = 75$."
        }
       ],
       "ans": "$x = 9$ or $x = -1$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Complete the square",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^2 - 8x + 5 = 0$ by completing the square.",
       "sol": [
        {
         "p": "Move the constant away, add the square of half the middle coefficient, then take roots."
        },
        {
         "f": "[[area x −4 | x −4 | x² −4x ; −4x 16]]",
         "c": "x² − 8x needs 16 more to be a complete square."
        },
        {
         "w": "$x^2 - 8x = -5$",
         "r": "Subtract $5$ from both sides.",
         "m": ""
        },
        {
         "w": "$x^2 - 8x + 16 = -5 + 16$",
         "r": "Half of $-8$ is $-4$, and $(-4)^2 = 16$. Add it to both sides.",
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
         "w": "$(x - 4)^2 = 11$",
         "r": "Write the left side as a square.",
         "m": "A1"
        },
        {
         "w": "$x - 4 = \\pm\\sqrt{11}$",
         "r": "Take both square roots.",
         "m": "M1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 11$, applied to $x - 4$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = 4 \\pm \\sqrt{11}$",
         "r": "Add $4$ to both sides.",
         "m": "A1"
        },
        {
         "f": "[[plot -1 9 -13 8 | fn x^2-8x+5 | va 4 | pt 0.683,0 sw 0.683 | pt 7.317,0 se 7.32 | pt 4,-11 s (4, −11)]]",
         "c": "4 − √11 is about 0.683 and 4 + √11 is about 7.32."
        },
        {
         "k": "The roots add to $8$ and multiply to $16 - 11 = 5$, as $x^2 - 8x + 5$ requires."
        }
       ],
       "ans": "$x = 4 \\pm \\sqrt{11}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A leading coefficient of 3",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $3x^2 + 12x - 4 = 0$ by completing the square.",
       "sol": [
        {
         "p": "Make the leading coefficient $1$ first. The fractions that follow are the price."
        },
        {
         "w": "$x^2 + 4x = \\tfrac{4}{3}$",
         "r": "Divide every term by $3$, then add $\\tfrac{4}{3}$ to both sides.",
         "m": "M1"
        },
        {
         "w": "$x^2 + 4x + 4 = \\tfrac{4}{3} + 4$",
         "r": "Half of $4$ is $2$, and $2^2 = 4$. Add it to both sides.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "$b = 4$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "$(x + 2)^2 = \\tfrac{4}{3} + \\tfrac{12}{3} = \\tfrac{16}{3}$",
         "r": "Write the left side as a square and add the fractions.",
         "m": "A1"
        },
        {
         "w": "$x + 2 = \\pm\\sqrt{\\tfrac{16}{3}} = \\pm\\dfrac{4}{\\sqrt{3}}$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$a = 16$, $b = 3$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$x = -2 \\pm \\dfrac{4\\sqrt{3}}{3}$",
         "r": "Subtract $2$. Multiply the top and bottom of the fraction by $\\sqrt{3}$.",
         "m": "A1",
         "rules": [
          [
           "Rationalizing a denominator",
           "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
           "$a = 4$, $b = 3$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
        },
        {
         "n": "$-2 \\pm \\dfrac{4}{\\sqrt{3}}$ is also correct."
        },
        {
         "f": "[[plot -6 2 -18 12 | fn 3x^2+12x-4 | va -2 | pt -4.309,0 sw −4.31 | pt 0.309,0 se 0.309]]",
         "c": ""
        },
        {
         "k": "Their sum is $-4$ and their product $4 - \\tfrac{16}{3} = -\\tfrac43$, which fits $x^2 + 4x - \\tfrac43$."
        }
       ],
       "ans": "$x = -2 \\pm \\dfrac{4\\sqrt{3}}{3}$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 10,
   "title": "The quadratic formula",
   "skills": "2.17",
   "topic": "Quadratic methods",
   "uses": [
    9
   ],
   "goal": "Solve any quadratic with the formula, and use the discriminant to predict the number of solutions.",
   "blocks": [
    {
     "k": "text",
     "h": "The formula",
     "t": "Completing the square on $ax^2 + bx + c = 0$ gives\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\nThe equation must be in the form $ax^2 + bx + c = 0$ before you read $a$, $b$ and $c$.\n\nThe part under the root, $b^2 - 4ac$, is the **discriminant**.\n\n| Discriminant ¦ Real solutions ¦ The graph\n| Positive ¦ Two ¦ Crosses the $x$-axis twice\n| Zero ¦ One ¦ Touches the $x$-axis once\n| Negative ¦ None ¦ Does not reach the $x$-axis\n\n[[plot -7 7 -4 8 | noxt | noyt | fn (x+4)^2-2 | fn x^2 | fn (x-4)^2+2 | tag -4,-2.2 s positive | tag 0,-0.2 s zero | tag 4,1.6 s negative]]\n\nThe label under each curve is the sign of its discriminant.\n\n[[desmos disc]]"
    },
    {
     "k": "ex",
     "h": "Use the formula",
     "t": "Solve $2x^2 - 3x - 4 = 0$.",
     "sol": [
      {
       "p": "No integer factors exist here, so use the formula, keeping each number's sign."
      },
      {
       "w": "Coefficients $2$, $-3$ and $-4$",
       "r": "Read them with their signs."
      },
      {
       "w": "$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 4(2)(-4)}}{2(2)}$",
       "r": "Substitute into the formula.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 2$, $b = -3$, $c = -4$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{3 \\pm \\sqrt{9 + 32}}{4}$",
       "r": "$-4(2)(-4) = +32$."
      },
      {
       "w": "$x = \\dfrac{3 \\pm \\sqrt{41}}{4}$",
       "r": "$41$ has no square factor, so stop here."
      },
      {
       "f": "[[plot -4 5 -8 12 | grid | fn 2x^2-3x-4 | pt -0.851,0 sw −0.85 | pt 2.351,0 se 2.35]]",
       "c": "As decimals, the solutions are about $2.35$ and $-0.85$."
      },
      {
       "k": "The roots add to $\\tfrac32$ and multiply to $\\tfrac{9 - 41}{16} = -2$, as this equation requires."
      }
     ],
     "ans": "$x = \\dfrac{3 \\pm \\sqrt{41}}{4}$"
    },
    {
     "k": "ex",
     "h": "Simplify the root",
     "t": "Solve $x^2 + 4x - 3 = 0$.",
     "sol": [
      {
       "p": "Substitute into the formula, then simplify the root before dividing anything."
      },
      {
       "w": "$x = \\dfrac{-4 \\pm \\sqrt{4^2 - 4(1)(-3)}}{2(1)}$",
       "r": "Substitute the three coefficients.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = 4$, $c = -3$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{-4 \\pm \\sqrt{28}}{2}$",
       "r": "$16 + 12 = 28$."
      },
      {
       "w": "$\\sqrt{28} = \\sqrt{4 \\times 7} = 2\\sqrt{7}$",
       "r": "Take out the perfect square.",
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
       "w": "$x = \\dfrac{-4 \\pm 2\\sqrt{7}}{2} = -2 \\pm \\sqrt{7}$",
       "r": "Divide **both** terms by $2$."
      },
      {
       "f": "[[plot -7 3 -10 10 | grid | fn x^2+4x-3 | pt -4.646,0 sw −4.65 | pt 0.646,0 se 0.65]]",
       "c": "As decimals, the solutions are about $0.65$ and $-4.65$."
      },
      {
       "k": "Adding the two roots gives $-4$, and multiplying them gives $4 - 7 = -3$."
      }
     ],
     "ans": "$x = -2 \\pm \\sqrt{7}$"
    },
    {
     "k": "trap",
     "h": "Watch out: the whole top is divided",
     "t": "In $\\dfrac{-4 \\pm 2\\sqrt{7}}{2}$ both terms are divided by 2. It is not $-4 \\pm \\sqrt{7}$."
    }
   ],
   "graphs": {
    "disc": {
     "cap": "y = x² + bx + c. Change b and c, and count the crossings.",
     "view": [
      -10.0,
      10.0,
      -12.0,
      14.0
     ],
     "items": [
      {
       "latex": "y=x^{2}+bx+c",
       "color": "blue"
      },
      {
       "latex": "b=-2",
       "slider": [
        -8.0,
        8.0,
        1.0
       ]
      },
      {
       "latex": "c=-3",
       "slider": [
        -8.0,
        8.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "u2-p10-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Before using the quadratic formula on $3x^2 = 5x - 1$, what should you write?",
     "opts": [
      {
       "t": "$3x^2 + 5x + 1 = 0$",
       "fb": "$5x$ becomes $-5x$ when it moves left.",
       "ok": false,
       "y": "Kept $+5x$ after moving it across."
      },
      {
       "t": "$3x^2 + 5x - 1 = 0$",
       "fb": "Signs change when terms cross the equals sign.",
       "ok": false,
       "y": "Moved terms across without changing their signs."
      },
      {
       "t": "$3x^2 - 5x - 1 = 0$",
       "fb": "The $-1$ becomes $+1$.",
       "ok": false,
       "y": "Changed one sign and left the other."
      },
      {
       "t": "$3x^2 - 5x + 1 = 0$",
       "fb": "Then $a = 3$, $b = -5$, $c = 1$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The formula reads its numbers only from an equation that equals zero."
      },
      {
       "w": "$3x^2 - 5x + 1 = 0$",
       "r": "Subtract $5x$ and add $1$ on both sides, so that one side is zero."
      },
      {
       "w": "$a = 3$, $b = -5$, $c = 1$",
       "r": "Read the coefficients with their signs.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "these are the three numbers it needs"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "k": "Undoing the move, adding $5x$ and subtracting $1$, gives back $3x^2 = 5x - 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p10-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "In $x^2 - 6x + 2 = 0$, what is $-b$?",
     "opts": [
      {
       "t": "$-6$",
       "fb": "That is $b$, not $-b$.",
       "ok": false,
       "y": "Gave $b$ itself."
      },
      {
       "t": "$6$",
       "fb": "$b = -6$, so $-b = 6$.",
       "ok": true
      },
      {
       "t": "$36$",
       "fb": "That is $b^2$.",
       "ok": false,
       "y": "Squared $b$ instead of taking its opposite."
      },
      {
       "t": "$2$",
       "fb": "That is $c$.",
       "ok": false,
       "y": "Confused $b$ with the constant."
      }
     ],
     "sol": [
      {
       "p": "Read $b$ together with its sign, then take the opposite."
      },
      {
       "w": "$b = -6$",
       "r": "Read the coefficient of $x$ with its sign."
      },
      {
       "w": "$-b = -(-6) = 6$",
       "r": "The opposite of a negative number is positive."
      },
      {
       "k": "A number and its opposite add to zero, and $-6 + 6 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p10-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many real solutions does $x^2 + 4x + 7 = 0$ have?",
     "opts": [
      {
       "t": "One",
       "fb": "That needs a discriminant of zero.",
       "ok": false,
       "y": "Expected a single root without testing for zero."
      },
      {
       "t": "Cannot tell without solving",
       "fb": "The discriminant tells you.",
       "ok": false,
       "y": "Did not know that the discriminant counts the roots."
      },
      {
       "t": "Two",
       "fb": "That needs a positive discriminant.",
       "ok": false,
       "y": "Assumed that every quadratic has two real roots."
      },
      {
       "t": "None",
       "fb": "The discriminant is $16 - 28 = -12$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Only the number of solutions is asked, so the part under the root is enough."
      },
      {
       "f": "[[plot -6 2 -2 12 | fn x^2+4x+7 | pt -2,3 s (−2, 3)]]",
       "c": "The graph never meets the x-axis."
      },
      {
       "w": "$4^2 - 4(1)(7)$",
       "r": "Work out the discriminant from the three coefficients.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = 4$, $c = 7$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$= 16 - 28 = -12 < 0$",
       "r": "It is negative, so there are no real solutions."
      },
      {
       "k": "Completing the square gives $(x + 2)^2 + 3$, which is never less than $3$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p10-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "For which $k$ does $x^2 - 8x + k = 0$ have exactly one solution?",
     "opts": [
      {
       "t": "$k = 16$",
       "fb": "Then the discriminant is $64 - 64 = 0$.",
       "ok": true
      },
      {
       "t": "$k = 8$",
       "fb": "The discriminant is $32$, which gives two solutions.",
       "ok": false,
       "y": "Picked a number linked to $8$ without using the discriminant."
      },
      {
       "t": "$k = -16$",
       "fb": "The discriminant is $128$.",
       "ok": false,
       "y": "Lost the minus sign in front of $4k$."
      },
      {
       "t": "$k = 64$",
       "fb": "The discriminant is negative.",
       "ok": false,
       "y": "Set $k$ equal to the square of the middle coefficient."
      }
     ],
     "sol": [
      {
       "p": "One solution means the part under the root vanishes, and that is an equation for $k$."
      },
      {
       "f": "[[plot -1 9 -3 14 | fn x^2-8x+16 | pt 4,0 s (4, 0)]]",
       "c": "With k = 16 the graph touches the x-axis once."
      },
      {
       "w": "Discriminant $= 0$",
       "r": "Exactly one solution means that the discriminant is zero.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "the case with one solution"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$(-8)^2 - 4(1)(k) = 0$, so $64 - 4k = 0$",
       "r": "Substitute the coefficients $1$, $-8$ and $k$."
      },
      {
       "w": "$4k = 64$, so $k = 16$",
       "r": "Add $4k$ to both sides, then divide by $4$."
      },
      {
       "k": "With $k = 16$ the left side is $(x - 4)^2$, which has one root."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p10-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two clean roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Use the quadratic formula to solve $x^2 + 5x + 4 = 0$.",
       "sol": [
        {
         "p": "Use the formula with care. A perfect square under the root will signal tidy answers."
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{5^2 - 4(1)(4)}}{2(1)}$",
         "r": "Substitute the three coefficients into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = 5$, $c = 4$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-5 \\pm \\sqrt{9}}{2} = \\dfrac{-5 \\pm 3}{2}$",
         "r": "$25 - 16 = 9$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{-2}{2} = -1$ or $x = \\dfrac{-8}{2} = -4$",
         "r": "Use $+$ and then $-$.",
         "m": "A1"
        },
        {
         "f": "[[plot -7 2 -4 8 | fn x^2+5x+4 | pt -4,0 sw (−4, 0) | pt -1,0 se (−1, 0)]]",
         "c": ""
        },
        {
         "k": "Factoring instead gives $(x + 1)(x + 4) = 0$, with the same two roots."
        }
       ],
       "ans": "$x = -1$ or $x = -4$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u2-p10-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Irrational roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $3x^2 - 6x + 1 = 0$. Simplify fully.",
       "sol": [
        {
         "p": "Either the formula or completing the square will do. Each should end in the same form."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{6 \\pm \\sqrt{(-6)^2 - 4(3)(1)}}{2(3)}$",
         "r": "Substitute the three coefficients into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 3$, $b = -6$, $c = 1$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{6 \\pm \\sqrt{24}}{6}$",
         "r": "$36 - 12 = 24$.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{24} = \\sqrt{4 \\times 6} = 2\\sqrt{6}$",
         "r": "Take out the perfect square.",
         "m": "M1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4$, $b = 6$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$x = \\dfrac{6 \\pm 2\\sqrt{6}}{6} = \\dfrac{3 \\pm \\sqrt{6}}{3}$",
         "r": "Divide every term by $2$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 - 2x = -\\tfrac{1}{3}$",
         "r": "Divide every term by $3$, then subtract $\\tfrac{1}{3}$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$(x - 1)^2 = -\\tfrac{1}{3} + 1 = \\tfrac{2}{3}$",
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
         "w": "$x - 1 = \\pm\\sqrt{\\tfrac{2}{3}} = \\pm\\dfrac{\\sqrt{6}}{3}$",
         "r": "Take both square roots. Write $\\tfrac{2}{3}$ as $\\tfrac{6}{9}$.",
         "m": "M1",
         "rules": [
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$a = 6$, $b = 9$"
          ]
         ],
         "y": "Raise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$x = 1 \\pm \\dfrac{\\sqrt{6}}{3} = \\dfrac{3 \\pm \\sqrt{6}}{3}$",
         "r": "Add $1$ to both sides.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -1 3 -3 6 | fn 3x^2-6x+1 | pt 0.184,0 sw 0.184 | pt 1.816,0 se 1.82]]",
         "c": ""
        },
        {
         "k": "The roots add to $2$ and multiply to $\\tfrac{9 - 6}{9} = \\tfrac13$, matching $x^2 - 2x + \\tfrac13$."
        }
       ],
       "ans": "$x = \\dfrac{3 \\pm \\sqrt{6}}{3}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p10-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A thrown stone",
     "stem": "A stone's height is $h = -5t^2 + 10t + 2$ meters after $t$ seconds.",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "When does it hit the ground? Give the exact time.",
       "sol": [
        {
         "p": "On the ground the height is zero. Of the two times the formula gives, keep the one that can happen."
        },
        {
         "w": "$-5t^2 + 10t + 2 = 0$, so $5t^2 - 10t - 2 = 0$",
         "r": "At the ground $h = 0$. Multiply every term by $-1$.",
         "m": "M1"
        },
        {
         "w": "$t = \\dfrac{10 \\pm \\sqrt{(-10)^2 - 4(5)(-2)}}{2(5)}$",
         "r": "Substitute the three coefficients into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 5$, $b = -10$, $c = -2$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$t = \\dfrac{10 \\pm \\sqrt{140}}{10} = \\dfrac{10 \\pm 2\\sqrt{35}}{10}$",
         "r": "$100 + 40 = 140$, and $\\sqrt{140} = \\sqrt{4 \\times 35} = 2\\sqrt{35}$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4$, $b = 35$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$t = \\dfrac{5 + \\sqrt{35}}{5}$ seconds",
         "r": "Divide every term by $2$. Reject the value with $-$, because it is negative.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 3 0 10 | fn -5x^2+10x+2 ; 0 2.183 | pt 0,2 ne (0, 2) | pt 2.183,0 ne 2.18 | xl time t (s) | yl height h (m)]]",
         "c": ""
        },
        {
         "k": "The time is about $2.18$ s, and $-5(2.18)^2 + 10(2.18) + 2$ is very close to $0$."
        }
       ],
       "ans": "$t = \\dfrac{5 + \\sqrt{35}}{5}$ seconds"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Does the stone ever reach $8$ meters? Show how you know.",
       "sol": [
        {
         "p": "\"Does it ever reach $8$\" asks whether the height equation with $8$ on the right has a real solution."
        },
        {
         "h": "Method 1: Discriminant"
        },
        {
         "w": "$-5t^2 + 10t + 2 = 8$, so $-5t^2 + 10t - 6 = 0$",
         "r": "Set $h = 8$, then subtract $8$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$10^2 - 4(-5)(-6) = 100 - 120 = -20 < 0$, so no",
         "r": "The discriminant is negative, so there is no real time.",
         "m": "R1",
         "rules": [
          [
           "Discriminant test",
           "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
           "$a = -5$, $b = 10$, $c = -6$"
          ]
         ],
         "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
        },
        {
         "h": "Method 2: Greatest height"
        },
        {
         "w": "$h = -5(t^2 - 2t) + 2 = -5(t - 1)^2 + 7$",
         "r": "Complete the square. Adding and subtracting $1$ inside gives $-5(-1) = +5$ outside.",
         "m": "M1",
         "rules": [
          [
           "Completing the square",
           "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
           "inside the bracket, with $b = -2$"
          ]
         ],
         "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
        },
        {
         "w": "The greatest height is $7$ m, and $7 < 8$, so no",
         "r": "The squared term is never positive.",
         "m": "R1",
         "rules": [
          [
           "A square is never negative",
           "$u^2 \\ge 0$ for every real number $u$",
           "so $-5(t - 1)^2$ is never positive"
          ]
         ],
         "y": "A positive times a positive is positive, and so is a negative times a negative."
        },
        {
         "f": "[[plot 0 3 0 10 | fn -5x^2+10x+2 ; 0 2.183 | dash 0,8 | pt 1,7 n | tag 1,6.7 s (1, 7) | xl time t (s) | yl height h (m)]]",
         "c": "The highest point is 7 m, which is below 8 m."
        },
        {
         "h": "Then"
        },
        {
         "k": "Half a second either side of $t = 1$ the height is $5.75$ m, below the peak of $7$ m."
        }
       ],
       "ans": "No"
      }
     ],
     "marks": 6
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 11,
   "title": "Complex numbers",
   "skills": "2.18, 2.19",
   "topic": "Complex numbers",
   "uses": [
    2,
    "u1.2"
   ],
   "goal": "Write square roots of negative numbers using i, and add, subtract and multiply complex numbers.",
   "blocks": [
    {
     "k": "text",
     "h": "The number i",
     "t": "No real number squares to $-1$, so we define a new number $i$ with $i^2 = -1$. Then\n\n$$\\sqrt{-9} = \\sqrt{9}\\cdot\\sqrt{-1} = 3i$$\n\nA **complex number** has the form $a + bi$, where $a$ is the **real part** and $b$ is the **imaginary part**."
    },
    {
     "k": "ex",
     "h": "Write in the form a + bi",
     "t": "Write $5 + \\sqrt{-12}$ in the form $a + bi$.",
     "sol": [
      {
       "p": "The awkward piece is the root of a negative number. Pull the minus sign out as $i$, then tidy the root that remains."
      },
      {
       "w": "$\\sqrt{-12} = \\sqrt{12} \\cdot \\sqrt{-1} = i\\sqrt{12}$",
       "r": "Take out $i$ first, so that only a positive number stays under the root.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$k = 12$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$i\\sqrt{4 \\cdot 3} = 2i\\sqrt{3}$",
       "r": "Take out the perfect square $4$.",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$a = 4$, $b = 3$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$5 + 2\\sqrt{3}\\,i$",
       "r": "Write the real part first, then the imaginary part."
      },
      {
       "k": "Squaring the imaginary part gives $(2\\sqrt{3}\\,i)^2 = 12i^2 = -12$, the number we began with."
      }
     ],
     "ans": "$5 + 2\\sqrt{3}\\,i$"
    },
    {
     "k": "text",
     "h": "Arithmetic",
     "t": "Treat $i$ like a variable when you add, subtract or multiply. Then replace every $i^2$ with $-1$."
    },
    {
     "k": "ex",
     "h": "Add and subtract",
     "t": "Simplify $(3 + 4i) - (5 - 2i)$.",
     "sol": [
      {
       "p": "Real numbers and multiples of $i$ are unlike terms, so collect each kind separately."
      },
      {
       "w": "$3 + 4i - 5 + 2i$",
       "r": "The minus sign reaches both terms of the second bracket.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the factor in front of the second bracket is $-1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(3 - 5) + (4 + 2)i$",
       "r": "Gather the real parts, then the imaginary parts.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$4i + 2i = 6i$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Adding $5 - 2i$ back to the answer gives $3 + 4i$, the first bracket."
      }
     ],
     "ans": "$-2 + 6i$"
    },
    {
     "k": "ex",
     "h": "Multiply",
     "t": "Simplify $(2 + 3i)(4 - i)$.",
     "sol": [
      {
       "p": "Multiply as with two binomials, then use the one new fact about $i$ to remove the square."
      },
      {
       "w": "$8 - 2i + 12i - 3i^2$",
       "r": "Multiply each term by each term.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each of $2$ and $3i$ times each of $4$ and $-i$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "f": "[[area 4 −i | 2 3i | 8 −2i ; 12i −3i²]]",
       "c": ""
      },
      {
       "w": "$8 + 10i - 3(-1)$",
       "r": "Combine $-2i + 12i$, and replace $i^2$ with $-1$.",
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
       "w": "$11 + 10i$",
       "r": "Combine the real parts: $8 + 3$."
      },
      {
       "k": "Dividing back, $(11 + 10i)(4 + i) = 34 + 51i$, which is $17(2 + 3i)$. That matches, since $(4 - i)(4 + i) = 17$."
      }
     ],
     "ans": "$11 + 10i$"
    },
    {
     "k": "trap",
     "h": "Watch out: take out i first",
     "t": "$\\sqrt{-4}\\cdot\\sqrt{-9} = (2i)(3i) = -6$. It is **not** $\\sqrt{36} = 6$."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p11-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $\\sqrt{-49}$?",
     "opts": [
      {
       "t": "$-7i$",
       "fb": "The radical symbol means the principal root.",
       "ok": false,
       "y": "Chose the second square root of $-49$, though the symbol names just one."
      },
      {
       "t": "$49i$",
       "fb": "Take the square root of 49.",
       "ok": false,
       "y": "Never took the root of $49$."
      },
      {
       "t": "$-7$",
       "fb": "$(-7)^2 = 49$, not $-49$.",
       "ok": false,
       "y": "Moved the minus sign outside the root, as if roots ignored it."
      },
      {
       "t": "$7i$",
       "fb": "$\\sqrt{-49} = \\sqrt{49}\\sqrt{-1}$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Split off the minus sign first. It becomes $i$, and $49$ has an ordinary root."
      },
      {
       "w": "$\\sqrt{-49} = \\sqrt{49} \\cdot \\sqrt{-1}$",
       "r": "Separate the negative sign.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$k = 49$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$= 7i$",
       "r": "Use $\\sqrt{49} = 7$ and write $i$ for $\\sqrt{-1}$."
      },
      {
       "k": "Squaring goes back to the start: $(7i)^2 = 49i^2 = -49$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p11-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(3i)^2$?",
     "opts": [
      {
       "t": "$9i$",
       "fb": "Squaring removes the $i$.",
       "ok": false,
       "y": "Squared the $3$ and left $i$ as it was."
      },
      {
       "t": "$-3$",
       "fb": "The $3$ is squared too.",
       "ok": false,
       "y": "Squared only the $i$."
      },
      {
       "t": "$9$",
       "fb": "$i^2 = -1$.",
       "ok": false,
       "y": "Dropped the sign that $i^2$ brings."
      },
      {
       "t": "$-9$",
       "fb": "$9i^2 = 9(-1)$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The square covers both factors, the $3$ and the $i$."
      },
      {
       "w": "$(3i)^2 = 3^2 \\cdot i^2$",
       "r": "Square both factors.",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$a = 3$, $b = i$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "w": "$= 9(-1) = -9$",
       "r": "Swap $i^2$ for $-1$.",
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
       "k": "Writing the square out, $3i \\cdot 3i = 9 \\cdot (i \\cdot i) = 9 \\cdot (-1)$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p11-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $i^3$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "That is $i^4$.",
       "ok": false,
       "y": "Went one power too far."
      },
      {
       "t": "$i$",
       "fb": "That would need $i^2 = 1$.",
       "ok": false,
       "y": "Lost the minus sign from $i^2$."
      },
      {
       "t": "$-i$",
       "fb": "$i^3 = i^2 \\cdot i = -i$.",
       "ok": true
      },
      {
       "t": "$-1$",
       "fb": "That is $i^2$.",
       "ok": false,
       "y": "Stopped one power early."
      }
     ],
     "sol": [
      {
       "p": "Peel off an $i^2$, because that is the piece whose value we know."
      },
      {
       "f": "[[plot -2 2 -2 2 | grid | pt 1,0 ne (1, 0) | pt 0,1 ne i | pt -1,0 nw (−1, 0) | pt 0,-1 se −i | xl real part | yl imaginary part]]",
       "c": "Each multiplication by i is a quarter turn: 1, i, −1, −i."
      },
      {
       "w": "$i^3 = i^2 \\cdot i$",
       "r": "Write the power so that $i^2$ appears.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "exponents $2$ and $1$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$= -1 \\cdot i = -i$",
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
       "k": "One more factor of $i$ should give $i^4 = 1$, and indeed $-i \\cdot i = -i^2 = 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p11-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "You multiply $(4 + i)(4 - i)$. What kind of number is the result?",
     "opts": [
      {
       "t": "A real number",
       "fb": "$16 - i^2 = 17$. The imaginary parts cancel.",
       "ok": true
      },
      {
       "t": "A number with both parts",
       "fb": "The $i$ terms cancel.",
       "ok": false,
       "y": "Stopped before combining the middle terms."
      },
      {
       "t": "Zero",
       "fb": "It equals $17$.",
       "ok": false,
       "y": "Assumed that conjugates wipe each other out completely, as opposites do."
      },
      {
       "t": "Imaginary with no real part",
       "fb": "The middle terms cancel, not the real part.",
       "ok": false,
       "y": "Expected the real terms to cancel."
      }
     ],
     "sol": [
      {
       "p": "Expand all four products and watch what happens to the two middle ones."
      },
      {
       "w": "$(4 + i)(4 - i) = 16 - 4i + 4i - i^2$",
       "r": "Multiply each term by each term.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 4$, $b = i$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$= 16 - (-1) = 17$",
       "r": "The imaginary terms cancel, and $-i^2 = 1$. The result is real.",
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
       "k": "The shortcut for such pairs adds the squares of $4$ and $1$: $16 + 1 = 17$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p11-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use i",
     "stem": "Write each in the form $a + bi$.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{-81}$",
       "sol": [
        {
         "p": "Split off $i$, take the ordinary root, then fill in the missing real part."
        },
        {
         "w": "$\\sqrt{-81} = \\sqrt{81} \\cdot \\sqrt{-1}$",
         "r": "Separate the negative sign.",
         "m": "M1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$k = 81$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$= 9i = 0 + 9i$",
         "r": "There is no real term, so the real part is $0$.",
         "m": "A1"
        },
        {
         "k": "The square of $9i$ is $81i^2 = -81$, as a square root requires."
        }
       ],
       "ans": "$0 + 9i$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$7 - \\sqrt{-18}$",
       "sol": [
        {
         "p": "Simplify the root on its own first, and only then subtract it from $7$."
        },
        {
         "w": "$\\sqrt{-18} = i\\sqrt{18} = i\\sqrt{9 \\times 2} = 3\\sqrt{2}\\,i$",
         "r": "Take out $i$ first, then the perfect square $9$.",
         "m": "M1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$k = 18$"
          ],
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 9$, $b = 2$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$.\nRaise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "w": "$7 - 3\\sqrt{2}\\,i$",
         "r": "Subtract this from $7$. The parts are unlike, so they stay apart.",
         "m": "A1"
        },
        {
         "k": "Squaring $3\\sqrt{2}\\,i$ gives $9 \\times 2 \\times (-1) = -18$, so the root was simplified correctly."
        }
       ],
       "ans": "$7 - 3\\sqrt{2}\\,i$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p11-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Operate",
     "stem": "Simplify.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$(6 - 5i) + (-2 + 9i)$",
       "sol": [
        {
         "p": "Addition needs no new ideas: real goes with real and imaginary with imaginary."
        },
        {
         "w": "$(6 - 2) + (-5 + 9)i$",
         "r": "Add the real parts, then add the imaginary parts.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$-5i + 9i = 4i$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$4 + 4i$",
         "r": "Combine each pair.",
         "m": "A1"
        },
        {
         "k": "Taking $-2 + 9i$ away from the answer returns $6 - 5i$."
        }
       ],
       "ans": "$4 + 4i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "$(5 - 2i)^2$",
       "sol": [
        {
         "p": "Squaring a two-term number gives three pieces. After expanding, turn $i^2$ into $-1$."
        },
        {
         "w": "$5^2 - 2(5)(2i) + (2i)^2$",
         "r": "Square the first term, take twice the product, then square the last term.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 5$, $b = 2i$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$= 25 - 20i + 4i^2 = 25 - 20i - 4$",
         "r": "Replace $i^2$ with $-1$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$(2i)^2 = -4$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$= 21 - 20i$",
         "r": "Combine the real parts.",
         "m": "A1"
        },
        {
         "k": "Sizes should multiply: $5 - 2i$ has squared length $25 + 4 = 29$, and $21^2 + 20^2 = 841 = 29^2$."
        }
       ],
       "ans": "$21 - 20i$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p11-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Conjugates",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Simplify $(3 + 7i)(3 - 7i)$.",
       "sol": [
        {
         "p": "The brackets differ only in one sign, so the middle terms will vanish."
        },
        {
         "w": "$3^2 - (7i)^2 = 9 - 49i^2$",
         "r": "Square each term and subtract.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 3$, $b = 7i$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$= 9 + 49 = 58$",
         "r": "Here $-49i^2 = -49(-1) = 49$.",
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
         "k": "Expanding in full gives $9 - 21i + 21i - 49i^2$, and the middle pair really does cancel."
        }
       ],
       "ans": "$58$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Find real numbers $x$ and $y$ with $(2x - 1) + (y + 3)i = 9 - 4i$.",
       "sol": [
        {
         "p": "One equation between complex numbers is secretly two equations: one for real parts, one for imaginary parts."
        },
        {
         "w": "$2x - 1 = 9$ and $y + 3 = -4$",
         "r": "Match the real parts with each other, and the imaginary parts with each other.",
         "m": "M1",
         "rules": [
          [
           "Equal complex numbers",
           "$a + bi = c + di$ only when $a = c$ and $b = d$",
           "$a = 2x - 1$, $b = y + 3$, $c = 9$, $d = -4$"
          ]
         ],
         "y": "A real amount can never make up for an imaginary one, so each part has to match on its own."
        },
        {
         "w": "$2x = 10$, so $x = 5$",
         "r": "Solve the equation for the real parts.",
         "m": "A1"
        },
        {
         "w": "$y = -7$",
         "r": "Solve the equation for the imaginary parts: subtract $3$.",
         "m": "A1"
        },
        {
         "k": "Putting them back, $(2 \\cdot 5 - 1) + (-7 + 3)i$ reads $9 - 4i$."
        }
       ],
       "ans": "$x = 5$, $y = -7$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 12,
   "title": "Quadratics with complex solutions",
   "skills": "2.20",
   "topic": "Complex numbers",
   "uses": [
    10,
    11
   ],
   "goal": "Solve quadratic equations whose discriminant is negative.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "When $b^2 - 4ac < 0$ the graph never meets the $x$-axis, so there are no real solutions. The formula still works: write the root of a negative number with $i$.\n\nThe two answers are a pair $p + qi$ and $p - qi$. These are **complex conjugates**."
    },
    {
     "k": "ex",
     "h": "A negative discriminant",
     "t": "Solve $x^2 - 4x + 13 = 0$.",
     "sol": [
      {
       "p": "Nothing factors here, so use the formula. A negative number under the root just brings in $i$."
      },
      {
       "w": "$x = \\dfrac{-(-4) \\pm \\sqrt{(-4)^2 - 4(1)(13)}}{2(1)}$",
       "r": "Substitute, keeping the sign of $-4$.",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = 13$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{-36}}{2}$",
       "r": "The part under the root is $16 - 52 = -36$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm 6i}{2}$",
       "r": "Rewrite the root with $i$.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$\\sqrt{-36} = 6i$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$x = 2 \\pm 3i$",
       "r": "Divide both terms by $2$.",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "$p = 4$, $q = \\pm 6i$, $r = 2$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "f": "[[plot -4 8 -4 24 | grid | fn x^2-4x+13 | pt 2,9 s (2, 9)]]",
       "c": "The lowest point is above the $x$-axis, so no real number is a solution."
      },
      {
       "k": "The two roots add to $4$ and multiply to $4 + 9 = 13$, exactly what this equation needs."
      }
     ],
     "ans": "$x = 2 \\pm 3i$"
    },
    {
     "k": "ex",
     "h": "By square roots",
     "t": "Solve $(x + 5)^2 = -8$.",
     "sol": [
      {
       "p": "The unknown sits inside one square already, so undo the square directly instead of expanding."
      },
      {
       "w": "$x + 5 = \\pm\\sqrt{-8}$",
       "r": "Take both square roots.",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 8$, for the expression $x + 5$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "w": "$x + 5 = \\pm 2\\sqrt{2}\\,i$",
       "r": "Write $\\sqrt{-8} = \\sqrt{4 \\times 2} \\cdot \\sqrt{-1}$.",
       "rules": [
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$\\sqrt{-8} = i\\sqrt{8}$"
        ]
       ],
       "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$x = -5 \\pm 2\\sqrt{2}\\,i$",
       "r": "Subtract $5$ from both sides."
      },
      {
       "f": "[[plot -11 2 -4 24 | grid | fn (x+5)^2+8 | pt -5,8 s (−5, 8)]]",
       "c": "$y = (x + 5)^2 + 8$ stays above the $x$-axis, so no real number is a solution."
      },
      {
       "k": "Adding $5$ to a root leaves $\\pm 2\\sqrt{2}\\,i$, whose square is $8i^2 = -8$."
      }
     ],
     "ans": "$x = -5 \\pm 2\\sqrt{2}\\,i$"
    },
    {
     "k": "trap",
     "h": "Watch out: keep i outside the root",
     "t": "Write $2\\sqrt{2}\\,i$ or $2i\\sqrt{2}$. Writing $\\sqrt{2i}$ means something else."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p12-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What type of solutions does $2x^2 + x + 1 = 0$ have?",
     "opts": [
      {
       "t": "No solutions of any kind",
       "fb": "There are solutions in the complex numbers.",
       "ok": false,
       "y": "Forgot that complex numbers count as solutions."
      },
      {
       "t": "One repeated real number",
       "fb": "That needs a discriminant of zero.",
       "ok": false,
       "y": "Mistook a negative discriminant for zero."
      },
      {
       "t": "Two different real numbers",
       "fb": "That needs a positive discriminant.",
       "ok": false,
       "y": "Took the sign under the root to be positive without computing it."
      },
      {
       "t": "Two complex conjugates",
       "fb": "The discriminant is $1 - 8 = -7$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The type of solution depends only on the sign of the number under the root."
      },
      {
       "f": "[[plot -3 3 -2 10 | fn 2x^2+x+1]]",
       "c": "The graph never meets the x-axis, so the solutions are not real."
      },
      {
       "w": "$1^2 - 4(2)(1) = -7$",
       "r": "Work out the discriminant from the coefficients $2$, $1$ and $1$.",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 2$, $b = 1$, $c = 1$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$x = \\dfrac{-1 \\pm \\sqrt{7}\\,i}{4}$",
       "r": "It is negative, so the $\\pm$ part is imaginary. The two solutions are conjugates.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = -\\tfrac14$, $q = \\tfrac{\\sqrt7}{4}$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "k": "Since $2x^2 + x + 1$ has its lowest value $\\tfrac78$, above zero, no real number can work."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p12-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $\\dfrac{-6 \\pm 8i}{2}$?",
     "opts": [
      {
       "t": "$-3 \\pm 8i$",
       "fb": "The $8i$ must be divided too.",
       "ok": false,
       "y": "Divided only the first term by $2$."
      },
      {
       "t": "$-6 \\pm 4i$",
       "fb": "The $-6$ must be divided too.",
       "ok": false,
       "y": "Divided only the second term by $2$."
      },
      {
       "t": "$-3 \\pm 4$",
       "fb": "The $i$ stays.",
       "ok": false,
       "y": "Lost the $i$ while dividing."
      },
      {
       "t": "$-3 \\pm 4i$",
       "fb": "Divide both the real part and the imaginary part by 2.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The fraction bar covers the whole top, so the $2$ divides each term."
      },
      {
       "w": "$\\dfrac{-6}{2} \\pm \\dfrac{8i}{2}$",
       "r": "Divide **both** terms of the numerator by $2$.",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "$p = -6$, $q = \\pm 8i$, $r = 2$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "w": "$= -3 \\pm 4i$",
       "r": "Work out each fraction."
      },
      {
       "k": "Multiplying $-3 \\pm 4i$ by $2$ brings back $-6 \\pm 8i$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p12-m3",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the quickest way to solve $x^2 + 25 = 0$?",
     "opts": [
      {
       "t": "Factor as $(x - 5)(x + 5)$",
       "fb": "That product is $x^2 - 25$.",
       "ok": false,
       "y": "Forced a difference of squares onto a sum."
      },
      {
       "t": "Divide by $x$",
       "fb": "That does not isolate $x$.",
       "ok": false,
       "y": "Treated the equation as if every term held an $x$."
      },
      {
       "t": "Say there are no solutions",
       "fb": "There are complex solutions.",
       "ok": false,
       "y": "Stopped at real numbers."
      },
      {
       "t": "Write $x^2 = -25$ and take square roots",
       "fb": "There is no $x$-term, so roots work at once.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "With no $x$-term, get $x^2$ alone and take roots."
      },
      {
       "f": "[[plot -6 6 -10 60 | fn x^2+25 | pt 0,25 se (0, 25)]]",
       "c": "The graph is always above the x-axis, so x² = −25 has only imaginary solutions."
      },
      {
       "w": "$x^2 = -25$",
       "r": "Subtract $25$ from both sides."
      },
      {
       "w": "$x = \\pm\\sqrt{-25} = \\pm 5i$",
       "r": "Take both roots, writing the minus sign as $i$.",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 25$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "k": "Either sign works, because $(\\pm 5i)^2 + 25 = -25 + 25 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p12-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "One solution of a quadratic with real coefficients is $3 - 2i$. What is the other?",
     "opts": [
      {
       "t": "$3 + 2i$",
       "fb": "Non-real solutions come in conjugate pairs.",
       "ok": true
      },
      {
       "t": "$-3 + 2i$",
       "fb": "Only the sign of the imaginary part changes.",
       "ok": false,
       "y": "Changed the sign of the real part as well."
      },
      {
       "t": "$-3 - 2i$",
       "fb": "The real part is the same for both.",
       "ok": false,
       "y": "Took the opposite of the whole number."
      },
      {
       "t": "$2 - 3i$",
       "fb": "The parts are not swapped.",
       "ok": false,
       "y": "Swapped the real and imaginary parts."
      }
     ],
     "sol": [
      {
       "p": "Real coefficients make the two non-real roots mirror images, so only one sign changes."
      },
      {
       "f": "[[plot -2 6 -4 4 | grid | arr 0,0 3,-2 | arr 0,0 3,2 | pt 3,-2 e 3 − 2i | pt 3,2 e 3 + 2i | xl real part | yl imaginary part]]",
       "c": "Conjugates are reflections of each other in the real axis."
      },
      {
       "w": "$3 - 2i$ and $3 + 2i$",
       "r": "Keep the real part and change the sign of the imaginary part.",
       "rules": [
        [
         "Conjugate roots",
         "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
         "$p = 3$, $q = -2$"
        ]
       ],
       "y": "The quadratic formula adds and subtracts the same imaginary number."
      },
      {
       "k": "Their sum is $6$ and their product $9 + 4 = 13$, both real, so $x^2 - 6x + 13$ has real coefficients."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p12-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Square roots",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $x^2 + 64 = 0$.",
       "sol": [
        {
         "p": "There is no middle term, so isolate the square and take both roots."
        },
        {
         "w": "$x^2 = -64$",
         "r": "Subtract $64$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm\\sqrt{-64} = \\pm 8i$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$k = 64$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "k": "Factoring the other way, $(x - 8i)(x + 8i)$ multiplies out to $x^2 + 64$."
        }
       ],
       "ans": "$x = \\pm 8i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $2x^2 + 24 = 0$.",
       "sol": [
        {
         "p": "Clear the constant and the coefficient first, so that $x^2$ stands alone. Then take roots and simplify."
        },
        {
         "w": "$2x^2 = -24$, so $x^2 = -12$",
         "r": "Subtract $24$, then divide by $2$.",
         "m": "M1"
        },
        {
         "w": "$x = \\pm\\sqrt{-12} = \\pm\\sqrt{12}\\,i$",
         "r": "Take both square roots and take out $i$.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$k = 12$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "w": "$x = \\pm\\sqrt{4 \\times 3}\\,i = \\pm 2\\sqrt{3}\\,i$",
         "r": "Take out the perfect square $4$.",
         "m": "A1",
         "rules": [
          [
           "Product of roots",
           "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
           "$a = 4$, $b = 3$"
          ]
         ],
         "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
        },
        {
         "k": "Putting it back, $2(\\pm 2\\sqrt{3}\\,i)^2 = 2(-12) = -24$, which cancels the $+24$."
        }
       ],
       "ans": "$x = \\pm 2\\sqrt{3}\\,i$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p12-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Use the formula",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^2 + 6x + 25 = 0$.",
       "sol": [
        {
         "p": "Two roads work: the formula, or completing the square, which is quick because the middle number is even."
        },
        {
         "h": "Method 1: Quadratic formula"
        },
        {
         "w": "$x = \\dfrac{-6 \\pm \\sqrt{6^2 - 4(1)(25)}}{2(1)}$",
         "r": "Substitute the three coefficients into the formula.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 1$, $b = 6$, $c = 25$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{-6 \\pm \\sqrt{-64}}{2}$",
         "r": "$36 - 100 = -64$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{-6 \\pm 8i}{2}$",
         "r": "Rewrite the root with $i$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$\\sqrt{-64} = 8i$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$x = -3 \\pm 4i$",
         "r": "Divide both terms by $2$.",
         "m": "A1",
         "rules": [
          [
           "Splitting a fraction",
           "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
           "$p = -6$, $q = \\pm 8i$, $r = 2$"
          ]
         ],
         "y": "Dividing a sum by a number divides each part of the sum by it."
        },
        {
         "h": "Method 2: Complete the square"
        },
        {
         "w": "$x^2 + 6x + 9 = -25 + 9$",
         "r": "Subtract $25$, then add $3^2 = 9$ to both sides.",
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
         "w": "$(x + 3)^2 = -16$",
         "r": "Write the left side as a square.",
         "m": "A1",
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
         "w": "$x + 3 = \\pm 4i$",
         "r": "Take both square roots.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$\\sqrt{-16} = 4i$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$x = -3 \\pm 4i$",
         "r": "Subtract $3$ from both sides.",
         "m": "A1"
        },
        {
         "h": "Then"
        },
        {
         "f": "[[plot -8 2 -4 36 | fn x^2+6x+25 | pt -3,16 s (−3, 16)]]",
         "c": "The graph does not meet the x-axis, so the solutions are not real."
        },
        {
         "k": "Both methods agree. Also the roots add to $-6$ and multiply to $9 + 16 = 25$."
        }
       ],
       "ans": "$x = -3 \\pm 4i$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p12-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Solve and check",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $2x^2 - 2x + 5 = 0$.",
       "sol": [
        {
         "p": "Substitute carefully into the formula, then divide each term by the common factor."
        },
        {
         "w": "$x = \\dfrac{-(-2) \\pm \\sqrt{(-2)^2 - 4(2)(5)}}{2(2)}$",
         "r": "Substitute, keeping the sign of $-2$.",
         "m": "M1",
         "rules": [
          [
           "Quadratic formula",
           "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
           "$a = 2$, $b = -2$, $c = 5$"
          ]
         ],
         "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
        },
        {
         "w": "$x = \\dfrac{2 \\pm \\sqrt{-36}}{4}$",
         "r": "$4 - 40 = -36$.",
         "m": "A1"
        },
        {
         "w": "$x = \\dfrac{2 \\pm 6i}{4}$",
         "r": "Rewrite the root with $i$.",
         "m": "A1",
         "rules": [
          [
           "Imaginary unit",
           "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
           "$\\sqrt{-36} = 6i$"
          ]
         ],
         "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
        },
        {
         "w": "$x = \\dfrac{1 \\pm 3i}{2}$, or $\\dfrac{1}{2} \\pm \\dfrac{3}{2}i$",
         "r": "Divide every term by $2$.",
         "m": "A1",
         "rules": [
          [
           "Cancelling a common factor",
           "$\\dfrac{ac}{bc} = \\dfrac ab$ when $c \\ne 0$",
           "the factor $2$ is in $2$, $6i$ and $4$"
          ]
         ],
         "y": "$\\dfrac cc = 1$, and multiplying by $1$ changes nothing. Only factors can cancel, never terms."
        },
        {
         "f": "[[plot -3 4 -3 20 | fn 2x^2-2x+5]]",
         "c": "The graph does not meet the x-axis."
        },
        {
         "k": "For these two roots the sum is $1$ and the product is $\\tfrac{1 + 9}{4} = \\tfrac52$, matching $\\tfrac{2}{2}$ and $\\tfrac52$."
        }
       ],
       "ans": "$x = \\dfrac{1 \\pm 3i}{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $x = 1 + 2i$ satisfies $x^2 - 2x + 5 = 0$.",
       "sol": [
        {
         "p": "To test a solution, work out each term with the given number and see whether they total zero."
        },
        {
         "w": "$x^2 = (1 + 2i)^2 = 1 + 4i + 4i^2 = -3 + 4i$",
         "r": "Square $x$ first.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 1$, $b = 2i$"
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
         "w": "$-2x = -2(1 + 2i) = -2 - 4i$",
         "r": "Multiply both parts by $-2$.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the factor is $-2$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$x^2 - 2x + 5 = (-3 + 4i) + (-2 - 4i) + 5 = 0$",
         "r": "Add the three terms. The real parts and the imaginary parts both give $0$.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$4i - 4i = 0$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$x = 1 + 2i$ is a solution",
         "r": "The left side equals the right side.",
         "m": "AG",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "the value makes the two sides equal"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "k": "Completing the square says $(x - 1)^2 = -4$, and $(2i)^2$ is indeed $-4$."
        }
       ],
       "ans": "The left side is $0$, so it is a solution"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 19,
   "title": "Solving x⁴ = k with real and complex solutions",
   "skills": "N2.31",
   "topic": "Complex numbers",
   "uses": [
    12,
    6
   ],
   "goal": "Find all four solutions of an equation such as $x^4 = 16$, not only the real ones.",
   "blocks": [
    {
     "k": "text",
     "h": "More than one root",
     "t": "A calculator gives the fourth root of $16$ as $2$. But $(-2)^4$, $(2i)^4$ and $(-2i)^4$ are all equal to $16$ as well. A fourth-degree equation $x^4 = k$ with $k > 0$ has **four** solutions: two real and two complex.\n\nTo find them all, move everything to one side and factor. $x^4$ is the square of $x^2$, so this is a difference of squares."
    },
    {
     "k": "ex",
     "h": "All four solutions",
     "t": "Solve $x^4 = 16$.",
     "sol": [
      {
       "p": "Taking a root at once would lose solutions. Factoring keeps all of them."
      },
      {
       "w": "$x^4 - 16 = 0$",
       "r": "Subtract $16$ from both sides."
      },
      {
       "w": "$(x^2 - 4)(x^2 + 4) = 0$",
       "r": "Factor, since $x^4 = (x^2)^2$ and $16 = 4^2$.",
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
       "w": "$x^2 = 4$ or $x^2 = -4$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x^2 - 4 = 0$ or $x^2 + 4 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = \\pm 2$",
       "r": "Take both square roots of $4$. These are the real solutions.",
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
       "w": "$x = \\pm 2i$",
       "r": "Take both square roots of $-4$. These are the complex solutions.",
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
       "f": "[[plot -4 4 -22 22 | fn x^4-16 | pt -2,0 ne −2 | pt 2,0 nw 2 | step 1 10]]",
       "c": "The graph of $y = x^4 - 16$ shows only the two real solutions."
      },
      {
       "k": "$(2i)^4 = 2^4 \\cdot i^4 = 16 \\cdot 1 = 16$, because $i^4 = (i^2)^2 = (-1)^2 = 1$."
      }
     ],
     "ans": "$x = \\pm 2$ or $x = \\pm 2i$"
    },
    {
     "k": "ex",
     "h": "When $k$ is not a perfect fourth power",
     "t": "Solve $2x^4 - 18 = 0$.",
     "sol": [
      {
       "p": "Clear the $2$ first. Then $9$ is a square, so the same factoring works."
      },
      {
       "w": "$x^4 - 9 = 0$",
       "r": "Divide both sides by $2$."
      },
      {
       "w": "$(x^2 - 3)(x^2 + 3) = 0$",
       "r": "Factor the difference of squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x^2$, $b = 3$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x^2 = 3$ or $x^2 = -3$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x^2 - 3 = 0$ or $x^2 + 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = \\pm\\sqrt{3}$ or $x = \\pm i\\sqrt{3}$",
       "r": "Take both square roots each time.",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "$a = 3$"
        ],
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 3$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$.\nSquaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "k": "Any one of them can be tested: $(\\sqrt{3})^4 = 9$, and $2 \\cdot 9 - 18 = 0$."
      }
     ],
     "ans": "$x = \\pm\\sqrt{3}$ or $x = \\pm i\\sqrt{3}$"
    },
    {
     "k": "trap",
     "h": "Watch out: read what is asked",
     "t": "\"Find the real solutions\" needs two answers here. \"Solve, giving all solutions\" needs four."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p19-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How many solutions does $x^4 = 10\\,000$ have?",
     "opts": [
      {
       "t": "$1$ real only",
       "fb": "What is $(-10)^4$?",
       "ok": false,
       "y": "Gave only the positive fourth root."
      },
      {
       "t": "$4$ real",
       "fb": "The graph of $y = x^4$ meets a horizontal line at most twice.",
       "ok": false,
       "y": "Took all four solutions to be real."
      },
      {
       "t": "$2$ real only",
       "fb": "Factor $x^4 - 10\\,000$ and look at the second bracket.",
       "ok": false,
       "y": "Stopped at the real solutions."
      },
      {
       "t": "$2$ real and $2$ complex",
       "fb": "They are $\\pm 10$ and $\\pm 10i$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Factor as a difference of squares and see what each bracket gives."
      },
      {
       "w": "$(x^2 - 100)(x^2 + 100) = 0$",
       "r": "Move $10\\,000$ across and factor.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x^2$, $b = 100$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x^2 = 100$ gives two real solutions, and $x^2 = -100$ gives two complex ones",
       "r": "Read each bracket.",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 100$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "k": "$10^4$ and $(10i)^4$ are both $10\\,000$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p19-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which first step finds **every** solution of $x^4 - 1 = 0$?",
     "opts": [
      {
       "t": "Factor it as $(x^2 - 1)(x^2 + 1) = 0$",
       "fb": "Each bracket then gives two solutions.",
       "ok": true
      },
      {
       "t": "Take the fourth root of $1$",
       "fb": "That gives one number.",
       "ok": false,
       "y": "Used the root button, which returns only the positive root."
      },
      {
       "t": "Factor it as $(x - 1)^4 = 0$",
       "fb": "Multiply out $(x - 1)^2$ to see the middle term.",
       "ok": false,
       "y": "Raised each term to a power separately."
      },
      {
       "t": "Use the quadratic formula with $a = 1$, $b = -1$",
       "fb": "The equation is not a quadratic in $x$.",
       "ok": false,
       "y": "Read $x^4$ as $x^2$ without a substitution."
      }
     ],
     "sol": [
      {
       "p": "Two terms, both of them squares, with a minus sign between them: there is a pattern for that."
      },
      {
       "w": "$x^4 - 1 = (x^2)^2 - 1^2$",
       "r": "See two squares."
      },
      {
       "w": "$(x^2 - 1)(x^2 + 1) = 0$",
       "r": "Factor the difference of squares.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x^2$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Expand the brackets to confirm: $x^4 + x^2 - x^2 - 1 = x^4 - 1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p19-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $x^2 + 9 = 0$ as part of a longer equation and writes \"$x = \\pm 3$\". What should it be?",
     "opts": [
      {
       "t": "$x = 3i$ only",
       "fb": "Square $-3i$ too.",
       "ok": false,
       "y": "Lost the negative root."
      },
      {
       "t": "No solutions of any kind",
       "fb": "The complex numbers include square roots of negatives.",
       "ok": false,
       "y": "Gave the answer for real numbers only."
      },
      {
       "t": "$x = \\pm 9i$",
       "fb": "Square $9i$ and compare.",
       "ok": false,
       "y": "Forgot to take the square root of $9$."
      },
      {
       "t": "$x = \\pm 3i$",
       "fb": "Squaring $3i$ gives $-9$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Isolate the square and look at the sign on the other side."
      },
      {
       "w": "$x^2 = -9$",
       "r": "Subtract $9$ from both sides."
      },
      {
       "w": "$x = \\pm 3i$",
       "r": "Take both square roots.",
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
       "k": "$(3i)^2 + 9 = -9 + 9 = 0$, and $(-3i)^2 + 9 = 0$ too."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p19-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "Which is a solution of $x^4 = 1296$?",
     "opts": [
      {
       "t": "$6 + i$",
       "fb": "Each solution is real or a multiple of $i$.",
       "ok": false,
       "y": "Added $i$ to the real solution instead of multiplying."
      },
      {
       "t": "$324$",
       "fb": "Dividing by $4$ does not undo a fourth power.",
       "ok": false,
       "y": "Divided by the exponent."
      },
      {
       "t": "$6i$",
       "fb": "$6^4 = 1296$ and $i^4 = 1$.",
       "ok": true
      },
      {
       "t": "$36i$",
       "fb": "Work out $36^2$ first.",
       "ok": false,
       "y": "Took only one square root."
      }
     ],
     "sol": [
      {
       "p": "Find the real fourth root, then recall what $i^4$ is."
      },
      {
       "w": "$x^2 = 36$ or $x^2 = -36$",
       "r": "Factor $x^4 - 1296 = (x^2 - 36)(x^2 + 36)$.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x^2$, $b = 36$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x = \\pm 6$ or $x = \\pm 6i$",
       "r": "Take both square roots each time.",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 36$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "k": "$(6i)^2 = -36$, and $(-36)^2 = 1296$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p19-f1",
     "type": "frq",
     "level": "Basic",
     "title": "The simplest case",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $x^4 = 1$, giving all real and complex solutions.",
       "sol": [
        {
         "p": "Bring the $1$ across so that there is a difference of squares to factor."
        },
        {
         "w": "$(x^2 - 1)(x^2 + 1) = 0$",
         "r": "Subtract $1$ and factor.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x^2$, $b = 1$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x^2 = 1$, so $x = \\pm 1$",
         "r": "Solve the first bracket.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 1$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x^2 = -1$, so $x = \\pm i$",
         "r": "Solve the second bracket.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$k = 1$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "k": "$i^4 = (i^2)^2 = (-1)^2 = 1$, so $i$ works."
        }
       ],
       "ans": "$x = \\pm 1$ or $x = \\pm i$"
      }
     ],
     "marks": 3
    },
    {
     "id": "u2-p19-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two real, two complex",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $3x^4 = 75$, giving all solutions in exact form.",
       "sol": [
        {
         "p": "Divide by $3$ first. The number left is a square, though not a fourth power, so roots will stay in the answer."
        },
        {
         "w": "$x^4 = 25$, so $x^4 - 25 = 0$",
         "r": "Divide by $3$, then subtract $25$.",
         "m": "M1"
        },
        {
         "w": "$(x^2 - 5)(x^2 + 5) = 0$",
         "r": "Factor the difference of squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x^2$, $b = 5$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$x = \\pm\\sqrt{5}$",
         "r": "Solve $x^2 = 5$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$a = 5$"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = \\pm i\\sqrt{5}$",
         "r": "Solve $x^2 = -5$.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$k = 5$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "k": "Raise one of them to the fourth power: $(\\sqrt{5})^4 = 25$, and $3 \\cdot 25 = 75$."
        }
       ],
       "ans": "$x = \\pm\\sqrt{5}$ or $x = \\pm i\\sqrt{5}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "The graph of $y = 3x^4 - 75$ is shown. Explain why it meets the $x$-axis only twice, although the equation in part (a) has four solutions.\n\n[[plot -4 4 -90 60 | fn 3*x^4-75 | step 1 30]]",
       "sol": [
        {
         "p": "Think about which numbers the $x$-axis holds."
        },
        {
         "w": "The two crossings are the real solutions, $\\pm\\sqrt{5}$",
         "r": "Match the crossings with the solutions.",
         "m": "A1",
         "rules": [
          [
           "Zeros of a function",
           "the $x$-intercepts of $y = f(x)$ are the solutions of $f(x) = 0$",
           "$f(x) = 3x^4 - 75$"
          ]
         ],
         "y": "The height of the graph is the output, and it is $0$ exactly on the $x$-axis."
        },
        {
         "w": "The $x$-axis shows only real numbers, so $\\pm i\\sqrt{5}$ cannot appear on it",
         "r": "Say where the other two are.",
         "m": "R1",
         "rules": [
          [
           "Number sets",
           "natural $\\subset$ integer $\\subset$ rational $\\subset$ real $\\subset$ complex",
           "the axis holds the real numbers"
          ]
         ],
         "y": "Each set is built by adding new numbers to the one before it, so nothing is lost on the way."
        },
        {
         "k": "On the graph the crossings are a little beyond $\\pm 2$, and $\\sqrt{5} \\approx 2.24$."
        }
       ],
       "ans": "Only the two real solutions lie on the $x$-axis"
      }
     ],
     "marks": 6
    },
    {
     "id": "u2-p19-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A middle term, and working backwards",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $x^4 + 5x^2 - 36 = 0$, giving all real and complex solutions.",
       "sol": [
        {
         "p": "Only even powers appear, so treat $x^2$ as a block and factor as a trinomial."
        },
        {
         "w": "$u^2 + 5u - 36 = 0$",
         "r": "Let $u = x^2$.",
         "m": "M1",
         "rules": [
          [
           "Substitution",
           "if two expressions are equal, one can replace the other",
           "$u$ replaces $x^2$"
          ]
         ],
         "y": "Equal things have the same value, so swapping them changes nothing."
        },
        {
         "w": "$(u + 9)(u - 4) = 0$, so $x^2 = -9$ or $x^2 = 4$",
         "r": "Factor, then put $x^2$ back.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$u + 9 = 0$ or $u - 4 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = \\pm 2$",
         "r": "Solve $x^2 = 4$.",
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
         "w": "$x = \\pm 3i$",
         "r": "Solve $x^2 = -9$.",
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
         "k": "$x = 2$: $16 + 20 - 36 = 0$. $x = 3i$: $81 - 45 - 36 = 0$."
        }
       ],
       "ans": "$x = \\pm 2$ or $x = \\pm 3i$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "One solution of $x^4 = k$ is $x = i\\sqrt{2}$. Find $k$ and the other three solutions.",
       "sol": [
        {
         "p": "A solution must fit the equation, so raise it to the fourth power. Then solve as usual."
        },
        {
         "w": "$k = (i\\sqrt{2})^4 = i^4 \\cdot (\\sqrt{2})^4 = 4$",
         "r": "Substitute the solution.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$a = i$, $b = \\sqrt{2}$, $n = 4$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "w": "$(x^2 - 2)(x^2 + 2) = 0$",
         "r": "Factor $x^4 - 4$.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = x^2$, $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "The others are $-i\\sqrt{2}$, $\\sqrt{2}$ and $-\\sqrt{2}$",
         "r": "Solve each bracket.",
         "m": "A1",
         "rules": [
          [
           "Roots of a negative number",
           "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
           "$k = 2$"
          ]
         ],
         "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
        },
        {
         "k": "$(\\sqrt{2})^4 = 4$, the same $k$."
        }
       ],
       "ans": "$k = 4$; the others are $-i\\sqrt{2}$ and $\\pm\\sqrt{2}$"
      }
     ],
     "marks": 7
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 17,
   "title": "Rationalizing denominators",
   "skills": "N2.28",
   "topic": "Radicals",
   "uses": [
    2,
    "u1.2"
   ],
   "goal": "Rewrite a fraction so that no root is left in the denominator.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "A fraction such as $\\dfrac{6}{\\sqrt{3}}$ has a root in the denominator. To **rationalize** it, multiply the top and bottom by a number that removes the root below. The fraction is multiplied by $1$, so its value does not change.\n\n$$\\frac{6}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$$"
    },
    {
     "k": "text",
     "h": "Two terms below",
     "t": "When the denominator is a sum or difference, such as $3 - \\sqrt{5}$, multiply by its **conjugate**, $3 + \\sqrt{5}$: the same two terms with the middle sign changed. The product is a difference of squares, so the root disappears:\n\n$$(3 - \\sqrt{5})(3 + \\sqrt{5}) = 9 - 5 = 4$$"
    },
    {
     "k": "ex",
     "h": "One root below",
     "t": "Rationalize $\\dfrac{5}{2\\sqrt{10}}$.",
     "sol": [
      {
       "p": "Only the root needs to be cleared. The $2$ in front can stay where it is."
      },
      {
       "w": "$\\dfrac{5}{2\\sqrt{10}} \\times \\dfrac{\\sqrt{10}}{\\sqrt{10}} = \\dfrac{5\\sqrt{10}}{2(10)}$",
       "r": "Multiply the top and bottom by $\\sqrt{10}$.",
       "rules": [
        [
         "Rationalizing a denominator",
         "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
         "$a = 5$, $b = 10$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
      },
      {
       "w": "$\\dfrac{5\\sqrt{10}}{20} = \\dfrac{\\sqrt{10}}{4}$",
       "r": "Cancel the common factor $5$."
      },
      {
       "k": "Both $\\dfrac{5}{2\\sqrt{10}}$ and $\\dfrac{\\sqrt{10}}{4}$ are about $0.791$."
      }
     ],
     "ans": "$\\dfrac{\\sqrt{10}}{4}$"
    },
    {
     "k": "ex",
     "h": "A conjugate",
     "t": "Rationalize $\\dfrac{4}{3 - \\sqrt{5}}$.",
     "sol": [
      {
       "p": "The denominator has two terms, so multiplying by $\\sqrt{5}$ would leave a root behind. Use the conjugate."
      },
      {
       "w": "$\\dfrac{4}{3 - \\sqrt{5}} \\times \\dfrac{3 + \\sqrt{5}}{3 + \\sqrt{5}}$",
       "r": "Multiply the top and bottom by the conjugate.",
       "rules": [
        [
         "Rationalizing with a conjugate",
         "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
         "$p = 3$, $q = \\sqrt{5}$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
      },
      {
       "w": "$\\dfrac{4(3 + \\sqrt{5})}{9 - 5} = \\dfrac{4(3 + \\sqrt{5})}{4}$",
       "r": "Expand the bottom.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 3$, $b = \\sqrt{5}$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$3 + \\sqrt{5}$",
       "r": "Cancel the $4$."
      },
      {
       "k": "Multiplying back, $(3 + \\sqrt{5})(3 - \\sqrt{5}) = 4$, the original top."
      }
     ],
     "ans": "$3 + \\sqrt{5}$"
    },
    {
     "k": "trap",
     "h": "Watch out: the same bracket does not help",
     "t": "$(3 - \\sqrt{5})(3 - \\sqrt{5}) = 14 - 6\\sqrt{5}$ still has a root. The middle sign has to change."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p17-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\dfrac{10}{\\sqrt{5}}$?",
     "opts": [
      {
       "t": "$2$",
       "fb": "A root does not cancel with the number under it.",
       "ok": false,
       "y": "Divided $10$ by $5$ and dropped the root."
      },
      {
       "t": "$\\sqrt{2}$",
       "fb": "Square both numbers to compare.",
       "ok": false,
       "y": "Divided under one root sign, although $10$ was not under a root."
      },
      {
       "t": "$2\\sqrt{5}$",
       "fb": "Multiplying top and bottom by $\\sqrt{5}$ gives $\\dfrac{10\\sqrt{5}}{5}$.",
       "ok": true
      },
      {
       "t": "$10\\sqrt{5}$",
       "fb": "Whatever multiplies the top must multiply the bottom.",
       "ok": false,
       "y": "Multiplied only the numerator."
      }
     ],
     "sol": [
      {
       "p": "Clear the root below, then simplify the numbers outside it."
      },
      {
       "w": "$\\dfrac{10\\sqrt{5}}{\\sqrt{5} \\times \\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5} = 2\\sqrt{5}$",
       "r": "Multiply top and bottom by $\\sqrt{5}$.",
       "rules": [
        [
         "Rationalizing a denominator",
         "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
         "$a = 10$, $b = 5$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
      },
      {
       "k": "Squaring both gives the same number: $\\dfrac{100}{5} = 20$ and $(2\\sqrt{5})^2 = 20$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p17-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To rationalize $\\dfrac{7}{2 + \\sqrt{3}}$, what do you multiply by?",
     "opts": [
      {
       "t": "$\\dfrac{2 + \\sqrt{3}}{2 + \\sqrt{3}}$",
       "fb": "Expand the bottom and look for a root.",
       "ok": false,
       "y": "Used the same bracket, which leaves a root."
      },
      {
       "t": "$\\dfrac{\\sqrt{3}}{\\sqrt{3}}$",
       "fb": "The $2$ would pick up the root.",
       "ok": false,
       "y": "Used the method for a single root on two terms."
      },
      {
       "t": "$2 - \\sqrt{3}$",
       "fb": "This changes the value of the fraction.",
       "ok": false,
       "y": "Multiplied the fraction by a number that is not $1$."
      },
      {
       "t": "$\\dfrac{2 - \\sqrt{3}}{2 - \\sqrt{3}}$",
       "fb": "The conjugate turns the bottom into a difference of squares.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The new factor must equal $1$ and must remove the root below."
      },
      {
       "w": "The conjugate of $2 + \\sqrt{3}$ is $2 - \\sqrt{3}$",
       "r": "Change the middle sign.",
       "rules": [
        [
         "Rationalizing with a conjugate",
         "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
         "$p = 2$, $q = \\sqrt{3}$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
      },
      {
       "k": "The new bottom is $(2 + \\sqrt{3})(2 - \\sqrt{3}) = 4 - 3 = 1$, with no root."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p17-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $\\dfrac{1}{\\sqrt{7} - 2} = \\dfrac{\\sqrt{7} + 2}{11}$. What went wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Estimate both sides with $\\sqrt{7} \\approx 2.65$.",
       "ok": false,
       "y": "Did not check the size of the result."
      },
      {
       "t": "The bottom should be $7 - 4 = 3$",
       "fb": "Conjugates multiply to a difference of squares.",
       "ok": true
      },
      {
       "t": "The top should be $\\sqrt{7} - 2$",
       "fb": "The multiplier is the conjugate, top and bottom.",
       "ok": false,
       "y": "Kept the original sign in the multiplier."
      },
      {
       "t": "The bottom should be $\\sqrt{7}$",
       "fb": "Multiply both brackets out.",
       "ok": false,
       "y": "Thought the whole number term vanishes."
      }
     ],
     "sol": [
      {
       "p": "Expand the denominator yourself."
      },
      {
       "w": "$(\\sqrt{7} - 2)(\\sqrt{7} + 2) = 7 - 4 = 3$",
       "r": "Multiply the conjugates.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = \\sqrt{7}$, $b = 2$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "As decimals, $\\dfrac{1}{0.646}$ and $\\dfrac{4.646}{3}$ are both about $1.55$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p17-f1",
     "type": "frq",
     "level": "Basic",
     "title": "A single root",
     "stem": "Write each with a rational denominator, in simplest form.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\dfrac{12}{\\sqrt{6}}$",
       "sol": [
        {
         "p": "The denominator is one root, so multiply top and bottom by that same root."
        },
        {
         "w": "$\\dfrac{12}{\\sqrt{6}} \\times \\dfrac{\\sqrt{6}}{\\sqrt{6}} = \\dfrac{12\\sqrt{6}}{6}$",
         "r": "Multiply top and bottom by $\\sqrt{6}$.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing a denominator",
           "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
           "$a = 12$, $b = 6$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
        },
        {
         "w": "$2\\sqrt{6}$",
         "r": "Divide $12$ by $6$.",
         "m": "A1"
        },
        {
         "k": "Squaring both gives $24$: $(2\\sqrt{6})^2 = 24$ and $\\dfrac{144}{6} = 24$."
        }
       ],
       "ans": "$2\\sqrt{6}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{3}{2\\sqrt{3}}$",
       "sol": [
        {
         "p": "Only the root has to be cleared. Simplify the numbers afterwards."
        },
        {
         "w": "$\\dfrac{3}{2\\sqrt{3}} \\times \\dfrac{\\sqrt{3}}{\\sqrt{3}} = \\dfrac{3\\sqrt{3}}{6}$",
         "r": "Multiply top and bottom by $\\sqrt{3}$.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing a denominator",
           "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
           "$b = 3$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
        },
        {
         "w": "$\\dfrac{\\sqrt{3}}{2}$",
         "r": "Cancel the factor $3$.",
         "m": "A1"
        },
        {
         "k": "Squaring either form gives $\\dfrac34$, and both are positive."
        }
       ],
       "ans": "$\\dfrac{\\sqrt{3}}{2}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p17-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Two terms below",
     "stem": "Write each with a rational denominator, in simplest form.",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "$\\dfrac{8}{\\sqrt{5} - 1}$",
       "sol": [
        {
         "p": "Two terms below call for the conjugate."
        },
        {
         "w": "$\\dfrac{8}{\\sqrt{5} - 1} \\times \\dfrac{\\sqrt{5} + 1}{\\sqrt{5} + 1}$",
         "r": "Multiply by the conjugate over itself.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing with a conjugate",
           "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
           "$p = \\sqrt{5}$, $q = 1$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
        },
        {
         "w": "$\\dfrac{8(\\sqrt{5} + 1)}{5 - 1}$",
         "r": "Expand the bottom.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = \\sqrt{5}$, $b = 1$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$2\\sqrt{5} + 2$",
         "r": "Divide $8$ by $4$ and expand.",
         "m": "A1"
        },
        {
         "k": "Multiplying back, $(2\\sqrt{5} + 2)(\\sqrt{5} - 1) = 10 - 2 = 8$."
        }
       ],
       "ans": "$2\\sqrt{5} + 2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{\\sqrt{2}}{\\sqrt{2} + 1}$",
       "sol": [
        {
         "p": "The top is a root too, so it must be multiplied into the whole conjugate."
        },
        {
         "w": "$\\dfrac{\\sqrt{2}(\\sqrt{2} - 1)}{2 - 1}$",
         "r": "Multiply top and bottom by $\\sqrt{2} - 1$.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing with a conjugate",
           "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
           "$p = \\sqrt{2}$, $q = 1$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
        },
        {
         "w": "$2 - \\sqrt{2}$",
         "r": "Expand the top.",
         "m": "A1"
        },
        {
         "k": "Multiply back: $(2 - \\sqrt{2})(\\sqrt{2} + 1) = \\sqrt{2}$."
        }
       ],
       "ans": "$2 - \\sqrt{2}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p17-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Roots above and below",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Write $\\dfrac{3 + \\sqrt{2}}{3 - \\sqrt{2}}$ in the form $a + b\\sqrt{2}$, where $a$ and $b$ are rational.",
       "sol": [
        {
         "p": "Multiply by the conjugate of the bottom. The top then becomes a squared bracket."
        },
        {
         "w": "$\\dfrac{(3 + \\sqrt{2})(3 + \\sqrt{2})}{(3 - \\sqrt{2})(3 + \\sqrt{2})}$",
         "r": "Multiply top and bottom by the conjugate.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing with a conjugate",
           "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
           "$p = 3$, $q = \\sqrt{2}$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
        },
        {
         "w": "Top: $9 + 6\\sqrt{2} + 2 = 11 + 6\\sqrt{2}$",
         "r": "Expand the square.",
         "m": "A1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = 3$, $b = \\sqrt{2}$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "Bottom: $9 - 2 = 7$",
         "r": "Use the difference of squares.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 3$, $b = \\sqrt{2}$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$\\dfrac{11}{7} + \\dfrac{6}{7}\\sqrt{2}$",
         "r": "Write each term over $7$.",
         "m": "A1"
        },
        {
         "k": "A calculator estimate of $\\dfrac{4.414}{1.586}$ is about $2.78$, matching $1.571 + 1.212$."
        }
       ],
       "ans": "$\\dfrac{11}{7} + \\dfrac{6}{7}\\sqrt{2}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "The rectangle shown has area $14$ cm². Find its length in the form $c + d\\sqrt{2}$.\n\n[[geo auto | poly 0,0 8,0 8,3 0,3 | side 8,0 0,0 length | side 8,3 8,0 3 − √2 | name 4,1.5 14 cm²]]",
       "sol": [
        {
         "p": "Length is area divided by width, which puts a two-term expression below."
        },
        {
         "w": "Length $= \\dfrac{14}{3 - \\sqrt{2}}$",
         "r": "Divide the area by the width.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$A = 14$, $w = 3 - \\sqrt{2}$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$\\dfrac{14(3 + \\sqrt{2})}{9 - 2}$",
         "r": "Multiply top and bottom by $3 + \\sqrt{2}$.",
         "m": "M1",
         "rules": [
          [
           "Rationalizing with a conjugate",
           "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
           "$p = 3$, $q = \\sqrt{2}$"
          ]
         ],
         "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
        },
        {
         "w": "$6 + 2\\sqrt{2}$ cm",
         "r": "Divide $14$ by $7$ and expand.",
         "m": "A1"
        },
        {
         "k": "Length times width is $(6 + 2\\sqrt{2})(3 - \\sqrt{2}) = 18 - 4 = 14$."
        }
       ],
       "ans": "$6 + 2\\sqrt{2}$ cm"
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
   "title": "Root equations and extraneous solutions",
   "skills": "2.21, 2.22",
   "topic": "Root equations",
   "uses": [
    7,
    "u1.12"
   ],
   "goal": "Solve equations with square and cube roots, and check for extraneous solutions.",
   "blocks": [
    {
     "k": "text",
     "h": "The method",
     "t": "- Get the root alone on one side.\n- Raise both sides to the matching power: square a square root, cube a cube root.\n- Solve the new equation.\n- **Check** every answer in the original equation.\n\nSquaring can create answers that do not work, because $3$ and $-3$ have the same square. These are **extraneous solutions**.\n\n[[desmos root]]"
    },
    {
     "k": "ex",
     "h": "A square root",
     "t": "Solve $\\sqrt{x + 2} = x$.",
     "sol": [
      {
       "p": "The unknown is trapped under a root, so square to free it. Squaring can invent answers, so test each one at the end."
      },
      {
       "w": "$x + 2 = x^2$",
       "r": "Square both sides.",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = \\sqrt{x + 2}$, $B = x$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "w": "$x^2 - x - 2 = 0$, so $(x - 2)(x + 1) = 0$",
       "r": "Make one side zero, then factor.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -2$, $q = 1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 2$: $\\sqrt{4} = 2$, true. $x = -1$: $\\sqrt{1} = 1 \\ne -1$, false.",
       "r": "The product is zero for two values. Test each in the original equation.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$p = x - 2$, $q = x + 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 2$",
       "r": "Reject $x = -1$. It is extraneous."
      },
      {
       "k": "On the graph, $y = \\sqrt{x + 2}$ and $y = x$ cross only once, at $(2, 2)$."
      }
     ],
     "ans": "$x = 2$"
    },
    {
     "k": "ex",
     "h": "A cube root",
     "t": "Solve $\\sqrt[3]{2x - 1} = -3$.",
     "sol": [
      {
       "p": "A cube undoes a cube root, and it keeps the minus sign, so no extra answers can sneak in."
      },
      {
       "w": "$2x - 1 = (-3)^3 = -27$",
       "r": "Cube both sides. A cube root can be negative.",
       "rules": [
        [
         "Cubing both sides",
         "$A = B$ exactly when $A^3 = B^3$",
         "$A = \\sqrt[3]{2x - 1}$, $B = -3$"
        ]
       ],
       "y": "Each number has only one cube, and cubing keeps the sign, so no false answers appear."
      },
      {
       "w": "$2x = -26$",
       "r": "Add $1$ to both sides."
      },
      {
       "w": "$x = -13$",
       "r": "Divide both sides by $2$."
      },
      {
       "f": "[[plot -20 10 -5 5 | grid | root 1.26,0.5,0,3 | dash 0,-3 | pt -13,-3 nw (−13, −3)]]",
       "c": "A cube root graph goes below zero, so it can reach $-3$."
      },
      {
       "k": "The answer works, since $2(-13) - 1 = -27$ and the number whose cube is $-27$ is $-3$."
      }
     ],
     "ans": "$x = -13$"
    },
    {
     "k": "ex",
     "h": "Isolate first",
     "t": "Solve $\\sqrt{3x + 1} - 4 = 0$.",
     "sol": [
      {
       "p": "Squaring works cleanly only when the root stands alone, so move the $4$ first."
      },
      {
       "w": "$\\sqrt{3x + 1} = 4$",
       "r": "Add $4$ to both sides, so that the root is alone."
      },
      {
       "w": "$3x + 1 = 16$",
       "r": "Square both sides.",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = \\sqrt{3x + 1}$, $B = 4$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "w": "$3x = 15$, so $x = 5$",
       "r": "Subtract $1$, then divide by $3$."
      },
      {
       "w": "$\\sqrt{3(5) + 1} - 4 = 4 - 4 = 0$",
       "r": "Check in the original equation."
      },
      {
       "f": "[[plot -2 9 -2 7 | grid | root 1.7320508,-0.3333333,0 | dash 0,4 | pt 5,4 nw (5, 4)]]",
       "c": "$y = \\sqrt{3x + 1}$ reaches $4$ at $x = 5$."
      },
      {
       "k": "Working forwards from $x = 5$: triple it, add one, take the root and take away four, and you land on $0$."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "k": "trap",
     "h": "Watch out: a square root is never negative",
     "t": "$\\sqrt{x} = -5$ has no real solution. You can see this before squaring.\n\n[[plot -2 10 -7 5 | grid | root 1,0,0 | dash 0,-5]]\n\nThe graph of $y = \\sqrt{x}$ never goes below the $x$-axis, so it never meets the line $y = -5$."
    }
   ],
   "graphs": {
    "root": {
     "cap": "y = √(x + 2) and y = x. Squaring gives two answers, but these graphs meet only once.",
     "view": [
      -4.0,
      6.0,
      -3.0,
      5.0
     ],
     "items": [
      {
       "latex": "y=\\sqrt{x+2}",
       "color": "blue"
      },
      {
       "latex": "y=x",
       "color": "orange"
      },
      {
       "latex": "y=-\\sqrt{x+2}",
       "color": "grey",
       "dashed": true
      }
     ]
    }
   },
   "qs": [
    {
     "id": "u2-p13-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the first step for $\\sqrt{x - 3} + 2 = 7$?",
     "opts": [
      {
       "t": "Square both sides",
       "fb": "Squaring now creates a cross term with the root in it.",
       "ok": false,
       "y": "Squared before isolating the root."
      },
      {
       "t": "Subtract $2$ from both sides",
       "fb": "The root should be alone before you square.",
       "ok": true
      },
      {
       "t": "Add $3$ to both sides",
       "fb": "The $3$ is inside the root.",
       "ok": false,
       "y": "Tried to move a number out from under the root."
      },
      {
       "t": "Divide by $2$",
       "fb": "The $2$ is added, not multiplied.",
       "ok": false,
       "y": "Read the added $2$ as a factor."
      }
     ],
     "sol": [
      {
       "p": "Ask what is outside the root, and remove it before squaring."
      },
      {
       "w": "$\\sqrt{x - 3} = 5$",
       "r": "Subtract $2$ from both sides, so that the root is alone."
      },
      {
       "w": "$x - 3 = 25$",
       "r": "Then square both sides.",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = \\sqrt{x - 3}$, $B = 5$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "w": "$x = 28$",
       "r": "Add $3$."
      },
      {
       "k": "Trying $28$ in the first equation, the root becomes $5$, and adding $2$ gives the required $7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p13-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "You square both sides of $\\sqrt{x} = x - 4$. What is the right side?",
     "opts": [
      {
       "t": "$x^2 - 4$",
       "fb": "Square the whole bracket.",
       "ok": false,
       "y": "Squared only the $x$."
      },
      {
       "t": "$x^2 - 16$",
       "fb": "That is $(x-4)(x+4)$.",
       "ok": false,
       "y": "Squared each term separately."
      },
      {
       "t": "$x^2 - 8x + 16$",
       "fb": "A squared binomial has a middle term.",
       "ok": true
      },
      {
       "t": "$x^2 + 16$",
       "fb": "The middle term is missing.",
       "ok": false,
       "y": "Dropped the middle term and kept the sign of $-4$."
      }
     ],
     "sol": [
      {
       "p": "Squaring a difference means multiplying it by itself, which creates a middle term."
      },
      {
       "f": "[[area x −4 | x −4 | x² −4x ; −4x 16]]",
       "c": "The middle parts add to −8x."
      },
      {
       "w": "$(x - 4)^2 = (x - 4)(x - 4)$",
       "r": "Square the whole right side, not each term."
      },
      {
       "w": "$= x^2 - 4x - 4x + 16 = x^2 - 8x + 16$",
       "r": "Multiply each term by each term, then combine.",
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
       "k": "Test $x = 10$: the bracket squared is $36$, and $100 - 80 + 16 = 36$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p13-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why can squaring create extraneous solutions?",
     "opts": [
      {
       "t": "Roots are undefined for positive numbers",
       "fb": "They are defined.",
       "ok": false,
       "y": "Confused this with the domain of a root."
      },
      {
       "t": "The squared equation has fewer solutions",
       "fb": "It can have more, never fewer.",
       "ok": false,
       "y": "Reversed which equation has more solutions."
      },
      {
       "t": "Two numbers that are opposites have the same square",
       "fb": "So the squared equation also holds where the two sides are opposites.",
       "ok": true
      },
      {
       "t": "Squaring makes numbers bigger",
       "fb": "That is not the reason.",
       "ok": false,
       "y": "Described how size changes, not why signs matter."
      }
     ],
     "sol": [
      {
       "p": "Think about which information squaring throws away."
      },
      {
       "f": "[[plot -5 5 -2 18 | fn x^2 | dash 0,9 | pt -3,9 sw −3 | pt 3,9 se 3]]",
       "c": "The numbers 3 and −3 have the same square, so squaring cannot tell them apart."
      },
      {
       "w": "$3 \\ne -3$, but $3^2 = (-3)^2 = 9$",
       "r": "Opposite numbers have the same square."
      },
      {
       "w": "Equal squares mean the two sides are equal **or** opposite",
       "r": "The squared equation allows both cases, so it can have extra solutions.",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "the two sides may be $3$ and $-3$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "k": "A tiny case: $x = 3$ has one solution, but $x^2 = 9$ has two."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p13-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many real solutions does $\\sqrt{2x + 7} = -1$ have?",
     "opts": [
      {
       "t": "Two",
       "fb": "There are none.",
       "ok": false,
       "y": "Expected two answers because a squaring step was involved."
      },
      {
       "t": "None",
       "fb": "A square root is never negative.",
       "ok": true
      },
      {
       "t": "One, $x = -3$",
       "fb": "At $x = -3$ the left side is $+1$.",
       "ok": false,
       "y": "Squared without looking at the sign of the right side."
      },
      {
       "t": "Infinitely many",
       "fb": "The two sides are never equal.",
       "ok": false,
       "y": "Thought the two sides always matched."
      }
     ],
     "sol": [
      {
       "p": "Look at the signs of the two sides before doing any algebra."
      },
      {
       "f": "[[plot -4 6 -3 5 | grid | fn sqrt(2x+7) ; -3.5 6 | dash 0,-1]]",
       "c": "A square root is never negative, so the graph never reaches y = −1."
      },
      {
       "w": "$\\sqrt{2x + 7} \\ge 0$",
       "r": "The root symbol means the root that is not negative.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$n = 2$, an even index"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "$-1 < 0$",
       "r": "The right side is negative, so the two sides are never equal. There is no real solution."
      },
      {
       "k": "Squaring anyway gives $x = -3$, but there the left side is $1$, not $-1$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p13-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$\\sqrt{x + 5} = 6$",
       "sol": [
        {
         "p": "The root is already alone, so one squaring finishes the job."
        },
        {
         "w": "$x + 5 = 6^2 = 36$",
         "r": "Square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = \\sqrt{x + 5}$, $B = 6$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$x = 31$",
         "r": "Subtract $5$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 40 -2 9 | fn sqrt(x+5) ; -5 40 | dash 0,6 | pt 31,6 se (31, 6)]]",
         "c": ""
        },
        {
         "k": "Substituting, $\\sqrt{31 + 5} = \\sqrt{36} = 6$, so nothing extraneous crept in."
        }
       ],
       "ans": "$x = 31$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\sqrt[3]{x - 4} = 2$",
       "sol": [
        {
         "p": "This is a cube root, so cube both sides instead of squaring."
        },
        {
         "w": "$x - 4 = 2^3 = 8$",
         "r": "Cube both sides.",
         "m": "M1",
         "rules": [
          [
           "Cubing both sides",
           "$A = B$ exactly when $A^3 = B^3$",
           "$A = \\sqrt[3]{x - 4}$, $B = 2$"
          ]
         ],
         "y": "Each number has only one cube, and cubing keeps the sign, so no false answers appear."
        },
        {
         "w": "$x = 12$",
         "r": "Add $4$.",
         "m": "A1"
        },
        {
         "k": "With $x = 12$ the left side is $\\sqrt[3]{8}$, which is $2$."
        }
       ],
       "ans": "$x = 12$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p13-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Isolate, square and check",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $2\\sqrt{x - 1} + 3 = 11$.",
       "sol": [
        {
         "p": "Peel away the layers from the outside: the added $3$, then the factor $2$, then the root."
        },
        {
         "w": "$2\\sqrt{x - 1} = 8$, so $\\sqrt{x - 1} = 4$",
         "r": "Subtract $3$, then divide by $2$, so that the root is alone.",
         "m": "M1"
        },
        {
         "w": "$x - 1 = 4^2 = 16$",
         "r": "Square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = \\sqrt{x - 1}$, $B = 4$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$x = 17$",
         "r": "Add $1$.",
         "m": "A1"
        },
        {
         "k": "With $x = 17$ the root is worth $4$, so doubling it and adding $3$ really does give $11$."
        }
       ],
       "ans": "$x = 17$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\sqrt{4x + 9} = \\sqrt{x + 24}$.",
       "sol": [
        {
         "p": "Both sides are single roots, so one squaring removes them together."
        },
        {
         "w": "$4x + 9 = x + 24$",
         "r": "Square both sides. Each side is a single root.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = \\sqrt{4x + 9}$, $B = \\sqrt{x + 24}$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$3x = 15$, so $x = 5$",
         "r": "Subtract $x$ and $9$ from both sides, then divide by $3$.",
         "m": "A1"
        },
        {
         "w": "$\\sqrt{4(5) + 9} = \\sqrt{29}$ and $\\sqrt{5 + 24} = \\sqrt{29}$",
         "r": "Check in the original equation. The sides are equal, so keep $x = 5$.",
         "m": "R1"
        },
        {
         "f": "[[plot -26 14 -2 9 | fn sqrt(4x+9) ; -2.25 14 | fd sqrt(x+24) ; -24 14 | pt 5,5.385 se x = 5]]",
         "c": ""
        },
        {
         "k": "Both amounts under the roots equal $29$, which is positive, so both roots exist."
        }
       ],
       "ans": "$x = 5$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u2-p13-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Extraneous solutions",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $\\sqrt{2x + 3} = x$. Show which answer is extraneous.",
       "sol": [
        {
         "p": "Square, solve the quadratic, then let the original equation judge each candidate."
        },
        {
         "w": "$2x + 3 = x^2$",
         "r": "Square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = \\sqrt{2x + 3}$, $B = x$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$x^2 - 2x - 3 = 0$, so $(x - 3)(x + 1) = 0$",
         "r": "Make one side zero. Two numbers with product $-3$ and sum $-2$ are $-3$ and $1$.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -3$, $q = 1$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 3$ or $x = -1$",
         "r": "Set each factor equal to zero. These are possible answers only.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$p = x - 3$, $q = x + 1$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 3$: $\\; \\sqrt{2(3) + 3} = \\sqrt{9} = 3$",
         "r": "Check. The sides are equal, so keep $x = 3$.",
         "m": "A1"
        },
        {
         "w": "$x = -1$: $\\; \\sqrt{2(-1) + 3} = \\sqrt{1} = 1 \\ne -1$",
         "r": "Check. The sides are different, so $x = -1$ is extraneous.",
         "m": "R1"
        },
        {
         "f": "[[plot -3 6 -3 6 | grid | fn sqrt(2x+3) ; -1.5 6 | dash 1,0 | pt 3,3 se (3, 3) | open -1,-1]]",
         "c": "The graphs meet only at x = 3. At x = −1 the line is below the x-axis."
        },
        {
         "k": "A square root cannot be negative, so any true solution of $\\sqrt{2x + 3} = x$ needs $x \\ge 0$. Only $3$ qualifies."
        }
       ],
       "ans": "$x = 3$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\sqrt{x + 7} = x - 5$.",
       "sol": [
        {
         "p": "The right side has two terms, so squaring it creates a middle term. Test both answers afterwards."
        },
        {
         "w": "$x + 7 = (x - 5)^2 = x^2 - 10x + 25$",
         "r": "Square both sides. Remember the middle term.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = \\sqrt{x + 7}$, $B = x - 5$"
          ],
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = x$, $b = 5$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them.\nThe bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$x^2 - 11x + 18 = 0$, so $(x - 9)(x - 2) = 0$",
         "r": "Make one side zero. Two numbers with product $18$ and sum $-11$ are $-9$ and $-2$.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$p = -9$, $q = -2$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 9$: $\\; \\sqrt{16} = 4 = 9 - 5$. $\\quad x = 2$: $\\; \\sqrt{9} = 3$ but $2 - 5 = -3$",
         "r": "Check both. Keep $x = 9$ and reject $x = 2$.",
         "m": "A1"
        },
        {
         "f": "[[plot -8 12 -6 7 | grid | fn sqrt(x+7) ; -7 12 | dash 1,-5 | pt 9,4 se (9, 4) | open 2,-3]]",
         "c": "The other answer, x = 2, is extraneous."
        },
        {
         "k": "The right side must not be negative, so a solution needs $x \\ge 5$. That rules out $2$ at a glance."
        }
       ],
       "ans": "$x = 9$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 14,
   "title": "Exponent rules",
   "skills": "2.23, 2.24",
   "topic": "Exponents",
   "uses": [
    2,
    "u1.1"
   ],
   "goal": "Use the rules for powers, including zero and negative exponents.",
   "blocks": [
    {
     "k": "text",
     "h": "The rules",
     "t": "| Rule ¦ Example\n| $a^m \\cdot a^n = a^{m+n}$ ¦ $x^3 \\cdot x^4 = x^7$\n| $\\dfrac{a^m}{a^n} = a^{m-n}$ ¦ $\\dfrac{x^7}{x^2} = x^5$\n| $(a^m)^n = a^{mn}$ ¦ $(x^3)^4 = x^{12}$\n| $(ab)^n = a^n b^n$ ¦ $(2x)^3 = 8x^3$\n| $a^0 = 1$ ¦ $7^0 = 1$, for $a \\ne 0$\n| $a^{-n} = \\dfrac{1}{a^n}$ ¦ $5^{-2} = \\dfrac{1}{25}$\n\nZero and negative exponents follow from the pattern: each time the exponent drops by 1, you divide by the base once more.\n\n[[bars 8 4 2 1 0.5 0.25 0.125 | 2³ 2² 2¹ 2⁰ 2⁻¹ 2⁻² 2⁻³ | yl value | vals]]\n\nEach step to the right divides by $2$. The values get close to zero but stay positive."
    },
    {
     "k": "ex",
     "h": "A power of a product",
     "t": "Simplify $(3x^2y)^3$.",
     "sol": [
      {
       "p": "The outside power belongs to every factor inside, the number included."
      },
      {
       "w": "$3^3 (x^2)^3 y^3$",
       "r": "Raise every factor to the power.",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "three factors, $3$, $x^2$ and $y$, with $n = 3$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "w": "$27x^6y^3$",
       "r": "Cube the $3$, and multiply the exponents on $x$.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(x^2)^3 = x^6$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "At $x = 1$ and $y = 1$ both forms give $27$, and at $x = 2$, $y = 1$ both give $12^3 = 1728$."
      }
     ],
     "ans": "$27x^6y^3$"
    },
    {
     "k": "ex",
     "h": "Negative exponents",
     "t": "Simplify $\\dfrac{4x^{-3}y^2}{8x^2y^{-1}}$ with positive exponents.",
     "sol": [
      {
       "p": "Treat the numbers and each letter separately, then move anything with a negative exponent across the fraction bar."
      },
      {
       "w": "$\\dfrac{4}{8}\\, x^{-3 - 2}\\, y^{2 - (-1)}$",
       "r": "Divide the numbers and subtract the exponents.",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "once for $x$ and once for $y$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$\\tfrac{1}{2} x^{-5} y^3$",
       "r": "Work out each exponent: $-3 - 2 = -5$ and $2 + 1 = 3$."
      },
      {
       "w": "$\\dfrac{y^3}{2x^5}$",
       "r": "Send $x^5$ to the bottom.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = x$, $n = 5$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "At $x = 1$, $y = 2$ the original is $\\dfrac{4 \\cdot 4}{8 \\cdot \\frac12} = 4$, and so is $\\dfrac{8}{2}$."
      }
     ],
     "ans": "$\\dfrac{y^3}{2x^5}$"
    },
    {
     "k": "trap",
     "h": "Watch out: a negative exponent is not a negative number",
     "t": "$2^{-3} = \\dfrac{1}{8}$, which is positive. The minus sign means \"take the reciprocal\"."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p14-m1",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $(2x^4)^3$?",
     "opts": [
      {
       "t": "$6x^{12}$",
       "fb": "$2^3 = 8$, not $6$.",
       "ok": false,
       "y": "Multiplied $2$ by $3$ instead of cubing it."
      },
      {
       "t": "$8x^{12}$",
       "fb": "The $2$ is cubed, and the exponents multiply.",
       "ok": true
      },
      {
       "t": "$8x^7$",
       "fb": "A power of a power multiplies exponents.",
       "ok": false,
       "y": "Added the exponents."
      },
      {
       "t": "$2x^{12}$",
       "fb": "The $2$ is inside the bracket, so it is cubed too.",
       "ok": false,
       "y": "Raised only the letter to the power."
      }
     ],
     "sol": [
      {
       "p": "Both factors inside the bracket get cubed."
      },
      {
       "w": "$(2x^4)^3 = 2^3 (x^4)^3$",
       "r": "Raise every factor to the power, including the $2$.",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "$a = 2$, $b = x^4$, $n = 3$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
      },
      {
       "w": "$= 8x^{4 \\times 3} = 8x^{12}$",
       "r": "For a power of a power, multiply the exponents.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$m = 4$, $n = 3$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Written out, $2x^4 \\cdot 2x^4 \\cdot 2x^4$ has $2 \\cdot 2 \\cdot 2 = 8$ and twelve factors of $x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p14-m2",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What is $(-5)^0$?",
     "opts": [
      {
       "t": "$1$",
       "fb": "Any nonzero number to the power $0$ is $1$.",
       "ok": true
      },
      {
       "t": "$0$",
       "fb": "A zero exponent does not give zero.",
       "ok": false,
       "y": "Read the exponent as a factor of zero."
      },
      {
       "t": "$-1$",
       "fb": "The bracket includes the minus sign.",
       "ok": false,
       "y": "Applied the power before the bracket."
      },
      {
       "t": "$-5$",
       "fb": "That is the power $1$.",
       "ok": false,
       "y": "Mixed up exponent $0$ with exponent $1$."
      }
     ],
     "sol": [
      {
       "p": "The base is everything in the bracket, and it is not zero."
      },
      {
       "w": "$(-5)^0 = 1$",
       "r": "The base is $-5$, which is not $0$.",
       "rules": [
        [
         "Zero exponent",
         "$a^0 = 1$ when $a \\ne 0$",
         "$a = -5$"
        ]
       ],
       "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$."
      },
      {
       "k": "Divide a power by itself: $\\dfrac{(-5)^2}{(-5)^2} = 1$, and subtracting exponents calls the same thing $(-5)^0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p14-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $3^{-2}$?",
     "opts": [
      {
       "t": "$\\dfrac{1}{9}$",
       "fb": "A negative exponent gives the reciprocal of $3^2$.",
       "ok": true
      },
      {
       "t": "$-9$",
       "fb": "The exponent does not make the value negative.",
       "ok": false,
       "y": "Treated the minus sign in the exponent as a minus on the answer."
      },
      {
       "t": "$\\dfrac{1}{6}$",
       "fb": "$3^2 = 9$, not $6$.",
       "ok": false,
       "y": "Computed $3 \\times 2$ in place of $3^2$."
      },
      {
       "t": "$-6$",
       "fb": "An exponent is not multiplication by the base.",
       "ok": false,
       "y": "Multiplied base by exponent."
      }
     ],
     "sol": [
      {
       "p": "A minus sign in an exponent turns the power upside down."
      },
      {
       "w": "$3^{-2} = \\dfrac{1}{3^2}$",
       "r": "A negative exponent means the reciprocal.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 3$, $n = 2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$= \\dfrac{1}{9}$",
       "r": "Square the $3$. The result is positive."
      },
      {
       "k": "Following the pattern $3^1 = 3$, $3^0 = 1$, each step down divides by $3$, so $3^{-2} = \\tfrac19$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p14-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $2^a \\cdot 2^b = 2^{10}$, what must be true?",
     "opts": [
      {
       "t": "$ab = 10$",
       "fb": "Multiplying exponents belongs to a power of a power.",
       "ok": false,
       "y": "Multiplied where the rule adds."
      },
      {
       "t": "$a + b = 10$",
       "fb": "Multiplying powers with the same base adds exponents.",
       "ok": true
      },
      {
       "t": "$a = b = 5$",
       "fb": "Other pairs also add to $10$.",
       "ok": false,
       "y": "Took one possible pair to be the only one."
      },
      {
       "t": "$a - b = 10$",
       "fb": "That is for division.",
       "ok": false,
       "y": "Used the rule for dividing powers."
      }
     ],
     "sol": [
      {
       "p": "Write the left side as a single power of $2$, then compare."
      },
      {
       "w": "$2^a \\cdot 2^b = 2^{a + b}$",
       "r": "To multiply powers of the same base, add the exponents.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$m = a$, $n = b$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$2^{a + b} = 2^{10}$, so $a + b = 10$",
       "r": "The bases are equal, so the exponents are equal.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Try $a = 3$ and $b = 7$: $8 \\times 128 = 1024$, which is $2^{10}$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p14-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Apply the rules",
     "stem": "Simplify. Use positive exponents.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "$x^5 \\cdot x^{-2}$",
       "sol": [
        {
         "p": "Same base and multiplication: combine the exponents, minding the sign."
        },
        {
         "w": "$x^{5 + (-2)} = x^3$",
         "r": "Add the exponents.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$m = 5$, $n = -2$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "k": "Five factors of $x$ on top and two underneath leave three."
        }
       ],
       "ans": "$x^3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$\\dfrac{6a^8}{2a^3}$",
       "sol": [
        {
         "p": "Handle the numbers and the powers as two separate divisions."
        },
        {
         "w": "$\\dfrac{6}{2} \\cdot a^{8 - 3}$",
         "r": "Divide the numbers, and subtract the exponents.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$m = 8$, $n = 3$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$3a^5$",
         "r": "Work out the number and the exponent.",
         "m": "A1"
        },
        {
         "k": "Multiplication undoes the division: $3a^5$ times the bottom, $2a^3$, rebuilds $6a^8$."
        }
       ],
       "ans": "$3a^5$"
      },
      {
       "label": "c",
       "marks": 1,
       "text": "$4^{-2}$",
       "sol": [
        {
         "p": "Flip first, then square."
        },
        {
         "w": "$\\dfrac{1}{4^2} = \\dfrac{1}{16}$",
         "r": "A negative exponent means the reciprocal.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 4$, $n = 2$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "Multiplying $\\tfrac{1}{16}$ by $4^2$ gives $1$, as $4^{-2} \\cdot 4^2 = 4^0$ should."
        }
       ],
       "ans": "$\\dfrac{1}{16}$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p14-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Several rules",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Simplify $(2x^{-3}y)^{-2}$ with positive exponents.",
       "sol": [
        {
         "p": "There are two sensible orders: give every factor the power, or deal with the minus sign first."
        },
        {
         "h": "Method 1: Raise each factor to the power"
        },
        {
         "w": "$2^{-2} \\cdot (x^{-3})^{-2} \\cdot y^{-2}$",
         "r": "Give all three factors the power $-2$.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "three factors, $2$, $x^{-3}$ and $y$, with $n = -2$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "w": "$= 2^{-2} x^6 y^{-2}$",
         "r": "Multiply the exponents: $-3 \\times (-2) = 6$.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$m = -3$, $n = -2$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$= \\dfrac{x^6}{4y^2}$",
         "r": "Move the factors with negative exponents to the bottom.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$2^{-2} = \\tfrac14$ and $y^{-2} = \\tfrac{1}{y^2}$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "h": "Method 2: Take the reciprocal first"
        },
        {
         "w": "$\\dfrac{1}{(2x^{-3}y)^2}$",
         "r": "The outside exponent is negative, so take the reciprocal.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "the base is the whole bracket, $n = 2$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$= \\dfrac{1}{4x^{-6}y^2}$",
         "r": "Square each factor on the bottom.",
         "m": "A1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$n = 2$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
        },
        {
         "w": "$= \\dfrac{x^6}{4y^2}$",
         "r": "A negative power on the bottom moves to the top.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$\\tfrac{1}{x^{-6}} = x^6$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "h": "Then"
        },
        {
         "k": "At $x = 1$, $y = 1$ the original is $2^{-2} = \\tfrac14$, and the answer is $\\tfrac14$ too."
        }
       ],
       "ans": "$\\dfrac{x^6}{4y^2}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Evaluate $\\left(\\dfrac{2}{3}\\right)^{-3}$.",
       "sol": [
        {
         "p": "A negative exponent on a fraction turns it upside down, which makes the rest easy."
        },
        {
         "w": "$\\left(\\dfrac{3}{2}\\right)^3$",
         "r": "Turn the fraction over and drop the minus sign.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = \\tfrac23$, $n = 3$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$= \\dfrac{3^3}{2^3} = \\dfrac{27}{8}$",
         "r": "Cube the top and the bottom.",
         "m": "A1",
         "rules": [
          [
           "Power of a quotient",
           "$\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$",
           "$a = 3$, $b = 2$, $n = 3$"
          ]
         ],
         "y": "The fraction is used as a factor $n$ times, so the tops multiply together and so do the bottoms."
        },
        {
         "k": "The positive power is $\\left(\\tfrac23\\right)^3 = \\tfrac{8}{27}$, and $\\tfrac{8}{27} \\times \\tfrac{27}{8} = 1$."
        }
       ],
       "ans": "$\\dfrac{27}{8}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p14-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Simplify a quotient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{(3m^2n^{-1})^3}{9m^{-1}n^4}$ with positive exponents.",
       "sol": [
        {
         "p": "Finish the power on top first. Then divide numbers and each letter separately."
        },
        {
         "w": "$(3m^2n^{-1})^3 = 3^3 m^6 n^{-3} = 27m^6n^{-3}$",
         "r": "Cube every factor on the top.",
         "m": "M1",
         "rules": [
          [
           "Power of a product",
           "$(ab)^n = a^n b^n$",
           "$n = 3$"
          ],
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "the exponents $2$ and $-1$ are each multiplied by $3$"
          ]
         ],
         "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\n$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$\\dfrac{27}{9} \\cdot m^{6 - (-1)} \\cdot n^{-3 - 4}$",
         "r": "Divide the numbers and subtract the exponents of each letter.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "once for $m$ and once for $n$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$= 3m^7n^{-7}$",
         "r": "Work out the exponents: $6 + 1 = 7$ and $-3 - 4 = -7$.",
         "m": "A1"
        },
        {
         "w": "$= \\dfrac{3m^7}{n^7}$",
         "r": "Move the negative power to the bottom.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = n$, exponent $7$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "k": "With $m = 1$ and $n = 1$ the original is $\\tfrac{27}{9} = 3$, matching the answer."
        }
       ],
       "ans": "$\\dfrac{3m^7}{n^7}$"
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
   "title": "Rational exponents and roots",
   "skills": "2.25",
   "topic": "Exponents",
   "uses": [
    14,
    "u1.2"
   ],
   "goal": "Move between radical form and fractional exponents, and evaluate without a calculator.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "What should $9^{1/2}$ mean? By the power rule, $(9^{1/2})^2 = 9^1 = 9$. So $9^{1/2} = \\sqrt{9} = 3$. In general\n\n$$a^{1/n} = \\sqrt[n]{a} \\qquad a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$$\n\nThe **denominator** of the fraction is the root and the **numerator** is the power."
    },
    {
     "k": "ex",
     "h": "Take the root first",
     "t": "Evaluate $27^{2/3}$.",
     "sol": [
      {
       "p": "Split the fraction into a root and a power. Doing the root first keeps the numbers small."
      },
      {
       "w": "$(\\sqrt[3]{27})^2$",
       "r": "Denominator $3$ means cube root. Numerator $2$ means square.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 27$, $m = 2$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$3^2$",
       "r": "Find the number whose cube is $27$.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$3^3 = 27$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "w": "$9$",
       "r": "Square the root."
      },
      {
       "f": "[[solid box 3 3 3 | w 3 | h 3 | d 3 | cap volume 27]]",
       "c": "A cube with volume $27$ has edges of length $27^{1/3} = 3$. Each face has area $27^{2/3} = 9$."
      },
      {
       "k": "The other order agrees: $27^2 = 729$, and the cube root of $729$ is $9$, because $9^3 = 729$."
      }
     ],
     "ans": "$9$"
    },
    {
     "k": "ex",
     "h": "A negative rational exponent",
     "t": "Evaluate $16^{-3/4}$.",
     "sol": [
      {
       "p": "Deal with the minus sign first, then the root, then the power."
      },
      {
       "w": "$\\dfrac{1}{16^{3/4}}$",
       "r": "The negative sign means reciprocal.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 16$, $n = \\tfrac34$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$\\dfrac{1}{(\\sqrt[4]{16})^3} = \\dfrac{1}{2^3}$",
       "r": "Fourth root, then cube.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 16$, $m = 3$, $n = 4$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "k": "Since $16 = 2^4$, the power is $(2^4)^{-3/4} = 2^{-3}$, which is one eighth again."
      }
     ],
     "ans": "$\\dfrac{1}{8}$"
    },
    {
     "k": "ex",
     "h": "Rewrite a radical",
     "t": "Write $\\sqrt[3]{x^5}\\cdot\\sqrt{x}$ as a single power.",
     "sol": [
      {
       "p": "Write both roots as powers of $x$, so that the exponent rules can combine them."
      },
      {
       "w": "$x^{5/3} \\cdot x^{1/2}$",
       "r": "Change each root to a fraction exponent.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$\\sqrt[3]{x^5} = x^{5/3}$ and $\\sqrt{x} = x^{1/2}$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$x^{10/6 + 3/6}$",
       "r": "Add the exponents with the common denominator $6$.",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$m = \\tfrac53$, $n = \\tfrac12$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$x^{13/6}$",
       "r": "Add the tops."
      },
      {
       "k": "Put $x = 64$: the original is $\\sqrt[3]{64^5} \\cdot 8 = 1024 \\cdot 8 = 2^{13}$, and $64^{13/6} = 2^{13}$."
      }
     ],
     "ans": "$x^{13/6}$"
    },
    {
     "k": "trap",
     "h": "Watch out: order of the fraction",
     "t": "In $x^{2/3}$ the root is 3 and the power is 2. $x^{3/2}$ means square root, then cube."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p15-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "What does $x^{1/4}$ mean?",
     "opts": [
      {
       "t": "$x^{-4}$",
       "fb": "That is $\\dfrac{1}{x^4}$.",
       "ok": false,
       "y": "Confused a fraction exponent with a negative one."
      },
      {
       "t": "$\\sqrt[4]{x}$",
       "fb": "A denominator of $4$ is a fourth root.",
       "ok": true
      },
      {
       "t": "$\\dfrac{x}{4}$",
       "fb": "A fraction exponent is not division of the base.",
       "ok": false,
       "y": "Read the fraction as a division of $x$."
      },
      {
       "t": "$4\\sqrt{x}$",
       "fb": "The $4$ is the index of the root.",
       "ok": false,
       "y": "Put the $4$ outside as a multiplier instead of as the index."
      }
     ],
     "sol": [
      {
       "p": "Look at the denominator: it names the root."
      },
      {
       "w": "$x^{1/4} = \\sqrt[4]{x}$",
       "r": "The denominator $4$ is the root, and the numerator $1$ changes nothing.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$m = 1$, $n = 4$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "k": "Raising to the fourth power undoes it: $(x^{1/4})^4 = x^{4/4} = x$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p15-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "What is $8^{2/3}$?",
     "opts": [
      {
       "t": "$\\sqrt{8^3}$",
       "fb": "The root and the power are swapped.",
       "ok": false,
       "y": "Used the numerator as the root."
      },
      {
       "t": "$64$",
       "fb": "You still need the cube root.",
       "ok": false,
       "y": "Cubed and then stopped."
      },
      {
       "t": "$4$",
       "fb": "The cube root of $8$ is $2$, then $2^2 = 4$.",
       "ok": true
      },
      {
       "t": "$\\dfrac{16}{3}$",
       "fb": "A fraction exponent is not multiplication.",
       "ok": false,
       "y": "Multiplied the base by the fraction."
      }
     ],
     "sol": [
      {
       "p": "Bottom number for the root, top number for the power."
      },
      {
       "w": "$8^{2/3} = (\\sqrt[3]{8})^2$",
       "r": "The denominator $3$ is the root and the numerator $2$ is the power.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 8$, $m = 2$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$= 2^2 = 4$",
       "r": "Take the cube root, then square.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$2^3 = 8$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "k": "Because $8 = 2^3$, the expression is $2^{3 \\times 2/3} = 2^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p15-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $\\sqrt{x^7}$ for $x \\ge 0$?",
     "opts": [
      {
       "t": "$x^{14}$",
       "fb": "A root does not multiply the power.",
       "ok": false,
       "y": "Multiplied by the index instead of dividing."
      },
      {
       "t": "$x^{5}$",
       "fb": "Subtracting $2$ is not a rule.",
       "ok": false,
       "y": "Took away the index from the exponent."
      },
      {
       "t": "$x^{2/7}$",
       "fb": "The numerator is the power.",
       "ok": false,
       "y": "Put the power underneath and the root on top."
      },
      {
       "t": "$x^{7/2}$",
       "fb": "The square root has index $2$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "A square root halves the exponent."
      },
      {
       "w": "$\\sqrt{x^7} = (x^7)^{1/2}$",
       "r": "A square root is the power $\\tfrac{1}{2}$.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$m = 1$, $n = 2$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$= x^{7 \\times 1/2} = x^{7/2}$",
       "r": "Multiply the exponents. The power is on the top and the root is on the bottom.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$m = 7$, $n = \\tfrac12$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "Squaring the result gives $x^{7/2 \\times 2} = x^7$, as it should."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p15-m4",
     "type": "mcq",
     "kind": "First step",
     "stem": "To evaluate $81^{3/4}$ by hand, what is easiest first?",
     "opts": [
      {
       "t": "Divide $81$ by $4$",
       "fb": "That is not a root.",
       "ok": false,
       "y": "Turned the denominator into a division."
      },
      {
       "t": "Multiply $81$ by $\\tfrac{3}{4}$",
       "fb": "That is not what the exponent means.",
       "ok": false,
       "y": "Treated the exponent as a multiplier."
      },
      {
       "t": "Take the fourth root of $81$",
       "fb": "It gives the small number $3$, which is easy to cube.",
       "ok": true
      },
      {
       "t": "Cube $81$",
       "fb": "That gives a huge number.",
       "ok": false,
       "y": "Began with the power, which makes the numbers huge."
      }
     ],
     "sol": [
      {
       "p": "Choose the order that keeps the arithmetic small."
      },
      {
       "w": "$81^{3/4} = (\\sqrt[4]{81})^3$",
       "r": "The denominator $4$ is the root. Take it first to keep the numbers small.",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 81$, $m = 3$, $n = 4$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$= 3^3 = 27$",
       "r": "Find the fourth root, then cube.",
       "rules": [
        [
         "Meaning of an nth root",
         "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
         "$3^4 = 81$"
        ]
       ],
       "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
      },
      {
       "k": "Writing $81$ as $3^4$ gives $3^{4 \\times 3/4} = 3^3$, with no root to find."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p15-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Evaluate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$49^{1/2}$ and $125^{1/3}$",
       "sol": [
        {
         "p": "A fraction exponent with $1$ on top is simply a root."
        },
        {
         "w": "$49^{1/2} = \\sqrt{49} = 7$",
         "r": "The power $\\tfrac{1}{2}$ is a square root.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$m = 1$, $n = 2$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$125^{1/3} = \\sqrt[3]{125} = 5$",
         "r": "The power $\\tfrac{1}{3}$ is a cube root.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$5^3 = 125$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "k": "Undo each root: $7^2 = 49$ and $5^3 = 125$."
        }
       ],
       "ans": "$7$ and $5$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$32^{3/5}$",
       "sol": [
        {
         "p": "Take the fifth root first, then cube the small number that results."
        },
        {
         "w": "$32^{3/5} = (\\sqrt[5]{32})^3$",
         "r": "The denominator $5$ is the root and the numerator $3$ is the power.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = 32$, $m = 3$, $n = 5$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$= 2^3 = 8$",
         "r": "Find the fifth root, then cube.",
         "m": "A1",
         "rules": [
          [
           "Meaning of an nth root",
           "$\\sqrt[n]{a} = b$ when $b^n = a$, with $b \\ge 0$ if $n$ is even",
           "$2^5 = 32$"
          ]
         ],
         "y": "A root undoes a power. Since $2^3 = 8$, the cube root of $8$ is $2$."
        },
        {
         "k": "With $32 = 2^5$, the exponents multiply to $5 \\times \\tfrac35 = 3$, giving $2^3$."
        }
       ],
       "ans": "$8$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p15-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Negative and fractional",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Evaluate $\\left(\\dfrac{4}{25}\\right)^{-3/2}$.",
       "sol": [
        {
         "p": "Handle the three parts of the exponent in turn: the sign, the denominator, then the numerator."
        },
        {
         "w": "$\\left(\\dfrac{25}{4}\\right)^{3/2}$",
         "r": "The exponent is negative, so take the reciprocal of the fraction.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = \\tfrac{4}{25}$, $n = \\tfrac32$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$= \\left(\\sqrt{\\dfrac{25}{4}}\\right)^3 = \\left(\\dfrac{5}{2}\\right)^3$",
         "r": "The denominator $2$ means square root. Take it before you cube.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$m = 3$, $n = 2$"
          ],
          [
           "Quotient of roots",
           "$\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$",
           "$a = 25$, $b = 4$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$.\nRaise $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ to the power $n$ and you get $\\dfrac{a}{b}$, so it is the $n$th root of $\\dfrac{a}{b}$."
        },
        {
         "w": "$= \\dfrac{125}{8}$",
         "r": "Cube the top and the bottom.",
         "m": "A1",
         "rules": [
          [
           "Power of a quotient",
           "$\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$",
           "$a = 5$, $b = 2$, $n = 3$"
          ]
         ],
         "y": "The fraction is used as a factor $n$ times, so the tops multiply together and so do the bottoms."
        },
        {
         "k": "The base is below $1$ and the exponent is negative, so the value must exceed $1$. Indeed $\\tfrac{125}{8} = 15.625$."
        }
       ],
       "ans": "$\\dfrac{125}{8}$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Write $\\sqrt[4]{a^3}$ with a rational exponent.",
       "sol": [
        {
         "p": "The index of the root goes under the fraction line, and the power goes on top."
        },
        {
         "w": "Root index $4$, power $3$",
         "r": "Read the two numbers from the radical.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$m = 3$, $n = 4$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$a^{3/4}$",
         "r": "Put the index underneath.",
         "m": "A1"
        },
        {
         "k": "Raising $a^{3/4}$ to the fourth power gives $a^3$, which is what a fourth root of $a^3$ must do."
        }
       ],
       "ans": "$a^{3/4}$"
      }
     ],
     "marks": 5
    },
    {
     "id": "u2-p15-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Combine",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Simplify $\\dfrac{x^{3/4}\\cdot \\sqrt{x}}{\\sqrt[4]{x}}$ as a single power, for $x > 0$.",
       "sol": [
        {
         "p": "Turn every root into a fraction exponent. Then the problem is only adding and subtracting fractions."
        },
        {
         "w": "$\\dfrac{x^{3/4} \\cdot x^{1/2}}{x^{1/4}}$",
         "r": "Write each root as a power.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$\\sqrt{x} = x^{1/2}$ and $\\sqrt[4]{x} = x^{1/4}$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$x^{3/4 + 2/4} = x^{5/4}$ on the top",
         "r": "Add the exponents with the common denominator $4$.",
         "m": "A1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$m = \\tfrac34$, $n = \\tfrac12$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$x^{5/4 - 1/4}$",
         "r": "Subtract the exponent of the bottom.",
         "m": "M1",
         "rules": [
          [
           "Quotient rule",
           "$\\dfrac{a^m}{a^n} = a^{m-n}$",
           "$m = \\tfrac54$, $n = \\tfrac14$"
          ]
         ],
         "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
        },
        {
         "w": "$x^{4/4} = x$",
         "r": "Work out the exponent.",
         "m": "A1"
        },
        {
         "k": "Test $x = 16$: the top is $8 \\cdot 4 = 32$, the bottom is $2$, and the quotient is $16$."
        }
       ],
       "ans": "$x$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $x^{2/3} = 25$ for $x > 0$.",
       "sol": [
        {
         "p": "Undo the exponent, either all at once with its reciprocal or in two smaller steps."
        },
        {
         "h": "Method 1: Use the reciprocal power"
        },
        {
         "w": "$\\left(x^{2/3}\\right)^{3/2} = 25^{3/2}$",
         "r": "Raise both sides to the power $\\tfrac{3}{2}$, because $\\tfrac{2}{3} \\times \\tfrac{3}{2} = 1$.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$m = \\tfrac23$, $n = \\tfrac32$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$x = (\\sqrt{25})^3 = 5^3$",
         "r": "Take the square root first, then cube.",
         "m": "A1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$a = 25$, $m = 3$, $n = 2$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$x = 125$",
         "r": "Work out $5 \\times 5 \\times 5$.",
         "m": "A1"
        },
        {
         "h": "Method 2: Undo one step at a time"
        },
        {
         "w": "$(\\sqrt[3]{x})^2 = 25$",
         "r": "Write the power as a root and a square.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$m = 2$, $n = 3$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$\\sqrt[3]{x} = 5$",
         "r": "Take the square root. Use only $5$, because $x > 0$.",
         "m": "A1",
         "rules": [
          [
           "Square roots of a number",
           "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
           "$\\pm 5$, of which only $5$ fits here"
          ]
         ],
         "y": "A negative number squared is positive, so both signs give back $a$."
        },
        {
         "w": "$x = 5^3 = 125$",
         "r": "Cube both sides.",
         "m": "A1",
         "rules": [
          [
           "Cubing both sides",
           "$A = B$ exactly when $A^3 = B^3$",
           "$A = \\sqrt[3]{x}$, $B = 5$"
          ]
         ],
         "y": "Each number has only one cube, and cubing keeps the sign, so no false answers appear."
        },
        {
         "h": "Then"
        },
        {
         "k": "Cube root of $125$ is $5$, and $5$ squared is $25$, as the equation asks."
        }
       ],
       "ans": "$x = 125$"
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
   "title": "Exponential equations with a common base",
   "skills": "2.26",
   "topic": "Exponents",
   "uses": [
    15,
    "u1.4"
   ],
   "goal": "Solve equations where the variable is in the exponent by writing both sides with the same base.",
   "blocks": [
    {
     "k": "text",
     "h": "The idea",
     "t": "An exponential function such as $2^x$ takes each value only once. So if $2^x = 2^y$, then $x = y$. To solve, write **both sides as powers of the same base**, then set the exponents equal.\n\n| Base ¦ Powers to recognize\n| $2$ ¦ $2, 4, 8, 16, 32, 64$\n| $3$ ¦ $3, 9, 27, 81, 243$\n| $5$ ¦ $5, 25, 125, 625$\n\n[[desmos expo]]"
    },
    {
     "k": "ex",
     "h": "Same base on both sides",
     "t": "Solve $2^{x + 1} = 32$.",
     "sol": [
      {
       "p": "The unknown is in an exponent, so write $32$ with the same base as the left side and compare."
      },
      {
       "w": "$2^{x + 1} = 2^5$",
       "r": "Write $32$ as a power of $2$."
      },
      {
       "w": "$x + 1 = 5$",
       "r": "The bases match, so the exponents match.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = 4$",
       "r": "Subtract $1$ from both sides."
      },
      {
       "f": "[[plot -3 6 -5 42 | grid | fn 2^(x+1) | dash 0,32 | pt 4,32 nw (4, 32)]]",
       "c": "$y = 2^{x + 1}$ reaches $32$ at $x = 4$."
      },
      {
       "k": "Put $4$ back in: the exponent becomes $5$, and five twos multiplied together make $32$."
      }
     ],
     "ans": "$x = 4$"
    },
    {
     "k": "ex",
     "h": "Change both sides",
     "t": "Solve $9^{x} = 27^{x - 1}$.",
     "sol": [
      {
       "p": "Neither base is a power of the other, yet both are powers of $3$."
      },
      {
       "w": "$(3^2)^x = (3^3)^{x - 1}$",
       "r": "Replace $9$ and $27$ by powers of $3$."
      },
      {
       "w": "$3^{2x} = 3^{3(x - 1)}$",
       "r": "For a power of a power, multiply the exponents.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "inner exponents $2$ and $3$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$2x = 3x - 3$",
       "r": "The bases match, so set the exponents equal.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = 3$",
       "r": "Subtract $2x$ and add $3$ on both sides."
      },
      {
       "k": "Both sides come to $729$: $9^3 = 729$ and $27^2 = 729$."
      }
     ],
     "ans": "$x = 3$"
    },
    {
     "k": "ex",
     "h": "Fractions and negative exponents",
     "t": "Solve $4^x = \\dfrac{1}{8}$.",
     "sol": [
      {
       "p": "A fraction on the right is no obstacle: a negative exponent writes it as a power of $2$."
      },
      {
       "w": "$(2^2)^x = \\dfrac{1}{2^3}$",
       "r": "Write $4$ and $8$ as powers of $2$."
      },
      {
       "w": "$2^{2x} = 2^{-3}$",
       "r": "Multiply the exponents on the left, and write the reciprocal with a minus sign.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$m = 2$, $n = x$"
        ],
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 2$, $n = 3$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nEach step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$2x = -3$",
       "r": "The bases match, so the exponents match.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = -\\tfrac{3}{2}$",
       "r": "Divide both sides by $2$."
      },
      {
       "f": "[[plot -4 2 -0.2 1.6 | grid | fn 4^x | dash 0,0.125 | pt -1.5,0.125 nw (−3/2, 1/8)]]",
       "c": "$y = 4^x$ has the value $\\tfrac{1}{8}$ at $x = -\\tfrac{3}{2}$."
      },
      {
       "k": "Working forwards, $4^{-3/2} = (\\sqrt4)^{-3} = 2^{-3}$, which is $\\tfrac18$."
      }
     ],
     "ans": "$x = -\\tfrac{3}{2}$"
    },
    {
     "k": "trap",
     "h": "Watch out: the whole exponent",
     "t": "In $8^{x-2} = 2^{3(x-2)}$ the $3$ multiplies all of $x - 2$. Keep the bracket."
    }
   ],
   "graphs": {
    "expo": {
     "cap": "y = 2ˣ and a horizontal line y = k. The solution of 2ˣ = k is where they meet.",
     "view": [
      -5.0,
      6.0,
      -4.0,
      36.0
     ],
     "items": [
      {
       "latex": "y=2^{x}",
       "color": "blue"
      },
      {
       "latex": "y=k",
       "color": "orange"
      },
      {
       "latex": "k=8",
       "slider": [
        1.0,
        32.0,
        1.0
       ]
      }
     ]
    }
   },
   "qs": [
    {
     "id": "u2-p16-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "What is the best first step for $25^x = 125$?",
     "opts": [
      {
       "t": "Set $x = 125 \\div 25$",
       "fb": "An exponent is not a multiplier.",
       "ok": false,
       "y": "Read the exponent as a coefficient."
      },
      {
       "t": "Divide both sides by $25$",
       "fb": "The variable stays in the exponent.",
       "ok": false,
       "y": "Divided as if $x$ multiplied the base."
      },
      {
       "t": "Write both sides as powers of $5$",
       "fb": "$25 = 5^2$ and $125 = 5^3$.",
       "ok": true
      },
      {
       "t": "Take the square root of $125$",
       "fb": "That does not remove the variable exponent.",
       "ok": false,
       "y": "Used a root that has nothing to do with the unknown."
      }
     ],
     "sol": [
      {
       "p": "Both numbers are powers of the same small number."
      },
      {
       "w": "$(5^2)^x = 5^3$",
       "r": "Rewrite both numbers with base $5$."
      },
      {
       "w": "$5^{2x} = 5^3$, so $2x = 3$",
       "r": "Multiply the exponents on the left, then set the exponents equal.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$m = 2$, $n = x$"
        ],
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $5$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = \\tfrac{3}{2}$",
       "r": "Divide both sides by $2$."
      },
      {
       "k": "A check: $25^{3/2} = (\\sqrt{25})^3 = 5^3 = 125$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p16-m2",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "How do you write $4^{x+3}$ with base $2$?",
     "opts": [
      {
       "t": "$2^{2x + 6}$",
       "fb": "The $2$ multiplies the whole exponent.",
       "ok": true
      },
      {
       "t": "$2^{x + 5}$",
       "fb": "A power of a power multiplies exponents.",
       "ok": false,
       "y": "Added $2$ to the exponent instead of multiplying."
      },
      {
       "t": "$2^{2x + 3}$",
       "fb": "The $3$ must be doubled too.",
       "ok": false,
       "y": "Doubled only the $x$."
      },
      {
       "t": "$2^{x + 6}$",
       "fb": "The $x$ must be doubled too.",
       "ok": false,
       "y": "Doubled only the $3$."
      }
     ],
     "sol": [
      {
       "p": "Replace $4$ by $2^2$ and keep the whole old exponent in brackets."
      },
      {
       "w": "$4^{x + 3} = (2^2)^{x + 3}$",
       "r": "Write $4$ as $2^2$."
      },
      {
       "w": "$= 2^{2(x + 3)} = 2^{2x + 6}$",
       "r": "Multiply the exponents. The $2$ multiplies both terms.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$m = 2$, $n = x + 3$"
        ],
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2$ times $x$ and $2$ times $3$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\n$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Try $x = 0$: the old form is $4^3$ and the new one is $2^6$, and both are $64$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p16-m3",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Why can you set the exponents equal in $3^a = 3^b$?",
     "opts": [
      {
       "t": "Because the exponents are whole numbers",
       "fb": "They need not be.",
       "ok": false,
       "y": "Assumed exponents must be integers."
      },
      {
       "t": "Because any two equal powers have equal exponents",
       "fb": "Not for base $1$: $1^2 = 1^5$.",
       "ok": false,
       "y": "Applied the idea to every base, including $1$."
      },
      {
       "t": "An exponential with base $3$ takes each value only once",
       "fb": "So equal outputs need equal inputs.",
       "ok": true
      },
      {
       "t": "Because $3$ is odd",
       "fb": "Parity does not matter.",
       "ok": false,
       "y": "Looked at whether the base is odd or even."
      }
     ],
     "sol": [
      {
       "p": "Picture the graph: can one height be reached twice?"
      },
      {
       "f": "[[plot -3 3 -2 12 | fn 3^x | ha 3 | pt 1,3 se]]",
       "c": "Each height above 0 is reached exactly once."
      },
      {
       "w": "The graph of $y = 3^x$ is always rising",
       "r": "A larger input always gives a larger output, so no value is repeated."
      },
      {
       "w": "$3^a = 3^b$ gives $a = b$",
       "r": "Equal outputs can only come from equal inputs.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Powers in order, $\\tfrac13, 1, 3, 9, 27$, keep growing and never come back."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p16-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "How many solutions does $2^x = -4$ have?",
     "opts": [
      {
       "t": "None",
       "fb": "A power of a positive base is always positive.",
       "ok": true
      },
      {
       "t": "One, $x = 2$",
       "fb": "$2^2 = 4$.",
       "ok": false,
       "y": "Ignored the minus sign on $4$."
      },
      {
       "t": "Two",
       "fb": "There are none.",
       "ok": false,
       "y": "Expected a positive and a negative solution."
      },
      {
       "t": "One, $x = -2$",
       "fb": "$2^{-2} = \\tfrac{1}{4}$, which is positive.",
       "ok": false,
       "y": "Put a minus sign on the exponent to make the result negative."
      }
     ],
     "sol": [
      {
       "p": "Before solving, ask which values a power of $2$ can take at all."
      },
      {
       "f": "[[plot -4 4 -6 10 | fn 2^x | dash 0,-4]]",
       "c": "The graph of y = 2ˣ is always above the x-axis."
      },
      {
       "w": "$2^3 = 8$, $\\; 2^0 = 1$, $\\; 2^{-3} = \\tfrac{1}{8}$",
       "r": "Every power of $2$ is positive, even with a negative exponent.",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$2^{-3} = \\tfrac{1}{2^3}$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$-4 < 0$",
       "r": "The two sides are never equal, so there is no solution."
      },
      {
       "k": "On the graph the line $y = -4$ lies wholly below the curve, so they never meet."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p16-f1",
     "type": "frq",
     "level": "Basic",
     "title": "One base",
     "stem": "Solve each equation.",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "$3^x = 81$",
       "sol": [
        {
         "p": "Count how many factors of $3$ make $81$."
        },
        {
         "w": "$3^x = 3^4$",
         "r": "Write $81$ as a power of $3$: $\\; 3 \\times 3 \\times 3 \\times 3 = 81$.",
         "m": "M1"
        },
        {
         "w": "$x = 4$",
         "r": "The bases match, so the exponents match.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $3$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "f": "[[plot -1 5 -10 100 | fn 3^x | dash 0,81 | pt 4,81 nw (4, 81)]]",
         "c": ""
        },
        {
         "k": "Halving the steps, $3^4 = 9 \\times 9 = 81$."
        }
       ],
       "ans": "$x = 4$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "$5^{x - 2} = 125$",
       "sol": [
        {
         "p": "Write $125$ with base $5$, then solve the small equation in the exponents."
        },
        {
         "w": "$5^{x - 2} = 5^3$",
         "r": "Write $125$ as a power of $5$.",
         "m": "M1"
        },
        {
         "w": "$x - 2 = 3$, so $x = 5$",
         "r": "Set the exponents equal, then add $2$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $5$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "When $x = 5$ the left side is $5^3$, which is $125$."
        }
       ],
       "ans": "$x = 5$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p16-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Change both sides",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $8^{x} = 16^{x - 1}$.",
       "sol": [
        {
         "p": "Find a base that both $8$ and $16$ are built from."
        },
        {
         "w": "$(2^3)^x = (2^4)^{x - 1}$",
         "r": "Rewrite both with base $2$.",
         "m": "M1"
        },
        {
         "w": "$2^{3x} = 2^{4x - 4}$, so $3x = 4x - 4$",
         "r": "Multiply the exponents, then set them equal.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "inner exponents $3$ and $4$"
          ],
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $2$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$x = 4$",
         "r": "Subtract $3x$ and add $4$ on both sides.",
         "m": "A1"
        },
        {
         "k": "Both sides equal $4096$, since $8^4 = 4096$ and $16^3 = 4096$."
        }
       ],
       "ans": "$x = 4$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $\\left(\\dfrac{1}{3}\\right)^{x} = 27$.",
       "sol": [
        {
         "p": "A fraction with $1$ on top is a negative power, so both sides can use base $3$."
        },
        {
         "w": "$(3^{-1})^x = 3^3$",
         "r": "Rewrite both numbers with base $3$.",
         "m": "M1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 3$, $n = 1$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
        },
        {
         "w": "$3^{-x} = 3^3$, so $-x = 3$",
         "r": "Multiply the exponents, then set them equal.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$m = -1$, $n = x$"
          ],
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $3$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$x = -3$",
         "r": "Multiply both sides by $-1$.",
         "m": "A1"
        },
        {
         "k": "Putting it back, $\\left(\\tfrac13\\right)^{-3} = 3^3 = 27$."
        }
       ],
       "ans": "$x = -3$"
      }
     ],
     "marks": 6
    },
    {
     "id": "u2-p16-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Roots as powers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $\\sqrt{5} \\cdot 25^{x} = 125$.",
       "sol": [
        {
         "p": "Every number here is a power of $5$, including the root. Convert them all, then compare exponents."
        },
        {
         "w": "$5^{1/2} \\cdot (5^2)^x = 5^3$",
         "r": "Write every number as a power of $5$.",
         "m": "M1",
         "rules": [
          [
           "Rational exponent",
           "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
           "$\\sqrt5 = 5^{1/2}$"
          ]
         ],
         "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
        },
        {
         "w": "$5^{1/2 + 2x} = 5^3$",
         "r": "Multiply powers of the same base by adding the exponents.",
         "m": "A1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$m = 2$, $n = x$"
          ],
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$m = \\tfrac12$, $n = 2x$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\n$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
        },
        {
         "w": "$\\tfrac{1}{2} + 2x = 3$, so $2x = \\tfrac{5}{2}$",
         "r": "Set the exponents equal, then subtract $\\tfrac{1}{2}$.",
         "m": "M1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $5$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$x = \\tfrac{5}{4}$",
         "r": "Divide both sides by $2$.",
         "m": "A1"
        },
        {
         "k": "With $x = \\tfrac54$ the second factor is $25^{5/4} = 5^{5/2}$, and $5^{1/2} \\cdot 5^{5/2} = 5^3$."
        }
       ],
       "ans": "$x = \\dfrac{5}{4}$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "A culture of $100$ bacteria doubles every hour. When does it reach $3200$?",
       "sol": [
        {
         "p": "Doubling means multiplying by $2$ once each hour. Build that into an equation and solve for the exponent."
        },
        {
         "w": "Let $t$ stand for the number of hours",
         "r": "Name the unknown time.",
         "m": ""
        },
        {
         "w": "$100 \\cdot 2^t = 3200$",
         "r": "The number starts at $100$ and is multiplied by $2$ every hour.",
         "m": "M1",
         "rules": [
          [
           "Exponential function",
           "$y = ab^x$, where $a$ is the value at $x = 0$ and $b$ is the multiplier",
           "$a = 100$, $b = 2$"
          ]
         ],
         "y": "Each step of $1$ in $x$ multiplies $y$ by $b$ once more, and $b^0 = 1$ leaves $a$ at the start."
        },
        {
         "w": "$2^t = 32 = 2^5$",
         "r": "Divide both sides by $100$, then write $32$ as a power of $2$.",
         "m": "A1"
        },
        {
         "w": "$t = 5$, so after $5$ hours",
         "r": "The bases match, so the exponents match.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $2$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "f": "[[plot 0 6 0 4000 | fn 100*2^x | ha 3200 | pt 5,3200 nw (5, 3200) | xl t (hours) | yl bacteria]]",
         "c": ""
        },
        {
         "k": "Counting hour by hour: $200, 400, 800, 1600, 3200$ is five doublings."
        }
       ],
       "ans": "After $5$ hours"
      }
     ],
     "marks": 7
    },
    {
     "id": "u2-p16-f4",
     "type": "frq",
     "level": "Advanced",
     "title": "A root in the exponent",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $4^{\\sqrt{x}} = 2^{x}$, giving every solution.",
       "sol": [
        {
         "p": "Both bases are powers of $2$, so the exponents can be matched. That leaves an equation with a root in it."
        },
        {
         "w": "$2^{2\\sqrt{x}} = 2^x$, so $2\\sqrt{x} = x$",
         "r": "Write $4$ as $2^2$, multiply the exponents and match them.",
         "m": "M1",
         "rules": [
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$a = 2$, $m = 2$, $n = \\sqrt{x}$"
          ],
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $2$"
          ]
         ],
         "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$4x = x^2$",
         "r": "Square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = 2\\sqrt{x}$, $B = x$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$x(x - 4) = 0$, so $x = 0$ or $x = 4$",
         "r": "Move everything to one side and factor. Do not divide by $x$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x = 0$ or $x - 4 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = 0$: $1 = 1$. $\\quad x = 4$: $4^2 = 2^4 = 16$. Keep both.",
         "r": "Test each value in the question, because both sides were squared.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "both sides must agree"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "f": "[[plot -1 6 -2 26 | fn 2^x ; -1 6 | fd 4^(sqrt(x)) ; 0 6 | pt 0,1 nw (0, 1) | pt 4,16 nw (4, 16) | step 1 5]]",
         "c": "The two graphs meet twice. The one with the root is dashed."
        },
        {
         "k": "In between, at $x = 1$, the sides are $4$ and $2$, so there is no other meeting point there."
        },
        {
         "n": "Dividing $4x = x^2$ by $x$ loses the solution $x = 0$."
        }
       ],
       "ans": "$x = 0$ or $x = 4$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $3^{\\sqrt{x + 6}} = 3^{x}$.",
       "sol": [
        {
         "p": "The bases already match. Matching the exponents gives a root equation, so false answers are possible."
        },
        {
         "w": "$\\sqrt{x + 6} = x$",
         "r": "Set the exponents equal.",
         "m": "M1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $3$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$x + 6 = x^2$",
         "r": "Square both sides.",
         "m": "M1",
         "rules": [
          [
           "Squaring both sides",
           "$A = B$ leads to $A^2 = B^2$, but not the other way round",
           "$A = \\sqrt{x + 6}$, $B = x$"
          ]
         ],
         "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
        },
        {
         "w": "$(x - 3)(x + 2) = 0$, so $x = 3$ or $x = -2$",
         "r": "Write $x^2 - x - 6 = 0$ and factor.",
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
         "w": "$x = 3$: $\\sqrt{9} = 3$. $\\quad x = -2$: $\\sqrt{4} = 2$, not $-2$. Reject $-2$.",
         "r": "Test each value.",
         "m": "A1",
         "rules": [
          [
           "Solution of an equation",
           "a value that makes both sides equal",
           "both sides must agree"
          ]
         ],
         "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
        },
        {
         "k": "For $x = 3$ the left side is $3^{\\sqrt{9}} = 27$ and the right side is $3^3 = 27$."
        }
       ],
       "ans": "$x = 3$"
      }
     ],
     "marks": 8
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 18,
   "title": "Exponential equations in quadratic form",
   "skills": "N2.30",
   "topic": "Exponents",
   "uses": [
    16,
    7,
    4
   ],
   "goal": "Solve an exponential equation by seeing the quadratic hidden inside it.",
   "blocks": [
    {
     "k": "text",
     "h": "The hidden square",
     "t": "The base $4$ is the square of $2$, so $4^x$ is the square of $2^x$: $4^x = (2^2)^x = (2^x)^2$. So an equation that has both $4^x$ and $2^x$ is a **quadratic in disguise**: the block $2^x$ plays the part of the variable.\n\n| Larger power ¦ Smaller power ¦ Link\n| $4^x$ ¦ $2^x$ ¦ $4^x = (2^x)^2$\n| $9^x$ ¦ $3^x$ ¦ $9^x = (3^x)^2$\n| $25^x$ ¦ $5^x$ ¦ $25^x = (5^x)^2$"
    },
    {
     "k": "text",
     "h": "The method",
     "t": "- Name the smaller power: let $u = 2^x$. Then $4^x = u^2$.\n- Solve the quadratic in $u$.\n- Go back to $x$. Solve $2^x = u$ for each value of $u$.\n- Reject any $u$ that is zero or negative, because a power of a positive number is always positive."
    },
    {
     "k": "ex",
     "h": "Two solutions",
     "t": "Solve $4^x - 6 \\cdot 2^x + 8 = 0$.",
     "sol": [
      {
       "p": "The bases are $4$ and $2$, and $4$ is the square of $2$. That makes the first term the square of $2^x$."
      },
      {
       "w": "$(2^x)^2 - 6 \\cdot 2^x + 8 = 0$",
       "r": "Write $4^x$ as the square of $2^x$.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(2^2)^x = 2^{2x} = (2^x)^2$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$u^2 - 6u + 8 = 0$",
       "r": "Let $u = 2^x$.",
       "rules": [
        [
         "Quadratic in disguise",
         "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
         "$a = 2$, $p = 1$, $q = -6$, $r = 8$"
        ]
       ],
       "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
      },
      {
       "w": "$(u - 2)(u - 4) = 0$, so $u = 2$ or $u = 4$",
       "r": "Factor and solve for $u$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$u - 2 = 0$ or $u - 4 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$2^x = 2^1$ gives $x = 1$, and $2^x = 2^2$ gives $x = 2$",
       "r": "Put $2^x$ back in place of $u$.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "f": "[[plot -2 3 -1 7 | fn 2^x | dash 0,2 | dash 0,4 | pt 1,2 nw u = 2 | pt 2,4 nw u = 4]]",
       "c": "On the curve $y = 2^x$, each height $u$ is reached once: at $x = 1$ and at $x = 2$."
      },
      {
       "k": "At $x = 1$: $4 - 12 + 8 = 0$. At $x = 2$: $16 - 24 + 8 = 0$."
      }
     ],
     "ans": "$x = 1$ or $x = 2$"
    },
    {
     "k": "ex",
     "h": "One value to reject",
     "t": "Solve $9^x - 8 \\cdot 3^x - 9 = 0$.",
     "sol": [
      {
       "p": "$9^x$ is the square of $3^x$, so this is a quadratic in $3^x$. Expect to test the sign of each answer."
      },
      {
       "w": "$u^2 - 8u - 9 = 0$",
       "r": "Let $u = 3^x$, so $9^x = u^2$.",
       "rules": [
        [
         "Quadratic in disguise",
         "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
         "$a = 3$, $p = 1$, $q = -8$, $r = -9$"
        ]
       ],
       "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
      },
      {
       "w": "$(u - 9)(u + 1) = 0$, so $u = 9$ or $u = -1$",
       "r": "Factor and solve for $u$.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$u - 9 = 0$ or $u + 1 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$3^x = -1$ has no solution",
       "r": "A power of $3$ cannot be negative, so reject $u = -1$.",
       "rules": [
        [
         "Exponentials are positive",
         "$b^x > 0$ for every real $x$, when $b > 0$",
         "$b = 3$"
        ]
       ],
       "y": "Multiplying or dividing by a positive number never gives zero or a negative number."
      },
      {
       "w": "$3^x = 9 = 3^2$, so $x = 2$",
       "r": "Use the value that is left.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Put $x = 2$ into the question: $81 - 72 - 9 = 0$."
      }
     ],
     "ans": "$x = 2$"
    },
    {
     "k": "trap",
     "h": "Watch out: $u$ is not the answer",
     "t": "The quadratic gives values of $u$, which is a power. The question asks for $x$, which is the exponent. One more step is always needed."
    }
   ],
   "graphs": {},
   "qs": [
    {
     "id": "u2-p18-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "Which substitution turns $49^x - 8 \\cdot 7^x + 7 = 0$ into a quadratic?",
     "opts": [
      {
       "t": "$u = 7^x$",
       "fb": "Then $49^x = (7^x)^2 = u^2$.",
       "ok": true
      },
      {
       "t": "$u = 7x$",
       "fb": "The $x$ is an exponent, not a factor.",
       "ok": false,
       "y": "Read $7^x$ as $7$ times $x$."
      },
      {
       "t": "$u = x^2$",
       "fb": "There is no $x^2$ in the equation.",
       "ok": false,
       "y": "Used the substitution for an equation in $x^4$ and $x^2$."
      },
      {
       "t": "$u = 49^x$",
       "fb": "Then $7^x$ would be a square root of $u$.",
       "ok": false,
       "y": "Named the larger power, which leaves a root in the equation."
      }
     ],
     "sol": [
      {
       "p": "Look for the block whose square also appears in the equation."
      },
      {
       "w": "$49^x = (7^2)^x = (7^x)^2$",
       "r": "Write the larger power with base $7$.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$m = 2$, $n = x$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$u^2 - 8u + 7 = 0$ with $u = 7^x$",
       "r": "Name the block that is squared.",
       "rules": [
        [
         "Quadratic in disguise",
         "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
         "$a = 7$, $p = 1$, $q = -8$, $r = 7$"
        ]
       ],
       "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
      },
      {
       "k": "At $x = 1$ the question gives $49 - 56 + 7 = 0$, and so does the quadratic at $u = 7$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p18-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which is equal to $3^{2x}$ for every $x$?",
     "opts": [
      {
       "t": "$2 \\cdot 3^x$",
       "fb": "Try $x = 1$: is $3^2$ the same as $2 \\cdot 3$?",
       "ok": false,
       "y": "Moved the $2$ from the exponent to the front."
      },
      {
       "t": "$9^{2x}$",
       "fb": "Changing the base to $9$ already uses the $2$.",
       "ok": false,
       "y": "Squared the base and kept the $2$ in the exponent."
      },
      {
       "t": "$3^{x^2}$",
       "fb": "Try $x = 1$: $3^2$ and $3^1$ differ.",
       "ok": false,
       "y": "Squared the exponent instead of doubling it."
      },
      {
       "t": "$(3^x)^2$",
       "fb": "Squaring a power doubles its exponent.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The exponent is a product, $2$ times $x$. Ask which operation multiplies an exponent by $2$."
      },
      {
       "w": "$3^{2x} = 3^{x \\cdot 2} = (3^x)^2$",
       "r": "Read the product as a power of a power.",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$a = 3$, $m = x$, $n = 2$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "k": "At $x = 2$ both $3^4$ and $(3^2)^2$ are $81$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p18-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $9^x - 12 \\cdot 3^x + 27 = 0$, lets $u = 3^x$, finds $u = 3$ or $u = 9$, and writes \"$x = 3$ or $x = 9$\". What are the correct solutions?",
     "opts": [
      {
       "t": "$x = 3$ or $x = 9$",
       "fb": "Test $x = 3$ in the question.",
       "ok": false,
       "y": "Stopped at $u$ and never went back to $x$."
      },
      {
       "t": "$x = 1$ only",
       "fb": "Both values of $u$ are positive.",
       "ok": false,
       "y": "Rejected a value that is allowed."
      },
      {
       "t": "$x = 9$ or $x = 27$",
       "fb": "Which number is the exponent?",
       "ok": false,
       "y": "Worked out $3 \\cdot u$ instead of solving $3^x = u$."
      },
      {
       "t": "$x = 1$ or $x = 2$",
       "fb": "$3^x = 3$ and $3^x = 9$ still have to be solved.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The student's values belong to $u$. Undo the substitution to reach $x$."
      },
      {
       "w": "$3^x = 3 = 3^1$, so $x = 1$",
       "r": "Put back $3^x$ for the first value.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$3^x = 9 = 3^2$, so $x = 2$",
       "r": "Do the same for the second value.",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Test the corrected values in the question: $9 - 36 + 27 = 0$ and $81 - 108 + 27 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p18-m4",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "With $u = 2^x$, an equation becomes $(u + 4)(u - 8) = 0$. How many real solutions $x$ does it have?",
     "opts": [
      {
       "t": "None",
       "fb": "One of the two values of $u$ is positive.",
       "ok": false,
       "y": "Rejected both values because one of them fails."
      },
      {
       "t": "Two, $x = -4$ and $x = 8$",
       "fb": "Those are values of $u$.",
       "ok": false,
       "y": "Gave the values of $u$ as the answers."
      },
      {
       "t": "Two, $x = -2$ and $x = 3$",
       "fb": "$2^{-2}$ is a positive fraction.",
       "ok": false,
       "y": "Turned $2^x = -4$ into $x = -2$."
      },
      {
       "t": "One, $x = 3$",
       "fb": "Only $u = 8$ is a possible value of $2^x$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Solve for $u$, then ask which values a power of $2$ can take."
      },
      {
       "w": "$u = -4$ or $u = 8$",
       "r": "Set each factor equal to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$u + 4 = 0$ or $u - 8 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -4 5 -7 12 | fn 2^x | dash 0,-4 | dash 0,8 | pt 3,8 nw (3, 8)]]",
       "c": "The curve $y = 2^x$ reaches the line at height $8$ but never the line at height $-4$."
      },
      {
       "w": "$2^x = 8$ gives $x = 3$, and $2^x = -4$ is impossible",
       "r": "Go back to $x$.",
       "rules": [
        [
         "Exponentials are positive",
         "$b^x > 0$ for every real $x$, when $b > 0$",
         "$b = 2$"
        ]
       ],
       "y": "Multiplying or dividing by a positive number never gives zero or a negative number."
      },
      {
       "k": "At $x = 3$ the product is $(8 + 4)(8 - 8) = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "u2-p18-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Rewrite, then solve",
     "stem": "Consider the equation $16^x - 20 \\cdot 4^x + 64 = 0$.",
     "parts": [
      {
       "label": "a",
       "marks": 1,
       "text": "Let $u = 4^x$. Write the equation as a quadratic in $u$.",
       "sol": [
        {
         "p": "$16$ is the square of $4$, so $16^x$ is the square of $4^x$."
        },
        {
         "w": "$16^x = (4^x)^2 = u^2$, so $u^2 - 20u + 64 = 0$",
         "r": "Replace both powers.",
         "m": "A1",
         "rules": [
          [
           "Quadratic in disguise",
           "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
           "$a = 4$, $p = 1$, $q = -20$, $r = 64$"
          ]
         ],
         "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
        },
        {
         "k": "At $x = 0$ the question gives $1 - 20 + 64 = 45$, and at $u = 1$ so does the quadratic."
        }
       ],
       "ans": "$u^2 - 20u + 64 = 0$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Hence solve $16^x - 20 \\cdot 4^x + 64 = 0$.",
       "sol": [
        {
         "p": "Factor the quadratic for $u$, then turn each value into a power of $4$."
        },
        {
         "w": "$(u - 4)(u - 16) = 0$, so $u = 4$ or $u = 16$",
         "r": "Find two numbers with product $64$ and sum $-20$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$u - 4 = 0$ or $u - 16 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$4^x = 4^1$, so $x = 1$",
         "r": "Use $u = 4$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $4$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$4^x = 16 = 4^2$, so $x = 2$",
         "r": "Use $u = 16$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $4$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "$x = 1$ gives $16 - 80 + 64 = 0$, and $x = 2$ gives $256 - 320 + 64 = 0$."
        }
       ],
       "ans": "$x = 1$ or $x = 2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "u2-p18-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Watch the sign and the order",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $4^x - 7 \\cdot 2^x - 8 = 0$.",
       "sol": [
        {
         "p": "The negative constant means the two values of $u$ have opposite signs, so one of them will fail."
        },
        {
         "w": "$u^2 - 7u - 8 = 0$",
         "r": "Let $u$ stand for $2^x$, so $4^x = u^2$.",
         "m": "M1",
         "rules": [
          [
           "Quadratic in disguise",
           "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
           "$a = 2$, $p = 1$, $q = -7$, $r = -8$"
          ]
         ],
         "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
        },
        {
         "w": "$(u - 8)(u + 1) = 0$, so $u = 8$ or $u = -1$",
         "r": "Factor and solve for $u$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$u - 8 = 0$ or $u + 1 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "Reject $u = -1$, because $2^x > 0$",
         "r": "Test the sign of each value.",
         "m": "R1",
         "rules": [
          [
           "Exponentials are positive",
           "$b^x > 0$ for every real $x$, when $b > 0$",
           "$b = 2$"
          ]
         ],
         "y": "Multiplying or dividing by a positive number never gives zero or a negative number."
        },
        {
         "w": "$2^x = 8 = 2^3$, so $x = 3$",
         "r": "Go back to $x$.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $2$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "f": "[[plot -4 5 -3 11 | fn 2^x | dash 0,8 | dash 0,-1 | pt 3,8 nw u = 8 | tag -2,-1 s u = −1 | step 1 2]]",
         "c": "The curve $y = 2^x$ reaches the height $u = 8$ but never $u = -1$."
        },
        {
         "k": "Put $x = 3$ into the left side: $4^3 - 7 \\cdot 2^3 - 8 = 64 - 56 - 8 = 0$."
        }
       ],
       "ans": "$x = 3$"
      },
      {
       "label": "b",
       "marks": 4,
       "text": "Solve $25^x + 5 = 6 \\cdot 5^x$.",
       "sol": [
        {
         "p": "The terms are out of order. Collect them on one side first, and the quadratic in $5^x$ appears."
        },
        {
         "w": "$25^x - 6 \\cdot 5^x + 5 = 0$",
         "r": "Subtract $6 \\cdot 5^x$ from both sides.",
         "m": "M1"
        },
        {
         "w": "$u^2 - 6u + 5 = 0$",
         "r": "Let $u = 5^x$.",
         "m": "A1",
         "rules": [
          [
           "Quadratic in disguise",
           "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
           "$a = 5$, $p = 1$, $q = -6$, $r = 5$"
          ]
         ],
         "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
        },
        {
         "w": "$(u - 1)(u - 5) = 0$, so $u = 1$ or $u = 5$",
         "r": "Factor and solve for $u$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$u - 1 = 0$ or $u - 5 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$5^x = 5^0$ or $5^x = 5^1$, so $x = 0$ or $x = 1$",
         "r": "Write $1$ as $5^0$ and match exponents.",
         "m": "A1",
         "rules": [
          [
           "Zero exponent",
           "$a^0 = 1$ when $a \\ne 0$",
           "$a = 5$"
          ],
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $5$"
          ]
         ],
         "y": "$\\dfrac{a^3}{a^3}$ is $1$, and the quotient rule writes it as $a^{3-3} = a^0$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "At $x = 0$ both sides are $6$. At $x = 1$ both sides are $30$."
        }
       ],
       "ans": "$x = 0$ or $x = 1$"
      }
     ],
     "marks": 8
    },
    {
     "id": "u2-p18-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A factor in front",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 5,
       "text": "Solve $2^{2x + 1} - 9 \\cdot 2^x + 4 = 0$.",
       "sol": [
        {
         "p": "The $+1$ in the exponent hides a factor of $2$. Pull it out, and the rest is a square."
        },
        {
         "w": "$2^{2x + 1} = 2 \\cdot 2^{2x} = 2(2^x)^2$",
         "r": "Split the exponent, then write the square.",
         "m": "M1",
         "rules": [
          [
           "Product rule",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$m = 1$, $n = 2x$"
          ],
          [
           "Power of a power",
           "$(a^m)^n = a^{mn}$",
           "$a = 2$, $m = x$, $n = 2$"
          ]
         ],
         "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$.\n$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
        },
        {
         "w": "$2u^2 - 9u + 4 = 0$",
         "r": "Let $u = 2^x$.",
         "m": "A1",
         "rules": [
          [
           "Quadratic in disguise",
           "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
           "$a = 2$, $p = 2$, $q = -9$, $r = 4$"
          ]
         ],
         "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
        },
        {
         "w": "$(2u - 1)(u - 4) = 0$, so $u = \\dfrac12$ or $u = 4$",
         "r": "Factor and solve for $u$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$2u - 1 = 0$ or $u - 4 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$2^x = \\dfrac12 = 2^{-1}$, so $x = -1$",
         "r": "A fraction is still positive, so keep it.",
         "m": "A1",
         "rules": [
          [
           "Negative exponent",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$a = 2$, $n = 1$"
          ],
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $2$"
          ]
         ],
         "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "w": "$2^x = 4 = 2^2$, so $x = 2$",
         "r": "Use the second value.",
         "m": "A1",
         "rules": [
          [
           "Matching exponents",
           "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
           "the base is $2$"
          ]
         ],
         "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
        },
        {
         "k": "Both values fit: $2^{-1} - 9 \\cdot 2^{-1} + 4 = 0$, and $2^5 - 9 \\cdot 2^2 + 4 = 0$."
        }
       ],
       "ans": "$x = -1$ or $x = 2$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Show that $4^x + 5 \\cdot 2^x + 6 = 0$ has no real solutions.",
       "sol": [
        {
         "p": "Solve for the block $2^x$ and see whether either value is possible."
        },
        {
         "w": "$u^2 + 5u + 6 = (u + 2)(u + 3) = 0$",
         "r": "Let $u = 2^x$ and factor.",
         "m": "M1",
         "rules": [
          [
           "Quadratic in disguise",
           "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
           "$a = 2$, $p = 1$, $q = 5$, $r = 6$"
          ]
         ],
         "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
        },
        {
         "w": "$u = -2$ or $u = -3$",
         "r": "Set each factor equal to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$u + 2 = 0$ or $u + 3 = 0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$2^x > 0$, so neither value is possible",
         "r": "Compare with the values a power can take.",
         "m": "R1",
         "rules": [
          [
           "Exponentials are positive",
           "$b^x > 0$ for every real $x$, when $b > 0$",
           "$b = 2$"
          ]
         ],
         "y": "Multiplying or dividing by a positive number never gives zero or a negative number."
        },
        {
         "k": "Another view: all three terms on the left are positive, so their sum is always more than $6$."
        }
       ],
       "ans": "Both values of $2^x$ are negative, so there are no real solutions"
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
   "id": "u2-a-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is equal to $(2x - 1)^2 - (x^2 - 4x)$?",
   "opts": [
    {
     "t": "$3x^2 - 8x + 1$",
     "fb": "Subtracting $-4x$ adds $4x$.",
     "ok": false,
     "y": "Removed the brackets without changing the sign of the second $-4x$."
    },
    {
     "t": "$3x^2 - 1$",
     "fb": "The square of $-1$ is $+1$.",
     "ok": false,
     "y": "Took $(-1)^2$ to be $-1$."
    },
    {
     "t": "$3x^2 + 1$",
     "fb": "Expanding gives $4x^2 - 4x + 1$, and subtracting $x^2 - 4x$ removes the $x$-terms.",
     "ok": true
    },
    {
     "t": "$5x^2 - 8x + 1$",
     "fb": "The second bracket is subtracted.",
     "ok": false,
     "y": "Added $x^2$ where it had to be subtracted."
    }
   ],
   "sol": [
    {
     "p": "Expand the square first, then take away the whole second bracket."
    },
    {
     "w": "$(2x - 1)^2 = 4x^2 - 4x + 1$",
     "r": "Expand the square.",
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
     "w": "$4x^2 - 4x + 1 - x^2 + 4x$",
     "r": "Subtract every term of the second bracket.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "the minus sign reaches both $x^2$ and $-4x$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "w": "$3x^2 + 1$",
     "r": "Combine. The terms in $x$ cancel.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$4x^2 - x^2 = 3x^2$ and $-4x + 4x = 0$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "At $x = 2$ the original is $9 - (-4) = 13$, and $3 \\cdot 4 + 1$ agrees."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The graph of $y = x(x - 6)$ crosses the $x$-axis at which points?",
   "opts": [
    {
     "t": "$x = 3$",
     "fb": "That is halfway between them, where the lowest point is.",
     "ok": false,
     "y": "Gave the line of symmetry, not the crossings."
    },
    {
     "t": "$x = 0$ and $x = 6$",
     "fb": "Each factor gives one crossing.",
     "ok": true
    },
    {
     "t": "$x = 0$ and $x = -6$",
     "fb": "$x - 6 = 0$ gives $+6$.",
     "ok": false,
     "y": "Read the sign inside the bracket as the answer."
    },
    {
     "t": "$x = 6$ only",
     "fb": "The factor $x$ gives $x = 0$.",
     "ok": false,
     "y": "Lost the crossing that comes from the factor $x$."
    }
   ],
   "sol": [
    {
     "p": "A point on the $x$-axis has height zero, so set the product equal to zero."
    },
    {
     "f": "[[plot -2 8 -11 8 | fn x^2-6x | pt 0,0 sw | pt 6,0 se (6, 0)]]",
     "c": ""
    },
    {
     "w": "$x(x - 6) = 0$",
     "r": "Put $y = 0$.",
     "rules": [
      [
       "Intercepts",
       "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
       "on the $x$-axis $y = 0$"
      ]
     ],
     "y": "Every point on an axis has no distance from that axis."
    },
    {
     "w": "$x = 0$ or $x - 6 = 0$",
     "r": "Set each factor equal to zero, including the $x$ in front.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "the factors are $x$ and $x - 6$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "w": "$x = 0$ or $x = 6$",
     "r": "Solve each equation."
    },
    {
     "k": "Halfway between the two answers is $3$, the line of symmetry of this parabola."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m3",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which expression can be factored the furthest?",
   "opts": [
    {
     "t": "$x^2 + 2x + 1$",
     "fb": "It gives a repeated factor, two in total.",
     "ok": false,
     "y": "Counted the repeated factor as if it went further."
    },
    {
     "t": "$x^4 - 1$",
     "fb": "It becomes $(x-1)(x+1)(x^2+1)$, which has three factors.",
     "ok": true
    },
    {
     "t": "$x^2 - 9$",
     "fb": "It gives two factors.",
     "ok": false,
     "y": "Stopped at a choice that splits only once."
    },
    {
     "t": "$x^2 + 4$",
     "fb": "It does not factor over the reals.",
     "ok": false,
     "y": "A sum of squares looks like the pattern but has the wrong sign."
    }
   ],
   "sol": [
    {
     "p": "Factor each choice as far as it goes and count the factors."
    },
    {
     "w": "$x^4 - 1 = (x^2)^2 - 1^2 = (x^2 - 1)(x^2 + 1)$",
     "r": "See two squares.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "the two squares are $(x^2)^2$ and $1^2$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$= (x - 1)(x + 1)(x^2 + 1)$",
     "r": "Split $x^2 - 1$ again. That makes three factors.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "now the squares are $x^2$ and $1^2$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "k": "Multiplying the three factors at $x = 2$ gives $15$, which matches $2^4 - 1$."
    }
   ],
   "marks": 1,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m4",
   "type": "mcq",
   "kind": "First step",
   "stem": "Which method is quickest for $(x - 7)^2 = 12$?",
   "opts": [
    {
     "t": "Cross multiply",
     "fb": "There is no proportion.",
     "ok": false,
     "y": "Needs one fraction on each side, and there is none."
    },
    {
     "t": "Expand, then factor",
     "fb": "The result does not factor with integers.",
     "ok": false,
     "y": "Undoes a square that is ready to be rooted."
    },
    {
     "t": "Take square roots of both sides",
     "fb": "The square is already isolated.",
     "ok": true
    },
    {
     "t": "Divide by $x$",
     "fb": "That loses structure and does not isolate $x$.",
     "ok": false,
     "y": "Spreads $x$ through both sides without isolating it."
    }
   ],
   "sol": [
    {
     "p": "Look for what is already alone: here it is the whole square."
    },
    {
     "f": "[[plot 0 14 -3 20 | fn (x-7)^2 | dash 0,12 | pt 3.536,12 sw | pt 10.464,12 se]]",
     "c": "The solutions are the same distance on each side of 7."
    },
    {
     "w": "$x - 7 = \\pm\\sqrt{12}$",
     "r": "Take both square roots.",
     "rules": [
      [
       "Square roots of a number",
       "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
       "the squared quantity is $x - 7$, and it equals $12$"
      ]
     ],
     "y": "A negative number squared is positive, so both signs give back $a$."
    },
    {
     "w": "$x - 7 = \\pm 2\\sqrt{3}$",
     "r": "Simplify the root.",
     "rules": [
      [
       "Product of roots",
       "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
       "$\\sqrt{12} = \\sqrt{4 \\times 3}$"
      ]
     ],
     "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
    },
    {
     "w": "$x = 7 \\pm 2\\sqrt{3}$",
     "r": "Add $7$ to both sides."
    },
    {
     "k": "The two answers add to $14$, so they sit evenly around $7$."
    }
   ],
   "marks": 1,
   "pages": [
    9,
    10
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m5",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "A quadratic equation has a discriminant of $-16$. What are its solutions like?",
   "opts": [
    {
     "t": "Two real numbers, one negative",
     "fb": "There are no real solutions at all.",
     "ok": false,
     "y": "Looked for a sign among real solutions that do not exist."
    },
    {
     "t": "Two complex conjugates",
     "fb": "A negative discriminant gives $\\pm$ an imaginary part.",
     "ok": true
    },
    {
     "t": "Two real numbers",
     "fb": "That needs a positive discriminant.",
     "ok": false,
     "y": "Treated a negative discriminant as a positive one."
    },
    {
     "t": "One real number",
     "fb": "That needs zero.",
     "ok": false,
     "y": "Read $-16$ as if it were zero."
    }
   ],
   "sol": [
    {
     "p": "The sign of the discriminant decides the kind of solution, because it sits under the root."
    },
    {
     "f": "[[plot -1 5 -2 12 | fn (x-2)^2+4]]",
     "c": "An example, x² − 4x + 8, has the discriminant −16. Its graph never meets the x-axis."
    },
    {
     "w": "$x = \\dfrac{4 \\pm \\sqrt{-16}}{2} = \\dfrac{4 \\pm 4i}{2}$",
     "r": "Try the example on the graph, $x^2 - 4x + 8 = 0$.",
     "rules": [
      [
       "Quadratic formula",
       "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
       "the number under the root is $-16$"
      ],
      [
       "Imaginary unit",
       "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
       "$\\sqrt{-16} = 4i$"
      ]
     ],
     "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$.\nThe number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
    },
    {
     "w": "$2 + 2i$ and $2 - 2i$",
     "r": "The $\\pm$ changes only the imaginary part.",
     "rules": [
      [
       "Conjugate roots",
       "when the coefficients are real, a root $p + qi$ brings the root $p - qi$",
       "this holds whenever the coefficients are real"
      ]
     ],
     "y": "The quadratic formula adds and subtracts the same imaginary number."
    },
    {
     "k": "The two sample roots add to $4$ and multiply to $8$, both real numbers."
    }
   ],
   "marks": 1,
   "pages": [
    10,
    12
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\sqrt{-4}\\cdot\\sqrt{-25}$?",
   "opts": [
    {
     "t": "$10i$",
     "fb": "The two $i$ factors make $i^2$.",
     "ok": false,
     "y": "Kept only one factor of $i$."
    },
    {
     "t": "$-10$",
     "fb": "$(2i)(5i) = 10i^2 = -10$.",
     "ok": true
    },
    {
     "t": "$10$",
     "fb": "You cannot multiply under the roots first when both numbers are negative.",
     "ok": false,
     "y": "Multiplied under the roots first, which fails for two negatives."
    },
    {
     "t": "$-10i$",
     "fb": "$i^2$ is a real number.",
     "ok": false,
     "y": "Forgot to replace $i^2$ by $-1$."
    }
   ],
   "sol": [
    {
     "p": "Change each root into a multiple of $i$ before multiplying."
    },
    {
     "w": "$\\sqrt{-4} = 2i$ and $\\sqrt{-25} = 5i$",
     "r": "Take $i$ out of each root.",
     "rules": [
      [
       "Imaginary unit",
       "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
       "with $k = 4$ and then $k = 25$"
      ]
     ],
     "y": "The number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
    },
    {
     "w": "$(2i)(5i) = 10i^2$",
     "r": "Multiply the numbers and then the two $i$'s."
    },
    {
     "w": "$= -10$",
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
     "k": "The answer must carry the sign of $i^2$, so it cannot be the $+10$ of $\\sqrt{100}$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Solving $\\sqrt{x + 6} = x$ by squaring gives $x = 3$ and $x = -2$. Which is correct?",
   "opts": [
    {
     "t": "Only $x = -2$",
     "fb": "$x = -2$ fails the check.",
     "ok": false,
     "y": "Picked the candidate that makes the two sides disagree."
    },
    {
     "t": "Only $x = 3$",
     "fb": "$x = -2$ gives $2$ on the left and $-2$ on the right.",
     "ok": true
    },
    {
     "t": "Both",
     "fb": "The check removes one.",
     "ok": false,
     "y": "Trusted squaring without going back to the start."
    },
    {
     "t": "Neither",
     "fb": "$x = 3$ works.",
     "ok": false,
     "y": "Rejected both, although one candidate does satisfy it."
    }
   ],
   "sol": [
    {
     "p": "Squaring can invent answers, so test each one in the first equation."
    },
    {
     "f": "[[plot -7 6 -4 6 | grid | fn sqrt(x+6) ; -6 6 | dash 1,0 | pt 3,3 se (3, 3) | open -2,-2]]",
     "c": "The graphs meet only at x = 3."
    },
    {
     "w": "$x = 3$: $\\; \\sqrt{3 + 6} = \\sqrt{9} = 3$",
     "r": "Both sides match, so keep it.",
     "rules": [
      [
       "Solution of an equation",
       "a value that makes both sides equal",
       "the value must make both sides equal"
      ]
     ],
     "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
    },
    {
     "w": "$x = -2$: $\\; \\sqrt{-2 + 6} = \\sqrt{4} = 2 \\ne -2$",
     "r": "The sides differ, so reject it.",
     "rules": [
      [
       "Squaring both sides",
       "$A = B$ leads to $A^2 = B^2$, but not the other way round",
       "$A = \\sqrt{x + 6}$, $B = x$"
      ]
     ],
     "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
    },
    {
     "k": "A square root is never negative, so no solution can be below $0$."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m8",
   "type": "mcq",
   "kind": "Definition",
   "stem": "Which is equal to $\\sqrt[3]{x}\\cdot x^{-1}$?",
   "opts": [
    {
     "t": "$x^{-2/3}$",
     "fb": "$\\tfrac13 - 1 = -\\tfrac23$.",
     "ok": true
    },
    {
     "t": "$x^{-1/9}$",
     "fb": "Exponents add when you multiply powers.",
     "ok": false,
     "y": "Multiplied exponents when the powers are multiplied."
    },
    {
     "t": "$x^{-1/3}$",
     "fb": "Add the exponents $\\tfrac13$ and $-1$.",
     "ok": false,
     "y": "Took one half of $\\tfrac23$ for the answer's sign and size."
    },
    {
     "t": "$x^{4/3}$",
     "fb": "The second exponent is negative.",
     "ok": false,
     "y": "Gave the second exponent the wrong sign."
    }
   ],
   "sol": [
    {
     "p": "Write the root as a power, so both factors are powers of $x$."
    },
    {
     "w": "$\\sqrt[3]{x} = x^{1/3}$",
     "r": "Change the root into a power.",
     "rules": [
      [
       "Rational exponent",
       "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
       "$m = 1$, $n = 3$"
      ]
     ],
     "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
    },
    {
     "w": "$x^{1/3} \\cdot x^{-1} = x^{1/3 - 1}$",
     "r": "Add the exponents.",
     "rules": [
      [
       "Product rule",
       "$a^m \\cdot a^n = a^{m+n}$",
       "the exponents are $\\tfrac13$ and $-1$"
      ]
     ],
     "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
    },
    {
     "w": "$= x^{1/3 - 3/3} = x^{-2/3}$",
     "r": "Use the denominator $3$."
    },
    {
     "k": "With $x = 8$ the product is $2 \\cdot \\tfrac18 = \\tfrac14$, which is $8^{-2/3}$."
    }
   ],
   "marks": 1,
   "pages": [
    14,
    15
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m9",
   "type": "mcq",
   "kind": "First step",
   "stem": "To solve $4^{x} = 8$, what should you write first?",
   "opts": [
    {
     "t": "$2^{2x} = 2^3$",
     "fb": "Both sides become powers of 2.",
     "ok": true
    },
    {
     "t": "$4x = 8$",
     "fb": "That treats an exponent as a multiplier.",
     "ok": false,
     "y": "Read $4^x$ as $4$ times $x$."
    },
    {
     "t": "$4^x = 4^2$",
     "fb": "$4^2$ is $16$, not $8$.",
     "ok": false,
     "y": "Replaced $8$ with a number that is not equal to it."
    },
    {
     "t": "$x = 2$",
     "fb": "$4^2 = 16$.",
     "ok": false,
     "y": "Solved for $x$ by dividing exponents as if they were factors."
    }
   ],
   "sol": [
    {
     "p": "Find one base that builds both numbers."
    },
    {
     "w": "$(2^2)^x = 2^3$",
     "r": "Write $4$ and $8$ with base $2$."
    },
    {
     "w": "$2^{2x} = 2^3$, so $2x = 3$",
     "r": "Multiply the exponents, then match them.",
     "rules": [
      [
       "Power of a power",
       "$(a^m)^n = a^{mn}$",
       "the exponents are $2$ and $x$"
      ],
      [
       "Matching exponents",
       "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
       "the base is $2$"
      ]
     ],
     "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
    },
    {
     "w": "$x = \\tfrac{3}{2}$",
     "r": "Divide both sides by $2$."
    },
    {
     "k": "Going back, $4^{3/2} = (\\sqrt{4})^3 = 8$."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m10",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Solving $\\dfrac{x^2}{x+2} = \\dfrac{4}{x+2}$ gives which solutions?",
   "opts": [
    {
     "t": "$x = -2$ only",
     "fb": "That value must be rejected.",
     "ok": false,
     "y": "Kept only the barred value and dropped the good one."
    },
    {
     "t": "$x = 4$",
     "fb": "$x^2 = 4$, not $x = 4$.",
     "ok": false,
     "y": "Stopped at the square of the unknown."
    },
    {
     "t": "$x = 2$ only",
     "fb": "$x = -2$ makes the denominator zero.",
     "ok": true
    },
    {
     "t": "$x = \\pm 2$",
     "fb": "One of these is not allowed.",
     "ok": false,
     "y": "Kept the value that divides by zero."
    }
   ],
   "sol": [
    {
     "p": "Note what $x$ may not be, then compare the numerators."
    },
    {
     "w": "$x \\ne -2$",
     "r": "Write the restriction first.",
     "rules": [
      [
       "Excluded values",
       "a denominator can never be $0$",
       "$x + 2$ cannot be zero"
      ]
     ],
     "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "w": "$x^2 = 4$, so $x = \\pm 2$",
     "r": "The denominators match, so the numerators must too.",
     "rules": [
      [
       "Square roots of a number",
       "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
       "the number is $4$"
      ]
     ],
     "y": "A negative number squared is positive, so both signs give back $a$."
    },
    {
     "w": "$x = 2$",
     "r": "Reject $-2$."
    },
    {
     "k": "At $x = 2$ each side of the equation equals $1$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m11",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which is equal to $\\dfrac{1}{\\sqrt{3} + \\sqrt{2}}$?",
   "opts": [
    {
     "t": "$\\sqrt{3} - \\sqrt{2}$",
     "fb": "Multiplying by the conjugate leaves $3 - 2 = 1$ below.",
     "ok": true
    },
    {
     "t": "$\\sqrt{3} + \\sqrt{2}$",
     "fb": "The sign changes in the conjugate.",
     "ok": false,
     "y": "Kept the same sign in the multiplier."
    },
    {
     "t": "$\\dfrac{\\sqrt{3} - \\sqrt{2}}{5}$",
     "fb": "The bottom is a difference of squares.",
     "ok": false,
     "y": "Added $3$ and $2$ instead of subtracting."
    },
    {
     "t": "$\\dfrac{1}{\\sqrt{5}}$",
     "fb": "Roots of different numbers do not add under one sign.",
     "ok": false,
     "y": "Added the numbers under the roots."
    }
   ],
   "sol": [
    {
     "p": "Two roots are added below, so multiply by their conjugate."
    },
    {
     "w": "$\\dfrac{\\sqrt{3} - \\sqrt{2}}{3 - 2}$",
     "r": "Multiply top and bottom by $\\sqrt{3} - \\sqrt{2}$.",
     "rules": [
      [
       "Rationalizing with a conjugate",
       "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
       "$p = \\sqrt{3}$, $q = \\sqrt{2}$"
      ]
     ],
     "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
    },
    {
     "k": "Both are about $0.318$."
    }
   ],
   "marks": 1,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m12",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "What are the solutions of $4^x - 10 \\cdot 2^x + 16 = 0$?",
   "opts": [
    {
     "t": "$x = 2$ and $x = 8$",
     "fb": "Those are values of $2^x$.",
     "ok": false,
     "y": "Stopped at the values of $u$."
    },
    {
     "t": "$x = 1$ and $x = 3$",
     "fb": "$2^x = 2$ and $2^x = 8$.",
     "ok": true
    },
    {
     "t": "$x = 3$ only",
     "fb": "Both values of $2^x$ are positive.",
     "ok": false,
     "y": "Lost one of the two solutions."
    },
    {
     "t": "$x = 1$ and $x = 4$",
     "fb": "Work out $2^4$.",
     "ok": false,
     "y": "Halved $8$ instead of writing it as a power of $2$."
    }
   ],
   "sol": [
    {
     "p": "$4^x$ is the square of $2^x$, so solve a quadratic for $2^x$ first."
    },
    {
     "w": "$u^2 - 10u + 16 = (u - 2)(u - 8) = 0$",
     "r": "Let $u = 2^x$ and factor.",
     "rules": [
      [
       "Quadratic in disguise",
       "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
       "$a = 2$, $p = 1$, $q = -10$, $r = 16$"
      ]
     ],
     "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
    },
    {
     "w": "$2^x = 2$ or $2^x = 8$, so $x = 1$ or $x = 3$",
     "r": "Go back to $x$.",
     "rules": [
      [
       "Matching exponents",
       "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
       "the base is $2$"
      ]
     ],
     "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
    },
    {
     "k": "The two values make the left side $4 - 20 + 16 = 0$ and $64 - 80 + 16 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    18
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-m13",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "Which is **not** a solution of $x^4 = 2401$?",
   "opts": [
    {
     "t": "$-7$",
     "fb": "An even power removes the sign.",
     "ok": false,
     "y": "Thought a negative number cannot be a solution."
    },
    {
     "t": "$7i$",
     "fb": "Work out $(7i)^2$, then square it.",
     "ok": false,
     "y": "Thought the solutions must be real."
    },
    {
     "t": "$49i$",
     "fb": "$(49i)^2$ is $-2401$, and squaring again is far too large.",
     "ok": true
    },
    {
     "t": "$-7i$",
     "fb": "Square it twice.",
     "ok": false,
     "y": "Kept only one of the two complex solutions."
    }
   ],
   "sol": [
    {
     "p": "Find all four solutions, then see which option is missing from the list."
    },
    {
     "w": "$(x^2 - 49)(x^2 + 49) = 0$",
     "r": "Move $2401$ across and factor.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = x^2$, $b = 49$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$x = \\pm 7$ or $x = \\pm 7i$",
     "r": "Take both square roots each time.",
     "rules": [
      [
       "Roots of a negative number",
       "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
       "$k = 49$"
      ]
     ],
     "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
    },
    {
     "k": "$7^4 = 49^2 = 2401$, and $i^4 = 1$, so $7i$ works too."
    }
   ],
   "marks": 1,
   "pages": [
    19
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "Combine polynomials",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $(5x^3 - x^2 + 2) - (2x^3 + 4x^2 - 3x)$.",
     "sol": [
      {
       "p": "Subtracting a bracket changes the sign of everything inside it."
      },
      {
       "w": "$5x^3 - x^2 + 2 - 2x^3 - 4x^2 + 3x$",
       "r": "Flip each sign in the second bracket.",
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
       "w": "$(5x^3 - 2x^3) + (-x^2 - 4x^2) + 3x + 2$",
       "r": "Group terms with the same power.",
       "m": "A1"
      },
      {
       "w": "$3x^3 - 5x^2 + 3x + 2$",
       "r": "Combine each group.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "the powers $x^3$ and $x^2$ are kept"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Setting $x = 1$, the question gives $6 - 3 = 3$, and so does the answer."
      }
     ],
     "ans": "$3x^3 - 5x^2 + 3x + 2$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Expand",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Expand and simplify $(x - 2)(x^2 + 2x + 4)$.",
     "sol": [
      {
       "p": "Every term of the first bracket must meet every term of the second."
      },
      {
       "f": "[[area x² 2x 4 | x −2 | x³ 2x² 4x ; −2x² −4x −8]]",
       "c": "The middle parts cancel in pairs."
      },
      {
       "w": "$x(x^2 + 2x + 4) - 2(x^2 + 2x + 4)$",
       "r": "Split the first bracket.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the multipliers are $x$ and $-2$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^3 + 2x^2 + 4x - 2x^2 - 4x - 8$",
       "r": "Write all six products.",
       "m": "A1"
      },
      {
       "w": "$x^3 - 8$",
       "r": "Combine. Two pairs cancel.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$2x^2 - 2x^2 = 0$ and $4x - 4x = 0$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "This is a difference of cubes, so it must be zero at $x = 2$, and $8 - 8 = 0$."
      }
     ],
     "ans": "$x^3 - 8$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Solve with a common factor",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $3x^2 = 24x$.",
     "sol": [
      {
       "p": "Keep every solution: bring everything to one side and factor, rather than divide by $x$."
      },
      {
       "w": "$3x^2 - 24x = 0$",
       "r": "Make one side zero.",
       "m": "M1"
      },
      {
       "w": "$3x(x - 8) = 0$",
       "r": "Take out the greatest common factor.",
       "m": "A1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "it is $3x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x = 0$ or $x = 8$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $3x$ and $x - 8$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "n": "Dividing both sides by $x$ loses the solution $x = 0$."
      },
      {
       "f": "[[plot -3 10 -30 230 | fn 3x^2 | dash 24,0 | pt 0,0 s x = 0 | pt 8,192 w x = 8]]",
       "c": ""
      },
      {
       "k": "Substituting $8$ makes each side $192$. Substituting $0$ makes each side vanish."
      }
     ],
     "ans": "$x = 0$ or $x = 8$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Solve by factoring",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $x^2 - 2x - 35 = 0$.",
     "sol": [
      {
       "p": "The middle and end numbers tell you which pair to look for."
      },
      {
       "h": "Method 1: Factor"
      },
      {
       "w": "Product $-35$ and sum $-2$: $\\; -7$ and $5$",
       "r": "Find the pair.",
       "m": "M1"
      },
      {
       "w": "$(x - 7)(x + 5) = 0$",
       "r": "Write one number in each bracket.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -7$, $q = 5$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 7$ or $x = -5$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "one of the two brackets is zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "h": "Method 2: Complete the square"
      },
      {
       "w": "$x^2 - 2x + 1 = 35 + 1$",
       "r": "Move $35$ across and add $1$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-2$ is $-1$, and its square is $1$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x - 1)^2 = 36$",
       "r": "Write the left side as a square.",
       "m": "A1",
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
       "w": "$x - 1 = \\pm 6$, so $x = 7$ or $x = -5$",
       "r": "Take both roots, then add $1$.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the number is $36$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "f": "[[plot -8 10 -40 25 | fn x^2-2x-35 | pt -5,0 sw (−5, 0) | pt 7,0 se (7, 0)]]",
       "c": ""
      },
      {
       "k": "The roots add to $2$ and multiply to $-35$, matching the coefficients."
      }
     ],
     "ans": "$x = 7$ or $x = -5$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Split the middle term",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $3x^2 + 10x - 8 = 0$.",
     "sol": [
      {
       "p": "With a coefficient on $x^2$, split the middle term, or use the formula."
      },
      {
       "h": "Method 1: Split the middle term"
      },
      {
       "w": "$3 \\times (-8) = -24$ with sum $10$: $\\; 12$ and $-2$",
       "r": "Find the pair.",
       "m": "M1"
      },
      {
       "w": "$3x^2 + 12x - 2x - 8 = 3x(x + 4) - 2(x + 4) = 0$",
       "r": "Split $10x$, then factor each pair.",
       "m": "A1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$ac = -24$, $p = 12$, $q = -2$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$(x + 4)(3x - 2) = 0$",
       "r": "Take out the shared bracket.",
       "m": "A1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "the shared bracket is $x + 4$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$x = -4$ or $x = \\tfrac{2}{3}$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "either $x + 4$ or $3x - 2$ is zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "h": "Method 2: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{-10 \\pm \\sqrt{10^2 - 4(3)(-8)}}{2(3)}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 3$, $b = 10$, $c = -8$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{-10 \\pm \\sqrt{196}}{6}$",
       "r": "Add $100$ and $96$.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{-10 \\pm 14}{6}$",
       "r": "Take the root.",
       "m": "A1"
      },
      {
       "w": "$x = \\tfrac{4}{6} = \\tfrac{2}{3}$ or $x = \\tfrac{-24}{6} = -4$",
       "r": "Use each sign in turn.",
       "m": "A1"
      },
      {
       "f": "[[plot -6 3 -18 12 | fn 3x^2+10x-8 | pt -4,0 sw (−4, 0) | pt 0.667,0 se 2/3]]",
       "c": ""
      },
      {
       "k": "Both routes give the same pair, and their product is $-\\tfrac83$, as $c \\div a$ should be."
      }
     ],
     "ans": "$x = -4$ or $x = \\tfrac{2}{3}$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f6",
   "type": "frq",
   "level": "Basic",
   "title": "Square patterns",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $81 - 4x^2$.",
     "sol": [
      {
       "p": "Two squares with a minus between them split into a sum and a difference."
      },
      {
       "w": "$81 - 4x^2 = 9^2 - (2x)^2$",
       "r": "Write both terms as squares.",
       "m": "M1"
      },
      {
       "w": "$(9 - 2x)(9 + 2x)$",
       "r": "Apply the pattern.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 9$, $b = 2x$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Multiplying out gives $81 + 18x - 18x - 4x^2$, and the middle pair vanishes."
      }
     ],
     "ans": "$(9 - 2x)(9 + 2x)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Factor $x^2 - 18x + 81$.",
     "sol": [
      {
       "p": "Test whether the ends are squares and the middle is twice their product."
      },
      {
       "w": "$81 = 9^2$ and $2(x)(9) = 18x$",
       "r": "The pattern fits.",
       "m": "M1"
      },
      {
       "w": "$(x - 9)^2$",
       "r": "Write it as one square.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 9$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "f": "[[area x −9 | x −9 | x² −9x ; −9x 81]]",
       "c": ""
      },
      {
       "k": "Trying $x = 10$ gives $100 - 180 + 81 = 1$, which is $1^2$."
      }
     ],
     "ans": "$(x - 9)^2$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Factor completely",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Factor $4x^3 - 4x^2 - 24x$ completely.",
     "sol": [
      {
       "p": "Take out what all terms share before looking at the trinomial."
      },
      {
       "w": "$4x(x^2 - x - 6)$",
       "r": "Remove the common factor.",
       "m": "M1A1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$4$ and $x$ divide every term"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "f": "[[area x 2 | x −3 | x² 2x ; −3x −6]]",
       "c": "The middle boxes add to $-x$."
      },
      {
       "w": "Product $-6$ and sum $-1$: $\\; -3$ and $2$",
       "r": "Find the pair for the trinomial.",
       "m": "M1"
      },
      {
       "w": "$4x(x - 3)(x + 2)$",
       "r": "Keep $4x$ in front.",
       "m": "A1",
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
       "k": "At $x = 1$, $4 \\cdot (-2) \\cdot 3 = -24$, the same as $4 - 4 - 24$."
      }
     ],
     "ans": "$4x(x - 3)(x + 2)$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Proportion",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\dfrac{x}{x + 3} = \\dfrac{4}{x}$.",
     "sol": [
      {
       "p": "One fraction on each side, so cross multiply, after noting the barred values."
      },
      {
       "w": "$x \\cdot x = 4(x + 3)$",
       "r": "Cross multiply, with $x \\ne -3$ and $x \\ne 0$.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "the fractions are $\\dfrac{x}{x + 3}$ and $\\dfrac4x$"
        ],
        [
         "Excluded values",
         "a denominator can never be $0$",
         "neither $x + 3$ nor $x$ may be zero"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels.\nDivision by $0$ has no value, because no number times $0$ gives back a number such as $5$."
      },
      {
       "w": "$x^2 - 4x - 12 = 0$",
       "r": "Expand and make one side zero.",
       "m": "A1"
      },
      {
       "w": "$(x - 6)(x + 2) = 0$",
       "r": "Factor the quadratic.",
       "m": "M1",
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
       "w": "$x = 6$ or $x = -2$",
       "r": "Neither value is barred.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "set each bracket equal to zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The first answer gives $\\tfrac23$ on each side, and the second gives $-2$ on each side."
      }
     ],
     "ans": "$x = 6$ or $x = -2$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Complete the square",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^2 + 10x + 7 = 0$ by completing the square.",
     "sol": [
      {
       "p": "Make the left side a perfect square, keeping the equation balanced."
      },
      {
       "f": "[[area x 5 | x 5 | x² 5x ; 5x 25]]",
       "c": "x² + 10x needs 25 more to be a complete square."
      },
      {
       "w": "$x^2 + 10x + 25 = -7 + 25$",
       "r": "Move $7$ across and add $25$ to both sides.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $10$ is $5$, and $5^2 = 25$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x + 5)^2 = 18$",
       "r": "Write the left side as a square.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 5$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x + 5 = \\pm\\sqrt{18} = \\pm 3\\sqrt{2}$",
       "r": "Take both roots and simplify.",
       "m": "M1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the number is $18$"
        ],
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$18 = 9 \\times 2$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$.\nRaise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "w": "$x = -5 \\pm 3\\sqrt{2}$",
       "r": "Subtract $5$.",
       "m": "A1"
      },
      {
       "k": "The two roots add to $-10$ and multiply to $25 - 18 = 7$."
      }
     ],
     "ans": "$x = -5 \\pm 3\\sqrt{2}$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Quadratic formula",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2x^2 + 3x - 1 = 0$.",
     "sol": [
      {
       "p": "No whole numbers factor this, so go straight to the formula."
      },
      {
       "w": "Use the quadratic formula on $2x^2 + 3x - 1 = 0$",
       "r": "No pair of whole numbers factors it.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "it solves any equation of this shape"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{-3 \\pm \\sqrt{3^2 - 4(2)(-1)}}{2(2)}$",
       "r": "Substitute $2$, $3$ and $-1$.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{-3 \\pm \\sqrt{9 + 8}}{4}$",
       "r": "Two negatives make $+8$.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{-3 \\pm \\sqrt{17}}{4}$",
       "r": "The root cannot be simplified.",
       "m": "A1"
      },
      {
       "f": "[[plot -4 2 -4 8 | fn 2x^2+3x-1 | pt -1.781,0 sw −1.78 | pt 0.281,0 se 0.281]]",
       "c": ""
      },
      {
       "k": "The roots add to $-\\tfrac32$, which equals $-b$ divided by $a$."
      }
     ],
     "ans": "$x = \\dfrac{-3 \\pm \\sqrt{17}}{4}$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "Complex arithmetic",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $(2 - 3i)(5 + i)$.",
     "sol": [
      {
       "p": "Multiply as with any two brackets, then use what $i^2$ means."
      },
      {
       "w": "$10 + 2i - 15i - 3i^2$",
       "r": "Write the four products.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of $2 - 3i$ multiplies $5 + i$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$10 - 13i - 3(-1)$",
       "r": "Collect the $i$ terms and replace $i^2$.",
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
       "w": "$13 - 13i$",
       "r": "Add the real parts.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$10 + 3 = 13$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Sizes multiply too: $13 \\cdot 26 = 338$, and $13^2 + 13^2 = 338$."
      }
     ],
     "ans": "$13 - 13i$"
    }
   ],
   "marks": 3,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Complex solutions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^2 - 2x + 10 = 0$.",
     "sol": [
      {
       "p": "A negative number will appear under the root, so expect a pair with $i$."
      },
      {
       "h": "Method 1: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{2 \\pm \\sqrt{(-2)^2 - 4(1)(10)}}{2(1)}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -2$, $c = 10$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{2 \\pm \\sqrt{-36}}{2}$",
       "r": "Work out $4 - 40$.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{2 \\pm 6i}{2}$",
       "r": "Rewrite the root.",
       "m": "A1",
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
       "w": "$x = 1 \\pm 3i$",
       "r": "Divide both terms by $2$.",
       "m": "A1",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "both $2$ and $6i$ sit over $2$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "h": "Method 2: Complete the square"
      },
      {
       "w": "$x^2 - 2x + 1 = -10 + 1$",
       "r": "Move $10$ across and add $1$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-2$ is $-1$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$(x - 1)^2 = -9$",
       "r": "Write the square.",
       "m": "A1",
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
       "w": "$x - 1 = \\pm 3i$",
       "r": "Take both roots.",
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
       "w": "$x = 1 \\pm 3i$",
       "r": "Add $1$ to both sides.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 5 -2 20 | fn x^2-2x+10 | pt 1,9 s (1, 9)]]",
       "c": "The graph does not meet the x-axis."
      },
      {
       "k": "The pair adds to $2$ and multiplies to $1 + 9 = 10$."
      }
     ],
     "ans": "$x = 1 \\pm 3i$"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f13",
   "type": "frq",
   "level": "Advanced",
   "title": "Root equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\sqrt{3x + 10} = x + 2$.",
     "sol": [
      {
       "p": "Square to remove the root, then let the first equation judge both answers."
      },
      {
       "w": "$3x + 10 = (x + 2)^2 = x^2 + 4x + 4$",
       "r": "Square both sides, keeping the middle term.",
       "m": "M1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = \\sqrt{3x + 10}$, $B = x + 2$"
        ],
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 2$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them.\nThe bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x^2 + x - 6 = 0$, so $(x + 3)(x - 2) = 0$",
       "r": "Make one side zero and factor.",
       "m": "A1",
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
       "w": "$x = 2$: $\\; \\sqrt{16} = 4$ and $2 + 2 = 4$",
       "r": "The sides match, so keep $2$.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "test in the equation with the root"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "w": "$x = -3$: $\\; \\sqrt{1} = 1$ but $-3 + 2 = -1$",
       "r": "The sides differ, so $-3$ is extraneous.",
       "m": "R1"
      },
      {
       "f": "[[plot -5 6 -5 7 | grid | fn sqrt(3x+10) ; -3.333 6 | dash 1,2 | pt 2,4 se (2, 4) | open -3,-1]]",
       "c": "The graphs meet only at x = 2."
      },
      {
       "k": "The right side must not be negative, so only values of $x$ from $-2$ upward could ever work."
      }
     ],
     "ans": "$x = 2$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Exponent rules",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Simplify $\\dfrac{(4a^{3}b^{-2})^2}{8a^{-1}b}$ with positive exponents.",
     "sol": [
      {
       "p": "Clear the bracket first, then handle numbers and each letter separately."
      },
      {
       "w": "$(4a^3b^{-2})^2 = 16a^6b^{-4}$",
       "r": "Square every factor on top.",
       "m": "M1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "each of $4$, $a^3$, $b^{-2}$ is squared"
        ],
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "the exponents are doubled"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\n$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$\\dfrac{16}{8} \\cdot a^{6 - (-1)} \\cdot b^{-4 - 1} = 2a^7b^{-5}$",
       "r": "Divide, subtracting exponents.",
       "m": "A1",
       "rules": [
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "once for $a$ and once for $b$"
        ]
       ],
       "y": "Dividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$\\dfrac{2a^7}{b^5}$",
       "r": "Move the negative power below.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "the base is $b$ and the exponent is $5$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "k": "With $a = b = 1$ the question is $\\tfrac{16}{8} = 2$, as the answer says."
      }
     ],
     "ans": "$\\dfrac{2a^7}{b^5}$"
    }
   ],
   "marks": 3,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "Rational exponents",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Evaluate $8^{4/3} - 9^{-1/2}$.",
     "sol": [
      {
       "p": "Work out each power on its own, then subtract."
      },
      {
       "w": "$8^{4/3} = (\\sqrt[3]{8})^4 = 2^4 = 16$",
       "r": "Root first, then power.",
       "m": "A1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$m = 4$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$9^{-1/2} = \\dfrac{1}{\\sqrt{9}} = \\dfrac{1}{3}$",
       "r": "Flip, then take the square root.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "the exponent is $\\tfrac12$ below the line"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$16 - \\dfrac{1}{3} = \\dfrac{48}{3} - \\dfrac{1}{3} = \\dfrac{47}{3}$",
       "r": "Subtract in thirds.",
       "m": "A1",
       "rules": [
        [
         "Adding fractions",
         "$\\dfrac{a}{c} \\pm \\dfrac{b}{c} = \\dfrac{a \\pm b}{c}$",
         "the denominator is $3$"
        ]
       ],
       "y": "The denominator names the size of the parts, so only the number of parts is added or taken away."
      },
      {
       "k": "The result should be a little below $16$, and $\\tfrac{47}{3}$ is about $15.7$."
      }
     ],
     "ans": "$\\dfrac{47}{3}$"
    }
   ],
   "marks": 3,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f16",
   "type": "frq",
   "level": "Advanced",
   "title": "Exponential equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $27^{x+1} = 9^{2x - 1}$.",
     "sol": [
      {
       "p": "Both numbers are powers of $3$, which turns the problem into a linear equation."
      },
      {
       "w": "$(3^3)^{x + 1} = (3^2)^{2x - 1}$",
       "r": "Rewrite with base $3$.",
       "m": "M1"
      },
      {
       "w": "$3^{3x + 3} = 3^{4x - 2}$",
       "r": "Multiply the exponents.",
       "m": "A1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "each inner exponent multiplies the whole bracket"
        ],
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$3(x + 1) = 3x + 3$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\n$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$3x + 3 = 4x - 2$",
       "r": "Match the exponents.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x = 5$",
       "r": "Collect $x$ on one side.",
       "m": "A1"
      },
      {
       "k": "Each side comes to $3^{18}$ when $x = 5$."
      }
     ],
     "ans": "$x = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f21",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the roots",
   "stem": "Write each with a rational denominator, in simplest form.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "$\\dfrac{15}{\\sqrt{5}}$",
     "sol": [
      {
       "p": "One root below is cleared by multiplying by itself."
      },
      {
       "w": "$\\dfrac{15\\sqrt{5}}{5}$",
       "r": "Multiply top and bottom by $\\sqrt{5}$.",
       "m": "M1",
       "rules": [
        [
         "Rationalizing a denominator",
         "$\\dfrac{a}{\\sqrt{b}} \\times \\dfrac{\\sqrt{b}}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}$",
         "$a = 15$, $b = 5$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays, and $\\sqrt{b} \\times \\sqrt{b} = b$ clears the root from the bottom."
      },
      {
       "w": "$3\\sqrt{5}$",
       "r": "Divide $15$ by $5$.",
       "m": "A1"
      },
      {
       "k": "Squaring both gives $45$."
      }
     ],
     "ans": "$3\\sqrt{5}$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "$\\dfrac{6}{\\sqrt{7} + 1}$",
     "sol": [
      {
       "p": "The bottom has two terms, so use its conjugate."
      },
      {
       "w": "$\\dfrac{6(\\sqrt{7} - 1)}{(\\sqrt{7} + 1)(\\sqrt{7} - 1)}$",
       "r": "Multiply by the conjugate.",
       "m": "M1",
       "rules": [
        [
         "Rationalizing with a conjugate",
         "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
         "$p = \\sqrt{7}$, $q = 1$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
      },
      {
       "w": "$\\dfrac{6(\\sqrt{7} - 1)}{6}$",
       "r": "Expand the bottom.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = \\sqrt{7}$, $b = 1$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$\\sqrt{7} - 1$",
       "r": "Cancel the $6$.",
       "m": "A1"
      },
      {
       "k": "Multiplying back, $(\\sqrt{7} - 1)(\\sqrt{7} + 1) = 6$."
      }
     ],
     "ans": "$\\sqrt{7} - 1$"
    }
   ],
   "marks": 5,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f22",
   "type": "frq",
   "level": "On-level",
   "title": "One value fails",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $9^x - 6 \\cdot 3^x - 27 = 0$.",
     "sol": [
      {
       "p": "See $9^x$ as the square of $3^x$, solve for the block, then ask which values are possible."
      },
      {
       "w": "$u^2 - 6u - 27 = 0$",
       "r": "Let $u = 3^x$.",
       "m": "M1",
       "rules": [
        [
         "Quadratic in disguise",
         "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
         "$a = 3$, $p = 1$, $q = -6$, $r = -27$"
        ]
       ],
       "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
      },
      {
       "w": "$(u - 9)(u + 3) = 0$, so $u = 9$ or $u = -3$",
       "r": "Factor and solve for $u$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$u - 9 = 0$ or $u + 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "Reject $u = -3$, because $3^x > 0$",
       "r": "Test the sign of each value.",
       "m": "R1",
       "rules": [
        [
         "Exponentials are positive",
         "$b^x > 0$ for every real $x$, when $b > 0$",
         "$b = 3$"
        ]
       ],
       "y": "Multiplying or dividing by a positive number never gives zero or a negative number."
      },
      {
       "w": "$3^x = 9 = 3^2$, so $x = 2$",
       "r": "Go back to $x$.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $3$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "The value fits the question, since $9^2 - 6 \\cdot 3^2 - 27 = 81 - 54 - 27 = 0$."
      }
     ],
     "ans": "$x = 2$"
    }
   ],
   "marks": 4,
   "pages": [
    18
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f23",
   "type": "frq",
   "level": "On-level",
   "title": "Four exact solutions",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2x^4 = 98$, giving all real and complex solutions in exact form.",
     "sol": [
      {
       "p": "Divide first. The number left is a perfect square, so the difference of squares pattern fits."
      },
      {
       "w": "$x^4 - 49 = 0$",
       "r": "Divide by $2$ and subtract $49$.",
       "m": "M1"
      },
      {
       "w": "$(x^2 - 7)(x^2 + 7) = 0$",
       "r": "Factor the difference of squares.",
       "m": "M1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = x^2$, $b = 7$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "w": "$x = \\pm\\sqrt{7}$",
       "r": "Solve $x^2 = 7$.",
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
       "w": "$x = \\pm i\\sqrt{7}$",
       "r": "Solve $x^2 = -7$.",
       "m": "A1",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 7$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "k": "$(\\sqrt{7})^4 = 49$, and $2 \\cdot 49 = 98$."
      }
     ],
     "ans": "$x = \\pm\\sqrt{7}$ or $x = \\pm i\\sqrt{7}$"
    }
   ],
   "marks": 4,
   "pages": [
    19
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "A garden path",
   "stem": "A rectangular garden is $8$ m by $6$ m. A path of width $x$ m goes all the way around it.\n\n[[geo auto 270 190 | poly 0,0 12,0 12,10 0,10 | part 2,2 10,2 10,8 2,8 | side 2,8 10,8 8 m | side 10,8 10,2 6 m | name 6,4.4 garden | seg 6,0 6,2 | tag 6,1 e x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the total area of the garden and path.",
     "sol": [
      {
       "p": "Picture the path adding its width twice to each side of the garden."
      },
      {
       "f": "[[geo auto 280 210 | poly 0,0 12,0 12,10 0,10 | part 2,2 10,2 10,8 2,8 | name 6,5 garden | dim 2,0 0,0 x | dim 10,0 2,0 8 | dim 12,0 10,0 x | dim 12,2 12,0 x | dim 12,8 12,2 6 | dim 12,10 12,8 x | seg 1,-1.943 1,-1.943 | seg 6,-1.943 6,-1.943 | seg 11,-1.943 11,-1.943 | seg 13.943,1 13.943,1 | seg 13.943,5 13.943,5 | seg 13.943,9 13.943,9]]",
       "c": "The path adds $x$ at both ends of each side."
      },
      {
       "w": "Length $8 + x + x$, width $6 + x + x$",
       "r": "The path is at both ends.",
       "m": "M1"
      },
      {
       "w": "$(8 + 2x)(6 + 2x)$",
       "r": "Multiply length by width.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 8 + 2x$, $w = 6 + 2x$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "With no path, $x = 0$, this gives the garden's $48$ square meters."
      }
     ],
     "ans": "$(8 + 2x)(6 + 2x)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The path alone has an area of $72$ m². Show that $x^2 + 7x - 18 = 0$.",
     "sol": [
      {
       "p": "The path is what remains when the garden is removed from the big rectangle."
      },
      {
       "w": "$(8 + 2x)(6 + 2x) - 8 \\times 6 = 72$",
       "r": "Subtract the garden.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "the garden is $8$ by $6$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$48 + 28x + 4x^2 - 48 = 72$, so $4x^2 + 28x - 72 = 0$",
       "r": "Expand and collect.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "four products come from the two brackets"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^2 + 7x - 18 = 0$",
       "r": "Divide every term by $4$.",
       "m": "AG"
      },
      {
       "k": "At $x = 2$ the big rectangle is $12 \\times 10 = 120$, which is $72$ more than $48$."
      }
     ],
     "ans": "$x^2 + 7x - 18 = 0$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the width of the path.",
     "sol": [
      {
       "p": "Factor, then keep only the answer that can be a width."
      },
      {
       "w": "$(x + 9)(x - 2) = 0$",
       "r": "Find numbers with product $-18$ and sum $7$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 9$, $q = -2$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 2$ m",
       "r": "A width cannot be $-9$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "one bracket must be zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Substituting, $4 + 14 - 18$ is zero."
      }
     ],
     "ans": "$2$ m"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the perimeter of the outer edge of the path.",
     "sol": [
      {
       "p": "Find the outer sides, then go once round them."
      },
      {
       "w": "Outer length $8 + 2(2) = 12$, outer width $6 + 2(2) = 10$",
       "r": "Put in $x = 2$.",
       "m": "M1"
      },
      {
       "w": "$2(12 + 10) = 44$ m",
       "r": "Add and double.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "$l = 12$, $w = 10$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "k": "The garden's $28$ m edge gains $8$ widths of path, $28 + 16 = 44$."
      }
     ],
     "ans": "$44$ m"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    4,
    10
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "A fountain",
   "stem": "Water from a fountain has height $h = -x^2 + 4x + 5$ meters at horizontal distance $x$ meters.\n\n[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | xl distance x (m) | yl height h (m) | noxt | noyt]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "At what distance does the water land?",
     "sol": [
      {
       "p": "Landing means height zero, so solve for where the curve meets the ground."
      },
      {
       "w": "$-(x^2 - 4x - 5) = -(x - 5)(x + 1) = 0$",
       "r": "Take out $-1$, then factor.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "the ground is $h = 0$"
        ],
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -5$, $q = 1$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis.\nMultiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 5$ m",
       "r": "A distance behind the fountain, $-1$, is rejected.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "either bracket may be zero"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | pt 5,0 ne (5, 0) | xl distance x (m) | yl height h (m)]]",
       "c": ""
      },
      {
       "k": "At $x = 5$ the height is $-25 + 20 + 5 = 0$."
      }
     ],
     "ans": "$5$ m"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Complete the square to find the greatest height.",
     "sol": [
      {
       "p": "Rewrite the height as a number minus a square, so the largest value can be read."
      },
      {
       "w": "$h = -(x^2 - 4x) + 5$",
       "r": "Take $-1$ out of the first two terms.",
       "m": "M1"
      },
      {
       "w": "$h = -(x^2 - 4x + 4 - 4) + 5 = -(x - 2)^2 + 9$",
       "r": "Add and subtract $4$ inside.",
       "m": "A1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-4$ is $-2$"
        ],
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "the vertex is $(2, 9)$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$.\n$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "w": "$9$ m",
       "r": "The square is never negative, so it can only lower $9$.",
       "m": "A1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "$(x - 2)^2 \\ge 0$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "n": "Check with $x = -\\tfrac{b}{2a} = 2$ and $h = -4 + 8 + 5 = 9$."
      },
      {
       "f": "[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | pt 2,9 n (2, 9) | xl distance x (m) | yl height h (m)]]",
       "c": ""
      },
      {
       "k": "Heights at $x = 1$ and $x = 3$ are both $8$, a little under the top."
      }
     ],
     "ans": "$9$ m"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "A sign is $8$ m high. At which distances is the water exactly at $8$ m?",
     "sol": [
      {
       "p": "Set the height equal to the height of the sign and solve."
      },
      {
       "h": "Method 1: Factor"
      },
      {
       "w": "$-x^2 + 4x + 5 = 8$, so $-x^2 + 4x - 3 = 0$",
       "r": "Make one side zero.",
       "m": "M1"
      },
      {
       "w": "$x^2 - 4x + 3 = 0$, so $(x - 1)(x - 3) = 0$",
       "r": "Change all signs, then factor.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -1$, $q = -3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 1$ m and $x = 3$ m",
       "r": "Both lie on the path of the water.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "there are two brackets"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "h": "Method 2: Use the completed square"
      },
      {
       "w": "$-(x - 2)^2 + 9 = 8$",
       "r": "Use the form found before.",
       "m": "M1"
      },
      {
       "w": "$(x - 2)^2 = 1$, so $x - 2 = \\pm 1$",
       "r": "Isolate the square and take both roots.",
       "m": "A1",
       "rules": [
        [
         "Square roots of a number",
         "$x^2 = a$ with $a > 0$ gives $x = \\pm\\sqrt{a}$",
         "the number is $1$"
        ]
       ],
       "y": "A negative number squared is positive, so both signs give back $a$."
      },
      {
       "w": "$x = 3$ m and $x = 1$ m",
       "r": "Add $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 6 0 11 | fn -x^2+4x+5 ; 0 5 | ha 8 | pt 1,8 nw 1 | pt 3,8 ne 3 | xl distance x (m) | yl height h (m)]]",
       "c": ""
      },
      {
       "k": "The two distances are equally far from the highest point at $2$."
      }
     ],
     "ans": "At $1$ m and $3$ m"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Can the water ever reach $10$ m? Explain using your answer to (b).",
     "sol": [
      {
       "p": "Compare the wanted height with the greatest height."
      },
      {
       "w": "The greatest height is $9$ m",
       "r": "Read it from the completed square.",
       "m": "M1",
       "rules": [
        [
         "Vertex of a parabola",
         "opens upward: the vertex is the lowest point; opens downward: the highest",
         "this one opens downward"
        ]
       ],
       "y": "A parabola turns only once, and it turns at its vertex."
      },
      {
       "w": "$10 > 9$, so the water cannot reach $10$ m",
       "r": "Solving for $10$ would need $(x - 2)^2 = -1$.",
       "m": "R1",
       "rules": [
        [
         "A square is never negative",
         "$u^2 \\ge 0$ for every real number $u$",
         "no real number squares to $-1$"
        ]
       ],
       "y": "A positive times a positive is positive, and so is a negative times a negative."
      },
      {
       "k": "The discriminant of $-x^2 + 4x - 5 = 0$ is $-4$, so there is no real distance."
      }
     ],
     "ans": "No"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    9,
    10
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f19",
   "type": "frq",
   "level": "Multistage",
   "title": "Real or not",
   "stem": "Consider $x^2 - 4x + k = 0$.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve it when $k = 3$.",
     "sol": [
      {
       "p": "With $3$ in place of $k$ the left side factors."
      },
      {
       "w": "$x^2 - 4x + 3 = 0$, so $(x - 1)(x - 3) = 0$",
       "r": "Find the pair.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -1$, $q = -3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 1$ or $x = 3$",
       "r": "Read each bracket.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "a product of zero needs a zero factor"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The answers add to $4$ and multiply to $3$."
      }
     ],
     "ans": "$x = 1$ or $x = 3$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve it when $k = 8$.",
     "sol": [
      {
       "p": "With $8$ for $k$ nothing factors, so use the formula."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4(1)(8)}}{2(1)}$",
       "r": "Substitute into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = 8$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{-16}}{2} = \\dfrac{4 \\pm 4i}{2}$",
       "r": "Rewrite the root of a negative number.",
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
       "w": "$x = 2 \\pm 2i$",
       "r": "Halve both terms.",
       "m": "A1",
       "rules": [
        [
         "Splitting a fraction",
         "$\\dfrac{p + q}{r} = \\dfrac pr + \\dfrac qr$",
         "both terms sit over $2$"
        ]
       ],
       "y": "Dividing a sum by a number divides each part of the sum by it."
      },
      {
       "f": "[[plot -2 6 -2 14 | fn x^2-4x+8 | pt 2,4 s (2, 4)]]",
       "c": "With k = 8 the graph does not meet the x-axis."
      },
      {
       "k": "Since $(x - 2)^2 = -4$ is the same equation, $x - 2$ must be $\\pm 2i$."
      }
     ],
     "ans": "$x = 2 \\pm 2i$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "For which values of $k$ are the solutions not real?",
     "sol": [
      {
       "p": "Not real means the number under the root is negative."
      },
      {
       "w": "$(-4)^2 - 4(1)(k) < 0$",
       "r": "Write the discriminant condition.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $b = -4$, $c = k$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$16 < 4k$, so $k > 4$",
       "r": "Add $4k$, then divide by $4$.",
       "m": "A1",
       "rules": [
        [
         "Multiplying by a positive number",
         "if $a < b$ and $c > 0$, then $ac < bc$, and the same for dividing",
         "dividing by $4$ keeps the inequality"
        ]
       ],
       "y": "A positive factor stretches the number line without turning it, so the order stays."
      },
      {
       "f": "[[plot -2 6 -3 12 | fn x^2-4x+7 | fn x^2-4x+4 | fn x^2-4x+2]]",
       "c": "From top to bottom, k = 7, k = 4 and k = 2. The graph touches the x-axis when k = 4."
      },
      {
       "k": "The earlier cases fit: $k = 3$ gave real roots and $k = 8$ did not."
      }
     ],
     "ans": "$k > 4$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Solve $\\sqrt{x} = x - 6$.",
     "sol": [
      {
       "p": "Square, solve the quadratic, and keep only what satisfies the root equation."
      },
      {
       "w": "$x = (x - 6)^2 = x^2 - 12x + 36$",
       "r": "Square both sides, with the middle term.",
       "m": "M1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = \\sqrt{x}$, $B = x - 6$"
        ],
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 6$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them.\nThe bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x^2 - 13x + 36 = 0$, so $(x - 9)(x - 4) = 0$",
       "r": "Make one side zero and factor.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -9$, $q = -4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 9$: $\\; \\sqrt{9} = 3 = 9 - 6$. $\\quad x = 4$: $\\; \\sqrt{4} = 2$ but $4 - 6 = -2$",
       "r": "Keep $9$ and reject $4$.",
       "m": "A1",
       "rules": [
        [
         "Solution of an equation",
         "a value that makes both sides equal",
         "both sides must agree"
        ]
       ],
       "y": "Putting that value in turns the equation into a true statement, so substituting is the test."
      },
      {
       "f": "[[plot -1 13 -7 7 | grid | fn sqrt(x) | dash 1,-6 | pt 9,3 se (9, 3) | open 4,-2]]",
       "c": "The other answer, x = 4, is extraneous."
      },
      {
       "k": "The right side is negative below $6$, so $4$ could never have worked."
      }
     ],
     "ans": "$x = 9$"
    }
   ],
   "marks": 10,
   "pages": [
    11,
    12,
    13
   ],
   "calc": false
  },
  {
   "id": "u2-a-s-f20",
   "type": "frq",
   "level": "Multistage",
   "title": "A growing colony",
   "stem": "A colony of bacteria has $N = 50 \\cdot 2^{t/3}$ cells after $t$ hours.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How many cells are there after $12$ hours?",
     "sol": [
      {
       "p": "Put the time into the model and finish the power first."
      },
      {
       "w": "$N = 50 \\cdot 2^{12/3} = 50 \\cdot 2^4$",
       "r": "Substitute $t = 12$.",
       "m": "M1",
       "rules": [
        [
         "Substitution",
         "if two expressions are equal, one can replace the other",
         "the time $12$ replaces $t$"
        ]
       ],
       "y": "Equal things have the same value, so swapping them changes nothing."
      },
      {
       "w": "$= 50 \\cdot 16 = 800$",
       "r": "Multiply.",
       "m": "A1",
       "rules": [
        [
         "Order of operations",
         "brackets, then powers and roots, then $\\times$ and $\\div$ from left to right, then $+$ and $-$ from left to right",
         "powers come before multiplication"
        ]
       ],
       "y": "Everyone has to read one expression the same way. Multiplying counts repeated adding, and a power counts repeated multiplying, so the stronger one is done first."
      },
      {
       "k": "Twelve hours hold four doublings: $100$, $200$, $400$, $800$."
      }
     ],
     "ans": "$800$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "When are there $1600$ cells?",
     "sol": [
      {
       "p": "Isolate the power, then write the other side with the same base."
      },
      {
       "w": "$50 \\cdot 2^{t/3} = 1600$, so $2^{t/3} = 32$",
       "r": "Divide by $50$.",
       "m": "M1"
      },
      {
       "w": "$2^{t/3} = 2^5$",
       "r": "Write $32$ with base $2$.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{t}{3} = 5$, so $t = 15$ hours",
       "r": "Match the exponents and multiply by $3$.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "f": "[[plot 0 18 0 2000 | fn 50*2^(x/3) | ha 1600 | pt 12,800 se (12, 800) | pt 15,1600 nw (15, 1600) | xl time t (h) | yl cells]]",
       "c": ""
      },
      {
       "k": "One more doubling after $800$ cells at $12$ hours gives $1600$ at $15$."
      }
     ],
     "ans": "After $15$ hours"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write $2^{t/3}$ with a cube root.",
     "sol": [
      {
       "p": "The bottom of a fraction exponent names the root."
      },
      {
       "w": "$a^{m/n} = \\sqrt[n]{a^m}$ with $a = 2$, $m = t$ and $n = 3$",
       "r": "Match the three parts.",
       "m": "M1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "the root index is $3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$2^{t/3} = \\sqrt[3]{2^t}$",
       "r": "Substitute. $(\\sqrt[3]{2})^t$ is also correct.",
       "m": "A1"
      },
      {
       "k": "Trying six hours, the power and the cube root each come to four."
      }
     ],
     "ans": "$\\sqrt[3]{2^t}$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A second colony has $M = 200 \\cdot 2^{t/6}$ cells. When are the two equal?",
     "sol": [
      {
       "p": "Set the two models equal and get a single base on each side."
      },
      {
       "w": "$50 \\cdot 2^{t/3} = 200 \\cdot 2^{t/6}$",
       "r": "Equal numbers of cells.",
       "m": "M1"
      },
      {
       "w": "$2^{t/3} = 4 \\cdot 2^{t/6} = 2^{2 + t/6}$",
       "r": "Divide by $50$ and write $4$ as a power.",
       "m": "A1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "the exponents $2$ and $\\tfrac{t}{6}$ add"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$\\dfrac{t}{3} = 2 + \\dfrac{t}{6}$, so $2t = 12 + t$ and $t = 12$ hours",
       "r": "Match exponents, then clear the fractions.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "both sides have base $2$"
        ],
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "multiply every term by $6$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents.\nEach denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "f": "[[plot 0 16 0 1400 | fn 50*2^(x/3) | fd 200*2^(x/6) | pt 12,800 nw (12, 800) | xl time t (h) | yl cells]]",
       "c": ""
      },
      {
       "k": "At $12$ hours the first colony has $800$ cells and the second has $200 \\cdot 4$."
      }
     ],
     "ans": "After $12$ hours"
    }
   ],
   "marks": 10,
   "pages": [
    14,
    15,
    16
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "u2-b-s-m1",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is equal to $(3x - 2)(3x + 2) - 9x^2$?",
   "opts": [
    {
     "t": "$-4$",
     "fb": "The terms with $x^2$ cancel.",
     "ok": true
    },
    {
     "t": "$4$",
     "fb": "What is $-2 \\times 2$?",
     "ok": false,
     "y": "Lost the minus sign in the product $-2 \\times 2$."
    },
    {
     "t": "$-12x - 4$",
     "fb": "Add the two middle terms, $6x$ and $-6x$.",
     "ok": false,
     "y": "Treated the product as the square $(3x - 2)^2$, or did not cancel the middle terms."
    },
    {
     "t": "$-6x^2 - 4$",
     "fb": "What is $3x \\times 3x$?",
     "ok": false,
     "y": "Wrote $3x \\times 3x = 3x^2$. The $3$ is multiplied too."
    }
   ],
   "sol": [
    {
     "p": "The two brackets differ only in one sign. That is a special product, with no middle term."
    },
    {
     "w": "$(3x - 2)(3x + 2) = 9x^2 - 4$",
     "r": "Square both terms and subtract.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = 3x$, $b = 2$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$9x^2 - 4 - 9x^2 = -4$",
     "r": "Subtract $9x^2$.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$9x^2 - 9x^2 = 0$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "Choose any value, such as $x = 1$. Then $1 \\times 5 - 9$ is $-4$, with no $x$ left in the answer."
    }
   ],
   "marks": 1,
   "pages": [
    1,
    2
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m2",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The parabola is the graph of one of these equations. Which one?\n\n[[plot -4 7 -14 6 | noyt | fn (x+2)(x-5) | @ -2,0 5,0]]",
   "opts": [
    {
     "t": "$y = (x - 2)(x + 5)$",
     "fb": "Where is $x - 2$ equal to $0$?",
     "ok": false,
     "y": "Copied the signs of the intercepts into the factors. This graph crosses at $2$ and $-5$."
    },
    {
     "t": "$y = (x + 2)(x - 5)$",
     "fb": "The product is $0$ at $x = -2$ and at $x = 5$.",
     "ok": true
    },
    {
     "t": "$y = x(x - 5)$",
     "fb": "Where does this graph cross the axis?",
     "ok": false,
     "y": "This graph crosses at $0$ and $5$."
    },
    {
     "t": "$y = (x + 2)(x + 5)$",
     "fb": "Which value of $x$ makes $x + 5$ equal to $0$?",
     "ok": false,
     "y": "Used the right factor for $-2$, but the wrong sign for $5$."
    }
   ],
   "sol": [
    {
     "p": "A product is $0$ when one factor is $0$. So each intercept belongs to one factor."
    },
    {
     "w": "$x = -2$ gives the factor $x + 2$, and $x = 5$ gives the factor $x - 5$",
     "r": "Move the number to the other side, so its sign changes.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "$x + 2 = 0$ or $x - 5 = 0$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "At $x = 0$ the right equation gives $2 \\times (-5) = -10$, and the graph is below the axis there."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m3",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is **not** a factor of $x^4 - 81$?",
   "opts": [
    {
     "t": "$x + 9$",
     "fb": "At $x = -9$ the expression is $6561 - 81$, not $0$.",
     "ok": true
    },
    {
     "t": "$x + 3$",
     "fb": "Factor $x^2 - 9$ once more.",
     "ok": false,
     "y": "Stopped after the first step and did not split $x^2 - 9$."
    },
    {
     "t": "$x - 3$",
     "fb": "What is $3^4 - 81$?",
     "ok": false,
     "y": "$x^2 - 9$ splits again, and $x - 3$ is one of its factors."
    },
    {
     "t": "$x^2 + 9$",
     "fb": "What is $(x^2 - 9)(x^2 + 9)$?",
     "ok": false,
     "y": "This factor cannot be split further, but it is still a factor."
    }
   ],
   "sol": [
    {
     "p": "Factor completely first. Then compare the list of factors with the options."
    },
    {
     "w": "$x^4 - 81 = (x^2 - 9)(x^2 + 9)$",
     "r": "Both terms are squares: $(x^2)^2$ and $9^2$.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = x^2$, $b = 9$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "w": "$= (x - 3)(x + 3)(x^2 + 9)$",
     "r": "Split $x^2 - 9$ again.",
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
     "k": "The number $9$ appears in $x^2 + 9$, but $x + 9$ is not on the list."
    }
   ],
   "marks": 1,
   "pages": [
    6,
    7
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m4",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "Which equation has the same solutions as $x^2 - 6x + 4 = 0$?",
   "opts": [
    {
     "t": "$(x - 3)^2 = 5$",
     "fb": "Add $9$ to both sides of $x^2 - 6x = -4$.",
     "ok": true
    },
    {
     "t": "$(x - 3)^2 = -4$",
     "fb": "What did you add to the left side?",
     "ok": false,
     "y": "Added $9$ only on the left side."
    },
    {
     "t": "$(x - 3)^2 = 13$",
     "fb": "Which sign does the $4$ have after it moves?",
     "ok": false,
     "y": "Added $9$ to $4$ instead of $-4$."
    },
    {
     "t": "$(x - 6)^2 = 32$",
     "fb": "Which number is half of $6$?",
     "ok": false,
     "y": "Used the whole coefficient $6$ instead of half of it."
    }
   ],
   "sol": [
    {
     "p": "The options are written as squares. Build a square on the left side and keep the equation balanced."
    },
    {
     "w": "$x^2 - 6x = -4$",
     "r": "Subtract $4$ from both sides."
    },
    {
     "f": "[[area x −3 | x −3 | x² −3x ; −3x 9]]",
     "c": "Share $-6x$ between two boxes. The missing corner is $9$."
    },
    {
     "w": "$x^2 - 6x + 9 = 5$, so $(x - 3)^2 = 5$",
     "r": "Add $9$ to both sides.",
     "rules": [
      [
       "Completing the square",
       "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
       "half of $-6$ is $-3$, and $(-3)^2 = 9$"
      ]
     ],
     "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
    },
    {
     "k": "Expand the answer: $x^2 - 6x + 9 = 5$ gives $x^2 - 6x + 4 = 0$ again."
    }
   ],
   "marks": 1,
   "pages": [
    9,
    10
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m5",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "The graph of $y = x^2 - 2x + 4$ is shown. What are the solutions of $x^2 - 2x + 4 = 0$ like?\n\n[[plot -3 5 -2 10 | fn x^2-2x+4]]",
   "opts": [
    {
     "t": "One real solution",
     "fb": "Does the graph touch the $x$-axis?",
     "ok": false,
     "y": "The graph has one lowest point, but it is above the axis."
    },
    {
     "t": "Two real solutions",
     "fb": "How many times does the graph cross the $x$-axis?",
     "ok": false,
     "y": "Counted a squared term as two crossings. This graph has none."
    },
    {
     "t": "Two complex conjugates",
     "fb": "The graph never meets the $x$-axis, so the discriminant is negative.",
     "ok": true
    },
    {
     "t": "There are no solutions of any kind",
     "fb": "Is $\\sqrt{-12}$ a number in this unit?",
     "ok": false,
     "y": "There are no **real** solutions, but there are two complex ones."
    }
   ],
   "sol": [
    {
     "p": "Real solutions are the places where the graph meets the $x$-axis. Look first, then confirm with the discriminant."
    },
    {
     "w": "The graph stays above the $x$-axis, so there are no real solutions",
     "r": "Its lowest point is $(1, 3)$."
    },
    {
     "w": "$(-2)^2 - 4(1)(4) = -12$",
     "r": "This is the discriminant. It is negative, so the solutions contain $i$.",
     "rules": [
      [
       "Discriminant test",
       "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
       "$a = 1$, $b = -2$, $c = 4$"
      ]
     ],
     "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
    },
    {
     "k": "The formula gives $\\dfrac{2 \\pm \\sqrt{-12}}{2} = 1 \\pm \\sqrt3\\,i$, a conjugate pair."
    }
   ],
   "marks": 1,
   "pages": [
    10,
    12
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m6",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is $\\sqrt{-9} + \\sqrt{-16}$?",
   "opts": [
    {
     "t": "$-12$",
     "fb": "Is this a sum or a product?",
     "ok": false,
     "y": "Multiplied: $3i \\times 4i = 12i^2$."
    },
    {
     "t": "$-7$",
     "fb": "What is $\\sqrt{-9}$ in terms of $i$?",
     "ok": false,
     "y": "Took the minus sign out of the root. $\\sqrt{-9}$ is $3i$, not $-3$."
    },
    {
     "t": "$7i$",
     "fb": "$3i + 4i = 7i$.",
     "ok": true
    },
    {
     "t": "$5i$",
     "fb": "Can you add the numbers under two roots?",
     "ok": false,
     "y": "Added first and used $\\sqrt{-25}$. Roots cannot be added like that."
    }
   ],
   "sol": [
    {
     "p": "Write each root with $i$ before doing anything else. Then the terms can be combined."
    },
    {
     "w": "$\\sqrt{-9} = 3i$ and $\\sqrt{-16} = 4i$",
     "r": "Take out $\\sqrt{-1} = i$ from each root.",
     "rules": [
      [
       "Roots of a negative number",
       "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
       "$k = 9$ and $k = 16$"
      ]
     ],
     "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
    },
    {
     "w": "$3i + 4i = 7i$",
     "r": "Add the like terms.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "both are multiples of $i$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "The square of $7i$ is $-49$, not $-25$, so the answer is different from $\\sqrt{-25}$."
    }
   ],
   "marks": 1,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m7",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "A student squares $\\sqrt{x + 5} = x - 1$ and gets $x = 4$ or $x = -1$. Why must $x = -1$ be rejected?",
   "opts": [
    {
     "t": "The left side is $2$ and the right side is $-2$",
     "fb": "A square root is never negative.",
     "ok": true
    },
    {
     "t": "It does not solve $x^2 - 3x - 4 = 0$",
     "fb": "Put $x = -1$ into this equation.",
     "ok": false,
     "y": "It does: $1 + 3 - 4 = 0$. The false answer appears when both sides are squared."
    },
    {
     "t": "The number under the root is negative",
     "fb": "What is $-1 + 5$?",
     "ok": false,
     "y": "The number under the root is $4$, which is fine."
    },
    {
     "t": "A solution of a root equation cannot be negative",
     "fb": "Must $x$ be positive, or must the root be?",
     "ok": false,
     "y": "Some root equations have negative solutions. Each answer must be tested."
    }
   ],
   "sol": [
    {
     "p": "Put $x = -1$ into the first equation, before the squaring. Work out each side on its own."
    },
    {
     "w": "Left: $\\sqrt{-1 + 5} = 2$. Right: $-1 - 1 = -2$",
     "r": "The two sides are opposites."
    },
    {
     "w": "$2 \\ne -2$, so $x = -1$ is extraneous",
     "r": "Squaring hides the difference, because $2^2 = (-2)^2$.",
     "rules": [
      [
       "Squaring both sides",
       "$A = B$ leads to $A^2 = B^2$, but not the other way round",
       "$A = 2$, $B = -2$"
      ]
     ],
     "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
    },
    {
     "f": "[[plot -6 9 -5 7 | grid | fn (x+5)^0.5 ; -5 9 | fd x-1 | pt 4,3 se (4, 3)]]",
     "c": "The two graphs meet only at $x = 4$. At $x = -1$ the line is below the axis."
    },
    {
     "k": "$x = 4$ gives $\\sqrt9 = 3$ and $4 - 1 = 3$, so it is a real solution."
    }
   ],
   "marks": 1,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m8",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "Which is **not** equal to $16^{3/4}$?",
   "opts": [
    {
     "t": "$2^3$",
     "fb": "What is $\\sqrt[4]{16}$?",
     "ok": false,
     "y": "This is correct, because $2^4 = 16$."
    },
    {
     "t": "$\\sqrt[4]{16^3}$",
     "fb": "Can the power be done before the root?",
     "ok": false,
     "y": "The order of the root and the power does not matter."
    },
    {
     "t": "$\\left(\\sqrt[4]{16}\\right)^3$",
     "fb": "What does the bottom of the exponent tell you to do?",
     "ok": false,
     "y": "This is the easiest way: the root first, then the power."
    },
    {
     "t": "$\\dfrac{16^3}{4}$",
     "fb": "The $4$ in the exponent is a root, not a division.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Find the value of $16^{3/4}$ first. Then work out the options and look for a different number."
    },
    {
     "w": "$16^{3/4} = \\left(\\sqrt[4]{16}\\right)^3 = 2^3 = 8$",
     "r": "The bottom of the exponent is the root, and the top is the power.",
     "rules": [
      [
       "Rational exponent",
       "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
       "$a = 16$, $m = 3$, $n = 4$"
      ]
     ],
     "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
    },
    {
     "w": "$\\dfrac{16^3}{4} = \\dfrac{4096}{4} = 1024$",
     "r": "This is not $8$."
    },
    {
     "k": "$\\sqrt[4]{4096} = 8$, because $8^4 = 4096$. So the third option is also $8$."
    }
   ],
   "marks": 1,
   "pages": [
    14,
    15
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m9",
   "type": "mcq",
   "kind": "Common mistake",
   "stem": "What is the solution of $9^x = \\dfrac{1}{3}$?",
   "opts": [
    {
     "t": "$x = -2$",
     "fb": "Is it $2x = -1$ or $x = -1 \\times 2$?",
     "ok": false,
     "y": "Multiplied by $2$ instead of dividing."
    },
    {
     "t": "$x = -\\tfrac12$",
     "fb": "$3^{2x} = 3^{-1}$, so $2x = -1$.",
     "ok": true
    },
    {
     "t": "$x = \\tfrac12$",
     "fb": "Is $9^{1/2}$ equal to $3$ or to $\\tfrac13$?",
     "ok": false,
     "y": "Forgot the minus sign. $9^{1/2} = 3$."
    },
    {
     "t": "$x = \\tfrac{1}{27}$",
     "fb": "Is $9^x$ a product or a power?",
     "ok": false,
     "y": "Divided $\\tfrac13$ by $9$, as if the equation were $9x = \\tfrac13$."
    }
   ],
   "sol": [
    {
     "p": "Both $9$ and $\\tfrac13$ are powers of the same small number. Rewrite both sides with it."
    },
    {
     "w": "$9^x = 3^{2x}$ and $\\dfrac13 = 3^{-1}$",
     "r": "Use the base $3$ on both sides.",
     "rules": [
      [
       "Power of a power",
       "$(a^m)^n = a^{mn}$",
       "$9 = 3^2$"
      ],
      [
       "Negative exponent",
       "$a^{-n} = \\dfrac{1}{a^n}$",
       "$a = 3$, $n = 1$"
      ]
     ],
     "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nEach step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
    },
    {
     "w": "$2x = -1$, so $x = -\\dfrac12$",
     "r": "Set the exponents equal and divide by $2$.",
     "rules": [
      [
       "Matching exponents",
       "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
       "base $3$"
      ]
     ],
     "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
    },
    {
     "k": "A power of $\\tfrac12$ is a square root, and the minus sign turns it over: the root of $9$ is $3$, which becomes $\\tfrac13$."
    }
   ],
   "marks": 1,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m10",
   "type": "mcq",
   "kind": "Conclusion",
   "stem": "What is the solution of $\\dfrac{x}{x - 3} = \\dfrac{3}{x - 3}$?",
   "opts": [
    {
     "t": "$x = 0$",
     "fb": "What are the two sides at $x = 0$?",
     "ok": false,
     "y": "At $x = 0$ the left side is $0$ and the right side is $-1$."
    },
    {
     "t": "There is no solution",
     "fb": "The only candidate, $x = 3$, makes both denominators $0$.",
     "ok": true
    },
    {
     "t": "$x = 3$",
     "fb": "Put $x = 3$ into a denominator.",
     "ok": false,
     "y": "Set the tops equal but did not test the answer."
    },
    {
     "t": "Every real number",
     "fb": "Are the two sides equal at $x = 6$?",
     "ok": false,
     "y": "At $x = 6$ the sides are $2$ and $1$."
    }
   ],
   "sol": [
    {
     "p": "Write down the value that is not allowed before you solve. Then solve and compare."
    },
    {
     "w": "$x \\ne 3$",
     "r": "The denominators would be $0$.",
     "rules": [
      [
       "Excluded values",
       "a denominator can never be $0$",
       "$x - 3 \\ne 0$"
      ]
     ],
     "y": "Division by $0$ has no value, because no number times $0$ gives back a number such as $5$."
    },
    {
     "w": "Equal bottoms need equal tops: $x = 3$",
     "r": "This is the value that is not allowed, so nothing is left."
    },
    {
     "k": "Subtracting gives $\\dfrac{x - 3}{x - 3} = 0$. But this fraction is $1$ whenever it exists."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m11",
   "type": "mcq",
   "kind": "First step",
   "stem": "For which fraction do you need a **conjugate** to rationalize the denominator?",
   "opts": [
    {
     "t": "$\\dfrac{\\sqrt{7}}{5}$",
     "fb": "Look at where the root is.",
     "ok": false,
     "y": "Rationalized a root that is in the numerator."
    },
    {
     "t": "$\\dfrac{5}{\\sqrt{7}}$",
     "fb": "Multiplying by the same root clears it.",
     "ok": false,
     "y": "Thought any root below needs a conjugate."
    },
    {
     "t": "$\\dfrac{5}{4\\sqrt{7}}$",
     "fb": "The $4$ multiplies the root, so this is one term.",
     "ok": false,
     "y": "Counted a product as two terms."
    },
    {
     "t": "$\\dfrac{5}{4 + \\sqrt{7}}$",
     "fb": "Its bottom has two terms, one of them a root.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A conjugate is needed only when the denominator adds or subtracts a root."
    },
    {
     "w": "Only $4 + \\sqrt{7}$ has two terms with a root",
     "r": "Count the terms below.",
     "rules": [
      [
       "Rationalizing with a conjugate",
       "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
       "$p = 4$, $q = \\sqrt{7}$"
      ]
     ],
     "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
    },
    {
     "k": "The product $(4 + \\sqrt{7})(4 - \\sqrt{7}) = 9$ has no root."
    }
   ],
   "marks": 1,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m12",
   "type": "mcq",
   "kind": "First step",
   "stem": "With $u = 5^x$, what does $25^x - 30 = 5^x$ become?",
   "opts": [
    {
     "t": "$5u - u - 30 = 0$",
     "fb": "$25^x$ is a square, not five times.",
     "ok": false,
     "y": "Replaced $25^x$ by $5 \\cdot 5^x$."
    },
    {
     "t": "$u^2 - 5u - 30 = 0$",
     "fb": "How many copies of $5^x$ are there?",
     "ok": false,
     "y": "Put the base in front of $u$."
    },
    {
     "t": "$u^2 - u - 30 = 0$",
     "fb": "$25^x = u^2$, and $5^x$ moves to the left.",
     "ok": true
    },
    {
     "t": "$u^2 + u - 30 = 0$",
     "fb": "Check the sign of the term that moves.",
     "ok": false,
     "y": "Added $5^x$ instead of subtracting it."
    }
   ],
   "sol": [
    {
     "p": "Replace each power by $u$ or $u^2$, then collect everything on one side."
    },
    {
     "w": "$25^x = (5^x)^2 = u^2$",
     "r": "Write the larger power as a square.",
     "rules": [
      [
       "Power of a power",
       "$(a^m)^n = a^{mn}$",
       "$(5^2)^x = (5^x)^2$"
      ]
     ],
     "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
    },
    {
     "w": "$u^2 - 30 = u$, so $u^2 - u - 30 = 0$",
     "r": "Subtract $u$ from both sides.",
     "rules": [
      [
       "Quadratic in disguise",
       "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
       "$a = 5$, $p = 1$, $q = -1$, $r = -30$"
      ]
     ],
     "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
    },
    {
     "k": "At $x = 0$ the two sides of the question differ by $1 - 30 - 1 = -30$, and so does the quadratic at $u = 1$."
    }
   ],
   "marks": 1,
   "pages": [
    18
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-m13",
   "type": "mcq",
   "kind": "Key idea",
   "stem": "The solutions of $x^4 = k$ are $\\pm 5\\sqrt{2}$ and $\\pm 5i\\sqrt{2}$. What is $k$?",
   "opts": [
    {
     "t": "$2500$",
     "fb": "$(5\\sqrt{2})^2 = 50$, and $50^2 = 2500$.",
     "ok": true
    },
    {
     "t": "$-2500$",
     "fb": "Raise a real solution to the fourth power.",
     "ok": false,
     "y": "Took the complex solutions to mean that $k$ is negative."
    },
    {
     "t": "$1250$",
     "fb": "The root is raised to the fourth power too.",
     "ok": false,
     "y": "Used $(\\sqrt{2})^4 = 2$ instead of $4$."
    },
    {
     "t": "$50$",
     "fb": "That is the square of a solution.",
     "ok": false,
     "y": "Squared once and stopped."
    }
   ],
   "sol": [
    {
     "p": "Any solution must fit the equation, so choose the easiest one and raise it to the fourth power."
    },
    {
     "w": "$(5\\sqrt{2})^4 = 5^4 \\cdot (\\sqrt{2})^4 = 625 \\cdot 4 = 2500$",
     "r": "Substitute a real solution.",
     "rules": [
      [
       "Power of a product",
       "$(ab)^n = a^n b^n$",
       "$a = 5$, $b = \\sqrt{2}$, $n = 4$"
      ]
     ],
     "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$."
    },
    {
     "k": "The complex pair agrees: $(5i\\sqrt{2})^2 = -50$, and $(-50)^2 = 2500$."
    }
   ],
   "marks": 1,
   "pages": [
    19
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f1",
   "type": "frq",
   "level": "On-level",
   "title": "The missing polynomial",
   "stem": "When $x^2 - 4x + 1$ is added to a polynomial, the sum is $3x^3 - 2x^2 + 5$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the polynomial.",
     "sol": [
      {
       "p": "The sum and one part are known. Subtract to find the other part, and keep a bracket around it."
      },
      {
       "w": "$(3x^3 - 2x^2 + 5) - (x^2 - 4x + 1)$",
       "r": "Subtract the known part from the sum.",
       "m": "M1"
      },
      {
       "w": "$3x^3 - 2x^2 + 5 - x^2 + 4x - 1$",
       "r": "Change every sign in the second bracket.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-1$ multiplies all three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$3x^3 - 3x^2 + 4x + 4$",
       "r": "Combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$-2x^2 - x^2$ and $5 - 1$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Add back: $x^2 - 3x^2 = -2x^2$, $-4x + 4x = 0$ and $1 + 4 = 5$."
      }
     ],
     "ans": "$3x^3 - 3x^2 + 4x + 4$"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Area of a triangle",
   "stem": "The base of a triangle is $(4x + 2)$ cm and its height is $(3x - 1)$ cm.\n\n[[geo auto 230 150 | poly 0,0 10,0 6.5,5 | dash 6.5,5 6.5,0 | rt 6.5,0 6.5,5 10,0 | side 10,0 0,0 4x + 2 | tag 6.5,2 w 3x − 1]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the area as a polynomial in standard form.",
     "sol": [
      {
       "p": "Use the half before you multiply. It goes into $4x + 2$ exactly and keeps the numbers small."
      },
      {
       "w": "$\\dfrac12(4x + 2)(3x - 1) = (2x + 1)(3x - 1)$",
       "r": "Take half of the base.",
       "m": "M1",
       "rules": [
        [
         "Area of a triangle",
         "$A = \\dfrac12 bh$",
         "$b = 4x + 2$, $h = 3x - 1$"
        ]
       ],
       "y": "A triangle is half of a rectangle with the same base and height."
      },
      {
       "f": "[[area 2x 1 | 3x −1 | 6x² 3x ; −2x −1]]",
       "c": "Half of the base is $2x + 1$. Each box is one product."
      },
      {
       "w": "$6x^2 - 2x + 3x - 1$",
       "r": "Multiply each term by each term.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2x$ and $1$ each multiply $3x - 1$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$6x^2 + x - 1$ cm²",
       "r": "Combine the like terms.",
       "m": "A1"
      },
      {
       "k": "For $x = 2$ the base is $10$ and the height is $5$, so the area is $25$. And $24 + 2 - 1 = 25$."
      }
     ],
     "ans": "$6x^2 + x - 1$ cm²"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Area equals perimeter",
   "stem": "The number of square centimeters in the area of a square is equal to the number of centimeters in its perimeter. Its side is $s$ cm.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write an equation and find $s$.",
     "sol": [
      {
       "p": "Write both quantities in terms of $s$. Do not divide by $s$: bring everything to one side and factor."
      },
      {
       "f": "[[geo auto 150 140 | poly 0,0 5,0 5,5 0,5 | side 5,0 0,0 s | side 5,5 5,0 s | side 0,5 5,5 s | side 0,0 0,5 s | name 2.5,2.5 s²]]",
       "c": "The area is $s^2$ and the four sides add to $4s$."
      },
      {
       "w": "$s^2 = 4s$, so $s^2 - 4s = 0$",
       "r": "The area is $s^2$ and the perimeter is $4s$.",
       "m": "M1",
       "rules": [
        [
         "Square",
         "$P = 4s$ and $A = s^2$",
         "area $s^2$, perimeter $4s$"
        ]
       ],
       "y": "A square has four equal sides, and its inside fills with $s$ rows of $s$ unit squares."
      },
      {
       "w": "$s(s - 4) = 0$, so $s = 0$ or $s = 4$",
       "r": "Take out the common factor $s$.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$s = 0$ or $s - 4 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$s = 4$",
       "r": "Reject $0$, because a side has a positive length.",
       "m": "A1"
      },
      {
       "k": "A square of side $4$ cm has the area $16$ cm² and the perimeter $16$ cm."
      }
     ],
     "ans": "$s = 4$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Two numbers",
   "stem": "One number is $5$ more than another number. Their product is $36$.",
   "hint": "unknown",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find all possible pairs of numbers.",
     "sol": [
      {
       "p": "Call the smaller number $n$. The product gives a quadratic, so expect two pairs."
      },
      {
       "w": "$n(n + 5) = 36$, so $n^2 + 5n - 36 = 0$",
       "r": "Let $n$ be the smaller number. Expand and subtract $36$.",
       "m": "M1"
      },
      {
       "w": "$(n + 9)(n - 4) = 0$, so $n = -9$ or $n = 4$",
       "r": "Find two numbers with the product $-36$ and the sum $5$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-36$, sum $5$"
        ],
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$n + 9 = 0$ or $n - 4 = 0$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end.\nTwo numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$4$ and $9$, or $-9$ and $-4$",
       "r": "Add $5$ to each value of $n$.",
       "m": "A1"
      },
      {
       "k": "$4 \\times 9 = 36$ and $(-9) \\times (-4) = 36$. In both pairs the difference is $5$."
      }
     ],
     "ans": "$4$ and $9$, or $-9$ and $-4$"
    }
   ],
   "marks": 3,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "A rectangle with a known area",
   "stem": "A rectangle has sides $(2x + 1)$ cm and $(x + 3)$ cm. Its area is $42$ cm².\n\n[[geo auto 210 140 | poly 0,0 8,0 8,5 0,5 | side 8,0 0,0 2x + 1 | side 8,5 8,0 x + 3 | name 4,2.5 42 cm²]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Write the area as a product, then bring it to the form $ax^2 + bx + c = 0$ so that it can be factored."
      },
      {
       "w": "$(2x + 1)(x + 3) = 42$",
       "r": "Multiply the sides.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 2x + 1$, $w = x + 3$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "f": "[[area 2x 1 | x 3 | 2x² x ; 6x 3]]",
       "c": "The four boxes add to $42$."
      },
      {
       "w": "$2x^2 + 7x - 39 = 0$",
       "r": "Expand to $2x^2 + 7x + 3$, then subtract $42$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2x$ and $1$ each multiply $x + 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$(2x + 13)(x - 3) = 0$",
       "r": "Split $7x$ into $13x - 6x$ and factor by grouping.",
       "m": "M1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "product $-78$, sum $7$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$x = 3$",
       "r": "Reject $x = -\\tfrac{13}{2}$, because the sides would be negative.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$2x + 13 = 0$ or $x - 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "For $x = 3$ the sides are $7$ cm and $6$ cm, and $7 \\times 6 = 42$."
      }
     ],
     "ans": "$x = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f6",
   "type": "frq",
   "level": "Basic",
   "title": "See the squares",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The area of a square is $9x^2 + 30x + 25$, where $x > 0$. Find the length of its side.",
     "sol": [
      {
       "p": "The area of a square is a side times itself. So look for a perfect square trinomial."
      },
      {
       "w": "$9x^2 = (3x)^2$, $25 = 5^2$ and $2(3x)(5) = 30x$",
       "r": "The first and last terms are squares, and the middle term fits.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3x$, $b = 5$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "f": "[[area 3x 5 | 3x 5 | 9x² 15x ; 15x 25]]",
       "c": "Both sides are the same, so this is a square."
      },
      {
       "w": "$(3x + 5)^2$, so the side is $3x + 5$",
       "r": "Take the square root of the area.",
       "m": "A1"
      },
      {
       "k": "For $x = 1$ the area is $64$ and the side is $8$."
      }
     ],
     "ans": "$3x + 5$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Factor $1 - 36x^2$.",
     "sol": [
      {
       "p": "There are only two terms, with a minus between them. Check whether both are squares."
      },
      {
       "w": "$1^2 - (6x)^2$",
       "r": "Write each term as a square.",
       "m": "M1"
      },
      {
       "w": "$(1 - 6x)(1 + 6x)$",
       "r": "Write one factor with minus and one with plus.",
       "m": "A1",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = 1$, $b = 6x$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $x = 1$ the factors are $-5$ and $7$. Their product, $-35$, is also $1 - 36$."
      }
     ],
     "ans": "$(1 - 6x)(1 + 6x)$"
    }
   ],
   "marks": 4,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "A cubic equation",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $3x^3 + 3x^2 = 18x$.",
     "sol": [
      {
       "p": "Bring every term to one side. Then every term has a common factor, and what is left is a quadratic."
      },
      {
       "w": "$3x^3 + 3x^2 - 18x = 0$",
       "r": "Subtract $18x$. Do not divide by $x$, because that loses a solution.",
       "m": "M1"
      },
      {
       "w": "$3x(x^2 + x - 6) = 0$",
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
       "w": "$3x(x + 3)(x - 2) = 0$",
       "r": "Find two numbers with the product $-6$ and the sum $1$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-6$, sum $1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 0$, $x = -3$ or $x = 2$",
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
       "f": "[[plot -5 4 -30 40 | grid | fn 3*x*(x+3)*(x-2) | pt -3,0 nw (−3, 0) | pt 0,0 ne (0, 0) | pt 2,0 se (2, 0)]]",
       "c": "The graph of $y = 3x^3 + 3x^2 - 18x$ crosses the $x$-axis three times."
      },
      {
       "k": "At $x = 2$ both sides are $36$. At $x = -3$ both are $-54$, and at $0$ both are $0$."
      }
     ],
     "ans": "$x = 0$, $x = -3$ or $x = 2$"
    }
   ],
   "marks": 4,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Similar rectangles",
   "stem": "The two rectangles are similar. The sides $3$ and $x$ of the small one match the sides $x$ and $x + 6$ of the large one. All lengths are in centimeters.\n\n[[geo auto 330 130 | poly 0,0 6,0 6,3 0,3 | poly 10,0 22,0 22,6 10,6 | side 6,0 0,0 x | side 0,3 0,0 3 | side 22,0 10,0 x + 6 | side 22,6 22,0 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find $x$.",
     "sol": [
      {
       "p": "Matching sides of similar shapes have equal ratios. The unknown is in both ratios, so a quadratic follows."
      },
      {
       "w": "$\\dfrac{3}{x} = \\dfrac{x}{x + 6}$",
       "r": "Write short side over long side for each rectangle.",
       "m": "M1",
       "rules": [
        [
         "Similar figures",
         "matching angles are equal, and matching sides have one common ratio",
         "$3$ matches $x$, and $x$ matches $x + 6$"
        ]
       ],
       "y": "One figure is an enlargement of the other, so the same scale factor works on every side."
      },
      {
       "w": "$x^2 = 3(x + 6)$",
       "r": "Cross multiply.",
       "m": "M1",
       "rules": [
        [
         "Cross multiplication",
         "if $\\dfrac ab = \\dfrac cd$, then $ad = bc$",
         "$\\tfrac{3}{x}$ and $\\tfrac{x}{x + 6}$"
        ]
       ],
       "y": "Multiply both sides by $bd$ and each denominator cancels."
      },
      {
       "w": "$x^2 - 3x - 18 = 0$, so $(x - 6)(x + 3) = 0$",
       "r": "Expand, bring every term to one side, and factor.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-18$, sum $-3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 6$",
       "r": "Reject $x = -3$, because a length is positive.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 6 = 0$ or $x + 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[geo auto 330 130 | poly 0,0 6,0 6,3 0,3 | poly 10,0 22,0 22,6 10,6 | side 6,0 0,0 6 | side 0,0 0,3 3 | side 22,0 10,0 12 | side 22,6 22,0 6]]",
       "c": "Check: every side of the large rectangle is $2$ times as long."
      },
      {
       "k": "The rectangles are $3$ by $6$ and $6$ by $12$. The large one is twice as large."
      }
     ],
     "ans": "$x = 6$"
    }
   ],
   "marks": 4,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Exact intercepts",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Find the exact $x$-intercepts of $y = 3x^2 - 12x - 9$ by completing the square.",
     "sol": [
      {
       "p": "At an $x$-intercept $y$ is $0$. The coefficient of $x^2$ is not $1$, so divide first, then build a square."
      },
      {
       "w": "$x^2 - 4x - 3 = 0$, so $x^2 - 4x = 3$",
       "r": "Set $y = 0$, divide every term by $3$, then add $3$.",
       "m": "M1",
       "rules": [
        [
         "Intercepts",
         "on the $x$-axis $y = 0$, and on the $y$-axis $x = 0$",
         "$y = 0$"
        ]
       ],
       "y": "Every point on an axis has no distance from that axis."
      },
      {
       "w": "$(x - 2)^2 = 7$",
       "r": "Add $4$ to both sides and write the left side as a square.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-4$ is $-2$, and $(-2)^2 = 4$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$x - 2 = \\pm\\sqrt{7}$",
       "r": "Take both square roots.",
       "m": "A1"
      },
      {
       "w": "$x = 2 \\pm \\sqrt{7}$",
       "r": "Add $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot -3 7 -25 20 | noyt | fn 3x^2-12x-9 | pt -0.646,0 ne −0.646 | pt 4.646,0 nw 4.65]]",
       "c": ""
      },
      {
       "k": "The two intercepts add to $4$, so their middle is $2$, the axis of symmetry. The graph shows the same."
      }
     ],
     "ans": "$x = 2 \\pm \\sqrt{7}$"
    }
   ],
   "marks": 4,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f10",
   "type": "frq",
   "level": "On-level",
   "title": "Clear the fractions, then use the formula",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $\\dfrac{x^2}{2} - \\dfrac{2x + 1}{3} = 1$. Give exact answers in simplest form.",
     "sol": [
      {
       "p": "The formula needs $0$ on one side, and it is easier without fractions. Clear them first."
      },
      {
       "w": "$3x^2 - 2(2x + 1) = 6$, so $3x^2 - 4x - 8 = 0$",
       "r": "Multiply every term by $6$, expand, and subtract $6$.",
       "m": "M1",
       "rules": [
        [
         "Least common denominator",
         "multiply every term by the smallest number that all the denominators divide into",
         "$2$ and $3$ both divide $6$"
        ]
       ],
       "y": "Each denominator divides into that number, so every fraction turns into a whole amount."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{(-4)^2 - 4(3)(-8)}}{2(3)}$",
       "r": "Put the numbers into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 3$, $b = -4$, $c = -8$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{112}}{6}$",
       "r": "Work out $16 + 96 = 112$.",
       "m": "A1"
      },
      {
       "w": "$x = \\dfrac{2 \\pm 2\\sqrt{7}}{3}$",
       "r": "Use $\\sqrt{112} = 4\\sqrt{7}$ and divide every term by $2$.",
       "m": "A1",
       "rules": [
        [
         "Product of roots",
         "$\\sqrt[n]{ab} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$",
         "$112 = 16 \\times 7$"
        ]
       ],
       "y": "Raise $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ to the power $n$ and you get $ab$, so it is the $n$th root of $ab$."
      },
      {
       "k": "The solutions are about $2.43$ and $-1.10$. For the first, $2.953 - 1.954$ is about $1$, as it should be."
      }
     ],
     "ans": "$x = \\dfrac{2 \\pm 2\\sqrt{7}}{3}$"
    }
   ],
   "marks": 4,
   "pages": [
    10
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f11",
   "type": "frq",
   "level": "On-level",
   "title": "A complex number in an expression",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the value of $z^2 - 8z$ when $z = 4 - i$.",
     "sol": [
      {
       "p": "Work out the two parts one at a time. Replace $i^2$ as soon as it appears."
      },
      {
       "w": "$z^2 = 16 - 8i + i^2 = 15 - 8i$",
       "r": "Square the bracket and use $i^2 = -1$.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 4$, $b = i$"
        ],
        [
         "Imaginary unit",
         "$i^2 = -1$, and $\\sqrt{-k} = i\\sqrt{k}$ for $k > 0$",
         "$i^2 = -1$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$.\nThe number $i$ is defined as a square root of $-1$, so $(i\\sqrt{k})^2 = i^2 k = -k$."
      },
      {
       "w": "$8z = 32 - 8i$",
       "r": "Multiply both terms by $8$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$8$ multiplies $4$ and $-i$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$15 - 8i - 32 + 8i = -17$",
       "r": "Subtract. The terms with $i$ cancel.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$-8i + 8i = 0$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Factor instead: $z(z - 8)$ is $(4 - i)(-4 - i)$. The terms with $i$ cancel, and $-16 + i^2$ is $-17$."
      }
     ],
     "ans": "$-17$"
    }
   ],
   "marks": 3,
   "pages": [
    11
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f12",
   "type": "frq",
   "level": "On-level",
   "title": "Do the graphs meet?",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^2 = 4x - 13$. What does your answer say about the graphs of $y = x^2$ and $y = 4x - 13$?",
     "sol": [
      {
       "p": "Bring the equation to standard form and solve it. The kind of solutions tells whether the graphs meet."
      },
      {
       "w": "$x^2 - 4x + 13 = 0$",
       "r": "Subtract $4x$ and add $13$.",
       "m": "M1"
      },
      {
       "w": "$x = \\dfrac{4 \\pm \\sqrt{16 - 52}}{2} = \\dfrac{4 \\pm 6i}{2}$",
       "r": "Use the formula, with $\\sqrt{-36} = 6i$.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -4$, $c = 13$"
        ],
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 36$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$.\nSquaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "w": "$x = 2 \\pm 3i$",
       "r": "Divide both terms by $2$.",
       "m": "A1"
      },
      {
       "w": "The solutions are not real, so the graphs never meet",
       "r": "A meeting point needs a real $x$.",
       "m": "R1",
       "rules": [
        [
         "Intersections",
         "$f(x) = g(x)$ where the two graphs meet; the solutions are the $x$-values",
         "$x^2 = 4x - 13$"
        ]
       ],
       "y": "At a meeting point both graphs have the same height for the same input."
      },
      {
       "f": "[[plot -4 7 -15 20 | fn x^2 | fn 4x-13]]",
       "c": ""
      },
      {
       "k": "The difference is $x^2 - 4x + 13 = (x - 2)^2 + 9$. So the parabola is always at least $9$ above the line."
      }
     ],
     "ans": "$x = 2 \\pm 3i$; the graphs never meet"
    }
   ],
   "marks": 4,
   "pages": [
    12
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f13",
   "type": "frq",
   "level": "Advanced",
   "title": "Isolate, square, test",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x = 1 + \\sqrt{x + 11}$.",
     "sol": [
      {
       "p": "If you square now, a root stays in the middle term. Get the root alone first."
      },
      {
       "w": "$x - 1 = \\sqrt{x + 11}$",
       "r": "Subtract $1$ from both sides.",
       "m": "M1"
      },
      {
       "w": "$x^2 - 2x + 1 = x + 11$",
       "r": "Square both sides. The left side has a middle term.",
       "m": "M1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = x - 1$, $B = \\sqrt{x + 11}$"
        ],
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 1$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them.\nThe bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x^2 - 3x - 10 = 0$, so $x = 5$ or $x = -2$",
       "r": "Collect the terms and factor: $(x - 5)(x + 2) = 0$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-10$, sum $-3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 5$ only",
       "r": "$x = -2$ gives $1 + \\sqrt9 = 4$, not $-2$, so reject it.",
       "m": "R1"
      },
      {
       "f": "[[plot -12 10 -4 8 | fn x | fn 1+sqrt(x+11) ; -11 10 | pt 5,5 se (5, 5)]]",
       "c": ""
      },
      {
       "k": "$x = 5$ gives $1 + \\sqrt{16} = 5$."
      }
     ],
     "ans": "$x = 5$"
    }
   ],
   "marks": 4,
   "pages": [
    13
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f14",
   "type": "frq",
   "level": "On-level",
   "title": "Find the exponents",
   "stem": "For all positive $x$ and $y$, $\\dfrac{(x^m y^2)^3}{x^4} = x^8 y^n$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find $m$ and $n$.",
     "sol": [
      {
       "p": "Simplify the left side with $m$ still in it. Then the exponents of $x$ must match, and so must those of $y$."
      },
      {
       "w": "$\\dfrac{x^{3m} y^6}{x^4} = x^{3m - 4} y^6$",
       "r": "Multiply the exponents in the bracket by $3$, then subtract $4$.",
       "m": "M1",
       "rules": [
        [
         "Power of a product",
         "$(ab)^n = a^n b^n$",
         "both factors are raised to the power $3$"
        ],
        [
         "Quotient rule",
         "$\\dfrac{a^m}{a^n} = a^{m-n}$",
         "exponents $3m$ and $4$"
        ]
       ],
       "y": "$(ab)^3 = ab \\cdot ab \\cdot ab$. Regroup the factors to get $a^3 b^3$.\nDividing cancels matching factors: $\\dfrac{5^3}{5^2} = \\dfrac{5 \\cdot 5 \\cdot 5}{5 \\cdot 5} = 5^{3-2}$. Fraction exponents follow the same rule."
      },
      {
       "w": "$3m - 4 = 8$, so $m = 4$",
       "r": "Compare the exponents of $x$.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "base $x$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$n = 6$",
       "r": "Compare the exponents of $y$.",
       "m": "A1"
      },
      {
       "k": "With $m = 4$: $(x^4y^2)^3 = x^{12}y^6$, and dividing by $x^4$ leaves $x^8y^6$."
      }
     ],
     "ans": "$m = 4$, $n = 6$"
    }
   ],
   "marks": 3,
   "pages": [
    14
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f15",
   "type": "frq",
   "level": "On-level",
   "title": "A product of powers",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Evaluate $27^{2/3} \\times 4^{-3/2}$ without a calculator.",
     "sol": [
      {
       "p": "Take each power on its own: the root first, then the power, and a minus sign means a reciprocal."
      },
      {
       "w": "$27^{2/3} = \\left(\\sqrt[3]{27}\\right)^2 = 9$",
       "r": "Take the cube root, then square.",
       "m": "A1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 27$, $m = 2$, $n = 3$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "w": "$4^{-3/2} = \\dfrac{1}{\\left(\\sqrt{4}\\right)^3} = \\dfrac18$",
       "r": "Take the reciprocal, the square root, then the cube.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 4$, $n = \\tfrac32$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$9 \\times \\dfrac18 = \\dfrac98$",
       "r": "Multiply. $9 \\times 1$ over $8$",
       "m": "A1"
      },
      {
       "k": "With prime bases: $27^{2/3} = 3^2$ and $4^{-3/2} = 2^{-3}$, so the product is $\\tfrac{3^2}{2^3}$."
      }
     ],
     "ans": "$\\dfrac{9}{8}$"
    }
   ],
   "marks": 3,
   "pages": [
    15
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f16",
   "type": "frq",
   "level": "Advanced",
   "title": "A quadratic in the exponent",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $8 \\cdot 4^x = 2^{x^2}$.",
     "sol": [
      {
       "p": "Every number here is a power of $2$. When both sides are single powers, the exponents give an equation."
      },
      {
       "w": "$2^3 \\cdot 2^{2x} = 2^{x^2}$",
       "r": "Write $8 = 2^3$ and $4 = 2^2$.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$(2^2)^x = 2^{2x}$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$."
      },
      {
       "w": "$2^{2x + 3} = 2^{x^2}$, so $2x + 3 = x^2$",
       "r": "Add the exponents, then set them equal.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$3 + 2x$"
        ],
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "base $2$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$x^2 - 2x - 3 = 0$, so $(x - 3)(x + 1) = 0$",
       "r": "Bring every term to one side and factor.",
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
       "w": "$x = 3$ or $x = -1$",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 3 = 0$ or $x + 1 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "For $x = 3$ both sides are $512$. For $x = -1$ both sides are $2$."
      }
     ],
     "ans": "$x = 3$ or $x = -1$"
    }
   ],
   "marks": 4,
   "pages": [
    16
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f21",
   "type": "frq",
   "level": "On-level",
   "title": "An equation with a root",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $(2 - \\sqrt{3})x = 5$. Write $x$ with no root in a denominator.",
     "sol": [
      {
       "p": "Dividing by the bracket puts a two-term expression below, which then has to be cleared."
      },
      {
       "w": "$x = \\dfrac{5}{2 - \\sqrt{3}}$",
       "r": "Divide both sides by the bracket.",
       "m": "M1"
      },
      {
       "w": "$\\dfrac{5(2 + \\sqrt{3})}{4 - 3}$",
       "r": "Multiply top and bottom by $2 + \\sqrt{3}$.",
       "m": "M1",
       "rules": [
        [
         "Rationalizing with a conjugate",
         "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
         "$p = 2$, $q = \\sqrt{3}$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
      },
      {
       "w": "$x = 10 + 5\\sqrt{3}$",
       "r": "Expand the bracket.",
       "m": "A1"
      },
      {
       "k": "Multiplying out, $(2 - \\sqrt{3})(10 + 5\\sqrt{3}) = 20 - 15 = 5$."
      }
     ],
     "ans": "$x = 10 + 5\\sqrt{3}$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Show that $\\dfrac{1}{2 - \\sqrt{3}} - \\sqrt{3} = 2$.",
     "sol": [
      {
       "p": "Rationalize the fraction first, so the roots can be combined."
      },
      {
       "w": "$\\dfrac{1}{2 - \\sqrt{3}} = 2 + \\sqrt{3}$",
       "r": "Multiply by the conjugate over itself.",
       "m": "M1",
       "rules": [
        [
         "Rationalizing with a conjugate",
         "multiply top and bottom by the conjugate: $(p + q)(p - q) = p^2 - q^2$",
         "$p = 2$, $q = \\sqrt{3}$"
        ]
       ],
       "y": "The new factor equals $1$, so the value stays. The two middle terms cancel, which leaves only the squares, and squaring removes a square root."
      },
      {
       "w": "$2 + \\sqrt{3} - \\sqrt{3} = 2$",
       "r": "Subtract $\\sqrt{3}$.",
       "m": "A1"
      },
      {
       "k": "As decimals, $\\dfrac{1}{0.268} - 1.732$ is about $2$."
      }
     ],
     "ans": "$2$, as required"
    }
   ],
   "marks": 5,
   "pages": [
    17
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f22",
   "type": "frq",
   "level": "On-level",
   "title": "A fraction for the block",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $2 \\cdot 4^x - 17 \\cdot 2^x + 8 = 0$.",
     "sol": [
      {
       "p": "This is a quadratic in $2^x$ whose first coefficient is $2$, so one value may be a fraction."
      },
      {
       "w": "$2u^2 - 17u + 8 = 0$",
       "r": "Let $u = 2^x$.",
       "m": "M1",
       "rules": [
        [
         "Quadratic in disguise",
         "$p\\,a^{2x} + q\\,a^x + r = 0$ becomes $pu^2 + qu + r = 0$ when $u = a^x$",
         "$a = 2$, $p = 2$, $q = -17$, $r = 8$"
        ]
       ],
       "y": "By the power of a power rule $a^{2x} = (a^x)^2$, so the first term is the square of the block $a^x$ in the second."
      },
      {
       "w": "$(2u - 1)(u - 8) = 0$, so $u = \\dfrac12$ or $u = 8$",
       "r": "Factor and solve for $u$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$2u - 1 = 0$ or $u - 8 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$2^x = 2^{-1}$, so $x = -1$",
       "r": "Write the fraction as a power of $2$.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 2$, $n = 1$"
        ],
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$.\nPowers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$2^x = 2^3$, so $x = 3$",
       "r": "Use the second value.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "the base is $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "In the question, $x = -1$ makes $\\tfrac12 - \\tfrac{17}{2} + 8 = 0$, and $x = 3$ makes $128 - 136 + 8 = 0$."
      }
     ],
     "ans": "$x = -1$ or $x = 3$"
    }
   ],
   "marks": 4,
   "pages": [
    18
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f23",
   "type": "frq",
   "level": "On-level",
   "title": "A quadratic in x²",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 4,
     "text": "Solve $x^4 - x^2 - 12 = 0$, giving all real and complex solutions.",
     "sol": [
      {
       "p": "Only $x^4$, $x^2$ and a number appear, so factor with $x^2$ as the block."
      },
      {
       "w": "$(x^2 - 4)(x^2 + 3) = 0$",
       "r": "Find two numbers with product $-12$ and sum $-1$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = -4$, $q = 3$, with $x^2$ as the variable"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x^2 = 4$ or $x^2 = -3$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x^2 - 4 = 0$ or $x^2 + 3 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = \\pm 2$",
       "r": "Take both square roots of $4$.",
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
       "w": "$x = \\pm i\\sqrt{3}$",
       "r": "Take both square roots of $-3$.",
       "m": "A1",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 3$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "k": "Test one of each kind. For $x = 2$, $16 - 4 - 12 = 0$. For $x = i\\sqrt{3}$, $9 + 3 - 12 = 0$."
      }
     ],
     "ans": "$x = \\pm 2$ or $x = \\pm i\\sqrt{3}$"
    }
   ],
   "marks": 4,
   "pages": [
    19
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f17",
   "type": "frq",
   "level": "Multistage",
   "title": "Paths across a lawn",
   "stem": "A rectangular lawn is $20$ m by $14$ m. Two straight paths of the same width, $x$ m, cross it. The rest is grass.\n\n[[geo auto 270 200 | poly 0,0 20,0 20,14 0,14 | part 7,0 9.5,0 9.5,14 7,14 | part 0,5 20,5 20,7.5 0,7.5 | side 20,0 0,0 20 m | side 20,14 20,0 14 m | tag 8.25,14 n x | tag 0,6.25 w x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write an expression for the area of the grass as a product.",
     "sol": [
      {
       "p": "Push the four grass pieces together. They make one rectangle, and each path takes $x$ from one side."
      },
      {
       "f": "[[geo auto 270 200 | poly 0,0 17.5,0 17.5,11.5 0,11.5 | part 17.5,0 20,0 20,11.5 17.5,11.5 | part 0,11.5 20,11.5 20,14 0,14 | name 8.75,5.75 grass | dim 17.5,0 0,0 20 − x | dim 20,0 17.5,0 x | dim 20,11.5 20,0 14 − x | dim 20,14 20,11.5 x | seg 8.75,-2.72 8.75,-2.72 | seg 18.75,-2.72 18.75,-2.72 | seg 22.72,5.75 22.72,5.75 | seg 22.72,12.75 22.72,12.75]]",
       "c": "Slide both paths to the edges. The grass is then one rectangle."
      },
      {
       "w": "$20 - x$ by $14 - x$",
       "r": "The upright path makes the length $x$ shorter. The other path makes the width $x$ shorter.",
       "m": "M1"
      },
      {
       "w": "$(20 - x)(14 - x)$",
       "r": "Multiply the two sides.",
       "m": "A1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = 20 - x$, $w = 14 - x$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "k": "For $x = 0$ there are no paths, and the area is $20 \\times 14 = 280$ m², the whole lawn."
      }
     ],
     "ans": "$(20 - x)(14 - x)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "The area of the grass is $216$ m². Show that $x^2 - 34x + 64 = 0$.",
     "sol": [
      {
       "p": "Set the product for the grass equal to $216$, then expand and bring every term to one side."
      },
      {
       "w": "$(20 - x)(14 - x) = 280 - 34x + x^2$",
       "r": "Multiply each term by each term.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$20$ and $-x$ each multiply $14 - x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$280 - 34x + x^2 = 216$",
       "r": "Set the area equal to $216$.",
       "m": "A1"
      },
      {
       "w": "$x^2 - 34x + 64 = 0$",
       "r": "Subtract $216$.",
       "m": "AG"
      },
      {
       "k": "For $x = 2$ the grass is $18 \\times 12 = 216$ m², and $4 - 68 + 64 = 0$."
      }
     ],
     "ans": "$x^2 - 34x + 64 = 0$, as required"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find the width of the paths.",
     "sol": [
      {
       "p": "Solve $x^2 - 34x + 64 = 0$. Then test the answers against the size of the lawn."
      },
      {
       "h": "Method 1: Factor"
      },
      {
       "w": "$(x - 2)(x - 32) = 0$, so $x = 2$ or $x = 32$",
       "r": "Find two numbers with the product $64$ and the sum $-34$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $64$, sum $-34$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 2$ m",
       "r": "Reject $32$, because the lawn is only $20$ m long.",
       "m": "A1"
      },
      {
       "h": "Method 2: Quadratic formula"
      },
      {
       "w": "$x = \\dfrac{34 \\pm \\sqrt{1156 - 256}}{2} = \\dfrac{34 \\pm 30}{2}$",
       "r": "Put the numbers into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = -34$, $c = 64$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$x = 2$ m",
       "r": "The other value, $32$, is wider than the lawn.",
       "m": "A1"
      },
      {
       "k": "The area of grass is then $(20 - 2)(14 - 2) = 216$ m²."
      }
     ],
     "ans": "$2$ m"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "The paths are $2$ m wide. Find their total area.",
     "sol": [
      {
       "p": "Adding the two paths counts the square in the middle twice. The whole lawn minus the grass avoids that."
      },
      {
       "w": "$280 - 18 \\times 12$",
       "r": "Take the grass, $20 - 2$ by $14 - 2$, from the whole lawn.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "grass $18$ m by $12$ m"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$= 64$ m²",
       "r": "Subtract $216$ from $280$.",
       "m": "A1"
      },
      {
       "k": "With the paths: $20 \\times 2 + 14 \\times 2 - 2 \\times 2 = 40 + 28 - 4 = 64$."
      }
     ],
     "ans": "$64$ m²"
    }
   ],
   "marks": 8,
   "pages": [
    2,
    4,
    10
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f18",
   "type": "frq",
   "level": "Multistage",
   "title": "Setting a price",
   "stem": "A shop sells a toy for $x$ dollars. Its daily profit is $P = -x^2 + 16x - 28$ dollars.\n\n[[plot 0 16 -30 45 | fn -x^2+16x-28 ; 0 16 | xl price x (dollars) | yl profit P (dollars) | noxt | noyt]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "The profit can also be written as $P = -(x - 2)(x - 14)$. At which prices is the profit zero?",
     "sol": [
      {
       "p": "The product is ready. A product is $0$ only when one of its factors is $0$."
      },
      {
       "f": "[[plot 0 16 -30 45 | fn -x^2+16*x-28 ; 0 16 | xl price x (dollars) | yl profit P (dollars) | pt 2,0 se (?, 0) | pt 14,0 sw (?, 0)]]",
       "c": "The profit is zero where the graph crosses the axis."
      },
      {
       "w": "$-(x - 2)(x - 14) = 0$",
       "r": "Set the profit equal to $0$.",
       "m": "M1"
      },
      {
       "w": "$x = 2$ or $x = 14$ dollars",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 2 = 0$ or $x - 14 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The numbers $-4 + 32 - 28$ add to $0$ for the price $2$, and $-196 + 224 - 28$ do so for $14$."
      }
     ],
     "ans": "$2$ dollars and $14$ dollars"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Complete the square to find the greatest profit, and the price that gives it.",
     "sol": [
      {
       "p": "Written with a square, the profit is a number minus a square. It is greatest when the square is $0$."
      },
      {
       "w": "$P = -(x^2 - 16x) - 28$",
       "r": "Take $-1$ out of the first two terms.",
       "m": "M1"
      },
      {
       "w": "$= -(x^2 - 16x + 64) - 28 + 64 = -(x - 8)^2 + 36$",
       "r": "Adding $64$ inside takes $64$ away, so add $64$ outside.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "half of $-16$ is $-8$, and $(-8)^2 = 64$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "The greatest profit is $36$ dollars, at the price of $8$ dollars",
       "r": "The square is $0$ at $x = 8$.",
       "m": "A1",
       "rules": [
        [
         "Vertex form",
         "$y = a(x - h)^2 + k$, with vertex $(h, k)$",
         "$h = 8$, $k = 36$"
        ]
       ],
       "y": "$(x - h)^2$ is never negative and is $0$ only at $x = h$, so the turning point is there."
      },
      {
       "f": "[[plot 0 16 -30 45 | fn -x^2+16*x-28 ; 0 16 | xl price x (dollars) | yl profit P (dollars) | vd 8 | pt 8,36 ne (8, 36)]]",
       "c": "The greatest profit is at the vertex, halfway between the zeros."
      },
      {
       "k": "The price $8$ is halfway between $2$ and $14$, where the profit is zero."
      }
     ],
     "ans": "$36$ dollars, at $8$ dollars"
    },
    {
     "label": "c",
     "marks": 3,
     "text": "At which prices is the profit $20$ dollars?",
     "sol": [
      {
       "p": "Set the profit equal to $20$ and bring every term to one side. Make the $x^2$ term positive."
      },
      {
       "w": "$-x^2 + 16x - 28 = 20$, so $x^2 - 16x + 48 = 0$",
       "r": "Subtract $20$, then multiply by $-1$.",
       "m": "M1"
      },
      {
       "w": "$(x - 4)(x - 12) = 0$",
       "r": "Find two numbers with the product $48$ and the sum $-16$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $48$, sum $-16$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 4$ or $x = 12$ dollars",
       "r": "Set each factor equal to $0$.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$x - 4 = 0$ or $x - 12 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Both prices are $4$ away from $8$, and $36 - 4^2 = 20$."
      }
     ],
     "ans": "$4$ dollars and $12$ dollars"
    },
    {
     "label": "d",
     "marks": 2,
     "text": "Find the exact prices for which the profit is $30$ dollars.",
     "sol": [
      {
       "p": "The expression does not factor this time. The form with a square, $P = 36 - (x - 8)^2$, is quicker than the formula."
      },
      {
       "w": "$36 - (x - 8)^2 = 30$, so $(x - 8)^2 = 6$",
       "r": "Add the square to both sides and subtract $30$.",
       "m": "M1",
       "rules": [
        [
         "Completing the square",
         "$x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2$",
         "$-x^2 + 16x - 28 = 36 - (x - 8)^2$"
        ]
       ],
       "y": "A square of side $x + \\tfrac b2$ is made of $x^2$, two strips of $\\tfrac b2$ by $x$, and a corner square of side $\\tfrac b2$."
      },
      {
       "w": "$x = 8 \\pm \\sqrt{6}$ dollars",
       "r": "Take both square roots and add $8$.",
       "m": "A1"
      },
      {
       "k": "These are about $5.55$ and $10.45$. They lie closer to $8$ than $4$ and $12$, where the profit is only $20$."
      }
     ],
     "ans": "$8 \\pm \\sqrt{6}$ dollars"
    }
   ],
   "marks": 10,
   "pages": [
    3,
    9,
    10
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f19",
   "type": "frq",
   "level": "Multistage",
   "title": "Real, repeated or complex",
   "stem": "Consider $x^2 + bx + 25 = 0$, where $b$ is a real number.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Solve it when $b = -10$.",
     "sol": [
      {
       "p": "Look at the numbers $10$ and $25$ together. They fit a perfect square."
      },
      {
       "w": "$x^2 - 10x + 25 = (x - 5)^2 = 0$",
       "r": "Write the left side as a square.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = x$, $b = 5$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$x = 5$",
       "r": "There is only one solution.",
       "m": "A1"
      },
      {
       "k": "The discriminant is $100 - 100 = 0$, which means exactly one solution."
      }
     ],
     "ans": "$x = 5$"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "Solve it when $b = 8$.",
     "sol": [
      {
       "p": "The equation $x^2 + 8x + 25 = 0$ does not factor with integers. The formula also works for complex solutions."
      },
      {
       "w": "$x = \\dfrac{-8 \\pm \\sqrt{64 - 100}}{2}$",
       "r": "Put the numbers into the formula.",
       "m": "M1",
       "rules": [
        [
         "Quadratic formula",
         "if $ax^2 + bx + c = 0$ and $a \\ne 0$, then $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
         "$a = 1$, $b = 8$, $c = 25$"
        ]
       ],
       "y": "It is what completing the square gives when it is done once with the letters $a$, $b$ and $c$."
      },
      {
       "w": "$= \\dfrac{-8 \\pm 6i}{2}$",
       "r": "Write $\\sqrt{-36}$ as $6i$.",
       "m": "A1",
       "rules": [
        [
         "Roots of a negative number",
         "$u^2 = -k$ with $k > 0$ gives $u = \\pm i\\sqrt{k}$",
         "$k = 36$"
        ]
       ],
       "y": "Squaring $i\\sqrt{k}$ and squaring $-i\\sqrt{k}$ both give $-k$."
      },
      {
       "w": "$x = -4 \\pm 3i$",
       "r": "Divide both terms by $2$.",
       "m": "A1"
      },
      {
       "k": "The product of the two is $16 + 9 = 25$, and the sum is $-8$."
      }
     ],
     "ans": "$x = -4 \\pm 3i$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "For which values of $b$ are the solutions not real?",
     "sol": [
      {
       "p": "The sign of the discriminant decides. This time $b$ is squared, so both signs of $b$ matter."
      },
      {
       "f": "[[plot -10 12 -8 32 | grid | fn x^2-10*x+25 | fd x^2-8*x+25 | tag 6.5,14 e b = −8 | tag 1.6,8 w b = −10]]",
       "c": "At $b = -10$ the graph touches the $x$-axis. With $b = -8$ it no longer reaches it."
      },
      {
       "w": "$b^2 - 4(1)(25) < 0$, so $b^2 < 100$",
       "r": "Solutions are not real when the discriminant is negative.",
       "m": "M1",
       "rules": [
        [
         "Discriminant test",
         "$b^2 - 4ac > 0$: two real solutions; $= 0$: one; $< 0$: none",
         "$a = 1$, $c = 25$"
        ]
       ],
       "y": "The solutions use $\\pm\\sqrt{b^2 - 4ac}$, and a negative number has no real square root."
      },
      {
       "w": "$-10 < b < 10$",
       "r": "The numbers with a square below $100$ are between $-10$ and $10$.",
       "m": "A1"
      },
      {
       "k": "$b = 0$ gives $x^2 = -25$, which is not real. $b = 11$ gives $121 - 100 = 21$, which is positive."
      }
     ],
     "ans": "$-10 < b < 10$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "Solve $\\sqrt{4x + 5} = x$.",
     "sol": [
      {
       "p": "The root is alone, so square at once. Squaring can bring in a false answer, so test at the end."
      },
      {
       "w": "$4x + 5 = x^2$, so $x^2 - 4x - 5 = 0$",
       "r": "Square both sides and bring every term to one side.",
       "m": "M1",
       "rules": [
        [
         "Squaring both sides",
         "$A = B$ leads to $A^2 = B^2$, but not the other way round",
         "$A = \\sqrt{4x + 5}$, $B = x$"
        ]
       ],
       "y": "Opposite numbers have the same square, so squaring can let in answers that the first equation rejects. Check them."
      },
      {
       "w": "$(x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$",
       "r": "Factor. The numbers have the product $-5$ and the sum $-4$.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "product $-5$, sum $-4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 5$ only",
       "r": "$x = -1$ gives $\\sqrt1 = 1$, not $-1$, so reject it.",
       "m": "R1"
      },
      {
       "k": "$x = 5$ gives $\\sqrt{25} = 5$."
      }
     ],
     "ans": "$x = 5$"
    }
   ],
   "marks": 10,
   "pages": [
    11,
    12,
    13
   ],
   "calc": false
  },
  {
   "id": "u2-b-s-f20",
   "type": "frq",
   "level": "Multistage",
   "title": "Light under water",
   "stem": "A lamp shines down into a lake. At a depth of $d$ meters its brightness is $B = 640 \\cdot 4^{-d/10}$ units.",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "How bright is the light at a depth of $15$ m?",
     "sol": [
      {
       "p": "Work out the exponent first. It is a fraction, so a root and a power are needed."
      },
      {
       "w": "$640 \\cdot 4^{-15/10} = 640 \\cdot 4^{-3/2}$",
       "r": "Put in $d = 15$ and simplify the exponent.",
       "m": "M1"
      },
      {
       "w": "$= \\dfrac{640}{\\left(\\sqrt{4}\\right)^3} = \\dfrac{640}{8} = 80$ units",
       "r": "Take the square root, then the cube, and put the power on the bottom.",
       "m": "A1",
       "rules": [
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 4$, $n = \\tfrac32$"
        ],
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 4$, $m = 3$, $n = 2$"
        ]
       ],
       "y": "Each step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$.\n$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "k": "The brightness halves every $5$ m, because $4^{-5/10} = \\tfrac12$. So it goes $640, 320, 160, 80$."
      }
     ],
     "ans": "$80$ units"
    },
    {
     "label": "b",
     "marks": 3,
     "text": "At what depth is the brightness $20$ units?",
     "sol": [
      {
       "p": "Get the power alone. Then write both sides as powers of the same number. The number $4$ is too large as a base here."
      },
      {
       "w": "$4^{-d/10} = \\dfrac{20}{640} = \\dfrac{1}{32}$",
       "r": "Set $640 \\cdot 4^{-d/10} = 20$ and divide by $640$.",
       "m": "M1"
      },
      {
       "w": "$2^{-d/5} = 2^{-5}$",
       "r": "Write $4 = 2^2$, so the exponent is doubled, and $32 = 2^5$.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$\\left(2^2\\right)^{-d/10} = 2^{-d/5}$"
        ],
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 2$, $n = 5$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nEach step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$\\dfrac{d}{5} = 5$, so $d = 25$ m",
       "r": "Set the exponents equal and multiply by $5$.",
       "m": "A1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "base $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "k": "Two more halvings after $15$ m give $40$, then $20$. Each one takes $5$ m, which makes $25$ m."
      }
     ],
     "ans": "$25$ m"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Write $4^{-d/10}$ as a fraction with a fifth root and the base $2$.",
     "sol": [
      {
       "p": "Change the base first. Then the minus sign, the $5$ and the $d$ each have one job."
      },
      {
       "w": "$4^{-d/10} = 2^{-d/5} = \\dfrac{1}{2^{d/5}}$",
       "r": "Use $4 = 2^2$, then move the power to the bottom to remove the minus sign.",
       "m": "M1",
       "rules": [
        [
         "Power of a power",
         "$(a^m)^n = a^{mn}$",
         "$\\left(2^2\\right)^{-d/10} = 2^{-d/5}$"
        ],
        [
         "Negative exponent",
         "$a^{-n} = \\dfrac{1}{a^n}$",
         "$a = 2$, $n = \\tfrac{d}{5}$"
        ]
       ],
       "y": "$(x^2)^3$ is three copies of $x^2$, so there are $2 \\times 3 = 6$ factors of $x$.\nEach step down in exponent divides by $a$: $a^1$, then $a^0 = 1$, then $a^{-1} = \\dfrac1a$."
      },
      {
       "w": "$= \\dfrac{1}{\\sqrt[5]{2^d}}$",
       "r": "The bottom of the exponent, $5$, is the root.",
       "m": "A1",
       "rules": [
        [
         "Rational exponent",
         "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$",
         "$a = 2$, $m = d$, $n = 5$"
        ]
       ],
       "y": "$\\left(a^{1/n}\\right)^n = a^1$, so $a^{1/n}$ is the $n$th root. Raising that root to the power $m$ gives $a^{m/n}$."
      },
      {
       "k": "For $d = 5$ the first form is $4^{-1/2} = \\tfrac12$, and the root of $2^5$ is $2$, which gives $\\tfrac12$ too."
      }
     ],
     "ans": "$\\dfrac{1}{\\sqrt[5]{2^d}}$"
    },
    {
     "label": "d",
     "marks": 3,
     "text": "A second lamp shines up from the bottom of the lake. At a depth of $d$ meters its brightness is $40 \\cdot 2^{d/5}$ units. At what depth are the two lamps equally bright?",
     "sol": [
      {
       "p": "Set them equal with the same base. Bring the powers of $2$ to one side and the numbers to the other."
      },
      {
       "w": "$640 \\cdot 2^{-d/5} = 40 \\cdot 2^{d/5}$, so $16 = 2^{2d/5}$",
       "r": "Write $4^{-d/10}$ as $2^{-d/5}$. Divide by $40$ and multiply by $2^{d/5}$.",
       "m": "M1",
       "rules": [
        [
         "Product rule",
         "$a^m \\cdot a^n = a^{m+n}$",
         "$\\tfrac{d}{5} + \\tfrac{d}{5} = \\tfrac{2d}{5}$"
        ]
       ],
       "y": "$x^2 \\cdot x^3$ is two factors of $x$ and then three more, five in all, which is $x^5$."
      },
      {
       "w": "$2^4 = 2^{2d/5}$, so $\\dfrac{2d}{5} = 4$",
       "r": "Write $16$ as $2^4$ and set the exponents equal.",
       "m": "M1",
       "rules": [
        [
         "Matching exponents",
         "if $b^m = b^n$ with $b > 0$ and $b \\ne 1$, then $m = n$",
         "base $2$"
        ]
       ],
       "y": "Powers of such a base never repeat a value, so equal powers need equal exponents."
      },
      {
       "w": "$d = 10$ m",
       "r": "Multiply by $5$ and divide by $2$.",
       "m": "A1"
      },
      {
       "f": "[[plot 0 16 0 700 | fn 640*2^(-x/5) ; 0 16 | fn 40*2^(x/5) ; 0 16 | pt 10,160 | name 10,270 (10, 160) | xl depth d (m) | yl brightness B]]",
       "c": ""
      },
      {
       "k": "At $10$ m the first lamp has halved twice, to $160$, and the second has doubled twice, to $160$."
      }
     ],
     "ans": "$10$ m"
    }
   ],
   "marks": 10,
   "pages": [
    14,
    15,
    16
   ],
   "calc": false
  }
 ]
};
