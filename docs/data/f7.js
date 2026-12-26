window.UNITS=window.UNITS||{};
window.UNITS.f7={
 "id": "f7",
 "no": 7,
 "title": "Polynomial Equations and Factoring",
 "pages": [
  {
   "n": 1,
   "title": "Polynomials",
   "skills": "Polynomials",
   "topic": "Polynomials",
   "uses": [],
   "goal": "Name the parts of a polynomial, find its degree and write it in standard form.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p1-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The degree of a polynomial in one variable is",
     "opts": [
      {
       "t": "the greatest exponent of the variable",
       "fb": "It names the highest power.",
       "ok": true
      },
      {
       "t": "the number of terms",
       "fb": "That names monomial, binomial or trinomial.",
       "ok": false,
       "y": "Counted the terms instead of reading the exponents."
      },
      {
       "t": "the leading coefficient",
       "fb": "That is the number on the highest power.",
       "ok": false,
       "y": "Named the number on the highest power, not the power."
      },
      {
       "t": "the sum of all the coefficients",
       "fb": "Coefficients do not set the degree.",
       "ok": false,
       "y": "Added the coefficients, which do not affect the degree."
      }
     ],
     "sol": [
      {
       "p": "Degree is about the powers of the variable, not about how many terms there are or what numbers sit in front."
      },
      {
       "w": "Degree $=$ highest exponent",
       "r": "Recall the definition.",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         "in one variable, take the greatest exponent"
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
      },
      {
       "k": "In $7x^3 + x$ the degree is $3$, although there are two terms and the $7$ plays no part."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p1-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "How is $3x - 5x^4 + 2$ written in standard form?",
     "opts": [
      {
       "t": "$5x^4 + 3x + 2$",
       "fb": "The sign stays with its term.",
       "ok": false,
       "y": "Dropped the minus sign when moving its term."
      },
      {
       "t": "$2 + 3x - 5x^4$",
       "fb": "That goes from lowest to highest.",
       "ok": false,
       "y": "Listed the powers from lowest to highest."
      },
      {
       "t": "$-5x^4 + 3x + 2$",
       "fb": "Exponents go from highest to lowest.",
       "ok": true
      },
      {
       "t": "$-5x^4 + 2 + 3x$",
       "fb": "The constant goes last.",
       "ok": false,
       "y": "Put the constant before the term in $x$."
      }
     ],
     "sol": [
      {
       "p": "Sort by exponent, highest first, and let each sign travel with its term."
      },
      {
       "w": "Order the terms by exponent: $4, 1, 0$",
       "r": "Keep each sign with its term.",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "exponents $4$, then $1$, then $0$ for the constant"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "k": "At $x = 1$, both the given order and the new one add to $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p1-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student says $9k^4$ is a binomial of degree $9$. What is wrong?",
     "opts": [
      {
       "t": "It is a trinomial",
       "fb": "There is only one term.",
       "ok": false,
       "y": "Counted three terms in a single product."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$9$ is the coefficient.",
       "ok": false,
       "y": "Accepted the coefficient as the degree."
      },
      {
       "t": "It is a monomial of degree $4$",
       "fb": "There is one term, and the exponent is $4$.",
       "ok": true
      },
      {
       "t": "Its degree is $13$",
       "fb": "The coefficient is not an exponent.",
       "ok": false,
       "y": "Added the coefficient to the exponent."
      }
     ],
     "sol": [
      {
       "p": "Count the terms first, then read the exponent on the variable."
      },
      {
       "w": "One term, exponent $4$",
       "r": "Count terms and read the exponent.",
       "rules": [
        [
         "Names by number of terms",
         "one term: monomial; two: binomial; three: trinomial",
         "$9k^4$ is a single product, so it is a monomial"
        ]
       ],
       "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting."
      },
      {
       "k": "Nothing is added to or taken from $9k^4$, so there is only one term."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p1-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Classify",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Give the degree and the name by number of terms for $4h^3 + 11h$.",
       "sol": [
        {
         "p": "The plus sign separates the terms, and the exponents give the degree."
        },
        {
         "w": "Degree $3$",
         "r": "Find the highest exponent.",
         "m": "A1",
         "rules": [
          [
           "Degree of a polynomial",
           "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
           "the exponents are $3$ and $1$"
          ]
         ],
         "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
        },
        {
         "w": "Binomial",
         "r": "Count the two terms.",
         "m": "A1",
         "rules": [
          [
           "Names by number of terms",
           "one term: monomial; two: binomial; three: trinomial",
           "the two terms are $4h^3$ and $11h$"
          ]
         ],
         "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting."
        },
        {
         "k": "No like terms hide here, since $h^3$ and $h$ are different powers."
        }
       ],
       "ans": "Degree $3$, binomial"
      },
      {
       "label": "b",
       "marks": 1,
       "text": "Give the degree of $-9r^2 t^3$.",
       "sol": [
        {
         "p": "With two variables in one term, the degree counts both of them."
        },
        {
         "w": "$5$",
         "r": "Add the exponents of the variables.",
         "m": "A1",
         "rules": [
          [
           "Degree of a polynomial",
           "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
           "$2 + 3 = 5$"
          ]
         ],
         "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
        },
        {
         "k": "Written out, $r \\cdot r \\cdot t \\cdot t \\cdot t$ has five variable factors."
        }
       ],
       "ans": "$5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f7-p1-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Standard form",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write $9 + 2h - 5h^3$ in standard form and state the leading coefficient and degree.",
       "sol": [
        {
         "p": "Reorder from the highest power down. The first term then gives the other two answers."
        },
        {
         "w": "$-5h^3 + 2h + 9$",
         "r": "Order by exponent.",
         "m": "M1",
         "rules": [
          [
           "Standard form",
           "terms in order from the greatest power to the least",
           "exponents $3$, $1$ and $0$"
          ]
         ],
         "y": "Adding in a different order does not change the value, and this order puts the leading term first."
        },
        {
         "w": "Leading coefficient $-5$",
         "r": "Read the number on $h^3$.",
         "m": "A1",
         "rules": [
          [
           "Leading coefficient",
           "in standard form, the number in front of the first term, with its sign",
           "the first term is $-5h^3$"
          ]
         ],
         "y": "The first term is the one with the greatest degree, however the terms were first written."
        },
        {
         "w": "Degree $3$",
         "r": "Read the highest exponent.",
         "m": "A1"
        },
        {
         "k": "At $h = 1$ the question and the reordered form both give $6$."
        }
       ],
       "ans": "$-5h^3 + 2h + 9$; $-5$; $3$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f7-p1-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Evaluate",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "For $p(x) = 2x^3 - 5x^2 + 4$, find $p(-2)$.",
       "sol": [
        {
         "p": "A negative input goes in with brackets, so that each power keeps the right sign."
        },
        {
         "w": "$p(-2) = 2(-8) - 5(4) + 4$",
         "r": "Substitute, using brackets for negatives.",
         "m": "M1"
        },
        {
         "w": "$-16 - 20 + 4$",
         "r": "Work out each term.",
         "m": "M1"
        },
        {
         "w": "$-32$",
         "r": "Combine the numbers.",
         "m": "A1"
        },
        {
         "k": "Another route: $(2(-2) - 5)(-2) = 18$, and then $18 \\times (-2) + 4 = -32$."
        }
       ],
       "ans": "$-32$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Can the sum of two trinomials of degree $2$ have degree $1$? Give an example.",
       "sol": [
        {
         "p": "The squared terms must cancel, so choose opposite leading terms."
        },
        {
         "w": "$(x^2 + x + 1) + (-x^2 + x + 1)$",
         "r": "Choose opposite leading terms.",
         "m": "M1"
        },
        {
         "w": "$= 2x + 2$, which has degree $1$",
         "r": "Add the two.",
         "m": "R1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$x^2 - x^2$ is $0$, while $x + x = 2x$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "At $x = 5$ the trinomials give $31$ and $-19$, and $31 + (-19) = 12 = 2(5) + 2$."
        }
       ],
       "ans": "Yes"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 2,
   "title": "Adding and subtracting polynomials",
   "skills": "Adding and subtracting polynomials",
   "topic": "Polynomials",
   "uses": [
    1
   ],
   "goal": "Combine like terms, changing every sign when subtracting a bracket.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p2-m1",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Which pair are like terms?",
     "opts": [
      {
       "t": "$4x^2$ and $-x^2$",
       "fb": "Same variable and same exponent.",
       "ok": true
      },
      {
       "t": "$4x^2$ and $4x$",
       "fb": "The exponents differ.",
       "ok": false,
       "y": "Matched the number in front instead of the power."
      },
      {
       "t": "$5$ and $5x$",
       "fb": "One has a variable and one does not.",
       "ok": false,
       "y": "Matched a constant with a variable term."
      },
      {
       "t": "$3xy$ and $3x$",
       "fb": "The variables differ.",
       "ok": false,
       "y": "Matched the coefficients and ignored the extra variable."
      }
     ],
     "sol": [
      {
       "p": "Like terms have identical variable parts. The numbers in front do not matter."
      },
      {
       "w": "Like terms share variables and exponents",
       "r": "Compare the variable parts.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$4x^2$ and $-x^2$ both count copies of $x^2$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "They combine into a single term: $4x^2 - x^2 = 3x^2$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p2-m2",
     "type": "mcq",
     "kind": "First step",
     "stem": "To find $(5x^2 - x) - (2x^2 - 3x)$, first",
     "opts": [
      {
       "t": "multiply the two brackets",
       "fb": "This is a subtraction.",
       "ok": false,
       "y": "Treated the subtraction as a product."
      },
      {
       "t": "change the sign of every term in the second bracket",
       "fb": "Then add like terms.",
       "ok": true
      },
      {
       "t": "add all the exponents",
       "fb": "Exponents stay the same when adding.",
       "ok": false,
       "y": "Confused adding terms with multiplying powers."
      },
      {
       "t": "subtract only the first term of the second bracket",
       "fb": "Every term is subtracted.",
       "ok": false,
       "y": "Let the minus sign reach only the first term."
      }
     ],
     "sol": [
      {
       "p": "A minus sign before a bracket applies to everything inside it."
      },
      {
       "w": "$5x^2 - x - 2x^2 + 3x$",
       "r": "Distribute the minus sign.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$-1$ multiplies both $2x^2$ and $-3x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $x = 1$: $4 - (-1) = 5$, and the new line gives $5 - 1 - 2 + 3 = 5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p2-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $3x^2 + 4x^2 = 7x^4$. What is wrong?",
     "opts": [
      {
       "t": "The terms cannot be added",
       "fb": "They are like terms.",
       "ok": false,
       "y": "Did not see that the variable parts match."
      },
      {
       "t": "Nothing is wrong",
       "fb": "$3 + 4 = 7$ is for the coefficient only.",
       "ok": false,
       "y": "Added the exponents along with the coefficients."
      },
      {
       "t": "The coefficients multiply to $12$",
       "fb": "They are added.",
       "ok": false,
       "y": "Multiplied the coefficients instead of adding them."
      },
      {
       "t": "The exponent does not change: $7x^2$",
       "fb": "Add only the coefficients.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Adding counts how many copies of $x^2$ there are, so the power stays the same."
      },
      {
       "w": "$3x^2 + 4x^2 = 7x^2$",
       "r": "Add the coefficients and keep the power.",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$p = 3$, $q = 4$, $n = 2$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 2$: $12 + 16 = 28$, which is $7 \\times 4$ and not $7 \\times 16$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p2-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Sum",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find $(5q - 7) + (2q + 12)$.",
       "sol": [
        {
         "p": "No sign changes when adding, so collect the terms in $q$ and then the numbers."
        },
        {
         "w": "$5q + 2q - 7 + 12$",
         "r": "Group like terms.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$5q$ goes with $2q$, and $-7$ with $12$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$7q + 5$",
         "r": "Work out each group.",
         "m": "A1"
        },
        {
         "k": "Choose $q = 1$. The brackets give $-2$ and $14$, a total of $12$, as $7 + 5$ does."
        }
       ],
       "ans": "$7q + 5$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f7-p2-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Difference",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $(u^2 + 7u) - (3u - 9)$.",
       "sol": [
        {
         "p": "Remove the second bracket with care, because the minus sign flips both of its signs."
        },
        {
         "w": "$u^2 + 7u - 3u + 9$",
         "r": "Change the sign of each term in the second bracket.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$-1$ times $3u$, and $-1$ times $-9$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$u^2 + (7 - 3)u + 9$",
         "r": "Group like terms.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$7u$ and $-3u$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$u^2 + 4u + 9$",
         "r": "Work out.",
         "m": "A1"
        },
        {
         "k": "Add it back: $(u^2 + 4u + 9) + (3u - 9) = u^2 + 7u$."
        }
       ],
       "ans": "$u^2 + 4u + 9$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f7-p2-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Two variables",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Add $\\dfrac12 a^2 - 3ab$ and $\\dfrac32 a^2 + ab - 5b^2$.",
       "sol": [
        {
         "p": "Pair the terms with the same letters and powers. A term without a partner is copied."
        },
        {
         "w": "$\\left(\\dfrac12 + \\dfrac32\\right)a^2 + (-3 + 1)ab - 5b^2$",
         "r": "Group like terms.",
         "m": "M1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "the pair in $a^2$ and the pair in $ab$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "w": "$2a^2 - 2ab - 5b^2$",
         "r": "Work out each coefficient.",
         "m": "A1"
        },
        {
         "w": "No term is like $b^2$, so it stays",
         "r": "Explain the last term.",
         "m": "R1"
        },
        {
         "k": "With $a = b = 1$ the two expressions are $-2.5$ each, matching $2 - 2 - 5 = -5$."
        }
       ],
       "ans": "$2a^2 - 2ab - 5b^2$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "What must be added to $2x^2 - x$ to give $x^2 + 4$?",
       "sol": [
        {
         "p": "To find a missing amount, take what you have away from the total."
        },
        {
         "w": "$(x^2 + 4) - (2x^2 - x)$",
         "r": "Subtract the known expression from the total.",
         "m": "M1"
        },
        {
         "w": "$-x^2 + x + 4$",
         "r": "Work out the difference.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "the minus sign turns $2x^2 - x$ into $-2x^2 + x$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "Adding gives the target: $(2x^2 - x) + (-x^2 + x + 4) = x^2 + 4$."
        }
       ],
       "ans": "$-x^2 + x + 4$"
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
   "title": "Multiplying polynomials",
   "skills": "Multiplying polynomials",
   "topic": "Polynomials",
   "uses": [
    2,
    "f6.2"
   ],
   "goal": "Multiply every term by every term, using the distributive property.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p3-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To expand $(a - 3)(a - 8)$,",
     "opts": [
      {
       "t": "square each bracket",
       "fb": "Neither bracket is squared.",
       "ok": false,
       "y": "Squared each bracket, although neither is squared."
      },
      {
       "t": "add the two brackets",
       "fb": "This is a product.",
       "ok": false,
       "y": "Added the brackets instead of multiplying them."
      },
      {
       "t": "multiply each term of the first bracket by each term of the second",
       "fb": "There are four products.",
       "ok": true
      },
      {
       "t": "multiply the first terms and the last terms only",
       "fb": "The middle products are lost.",
       "ok": false,
       "y": "Multiplied only the first pair and the last pair."
      }
     ],
     "sol": [
      {
       "p": "Two brackets with two terms each make four products."
      },
      {
       "f": "[[area a −8 | a −3 | a² −8a ; −3a 24]]",
       "c": "Each box is one of the four products."
      },
      {
       "w": "$a \\cdot a + a(-8) + (-3)a + (-3)(-8)$",
       "r": "Write all four products.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of $a - 3$ multiplies all of $a - 8$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Let $a$ be $10$: the brackets are $7$ and $2$, and the four products also total $14$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p3-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $(b + 11)(b - 4)$?",
     "opts": [
      {
       "t": "$b^2 + 7b - 44$",
       "fb": "$11b - 4b = 7b$ and $11(-4) = -44$.",
       "ok": true
      },
      {
       "t": "$b^2 + 15b - 44$",
       "fb": "$-4b$ is subtracted.",
       "ok": false,
       "y": "Added $4b$ instead of subtracting it."
      },
      {
       "t": "$b^2 + 7b + 44$",
       "fb": "$11 \\times (-4)$ is negative.",
       "ok": false,
       "y": "Made the product of $11$ and $-4$ positive."
      },
      {
       "t": "$b^2 - 44$",
       "fb": "The middle terms are missing.",
       "ok": false,
       "y": "Multiplied only first with first and last with last."
      }
     ],
     "sol": [
      {
       "p": "Fill an area model so that none of the four products is lost."
      },
      {
       "f": "[[area b 11 | b −4 | b² 11b ; −4b −44]]",
       "c": ""
      },
      {
       "w": "$b^2 - 4b + 11b - 44$",
       "r": "Multiply out all four.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "each term of $b + 11$ multiplies each term of $b - 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "At $b = 4$ the second bracket is $0$, and $16 + 28 - 44 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p3-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $3x(2x - 4) = 6x^2 - 4$. What went wrong?",
     "opts": [
      {
       "t": "The exponent should be $x^3$",
       "fb": "$3x \\cdot 2x = 6x^2$.",
       "ok": false,
       "y": "Thought $3x$ times $2x$ gives a cube."
      },
      {
       "t": "Nothing went wrong",
       "fb": "Test $x = 1$: $-6 \\ne 2$.",
       "ok": false,
       "y": "Multiplied only the first term in the bracket."
      },
      {
       "t": "The $3x$ must multiply $-4$ too: $6x^2 - 12x$",
       "fb": "Distribute to every term.",
       "ok": true
      },
      {
       "t": "The sign should be plus",
       "fb": "The minus stays.",
       "ok": false,
       "y": "Changed the sign, although $3x$ is positive."
      }
     ],
     "sol": [
      {
       "p": "The term outside multiplies every term inside the bracket."
      },
      {
       "f": "[[area 2x −4 | 3x | 6x² −12x]]",
       "c": "The 3x multiplies both terms."
      },
      {
       "w": "$3x \\cdot 2x - 3x \\cdot 4 = 6x^2 - 12x$",
       "r": "Multiply each term.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$a = 3x$, $b = 2x$, $c = 4$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "A value of $1$ for $x$ sends both the question's product and the expansion to $-6$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p3-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Two binomials",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Expand $(g + 4)(g + 11)$.",
       "sol": [
        {
         "p": "An area model gives one box for each of the four products."
        },
        {
         "f": "[[area g 4 | g 11 | g² 4g ; 11g 44]]",
         "c": "Each term of one bracket multiplies each term of the other."
        },
        {
         "w": "$g^2 + 11g + 4g + 44$",
         "r": "Multiply each term by each term.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$g$ and then $4$ multiply $g + 11$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$g^2 + 15g + 44$",
         "r": "Collect like terms.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$11g + 4g$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "With $g = 1$ the model holds $1 + 4 + 11 + 44$ unit squares, and $5 \\times 12$ is also $60$."
        }
       ],
       "ans": "$g^2 + 15g + 44$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f7-p3-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Leading coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Expand $(2w + 5)(6w - 7)$.",
       "sol": [
        {
         "p": "Keep each coefficient and sign inside the four products."
        },
        {
         "f": "[[area 2w 5 | 6w −7 | 12w² 30w ; −14w −35]]",
         "c": ""
        },
        {
         "w": "$12w^2 - 14w + 30w - 35$",
         "r": "Write all four products.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2w$ and $5$ each multiply $6w - 7$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$12w^2 + 16w - 35$",
         "r": "Collect the middle terms.",
         "m": "A1"
        },
        {
         "w": "Check $w = 1$: $(7)(-1) = -7$ and $12 + 16 - 35 = -7$",
         "r": "Test a value.",
         "m": "R1"
        },
        {
         "k": "A second value, $w = 0$, gives $5 \\times (-7) = -35$, which is the constant term."
        }
       ],
       "ans": "$12w^2 + 16w - 35$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f7-p3-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A path",
     "stem": "A patio is $2x$ m by $3x$ m. A path of width $\\dfrac{1}{2}$ m goes all the way around it.\n\n[[geo auto 240 180 | poly 0,0 8,0 8,6 0,6 | part 1,1 7,1 7,5 1,5 | side 1,1 7,1 3x | side 7,1 7,5 2x | side 4,6 4,5 ½ m | name 4,3 patio]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Write the area of patio and path together.",
       "sol": [
        {
         "p": "The path adds its width at both ends of each side, so find the outer sides first."
        },
        {
         "w": "Sides $2x + 1$ and $3x + 1$",
         "r": "The path adds $\\tfrac12$ on both ends.",
         "m": "M1"
        },
        {
         "w": "$(2x + 1)(3x + 1)$",
         "r": "Multiply the outer sides.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = 3x + 1$, $w = 2x + 1$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$6x^2 + 5x + 1$",
         "r": "Multiply out both brackets and collect.",
         "m": "A1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "$2x$ and $1$ each multiply $3x + 1$"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "k": "At $x = 1$ the outer rectangle is $3$ by $4$, and $6 + 5 + 1 = 12$."
        }
       ],
       "ans": "$6x^2 + 5x + 1$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the area of the path alone.",
       "sol": [
        {
         "p": "The path is what remains when the patio is taken out of the outer rectangle."
        },
        {
         "w": "$6x^2 + 5x + 1 - 6x^2$",
         "r": "Subtract the patio area.",
         "m": "M1"
        },
        {
         "w": "$5x + 1$",
         "r": "Work out.",
         "m": "A1",
         "rules": [
          [
           "Like terms",
           "$px^n + qx^n = (p + q)x^n$",
           "$6x^2 - 6x^2$ is $0$"
          ]
         ],
         "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
        },
        {
         "k": "Piece by piece: long strips make $3x$, short strips make $2x$ and the four corners make $1$."
        }
       ],
       "ans": "$5x + 1$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 4,
   "title": "Special products",
   "skills": "Special products of polynomials",
   "topic": "Polynomials",
   "uses": [
    3
   ],
   "goal": "Use the patterns for a perfect square and a difference of squares.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p4-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$(a + b)^2$ equals\n\n[[geo auto 160 160 | poly 0,0 8,0 8,8 0,8 | seg 5,0 5,8 | seg 0,3 8,3 | side 0,8 5,8 a | side 5,8 8,8 b | side 0,3 0,8 a | side 0,0 0,3 b]]",
     "opts": [
      {
       "t": "$a^2 + b^2$",
       "fb": "The two middle products are missing.",
       "ok": false,
       "y": "Squared each part and lost the two rectangles."
      },
      {
       "t": "$2a + 2b$",
       "fb": "Squaring is not doubling.",
       "ok": false,
       "y": "Doubled instead of squaring."
      },
      {
       "t": "$a^2 + ab + b^2$",
       "fb": "There are two $ab$ terms.",
       "ok": false,
       "y": "Counted only one of the two $ab$ rectangles."
      },
      {
       "t": "$a^2 + 2ab + b^2$",
       "fb": "The middle term appears twice.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The picture is a square of side $a + b$, so add the areas of its four parts."
      },
      {
       "f": "[[area a b | a b | a² ab ; ab b²]]",
       "c": "The square with side a + b splits into four parts."
      },
      {
       "w": "$(a+b)(a+b) = a^2 + 2ab + b^2$",
       "r": "Expand the two brackets.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "with a plus sign"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Try side lengths $2$ and $3$: the whole square has area $25$, and the four parts $4 + 6 + 6 + 9$ agree."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p4-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "What is $(m - 11)(m + 11)$?",
     "opts": [
      {
       "t": "$m^2 - 22m - 121$",
       "fb": "The middle terms add to zero.",
       "ok": false,
       "y": "Treated both middle products as negative."
      },
      {
       "t": "$m^2 - 22$",
       "fb": "$11 \\times 11 = 121$.",
       "ok": false,
       "y": "Doubled $11$ instead of squaring it."
      },
      {
       "t": "$m^2 + 121$",
       "fb": "The last product is negative.",
       "ok": false,
       "y": "Made the product of $-11$ and $11$ positive."
      },
      {
       "t": "$m^2 - 121$",
       "fb": "The middle terms cancel.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "The brackets differ only in one sign, so expect the middle terms to cancel."
      },
      {
       "f": "[[area m 11 | m −11 | m² 11m ; −11m −121]]",
       "c": "The two middle terms add to 0."
      },
      {
       "w": "$m^2 + 11m - 11m - 121$",
       "r": "Watch the middle terms cancel.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "$a = m$, $b = 11$"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "At $m = 11$ one bracket is $0$, and $121 - 121 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p4-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $(5v + 6)^2 = 25v^2 + 36$. What is missing?",
     "opts": [
      {
       "t": "The middle term $60v$",
       "fb": "$2 \\cdot 5v \\cdot 6 = 60v$.",
       "ok": true
      },
      {
       "t": "The term $30v$",
       "fb": "There are two such products.",
       "ok": false,
       "y": "Counted only one of the two middle products."
      },
      {
       "t": "Nothing",
       "fb": "Test $v = 1$: $121 \\ne 61$.",
       "ok": false,
       "y": "Squared term by term and saw nothing missing."
      },
      {
       "t": "A minus sign",
       "fb": "Both signs are plus.",
       "ok": false,
       "y": "Looked for a minus sign, although both terms are positive."
      }
     ],
     "sol": [
      {
       "p": "A squared bracket is the bracket times itself, so there are middle terms."
      },
      {
       "f": "[[area 5v 6 | 5v 6 | 25v² 30v ; 30v 36]]",
       "c": "The two middle parts add to 60v."
      },
      {
       "w": "$25v^2 + 60v + 36$",
       "r": "Use the square pattern.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 5v$, $b = 6$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Make $v$ equal to $1$, so the bracket is $11$. Its square, $121$, is the sum $25 + 60 + 36$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p4-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Use a pattern",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Expand $(x + 5)^2$.",
       "sol": [
        {
         "p": "This is a sum squared, so the result has three terms."
        },
        {
         "f": "[[area x 5 | x 5 | x² 5x ; 5x 25]]",
         "c": ""
        },
        {
         "w": "$x^2 + 2(5x) + 25$",
         "r": "Use $a^2 + 2ab + b^2$.",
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
         "w": "$x^2 + 10x + 25$",
         "r": "Work out the middle term.",
         "m": "A1"
        },
        {
         "k": "A square of side $10$ comes from $x = 5$, and its parts $25 + 50 + 25$ fill it exactly."
        }
       ],
       "ans": "$x^2 + 10x + 25$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f7-p4-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Minus signs",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Expand $(4k - 3)^2$.",
       "sol": [
        {
         "p": "A difference squared has a negative middle term and a positive last term."
        },
        {
         "f": "[[area 4k −3 | 4k −3 | 16k² −12k ; −12k 9]]",
         "c": ""
        },
        {
         "w": "$(4k)^2 - 2(4k)(3) + 3^2$",
         "r": "Use $a^2 - 2ab + b^2$.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "with a minus sign: $a = 4k$, $b = 3$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$16k^2 - 24k + 9$",
         "r": "Work out each term.",
         "m": "A1"
        },
        {
         "k": "When $k$ is $1$ the bracket is $1$, so the three terms must also combine to $1$: $16 - 24 + 9$."
        }
       ],
       "ans": "$16k^2 - 24k + 9$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Expand $(2y - 9)(2y + 9)$.",
       "sol": [
        {
         "p": "The same two terms appear with opposite signs, which is the shortcut for a sum times a difference."
        },
        {
         "w": "$(2y)^2 - 9^2$",
         "r": "Use the difference of squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 2y$, $b = 9$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$4y^2 - 81$",
         "r": "Square each term.",
         "m": "A1"
        },
        {
         "k": "Take $y = 5$: the factors are $1$ and $19$, and $100 - 81$ gives the same $19$."
        }
       ],
       "ans": "$4y^2 - 81$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f7-p4-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Use patterns",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Expand $\\left(\\dfrac12 x + 6\\right)^2$.",
       "sol": [
        {
         "p": "The fraction changes nothing about the method. This is still a sum squared."
        },
        {
         "f": "[[area ½x 6 | ½x 6 | ¼x² 3x ; 3x 36]]",
         "c": "The two middle boxes are equal, which is why the pattern has a $2$."
        },
        {
         "w": "$\\dfrac14 x^2 + 2 \\cdot \\dfrac12 x \\cdot 6 + 36$",
         "r": "Use the square pattern.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = \\dfrac12 x$, $b = 6$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$\\dfrac14 x^2 + 6x + 36$",
         "r": "Work out the middle term.",
         "m": "A1"
        },
        {
         "k": "Half of $2$ plus $6$ is $7$, and $7^2$ equals $1 + 12 + 36$."
        }
       ],
       "ans": "$\\dfrac14 x^2 + 6x + 36$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find $98 \\times 102$ without a calculator.",
       "sol": [
        {
         "p": "Both numbers are the same distance from $100$, one below and one above."
        },
        {
         "w": "$(100 - 2)(100 + 2) = 10000 - 4$",
         "r": "Write as a difference of squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 100$, $b = 2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$9996$",
         "r": "Subtract.",
         "m": "A1"
        },
        {
         "k": "Another split: $98 \\times 100 + 98 \\times 2 = 9800 + 196 = 9996$."
        }
       ],
       "ans": "$9996$"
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
   "title": "Equations in factored form",
   "skills": "Solving polynomial equations in factored form",
   "topic": "Factoring",
   "uses": [
    3
   ],
   "goal": "If a product is zero, one of its factors is zero.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p5-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "The zero-product property says that if $ab = 0$ then",
     "opts": [
      {
       "t": "$a = 0$ and $b = 0$",
       "fb": "One is enough.",
       "ok": false,
       "y": "Required both factors to be zero."
      },
      {
       "t": "$a = 1$",
       "fb": "Then $b = 0$ anyway.",
       "ok": false,
       "y": "Chose a value that does not make the product zero."
      },
      {
       "t": "$a = -b$",
       "fb": "This is for a sum of zero.",
       "ok": false,
       "y": "Mixed up a zero product with a zero sum."
      },
      {
       "t": "$a = 0$ or $b = 0$",
       "fb": "At least one factor is zero.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Ask how a product of two numbers can come out as zero."
      },
      {
       "w": "A product is zero only if a factor is zero",
       "r": "Recall the property.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the two numbers are $a$ and $b$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "One zero is enough: $0 \\times 7 = 0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p5-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "The solutions of $4t(t + 9) = 0$ are",
     "opts": [
      {
       "t": "$t = -9$ only",
       "fb": "$4t = 0$ also works.",
       "ok": false,
       "y": "Lost the solution that comes from the factor $4t$."
      },
      {
       "t": "$t = 0$ and $t = -9$",
       "fb": "Each factor is set to zero.",
       "ok": true
      },
      {
       "t": "$t = 0$ and $t = 9$",
       "fb": "$t + 9 = 0$ gives $-9$.",
       "ok": false,
       "y": "Copied the $9$ without changing its sign."
      },
      {
       "t": "$t = 4$ and $t = -9$",
       "fb": "$4$ is never zero.",
       "ok": false,
       "y": "Treated the number $4$ as a solution."
      }
     ],
     "sol": [
      {
       "p": "The left side is already a product, so each factor containing $t$ can be zero."
      },
      {
       "w": "$4t = 0$ or $t + 9 = 0$",
       "r": "Set each factor to zero.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $4t$ and $t + 9$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At $t = -9$ the bracket is $0$, and at $t = 0$ the factor $4t$ is $0$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p5-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student solves $(x - 3)(x + 1) = 5$ by writing $x - 3 = 5$. What is wrong?",
     "opts": [
      {
       "t": "The second factor should equal $5$",
       "fb": "Neither factor has to be $5$.",
       "ok": false,
       "y": "Expected the other factor to take the $5$."
      },
      {
       "t": "The property works only when the product is zero",
       "fb": "Rearrange to $\\ldots = 0$ first.",
       "ok": true
      },
      {
       "t": "$x = 8$ is correct",
       "fb": "Then $(5)(9) = 45$.",
       "ok": false,
       "y": "Accepted $x = 8$, where the product is $45$."
      },
      {
       "t": "Nothing is wrong",
       "fb": "Many factor pairs give $5$.",
       "ok": false,
       "y": "Assumed that one factor must equal the product."
      }
     ],
     "sol": [
      {
       "p": "Splitting into separate factors works only when one side is zero."
      },
      {
       "f": "[[plot -4 6 -6 12 | grid | fn x^2-2*x-3 | ha 5 | pt 4,5 se (4, 5) | pt -2,5 sw (−2, 5)]]",
       "c": "The solutions are where $y = (x - 3)(x + 1)$ reaches a height of $5$, not where it crosses the axis."
      },
      {
       "w": "$x^2 - 2x - 8 = 0$, then factor",
       "r": "Make one side zero first.",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "it needs a product equal to $0$, not to $5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "The new form is $(x - 4)(x + 2)$, and $x = 4$ gives $1 \\times 5 = 5$ in the question."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p5-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Solve $(w + 8)(w - 5) = 0$.",
       "sol": [
        {
         "p": "The equation is already a product equal to zero, so split it."
        },
        {
         "w": "$w + 8 = 0$ or $w - 5 = 0$",
         "r": "Set each factor to zero.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $w + 8$ and $w - 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$w = -8$ or $w = 5$",
         "r": "Solve each.",
         "m": "A1"
        },
        {
         "f": "[[plot -11 8 -50 20 | grid | fn x^2+3*x-40 | pt -8,0 ne (−8, 0) | pt 5,0 nw (5, 0)]]",
         "c": "The graph of $y = (x + 8)(x - 5)$ crosses the $x$-axis at the solutions."
        },
        {
         "k": "$w = -8$ makes the first bracket $0$, and $w = 5$ the second."
        }
       ],
       "ans": "$w = -8, 5$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f7-p5-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $(3x - 5)(2x + 7) = 0$.",
       "sol": [
        {
         "p": "A product equal to zero breaks into two small linear equations."
        },
        {
         "w": "$3x - 5 = 0$ or $2x + 7 = 0$",
         "r": "Set each factor to zero.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $3x - 5$ and $2x + 7$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = \\dfrac53$",
         "r": "Solve the first.",
         "m": "A1"
        },
        {
         "w": "$x = -\\dfrac72$",
         "r": "Solve the second.",
         "m": "A1"
        },
        {
         "f": "[[plot -5 3.5 -50 20 | grid | fn (3*x-5)*(2*x+7) | pt -3.5,0 ne (−7/2, 0) | pt 1.6667,0 nw (5/3, 0)]]",
         "c": "Each factor gives one place where the graph crosses the $x$-axis."
        },
        {
         "k": "Each root empties its own bracket: $3 \\cdot \\dfrac53 - 5 = 0$, then $2 \\cdot \\left(-\\dfrac72\\right) + 7 = 0$."
        }
       ],
       "ans": "$x = \\dfrac53, -\\dfrac72$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f7-p5-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A tunnel",
     "stem": "A tunnel entrance is modeled by $y = -\\dfrac{1}{3}(x - 1)(x - 7)$, with $y$ in meters and the ground along the $x$-axis.\n\n[[plot 0 8 0 4 | noxt | noyt | fn -1/3*(x-1)(x-7) ; 1 7 | xl ground]]",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Find the width of the tunnel at ground level.",
       "sol": [
        {
         "p": "Ground level means height zero, and the factored form shows where that happens."
        },
        {
         "w": "$x = 1$ or $x = 7$",
         "r": "Set $y = 0$.",
         "m": "M1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$-\\dfrac13$ is not $0$, so a bracket is $0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "Width $6$ m",
         "r": "Subtract the two values.",
         "m": "A1"
        },
        {
         "k": "Each end is $3$ m from the middle, $x = 4$."
        }
       ],
       "ans": "$6$ m"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Find the height at the middle.",
       "sol": [
        {
         "p": "A parabola is symmetric, so its middle is halfway between the two ground points."
        },
        {
         "w": "$x = 4$: $y = -\\dfrac13 (3)(-3)$",
         "r": "The middle is halfway between the zeros.",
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
         "w": "$3$ m",
         "r": "Work out the value.",
         "m": "A1"
        },
        {
         "f": "[[plot 0 8 0 4 | grid | fn -1/3*(x-1)(x-7) ; 1 7 | pt 1,0 ne (1, 0) | pt 7,0 nw (7, 0) | pt 4,3 n (4, 3)]]",
         "c": ""
        },
        {
         "k": "At $x = 3$ and $x = 5$ the height is $\\dfrac83$ m, a little under the middle."
        }
       ],
       "ans": "$3$ m"
      }
     ],
     "marks": 4
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 6,
   "title": "Factoring out the GCF",
   "skills": "Factoring polynomials using the GCF",
   "topic": "Factoring",
   "uses": [
    5
   ],
   "goal": "Take out the greatest common factor of the numbers and the variables.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p6-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "The greatest common factor of $7c^3$ and $42c$ is",
     "opts": [
      {
       "t": "$7c^3$",
       "fb": "$42c$ has only one $c$.",
       "ok": false,
       "y": "Used the higher power of $c$ instead of the lower."
      },
      {
       "t": "$7c$",
       "fb": "$7$ divides both numbers and $c$ is in both.",
       "ok": true
      },
      {
       "t": "$42c$",
       "fb": "$7c^3$ is not divisible by $42$.",
       "ok": false,
       "y": "Chose a whole term that does not divide the other."
      },
      {
       "t": "$c$",
       "fb": "$7$ also divides both.",
       "ok": false,
       "y": "Took the variable and forgot the number."
      }
     ],
     "sol": [
      {
       "p": "Handle the number and the variable separately: the largest shared number and the lowest shared power."
      },
      {
       "w": "$\\gcd(7, 42) = 7$ and lowest power $c^1$",
       "r": "Take the largest number and lowest power.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "the numbers are $7$ and $42$, the powers $c^3$ and $c$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "Dividing gives $c^2$ and $6$, which share nothing more."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p6-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Factor $5p - 35$.",
     "opts": [
      {
       "t": "$7(p - 5)$",
       "fb": "$7$ does not divide $5p$.",
       "ok": false,
       "y": "Chose a factor that does not divide $5p$."
      },
      {
       "t": "$5p(1 - 7)$",
       "fb": "$35$ has no $p$.",
       "ok": false,
       "y": "Took $p$ out of a term that has no $p$."
      },
      {
       "t": "$5(p - 35)$",
       "fb": "$35$ must be divided by $5$ too.",
       "ok": false,
       "y": "Divided only the first term by $5$."
      },
      {
       "t": "$5(p - 7)$",
       "fb": "$5 \\times p = 5p$ and $5 \\times (-7) = -35$.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Both terms share a number, but only one has $p$, so only the number comes out."
      },
      {
       "f": "[[area p −7 | 5 | 5p −35]]",
       "c": "The common factor goes on the side."
      },
      {
       "w": "$5p - 35 = 5(p - 7)$",
       "r": "Divide each term by $5$.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$5$ divides both $5p$ and $35$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "Multiply the $5$ back in to recover $5p - 35$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p6-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $4x^2 + 4x$ as $4x(x)$. What is missing?",
     "opts": [
      {
       "t": "The $+1$ inside: $4x(x + 1)$",
       "fb": "$4x \\div 4x = 1$.",
       "ok": true
      },
      {
       "t": "A second $x$ outside",
       "fb": "Then the factor does not divide $4x$.",
       "ok": false,
       "y": "Took out more than the second term contains."
      },
      {
       "t": "A $4$ inside",
       "fb": "$4x \\cdot 4 = 16x$.",
       "ok": false,
       "y": "Put a $4$ inside again, which gives $16x$."
      },
      {
       "t": "Nothing",
       "fb": "$4x \\cdot x = 4x^2$ only.",
       "ok": false,
       "y": "Thought $4x$ times $x$ already gives both terms."
      }
     ],
     "sol": [
      {
       "p": "When a whole term is taken out, something must stay behind in the bracket."
      },
      {
       "f": "[[area x 1 | 4x | 4x² 4x]]",
       "c": "The second part has area 4x, so its width is 1, not 0."
      },
      {
       "w": "$4x(x + 1) = 4x^2 + 4x$",
       "r": "Check by expanding.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$4x \\div 4x = 1$ stays inside the bracket"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "k": "At $x = 1$: $4x(x)$ is $4$, but $4x^2 + 4x$ is $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p6-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $26b^2 + 39$.",
       "sol": [
        {
         "p": "Both coefficients are multiples of one number, and only one term has $b$."
        },
        {
         "f": "[[area 2b² 3 | 13 | 26b² 39]]",
         "c": ""
        },
        {
         "w": "GCF $13$",
         "r": "Find the largest number dividing both.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$26 = 13 \\cdot 2$ and $39 = 13 \\cdot 3$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$13(2b^2 + 3)$",
         "r": "Divide each term by $13$.",
         "m": "A1"
        },
        {
         "k": "Sharing $13$ back over the bracket rebuilds $26b^2$ and $39$."
        }
       ],
       "ans": "$13(2b^2 + 3)$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f7-p6-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor and solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $5n^2 + 35n$.",
       "sol": [
        {
         "p": "Look for what the two terms share, in the numbers and in the letters."
        },
        {
         "f": "[[area n 7 | 5n | 5n² 35n]]",
         "c": "The common factor $5n$ goes on the side."
        },
        {
         "w": "GCF $5n$",
         "r": "Include the variable.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$5n^2 = 5n \\cdot n$ and $35n = 5n \\cdot 7$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$5n(n + 7)$",
         "r": "Divide each term by $5n$.",
         "m": "A1"
        },
        {
         "k": "Set $n = 1$: the factored form $5 \\times 8$ and the sum $5 + 35$ are both $40$."
        }
       ],
       "ans": "$5n(n + 7)$"
      },
      {
       "label": "b",
       "marks": 3,
       "text": "Solve $4q^2 = 28q$.",
       "sol": [
        {
         "p": "Bring everything to one side, so that factoring can give every solution."
        },
        {
         "w": "$4q^2 - 28q = 0$",
         "r": "Move everything to one side.",
         "m": "M1"
        },
        {
         "w": "$4q(q - 7) = 0$",
         "r": "Factor out the GCF.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$4q$ divides $4q^2$ and $28q$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$q = 0$ or $q = 7$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $4q$ and $q - 7$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "f": "[[plot -2 9 -55 20 | grid | fn 4*x^2-28*x | pt 0,0 ne | pt 7,0 nw (7, 0)]]",
         "c": "The graph of $y = 4x^2 - 28x$ has two $x$-intercepts, so there are two solutions."
        },
        {
         "k": "Both roots satisfy the original equation: $7$ gives $196$ on each side, and $0$ gives nothing on each side."
        }
       ],
       "ans": "$q = 0, 7$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f7-p6-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Higher powers",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $8v^3 = -24v^2$.",
       "sol": [
        {
         "p": "Do not divide by the variable. Make one side zero and take out what the terms share."
        },
        {
         "w": "$8v^3 + 24v^2 = 0$",
         "r": "Move everything to one side.",
         "m": "M1"
        },
        {
         "w": "$8v^2 (v + 3) = 0$",
         "r": "Factor out the GCF.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$8v^2$ uses the lower power of $v$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$v = 0$ or $v = -3$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $8v^2$ and $v + 3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "Put $-3$ into each side of the question, and both come out as $-216$."
        }
       ],
       "ans": "$v = 0, -3$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Why is it wrong to divide both sides by $8v^2$ at the start?",
       "sol": [
        {
         "p": "Dividing is allowed only by a number that is not zero."
        },
        {
         "w": "$v^2$ could be $0$",
         "r": "Look at what is being divided.",
         "m": "M1"
        },
        {
         "w": "The solution $v = 0$ would be lost",
         "r": "State the effect.",
         "m": "R1"
        },
        {
         "k": "Dividing first leaves only $v = -3$, yet $v = 0$ makes both sides $0$."
        }
       ],
       "ans": "It loses $v = 0$"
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
   "title": "Factoring x² + bx + c",
   "skills": "Factoring $x^2 + bx + c$",
   "topic": "Factoring",
   "uses": [
    6
   ],
   "goal": "Find two numbers with the right sum and product.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p7-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To factor $k^2 + 8k + 12$, find two numbers that",
     "opts": [
      {
       "t": "multiply to $8$ and add to $12$",
       "fb": "$12$ is the product.",
       "ok": false,
       "y": "Took $8$ as the product and $12$ as the sum."
      },
      {
       "t": "multiply to $12$ and add to $8$",
       "fb": "These are $2$ and $6$.",
       "ok": true
      },
      {
       "t": "are both $4$",
       "fb": "Their product would be $16$.",
       "ok": false,
       "y": "Halved $8$ without checking the product."
      },
      {
       "t": "add to $12$ and multiply to $8$",
       "fb": "The sum and product are swapped.",
       "ok": false,
       "y": "Swapped the jobs of the sum and the product."
      }
     ],
     "sol": [
      {
       "p": "Expanding two brackets shows where the sum and the product of the numbers end up."
      },
      {
       "f": "[[area k 6 | k 2 | k² 6k ; 2k 12]]",
       "c": "6 and 2 multiply to 12, and 6k + 2k = 8k."
      },
      {
       "w": "$(k + 2)(k + 6)$",
       "r": "Match the sum and product.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "$p = 2$, $q = 6$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "The pair passes both tests, because $2 \\times 6$ is $12$ while $2 + 6$ is $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p7-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Factor $p^2 - 5p - 36$.",
     "opts": [
      {
       "t": "$(p - 9)(p - 4)$",
       "fb": "The product would be positive.",
       "ok": false,
       "y": "Made both numbers negative, so the product is positive."
      },
      {
       "t": "$(p + 9)(p - 4)$",
       "fb": "The sum would be $+5$.",
       "ok": false,
       "y": "Put the two signs the wrong way round."
      },
      {
       "t": "$(p - 9)(p + 4)$",
       "fb": "$-9 \\times 4 = -36$ and $-9 + 4 = -5$.",
       "ok": true
      },
      {
       "t": "$(p - 18)(p + 2)$",
       "fb": "The sum would be $-16$.",
       "ok": false,
       "y": "Matched the product but not the sum."
      }
     ],
     "sol": [
      {
       "p": "The product is negative, so the two numbers have opposite signs, and they add to $-5$."
      },
      {
       "f": "[[area p −9 | p 4 | p² −9p ; 4p −36]]",
       "c": ""
      },
      {
       "w": "$-9 \\cdot 4 = -36$, $-9 + 4 = -5$",
       "r": "Check the product and sum.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the two numbers are $-9$ and $4$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "A root of one factor should be a root of the trinomial: $81 - 45 - 36$ is zero."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p7-m3",
     "type": "mcq",
     "kind": "Conclusion",
     "stem": "If $c < 0$ in $x^2 + bx + c = (x + m)(x + n)$, then",
     "opts": [
      {
       "t": "both are positive",
       "fb": "The product would be positive.",
       "ok": false,
       "y": "Expected two positives to give a negative."
      },
      {
       "t": "$m$ and $n$ have opposite signs",
       "fb": "Only then is the product negative.",
       "ok": true
      },
      {
       "t": "one is zero",
       "fb": "The product would be zero.",
       "ok": false,
       "y": "Allowed a zero, which would make $c$ equal to $0$."
      },
      {
       "t": "both are negative",
       "fb": "The product would be positive.",
       "ok": false,
       "y": "Forgot that two negatives multiply to a positive."
      }
     ],
     "sol": [
      {
       "p": "The constant $c$ is the product of $m$ and $n$, so ask when a product is negative."
      },
      {
       "w": "$mn = c < 0$",
       "r": "Think about signs in a product.",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the constant term is the product $mn$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "In $(x + 5)(x - 2)$ the constant is $-10$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p7-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Factor",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $y^2 - 11y + 24$.",
       "sol": [
        {
         "p": "The product is positive and the sum negative, so both numbers are negative."
        },
        {
         "f": "[[area y −3 | y −8 | y² −3y ; −8y 24]]",
         "c": ""
        },
        {
         "w": "$-3 \\cdot -8 = 24$ and $-3 - 8 = -11$",
         "r": "Find the two numbers.",
         "m": "M1"
        },
        {
         "w": "$(y - 3)(y - 8)$",
         "r": "Write the factors.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "the numbers are $-3$ and $-8$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "The factor $y - 3$ says $y = 3$ gives zero, and $9 - 33 + 24$ agrees."
        }
       ],
       "ans": "$(y - 3)(y - 8)$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f7-p7-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $t^2 - 6 = 34 - 3t$.",
       "sol": [
        {
         "p": "Gather every term on one side first, because factoring needs zero on the other side."
        },
        {
         "w": "$t^2 + 3t - 40 = 0$",
         "r": "Move everything to one side.",
         "m": "M1"
        },
        {
         "f": "[[area t 8 | t −5 | t² 8t ; −5t −40]]",
         "c": "Find two numbers with product $-40$ and sum $3$."
        },
        {
         "w": "$(t + 8)(t - 5) = 0$",
         "r": "Write the left side as a product.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$8 \\times (-5) = -40$ and $8 + (-5) = 3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$t = -8$ or $t = 5$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $t + 8$ and $t - 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "In the question, $t = 5$ makes both sides $19$, and $t = -8$ makes both $58$."
        }
       ],
       "ans": "$t = -8, 5$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f7-p7-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "A rectangle",
     "stem": "A rectangle is $(x - 6)$ cm by $(x - 2)$ cm and has area $45$ cm².\n\n[[geo auto 230 130 | poly 0,0 9,0 9,5 0,5 | side 9,0 0,0 (x − 2) cm | side 9,5 9,0 (x − 6) cm | name 4.5,2.5 45 cm²]]",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Find $x$.",
       "sol": [
        {
         "p": "Area is the product of the sides, which gives an equation. Afterwards, see that both sides are positive."
        },
        {
         "w": "$x^2 - 8x + 12 = 45$",
         "r": "Multiply the sides and set equal to the area.",
         "m": "M1",
         "rules": [
          [
           "Area of a rectangle",
           "$A = lw$",
           "$l = x - 2$, $w = x - 6$"
          ]
         ],
         "y": "The unit squares fit in $w$ rows of $l$ squares each."
        },
        {
         "w": "$(x - 11)(x + 3) = 0$",
         "r": "Move $45$ over and factor.",
         "m": "M1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "for $x^2 - 8x - 33$ the numbers are $-11$ and $3$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "w": "$x = 11$",
         "r": "Reject $x = -3$, which gives negative sides.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "$x = 11$ or $x = -3$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "With $x = 11$ the sides are $5$ cm and $9$ cm, and $5 \\times 9 = 45$."
        }
       ],
       "ans": "$x = 11$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "For which whole numbers $b > 0$ does $x^2 + bx + 12$ factor with integers?",
       "sol": [
        {
         "p": "The two numbers in the brackets must multiply to $12$, and $b$ is their sum."
        },
        {
         "w": "Factor pairs of $12$: $(1, 12), (2, 6), (3, 4)$",
         "r": "List the positive pairs.",
         "m": "M1"
        },
        {
         "w": "$b = 13, 8, 7$",
         "r": "Add each pair.",
         "m": "A1",
         "rules": [
          [
           "Factoring a trinomial",
           "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
           "$pq = 12$ and $b = p + q$"
          ]
         ],
         "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
        },
        {
         "k": "Expanding $(x + 1)(x + 12)$ gives middle term $13x$, and the other pairs give $8x$ and $7x$."
        }
       ],
       "ans": "$7, 8, 13$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  },
  {
   "n": 8,
   "title": "Factoring ax² + bx + c",
   "skills": "Factoring $ax^2 + bx + c$",
   "topic": "Factoring",
   "uses": [
    7
   ],
   "goal": "Factor when the leading coefficient is not $1$.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p8-m1",
     "type": "mcq",
     "kind": "First step",
     "stem": "To factor $6x^2 - 5x - 4$, a useful first step is to find two numbers that",
     "opts": [
      {
       "t": "multiply to $-24$ and add to $-5$",
       "fb": "Use $ac = -24$ and $b = -5$.",
       "ok": true
      },
      {
       "t": "multiply to $6$ and add to $-4$",
       "fb": "That mixes the roles.",
       "ok": false,
       "y": "Used the first and last coefficients as sum and product."
      },
      {
       "t": "multiply to $-4$ and add to $-5$",
       "fb": "The leading coefficient must be included.",
       "ok": false,
       "y": "Left out the leading coefficient $6$."
      },
      {
       "t": "multiply to $-5$ and add to $-24$",
       "fb": "Sum and product are swapped.",
       "ok": false,
       "y": "Swapped the sum and the product."
      }
     ],
     "sol": [
      {
       "p": "When the leading coefficient is not $1$, it joins the constant in the product."
      },
      {
       "f": "[[area 2x 1 | 3x −4 | 6x² 3x ; −8x −4]]",
       "c": "The two middle boxes, $3x$ and $-8x$, add to $-5x$. Their numbers multiply to $-24$."
      },
      {
       "w": "$ac = 6(-4) = -24$",
       "r": "Multiply the outer coefficients.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$a = 6$, $b = -5$, $c = -4$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "k": "The pair $-8$ and $3$ works: $(-8)(3) = -24$ and $-8 + 3 = -5$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p8-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Factor $6m^2 + 15m + 9$ completely.",
     "opts": [
      {
       "t": "$3(2m + 1)(m + 3)$",
       "fb": "This gives $21m$ in the middle.",
       "ok": false,
       "y": "Swapped the constants, which changes the middle term."
      },
      {
       "t": "$3(2m + 3)(m + 1)$",
       "fb": "Take out $3$ first, then factor.",
       "ok": true
      },
      {
       "t": "$(6m + 9)(m + 1)$",
       "fb": "A factor of $3$ is still inside.",
       "ok": false,
       "y": "Stopped with a common $3$ still inside one bracket."
      },
      {
       "t": "$(3m + 3)(2m + 3)$",
       "fb": "A factor of $3$ is still inside.",
       "ok": false,
       "y": "Shared out the $6$ and left a $3$ in each bracket."
      }
     ],
     "sol": [
      {
       "p": "\"Completely\" means taking out any common number first, then factoring what is left."
      },
      {
       "w": "$3(2m^2 + 5m + 3)$",
       "r": "Take out the common factor first.",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$3$ divides $6$, $15$ and $9$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$3(2m + 3)(m + 1)$",
       "r": "Factor the trinomial.",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$pq = 6$ and $p + q = 5$ give $2$ and $3$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "k": "Substituting $m = 1$ into the factors gives $3 \\times 5 \\times 2$, the same $30$ as the original."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p8-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student factors $2x^2 + 7x + 3$ as $(2x + 3)(x + 1)$. What is wrong?",
     "opts": [
      {
       "t": "Nothing is wrong",
       "fb": "Expanding gives $2x^2 + 5x + 3$.",
       "ok": false,
       "y": "Checked the two ends and not the middle term."
      },
      {
       "t": "The first terms are wrong",
       "fb": "$2x \\cdot x = 2x^2$.",
       "ok": false,
       "y": "Blamed the first terms, which multiply correctly."
      },
      {
       "t": "The middle term is then $5x$; it should be $(2x + 1)(x + 3)$",
       "fb": "Check the outer and inner products.",
       "ok": true
      },
      {
       "t": "The last terms are wrong",
       "fb": "$3 \\times 1 = 3$ is correct.",
       "ok": false,
       "y": "Blamed the last terms, which multiply correctly."
      }
     ],
     "sol": [
      {
       "p": "A factoring is right only if expanding it gives back all three terms."
      },
      {
       "f": "[[area 2x 1 | x 3 | 2x² x ; 6x 3]]",
       "c": "The middle parts add to 7x."
      },
      {
       "w": "$(2x + 1)(x + 3) = 2x^2 + 7x + 3$",
       "r": "Expand to check.",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "the middle term is $6x + x$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "The student's product gives $10$ at $x = 1$, but the expression gives $12$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p8-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Prime leading coefficient",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $5a^2 + 13a - 6$.",
       "sol": [
        {
         "p": "With a leading $5$, find the pair from the product $ac$ and the sum $b$, then group."
        },
        {
         "f": "[[area 5a −2 | a 3 | 5a² −2a ; 15a −6]]",
         "c": "The four parts add to 5a² + 13a − 6."
        },
        {
         "w": "$ac = -30$; use $15$ and $-2$",
         "r": "Find the pair with sum $13$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "the product is $5 \\cdot (-6)$ and the sum is $13$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$5a^2 + 15a - 2a - 6$",
         "r": "Split the middle term.",
         "m": "M1"
        },
        {
         "w": "$(5a - 2)(a + 3)$",
         "r": "Factor by grouping.",
         "m": "A1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "$5a(a + 3) - 2(a + 3)$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "k": "At $a = -3$: $45 - 39 - 6 = 0$, as the bracket $a + 3$ predicts."
        }
       ],
       "ans": "$(5a - 2)(a + 3)$"
      }
     ],
     "marks": 3
    },
    {
     "id": "f7-p8-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Factor and solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 4,
       "text": "Solve $6x^2 + 10x - 4 = 0$.",
       "sol": [
        {
         "p": "All three terms are even, and taking out that $2$ makes the numbers smaller."
        },
        {
         "w": "$2(3x^2 + 5x - 2) = 0$",
         "r": "Take out the common factor.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2$ divides $6$, $10$ and $4$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "f": "[[area 3x −1 | x 2 | 3x² −x ; 6x −2]]",
         "c": "The middle boxes add to $5x$."
        },
        {
         "w": "$2(3x - 1)(x + 2) = 0$",
         "r": "Factor the trinomial.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$pq = -6$ and $p + q = 5$ give $6$ and $-1$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "w": "$x = \\dfrac13$",
         "r": "Set $3x - 1 = 0$.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factor $2$ is never $0$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$x = -2$",
         "r": "Set $x + 2 = 0$.",
         "m": "A1"
        },
        {
         "k": "Put $x = -2$ back: the three terms come to $24$, $-20$ and $-4$, which cancel."
        }
       ],
       "ans": "$x = \\tfrac13, -2$"
      }
     ],
     "marks": 4
    },
    {
     "id": "f7-p8-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Harder coefficients",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $12x^2 - 11x - 5 = 0$.",
       "sol": [
        {
         "p": "Multiply the outer coefficients, search for two numbers, then group."
        },
        {
         "w": "$ac = -60$; use $-15$ and $4$",
         "r": "Find the pair with sum $-11$.",
         "m": "M1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$a = 12$, $b = -11$, $c = -5$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "f": "[[area 4x −5 | 3x 1 | 12x² −15x ; 4x −5]]",
         "c": "The middle boxes are the $-15x$ and the $4x$."
        },
        {
         "w": "$(3x + 1)(4x - 5) = 0$",
         "r": "Group and factor.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "$3x(4x - 5) + 1(4x - 5)$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$x = -\\dfrac13$ or $x = \\dfrac54$",
         "r": "Set each factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $3x + 1$ and $4x - 5$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "Expanding returns $12x^2 - 15x + 4x - 5$, which is $12x^2 - 11x - 5$."
        }
       ],
       "ans": "$x = -\\tfrac13, \\tfrac54$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Factor $-2x^2 + 5x + 3$.",
       "sol": [
        {
         "p": "A negative leading term is easier to handle once $-1$ is taken out."
        },
        {
         "w": "$-(2x^2 - 5x - 3)$",
         "r": "Take out $-1$ first.",
         "m": "M1",
         "rules": [
          [
           "Distributive property",
           "$a(b \\pm c) = ab \\pm ac$",
           "every sign inside the bracket changes"
          ]
         ],
         "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
        },
        {
         "w": "$-(2x + 1)(x - 3)$",
         "r": "Factor the trinomial.",
         "m": "A1",
         "rules": [
          [
           "Splitting the middle term",
           "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
           "$pq = -6$ and $p + q = -5$ give $-6$ and $1$"
          ]
         ],
         "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
        },
        {
         "k": "Compare at $x = 1$: the trinomial makes $6$, and so does the negative of $3 \\times (-2)$."
        }
       ],
       "ans": "$-(2x + 1)(x - 3)$"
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
   "title": "Factoring special products",
   "skills": "Factoring special products",
   "topic": "Factoring",
   "uses": [
    4,
    8
   ],
   "goal": "Recognize differences of squares and perfect square trinomials, and factor by grouping.",
   "blocks": [],
   "graphs": {},
   "qs": [
    {
     "id": "f7-p9-m1",
     "type": "mcq",
     "kind": "Definition",
     "stem": "$a^2 - b^2$ factors as",
     "opts": [
      {
       "t": "$(a + b)^2$",
       "fb": "That gives plus signs.",
       "ok": false,
       "y": "Used the square of a sum, which has only plus signs."
      },
      {
       "t": "it does not factor",
       "fb": "A difference of squares factors.",
       "ok": false,
       "y": "Mixed it up with a sum of squares."
      },
      {
       "t": "$(a - b)^2$",
       "fb": "That gives a middle term.",
       "ok": false,
       "y": "Used the square of a difference, which has a middle term."
      },
      {
       "t": "$(a - b)(a + b)$",
       "fb": "The middle terms cancel.",
       "ok": true
      }
     ],
     "sol": [
      {
       "p": "Think of the product whose two middle terms cancel."
      },
      {
       "w": "$a^2 - b^2 = (a-b)(a+b)$",
       "r": "Recall the pattern.",
       "rules": [
        [
         "Difference of squares",
         "$(a + b)(a - b) = a^2 - b^2$",
         "read from right to left"
        ]
       ],
       "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
      },
      {
       "k": "Numbers agree: taking $3^2$ from $5^2$ leaves $16$, which is the product of $2$ and $8$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p9-m2",
     "type": "mcq",
     "kind": "Key idea",
     "stem": "Factor $z^2 - 22z + 121$.",
     "opts": [
      {
       "t": "$(z + 11)^2$",
       "fb": "The middle term would be $+22z$.",
       "ok": false,
       "y": "Chose plus signs, which gives a positive middle term."
      },
      {
       "t": "$(z - 11)(z + 11)$",
       "fb": "That gives $z^2 - 121$.",
       "ok": false,
       "y": "Used a difference of squares, which has no middle term."
      },
      {
       "t": "$(z - 11)^2$",
       "fb": "$2 \\times 11 = 22$ and $11^2 = 121$.",
       "ok": true
      },
      {
       "t": "$(z - 22)(z - 6)$",
       "fb": "The sum is $-28$.",
       "ok": false,
       "y": "Split $121$ badly, so the sum is wrong."
      }
     ],
     "sol": [
      {
       "p": "The end terms are squares, so test whether the middle is twice the product of their roots."
      },
      {
       "f": "[[area z −11 | z −11 | z² −11z ; −11z 121]]",
       "c": ""
      },
      {
       "w": "$(z - 11)^2 = z^2 - 22z + 121$",
       "r": "Match the square pattern.",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = z$, $b = 11$, with a minus sign"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "A repeated root at $11$ is expected, and $121 - 242 + 121$ does vanish."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p9-m3",
     "type": "mcq",
     "kind": "Common mistake",
     "stem": "A student writes $x^2 + 81 = (x + 9)(x - 9)$. What is wrong?",
     "opts": [
      {
       "t": "The answer should be $(x + 9)^2$",
       "fb": "That has a middle term.",
       "ok": false,
       "y": "Replaced it with a square, which has a middle term."
      },
      {
       "t": "The numbers should be $81$",
       "fb": "$9^2 = 81$.",
       "ok": false,
       "y": "Used $81$ itself instead of its square root."
      },
      {
       "t": "That product is $x^2 - 81$; a sum of squares does not factor this way",
       "fb": "Check by expanding.",
       "ok": true
      },
      {
       "t": "Nothing is wrong",
       "fb": "The signs matter.",
       "ok": false,
       "y": "Did not expand the factors to test the sign."
      }
     ],
     "sol": [
      {
       "p": "Expand the student's product and compare it with where they started."
      },
      {
       "w": "$(x+9)(x-9) = x^2 - 81$",
       "r": "Expand the factors.",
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
       "k": "At $x = 0$ the expression is $81$, but the student's product is $-81$."
      }
     ],
     "marks": 1
    },
    {
     "id": "f7-p9-f1",
     "type": "frq",
     "level": "Basic",
     "title": "Difference of squares",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 2,
       "text": "Factor $w^2 - 100$.",
       "sol": [
        {
         "p": "Two squares with a minus sign between them."
        },
        {
         "w": "$w^2 - 10^2$",
         "r": "Write both as squares.",
         "m": "M1"
        },
        {
         "w": "$(w - 10)(w + 10)$",
         "r": "Use the pattern.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = w$, $b = 10$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "Either root works, for example $10^2 - 100$ leaves nothing."
        }
       ],
       "ans": "$(w - 10)(w + 10)$"
      }
     ],
     "marks": 2
    },
    {
     "id": "f7-p9-f2",
     "type": "frq",
     "level": "On-level",
     "title": "Solve",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Solve $16u^2 - 49 = 0$.",
       "sol": [
        {
         "p": "Both terms are perfect squares and they are subtracted, so it factors at once."
        },
        {
         "w": "$(4u - 7)(4u + 7) = 0$",
         "r": "Factor as a difference of squares.",
         "m": "M1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 4u$, $b = 7$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "w": "$u = \\dfrac74$",
         "r": "Set the first factor to zero.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "the factors are $4u - 7$ and $4u + 7$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "w": "$u = -\\dfrac74$",
         "r": "Set the second factor to zero.",
         "m": "A1"
        },
        {
         "k": "Either value gives $16 \\cdot \\dfrac{49}{16} - 49 = 0$."
        }
       ],
       "ans": "$u = \\pm \\tfrac74$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Solve $h^2 + 16h + 64 = 0$.",
       "sol": [
        {
         "p": "The end terms are squares and the middle term is twice their roots multiplied."
        },
        {
         "w": "$(h + 8)^2 = 0$",
         "r": "Recognize the perfect square.",
         "m": "M1",
         "rules": [
          [
           "Square of a binomial",
           "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
           "$a = h$, $b = 8$"
          ]
         ],
         "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
        },
        {
         "w": "$h = -8$",
         "r": "There is one repeated solution.",
         "m": "A1",
         "rules": [
          [
           "Zero product property",
           "if $pq = 0$, then $p = 0$ or $q = 0$",
           "both factors are $h + 8$"
          ]
         ],
         "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
        },
        {
         "k": "Putting $-8$ into the equation leaves $64 - 128 + 64$, which is zero."
        }
       ],
       "ans": "$h = -8$"
      }
     ],
     "marks": 5
    },
    {
     "id": "f7-p9-f3",
     "type": "frq",
     "level": "Advanced",
     "title": "Grouping",
     "stem": "",
     "parts": [
      {
       "label": "a",
       "marks": 3,
       "text": "Factor $x^3 + 3x^2 - 4x - 12$ completely.",
       "sol": [
        {
         "p": "Four terms suggest grouping in pairs, and \"completely\" means looking again afterwards."
        },
        {
         "w": "$x^2 (x + 3) - 4(x + 3)$",
         "r": "Group the terms in pairs.",
         "m": "M1",
         "rules": [
          [
           "Factoring by grouping",
           "$ax + ay + bx + by = (a + b)(x + y)$",
           "the pairs are $x^3 + 3x^2$ and $-4x - 12$"
          ]
         ],
         "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
        },
        {
         "w": "$(x + 3)(x^2 - 4)$",
         "r": "Take out the common bracket.",
         "m": "M1"
        },
        {
         "w": "$(x + 3)(x - 2)(x + 2)$",
         "r": "Factor the difference of squares.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$x^2 - 4$ is $x^2 - 2^2$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "Test $x = 1$ in the factors: $4$, $-1$ and $3$ multiply to $-12$, matching the four terms."
        }
       ],
       "ans": "$(x + 3)(x - 2)(x + 2)$"
      },
      {
       "label": "b",
       "marks": 2,
       "text": "Factor $8y^2 - 50$ completely.",
       "sol": [
        {
         "p": "Neither term is a square until the common number comes out."
        },
        {
         "w": "$2(4y^2 - 25)$",
         "r": "Take out the common factor first.",
         "m": "M1",
         "rules": [
          [
           "Greatest common factor",
           "the greatest number, with the lowest power of each variable, that divides every term",
           "$2$ divides $8$ and $50$"
          ]
         ],
         "y": "A higher power would not fit into the term that has the lowest one."
        },
        {
         "w": "$2(2y - 5)(2y + 5)$",
         "r": "Factor the difference of squares.",
         "m": "A1",
         "rules": [
          [
           "Difference of squares",
           "$(a + b)(a - b) = a^2 - b^2$",
           "$a = 2y$, $b = 5$"
          ]
         ],
         "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
        },
        {
         "k": "For $y = 5$, the factored form $2 \\cdot 5 \\cdot 15$ and the original $200 - 50$ agree."
        }
       ],
       "ans": "$2(2y - 5)(2y + 5)$"
      }
     ],
     "marks": 5
    }
   ],
   "calc": false,
   "mai": false
  }
 ],
 "set": [
  {
   "id": "f7-a-s-m1",
   "type": "mcq",
   "kind": "Standard form",
   "stem": "Which is $6x^2 - x^4 + 1$ written in standard form?",
   "opts": [
    {
     "t": "$-x^4 + 6x^2 + 1$",
     "fb": "The terms go from the highest degree to the lowest.",
     "ok": true
    },
    {
     "t": "$x^4 + 6x^2 + 1$",
     "fb": "The sign of $x^4$ moves with the term.",
     "ok": false,
     "y": "Lost the minus sign on the first term."
    },
    {
     "t": "$6x^2 - x^4 + 1$",
     "fb": "The term of degree $4$ must come first.",
     "ok": false,
     "y": "Left the terms in the order given."
    },
    {
     "t": "$1 + 6x^2 - x^4$",
     "fb": "That goes from the lowest degree to the highest.",
     "ok": false,
     "y": "Listed the powers from lowest to highest."
    }
   ],
   "sol": [
    {
     "p": "Put the highest power first, and let each term keep its sign when it moves."
    },
    {
     "w": "Degrees $4$, $2$, $0$",
     "r": "Order the terms by exponent, keeping each sign.",
     "rules": [
      [
       "Standard form",
       "terms in order from the greatest power to the least",
       "the constant $1$ has degree $0$"
      ]
     ],
     "y": "Adding in a different order does not change the value, and this order puts the leading term first."
    },
    {
     "k": "Test $x = 1$: the question gives $6 - 1 + 1 = 6$, and the new order gives the same total."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m2",
   "type": "mcq",
   "kind": "Add",
   "stem": "$(3x^2 + 2x) + (x^2 - 5x)$ equals",
   "opts": [
    {
     "t": "$4x^2 - 3x$",
     "fb": "Combine the like terms.",
     "ok": true
    },
    {
     "t": "$4x^2 + 7x$",
     "fb": "$2x - 5x = -3x$.",
     "ok": false,
     "y": "Added $5x$ instead of subtracting it."
    },
    {
     "t": "$x^2$",
     "fb": "Only like terms combine.",
     "ok": false,
     "y": "Combined terms with different powers."
    },
    {
     "t": "$4x^4 - 3x^2$",
     "fb": "Adding does not change the exponents.",
     "ok": false,
     "y": "Added the exponents along with the coefficients."
    }
   ],
   "sol": [
    {
     "p": "Add the squared terms together and the terms in $x$ together."
    },
    {
     "w": "$(3x^2 + x^2) + (2x - 5x) = 4x^2 - 3x$",
     "r": "Group the like terms and add their coefficients.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "the pair in $x^2$ and the pair in $x$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "Letting $x = 1$, the two brackets are $5$ and $-4$, whose total matches $4 - 3$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m3",
   "type": "mcq",
   "kind": "Multiply",
   "stem": "$(x + 4)(x - 9)$ equals",
   "opts": [
    {
     "t": "$x^2 - 36$",
     "fb": "The middle terms do not cancel.",
     "ok": false,
     "y": "Left out the two middle products."
    },
    {
     "t": "$x^2 - 5x + 36$",
     "fb": "$4 \\cdot (-9) = -36$.",
     "ok": false,
     "y": "Made $4$ times $-9$ positive."
    },
    {
     "t": "$x^2 - 5x - 36$",
     "fb": "The middle terms are $-9x + 4x$.",
     "ok": true
    },
    {
     "t": "$x^2 + 5x - 36$",
     "fb": "$-9x + 4x = -5x$.",
     "ok": false,
     "y": "Got the sign of the middle term backwards."
    }
   ],
   "sol": [
    {
     "p": "There are four products, and the two middle ones combine."
    },
    {
     "f": "[[area x 4 | x −9 | x² 4x ; −9x −36]]",
     "c": "Add the four parts."
    },
    {
     "w": "$x^2 - 9x + 4x - 36 = x^2 - 5x - 36$",
     "r": "Multiply each term by each term and combine.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "$x$ and $4$ each multiply $x - 9$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "At $x = 9$ the second bracket is $0$, and $81 - 45 - 36 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m4",
   "type": "mcq",
   "kind": "Special product",
   "stem": "$(x + 6)(x - 6)$ equals",
   "opts": [
    {
     "t": "$x^2 - 12x - 36$",
     "fb": "$-6x + 6x = 0$.",
     "ok": false,
     "y": "Gave both middle products a minus sign."
    },
    {
     "t": "$x^2 - 12$",
     "fb": "Multiply $6$ by $-6$.",
     "ok": false,
     "y": "Added the two sixes instead of multiplying."
    },
    {
     "t": "$x^2 - 36$",
     "fb": "The middle terms cancel.",
     "ok": true
    },
    {
     "t": "$x^2 + 36$",
     "fb": "$6 \\cdot (-6) = -36$.",
     "ok": false,
     "y": "Made $6$ times $-6$ positive."
    }
   ],
   "sol": [
    {
     "p": "This is a sum times a difference of the same two terms, so the middle cancels."
    },
    {
     "f": "[[area x −6 | x 6 | x² −6x ; 6x −36]]",
     "c": "The two middle boxes cancel."
    },
    {
     "w": "$(x + 6)(x - 6) = x^2 - 36$",
     "r": "Use the sum and difference pattern.",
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
     "k": "At $x = 6$ the product is $0$, and so is $36 - 36$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m5",
   "type": "mcq",
   "kind": "Zero product",
   "stem": "The solutions of $(x - 2)(x + 7) = 0$ are",
   "opts": [
    {
     "t": "$x = -14$",
     "fb": "That is the constant term.",
     "ok": false,
     "y": "Multiplied the constants instead of solving."
    },
    {
     "t": "$x = -2$ and $x = 7$",
     "fb": "Solve $x - 2 = 0$ and $x + 7 = 0$.",
     "ok": false,
     "y": "Read the numbers with their signs unchanged."
    },
    {
     "t": "$x = 2$ and $x = 7$",
     "fb": "$x + 7 = 0$ gives $x = -7$.",
     "ok": false,
     "y": "Changed one sign but not the other."
    },
    {
     "t": "$x = 2$ and $x = -7$",
     "fb": "Each factor is set to zero.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A zero product means that one of the two brackets is zero."
    },
    {
     "w": "$x - 2 = 0$ or $x + 7 = 0$",
     "r": "A product is zero only when a factor is zero.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "the factors are $x - 2$ and $x + 7$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "$x = -7$ makes the second bracket $0$, and $x = 2$ the first."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m6",
   "type": "mcq",
   "kind": "Greatest factor",
   "stem": "$12x^3 + 18x^2$ factored using the GCF is",
   "opts": [
    {
     "t": "$6x^2(2x + 3)$",
     "fb": "$6x^2$ is the greatest common factor.",
     "ok": true
    },
    {
     "t": "$6x^2(2x + 18)$",
     "fb": "Divide both terms by $6x^2$.",
     "ok": false,
     "y": "Left the second coefficient undivided."
    },
    {
     "t": "$6x(2x^2 + 3x)$",
     "fb": "There is still a factor $x$ inside.",
     "ok": false,
     "y": "Took out only one factor of $x$."
    },
    {
     "t": "$3x^2(4x + 6)$",
     "fb": "There is still a factor $2$ inside.",
     "ok": false,
     "y": "Took out $3$, although $6$ divides both numbers."
    }
   ],
   "sol": [
    {
     "p": "Find the largest number and the highest power that both terms contain."
    },
    {
     "w": "GCF of $12x^3$ and $18x^2$ is $6x^2$",
     "r": "Take the largest number and the lowest power.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       "the numbers are $12$ and $18$, the powers $x^3$ and $x^2$"
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "f": "[[area 2x 3 | 6x² | 12x³ 18x²]]",
     "c": ""
    },
    {
     "w": "$6x^2(2x + 3)$",
     "r": "Divide each term by $6x^2$."
    },
    {
     "k": "The product $6x^2(2x + 3)$ has terms $12x^3$ and $18x^2$, as the question does."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m7",
   "type": "mcq",
   "kind": "Trinomial",
   "stem": "$x^2 + 9x + 20$ factors as",
   "opts": [
    {
     "t": "$(x + 1)(x + 20)$",
     "fb": "$1 + 20 = 21$.",
     "ok": false,
     "y": "Chose factors of $20$ that add to $21$."
    },
    {
     "t": "$(x + 2)(x + 10)$",
     "fb": "$2 + 10 = 12$.",
     "ok": false,
     "y": "Chose factors of $20$ that add to $12$."
    },
    {
     "t": "$(x - 4)(x - 5)$",
     "fb": "The middle term would be $-9x$.",
     "ok": false,
     "y": "Used negative numbers, which reverse the middle term."
    },
    {
     "t": "$(x + 4)(x + 5)$",
     "fb": "$4 \\cdot 5 = 20$ and $4 + 5 = 9$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Look for two numbers with the constant as product and the middle coefficient as sum."
    },
    {
     "f": "[[area x 5 | x 4 | x² 5x ; 4x 20]]",
     "c": "The middle boxes add to $9x$."
    },
    {
     "w": "$4 \\cdot 5 = 20$ and $4 + 5 = 9$",
     "r": "Find two numbers with product $20$ and sum $9$.",
     "rules": [
      [
       "Factoring a trinomial",
       "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
       "$p = 4$, $q = 5$"
      ]
     ],
     "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
    },
    {
     "k": "Because $x + 4$ is a factor, putting in $-4$ must give zero: $16 - 36 + 20$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m8",
   "type": "mcq",
   "kind": "Leading coefficient",
   "stem": "$2x^2 + 7x + 3$ factors as",
   "opts": [
    {
     "t": "$(2x + 1)(x + 3)$",
     "fb": "The middle term is $6x + x = 7x$.",
     "ok": true
    },
    {
     "t": "$2(x + 1)(x + 3)$",
     "fb": "That has $2x^2 + 8x + 6$.",
     "ok": false,
     "y": "Took out a $2$ that does not divide every term."
    },
    {
     "t": "$(2x + 3)(x + 1)$",
     "fb": "The middle term is $5x$.",
     "ok": false,
     "y": "Swapped the constants, giving a middle term of $5x$."
    },
    {
     "t": "$(x + 7)(2x + 3)$",
     "fb": "The constant would be $21$.",
     "ok": false,
     "y": "Used the middle coefficient as a number in a bracket."
    }
   ],
   "sol": [
    {
     "p": "The first terms must make $2x^2$ and the constants $3$. The middle term settles the order."
    },
    {
     "f": "[[area x 3 | 2x 1 | 2x² 6x ; x 3]]",
     "c": "The middle boxes add to $7x$."
    },
    {
     "w": "$(2x + 1)(x + 3) = 2x^2 + 7x + 3$",
     "r": "Check by multiplying out.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "the middle term is $6x + x = 7x$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "One factor vanishes at $-3$, and the original does as well, since $18 - 21 + 3 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-m9",
   "type": "mcq",
   "kind": "Difference of squares",
   "stem": "$x^2 - 49$ factors as",
   "opts": [
    {
     "t": "$(x - 7)^2$",
     "fb": "That gives $x^2 - 14x + 49$.",
     "ok": false,
     "y": "Used the square of a difference."
    },
    {
     "t": "$(x - 49)(x + 1)$",
     "fb": "That gives a middle term.",
     "ok": false,
     "y": "Split $49$ into factors and created a middle term."
    },
    {
     "t": "$(x - 7)(x + 7)$",
     "fb": "It is $x^2 - 7^2$.",
     "ok": true
    },
    {
     "t": "$(x + 7)^2$",
     "fb": "That gives $x^2 + 14x + 49$.",
     "ok": false,
     "y": "Used the square of a sum."
    }
   ],
   "sol": [
    {
     "p": "There is no term in $x$, and both parts are squares."
    },
    {
     "w": "$a^2 - b^2 = (a - b)(a + b)$ with $b = 7$",
     "r": "Use the difference of squares.",
     "rules": [
      [
       "Difference of squares",
       "$(a + b)(a - b) = a^2 - b^2$",
       "$a = x$, $b = 7$"
      ]
     ],
     "y": "Multiplying out gives $a^2 - ab + ab - b^2$, and the two middle terms cancel."
    },
    {
     "k": "The factor $x - 7$ predicts a zero at $7$, confirmed by $49 - 49$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Name the polynomial",
   "stem": "The expression is $4 - 3x^2 + 2x^3 - x$.",
   "parts": [
    {
     "label": "a",
     "marks": 1,
     "text": "Write it in standard form.",
     "sol": [
      {
       "p": "Find the highest power and work downwards."
      },
      {
       "w": "$2x^3 - 3x^2 - x + 4$",
       "r": "Order the terms from the highest degree to the lowest.",
       "m": "A1",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "powers $3$, $2$, $1$ and $0$"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "k": "At $x = 1$ the question and the answer both give $2$."
      }
     ],
     "ans": "$2x^3 - 3x^2 - x + 4$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "State its degree and its number of terms.",
     "sol": [
      {
       "p": "The first term of the standard form gives the degree. Then count the terms."
      },
      {
       "w": "Degree $3$",
       "r": "Read the highest exponent.",
       "m": "A1",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         "the highest power is $x^3$"
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
      },
      {
       "w": "$4$ terms",
       "r": "Count the terms.",
       "m": "A1"
      },
      {
       "k": "Powers $3$, $2$, $1$ and $0$ each appear once, which makes four terms."
      }
     ],
     "ans": "Degree $3$, four terms"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Subtract",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Subtract $2x^2 + 3x - 6$ from $5x^2 - 4x + 1$.",
     "sol": [
      {
       "p": "\"Subtract from\" sets the order, so start with the second expression named."
      },
      {
       "w": "$(5x^2 - 4x + 1) - (2x^2 + 3x - 6)$",
       "r": "Write the subtraction in the right order.",
       "m": "M1"
      },
      {
       "w": "$5x^2 - 4x + 1 - 2x^2 - 3x + 6$",
       "r": "Change the sign of every term being subtracted.",
       "m": "M1",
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
       "w": "$3x^2 - 7x + 7$",
       "r": "Combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$5 - 2$, then $-4 - 3$, then $1 + 6$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Addition undoes subtraction, so add the answer to $2x^2 + 3x - 6$. It returns $5x^2 - 4x + 1$."
      }
     ],
     "ans": "$3x^2 - 7x + 7$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Three terms by two",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Expand $(2x - 1)(x^2 + 3x - 5)$.",
     "sol": [
      {
       "p": "Each of the two terms in the first bracket multiplies all three in the second."
      },
      {
       "f": "[[area x² 3x −5 | 2x −1 | 2x³ 6x² −10x ; −x² −3x 5]]",
       "c": "Each box is one product. Like terms are on the diagonals."
      },
      {
       "w": "$2x(x^2 + 3x - 5) - 1(x^2 + 3x - 5)$",
       "r": "Multiply the trinomial by each term.",
       "m": "M1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$2x$ and $-1$ each multiply $x^2 + 3x - 5$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$2x^3 + 6x^2 - 10x - x^2 - 3x + 5$",
       "r": "Expand both brackets.",
       "m": "A1"
      },
      {
       "w": "$2x^3 + 5x^2 - 13x + 5$",
       "r": "Combine the like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$6x^2 - x^2$ and $-10x - 3x$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "Numbers confirm it: at $x = 1$ the product is $-1$, as is $2 + 5 - 13 + 5$."
      }
     ],
     "ans": "$2x^3 + 5x^2 - 13x + 5$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "Square a binomial",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Expand $(3x + 4)^2$.",
     "sol": [
      {
       "p": "A squared bracket has a middle term, so use the three-term pattern."
      },
      {
       "f": "[[area 3x 4 | 3x 4 | 9x² 12x ; 12x 16]]",
       "c": "The middle term comes from two equal boxes."
      },
      {
       "w": "$(3x)^2 + 2(3x)(4) + 4^2$",
       "r": "Use $(a + b)^2 = a^2 + 2ab + b^2$.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3x$, $b = 4$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$9x^2 + 24x + 16$",
       "r": "Work out each term.",
       "m": "A1"
      },
      {
       "k": "One test value: $7^2$ and $9 + 24 + 16$ are both $49$ when $x$ is $1$."
      }
     ],
     "ans": "$9x^2 + 24x + 16$"
    }
   ],
   "marks": 2,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "Factored form",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $(3x - 6)(x + 8) = 0$.",
     "sol": [
      {
       "p": "One side is already zero, so treat each bracket separately."
      },
      {
       "w": "$3x - 6 = 0$ or $x + 8 = 0$",
       "r": "Set each factor equal to zero.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $3x - 6$ and $x + 8$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$x = 2$",
       "r": "Solve the first equation.",
       "m": "A1"
      },
      {
       "w": "$x = -8$",
       "r": "Solve the second equation.",
       "m": "A1"
      },
      {
       "f": "[[plot -10 5 -80 30 | grid | fn (3*x-6)*(x+8) | pt -8,0 ne (−8, 0) | pt 2,0 nw (2, 0)]]",
       "c": "The graph of $y = (3x - 6)(x + 8)$ crosses the $x$-axis at the solutions."
      },
      {
       "k": "Put each root into its bracket: $3(2) - 6$ vanishes, and so does $-8 + 8$."
      }
     ],
     "ans": "$x = 2$ or $x = -8$"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "Keep both roots",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $5x^2 = 30x$.",
     "sol": [
      {
       "p": "The variable is on both sides. Factor rather than divide, so that no solution is lost."
      },
      {
       "w": "$5x^2 - 30x = 0$",
       "r": "Bring every term to one side. Do not divide by $x$.",
       "m": "M1"
      },
      {
       "w": "$5x(x - 6) = 0$",
       "r": "Factor out the GCF.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$5x$ divides $5x^2$ and $30x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$x = 0$ or $x = 6$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $5x$ and $x - 6$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot -2 8 -55 25 | grid | fn 5*x^2-30*x | pt 0,0 ne | pt 6,0 nw (6, 0)]]",
       "c": "The graph of $y = 5x^2 - 30x$ crosses the $x$-axis twice, so there are two solutions."
      },
      {
       "k": "At $x = 6$ both sides of the question are $180$."
      }
     ],
     "ans": "$x = 0$ or $x = 6$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Solve a trinomial",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $x^2 - 3x = 40$.",
     "sol": [
      {
       "p": "Move the $40$ across before factoring."
      },
      {
       "w": "$x^2 - 3x - 40 = 0$",
       "r": "Make one side zero.",
       "m": "M1"
      },
      {
       "f": "[[area x −8 | x 5 | x² −8x ; 5x −40]]",
       "c": "The middle boxes add to $-3x$."
      },
      {
       "w": "$(x - 8)(x + 5) = 0$",
       "r": "Use two numbers with product $-40$ and sum $-3$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the numbers are $-8$ and $5$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "w": "$x = 8$ or $x = -5$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $x - 8$ and $x + 5$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "In the question, $64 - 24 = 40$ and $25 + 15 = 40$."
      }
     ],
     "ans": "$x = 8$ or $x = -5$"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Factor",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Factor $5x^2 - 13x - 6$.",
     "sol": [
      {
       "p": "The leading coefficient is not $1$, so use the product $ac$ and the sum $b$, then group."
      },
      {
       "w": "Product $5 \\cdot (-6) = -30$, sum $-13$: use $-15$ and $2$",
       "r": "Find two numbers with that product and sum.",
       "m": "M1"
      },
      {
       "f": "[[area x −3 | 5x 2 | 5x² −15x ; 2x −6]]",
       "c": "Put $-15x$ and $2x$ in the middle boxes and read off the sides."
      },
      {
       "w": "$5x^2 - 15x + 2x - 6 = 5x(x - 3) + 2(x - 3)$",
       "r": "Split the middle term and group.",
       "m": "M1",
       "rules": [
        [
         "Splitting the middle term",
         "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
         "$ac = -30$ and $b = -13$"
        ]
       ],
       "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
      },
      {
       "w": "$(x - 3)(5x + 2)$",
       "r": "Factor out the common bracket.",
       "m": "A1",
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
       "k": "Substitute the root $3$: the three terms are $45$, $-39$ and $-6$, adding to zero."
      }
     ],
     "ans": "$(x - 3)(5x + 2)$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "A perfect square",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $4x^2 - 20x + 25$.",
     "sol": [
      {
       "p": "The first and last terms are squares, so test the middle against the square pattern."
      },
      {
       "f": "[[area 2x −5 | 2x −5 | 4x² −10x ; −10x 25]]",
       "c": "Both sides are the same, so this is a square."
      },
      {
       "w": "$(2x)^2 - 2(2x)(5) + 5^2$",
       "r": "Check for the pattern $a^2 - 2ab + b^2$.",
       "m": "M1"
      },
      {
       "w": "$(2x - 5)^2$",
       "r": "Write as a square.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 2x$, $b = 5$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "Put $x = 1$ into both: the trinomial gives $9$, matching $(-3)^2$ from the square."
      }
     ],
     "ans": "$(2x - 5)^2$"
    }
   ],
   "marks": 2,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "Garden and pond",
   "stem": "A rectangular garden is $(x + 9)$ m by $(x + 3)$ m. It has a square pond with side $x$ m.\n\n[[geo auto 320 220 | poly 0,0 13,0 13,7 0,7 | part 1,1 5,1 5,5 1,5 | name 3,3 pond | side 13,0 0,0 x + 9 | side 13,7 13,0 x + 3 | side 5,5 1,5 x]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the area of the whole garden as a polynomial.",
     "sol": [
      {
       "p": "Area is length times width, and both are given as brackets."
      },
      {
       "w": "$(x + 9)(x + 3)$",
       "r": "Multiply the length by the width.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = x + 9$, $w = x + 3$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$x^2 + 12x + 27$",
       "r": "Expand and combine.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x$ and $9$ each multiply $x + 3$"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "k": "Picture $x = 1$: a $10$ by $4$ garden has area $40$, which the polynomial reproduces."
      }
     ],
     "ans": "$x^2 + 12x + 27$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the area of the garden without the pond.",
     "sol": [
      {
       "p": "Take the area of the square pond out of the garden."
      },
      {
       "w": "$(x^2 + 12x + 27) - x^2$",
       "r": "Subtract the area of the pond.",
       "m": "M1"
      },
      {
       "w": "$12x + 27$",
       "r": "Combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$x^2 - x^2$ is $0$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "At $x = 2$ the garden is $55$ m² and the pond $4$ m², leaving $51$ m²."
      }
     ],
     "ans": "$12x + 27$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "Find that area when $x = 6$.",
     "sol": [
      {
       "p": "The polynomial for the area is known, so substitute the value of $x$."
      },
      {
       "w": "$12(6) + 27$",
       "r": "Put $x = 6$ into the polynomial.",
       "m": "M1"
      },
      {
       "w": "$99$ m²",
       "r": "Work out the value.",
       "m": "A1"
      },
      {
       "k": "From the picture: $15 \\times 9 - 6^2 = 135 - 36 = 99$."
      }
     ],
     "ans": "$99$ m²"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "f7-a-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A kicked ball",
   "stem": "The height in meters of a kicked ball after $t$ seconds is $h = -5t^2 + 20t$.\n\n[[plot 0 5 0 25 | fn -5*x^2+20*x ; 0 4 | xl t (s) | yl h (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $-5t^2 + 20t$ completely.",
     "sol": [
      {
       "p": "Both terms contain $t$ and a multiple of $5$. Taking out a negative factor makes the bracket start positive."
      },
      {
       "w": "The GCF is $-5t$",
       "r": "Take out the common factor.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$-5t$ divides $-5t^2$ and $20t$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$-5t(t - 4)$",
       "r": "Divide each term by $-5t$.",
       "m": "A1"
      },
      {
       "k": "One second after the kick, the factored form and the original both give $15$ m."
      }
     ],
     "ans": "$-5t(t - 4)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When does the ball land?",
     "sol": [
      {
       "p": "The ball is on the ground when its height is zero."
      },
      {
       "f": "[[plot 0 5 0 25 | fn -5*x^2+20*x ; 0 4 | pt 0,0 ne kick | pt 4,0 ne (?, 0) | xl t (s) | yl h (m)]]",
       "c": "The ball is on the ground when $h = 0$."
      },
      {
       "w": "$-5t(t - 4) = 0$",
       "r": "The height is zero on the ground.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$-5t = 0$ or $t - 4 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$t = 4$ s, since $t = 0$ is the kick",
       "r": "Choose the later time.",
       "m": "A1"
      },
      {
       "k": "The graph meets the horizontal axis at $0$ and at $4$."
      }
     ],
     "ans": "After $4$ s"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "When is the ball $15$ m high?",
     "sol": [
      {
       "p": "Set the height equal to $15$, then rearrange so that one side is zero."
      },
      {
       "f": "[[plot 0 5 0 25 | fn -5*x^2+20*x ; 0 4 | ha 15 | pt 1,15 nw (?, 15) | pt 3,15 ne (?, 15) | xl t (s) | yl h (m)]]",
       "c": "The ball passes $15$ m on the way up and on the way down."
      },
      {
       "w": "$-5t^2 + 20t = 15$, so $t^2 - 4t + 3 = 0$",
       "r": "Divide every term by $-5$ after moving $15$ across.",
       "m": "M1"
      },
      {
       "w": "$(t - 1)(t - 3) = 0$, so $t = 1$ or $t = 3$",
       "r": "Factor and solve.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the numbers are $-1$ and $-3$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "The two times are equally far from the top of the flight at $t = 2$."
      }
     ],
     "ans": "At $1$ s and at $3$ s"
    }
   ],
   "marks": 6,
   "pages": [
    5,
    6,
    7
   ],
   "calc": false
  }
 ],
 "setb": [
  {
   "id": "f7-b-s-m1",
   "type": "mcq",
   "kind": "Is it one",
   "stem": "Which expression is a polynomial?",
   "opts": [
    {
     "t": "$2^x + 5$",
     "fb": "The variable is in the exponent.",
     "ok": false,
     "y": "Read a variable exponent as an ordinary power."
    },
    {
     "t": "$\\sqrt{x} + 1$",
     "fb": "A square root gives the exponent $\\frac12$.",
     "ok": false,
     "y": "Allowed a square root of the variable."
    },
    {
     "t": "$\\dfrac{3}{x} + 1$",
     "fb": "Dividing by $x$ gives the exponent $-1$.",
     "ok": false,
     "y": "Allowed a variable in a denominator."
    },
    {
     "t": "$4x^2 - x + 2$",
     "fb": "Every exponent of $x$ is a whole number.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A polynomial never divides by the variable, takes its root, or puts it in an exponent."
    },
    {
     "w": "A polynomial has only whole number exponents on its variable",
     "r": "Check each exponent.",
     "rules": [
      [
       "Polynomial",
       "every exponent on a variable is a whole number $0$, $1$, $2$, and so on",
       "the exponents in $4x^2 - x + 2$ are $2$, $1$ and $0$"
      ]
     ],
     "y": "A whole number exponent only asks you to multiply the variable by itself, never to divide by it or take a root."
    },
    {
     "k": "The other three hide exponents of $-1$, $x$ and $\\tfrac12$."
    }
   ],
   "marks": 1,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m2",
   "type": "mcq",
   "kind": "Missing addend",
   "stem": "What must be added to $2x^2 + 5x$ to get $7x^2 - x$?",
   "opts": [
    {
     "t": "$5x^2 + 4x$",
     "fb": "$-x - 5x = -6x$.",
     "ok": false,
     "y": "Combined $-x$ and $5x$ wrongly."
    },
    {
     "t": "$9x^2 + 4x$",
     "fb": "That adds the two polynomials.",
     "ok": false,
     "y": "Added the two expressions instead of subtracting."
    },
    {
     "t": "$-5x^2 + 6x$",
     "fb": "The subtraction is in the wrong order.",
     "ok": false,
     "y": "Subtracted in the opposite order."
    },
    {
     "t": "$5x^2 - 6x$",
     "fb": "Subtract $2x^2 + 5x$ from $7x^2 - x$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "The missing part is the result minus what you started with."
    },
    {
     "w": "$(7x^2 - x) - (2x^2 + 5x) = 5x^2 - 6x$",
     "r": "Take the start away from the result.",
     "rules": [
      [
       "Like terms",
       "$px^n + qx^n = (p + q)x^n$",
       "$7x^2 - 2x^2$ and $-x - 5x$"
      ]
     ],
     "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
    },
    {
     "k": "Adding gives the target: $(2x^2 + 5x) + (5x^2 - 6x) = 7x^2 - x$."
    }
   ],
   "marks": 1,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m3",
   "type": "mcq",
   "kind": "Read the area model",
   "stem": "Which product does the area model show?\n\n[[area x 7 | x 2 | x² 7x ; 2x 14]]",
   "opts": [
    {
     "t": "$(x + 7)(x + 2)$",
     "fb": "The side lengths are the labels along the top and the side.",
     "ok": true
    },
    {
     "t": "$(x + 9)(x + 14)$",
     "fb": "Add the areas, not the side labels.",
     "ok": false,
     "y": "Added labels and used the totals as sides."
    },
    {
     "t": "$(7x)(2x)$",
     "fb": "Those are two of the areas.",
     "ok": false,
     "y": "Multiplied two of the areas together."
    },
    {
     "t": "$(x + 7)(x + 14)$",
     "fb": "$14$ is an area, not a side.",
     "ok": false,
     "y": "Used the area $14$ as a side length."
    }
   ],
   "sol": [
    {
     "p": "The sides of the model are the factors, and the boxes inside are their products."
    },
    {
     "w": "$x^2 + 7x + 2x + 14 = x^2 + 9x + 14$",
     "r": "The four areas add to the product.",
     "rules": [
      [
       "Distributive property",
       "$a(b \\pm c) = ab \\pm ac$",
       "the sides are $x + 7$ and $x + 2$"
      ]
     ],
     "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
    },
    {
     "k": "Count squares with $x = 1$: the sides $8$ and $3$ hold $24$, the total of the four boxes."
    }
   ],
   "marks": 1,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m4",
   "type": "mcq",
   "kind": "Missing term",
   "stem": "In $(x - 5)^2 = x^2 + \\boxed{\\phantom{00}} + 25$, the missing term is",
   "opts": [
    {
     "t": "$-25x$",
     "fb": "Multiply $x$ by $-5$, then double.",
     "ok": false,
     "y": "Put the squared number into the middle term."
    },
    {
     "t": "$10x$",
     "fb": "The sign of $-5$ matters.",
     "ok": false,
     "y": "Lost the minus sign on the $5$."
    },
    {
     "t": "$-10x$",
     "fb": "It is twice the product of $x$ and $-5$.",
     "ok": true
    },
    {
     "t": "$-5x$",
     "fb": "There are two middle products.",
     "ok": false,
     "y": "Counted only one of the two middle products."
    }
   ],
   "sol": [
    {
     "p": "The missing term is the middle one: twice the product of the two terms in the bracket."
    },
    {
     "w": "$2 \\cdot x \\cdot (-5) = -10x$",
     "r": "Use $(a + b)^2 = a^2 + 2ab + b^2$.",
     "rules": [
      [
       "Square of a binomial",
       "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
       "$a = x$, $b = 5$, with a minus sign"
      ]
     ],
     "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
    },
    {
     "k": "At $x = 5$: $25 - 50 + 25 = 0$, matching $(5 - 5)^2$."
    }
   ],
   "marks": 1,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m5",
   "type": "mcq",
   "kind": "Build the equation",
   "stem": "Which equation has the solutions $3$ and $-4$?",
   "opts": [
    {
     "t": "$(x + 3)(x - 4) = 0$",
     "fb": "That has solutions $-3$ and $4$.",
     "ok": false,
     "y": "Put the solutions into the brackets without changing signs."
    },
    {
     "t": "$(x - 3)(x + 4) = 0$",
     "fb": "Each factor is zero at one solution.",
     "ok": true
    },
    {
     "t": "$x^2 = 3x - 4$",
     "fb": "Test $x = 3$: $9 \\ne 5$.",
     "ok": false,
     "y": "Built an equation from the numbers without testing it."
    },
    {
     "t": "$(x - 3)(x - 4) = 0$",
     "fb": "That has solutions $3$ and $4$.",
     "ok": false,
     "y": "Gave the $4$ the wrong sign."
    }
   ],
   "sol": [
    {
     "p": "Work backwards: each solution comes from a factor that is zero there."
    },
    {
     "f": "[[plot -6 5 -14 8 | grid | fn x^2+x-12 | pt -4,0 ne (−4, 0) | pt 3,0 nw (3, 0) | noyt]]",
     "c": "Each solution is an $x$-intercept and gives one factor."
    },
    {
     "w": "$x - 3 = 0$ and $x + 4 = 0$",
     "r": "Turn each solution into a factor.",
     "rules": [
      [
       "Zero product property",
       "if $pq = 0$, then $p = 0$ or $q = 0$",
       "the factors are $x - 3$ and $x + 4$"
      ]
     ],
     "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
    },
    {
     "k": "At $x = -4$ the second bracket is $0$, and at $x = 3$ the first."
    }
   ],
   "marks": 1,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m6",
   "type": "mcq",
   "kind": "Name the GCF",
   "stem": "The GCF of $24x^5$ and $40x^2$ is",
   "opts": [
    {
     "t": "$8x^2$",
     "fb": "$8$ is the largest common number and $x^2$ the lowest power.",
     "ok": true
    },
    {
     "t": "$4x^2$",
     "fb": "$8$ also divides both numbers.",
     "ok": false,
     "y": "Stopped at $4$, although $8$ divides both."
    },
    {
     "t": "$120x^5$",
     "fb": "That is a common multiple.",
     "ok": false,
     "y": "Found a common multiple instead of a factor."
    },
    {
     "t": "$8x^5$",
     "fb": "$40x^2$ has only two factors of $x$.",
     "ok": false,
     "y": "Used the higher power of $x$."
    }
   ],
   "sol": [
    {
     "p": "Take the largest shared number, then the lower power of $x$."
    },
    {
     "w": "GCF of $24$ and $40$ is $8$, and the lowest power is $x^2$",
     "r": "Treat the numbers and the powers separately.",
     "rules": [
      [
       "Greatest common factor",
       "the greatest number, with the lowest power of each variable, that divides every term",
       "$24 = 8 \\cdot 3$ and $40 = 8 \\cdot 5$"
      ]
     ],
     "y": "A higher power would not fit into the term that has the lowest one."
    },
    {
     "k": "Dividing leaves $3x^3$ and $5$, with nothing left in common."
    }
   ],
   "marks": 1,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m7",
   "type": "mcq",
   "kind": "Find b",
   "stem": "$x^2 + bx + 24$ factors as $(x - 3)(x - 8)$. The value of $b$ is",
   "opts": [
    {
     "t": "$24$",
     "fb": "That is the constant term.",
     "ok": false,
     "y": "Gave the constant term."
    },
    {
     "t": "$-5$",
     "fb": "Add $-3$ and $-8$. Do not find their difference.",
     "ok": false,
     "y": "Found the difference of the numbers, not the sum."
    },
    {
     "t": "$11$",
     "fb": "Both numbers are negative.",
     "ok": false,
     "y": "Lost the minus signs when adding."
    },
    {
     "t": "$-11$",
     "fb": "$-3x - 8x = -11x$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "Expanding the brackets shows that $b$ is the sum of the two numbers."
    },
    {
     "w": "$(x - 3)(x - 8) = x^2 - 11x + 24$",
     "r": "Expand and compare.",
     "rules": [
      [
       "Factoring a trinomial",
       "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
       "$p = -3$, $q = -8$, so $b = p + q$"
      ]
     ],
     "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
    },
    {
     "k": "Since $x = 3$ makes one bracket zero, the trinomial must vanish too: $9 - 33 + 24 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m8",
   "type": "mcq",
   "kind": "Which is a factor",
   "stem": "Which is a factor of $3x^2 - 10x - 8$?",
   "opts": [
    {
     "t": "$3x - 2$",
     "fb": "The other factor is $3x + 2$.",
     "ok": false,
     "y": "Changed the sign inside the other factor."
    },
    {
     "t": "$x - 8$",
     "fb": "$3(64) - 10(8) - 8 = 104$, not $0$.",
     "ok": false,
     "y": "Took the constant term to be a root."
    },
    {
     "t": "$x - 4$",
     "fb": "$3x^2 - 10x - 8 = (x - 4)(3x + 2)$.",
     "ok": true
    },
    {
     "t": "$x + 4$",
     "fb": "$3(16) - 10(-4) - 8 = 80$, not $0$.",
     "ok": false,
     "y": "Got the sign of the root backwards."
    }
   ],
   "sol": [
    {
     "p": "Factor the whole expression, then see which bracket appears among the options."
    },
    {
     "w": "$(x - 4)(3x + 2)$",
     "r": "Factor, then check by multiplying out.",
     "rules": [
      [
       "Splitting the middle term",
       "$ax^2 + bx + c$: write $b = p + q$ with $pq = ac$, then group",
       "$ac = -24$ and $b = -10$: use $-12$ and $2$"
      ]
     ],
     "y": "The product $pq = ac$ is what makes the two groups end with the same bracket."
    },
    {
     "k": "The factor $x - 4$ means $4$ must be a root: $48 - 40 - 8$ comes to nothing."
    }
   ],
   "marks": 1,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-m9",
   "type": "mcq",
   "kind": "Perfect square",
   "stem": "Which is a perfect square trinomial?",
   "opts": [
    {
     "t": "$x^2 + 8x + 64$",
     "fb": "The middle term would need to be $16x$.",
     "ok": false,
     "y": "Matched the end terms without testing the middle."
    },
    {
     "t": "$x^2 + 16x - 64$",
     "fb": "The last term of a square is positive.",
     "ok": false,
     "y": "Allowed a negative last term."
    },
    {
     "t": "$x^2 + 64$",
     "fb": "It has no middle term.",
     "ok": false,
     "y": "Took two squares with no middle term."
    },
    {
     "t": "$x^2 + 16x + 64$",
     "fb": "It equals $(x + 8)^2$.",
     "ok": true
    }
   ],
   "sol": [
    {
     "p": "A perfect square has squares at both ends and twice the product of their roots in the middle."
    },
    {
     "w": "$x^2 + 2(8)x + 8^2 = (x + 8)^2$",
     "r": "The middle term is twice the product of the roots.",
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
     "k": "The root $-8$ should give zero, and it does: $64 - 128 + 64 = 0$."
    }
   ],
   "marks": 1,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f1",
   "type": "frq",
   "level": "Basic",
   "title": "Sort by degree",
   "stem": "Look at $5x^2 - 1$, $7$ and $x^3 + x - 9$.",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "For each, state the degree and whether it is a monomial, binomial or trinomial.",
     "sol": [
      {
       "p": "For each one, the highest power gives the degree and the number of parts gives the name."
      },
      {
       "w": "$5x^2 - 1$: degree $2$, binomial",
       "r": "Read the highest exponent and count the terms.",
       "m": "A1",
       "rules": [
        [
         "Degree of a polynomial",
         "the degree of a term is the sum of the exponents of its variables; a polynomial takes the greatest one",
         "the highest power is $x^2$"
        ]
       ],
       "y": "The highest degree term grows fastest, so it sets the size of the whole expression."
      },
      {
       "w": "$7$: degree $0$, monomial",
       "r": "A number alone has degree zero.",
       "m": "A1"
      },
      {
       "w": "$x^3 + x - 9$: degree $3$, trinomial",
       "r": "Do the same for the third.",
       "m": "A1",
       "rules": [
        [
         "Names by number of terms",
         "one term: monomial; two: binomial; three: trinomial",
         "$x^3$, $x$ and $-9$ are three terms"
        ]
       ],
       "y": "Terms are the parts that are added or subtracted, so like terms must be combined before counting."
      },
      {
       "k": "The degrees $2$, $0$ and $3$ match the highest powers $x^2$, $x^0$ and $x^3$."
      }
     ],
     "ans": "$2$ binomial, $0$ monomial, $3$ trinomial"
    }
   ],
   "marks": 3,
   "pages": [
    1
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f2",
   "type": "frq",
   "level": "On-level",
   "title": "Perimeter",
   "stem": "The sides of a triangle are $x^2 + 2x$, $3x - 4$ and $x^2 + 9$ centimeters.\n\n[[geo auto 300 200 | poly 0,0 8,0 3,5 | side 8,0 0,0 x² + 2x | side 0,0 3,5 3x − 4 | side 3,5 8,0 x² + 9]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write the perimeter as a polynomial in standard form.",
     "sol": [
      {
       "p": "Perimeter is the three sides added, then tidied into standard form."
      },
      {
       "w": "$(x^2 + 2x) + (3x - 4) + (x^2 + 9)$",
       "r": "Add the three sides.",
       "m": "M1"
      },
      {
       "w": "$(x^2 + x^2) + (2x + 3x) + (-4 + 9)$",
       "r": "Group the like terms.",
       "m": "M1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "one group for $x^2$, one for $x$ and one for the numbers"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "w": "$2x^2 + 5x + 5$",
       "r": "Combine them.",
       "m": "A1",
       "rules": [
        [
         "Standard form",
         "terms in order from the greatest power to the least",
         "powers $2$, $1$ and $0$"
        ]
       ],
       "y": "Adding in a different order does not change the value, and this order puts the leading term first."
      },
      {
       "k": "At $x = 2$ the sides are $8$, $2$ and $13$, a total of $23 = 8 + 10 + 5$."
      }
     ],
     "ans": "$2x^2 + 5x + 5$"
    }
   ],
   "marks": 3,
   "pages": [
    2
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f3",
   "type": "frq",
   "level": "On-level",
   "title": "Area of a field",
   "stem": "A field is $(x^2 + 2x + 4)$ m long and $(x - 2)$ m wide.\n\n[[geo auto 320 160 | poly 0,0 12,0 12,5 0,5 | side 12,0 0,0 x² + 2x + 4 | side 12,5 12,0 x − 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Write its area as a polynomial.",
     "sol": [
      {
       "p": "Multiply the three-term side by each of the two terms, and watch for terms that cancel."
      },
      {
       "f": "[[area x² 2x 4 | x −2 | x³ 2x² 4x ; −2x² −4x −8]]",
       "c": "The boxes on each diagonal cancel."
      },
      {
       "w": "$(x - 2)(x^2 + 2x + 4)$",
       "r": "Multiply the length by the width.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = x^2 + 2x + 4$, $w = x - 2$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$x^3 + 2x^2 + 4x - 2x^2 - 4x - 8$",
       "r": "Multiply the trinomial by $x$ and by $-2$.",
       "m": "A1",
       "rules": [
        [
         "Distributive property",
         "$a(b \\pm c) = ab \\pm ac$",
         "$x$ and $-2$ each multiply all three terms"
        ]
       ],
       "y": "$3(10 + 2)$ is three tens and three twos: every term in the bracket is taken $3$ times."
      },
      {
       "w": "$x^3 - 8$",
       "r": "Combine the like terms.",
       "m": "A1"
      },
      {
       "k": "A length of $19$ and width of $1$, from $x = 3$, give area $19 = 27 - 8$."
      }
     ],
     "ans": "$x^3 - 8$"
    }
   ],
   "marks": 3,
   "pages": [
    3
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f4",
   "type": "frq",
   "level": "On-level",
   "title": "A square tile",
   "stem": "A square tile has sides $(2x - 7)$ cm.\n\n[[geo auto 200 180 | poly 0,0 5,0 5,5 0,5 | side 5,0 0,0 2x − 7]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write its area in standard form.",
     "sol": [
      {
       "p": "The area of a square is its side squared."
      },
      {
       "f": "[[area 2x −7 | 2x −7 | 4x² −14x ; −14x 49]]",
       "c": ""
      },
      {
       "w": "$(2x - 7)^2 = (2x)^2 - 2(2x)(7) + 7^2$",
       "r": "Use $(a - b)^2 = a^2 - 2ab + b^2$.",
       "m": "M1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 2x$, $b = 7$, with a minus sign"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "w": "$4x^2 - 28x + 49$",
       "r": "Work out each term.",
       "m": "A1"
      },
      {
       "k": "At $x = 5$ the side is $3$, and $100 - 140 + 49 = 9$."
      }
     ],
     "ans": "$4x^2 - 28x + 49$"
    }
   ],
   "marks": 2,
   "pages": [
    4
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f5",
   "type": "frq",
   "level": "On-level",
   "title": "An arch",
   "stem": "The height of an arch in meters is $y = -(x - 1)(x - 9)$, where $x$ is measured along the ground.\n\n[[plot 0 10 0 18 | fn -x^2+10*x-9 ; 1 9 | xl x (m) | yl y (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the width of the arch at ground level.",
     "sol": [
      {
       "p": "The arch meets the ground where its height is zero."
      },
      {
       "w": "$-(x - 1)(x - 9) = 0$",
       "r": "The height is zero on the ground.",
       "m": "M1"
      },
      {
       "f": "[[plot 0 10 0 18 | fn -x^2+10*x-9 ; 1 9 | pt 1,0 nw (1, 0) | pt 9,0 ne (9, 0) | tag 5,0 n width ? | xl x (m) | yl y (m)]]",
       "c": "The width is the distance between the two feet."
      },
      {
       "w": "$x = 1$ or $x = 9$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $x - 1$ and $x - 9$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "w": "$9 - 1 = 8$ m",
       "r": "Subtract the two positions.",
       "m": "A1"
      },
      {
       "k": "Each foot of the arch is $4$ m from the middle at $x = 5$."
      }
     ],
     "ans": "$8$ m"
    }
   ],
   "marks": 3,
   "pages": [
    5
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f6",
   "type": "frq",
   "level": "On-level",
   "title": "A missing side",
   "stem": "The area of a rectangle is $8x^2 + 20x$ and one side is $4x$.\n\n[[geo auto 300 170 | poly 0,0 9,0 9,4 0,4 | side 9,0 0,0 ? | side 9,4 9,0 4x | name 4.5,2 8x² + 20x]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the other side and the perimeter.",
     "sol": [
      {
       "p": "The area is the product of two sides, so factoring out the known side leaves the other."
      },
      {
       "w": "$8x^2 + 20x = 4x(2x + 5)$",
       "r": "Factor out the GCF.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$4x$ divides $8x^2$ and $20x$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "Other side $2x + 5$",
       "r": "Read the second factor.",
       "m": "A1"
      },
      {
       "w": "Perimeter $2(4x + 2x + 5) = 12x + 10$",
       "r": "Add the sides and double.",
       "m": "A1",
       "rules": [
        [
         "Perimeter of a rectangle",
         "$P = 2(l + w)$",
         "the sides are $4x$ and $2x + 5$"
        ]
       ],
       "y": "Going once round the rectangle passes two lengths and two widths."
      },
      {
       "k": "At $x = 1$ the sides are $4$ and $7$: the area is $28$ and the perimeter $22$."
      }
     ],
     "ans": "$2x + 5$ and $12x + 10$"
    }
   ],
   "marks": 3,
   "pages": [
    6
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f7",
   "type": "frq",
   "level": "On-level",
   "title": "Find the width",
   "stem": "A rectangle has an area of $54$ m². Its length is $3$ m more than its width $w$.\n\n[[geo auto 300 170 | poly 0,0 9,0 9,6 0,6 | side 9,0 0,0 w + 3 | side 9,6 9,0 w | name 4.5,3 54 m²]]",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Find the width.",
     "sol": [
      {
       "p": "Length times width equals the area, which gives a quadratic in $w$."
      },
      {
       "w": "$w(w + 3) = 54$, so $w^2 + 3w - 54 = 0$",
       "r": "Write the area equation with one side zero.",
       "m": "M1",
       "rules": [
        [
         "Area of a rectangle",
         "$A = lw$",
         "$l = w + 3$, with width $w$"
        ]
       ],
       "y": "The unit squares fit in $w$ rows of $l$ squares each."
      },
      {
       "w": "$(w + 9)(w - 6) = 0$",
       "r": "Use two numbers with product $-54$ and sum $3$.",
       "m": "M1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the numbers are $9$ and $-6$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "f": "[[geo auto 260 170 | poly 0,0 9,0 9,6 0,6 | side 9,0 0,0 9 m | side 9,6 9,0 6 m | name 4.5,3 54 m²]]",
       "c": "Put $w = 6$ into both sides to check the area."
      },
      {
       "w": "$w = 6$ m, since a width cannot be $-9$",
       "r": "Reject the negative solution.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$w = -9$ or $w = 6$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Sides of $6$ m and $9$ m give $54$ m²."
      }
     ],
     "ans": "$6$ m"
    }
   ],
   "marks": 3,
   "pages": [
    7
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f8",
   "type": "frq",
   "level": "On-level",
   "title": "Solve with a leading number",
   "stem": "",
   "parts": [
    {
     "label": "a",
     "marks": 3,
     "text": "Solve $4x^2 + 4x - 3 = 0$.",
     "sol": [
      {
       "p": "A leading $4$ means working from the product $ac$ and then splitting the middle term."
      },
      {
       "w": "Product $4 \\cdot (-3) = -12$, sum $4$: use $6$ and $-2$",
       "r": "Find two numbers with that product and sum.",
       "m": "M1"
      },
      {
       "f": "[[area 2x 3 | 2x −1 | 4x² 6x ; −2x −3]]",
       "c": "The middle boxes add to $4x$."
      },
      {
       "w": "$(2x + 3)(2x - 1) = 0$",
       "r": "Split the middle term and group.",
       "m": "M1",
       "rules": [
        [
         "Factoring by grouping",
         "$ax + ay + bx + by = (a + b)(x + y)$",
         "$2x(2x + 3) - 1(2x + 3)$"
        ]
       ],
       "y": "Each pair gives the same bracket, and that bracket can then be taken out like any common factor."
      },
      {
       "w": "$x = -\\dfrac32$ or $x = \\dfrac12$",
       "r": "Set each factor equal to zero.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "the factors are $2x + 3$ and $2x - 1$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "Test the positive root: $4 \\cdot \\dfrac14 + 4 \\cdot \\dfrac12 - 3$ leaves nothing."
      }
     ],
     "ans": "$x = -\\dfrac32$ or $x = \\dfrac12$"
    }
   ],
   "marks": 3,
   "pages": [
    8
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f9",
   "type": "frq",
   "level": "On-level",
   "title": "Side from area",
   "stem": "A square has an area of $9x^2 + 12x + 4$, with $x > 0$.\n\n[[geo auto 200 180 | poly 0,0 5,0 5,5 0,5 | side 5,0 0,0 ? | name 2.5,2.5 9x² + 12x + 4]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Find its side length.",
     "sol": [
      {
       "p": "A square's area is a perfect square, so factor it as one."
      },
      {
       "f": "[[area 3x 2 | 3x 2 | 9x² 6x ; 6x 4]]",
       "c": "The two sides are the same, so the shape is a square."
      },
      {
       "w": "$(3x)^2 + 2(3x)(2) + 2^2$",
       "r": "Check for the pattern $a^2 + 2ab + b^2$.",
       "m": "M1"
      },
      {
       "w": "Side $3x + 2$",
       "r": "The area is $(3x + 2)^2$.",
       "m": "A1",
       "rules": [
        [
         "Square of a binomial",
         "$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$",
         "$a = 3x$, $b = 2$"
        ]
       ],
       "y": "The bracket times itself has four products: $a^2$, two matching products $ab$ with the same sign, and $b^2$."
      },
      {
       "k": "At $x = 1$ the area is $25$ and the side is $5$."
      }
     ],
     "ans": "$3x + 2$"
    }
   ],
   "marks": 2,
   "pages": [
    9
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f10",
   "type": "frq",
   "level": "Multistage",
   "title": "A picture frame",
   "stem": "A square photo has side $x$ cm. A frame $2$ cm wide goes all around it.\n\n[[geo auto 240 220 | poly 0,0 10,0 10,10 0,10 | part 2,2 8,2 8,8 2,8 | name 5,5 photo | side 8,2 2,2 x | dim 0,5 2,5 2]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Write the area of the photo and frame together as a polynomial.",
     "sol": [
      {
       "p": "The frame lies on both sides of the photo, so each side of the square grows twice over."
      },
      {
       "f": "[[geo auto 220 220 | poly 0,0 10,0 10,10 0,10 | part 2,2 8,2 8,8 2,8 | name 5,5 photo | dim 2,0 0,0 2 | dim 8,0 2,0 x | dim 10,0 8,0 2 | seg 1,-1.855 1,-1.855 | seg 5,-1.855 5,-1.855 | seg 9,-1.855 9,-1.855]]",
       "c": "The full side is $2 + x + 2 = x + 4$."
      },
      {
       "w": "$(x + 4)^2$",
       "r": "The frame adds $2$ cm on both sides.",
       "m": "M1"
      },
      {
       "w": "$x^2 + 8x + 16$",
       "r": "Expand the square.",
       "m": "A1",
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
       "k": "At $x = 1$ the outer side is $5$ cm, and $1 + 8 + 16 = 25$."
      }
     ],
     "ans": "$x^2 + 8x + 16$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "Write the area of the frame alone.",
     "sol": [
      {
       "p": "The frame is the large square with the photo taken away."
      },
      {
       "w": "$(x^2 + 8x + 16) - x^2$",
       "r": "Subtract the area of the photo.",
       "m": "M1"
      },
      {
       "w": "$8x + 16$",
       "r": "Combine like terms.",
       "m": "A1",
       "rules": [
        [
         "Like terms",
         "$px^n + qx^n = (p + q)x^n$",
         "$x^2 - x^2$ is $0$"
        ]
       ],
       "y": "$2x^2 + 3x^2$ is two squares and three more squares, five squares in all."
      },
      {
       "k": "In pieces, four strips of $2$ by $x$ and four corners of $2$ by $2$ make $8x + 16$."
      }
     ],
     "ans": "$8x + 16$"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "The frame has an area of $96$ cm². Find $x$.",
     "sol": [
      {
       "p": "The expression for the frame is known, so set it equal to the given area."
      },
      {
       "w": "$8x + 16 = 96$",
       "r": "Set the frame area equal to $96$.",
       "m": "M1"
      },
      {
       "w": "$x = 10$",
       "r": "Subtract $16$, then divide by $8$.",
       "m": "A1"
      },
      {
       "k": "A $14$ cm square less a $10$ cm square is $196 - 100 = 96$ cm²."
      }
     ],
     "ans": "$x = 10$"
    }
   ],
   "marks": 6,
   "pages": [
    2,
    3,
    4
   ],
   "calc": false
  },
  {
   "id": "f7-b-s-f11",
   "type": "frq",
   "level": "Multistage",
   "title": "A dive",
   "stem": "The height in meters of a diver $t$ seconds after jumping from a board is $h = -5t^2 + 5t + 10$.\n\n[[plot 0 3 0 14 | fn -5*x^2+5*x+10 ; 0 2 | pt 0,10 se (0, 10) | xl t (s) | yl h (m)]]",
   "parts": [
    {
     "label": "a",
     "marks": 2,
     "text": "Factor $-5t^2 + 5t + 10$ completely.",
     "sol": [
      {
       "p": "Take out the common $-5$ first. What is left is an easy trinomial."
      },
      {
       "w": "$-5(t^2 - t - 2)$",
       "r": "Take out the common factor.",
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
       "w": "$-5(t - 2)(t + 1)$",
       "r": "Factor the trinomial.",
       "m": "A1",
       "rules": [
        [
         "Factoring a trinomial",
         "$x^2 + (p + q)x + pq = (x + p)(x + q)$",
         "the numbers are $-2$ and $1$"
        ]
       ],
       "y": "Multiplying out the brackets gives $px + qx$ in the middle and $pq$ at the end."
      },
      {
       "k": "At $t = 0$: $-5(-2)(1) = 10$, the starting height."
      }
     ],
     "ans": "$-5(t - 2)(t + 1)$"
    },
    {
     "label": "b",
     "marks": 2,
     "text": "When does the diver reach the water?",
     "sol": [
      {
       "p": "Reaching the water means that the height is zero."
      },
      {
       "w": "$(t - 2)(t + 1) = 0$",
       "r": "The height is zero at the water.",
       "m": "M1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$-5$ is not $0$, so a bracket is $0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "f": "[[plot 0 3 0 14 | fn -5*x^2+5*x+10 ; 0 2 | pt 0,10 sw (0, 10) | pt 2,0 ne (2, 0) | xl t (s) | yl h (m)]]",
       "c": ""
      },
      {
       "w": "$t = 2$ s, since time cannot be $-1$",
       "r": "Reject the negative solution.",
       "m": "A1"
      },
      {
       "k": "Substituting: $-5(4) + 5(2) + 10 = 0$."
      }
     ],
     "ans": "After $2$ s"
    },
    {
     "label": "c",
     "marks": 2,
     "text": "After jumping, when is the diver level with the board again?",
     "sol": [
      {
       "p": "The board is at the starting height of $10$ m, so set the height equal to that."
      },
      {
       "f": "[[plot 0 3 0 14 | fn -5*x^2+5*x+10 ; 0 2 | ha 10 | pt 0,10 sw board | pt 1,10 ne (?, 10) | xl t (s) | yl h (m)]]",
       "c": "The diver comes back to the height of the board."
      },
      {
       "w": "$-5t^2 + 5t + 10 = 10$, so $-5t(t - 1) = 0$",
       "r": "Set the height equal to $10$ and factor.",
       "m": "M1",
       "rules": [
        [
         "Greatest common factor",
         "the greatest number, with the lowest power of each variable, that divides every term",
         "$-5t$ divides $-5t^2$ and $5t$"
        ]
       ],
       "y": "A higher power would not fit into the term that has the lowest one."
      },
      {
       "w": "$t = 1$ s",
       "r": "The other root, $t = 0$, is the jump.",
       "m": "A1",
       "rules": [
        [
         "Zero product property",
         "if $pq = 0$, then $p = 0$ or $q = 0$",
         "$-5t = 0$ or $t - 1 = 0$"
        ]
       ],
       "y": "Two numbers that are not zero cannot multiply to zero, so at least one factor must be zero."
      },
      {
       "k": "At $t = 1$ the height is $-5 + 5 + 10 = 10$ m."
      }
     ],
     "ans": "After $1$ s"
    }
   ],
   "marks": 6,
   "pages": [
    5,
    6,
    7
   ],
   "calc": false
  }
 ]
};
